(function (root) {
  const { BRAND_PRESETS, CUSTOM_COLORS, CATEGORIES, renderBrandIcon } = root.SubCal.Icons;
  const { runPageCurl } = root.SubCal.Curl;
  const Sync = root.SubCal.Sync;
  const AI = root.SubCal.AI;

const STORAGE_KEY = 'subcal_personal_v1';

// Deterministic playful subtle tilt per day cell (matches reference design)
const CELL_TILTS = [-6.5, 5.5, -5, 6, -4.5, 5, -6, 4.5];

const I18N = {
  ko: {
    appTitle: '구독',
    remainingThisMonth: '이번 달 남은 결제',
    totalThisMonth: '이번 달 총 결제',
    dueInMonth: (m) => `${m}월 결제 예정`,
    paidInMonth: (m) => `${m}월 결제 완료`,
    upcoming: '예정된 결제',
    thisMonthList: '이번 달 구독',
    paidList: '결제 완료 내역',
    paidDivider: '이미 결제됨',
    todayBtn: '오늘',
    sortDate: '날짜순',
    sortPriceDesc: '금액 높은순',
    sortPriceAsc: '금액 낮은순',
    sortName: '이름순',
    weekdaysMon: ['월', '화', '수', '목', '금', '토', '일'],
    weekdaysSun: ['일', '월', '화', '수', '목', '금', '토'],
    monthName: (m) => `${m + 1}월`,
    todayLabel: '오늘',
    tomorrowLabel: '내일',
    yesterdayLabel: '어제',
    dayNames: ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'],
    formatShortDate: (m, d) => `${m + 1}월 ${d}일`,
    paidTag: '결제됨',
    cycleMonthly: '매월',
    cycleYearly: '매년',
    cycleQuarterly: '분기별',
    cycleWeekly: '매주',
    emptyTitle: '이 달에 예정된 구독이 없어요',
    emptyDesc: '상단 + 버튼이나 달력 날짜를 눌러 구독을 추가해 보세요.',
    addSub: '구독 추가',
    editSub: '구독 수정',
    serviceName: '서비스 이름',
    servicePlaceholder: '예: Netflix, ChatGPT Plus',
    presetSearchPlaceholder: '구독 서비스 검색 (예: 넷플릭스, 쿠팡, GPT...)',
    price: '결제 금액',
    currency: '통화',
    cycle: '결제 주기',
    billingDay: '결제일 (매월 일자)',
    billingMonth: '결제 월',
    category: '카테고리',
    memo: '메모 (선택)',
    memoPlaceholder: '결제 카드, 계정 이메일 등',
    customIcon: '직접 아이콘 꾸미기',
    customGlyph: '글자 / 이모지',
    save: '저장하기',
    cancel: '취소',
    delete: '삭제',
    edit: '수정',
    markPaid: '이번 달 결제 완료 표시',
    markUnpaid: '결제 예정으로 되돌리기',
    pauseSub: '구독 일시정지',
    resumeSub: '구독 다시 활성화',
    pausedBadge: '일시정지',
    nextBilling: '결제일',
    yearlyImpact: '연간 환산액',
    status: '상태',
    statusPaid: '결제 완료',
    statusUpcoming: '결제 예정',
    daySheetTitle: (m, d) => `${m + 1}월 ${d}일 구독`,
    addOnThisDay: '이 날짜에 구독 추가',
    infoTitle: '구독 리포트 · 설정',
    monthlyAvg: '월 평균 고정비',
    yearlyTotal: '연간 예상 지출',
    activeCount: '활성 구독',
    countUnit: '개',
    categoryBreakdown: '카테고리별 월 지출',
    settingsSection: '환경 설정',
    langSetting: '언어 (Language)',
    currencySetting: '표시 통화',
    exchangeRate: 'USD → KRW 환율',
    themeSetting: '화면 테마',
    themeLight: '라이트',
    themeDark: '다크',
    uiStyleSetting: 'UI 스타일',
    uiStyleLiquid: '리퀴드 글래스',
    uiStyleClassic: '클래식',
    weekStart: '주 시작 요일',
    weekMon: '월요일',
    weekSun: '일요일',
    soundSetting: '달력 넘김 사운드',
    dataSection: '데이터 백업 및 관리',
    exportBtn: 'JSON 백업 저장',
    importBtn: '백업 불러오기',
    clearBtn: '모든 구독 비우기',
    demoBtn: '샘플 복원',
    toastSaved: '구독이 저장되었어요',
    toastDeleted: '구독이 삭제되었어요',
    toastExported: '백업 파일을 다운로드했어요',
    toastImported: '백업을 성공적으로 불러왔어요',
    toastImportErr: '올바른 백업 JSON 파일이 아니에요',
    toastCleared: '모든 구독을 비웠어요',
    toastDemo: '샘플 구독을 복원했어요',
    confirmClear: '등록된 모든 구독을 삭제할까요?',
    securitySection: '보안 · 개인 잠금',
    pinSetting: '4자리 PIN 잠금',
    pinOff: '꺼짐',
    pinOn: '켜짐',
    pinSetBtn: 'PIN 설정',
    pinChangeBtn: '변경',
    pinRemoveBtn: '해제',
    pinLockNow: '지금 잠금',
    pinEnterTitle: 'SubCal 잠금',
    pinEnterSub: '4자리 PIN을 입력하세요',
    pinWrongSub: 'PIN이 일치하지 않아요. 다시 입력해 주세요',
    pinNewTitle: '새 PIN 설정',
    pinNewSub: '사용할 4자리 숫자를 입력하세요',
    pinConfirmTitle: 'PIN 한 번 더 입력',
    pinConfirmSub: '확인을 위해 같은 4자리를 입력하세요',
    pinMismatchSub: '입력이 달라요. 처음부터 다시 입력해 주세요',
    pinSavedToast: '4자리 PIN 잠금이 설정되었어요',
    pinRemovedToast: 'PIN 잠금이 해제되었어요',
    pinCancel: '취소',
    iphoneTipTitle: 'iPhone 홈 화면에 앱으로 설치하기',
    iphoneTipBody: 'Safari 하단 공유 버튼(↑) → "홈 화면에 추가"를 누르면 전체화면 개인 앱으로 오프라인에서도 바로 열립니다. 모든 구독 데이터는 내 아이폰 내부에만 저장됩니다.',
    syncSection: 'PC ↔ iPhone 실시간 연동',
    syncTitle: '암호화 클라우드 동기화',
    syncConnected: '연결됨 · 종단간 암호화(AES-256) 자동 동기화',
    syncDisconnected: '미연결 · 이 기기에만 저장 중',
    syncNowBtn: '지금 동기화',
    syncKeyBtn: '연결하기',
    syncGenCodeBtn: '기기 추가 코드',
    syncCodePlaceholder: '6자리 연동 코드 입력',
    syncCodeHint: '다른 기기(아이폰/PC)의 (i) 메뉴에서 이 6자리 코드를 입력하세요 (10분간 유효 · 1회용)',
    syncCodeErr: '코드가 만료되었거나 올바르지 않아요',
    syncUnlinkBtn: '해제',
    syncPairedToast: 'PC ↔ iPhone 실시간 연동이 연결되었어요 ✓',
    syncDoneToast: '동기화가 완료되었어요 ✓',
    syncFailToast: '동기화에 실패했어요. 네트워크를 확인해 주세요',
    syncPrompt: 'PC와 연동할 동기화 키를 붙여넣으세요:',
    syncUnlinkedToast: '클라우드 연동이 해제되었어요',
    aiTitle: 'Gemini AI 비서',
    aiKeyDesc: '무료 Google Gemini API 키를 한 번만 입력하면 아이폰과 PC 모두에서 말로 구독을 추가·수정·삭제할 수 있어요. 키는 AES-256으로 암호화되어 PC↔아이폰에 자동 연동됩니다.',
    aiGetKey: '무료 Gemini API 키 발급받기 (Google AI Studio) ↗',
    aiKeyPlaceholder: 'AIza... API 키 붙여넣기',
    aiSaveKey: '연결하기',
    aiChangeKey: '키 변경',
    aiKeySavedToast: 'Gemini AI가 연결되었어요 ✨',
    aiInputPlaceholder: '예: 매월 15일 넷플릭스 17000원 추가해줘',
    aiThinking: '생각하는 중...',
    aiUndo: '되돌리기',
    aiUndoneToast: '방금 변경을 되돌렸어요',
    aiChips: [
      '매월 15일 넷플릭스 17000원 추가',
      '매월 5일 ChatGPT Plus 20달러',
      '이번 달 구독 요약해줘'
    ]
  },
  en: {
    appTitle: 'Subscriptions',
    remainingThisMonth: 'Remaining this month',
    totalThisMonth: 'Total this month',
    dueInMonth: (m, name) => `Due in ${name}`,
    paidInMonth: (m, name) => `Paid in ${name}`,
    upcoming: 'Upcoming',
    thisMonthList: 'Subscriptions',
    paidList: 'Paid',
    paidDivider: 'Already paid',
    todayBtn: 'Today',
    sortDate: 'By date',
    sortPriceDesc: 'Highest price',
    sortPriceAsc: 'Lowest price',
    sortName: 'By name',
    weekdaysMon: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    weekdaysSun: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    monthName: (m) => ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][m],
    todayLabel: 'Today',
    tomorrowLabel: 'Tomorrow',
    yesterdayLabel: 'Yesterday',
    dayNames: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    formatShortDate: (m, d) => `${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][m]} ${d}`,
    paidTag: 'Paid',
    cycleMonthly: 'Monthly',
    cycleYearly: 'Yearly',
    cycleQuarterly: 'Quarterly',
    cycleWeekly: 'Weekly',
    emptyTitle: 'No subscriptions this month',
    emptyDesc: 'Tap + or any calendar day to add your first subscription.',
    addSub: 'Add Subscription',
    editSub: 'Edit Subscription',
    serviceName: 'Service name',
    servicePlaceholder: 'e.g. Netflix, ChatGPT Plus',
    presetSearchPlaceholder: 'Search presets (e.g. Netflix, Spotify, GPT...)',
    price: 'Price',
    currency: 'Currency',
    cycle: 'Billing cycle',
    billingDay: 'Billing day',
    billingMonth: 'Renewal month',
    category: 'Category',
    memo: 'Notes (optional)',
    memoPlaceholder: 'Card used, account email...',
    customIcon: 'Custom icon style',
    customGlyph: 'Text / Emoji',
    save: 'Save',
    cancel: 'Cancel',
    delete: 'Delete',
    edit: 'Edit',
    markPaid: 'Mark paid for this month',
    markUnpaid: 'Mark as upcoming',
    pauseSub: 'Pause subscription',
    resumeSub: 'Resume subscription',
    pausedBadge: 'Paused',
    nextBilling: 'Billing date',
    yearlyImpact: 'Yearly cost',
    status: 'Status',
    statusPaid: 'Paid',
    statusUpcoming: 'Upcoming',
    daySheetTitle: (m, d) => `${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][m]} ${d}`,
    addOnThisDay: 'Add subscription on this day',
    infoTitle: 'Insights & Settings',
    monthlyAvg: 'Monthly average',
    yearlyTotal: 'Yearly projection',
    activeCount: 'Active',
    countUnit: '',
    categoryBreakdown: 'Monthly spend by category',
    settingsSection: 'Preferences',
    langSetting: 'Language',
    currencySetting: 'Display currency',
    exchangeRate: 'USD → KRW rate',
    themeSetting: 'Appearance',
    themeLight: 'Light',
    themeDark: 'Dark',
    uiStyleSetting: 'UI Style',
    uiStyleLiquid: 'Liquid Glass',
    uiStyleClassic: 'Classic',
    weekStart: 'Week starts on',
    weekMon: 'Monday',
    weekSun: 'Sunday',
    soundSetting: 'Page-flip sound',
    dataSection: 'Backup & Data',
    exportBtn: 'Export JSON',
    importBtn: 'Import JSON',
    clearBtn: 'Clear all',
    demoBtn: 'Restore demo',
    toastSaved: 'Subscription saved',
    toastDeleted: 'Subscription deleted',
    toastExported: 'Backup downloaded',
    toastImported: 'Backup restored successfully',
    toastImportErr: 'Invalid backup JSON file',
    toastCleared: 'All subscriptions cleared',
    toastDemo: 'Demo subscriptions restored',
    confirmClear: 'Remove all subscriptions?',
    securitySection: 'Privacy & Lock',
    pinSetting: '4-digit PIN lock',
    pinOff: 'Off',
    pinOn: 'On',
    pinSetBtn: 'Set PIN',
    pinChangeBtn: 'Change',
    pinRemoveBtn: 'Remove',
    pinLockNow: 'Lock now',
    pinEnterTitle: 'SubCal Locked',
    pinEnterSub: 'Enter your 4-digit passcode',
    pinWrongSub: 'Incorrect passcode. Try again',
    pinNewTitle: 'Set New PIN',
    pinNewSub: 'Choose a 4-digit passcode',
    pinConfirmTitle: 'Confirm PIN',
    pinConfirmSub: 'Re-enter your 4-digit passcode',
    pinMismatchSub: 'Passcodes did not match. Start over',
    pinSavedToast: 'PIN lock enabled',
    pinRemovedToast: 'PIN lock removed',
    pinCancel: 'Cancel',
    iphoneTipTitle: 'Install as an iPhone App',
    iphoneTipBody: 'In Safari, tap Share (↑) → "Add to Home Screen" for full-screen offline use. All subscription data stays strictly on your device.',
    syncSection: 'PC ↔ iPhone Cloud Sync',
    syncTitle: 'Encrypted Auto-Sync',
    syncConnected: 'Connected · E2E AES-256 live sync',
    syncDisconnected: 'Not linked · Stored on this device only',
    syncNowBtn: 'Sync now',
    syncKeyBtn: 'Connect',
    syncGenCodeBtn: 'Pair code',
    syncCodePlaceholder: 'Enter 6-digit code',
    syncCodeHint: 'Enter this 6-digit code in Settings on your other device (valid 10 min, single-use)',
    syncCodeErr: 'Invalid or expired 6-digit code',
    syncUnlinkBtn: 'Unlink',
    syncPairedToast: 'PC ↔ iPhone cloud sync connected ✓',
    syncDoneToast: 'Synced cleanly ✓',
    syncFailToast: 'Sync failed. Check connection',
    syncPrompt: 'Paste your SubCal sync key:',
    syncUnlinkedToast: 'Cloud sync unlinked',
    aiTitle: 'Gemini AI Assistant',
    aiKeyDesc: 'Enter a free Google Gemini API key once to add, edit, or delete subscriptions in plain language across both iPhone & PC. Your key is AES-256 encrypted and synced automatically.',
    aiGetKey: 'Get free Gemini API key (Google AI Studio) ↗',
    aiKeyPlaceholder: 'Paste AIza... API key',
    aiSaveKey: 'Connect',
    aiChangeKey: 'Key',
    aiKeySavedToast: 'Gemini AI connected ✨',
    aiInputPlaceholder: 'e.g. Add Netflix $17.99 on the 15th',
    aiThinking: 'Thinking...',
    aiUndo: 'Undo',
    aiUndoneToast: 'Reverted last AI change',
    aiChips: [
      'Add Spotify $12.99 every 18th',
      'Add ChatGPT Plus $20 on the 5th',
      'Summarize my monthly spend'
    ]
  }
};

function createStarterSubscriptions() {
  return [
    {
      id: 'sub_notion',
      name: 'Notion',
      price: 12.00,
      currency: 'USD',
      cycle: 'monthly',
      billingDay: 2,
      billingMonth: 0,
      category: 'productivity',
      iconKey: 'notion',
      memo: 'Plus Plan',
      paused: false
    },
    {
      id: 'sub_googleone',
      name: 'Google One',
      price: 2.99,
      currency: 'USD',
      cycle: 'monthly',
      billingDay: 6,
      billingMonth: 0,
      category: 'cloud',
      iconKey: 'googleone',
      memo: '200GB Storage',
      paused: false
    },
    {
      id: 'sub_spotify',
      name: 'Spotify',
      price: 12.99,
      currency: 'USD',
      cycle: 'monthly',
      billingDay: 18,
      billingMonth: 0,
      category: 'entertainment',
      iconKey: 'spotify',
      memo: 'Individual',
      paused: false
    },
    {
      id: 'sub_figma',
      name: 'Figma',
      price: 16.00,
      currency: 'USD',
      cycle: 'monthly',
      billingDay: 21,
      billingMonth: 0,
      category: 'productivity',
      iconKey: 'figma',
      memo: 'Professional Seat',
      paused: false
    },
    {
      id: 'sub_dropbox',
      name: 'Dropbox',
      price: 11.99,
      currency: 'USD',
      cycle: 'monthly',
      billingDay: 24,
      billingMonth: 0,
      category: 'cloud',
      iconKey: 'dropbox',
      memo: 'Plus 2TB',
      paused: false
    },
    {
      id: 'sub_netflix',
      name: 'Netflix',
      price: 17.99,
      currency: 'USD',
      cycle: 'monthly',
      billingDay: 28,
      billingMonth: 0,
      category: 'entertainment',
      iconKey: 'netflix',
      memo: 'Standard',
      paused: false
    }
  ];
}

function defaultState() {
  return {
    subscriptions: [],
    paidOverrides: {}, // key: `${year}-${month}-${subId}` -> true/false
    updatedAt: 0,
    settings: {
      lang: 'ko',
      displayCurrency: 'KRW',
      usdToKrw: 1450,
      theme: 'light',
      uiStyle: 'liquid',
      weekStart: 'mon',
      soundEnabled: true,
      sortBy: 'date', // 'date' | 'priceDesc' | 'priceAsc' | 'name'
      heroMode: 'remaining', // 'remaining' | 'total' (only relevant on current month)
      pinHash: null, // SHA-256 hash of optional 4-digit personal PIN
      geminiApiKey: '', // Stored encrypted inside sync vault, never in code
      demoClearedV2: true
    }
  };
}

const STARTER_IDS = new Set([
  'sub_notion', 'sub_googleone', 'sub_spotify',
  'sub_figma', 'sub_dropbox', 'sub_netflix'
]);

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    const def = defaultState();
    let subs = Array.isArray(parsed.subscriptions) ? parsed.subscriptions : [];
    const settings = { ...def.settings, ...(parsed.settings || {}) };

    // If user previously loaded untouched starter demo items, clear them once cleanly
    if (!parsed.settings?.demoClearedV2 && subs.length > 0 && subs.every((s) => STARTER_IDS.has(s.id))) {
      subs = [];
      settings.demoClearedV2 = true;
      const cleaned = { subscriptions: subs, paidOverrides: {}, settings };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cleaned));
      return cleaned;
    }

    settings.demoClearedV2 = true;
    return {
      subscriptions: subs,
      paidOverrides: parsed.paidOverrides && typeof parsed.paidOverrides === 'object' ? parsed.paidOverrides : {},
      updatedAt: Number(parsed.updatedAt) || 0,
      settings
    };
  } catch {
    return defaultState();
  }
}

