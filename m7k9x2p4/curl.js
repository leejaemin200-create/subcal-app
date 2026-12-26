// Physical paper-curl page-flip engine & subtle Web Audio paper swoosh
(function (root) {
  root.SubCal = root.SubCal || {};

  let audioCtx = null;

  function playPaperFlipSound(direction = 1) {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === 'suspended') audioCtx.resume();

    const duration = 0.22;
    const sampleRate = audioCtx.sampleRate;
    const bufferSize = Math.floor(sampleRate * duration);
    const buffer = audioCtx.createBuffer(1, bufferSize, sampleRate);
    const data = buffer.getChannelData(0);

    // Filtered soft white noise envelope resembling crisp heavy calendar paper
    for (let i = 0; i < bufferSize; i++) {
      const t = i / bufferSize;
      const env = Math.sin(t * Math.PI) * Math.pow(1 - t, 0.55);
      data[i] = (Math.random() * 2 - 1) * env * 0.16;
    }

    const noise = audioCtx.createBufferSource();
    noise.buffer = buffer;

    const filter = audioCtx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = 1.6;
    const now = audioCtx.currentTime;
    if (direction > 0) {
      filter.frequency.setValueAtTime(950, now);
      filter.frequency.exponentialRampToValueAtTime(2400, now + 0.12);
      filter.frequency.exponentialRampToValueAtTime(1100, now + duration);
    } else {
      filter.frequency.setValueAtTime(1900, now);
      filter.frequency.exponentialRampToValueAtTime(1000, now + duration);
    }

    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.28, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);
    noise.start(now);
    noise.stop(now + duration);
  } catch (_) {
    // Ignore audio errors when blocked by autoplay policy
  }
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function easeOutQuart(t) {
  return 1 - Math.pow(1 - t, 4);
}

/**
 * Runs a 60fps physical spiral-calendar page curl animation.
 * direction = +1 (next month: peels UP from bottom over the spiral rings)
 * direction = -1 (prev month: uncurls DOWN from the spiral rings onto stack)
 */
