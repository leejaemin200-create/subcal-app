// End-to-End AES-256-GCM Cloud Sync Module (Cloudflare Workers + KV)
(function (root) {
  root.SubCal = root.SubCal || {};

  const SYNC_ENDPOINT = 'https://subcal-sync.subcal-jm-fpf1p.workers.dev';
  const SYNC_KEY_STORAGE = 'subcal_sync_key_v1';
  const POLL_INTERVAL_MS = 10000;

  let pushTimer = null;
  let pollTimer = null;
  let isSyncing = false;
  let lastSyncTime = 0;
  let lastStatus = 'idle'; // 'idle' | 'syncing' | 'synced' | 'offline' | 'error'
  let onStatusCallback = null;
  let onRemoteStateCallback = null;
  let getLocalStateCallback = null;

  function toBase64(bytes) {
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
  }

  function fromBase64(b64) {
    const bin = atob(b64);
    const arr = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    return arr;
  }

  async function sha256Bytes(str) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
    return new Uint8Array(buf);
  }

  async function sha256Hex(str) {
    const bytes = await sha256Bytes(str);
    return Array.from(bytes).map((b) => b.toString(16).padStart(2, '0')).join('');
  }

  async function deriveMaterials(syncKey) {
    const vaultId = await sha256Hex('subcal-vault:' + syncKey);
    const authToken = await sha256Hex('subcal-bearer:' + syncKey);
    const rawAes = await sha256Bytes('subcal-aes256:' + syncKey);
    const aesKey = await crypto.subtle.importKey(
      'raw',
      rawAes,
      { name: 'AES-GCM' },
      false,
      ['encrypt', 'decrypt']
    );
    return { vaultId, authToken, aesKey };
  }

  async function encryptPayload(aesKey, obj) {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const encoded = new TextEncoder().encode(JSON.stringify(obj));
    const cipherBuf = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, aesKey, encoded);
    return {
      iv: toBase64(iv),
      ciphertext: toBase64(new Uint8Array(cipherBuf))
    };
  }

  async function decryptPayload(aesKey, ivB64, cipherB64) {
    const iv = fromBase64(ivB64);
    const cipher = fromBase64(cipherB64);
    const plainBuf = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, aesKey, cipher);
    return JSON.parse(new TextDecoder().decode(plainBuf));
  }

  function getSyncKey() {
    try {
      return localStorage.getItem(SYNC_KEY_STORAGE) || '';
    } catch {
      return '';
    }
  }

  function setSyncKey(key) {
    const clean = String(key || '').trim();
    try {
      if (clean) localStorage.setItem(SYNC_KEY_STORAGE, clean);
      else localStorage.removeItem(SYNC_KEY_STORAGE);
    } catch {}
    return clean;
  }

  function setStatus(status) {
    lastStatus = status;
    if (status === 'synced') lastSyncTime = Date.now();
    if (onStatusCallback) onStatusCallback({ status: lastStatus, lastSyncTime, connected: Boolean(getSyncKey()) });
  }

  function extractSyncableState(fullState) {
    const { pinHash, ...sharedSettings } = fullState.settings || {};
    return {
      subscriptions: fullState.subscriptions || [],
      paidOverrides: fullState.paidOverrides || {},
      settings: sharedSettings,
      updatedAt: fullState.updatedAt || Date.now()
    };
  }

  function captureKeyFromUrlHash() {
    const hash = window.location.hash || '';
    const match = hash.match(/sync=([A-Za-z0-9_-]{16,128})/);
    if (!match) return false;
    const key = match[1];
    setSyncKey(key);
    // Keep #sync= in URL on non-standalone iOS Safari so "Add to Home Screen" preserves the sync key
    const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
    const isStandalone = window.navigator.standalone === true || window.matchMedia('(display-mode: standalone)').matches;
    if (!(isIos && !isStandalone)) {
      try {
        const cleanUrl = window.location.pathname + window.location.search;
        window.history.replaceState(null, '', cleanUrl);
      } catch {}
    }
    return true;
  }

  async function createPairingCode() {
    const key = getSyncKey();
    if (!key) throw new Error('NO_SYNC_KEY');
    const res = await fetch(`${SYNC_ENDPOINT}/pair`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ syncKey: key })
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json(); // { ok, code, expiresIn }
  }

  async function claimPairingCode(codeInput) {
    const code = String(codeInput || '').replace(/\D/g, '');
    if (code.length !== 6) throw new Error('INVALID_CODE');
    const res = await fetch(`${SYNC_ENDPOINT}/pair/${code}`, {
      method: 'GET',
      cache: 'no-store'
    });
    if (!res.ok) throw new Error(res.status === 404 ? 'EXPIRED_CODE' : `HTTP ${res.status}`);
    const data = await res.json();
    if (!data.syncKey) throw new Error('INVALID_RESPONSE');
    setSyncKey(data.syncKey);
    const ok = await pullAndReconcile({ pushIfEmpty: true, preferRemote: true });
    return ok;
  }

  async function pullAndReconcile({ pushIfEmpty = true, preferRemote = false } = {}) {
    const key = getSyncKey();
    if (!key || !window.crypto || !window.crypto.subtle) return false;
    if (isSyncing) return false;
    isSyncing = true;
    setStatus('syncing');

    try {
      const { vaultId, authToken, aesKey } = await deriveMaterials(key);
      const res = await fetch(`${SYNC_ENDPOINT}/sync/${vaultId}`, {
        method: 'GET',
        headers: { Authorization: `Bearer ${authToken}` },
        cache: 'no-store'
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const localState = getLocalStateCallback ? getLocalStateCallback() : null;

      if (!data.exists) {
        isSyncing = false;
        if (pushIfEmpty && localState) {
          await pushNow(true);
        } else {
          setStatus('synced');
        }
        return true;
      }

      const remoteUpdatedAt = Number(data.updatedAt) || 0;
      const localUpdatedAt = Number(localState?.updatedAt) || 0;
      const localSubCount = Array.isArray(localState?.subscriptions) ? localState.subscriptions.length : 0;

      // Safely adopt remote when pairing a fresh/empty device, or when remote is newer
      if (preferRemote || remoteUpdatedAt > localUpdatedAt || (localSubCount === 0 && remoteUpdatedAt > 0)) {
        const remoteState = await decryptPayload(aesKey, data.iv, data.ciphertext);
        remoteState.updatedAt = remoteUpdatedAt;
        if (onRemoteStateCallback) onRemoteStateCallback(remoteState);
        setStatus('synced');
      } else if (localUpdatedAt > remoteUpdatedAt && localState) {
        isSyncing = false;
        await pushNow(false);
        return true;
      } else {
        setStatus('synced');
      }
      return true;
    } catch (err) {
      setStatus(navigator.onLine ? 'error' : 'offline');
      return false;
    } finally {
      isSyncing = false;
    }
  }

  async function pushNow(force = false) {
    const key = getSyncKey();
    if (!key || !window.crypto || !window.crypto.subtle || !getLocalStateCallback) return false;
    if (isSyncing) {
      schedulePush();
      return false;
    }
    isSyncing = true;
    setStatus('syncing');

    try {
      const { vaultId, authToken, aesKey } = await deriveMaterials(key);
      const localState = getLocalStateCallback();
      const payload = extractSyncableState(localState);
      const encrypted = await encryptPayload(aesKey, payload);

      const res = await fetch(`${SYNC_ENDPOINT}/sync/${vaultId}`, {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${authToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          iv: encrypted.iv,
          ciphertext: encrypted.ciphertext,
          updatedAt: payload.updatedAt,
          force
        })
      });

      if (res.status === 409) {
        const conflictData = await res.json();
        if (conflictData && conflictData.iv && conflictData.ciphertext) {
          const remoteState = await decryptPayload(aesKey, conflictData.iv, conflictData.ciphertext);
          remoteState.updatedAt = conflictData.updatedAt;
          if (onRemoteStateCallback) onRemoteStateCallback(remoteState);
        }
        setStatus('synced');
        return true;
      }

      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus('synced');
      return true;
    } catch (err) {
      setStatus(navigator.onLine ? 'error' : 'offline');
      return false;
    } finally {
      isSyncing = false;
    }
  }

  function schedulePush() {
    if (!getSyncKey()) return;
    clearTimeout(pushTimer);
    pushTimer = setTimeout(() => {
      pushNow(false);
    }, 450);
  }

  function start({ getLocalState, onRemoteState, onStatus }) {
    getLocalStateCallback = getLocalState;
    onRemoteStateCallback = onRemoteState;
    onStatusCallback = onStatus;

    const pairedFromHash = captureKeyFromUrlHash();
    setStatus(getSyncKey() ? 'idle' : 'idle');

    if (getSyncKey()) {
      pullAndReconcile({ pushIfEmpty: true, preferRemote: pairedFromHash });
    }

    if (pollTimer) clearInterval(pollTimer);
    pollTimer = setInterval(() => {
      if (!document.hidden && getSyncKey()) {
        pullAndReconcile({ pushIfEmpty: false });
      }
    }, POLL_INTERVAL_MS);

    window.addEventListener('focus', () => {
      if (getSyncKey()) pullAndReconcile({ pushIfEmpty: false });
    });

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && getSyncKey()) pullAndReconcile({ pushIfEmpty: false });
    });

    window.addEventListener('online', () => {
      if (getSyncKey()) pullAndReconcile({ pushIfEmpty: true });
    });

    return pairedFromHash;
  }

  function getStatusInfo() {
    return {
      connected: Boolean(getSyncKey()),
      status: lastStatus,
      lastSyncTime
    };
  }

  root.SubCal.Sync = {
    start,
    getSyncKey,
    setSyncKey,
    createPairingCode,
    claimPairingCode,
    pullAndReconcile,
    pushNow,
    schedulePush,
    getStatusInfo
  };
})(window);