function saveState(skipCloudPush = false) {
  if (!skipCloudPush) {
    state.updatedAt = Date.now();
  }
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn('Failed to persist state:', e);
  }
  if (!skipCloudPush && Sync) {
    Sync.schedulePush();
  }
}

// Global App State
let state = loadState();
const nowDate = new Date();
let viewYear = nowDate.getFullYear();
let viewMonth = nowDate.getMonth();
let isFlipping = false;
let lastHeroFormatted = '';
let toastTimer = null;
let aiChatHistory = [];
let aiUndoSnapshot = null;
let sheetCleanupFn = null;

// DOM References
const $ = (id) => document.getElementById(id);
const appTitleEl = $('appTitle');
const heroAmountEl = $('heroAmount');
const heroSubtitleEl = $('heroSubtitle');
const spiralRingsEl = $('spiralRings');
const calendarStageEl = $('calendarStage');
const calendarPageEl = $('calendarPage');
const upcomingTitleEl = $('upcomingTitle');
const upcomingCountEl = $('upcomingCount');
const upcomingListEl = $('upcomingList');
const sortLabelEl = $('sortLabel');
const sortMenuEl = $('sortMenu');
const btnSortEl = $('btnSort');
const sheetBackdropEl = $('sheetBackdrop');
const sheetEl = $('sheet');
const sheetContentEl = $('sheetContent');
const toastEl = $('toast');
const lockOverlayEl = $('lockOverlay');
const lockTitleEl = $('lockTitle');
const lockSubtitleEl = $('lockSubtitle');
const lockDotsEl = $('lockDots');
const lockActionLeftEl = $('lockActionLeft');

let lockState = {
  mode: null, // 'unlock' | 'setup1' | 'setup2' | 'remove'
  buffer: '',
  firstPin: '',
  hiddenAt: 0
};

function t() {
  return I18N[state.settings.lang] || I18N.ko;
}

// ---------- Currency & Math Helpers ----------

function convertAmount(amount, fromCurrency, toCurrency) {
  const num = Number(amount) || 0;
  if (fromCurrency === toCurrency) return num;
  const rate = Number(state.settings.usdToKrw) || 1450;
  if (fromCurrency === 'USD' && toCurrency === 'KRW') return num * rate;
  if (fromCurrency === 'KRW' && toCurrency === 'USD') return num / rate;
  return num;
}