function runPageCurl({
  stageEl,
  currentPageEl,
  outgoingHtml,
  direction = 1,
  soundEnabled = true,
  onMidpoint,
  onComplete
}) {
  // Clean up any in-flight curl layer
  const existing = stageEl.querySelector('.curl-layer');
  if (existing) existing.remove();

  if (soundEnabled) {
    playPaperFlipSound(direction);
  }

  const rect = currentPageEl.getBoundingClientRect();
  const pageH = rect.height || 310;
  const pageW = rect.width || 340;

  const layer = document.createElement('div');
  layer.className = 'curl-layer';
  layer.innerHTML = `
    <div class="curl-under-shadow"></div>
    <div class="curl-front-wrap">
      <div class="curl-front-inner">${outgoingHtml}</div>
      <div class="curl-front-shade"></div>
    </div>
    <div class="curl-flap">
      <div class="curl-flap-surface"></div>
      <div class="curl-flap-highlight"></div>
      <div class="curl-flap-edge"></div>
    </div>
  `;

  stageEl.appendChild(layer);

  const underShadow = layer.querySelector('.curl-under-shadow');
  const frontWrap = layer.querySelector('.curl-front-wrap');
  const frontShade = layer.querySelector('.curl-front-shade');
  const flap = layer.querySelector('.curl-flap');

  const duration = 560; // matches the crisp ~0.55s flip in the reference video
  const startTime = performance.now();
  let midpointFired = false;

  // For reverse direction (-1), we temporarily show the old page in currentPageEl?
  // No: caller already rendered the NEW page in currentPageEl.
  // For direction = +1: outgoingHtml is OLD month; it peels away upward revealing NEW month underneath.
  // For direction = -1: we pass NEW month html as the uncurling sheet coming down from the top rings,
  // while keeping OLD month underneath until complete! Let's let the caller pass the exact sheet html.

  function frame(now) {
    const rawT = Math.min(1, (now - startTime) / duration);

    if (rawT >= 0.52 && !midpointFired) {
      midpointFired = true;
      if (onMidpoint) onMidpoint();
    }

    if (direction > 0) {
      // NEXT MONTH: peel upward from bottom (y = pageH) -> over top rings (y = -flapH)
      // Phase 1 (0 -> 0.72): curl line sweeps from bottom (100%) to top (0%)
      // Phase 2 (0.72 -> 1.0): flipped sheet lifts smoothly over the spiral rings and settles away
      const sweepT = Math.min(1, rawT / 0.74);
      const easedSweep = easeInOutCubic(sweepT);

      // Clip outgoing front page from the bottom up
      const bottomClipPct = easedSweep * 100;
      const foldY = pageH * (1 - easedSweep);

      // Subtle organic skew/tilt at the start of peel (just like frame 00:01.333!)
      const tiltDeg = Math.sin(easedSweep * Math.PI) * -1.4;

      if (sweepT < 1) {
        frontWrap.style.opacity = '1';
        frontWrap.style.clipPath = `inset(0px 0px ${bottomClipPct.toFixed(2)}% 0px round 22px)`;
        frontShade.style.opacity = (Math.sin(easedSweep * Math.PI) * 0.16).toFixed(3);
      } else {
        frontWrap.style.opacity = '0';
      }

      // Dynamic rolled paper back-face height grows as more paper is peeled
      const baseFlapH = Math.min(pageH * 0.54, 24 + easedSweep * (pageH * 0.56));
      let flapTop = foldY - baseFlapH;
      let flapOpacity = 1;
      let flapScaleY = 1;

      if (rawT < 0.08) {
        flapOpacity = rawT / 0.08;
      }

      if (rawT > 0.70) {
        const settleT = easeOutQuart((rawT - 0.70) / 0.30);
        // Flip rises cleanly over the spiral binding and gently flattens & fades out
        flapTop = -baseFlapH * (0.95 + settleT * 0.32);
        flapScaleY = 1 - settleT * 0.25;
        flapOpacity = Math.max(0, 1 - Math.pow(settleT, 1.35));
      }

      flap.style.height = `${baseFlapH.toFixed(1)}px`;
      flap.style.transform = `translate3d(0, ${flapTop.toFixed(1)}px, 0) rotate(${tiltDeg.toFixed(2)}deg) scaleY(${flapScaleY.toFixed(3)})`;
      flap.style.opacity = flapOpacity.toFixed(3);

      // Cast shadow on the revealed next-month page below the fold
      const shadowOpacity = sweepT < 1
        ? Math.sin(easedSweep * Math.PI) * 0.95
        : Math.max(0, (1 - (rawT - 0.74) / 0.26) * 0.3);
      underShadow.style.transform = `translate3d(0, ${Math.max(0, foldY - 4).toFixed(1)}px, 0)`;
      underShadow.style.opacity = shadowOpacity.toFixed(3);
    } else {
      // PREVIOUS MONTH: uncurl downward from spiral rings (y = 0) down to bottom (y = pageH)
      const unfoldT = Math.max(0, Math.min(1, (rawT - 0.10) / 0.90));
      const easedUnfold = easeInOutCubic(unfoldT);
      const foldY = pageH * easedUnfold;
      const bottomClipPct = (1 - easedUnfold) * 100;
      const tiltDeg = Math.sin(easedUnfold * Math.PI) * 1.2;

      frontWrap.style.opacity = rawT < 0.08 ? '0' : '1';
      frontWrap.style.clipPath = `inset(0px 0px ${bottomClipPct.toFixed(2)}% 0px round 22px)`;
      frontShade.style.opacity = (Math.sin(easedUnfold * Math.PI) * 0.12).toFixed(3);

      const flapH = Math.min(pageH * 0.48, 28 + (1 - easedUnfold) * (pageH * 0.44));
      let flapTop = foldY - flapH;
      let flapOpacity = 1;

      if (rawT < 0.16) {
        const enterT = easeOutQuart(rawT / 0.16);
        flapTop = -flapH * (1.2 - enterT * 0.2);
        flapOpacity = enterT;
      } else if (rawT > 0.85) {
        flapOpacity = Math.max(0, (1 - rawT) / 0.15);
      }

      flap.style.height = `${flapH.toFixed(1)}px`;
      flap.style.transform = `translate3d(0, ${flapTop.toFixed(1)}px, 0) rotate(${tiltDeg.toFixed(2)}deg)`;
      flap.style.opacity = flapOpacity.toFixed(3);

      const shadowOpacity = Math.sin(easedUnfold * Math.PI) * 0.85;
      underShadow.style.transform = `translate3d(0, ${Math.max(0, foldY - 4).toFixed(1)}px, 0)`;
      underShadow.style.opacity = shadowOpacity.toFixed(3);
    }

    if (rawT < 1) {
      requestAnimationFrame(frame);
    } else {
      layer.remove();
      if (onComplete) onComplete();
    }
  }

  requestAnimationFrame(frame);
}

  root.SubCal.Curl = { playPaperFlipSound, runPageCurl };
})(window);