function formatMoney(amount, currency = state.settings.displayCurrency) {
  const num = Number(amount) || 0;
  if (currency === 'KRW') {
    return `₩${Math.round(num).toLocaleString('ko-KR')}`;
  }
  return `$${num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

function getMonthOccurrences(year, month) {
  const daysInMonth = getDaysInMonth(year, month);
  const today = new Date();
  const todayY = today.getFullYear();
  const todayM = today.getMonth();
  const todayD = today.getDate();

  const items = [];

  for (const sub of state.subscriptions) {
    if (sub.paused) continue;
    const cycle = sub.cycle || 'monthly';
    const bMonth = Number.isInteger(sub.billingMonth) ? sub.billingMonth : 0;
    const bDay = Math.max(1, Math.min(31, Number(sub.billingDay) || 1));

    let billingDays = [];

    if (cycle === 'monthly') {
      billingDays.push(Math.min(bDay, daysInMonth));
    } else if (cycle === 'yearly') {
      if (month === bMonth) {
        billingDays.push(Math.min(bDay, daysInMonth));
      }
    } else if (cycle === 'quarterly') {
      if (((month - bMonth) % 3 + 3) % 3 === 0) {
        billingDays.push(Math.min(bDay, daysInMonth));
      }
    } else if (cycle === 'weekly') {
      // Every week matching the weekday of billingDay (1..7 => Mon..Sun or day-of-month anchor)
      const anchorWeekday = bDay % 7;
      for (let d = 1; d <= daysInMonth; d++) {
        if (new Date(year, month, d).getDay() === anchorWeekday) {
          billingDays.push(d);
        }
      }
    }

    for (const day of billingDays) {
      const overrideKey = `${year}-${month}-${sub.id}-${day}`;
      const legacyKey = `${year}-${month}-${sub.id}`;
      let isPaid;

      if (overrideKey in state.paidOverrides) {
        isPaid = state.paidOverrides[overrideKey];
      } else if (legacyKey in state.paidOverrides) {
        isPaid = state.paidOverrides[legacyKey];
      } else {
        if (year < todayY || (year === todayY && month < todayM)) {
          isPaid = true;
        } else if (year === todayY && month === todayM) {
          isPaid = day < todayD;
        } else {
          isPaid = false;
        }
      }

      const rawDisplayAmount = convertAmount(sub.price, sub.currency || 'USD', state.settings.displayCurrency);
      const displayAmount = state.settings.displayCurrency === 'KRW'
        ? Math.round(rawDisplayAmount)
        : Math.round(rawDisplayAmount * 100) / 100;

      items.push({
        sub,
        day,
        date: new Date(year, month, day),
        isPaid,
        overrideKey,
        displayAmount
      });
    }
  }

  return items;
}

function getMonthlyEquivalent(sub) {
  const rawBase = convertAmount(sub.price, sub.currency || 'USD', state.settings.displayCurrency);
  const base = state.settings.displayCurrency === 'KRW'
    ? Math.round(rawBase)
    : Math.round(rawBase * 100) / 100;
  switch (sub.cycle) {
    case 'yearly': return base / 12;
    case 'quarterly': return base / 3;
    case 'weekly': return (base * 52) / 12;
    default: return base;
  }
}

function formatFriendlyDate(date) {
  const tr = t();
  const today = new Date();
  const t0 = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const d0 = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const diffDays = Math.round((d0 - t0) / 86400000);
  const shortStr = tr.formatShortDate(date.getMonth(), date.getDate());

  if (diffDays === 0) return `${tr.todayLabel}, ${shortStr}`;
  if (diffDays === 1) return `${tr.tomorrowLabel}, ${shortStr}`;
  if (diffDays === -1) return `${tr.yesterdayLabel}, ${shortStr}`;
  return `${tr.dayNames[date.getDay()]}, ${shortStr}`;
}

// ---------- Rolling Odometer Counter ----------

function renderOdometer(formattedStr, animate = true) {
  heroAmountEl.setAttribute('aria-label', formattedStr);
  if (!animate || !lastHeroFormatted) {
    heroAmountEl.innerHTML = buildOdometerHtml(formattedStr);
    lastHeroFormatted = formattedStr;
    return;
  }

  if (formattedStr === lastHeroFormatted) return;

  // Rebuild with starting digits aligned from right (least significant digit)
  const prevDigits = lastHeroFormatted.split('');
  const nextChars = formattedStr.split('');

  // Extract only digit arrays right-aligned for smooth slot rolling
  const oldDigitSeq = prevDigits.filter((c) => /\d/.test(c));
  const newDigitSeq = nextChars.filter((c) => /\d/.test(c));
  const offset = newDigitSeq.length - oldDigitSeq.length;

  let digitIdx = 0;
  const html = nextChars
    .map((ch) => {
      if (!/\d/.test(ch)) {
        return `<span class="odometer-static">${ch}</span>`;
      }
      const targetNum = Number(ch);
      const oldPos = digitIdx - offset;
      const startNum = oldPos >= 0 && oldPos < oldDigitSeq.length ? Number(oldDigitSeq[oldPos]) : 0;
      digitIdx++;

      const digitsCol = Array.from({ length: 10 }, (_, n) => `<span class="odometer-digit">${n}</span>`).join('');
      return `<span class="odometer-slot" aria-hidden="true">
        <span class="odometer-ribbon" data-target="${targetNum}" style="transform:translateY(${-startNum * 46}px)">
          ${digitsCol}
        </span>
      </span>`;
    })
    .join('');

  heroAmountEl.innerHTML = html;
  lastHeroFormatted = formattedStr;

  // Trigger smooth GPU transform on next frame
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      const ribbons = heroAmountEl.querySelectorAll('.odometer-ribbon');
      ribbons.forEach((ribbon, idx) => {
        const targetNum = Number(ribbon.dataset.target);
        const currentTransform = ribbon.style.transform;
        const targetTransform = `translateY(${-targetNum * 46}px)`;
        if (currentTransform !== targetTransform) {
          ribbon.classList.add('rolling');
          ribbon.style.transitionDelay = `${idx * 18}ms`;
          ribbon.style.transform = targetTransform;
          setTimeout(() => ribbon.classList.remove('rolling'), 340 + idx * 18);
        }
      });
    });
  });
}

function buildOdometerHtml(formattedStr) {
  return formattedStr
    .split('')
    .map((ch) => {
      if (!/\d/.test(ch)) {
        return `<span class="odometer-static" aria-hidden="true">${ch}</span>`;
      }
      const n = Number(ch);
      const digitsCol = Array.from({ length: 10 }, (_, d) => `<span class="odometer-digit">${d}</span>`).join('');
      return `<span class="odometer-slot" aria-hidden="true">
        <span class="odometer-ribbon" style="transform:translateY(${-n * 46}px)">${digitsCol}</span>
      </span>`;
    })
    .join('');
}

// ---------- Spiral Binding Rings ----------

function buildSpiralRings() {
  const ringCount = 12;
  spiralRingsEl.innerHTML = Array.from({ length: ringCount }, () => `
    <div class="spiral-ring">
      <div class="spiral-hole"></div>
      <div class="spiral-wire"></div>
    </div>
  `).join('');
}

// ---------- Calendar Page HTML Builder ----------

function buildCalendarPageHtml(year, month, occurrences) {
  const tr = t();
  const today = new Date();
  const isCurrentMonth = year === today.getFullYear() && month === today.getMonth();
  const todayDay = today.getDate();

  const daysInMonth = getDaysInMonth(year, month);
  const firstDayOfWeek = new Date(year, month, 1).getDay(); // 0=Sun..6=Sat
  const startMon = state.settings.weekStart === 'mon';
  const leadingBlanks = startMon ? (firstDayOfWeek + 6) % 7 : firstDayOfWeek;
  const prevMonthDays = getDaysInMonth(year, month - 1);

  const totalCells = Math.ceil((leadingBlanks + daysInMonth) / 7) * 7;
  const trailingCount = totalCells - (leadingBlanks + daysInMonth);

  // Group occurrences by day
  const byDay = new Map();
  for (const occ of occurrences) {
    if (!byDay.has(occ.day)) byDay.set(occ.day, []);
    byDay.get(occ.day).push(occ);
  }

  const weekdays = startMon ? tr.weekdaysMon : tr.weekdaysSun;
  const weekdaysHtml = weekdays.map((w) => `<div class="cal-weekday">${w}</div>`).join('');

  let cellsHtml = '';

  // Leading previous-month days
  for (let i = leadingBlanks - 1; i >= 0; i--) {
    const d = prevMonthDays - i;
    cellsHtml += `<div class="cal-cell outside" aria-hidden="true"><span class="cal-day-num">${d}</span></div>`;
  }

  // Current month days
  for (let day = 1; day <= daysInMonth; day++) {
    const isToday = isCurrentMonth && day === todayDay;
    const dayOccs = byDay.get(day);

    if (dayOccs && dayOccs.length > 0) {
      const primary = dayOccs[0];
      const allPaid = dayOccs.every((o) => o.isPaid);
      const tilt = CELL_TILTS[(day + primary.sub.name.length) % CELL_TILTS.length];
      const extraCount = dayOccs.length - 1;
      const subIds = dayOccs.map((o) => o.sub.id).join(',');

      const cellTitle = dayOccs.map((o) => o.sub.name).join(', ');
      cellsHtml += `
        <button class="cal-cell has-sub ${isToday ? 'is-today' : ''}" data-day="${day}" data-sub-ids="${subIds}" aria-label="${year}-${month + 1}-${day} · ${escapeAttr(cellTitle)}" title="${escapeAttr(cellTitle)}">
          <div class="cal-sub-tile ${allPaid ? 'is-paid' : ''}" style="--tilt:${tilt}deg">
            ${extraCount > 0 ? '<div class="cal-sub-stack-peek"></div>' : ''}
            <span class="cal-sub-icon">${renderBrandIcon(primary.sub)}</span>
            ${extraCount > 0 ? `<span class="cal-multi-dot">+${extraCount}</span>` : ''}
            <span class="cal-day-badge">
              ${allPaid ? `<span class="cal-badge-check"><svg width="8" height="8" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="2.2 6.2 4.8 8.8 9.8 3.2"/></svg></span>` : ''}
              <span>${day}</span>
            </span>
          </div>
        </button>
      `;
    } else {
      cellsHtml += `
        <button class="cal-cell ${isToday ? 'is-today' : ''}" data-day="${day}" aria-label="${year}-${month + 1}-${day}">
          <span class="cal-day-num">${day}</span>
        </button>
      `;
    }
  }

  // Trailing next-month days
  for (let d = 1; d <= trailingCount; d++) {
    cellsHtml += `<div class="cal-cell outside" aria-hidden="true"><span class="cal-day-num">${d}</span></div>`;
  }

  return `
    <div class="cal-header">
      <div class="cal-month-group">
        <span class="cal-month-name">${tr.monthName(month)}</span>
        <span class="cal-year">${year}</span>
        ${!isCurrentMonth ? `<button class="cal-today-pill" data-action="goto-today">${tr.todayBtn}</button>` : ''}
      </div>
      <div class="cal-nav">
        <button class="cal-nav-btn" data-action="prev-month" aria-label="Previous month">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </button>
        <button class="cal-nav-btn" data-action="next-month" aria-label="Next month">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </button>
      </div>
    </div>
    <div class="cal-weekdays">${weekdaysHtml}</div>
    <div class="cal-grid">${cellsHtml}</div>
  `;
}

// ---------- Hero & Upcoming List Rendering ----------

function updateHeroSummary(occurrences, animate = true) {
  const tr = t();
  const today = new Date();
  const isCurrentMonth = viewYear === today.getFullYear() && viewMonth === today.getMonth();
  const isPastMonth = viewYear < today.getFullYear() || (viewYear === today.getFullYear() && viewMonth < today.getMonth());

  let total = 0;
  let subtitle = '';

  if (isCurrentMonth) {
    if (state.settings.heroMode === 'remaining') {
      total = occurrences.filter((o) => !o.isPaid).reduce((acc, o) => acc + o.displayAmount, 0);
      subtitle = tr.remainingThisMonth;
    } else {
      total = occurrences.reduce((acc, o) => acc + o.displayAmount, 0);
      subtitle = tr.totalThisMonth;
    }
  } else if (isPastMonth) {
    total = occurrences.reduce((acc, o) => acc + o.displayAmount, 0);
    subtitle = tr.paidInMonth(viewMonth + 1, tr.monthName(viewMonth));
  } else {
    total = occurrences.reduce((acc, o) => acc + o.displayAmount, 0);
    subtitle = tr.dueInMonth(viewMonth + 1, tr.monthName(viewMonth));
  }

  const formatted = formatMoney(total);
  renderOdometer(formatted, animate);

  if (heroSubtitleEl.textContent !== subtitle) {
    heroSubtitleEl.classList.add('fading');
    setTimeout(() => {
      heroSubtitleEl.textContent = subtitle;
      heroSubtitleEl.classList.remove('fading');
    }, 130);
  }
}

function sortOccurrences(list) {
  const arr = [...list];
  switch (state.settings.sortBy) {
    case 'priceDesc':
      return arr.sort((a, b) => b.displayAmount - a.displayAmount || a.day - b.day);
    case 'priceAsc':
      return arr.sort((a, b) => a.displayAmount - b.displayAmount || a.day - b.day);
    case 'name':
      return arr.sort((a, b) => a.sub.name.localeCompare(b.sub.name));
    default:
      return arr.sort((a, b) => a.day - b.day || b.displayAmount - a.displayAmount);
  }
}

function renderUpcomingList(occurrences) {
  const tr = t();
  const today = new Date();
  const isCurrentMonth = viewYear === today.getFullYear() && viewMonth === today.getMonth();
  const isPastMonth = viewYear < today.getFullYear() || (viewYear === today.getFullYear() && viewMonth < today.getMonth());

  const upcomingItems = sortOccurrences(occurrences.filter((o) => !o.isPaid));
  const paidItems = sortOccurrences(occurrences.filter((o) => o.isPaid));

  if (isPastMonth) {
    upcomingTitleEl.textContent = tr.paidList;
    upcomingCountEl.textContent = paidItems.length > 0 ? `${paidItems.length}` : '';
  } else if (isCurrentMonth) {
    upcomingTitleEl.textContent = tr.upcoming;
    upcomingCountEl.textContent = upcomingItems.length > 0 ? `${upcomingItems.length}` : '';
  } else {
    upcomingTitleEl.textContent = tr.upcoming;
    upcomingCountEl.textContent = occurrences.length > 0 ? `${occurrences.length}` : '';
  }

  renderSortControl();

  if (occurrences.length === 0) {
    upcomingListEl.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-title">${tr.emptyTitle}</div>
        <div class="empty-state-desc">${tr.emptyDesc}</div>
        <button class="btn btn-primary btn-sm" id="btnEmptyAdd">+ ${tr.addSub}</button>
      </div>
    `;
    const btnEmptyAdd = $('btnEmptyAdd');
    if (btnEmptyAdd) btnEmptyAdd.onclick = () => openSubscriptionForm();
    updateListBlur();
    return;
  }

  let html = '';

  if (isPastMonth) {
    html += paidItems.map((occ) => renderSubRow(occ)).join('');
  } else {
    html += upcomingItems.map((occ) => renderSubRow(occ)).join('');
    if (paidItems.length > 0) {
      html += `<div class="list-section-divider">${tr.paidDivider} (${paidItems.length})</div>`;
      html += paidItems.map((occ) => renderSubRow(occ)).join('');
    }
  }

  upcomingListEl.innerHTML = html;
  upcomingListEl.scrollTop = 0;

  // Bind row hover-sync & click
  upcomingListEl.querySelectorAll('.sub-row').forEach((row) => {
    const subId = row.dataset.subId;
    const day = Number(row.dataset.day);

    row.addEventListener('mouseenter', () => {
      highlightCalendarCell(day, true);
    });
    row.addEventListener('mouseleave', () => {
      highlightCalendarCell(day, false);
    });
    row.addEventListener('click', () => {
      const occ = occurrences.find((o) => o.sub.id === subId && o.day === day);
      if (occ) openDetailSheet(occ);
    });
  });

  requestAnimationFrame(updateListBlur);
}

function renderSubRow(occ) {
  const tr = t();
  const { sub, date, isPaid, displayAmount, day } = occ;
  const subCurrency = sub.currency || 'USD';
  const showOrig = subCurrency !== state.settings.displayCurrency;
  const cycleLabel = sub.cycle && sub.cycle !== 'monthly' ? tr[`cycle${cap(sub.cycle)}`] : '';

  return `
    <div class="sub-row ${isPaid ? 'is-paid' : ''}" data-sub-id="${escapeAttr(sub.id)}" data-day="${day}" tabindex="0">
      <div class="sub-row-icon">${renderBrandIcon(sub)}</div>
      <div class="sub-row-info">
        <div class="sub-row-name">
          <span>${escapeHtml(sub.name)}</span>
          ${cycleLabel ? `<span class="cycle-chip">${cycleLabel}</span>` : ''}
          ${isPaid ? `<span class="paid-chip">${tr.paidTag}</span>` : ''}
        </div>
        <div class="sub-row-date">${formatFriendlyDate(date)}</div>
      </div>
      <div class="sub-row-price-col">
        <div class="sub-row-price">${formatMoney(displayAmount)}</div>
        ${showOrig ? `<div class="sub-row-orig-price">${formatMoney(sub.price, subCurrency)}</div>` : ''}
      </div>
    </div>
  `;
}

function highlightCalendarCell(day, active) {
  const cell = calendarPageEl.querySelector(`.cal-cell[data-day="${day}"]`);
  if (cell) cell.classList.toggle('highlighted', active);
}

function renderSortControl() {
  const tr = t();
  const options = [
    { id: 'date', label: tr.sortDate },
    { id: 'priceDesc', label: tr.sortPriceDesc },
    { id: 'priceAsc', label: tr.sortPriceAsc },
    { id: 'name', label: tr.sortName }
  ];
  const current = options.find((o) => o.id === state.settings.sortBy) || options[0];
  sortLabelEl.textContent = current.label;

  sortMenuEl.innerHTML = options
    .map(
      (opt) => `
      <button class="sort-option ${opt.id === current.id ? 'active' : ''}" data-sort="${opt.id}">
        <span>${opt.label}</span>
        ${opt.id === current.id ? '<span>✓</span>' : ''}
      </button>
    `
    )
    .join('');

  sortMenuEl.querySelectorAll('.sort-option').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      state.settings.sortBy = btn.dataset.sort;
      saveState();
      closeSortMenu();
      renderUpcomingList(getMonthOccurrences(viewYear, viewMonth));
    });
  });
}

// ---------- Progressive Edge-Blur on Scrollable List (Matches frames 00:03.667 -> 00:04.000) ----------

function updateListBlur() {
  const listRect = upcomingListEl.getBoundingClientRect();
  const scrollFadeTop = document.querySelector('.scroll-fade-top');
  const scrollFadeBottom = document.querySelector('.scroll-fade-bottom');

  const canScrollTop = upcomingListEl.scrollTop > 4;
  const canScrollBottom = upcomingListEl.scrollHeight - upcomingListEl.scrollTop - upcomingListEl.clientHeight > 6;

  if (scrollFadeTop) scrollFadeTop.style.opacity = canScrollTop ? '1' : '0';
  if (scrollFadeBottom) scrollFadeBottom.style.opacity = canScrollBottom ? '1' : '0';

  const rows = upcomingListEl.querySelectorAll('.sub-row');
  const fadeZone = 38;

  rows.forEach((row) => {
    const r = row.getBoundingClientRect();
    let edgeFactor = 0;

    if (canScrollTop) {
      const distFromTop = r.top - listRect.top;
      if (distFromTop < fadeZone) {
        edgeFactor = Math.max(edgeFactor, Math.min(1, (fadeZone - distFromTop) / (fadeZone + 18)));
      }
    }

    if (canScrollBottom) {
      const distFromBottom = listRect.bottom - r.bottom;
      if (distFromBottom < fadeZone) {
        edgeFactor = Math.max(edgeFactor, Math.min(1, (fadeZone - distFromBottom) / (fadeZone + 18)));
      }
    }

    if (edgeFactor > 0.02) {
      const blurPx = (edgeFactor * 4.2).toFixed(2);
      const baseOpacity = row.classList.contains('is-paid') ? 0.62 : 1;
      const opacity = (baseOpacity * (1 - edgeFactor * 0.72)).toFixed(3);
      const scale = (1 - edgeFactor * 0.032).toFixed(4);
      row.style.filter = `blur(${blurPx}px)`;
      row.style.opacity = opacity;
      row.style.transform = `scale(${scale})`;
    } else {
      row.style.filter = '';
      row.style.opacity = '';
      row.style.transform = '';
    }
  });
}

// ---------- Month Switching with Physical Page-Curl ----------

function navigateMonth(delta) {
  if (isFlipping) return;
  isFlipping = true;

  const oldHtml = calendarPageEl.innerHTML;

  let nextM = viewMonth + delta;
  let nextY = viewYear;
  if (nextM > 11) {
    nextM = 0;
    nextY++;
  } else if (nextM < 0) {
    nextM = 11;
    nextY--;
  }

  viewYear = nextY;
  viewMonth = nextM;

  const newOccurrences = getMonthOccurrences(viewYear, viewMonth);
  const newHtml = buildCalendarPageHtml(viewYear, viewMonth, newOccurrences);

  if (delta > 0) {
    // Next month: render NEW page underneath immediately, curl OLD page upward over spiral rings
    calendarPageEl.innerHTML = newHtml;
    bindCalendarEvents(newOccurrences);

    runPageCurl({
      stageEl: calendarStageEl,
      currentPageEl: calendarPageEl,
      outgoingHtml: oldHtml,
      direction: 1,
      soundEnabled: state.settings.soundEnabled,
      onMidpoint: () => {
        updateHeroSummary(newOccurrences, true);
        renderUpcomingList(newOccurrences);
      },
      onComplete: () => {
        isFlipping = false;
      }
    });
  } else {
    // Previous month: keep OLD page underneath while NEW page uncurls downward from spiral rings
    runPageCurl({
      stageEl: calendarStageEl,
      currentPageEl: calendarPageEl,
      outgoingHtml: newHtml,
      direction: -1,
      soundEnabled: state.settings.soundEnabled,
      onMidpoint: () => {
        updateHeroSummary(newOccurrences, true);
        renderUpcomingList(newOccurrences);
      },
      onComplete: () => {
        calendarPageEl.innerHTML = newHtml;
        bindCalendarEvents(newOccurrences);
        isFlipping = false;
      }
    });
  }
}

function jumpToToday() {
  const today = new Date();
  const targetY = today.getFullYear();
  const targetM = today.getMonth();
  if (targetY === viewYear && targetM === viewMonth) return;

  const diff = (targetY - viewYear) * 12 + (targetM - viewMonth);
  const oldHtml = calendarPageEl.innerHTML;
  viewYear = targetY;
  viewMonth = targetM;
  const newOccurrences = getMonthOccurrences(viewYear, viewMonth);
  const newHtml = buildCalendarPageHtml(viewYear, viewMonth, newOccurrences);

  if (isFlipping) {
    calendarPageEl.innerHTML = newHtml;
    bindCalendarEvents(newOccurrences);
    updateHeroSummary(newOccurrences, true);
    renderUpcomingList(newOccurrences);
    return;
  }

  isFlipping = true;
  if (diff > 0) {
    calendarPageEl.innerHTML = newHtml;
    bindCalendarEvents(newOccurrences);
    runPageCurl({
      stageEl: calendarStageEl,
      currentPageEl: calendarPageEl,
      outgoingHtml: oldHtml,
      direction: 1,
      soundEnabled: state.settings.soundEnabled,
      onMidpoint: () => {
        updateHeroSummary(newOccurrences, true);
        renderUpcomingList(newOccurrences);
      },
      onComplete: () => { isFlipping = false; }
    });
  } else {
    runPageCurl({
      stageEl: calendarStageEl,
      currentPageEl: calendarPageEl,
      outgoingHtml: newHtml,
      direction: -1,
      soundEnabled: state.settings.soundEnabled,
      onMidpoint: () => {
        updateHeroSummary(newOccurrences, true);
        renderUpcomingList(newOccurrences);
      },
      onComplete: () => {
        calendarPageEl.innerHTML = newHtml;
        bindCalendarEvents(newOccurrences);
        isFlipping = false;
      }
    });
  }
}

function bindCalendarEvents(occurrences) {
  const prevBtn = calendarPageEl.querySelector('[data-action="prev-month"]');
  const nextBtn = calendarPageEl.querySelector('[data-action="next-month"]');
  const todayBtn = calendarPageEl.querySelector('[data-action="goto-today"]');

  if (prevBtn) prevBtn.addEventListener('click', () => navigateMonth(-1));
  if (nextBtn) nextBtn.addEventListener('click', () => navigateMonth(1));
  if (todayBtn) todayBtn.addEventListener('click', () => jumpToToday());

  // Click on date cells
  calendarPageEl.querySelectorAll('.cal-cell[data-day]').forEach((cell) => {
    cell.addEventListener('click', () => {
      const day = Number(cell.dataset.day);
      const dayOccs = occurrences.filter((o) => o.day === day);
      if (dayOccs.length === 1) {
        openDetailSheet(dayOccs[0]);
      } else if (dayOccs.length > 1) {
        openDayListSheet(day, dayOccs);
      } else {
        openSubscriptionForm(null, day);
      }
    });
  });
}

// ---------- Full App Render ----------

function renderAll(animateHero = false) {
  const uiStyle = state.settings.uiStyle || 'liquid';
  document.documentElement.setAttribute('data-theme', state.settings.theme);
  document.documentElement.setAttribute('data-style', uiStyle);
  document.documentElement.lang = state.settings.lang;
  const metaTheme = $('metaThemeColor');
  if (metaTheme) {
    const color = uiStyle === 'liquid'
      ? (state.settings.theme === 'dark' ? '#030305' : '#C6DCF9')
      : (state.settings.theme === 'dark' ? '#111114' : '#FFFFFF');
    metaTheme.setAttribute('content', color);
  }
  appTitleEl.textContent = t().appTitle;

  const occurrences = getMonthOccurrences(viewYear, viewMonth);
  calendarPageEl.innerHTML = buildCalendarPageHtml(viewYear, viewMonth, occurrences);
  bindCalendarEvents(occurrences);
  updateHeroSummary(occurrences, animateHero);
  renderUpcomingList(occurrences);
}

// ---------- Modal Sheets ----------

function openSheet(html) {
  sheetContentEl.innerHTML = html;
  sheetBackdropEl.classList.add('open');
  sheetEl.classList.add('open');
  sheetBackdropEl.setAttribute('aria-hidden', 'false');
  sheetEl.setAttribute('aria-hidden', 'false');
}

function closeSheet() {
  if (sheetCleanupFn) {
    sheetCleanupFn();
    sheetCleanupFn = null;
  }
  sheetBackdropEl.classList.remove('open');
  sheetEl.classList.remove('open');
  sheetBackdropEl.setAttribute('aria-hidden', 'true');
  sheetEl.setAttribute('aria-hidden', 'true');
}

function openDayListSheet(day, dayOccs) {
  const tr = t();
  openSheet(`
    <div class="sheet-header">
      <h3 class="sheet-title">${tr.daySheetTitle(viewMonth, day)}</h3>
      <button class="sheet-close" id="btnCloseSheet">✕</button>
    </div>
    <div>
      ${dayOccs.map((occ) => renderSubRow(occ)).join('')}
    </div>
    <div class="btn-row">
      <button class="btn btn-primary" id="btnAddThisDay">+ ${tr.addOnThisDay}</button>
    </div>
  `);

  $('btnCloseSheet').onclick = closeSheet;
  $('btnAddThisDay').onclick = () => openSubscriptionForm(null, day);
  sheetContentEl.querySelectorAll('.sub-row').forEach((row) => {
    row.onclick = () => {
      const occ = dayOccs.find((o) => o.sub.id === row.dataset.subId);
      if (occ) openDetailSheet(occ);
    };
  });
}

function openDetailSheet(occ) {
  const tr = t();
  const { sub, date, isPaid, overrideKey, displayAmount } = occ;
  const subCurrency = sub.currency || 'USD';
  const yearlyCost = getMonthlyEquivalent(sub) * 12;
  const catInfo = CATEGORIES[sub.category] || CATEGORIES.productivity;
  const catLabel = state.settings.lang === 'ko' ? catInfo.ko : catInfo.en;
  const cycleLabel = tr[`cycle${cap(sub.cycle || 'monthly')}`];

  openSheet(`
    <div class="sheet-header">
      <h3 class="sheet-title">${tr.appTitle}</h3>
      <button class="sheet-close" id="btnCloseSheet">✕</button>
    </div>

    <div class="detail-hero">
      <div class="detail-icon">${renderBrandIcon(sub)}</div>
      <div class="detail-meta">
        <div class="detail-name">${escapeHtml(sub.name)}</div>
        <div class="detail-sub">${catLabel} · ${cycleLabel}</div>
      </div>
      <div class="detail-price">${formatMoney(displayAmount)}</div>
    </div>

    <div class="detail-info-list">
      <div class="detail-info-row">
        <span class="detail-info-k">${tr.nextBilling}</span>
        <span class="detail-info-v">${formatFriendlyDate(date)}</span>
      </div>
      <div class="detail-info-row">
        <span class="detail-info-k">${tr.status}</span>
        <span class="detail-info-v" style="color:${isPaid ? '#16A34A' : 'var(--text-primary)'}">
          ${isPaid ? `✓ ${tr.statusPaid}` : tr.statusUpcoming}
        </span>
      </div>
      ${subCurrency !== state.settings.displayCurrency ? `
      <div class="detail-info-row">
        <span class="detail-info-k">${tr.price} (${subCurrency})</span>
        <span class="detail-info-v">${formatMoney(sub.price, subCurrency)}</span>
      </div>` : ''}
      <div class="detail-info-row">
        <span class="detail-info-k">${tr.yearlyImpact}</span>
        <span class="detail-info-v">${formatMoney(yearlyCost)}</span>
      </div>
      ${sub.memo ? `
      <div class="detail-info-row">
        <span class="detail-info-k">${tr.memo}</span>
        <span class="detail-info-v">${escapeHtml(sub.memo)}</span>
      </div>` : ''}
    </div>

    <div class="btn-row" style="margin-top:12px;">
      <button class="btn btn-secondary" id="btnTogglePaid">
        ${isPaid ? tr.markUnpaid : `✓ ${tr.markPaid}`}
      </button>
    </div>
    <div class="btn-row" style="margin-top:10px;">
      <button class="btn btn-primary" id="btnEditSub">${tr.edit}</button>
      <button class="btn btn-danger" id="btnDeleteSub" style="flex:0.55">${tr.delete}</button>
    </div>
  `);

  $('btnCloseSheet').onclick = closeSheet;
  $('btnTogglePaid').onclick = () => {
    state.paidOverrides[overrideKey] = !isPaid;
    saveState();
    closeSheet();
    renderAll(true);
  };
  $('btnEditSub').onclick = () => openSubscriptionForm(sub);
  $('btnDeleteSub').onclick = () => {
    state.subscriptions = state.subscriptions.filter((s) => s.id !== sub.id);
    saveState();
    closeSheet();
    renderAll(true);
    showToast(tr.toastDeleted);
  };
}

function openSubscriptionForm(existingSub = null, presetDay = null) {
  const tr = t();
  const isEdit = Boolean(existingSub);

  let selectedIconKey = existingSub ? existingSub.iconKey || '' : 'netflix';
  let selectedColor = existingSub ? existingSub.customColor || CUSTOM_COLORS[0] : CUSTOM_COLORS[0];

  const defaultDay = existingSub ? existingSub.billingDay : (presetDay || new Date().getDate());
  const defaultMonth = existingSub && Number.isInteger(existingSub.billingMonth) ? existingSub.billingMonth : viewMonth;
  const defaultCurrency = existingSub ? (existingSub.currency || 'KRW') : state.settings.displayCurrency;
  const defaultCycle = existingSub ? (existingSub.cycle || 'monthly') : 'monthly';
  const defaultCategory = existingSub ? (existingSub.category || 'entertainment') : 'entertainment';

  const presetKeys = Object.keys(BRAND_PRESETS);

  const presetsHtml = `
    <button type="button" class="preset-chip ${!selectedIconKey ? 'selected' : ''}" data-preset="">
      <div class="preset-chip-icon">
        <svg viewBox="0 0 40 40" fill="none"><rect width="40" height="40" rx="10" fill="#18181B"/><text x="20" y="25" text-anchor="middle" fill="#FFF" font-size="16" font-weight="700">✦</text></svg>
      </div>
      <span class="preset-chip-label">Custom</span>
    </button>
    ${presetKeys
      .map(
        (key) => `
      <button type="button" class="preset-chip ${selectedIconKey === key ? 'selected' : ''}" data-preset="${key}">
        <div class="preset-chip-icon">${BRAND_PRESETS[key].svg}</div>
        <span class="preset-chip-label">${escapeHtml(BRAND_PRESETS[key].name)}</span>
      </button>
    `
      )
      .join('')}
  `;

  const monthOptions = Array.from({ length: 12 }, (_, m) =>
    `<option value="${m}" ${m === defaultMonth ? 'selected' : ''}>${tr.monthName(m)}</option>`
  ).join('');

  const catOptions = Object.entries(CATEGORIES)
    .map(([k, v]) => `<option value="${k}" ${k === defaultCategory ? 'selected' : ''}>${state.settings.lang === 'ko' ? v.ko : v.en}</option>`)
    .join('');

  openSheet(`
    <div class="sheet-header">
      <h3 class="sheet-title">${isEdit ? tr.editSub : tr.addSub}</h3>
      <button class="sheet-close" id="btnCloseSheet">✕</button>
    </div>

    <div class="preset-search-wrap">
      <span class="preset-search-icon" aria-hidden="true">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
      </span>
      <input class="preset-search-input" id="presetSearch" type="search" autocomplete="off" placeholder="${tr.presetSearchPlaceholder}" />
    </div>

    <div class="preset-strip-wrap">
      <button type="button" class="preset-nav-btn left hidden" id="presetPrev" aria-label="Scroll presets left">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
      </button>
      <div class="preset-strip" id="presetStrip">${presetsHtml}</div>
      <button type="button" class="preset-nav-btn right" id="presetNext" aria-label="Scroll presets right">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
      </button>
    </div>

    <form id="subForm">
      <div class="form-group">
        <label class="form-label">${tr.serviceName}</label>
        <input class="form-input" id="fName" type="text" required placeholder="${tr.servicePlaceholder}" value="${escapeAttr(existingSub ? existingSub.name : '')}" />
      </div>

      <div class="form-row-3 form-group">
        <div>
          <label class="form-label">${tr.price}</label>
          <input class="form-input" id="fPrice" type="number" step="0.01" min="0" required placeholder="0" value="${existingSub ? existingSub.price : ''}" />
        </div>
        <div>
          <label class="form-label">${tr.currency}</label>
          <select class="form-select" id="fCurrency">
            <option value="KRW" ${defaultCurrency === 'KRW' ? 'selected' : ''}>₩ KRW</option>
            <option value="USD" ${defaultCurrency === 'USD' ? 'selected' : ''}>$ USD</option>
          </select>
        </div>
        <div>
          <label class="form-label">${tr.cycle}</label>
          <select class="form-select" id="fCycle">
            <option value="monthly" ${defaultCycle === 'monthly' ? 'selected' : ''}>${tr.cycleMonthly}</option>
            <option value="yearly" ${defaultCycle === 'yearly' ? 'selected' : ''}>${tr.cycleYearly}</option>
            <option value="quarterly" ${defaultCycle === 'quarterly' ? 'selected' : ''}>${tr.cycleQuarterly}</option>
            <option value="weekly" ${defaultCycle === 'weekly' ? 'selected' : ''}>${tr.cycleWeekly}</option>
          </select>
        </div>
      </div>

      <div class="form-row form-group">
        <div>
          <label class="form-label">${tr.billingDay}</label>
          <input class="form-input" id="fDay" type="number" min="1" max="31" required value="${defaultDay}" />
        </div>
        <div id="fMonthWrap" style="display:${defaultCycle === 'yearly' || defaultCycle === 'quarterly' ? 'block' : 'none'}">
          <label class="form-label">${tr.billingMonth}</label>
          <select class="form-select" id="fMonth">${monthOptions}</select>
        </div>
        <div id="fCatWrap" style="display:${defaultCycle === 'yearly' || defaultCycle === 'quarterly' ? 'none' : 'block'}">
          <label class="form-label">${tr.category}</label>
          <select class="form-select" id="fCategory">${catOptions}</select>
        </div>
      </div>

      <div class="form-group" id="fCustomBox" style="display:${selectedIconKey ? 'none' : 'block'}">
        <label class="form-label">${tr.customIcon}</label>
        <input class="form-input" id="fGlyph" type="text" maxlength="2" placeholder="${tr.customGlyph}" value="${escapeAttr(existingSub?.customGlyph || '')}" style="margin-bottom:10px;" />
        <div class="color-swatches" id="colorSwatches">
          ${CUSTOM_COLORS.map((c) => `<button type="button" class="color-swatch ${c === selectedColor ? 'selected' : ''}" data-color="${c}" style="background:${c}"></button>`).join('')}
        </div>
      </div>

      <div class="form-group">
        <label class="form-label">${tr.memo}</label>
        <input class="form-input" id="fMemo" type="text" placeholder="${tr.memoPlaceholder}" value="${escapeAttr(existingSub?.memo || '')}" />
      </div>

      <div class="btn-row">
        <button type="button" class="btn btn-secondary" id="btnCancelForm">${tr.cancel}</button>
        <button type="submit" class="btn btn-primary">${tr.save}</button>
      </div>
    </form>
  `);

  $('btnCloseSheet').onclick = closeSheet;
  $('btnCancelForm').onclick = closeSheet;

  const fName = $('fName');
  const fPrice = $('fPrice');
  const fCurrency = $('fCurrency');
  const fCycle = $('fCycle');
  const fCategory = $('fCategory');
  const fCustomBox = $('fCustomBox');
  const fMonthWrap = $('fMonthWrap');
  const fCatWrap = $('fCatWrap');

  // If adding new with default preset 'netflix', prefill cleanly only when user clicks a preset
  if (!isEdit) {
    selectedIconKey = '';
    sheetContentEl.querySelectorAll('.preset-chip').forEach((c) => c.classList.remove('selected'));
    sheetContentEl.querySelector('.preset-chip[data-preset=""]').classList.add('selected');
    fCustomBox.style.display = 'block';
  }

  const presetStrip = $('presetStrip');
  const presetPrev = $('presetPrev');
  const presetNext = $('presetNext');
  const presetSearch = $('presetSearch');

  // PC Mouse UX: wheel-to-horizontal scroll, left/right nav buttons, drag-to-scroll, and live search
  function updatePresetArrows() {
    if (!presetStrip || !presetPrev || !presetNext) return;
    const maxScroll = presetStrip.scrollWidth - presetStrip.clientWidth;
    presetPrev.classList.toggle('hidden', presetStrip.scrollLeft <= 4);
    presetNext.classList.toggle('hidden', maxScroll <= 4 || presetStrip.scrollLeft >= maxScroll - 4);
  }

  if (presetStrip) {
    presetStrip.addEventListener('wheel', (e) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        presetStrip.scrollBy({ left: e.deltaY * 1.4, behavior: 'auto' });
      }
    }, { passive: false });

    presetStrip.addEventListener('scroll', updatePresetArrows, { passive: true });
    requestAnimationFrame(updatePresetArrows);

    // Click-and-drag horizontal scrolling with mouse
    let isDragging = false;
    let dragStartX = 0;
    let dragStartScroll = 0;
    let didDrag = false;

    presetStrip.addEventListener('mousedown', (e) => {
      if (e.button !== 0) return;
      isDragging = true;
      didDrag = false;
      dragStartX = e.clientX;
      dragStartScroll = presetStrip.scrollLeft;
      presetStrip.classList.add('dragging');
    });

    const onMouseMove = (e) => {
      if (!isDragging) return;
      const dx = e.clientX - dragStartX;
      if (Math.abs(dx) > 5) didDrag = true;
      presetStrip.scrollLeft = dragStartScroll - dx;
    };

    const onMouseUp = () => {
      if (!isDragging) return;
      isDragging = false;
      presetStrip.classList.remove('dragging');
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    sheetCleanupFn = () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };

    presetStrip.addEventListener('click', (e) => {
      if (didDrag) {
        e.preventDefault();
        e.stopPropagation();
        didDrag = false;
      }
    }, true);
  }

  if (presetPrev) {
    presetPrev.onclick = () => presetStrip.scrollBy({ left: -210, behavior: 'smooth' });
  }
  if (presetNext) {
    presetNext.onclick = () => presetStrip.scrollBy({ left: 210, behavior: 'smooth' });
  }

  if (presetSearch) {
    const koAliases = {
      netflix: '넷플릭스', spotify: '스포티파이', youtube: '유튜브', chatgpt: '챗지피티 지피티 gpt openai',
      claude: '클로드', gemini: '제미나이', notion: '노션', figma: '피그마', dropbox: '드롭박스',
      googleone: '구글원 구글 원', icloud: '아이클라우드 애플', coupang: '쿠팡 로켓와우 와우',
      naver: '네이버 플러스', cursor: '커서', github: '깃허브 코파일럿', applemusic: '애플뮤직',
      disney: '디즈니', tving: '티빙', adobe: '어도비 포토샵', onepassword: '원패스워드',
      microsoft: '마이크로소프트 오피스 ms', melon: '멜론', baemin: '배민 배달의민족',
      gym: '헬스 피트니스 필라테스', telecom: '통신비 skt kt lgu 인터넷'
    };
    presetSearch.addEventListener('input', () => {
      const q = presetSearch.value.trim().toLowerCase();
      presetStrip.querySelectorAll('.preset-chip').forEach((chip) => {
        const key = chip.dataset.preset;
        if (!key) {
          chip.style.display = '';
          return;
        }
        const name = (BRAND_PRESETS[key]?.name || '').toLowerCase();
        const alias = koAliases[key] || '';
        const match = !q || name.includes(q) || key.includes(q) || alias.includes(q);
        chip.style.display = match ? '' : 'none';
      });
      presetStrip.scrollLeft = 0;
      updatePresetArrows();
    });
  }

  sheetContentEl.querySelectorAll('.preset-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      selectedIconKey = chip.dataset.preset;
      sheetContentEl.querySelectorAll('.preset-chip').forEach((c) => c.classList.remove('selected'));
      chip.classList.add('selected');
      fCustomBox.style.display = selectedIconKey ? 'none' : 'block';

      if (selectedIconKey && BRAND_PRESETS[selectedIconKey]) {
        const p = BRAND_PRESETS[selectedIconKey];
        if (!isEdit || !fName.value.trim()) fName.value = p.name;
        if (!isEdit || !fPrice.value) {
          fPrice.value = p.defaultPrice;
          fCurrency.value = p.defaultCurrency;
        }
        fCategory.value = p.category;
      }
    });
  });

  sheetContentEl.querySelectorAll('.color-swatch').forEach((sw) => {
    sw.addEventListener('click', () => {
      selectedColor = sw.dataset.color;
      sheetContentEl.querySelectorAll('.color-swatch').forEach((s) => s.classList.remove('selected'));
      sw.classList.add('selected');
    });
  });

  fCycle.addEventListener('change', () => {
    const showMonth = fCycle.value === 'yearly' || fCycle.value === 'quarterly';
    fMonthWrap.style.display = showMonth ? 'block' : 'none';
    fCatWrap.style.display = showMonth ? 'none' : 'block';
  });

  $('subForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const payload = {
      id: existingSub ? existingSub.id : `sub_${Date.now()}`,
      name: fName.value.trim(),
      price: Math.max(0, parseFloat(fPrice.value) || 0),
      currency: fCurrency.value,
      cycle: fCycle.value,
      billingDay: Math.max(1, Math.min(31, parseInt($('fDay').value, 10) || 1)),
      billingMonth: parseInt($('fMonth').value, 10) || 0,
      category: fCategory.value,
      iconKey: selectedIconKey || null,
      customColor: selectedColor,
      customGlyph: ($('fGlyph')?.value || '').trim(),
      memo: ($('fMemo').value || '').trim(),
      paused: existingSub ? Boolean(existingSub.paused) : false
    };

    if (!payload.name) return;

    if (isEdit) {
      const idx = state.subscriptions.findIndex((s) => s.id === existingSub.id);
      if (idx >= 0) state.subscriptions[idx] = payload;
    } else {
      state.subscriptions.push(payload);
    }

    saveState();
    closeSheet();
    renderAll(true);
    showToast(tr.toastSaved);
  });

  setTimeout(() => fName.focus(), 180);
}

function openInfoSheet() {
  const tr = t();
  const activeSubs = state.subscriptions.filter((s) => !s.paused);
  const monthlyAvg = activeSubs.reduce((sum, s) => sum + getMonthlyEquivalent(s), 0);
  const yearlyTotal = monthlyAvg * 12;

  // Category breakdown
  const catTotals = {};
  for (const s of activeSubs) {
    const cat = s.category || 'productivity';
    catTotals[cat] = (catTotals[cat] || 0) + getMonthlyEquivalent(s);
  }
  const catEntries = Object.entries(catTotals).sort((a, b) => b[1] - a[1]);
  const maxCat = catEntries.length ? catEntries[0][1] : 1;

  const barsHtml = catEntries.length
    ? catEntries
        .map(([catKey, amt]) => {
          const info = CATEGORIES[catKey] || { ko: catKey, en: catKey, color: '#64748B' };
          const pct = Math.max(6, Math.round((amt / maxCat) * 100));
          return `
            <div class="cat-bar-row">
              <div class="cat-bar-meta">
                <span>${state.settings.lang === 'ko' ? info.ko : info.en}</span>
                <span style="font-variant-numeric:tabular-nums">${formatMoney(amt)}</span>
              </div>
              <div class="cat-bar-track">
                <div class="cat-bar-fill" style="width:${pct}%; background:${info.color}"></div>
              </div>
            </div>
          `;
        })
        .join('')
    : `<div style="font-size:13px; color:var(--text-muted); padding:6px 0;">-</div>`;

  openSheet(`
    <div class="sheet-header">
      <h3 class="sheet-title">${tr.infoTitle}</h3>
      <button class="sheet-close" id="btnCloseSheet">✕</button>
    </div>

    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-label">${tr.monthlyAvg}</div>
        <div class="stat-value">${formatMoney(monthlyAvg)}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">${tr.yearlyTotal}</div>
        <div class="stat-value">${formatMoney(yearlyTotal)}</div>
      </div>
    </div>

    <div class="setting-section-title">${tr.categoryBreakdown} (${activeSubs.length}${tr.countUnit})</div>
    <div class="category-bars">${barsHtml}</div>

    <div class="setting-section-title">${tr.settingsSection}</div>

    <div class="setting-row">
      <div class="setting-label">${tr.langSetting}</div>
      <div class="segmented">
        <button class="seg-btn ${state.settings.lang === 'ko' ? 'active' : ''}" data-set="lang" data-val="ko">한국어</button>
        <button class="seg-btn ${state.settings.lang === 'en' ? 'active' : ''}" data-set="lang" data-val="en">English</button>
      </div>
    </div>

    <div class="setting-row">
      <div class="setting-label">${tr.currencySetting}</div>
      <div class="segmented">
        <button class="seg-btn ${state.settings.displayCurrency === 'KRW' ? 'active' : ''}" data-set="displayCurrency" data-val="KRW">₩ KRW</button>
        <button class="seg-btn ${state.settings.displayCurrency === 'USD' ? 'active' : ''}" data-set="displayCurrency" data-val="USD">$ USD</button>
      </div>
    </div>

    <div class="setting-row">
      <div class="setting-label">${tr.exchangeRate}</div>
      <input class="rate-input" id="inputRate" type="number" step="10" min="500" max="5000" value="${state.settings.usdToKrw}" />
    </div>

    <div class="setting-row">
      <div class="setting-label">${tr.themeSetting}</div>
      <div class="segmented">
        <button class="seg-btn ${state.settings.theme === 'light' ? 'active' : ''}" data-set="theme" data-val="light">${tr.themeLight}</button>
        <button class="seg-btn ${state.settings.theme === 'dark' ? 'active' : ''}" data-set="theme" data-val="dark">${tr.themeDark}</button>
      </div>
    </div>

    <div class="setting-row">
      <div class="setting-label">${tr.uiStyleSetting}</div>
      <div class="segmented">
        <button class="seg-btn ${(state.settings.uiStyle || 'liquid') === 'liquid' ? 'active' : ''}" data-set="uiStyle" data-val="liquid">${tr.uiStyleLiquid}</button>
        <button class="seg-btn ${state.settings.uiStyle === 'classic' ? 'active' : ''}" data-set="uiStyle" data-val="classic">${tr.uiStyleClassic}</button>
      </div>
    </div>

    <div class="setting-row">
      <div class="setting-label">${tr.weekStart}</div>
      <div class="segmented">
        <button class="seg-btn ${state.settings.weekStart === 'mon' ? 'active' : ''}" data-set="weekStart" data-val="mon">${tr.weekMon}</button>
        <button class="seg-btn ${state.settings.weekStart === 'sun' ? 'active' : ''}" data-set="weekStart" data-val="sun">${tr.weekSun}</button>
      </div>
    </div>

    <div class="setting-row">
      <div class="setting-label">${tr.soundSetting}</div>
      <div class="segmented">
        <button class="seg-btn ${state.settings.soundEnabled ? 'active' : ''}" data-set="soundEnabled" data-val="true">ON</button>
        <button class="seg-btn ${!state.settings.soundEnabled ? 'active' : ''}" data-set="soundEnabled" data-val="false">OFF</button>
      </div>
    </div>

    <div class="setting-section-title">${tr.syncSection}</div>
    ${Sync && Sync.getSyncKey() ? `
      <div class="setting-row">
        <div>
          <div class="setting-label">${tr.syncTitle}</div>
          <div class="setting-desc">${tr.syncConnected}</div>
        </div>
        <div style="display:flex; gap:6px; flex-shrink:0;">
          <button class="btn btn-primary btn-sm" id="btnSyncNow">${tr.syncNowBtn}</button>
          <button class="btn btn-danger btn-sm" id="btnSyncUnlink">${tr.syncUnlinkBtn}</button>
        </div>
      </div>
      <div id="pairCodeBox" style="padding:8px 0 4px;">
        <button class="btn btn-secondary" id="btnGenPairCode" style="width:100%; height:38px; font-size:13px;">🔗 ${tr.syncGenCodeBtn}</button>
      </div>
    ` : `
      <div class="setting-row" style="flex-direction:column; align-items:stretch; gap:8px;">
        <div>
          <div class="setting-label">${tr.syncTitle}</div>
          <div class="setting-desc">${tr.syncDisconnected}</div>
        </div>
        <div style="display:flex; gap:8px;">
          <input class="form-input" id="inputPairCode" type="text" inputmode="numeric" maxlength="64" placeholder="${tr.syncCodePlaceholder}" style="height:38px; flex:1;" />
          <button class="btn btn-primary btn-sm" id="btnClaimPair" style="height:38px;">${tr.syncKeyBtn}</button>
        </div>
      </div>
    `}

    <div class="setting-section-title">${tr.securitySection}</div>
    <div class="setting-row">
      <div>
        <div class="setting-label">${tr.pinSetting}</div>
        <div class="setting-desc">${state.settings.pinHash ? tr.pinOn : tr.pinOff}</div>
      </div>
      <div style="display:flex; gap:6px;">
        ${state.settings.pinHash ? `
          <button class="btn btn-secondary btn-sm" id="btnLockNow">${tr.pinLockNow}</button>
          <button class="btn btn-secondary btn-sm" id="btnChangePin">${tr.pinChangeBtn}</button>
          <button class="btn btn-danger btn-sm" id="btnRemovePin">${tr.pinRemoveBtn}</button>
        ` : `
          <button class="btn btn-primary btn-sm" id="btnSetPin">${tr.pinSetBtn}</button>
        `}
      </div>
    </div>

    <div class="setting-section-title">${tr.dataSection}</div>
    <div class="iphone-tip-card">
      <strong>${tr.iphoneTipTitle}</strong>
      ${tr.iphoneTipBody}
    </div>
    <div class="btn-row" style="margin-top:8px;">
      <button class="btn btn-secondary" id="btnExport">${tr.exportBtn}</button>
      <button class="btn btn-secondary" id="btnImport">${tr.importBtn}</button>
    </div>
    <div class="btn-row" style="margin-top:8px;">
      <button class="btn btn-secondary" id="btnRestoreDemo">${tr.demoBtn}</button>
      <button class="btn btn-danger" id="btnClearAll">${tr.clearBtn}</button>
    </div>
    <input type="file" id="fileImport" accept="application/json" style="display:none" />
  `);

  $('btnCloseSheet').onclick = closeSheet;

  sheetContentEl.querySelectorAll('[data-set]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.set;
      let val = btn.dataset.val;
      if (val === 'true') val = true;
      if (val === 'false') val = false;
      state.settings[key] = val;
      saveState();
      renderAll(true);
      openInfoSheet();
    });
  });

  const inputRate = $('inputRate');
  inputRate.addEventListener('change', () => {
    const num = Math.max(100, Number(inputRate.value) || 1450);
    state.settings.usdToKrw = num;
    saveState();
    renderAll(true);
    openInfoSheet();
  });

  if ($('btnSyncNow')) {
    $('btnSyncNow').onclick = async () => {
      const ok = await Sync.pullAndReconcile({ pushIfEmpty: true });
      showToast(ok ? tr.syncDoneToast : tr.syncFailToast);
    };
  }
  if ($('btnGenPairCode')) {
    $('btnGenPairCode').onclick = async () => {
      const btn = $('btnGenPairCode');
      btn.disabled = true;
      try {
        const res = await Sync.createPairingCode();
        const spaced = `${res.code.slice(0, 3)} ${res.code.slice(3)}`;
        $('pairCodeBox').innerHTML = `
          <div class="stat-card" style="text-align:center; padding:14px;">
            <div style="font-size:28px; font-weight:800; letter-spacing:0.16em; font-variant-numeric:tabular-nums;">${spaced}</div>
            <div style="font-size:11.5px; color:var(--text-muted); margin-top:6px;">${tr.syncCodeHint}</div>
          </div>
        `;
      } catch {
        btn.disabled = false;
        showToast(tr.syncFailToast);
      }
    };
  }
  if ($('btnClaimPair')) {
    $('btnClaimPair').onclick = async () => {
      const raw = ($('inputPairCode')?.value || '').trim();
      if (!raw) return;
      const btn = $('btnClaimPair');
      btn.disabled = true;
      try {
        const digits = raw.replace(/\D/g, '');
        if (digits.length === 6 && raw.length <= 8) {
          const ok = await Sync.claimPairingCode(digits);
          if (!ok) throw new Error('PULL_FAIL');
        } else {
          Sync.setSyncKey(raw);
          const ok = await Sync.pullAndReconcile({ pushIfEmpty: true, preferRemote: true });
          if (!ok) throw new Error('PULL_FAIL');
        }
        closeSheet();
        showToast(tr.syncPairedToast);
      } catch {
        btn.disabled = false;
        showToast(tr.syncCodeErr);
      }
    };
  }
  if ($('btnSyncUnlink')) {
    $('btnSyncUnlink').onclick = () => {
      Sync.setSyncKey('');
      updateSyncDot({ connected: false, status: 'idle' });
      openInfoSheet();
      showToast(tr.syncUnlinkedToast);
    };
  }

  if ($('btnSetPin')) $('btnSetPin').onclick = () => { closeSheet(); openPinLock('setup1'); };
  if ($('btnChangePin')) $('btnChangePin').onclick = () => { closeSheet(); openPinLock('setup1'); };
  if ($('btnRemovePin')) $('btnRemovePin').onclick = () => { closeSheet(); openPinLock('remove'); };
  if ($('btnLockNow')) $('btnLockNow').onclick = () => { closeSheet(); openPinLock('unlock'); };

  $('btnExport').onclick = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const dateTag = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `subcal-backup-${dateTag}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(tr.toastExported);
  };

  $('btnImport').onclick = () => $('fileImport').click();
  $('fileImport').onchange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (!Array.isArray(parsed.subscriptions)) throw new Error('Invalid');
        state = {
          subscriptions: parsed.subscriptions,
          paidOverrides: parsed.paidOverrides || {},
          settings: { ...state.settings, ...(parsed.settings || {}) }
        };
        saveState();
        closeSheet();
        renderAll(true);
        showToast(tr.toastImported);
      } catch {
        showToast(tr.toastImportErr);
      }
    };
    reader.readAsText(file);
  };

  $('btnRestoreDemo').onclick = () => {
    state.subscriptions = createStarterSubscriptions();
    state.paidOverrides = {};
    saveState();
    closeSheet();
    renderAll(true);
    showToast(tr.toastDemo);
  };

  $('btnClearAll').onclick = () => {
    if (!confirm(tr.confirmClear)) return;
    state.subscriptions = [];
    state.paidOverrides = {};
    saveState();
    closeSheet();
    renderAll(true);
    showToast(tr.toastCleared);
  };
}

// ---------- Built-in Gemini AI Assistant Sheet ----------

function applyAiActions(actions) {
  const badges = [];
  if (!Array.isArray(actions) || actions.length === 0) return badges;

  aiUndoSnapshot = JSON.stringify({
    subscriptions: state.subscriptions,
    paidOverrides: state.paidOverrides
  });

  const findSub = (act) => {
    if (act.id) {
      const byId = state.subscriptions.find((s) => s.id === act.id);
      if (byId) return byId;
    }
    const q = String(act.matchName || act.name || '').trim().toLowerCase();
    if (!q) return null;
    return state.subscriptions.find((s) => s.name.toLowerCase().includes(q));
  };

  for (const act of actions) {
    if (!act || !act.type) continue;
    if (act.type === 'add') {
      const name = String(act.name || '').trim();
      if (!name) continue;
      const currency = act.currency === 'USD' ? 'USD' : 'KRW';
      const price = Math.max(0, Number(act.price) || 0);
      const day = Math.max(1, Math.min(31, parseInt(act.billingDay, 10) || new Date().getDate()));
      const cycle = ['monthly', 'yearly', 'quarterly', 'weekly'].includes(act.cycle) ? act.cycle : 'monthly';
      const item = {
        id: `sub_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        name,
        price,
        currency,
        cycle,
        billingDay: day,
        billingMonth: Number.isInteger(act.billingMonth) ? Math.max(0, Math.min(11, act.billingMonth)) : new Date().getMonth(),
        category: CATEGORIES[act.category] ? act.category : 'productivity',
        iconKey: act.iconKey && BRAND_PRESETS[act.iconKey] ? act.iconKey : null,
        customColor: CUSTOM_COLORS[Math.floor(Math.random() * CUSTOM_COLORS.length)],
        customGlyph: '',
        memo: String(act.memo || '').trim(),
        paused: false
      };
      state.subscriptions.push(item);
      badges.push({ text: `+ ${name} (${formatMoney(price, currency)} · ${day}일)`, isDel: false });
    } else if (act.type === 'update') {
      const target = findSub(act);
      if (!target) continue;
      if (act.name) target.name = String(act.name).trim();
      if (act.price !== undefined && act.price !== null) target.price = Math.max(0, Number(act.price) || 0);
      if (act.currency === 'KRW' || act.currency === 'USD') target.currency = act.currency;
      if (act.cycle && ['monthly', 'yearly', 'quarterly', 'weekly'].includes(act.cycle)) target.cycle = act.cycle;
      if (act.billingDay) target.billingDay = Math.max(1, Math.min(31, parseInt(act.billingDay, 10) || target.billingDay));
      if (Number.isInteger(act.billingMonth)) target.billingMonth = Math.max(0, Math.min(11, act.billingMonth));
      if (act.category && CATEGORIES[act.category]) target.category = act.category;
      if (act.memo !== undefined) target.memo = String(act.memo || '').trim();
      badges.push({ text: `✎ ${target.name}`, isDel: false });
    } else if (act.type === 'delete') {
      const target = findSub(act);
      if (!target) continue;
      state.subscriptions = state.subscriptions.filter((s) => s.id !== target.id);
      badges.push({ text: `✕ ${target.name}`, isDel: true });
    } else if (act.type === 'mark_paid') {
      const target = findSub(act);
      if (!target) continue;
      const y = parseInt(act.year, 10) || viewYear;
      const mZero = (parseInt(act.month, 10) || (viewMonth + 1)) - 1;
      const key = `${y}-${mZero}-${target.id}-${target.billingDay}`;
      state.paidOverrides[key] = act.paid !== false;
      badges.push({ text: `✓ ${target.name}`, isDel: false });
    }
  }

  if (badges.length > 0) {
    saveState();
    renderAll(true);
  }
  return badges;
}

function openAiSheet(forceKeyEdit = false) {
  const tr = t();
  const hasKey = Boolean(state.settings.geminiApiKey && state.settings.geminiApiKey.trim());

  if (!hasKey || forceKeyEdit) {
    openSheet(`
      <div class="sheet-header">
        <h3 class="sheet-title">✨ ${tr.aiTitle}</h3>
        <button class="sheet-close" id="btnCloseSheet">✕</button>
      </div>
      <div class="ai-key-card">
        <div class="ai-key-desc">${tr.aiKeyDesc}</div>
        <a class="ai-link-btn" href="https://aistudio.google.com/apikey" target="_blank" rel="noopener noreferrer">${tr.aiGetKey}</a>
        <input class="form-input" id="fGeminiKey" type="password" placeholder="${tr.aiKeyPlaceholder}" value="${escapeAttr(state.settings.geminiApiKey || '')}" />
        <div class="btn-row" style="margin-top:12px;">
          ${hasKey ? `<button type="button" class="btn btn-secondary" id="btnCancelKey">${tr.cancel}</button>` : ''}
          <button type="button" class="btn btn-primary" id="btnSaveKey">${tr.aiSaveKey}</button>
        </div>
      </div>
    `);

    $('btnCloseSheet').onclick = closeSheet;
    if ($('btnCancelKey')) $('btnCancelKey').onclick = () => openAiSheet(false);
    $('btnSaveKey').onclick = () => {
      const val = ($('fGeminiKey').value || '').trim();
      state.settings.geminiApiKey = val;
      saveState();
      if (val) {
        showToast(tr.aiKeySavedToast);
        openAiSheet(false);
      } else {
        closeSheet();
      }
    };
    setTimeout(() => $('fGeminiKey')?.focus(), 160);
    return;
  }

  const msgsHtml = aiChatHistory
    .map((m, idx) => {
      const isLastWithUndo = idx === aiChatHistory.length - 1 && m.canUndo && aiUndoSnapshot;
      const badgesHtml = m.badges && m.badges.length
        ? `<div class="ai-action-badges">${m.badges.map((b) => `<span class="ai-badge ${b.isDel ? 'del' : ''}">${escapeHtml(b.text)}</span>`).join('')}</div>`
        : '';
      return `
        <div class="ai-msg ${m.role}">
          <div>${escapeHtml(m.text)}</div>
          ${badgesHtml}
          ${isLastWithUndo ? `<button type="button" class="ai-undo-btn" id="btnAiUndo">↺ ${tr.aiUndo}</button>` : ''}
        </div>
      `;
    })
    .join('');

  openSheet(`
    <div class="sheet-header">
      <h3 class="sheet-title">✨ ${tr.aiTitle}</h3>
      <div style="display:flex; align-items:center; gap:6px;">
        <button class="btn btn-secondary btn-sm" id="btnAiKeyEdit" style="height:28px; font-size:11.5px; padding:0 10px;">${tr.aiChangeKey}</button>
        <button class="sheet-close" id="btnCloseSheet">✕</button>
      </div>
    </div>

    ${aiChatHistory.length === 0 ? `
      <div class="ai-chips" id="aiChips">
        ${tr.aiChips.map((c) => `<button type="button" class="ai-chip" data-prompt="${escapeAttr(c)}">${escapeHtml(c)}</button>`).join('')}
      </div>
    ` : ''}

    <div class="ai-messages" id="aiMessages">${msgsHtml}</div>

    <form class="ai-input-bar" id="aiForm">
      <input class="ai-input" id="aiInput" type="text" autocomplete="off" placeholder="${tr.aiInputPlaceholder}" />
      <button class="ai-send-btn" id="aiSendBtn" type="submit" aria-label="Send">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
          <line x1="12" y1="19" x2="12" y2="5"></line>
          <polyline points="5 12 12 5 19 12"></polyline>
        </svg>
      </button>
    </form>
  `);

  $('btnCloseSheet').onclick = closeSheet;
  $('btnAiKeyEdit').onclick = () => openAiSheet(true);

  const msgsEl = $('aiMessages');
  msgsEl.scrollTop = msgsEl.scrollHeight;

  if ($('btnAiUndo')) {
    $('btnAiUndo').onclick = () => {
      if (!aiUndoSnapshot) return;
      const snap = JSON.parse(aiUndoSnapshot);
      state.subscriptions = snap.subscriptions || [];
      state.paidOverrides = snap.paidOverrides || {};
      aiUndoSnapshot = null;
      saveState();
      renderAll(true);
      showToast(tr.aiUndoneToast);
      openAiSheet(false);
    };
  }

  async function submitPrompt(text) {
    const clean = text.trim();
    if (!clean || !AI) return;
    aiChatHistory.push({ role: 'user', text: clean });
    aiChatHistory.push({ role: 'bot', text: tr.aiThinking });
    openAiSheet(false);

    const sendBtn = $('aiSendBtn');
    if (sendBtn) sendBtn.disabled = true;

    try {
      const result = await AI.askGemini(state.settings.geminiApiKey, clean, state);
      aiChatHistory.pop(); // remove thinking
      const badges = applyAiActions(result.actions);
      aiChatHistory.push({
        role: 'bot',
        text: result.reply || (badges.length ? '완료했어요!' : '확인했어요.'),
        badges,
        canUndo: badges.length > 0
      });
    } catch (err) {
      aiChatHistory.pop();
      aiChatHistory.push({
        role: 'error',
        text: `오류: ${err.message || 'API 요청에 실패했어요. 키를 확인해 주세요.'}`
      });
    }
    if (sheetEl.classList.contains('open')) openAiSheet(false);
  }

  sheetContentEl.querySelectorAll('.ai-chip').forEach((chip) => {
    chip.onclick = () => submitPrompt(chip.dataset.prompt);
  });

  $('aiForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = $('aiInput');
    if (!input) return;
    const val = input.value;
    input.value = '';
    submitPrompt(val);
  });

  setTimeout(() => $('aiInput')?.focus(), 180);
}

// ---------- Utility & Global Listeners ----------

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
}

function closeSortMenu() {
  sortMenuEl.classList.remove('open');
  btnSortEl.setAttribute('aria-expanded', 'false');
}

function cap(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

function escapeAttr(str) {
  return escapeHtml(str);
}

function setupGestureFlip() {
  let startY = null;
  let startX = null;

  calendarStageEl.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button')) return;
    startY = e.clientY;
    startX = e.clientX;
  });

  calendarStageEl.addEventListener('pointerup', (e) => {
    if (startY === null) return;
    const dy = e.clientY - startY;
    const dx = e.clientX - startX;
    startY = null;
    startX = null;

    if (Math.abs(dy) > 42 && Math.abs(dy) > Math.abs(dx)) {
      navigateMonth(dy < 0 ? 1 : -1);
    } else if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy)) {
      navigateMonth(dx < 0 ? 1 : -1);
    }
  });
}

// ---------- Personal 4-Digit PIN Lock ----------

async function hashPin(pin) {
  const salted = `subcal-pin-v1::${pin}`;
  if (window.crypto && window.crypto.subtle) {
    const data = new TextEncoder().encode(salted);
    const digest = await window.crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, '0')).join('');
  }
  // Fallback deterministic hash for non-secure file:// contexts
  let h = 2166136261;
  for (let i = 0; i < salted.length; i++) {
    h ^= salted.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return `fnv_${(h >>> 0).toString(16)}`;
}

function updateLockDots(isError = false) {
  const dots = lockDotsEl.querySelectorAll('.lock-dot');
  dots.forEach((dot, idx) => {
    dot.classList.toggle('filled', idx < lockState.buffer.length);
    dot.classList.toggle('error', isError);
  });
}

function openPinLock(mode) {
  const tr = t();
  lockState.mode = mode;
  lockState.buffer = '';
  if (mode === 'setup1') lockState.firstPin = '';

  if (mode === 'unlock') {
    lockTitleEl.textContent = tr.pinEnterTitle;
    lockSubtitleEl.textContent = tr.pinEnterSub;
    lockActionLeftEl.textContent = '';
    lockActionLeftEl.style.visibility = 'hidden';
  } else if (mode === 'setup1') {
    lockTitleEl.textContent = tr.pinNewTitle;
    lockSubtitleEl.textContent = tr.pinNewSub;
    lockActionLeftEl.textContent = tr.pinCancel;
    lockActionLeftEl.style.visibility = 'visible';
  } else if (mode === 'setup2') {
    lockTitleEl.textContent = tr.pinConfirmTitle;
    lockSubtitleEl.textContent = tr.pinConfirmSub;
    lockActionLeftEl.textContent = tr.pinCancel;
    lockActionLeftEl.style.visibility = 'visible';
  } else if (mode === 'remove') {
    lockTitleEl.textContent = tr.pinEnterTitle;
    lockSubtitleEl.textContent = tr.pinEnterSub;
    lockActionLeftEl.textContent = tr.pinCancel;
    lockActionLeftEl.style.visibility = 'visible';
  }

  updateLockDots(false);
  lockOverlayEl.classList.add('open');
  lockOverlayEl.setAttribute('aria-hidden', 'false');
}

function closePinLock() {
  lockState.mode = null;
  lockState.buffer = '';
  lockState.firstPin = '';
  lockOverlayEl.classList.remove('open');
  lockOverlayEl.setAttribute('aria-hidden', 'true');
}

function triggerPinError(message) {
  lockSubtitleEl.textContent = message;
  updateLockDots(true);
  lockDotsEl.classList.remove('shake');
  void lockDotsEl.offsetWidth;
  lockDotsEl.classList.add('shake');
  setTimeout(() => {
    lockState.buffer = '';
    updateLockDots(false);
  }, 380);
}

async function handlePinComplete(pin) {
  const tr = t();
  if (lockState.mode === 'unlock') {
    const h = await hashPin(pin);
    if (h === state.settings.pinHash) {
      closePinLock();
    } else {
      triggerPinError(tr.pinWrongSub);
    }
  } else if (lockState.mode === 'remove') {
    const h = await hashPin(pin);
    if (h === state.settings.pinHash) {
      state.settings.pinHash = null;
      saveState();
      closePinLock();
      showToast(tr.pinRemovedToast);
    } else {
      triggerPinError(tr.pinWrongSub);
    }
  } else if (lockState.mode === 'setup1') {
    lockState.firstPin = pin;
    setTimeout(() => openPinLock('setup2'), 120);
  } else if (lockState.mode === 'setup2') {
    if (pin === lockState.firstPin) {
      state.settings.pinHash = await hashPin(pin);
      saveState();
      closePinLock();
      showToast(tr.pinSavedToast);
    } else {
      lockState.firstPin = '';
      lockState.mode = 'setup1';
      lockTitleEl.textContent = tr.pinNewTitle;
      triggerPinError(tr.pinMismatchSub);
    }
  }
}

function setupPinKeypad() {
  $('lockKeypad').addEventListener('click', (e) => {
    const btn = e.target.closest('.lock-key');
    if (!btn || !lockState.mode) return;

    if (btn.id === 'lockActionLeft') {
      if (lockState.mode !== 'unlock') closePinLock();
      return;
    }

    const key = btn.dataset.key;
    if (key === 'back') {
      lockState.buffer = lockState.buffer.slice(0, -1);
      updateLockDots(false);
      return;
    }

    if (/^\d$/.test(key) && lockState.buffer.length < 4) {
      lockState.buffer += key;
      updateLockDots(false);
      if (lockState.buffer.length === 4) {
        const entered = lockState.buffer;
        setTimeout(() => handlePinComplete(entered), 90);
      }
    }
  });

  // Auto re-lock after returning from background (> 30s) when PIN is enabled
  document.addEventListener('visibilitychange', () => {
    if (!state.settings.pinHash) return;
    if (document.hidden) {
      lockState.hiddenAt = Date.now();
    } else if (lockState.hiddenAt && Date.now() - lockState.hiddenAt > 30000 && !lockState.mode) {
      openPinLock('unlock');
    }
  });
}

function registerServiceWorker() {
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
}

function maybeShowIosInstallBanner() {
  const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
  const isStandalone = window.navigator.standalone === true || window.matchMedia('(display-mode: standalone)').matches;
  if (!isIos || isStandalone || sessionStorage.getItem('subcal_ios_tip_closed')) return;

  const banner = document.createElement('div');
  banner.className = 'ios-install-banner';
  banner.innerHTML = `
    <div>
      <strong>홈 화면에 앱으로 추가하세요</strong><br/>
      하단 공유 버튼(↑) → <b>홈 화면에 추가</b>를 누르면 주소창 없는 전용 앱으로 열립니다.
    </div>
    <button type="button" aria-label="닫기">✕</button>
  `;
  banner.querySelector('button').onclick = () => {
    sessionStorage.setItem('subcal_ios_tip_closed', '1');
    banner.remove();
  };
  $('appShell').appendChild(banner);
}

function updateSyncDot(info) {
  const dot = $('syncDot');
  if (!dot) return;
  dot.className = 'sync-dot';
  if (info && info.connected && info.status) {
    dot.classList.add(info.status);
  }
}

function setupLiquidSheen() {
  calendarStageEl.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const rect = calendarPageEl.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    calendarPageEl.style.setProperty('--gx', `${x.toFixed(1)}%`);
    calendarPageEl.style.setProperty('--gy', `${y.toFixed(1)}%`);
  });
}

function init() {
  buildSpiralRings();
  renderAll(false);
  setupGestureFlip();
  setupLiquidSheen();
  setupPinKeypad();
  registerServiceWorker();
  maybeShowIosInstallBanner();

  if (Sync) {
    const pairedFromQr = Sync.start({
      getLocalState: () => state,
      onRemoteState: (remote) => {
        const localPin = state.settings.pinHash || null;
        state = {
          subscriptions: Array.isArray(remote.subscriptions) ? remote.subscriptions : [],
          paidOverrides: remote.paidOverrides && typeof remote.paidOverrides === 'object' ? remote.paidOverrides : {},
          updatedAt: Number(remote.updatedAt) || Date.now(),
          settings: {
            ...state.settings,
            ...(remote.settings || {}),
            pinHash: localPin,
            demoClearedV2: true
          }
        };
        saveState(true);
        renderAll(true);
      },
      onStatus: updateSyncDot
    });
    if (pairedFromQr) {
      showToast(t().syncPairedToast);
    }
  }

  if (state.settings.pinHash) {
    openPinLock('unlock');
  }

  $('btnAdd').addEventListener('click', () => openSubscriptionForm());
  $('btnAi').addEventListener('click', () => openAiSheet(false));
  $('btnInfo').addEventListener('click', () => openInfoSheet());

  $('btnToggleMode').addEventListener('click', () => {
    const today = new Date();
    const isCurrentMonth = viewYear === today.getFullYear() && viewMonth === today.getMonth();
    if (!isCurrentMonth) return;
    state.settings.heroMode = state.settings.heroMode === 'remaining' ? 'total' : 'remaining';
    saveState();
    updateHeroSummary(getMonthOccurrences(viewYear, viewMonth), true);
  });

  btnSortEl.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = sortMenuEl.classList.toggle('open');
    btnSortEl.setAttribute('aria-expanded', String(isOpen));
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('#sortDropdown')) closeSortMenu();
  });

  sheetBackdropEl.addEventListener('click', closeSheet);

  upcomingListEl.addEventListener('scroll', updateListBlur, { passive: true });
  window.addEventListener('resize', updateListBlur);

  document.addEventListener('keydown', (e) => {
    if (lockState.mode) {
      if (/^\d$/.test(e.key) && lockState.buffer.length < 4) {
        lockState.buffer += e.key;
        updateLockDots(false);
        if (lockState.buffer.length === 4) {
          const entered = lockState.buffer;
          setTimeout(() => handlePinComplete(entered), 90);
        }
      } else if (e.key === 'Backspace') {
        lockState.buffer = lockState.buffer.slice(0, -1);
        updateLockDots(false);
      } else if (e.key === 'Escape' && lockState.mode !== 'unlock') {
        closePinLock();
      }
      return;
    }
    const sheetOpen = sheetBackdropEl.classList.contains('open');
    if (e.key === 'Escape') {
      if (sheetOpen) closeSheet();
      closeSortMenu();
      return;
    }
    if (sheetOpen || ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;

    if (e.key === 'ArrowRight') navigateMonth(1);
    else if (e.key === 'ArrowLeft') navigateMonth(-1);
    else if (e.key.toLowerCase() === 'n') openSubscriptionForm();
    else if (e.key.toLowerCase() === 'a') openAiSheet(false);
    else if (e.key.toLowerCase() === 't') jumpToToday();
  });
}

init();
})(window);
