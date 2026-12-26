// Crisp offline SVG brand icons & presets for personal subscription management
(function (root) {
  root.SubCal = root.SubCal || {};

  const BRAND_PRESETS = {
  notion: {
    name: 'Notion',
    category: 'productivity',
    defaultPrice: 12.00,
    defaultCurrency: 'USD',
    bg: '#FFFFFF',
    border: '#E5E7EB',
    svg: `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="40" height="40" rx="10" fill="#FFFFFF"/>
      <path d="M10.8 11.1L23.5 10.1C24.5 10 25.2 10.3 25.8 10.8L29.6 13.5C30.1 13.9 30.3 14.3 30.3 15V28.8C30.3 29.7 29.8 30.3 28.8 30.4L14.5 31.3C13.6 31.4 13.1 31.1 12.6 30.5L9.8 26.8C9.4 26.3 9.2 25.8 9.2 25.1V12.5C9.2 11.7 9.8 11.2 10.8 11.1Z" fill="#FFFFFF" stroke="#111111" stroke-width="2" stroke-linejoin="round"/>
      <path d="M13.5 14.2L27.7 13.3V28.2L13.5 29.1V14.2Z" fill="#FFFFFF" stroke="#111111" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M16.8 17.8H19.4L23.1 23.6V17.6H25V26.2H22.6L18.7 20.1V26.4H16.8V17.8Z" fill="#111111"/>
    </svg>`
  },
  googleone: {
    name: 'Google One',
    category: 'cloud',
    defaultPrice: 2.99,
    defaultCurrency: 'USD',
    bg: '#FFFFFF',
    border: '#E5E7EB',
    svg: `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="40" height="40" rx="10" fill="#FFFFFF"/>
      <path d="M22.2 11.2V28.2" stroke="#34A853" stroke-width="5" stroke-linecap="round"/>
      <path d="M22.2 11.2V19.6" stroke="#FBBC05" stroke-width="5" stroke-linecap="round"/>
      <path d="M15.6 15.8L22.2 11.2" stroke="#EA4335" stroke-width="5" stroke-linecap="round"/>
      <path d="M22.2 22.8V28.2" stroke="#4285F4" stroke-width="5" stroke-linecap="round"/>
    </svg>`
  },
  spotify: {
    name: 'Spotify',
    category: 'entertainment',
    defaultPrice: 12.99,
    defaultCurrency: 'USD',
    bg: '#121212',
    svg: `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="40" height="40" rx="10" fill="#121212"/>
      <circle cx="20" cy="20" r="13.5" fill="#1ED760"/>
      <path d="M13.5 16.5C17.8 15.2 23.5 15.6 27.1 17.8" stroke="#121212" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M14.7 20.6C18.3 19.6 22.8 19.9 25.8 21.7" stroke="#121212" stroke-width="2.1" stroke-linecap="round"/>
      <path d="M15.8 24.4C18.7 23.6 22.1 23.9 24.5 25.3" stroke="#121212" stroke-width="1.8" stroke-linecap="round"/>
    </svg>`
  },
  figma: {
    name: 'Figma',
    category: 'productivity',
    defaultPrice: 16.00,
    defaultCurrency: 'USD',
    bg: '#1E1E1E',
    svg: `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="40" height="40" rx="10" fill="#1E1E1E"/>
      <path d="M16 15.5C16 13.567 17.567 12 19.5 12H20V19H19.5C17.567 19 16 17.433 16 15.5Z" fill="#F24E1E"/>
      <path d="M20 12H23.5C25.433 12 27 13.567 27 15.5C27 17.433 25.433 19 23.5 19H20V12Z" fill="#FF7262"/>
      <path d="M20 22.5C20 20.567 21.567 19 23.5 19C25.433 19 27 20.567 27 22.5C27 24.433 25.433 26 23.5 26C21.567 26 20 24.433 20 22.5Z" fill="#1ABCFE"/>
      <path d="M16 22.5C16 20.567 17.567 19 19.5 19H20V26H19.5C17.567 26 16 24.433 16 22.5Z" fill="#A259FF"/>
      <path d="M16 29.5C16 27.567 17.567 26 19.5 26H20V29.5C20 31.433 18.433 33 16.5 33C16.224 33 16 32.776 16 32.5V29.5Z" fill="#0ACF83"/>
      <circle cx="17.5" cy="29.5" r="3.5" fill="#0ACF83"/>
      <rect x="13" y="8" width="14" height="24" fill="none"/>
    </svg>`
  },
  dropbox: {
    name: 'Dropbox',
    category: 'cloud',
    defaultPrice: 11.99,
    defaultCurrency: 'USD',
    bg: '#0061FF',
    svg: `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="40" height="40" rx="10" fill="#0061FF"/>
      <path d="M14.2 11L8.5 14.8L14.2 18.6L20 14.8L14.2 11Z" fill="#FFFFFF"/>
      <path d="M25.8 11L20 14.8L25.8 18.6L31.5 14.8L25.8 11Z" fill="#FFFFFF"/>
      <path d="M8.5 22.4L14.2 26.2L20 22.4L14.2 18.6L8.5 22.4Z" fill="#FFFFFF"/>
      <path d="M25.8 18.6L20 22.4L25.8 26.2L31.5 22.4L25.8 18.6Z" fill="#FFFFFF"/>
      <path d="M14.2 27.5L20 23.7L25.8 27.5L20 31.2L14.2 27.5Z" fill="#FFFFFF"/>
    </svg>`
  },
  netflix: {
    name: 'Netflix',
    category: 'entertainment',
    defaultPrice: 17.99,
    defaultCurrency: 'USD',
    bg: '#141414',
    svg: `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="40" height="40" rx="10" fill="#141414"/>
      <path d="M13 30.5V9.5H17.1V30.5H13Z" fill="#B20710"/>
      <path d="M22.9 30.5V9.5H27V30.5H22.9Z" fill="#B20710"/>
      <path d="M13 9.5H17.2L27 30.5H22.8L13 9.5Z" fill="#E50914"/>
    </svg>`
  },
  chatgpt: {
    name: 'ChatGPT Plus',
    category: 'ai',
    defaultPrice: 20.00,
    defaultCurrency: 'USD',
    bg: '#10A37F',
    svg: `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="40" height="40" rx="10" fill="#111111"/>
      <g stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="20" cy="20" r="4.2"/>
        <path d="M20 10.5C23.2 10.5 25.8 13.1 25.8 16.3V20"/>
        <path d="M28.2 15.2C29.8 18 28.9 21.5 26.1 23.1L23 24.9"/>
        <path d="M28.2 24.8C26.6 27.6 23.1 28.5 20.3 26.9L17.2 25.1"/>
        <path d="M20 29.5C16.8 29.5 14.2 26.9 14.2 23.7V20"/>
        <path d="M11.8 24.8C10.2 22 11.1 18.5 13.9 16.9L17 15.1"/>
        <path d="M11.8 15.2C13.4 12.4 16.9 11.5 19.7 13.1L22.8 14.9"/>
      </g>
    </svg>`
  },
  claude: {
    name: 'Claude Pro',
    category: 'ai',
    defaultPrice: 20.00,
    defaultCurrency: 'USD',
    bg: '#D97757',
    svg: `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="40" height="40" rx="10" fill="#D97757"/>
      <g stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round">
        <line x1="20" y1="9.5" x2="20" y2="30.5"/>
        <line x1="9.5" y1="20" x2="30.5" y2="20"/>
        <line x1="12.6" y1="12.6" x2="27.4" y2="27.4"/>
        <line x1="27.4" y1="12.6" x2="12.6" y2="27.4"/>
      </g>
      <circle cx="20" cy="20" r="3.2" fill="#FFFFFF"/>
    </svg>`
  },
  gemini: {
    name: 'Gemini Advanced',
    category: 'ai',
    defaultPrice: 29000,
    defaultCurrency: 'KRW',
    bg: '#FFFFFF',
    border: '#E5E7EB',
    svg: `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="gemG" x1="8" y1="8" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#4E8DF5"/>
          <stop offset="50%" stop-color="#9B72CB"/>
          <stop offset="100%" stop-color="#D96570"/>
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="10" fill="#F8FAFC"/>
      <path d="M20 8C20.9 15.2 24.8 19.1 32 20C24.8 20.9 20.9 24.8 20 32C19.1 24.8 15.2 20.9 8 20C15.2 19.1 19.1 15.2 20 8Z" fill="url(#gemG)"/>
    </svg>`
  },
  youtube: {
    name: 'YouTube Premium',
    category: 'entertainment',
    defaultPrice: 14900,
    defaultCurrency: 'KRW',
    bg: '#FF0000',
    svg: `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="40" height="40" rx="10" fill="#FF0033"/>
      <path d="M16.5 14.2L26.8 20L16.5 25.8V14.2Z" fill="#FFFFFF"/>
    </svg>`
  },
  icloud: {
    name: 'iCloud+',
    category: 'cloud',
    defaultPrice: 3300,
    defaultCurrency: 'KRW',
    bg: '#FFFFFF',
    border: '#E5E7EB',
    svg: `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="icG" x1="10" y1="12" x2="30" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#5AC8FA"/>
          <stop offset="100%" stop-color="#007AFF"/>
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="10" fill="#F4F8FF"/>
      <path d="M13.5 27.5H27.2C30 27.5 32 25.4 32 22.8C32 20.4 30.2 18.5 27.9 18.2C27.2 14.5 24 12 20.1 12C16.5 12 13.6 14.5 12.9 17.9C10.1 18.3 8 20.6 8 23.3C8 25.8 10.4 27.5 13.5 27.5Z" fill="url(#icG)"/>
    </svg>`
  },
  coupang: {
    name: '쿠팡 와우',
    category: 'membership',
    defaultPrice: 7890,
    defaultCurrency: 'KRW',
    bg: '#FFFFFF',
    border: '#E5E7EB',
    svg: `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="40" height="40" rx="10" fill="#FFFFFF"/>
      <path d="M11 16L14.5 25L18 17.5L21.5 25L25 16" stroke="#346AFF" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="29.5" cy="15" r="3" fill="#E61A23"/>
      <path d="M27.5 25H31.5" stroke="#F5A623" stroke-width="2.8" stroke-linecap="round"/>
    </svg>`
  },
  naver: {
    name: '네이버 플러스',
    category: 'membership',
    defaultPrice: 4900,
    defaultCurrency: 'KRW',
    bg: '#03C75A',
    svg: `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="40" height="40" rx="10" fill="#03C75A"/>
      <path d="M13 12.5H17.6L22.5 20.5V12.5H27V27.5H22.4L17.5 19.5V27.5H13V12.5Z" fill="#FFFFFF"/>
    </svg>`
  },
  cursor: {
    name: 'Cursor Pro',
    category: 'ai',
    defaultPrice: 20.00,
    defaultCurrency: 'USD',
    bg: '#18181B',
    svg: `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="40" height="40" rx="10" fill="#18181B"/>
      <path d="M20 9L30 14.8V25.2L20 31L10 25.2V14.8L20 9Z" fill="#27272A" stroke="#FFFFFF" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M20 9V20L30 14.8" fill="#FFFFFF" opacity="0.9"/>
      <path d="M20 20V31L30 25.2V14.8L20 20Z" fill="#A1A1AA" opacity="0.5"/>
    </svg>`
  },
  github: {
    name: 'GitHub Copilot',
    category: 'ai',
    defaultPrice: 10.00,
    defaultCurrency: 'USD',
    bg: '#161B22',
    svg: `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="40" height="40" rx="10" fill="#161B22"/>
      <path fill-rule="evenodd" clip-rule="evenodd" d="M20 10C14.47 10 10 14.52 10 20.1C10 24.56 12.87 28.34 16.84 29.68C17.34 29.77 17.52 29.46 17.52 29.2C17.52 28.96 17.51 28.18 17.51 27.34C14.73 27.95 14.14 26.14 14.14 26.14C13.68 24.98 13.03 24.67 13.03 24.67C12.12 24.05 13.1 24.06 13.1 24.06C14.1 24.13 14.63 25.1 14.63 25.1C15.52 26.64 16.97 26.2 17.54 25.94C17.63 25.29 17.89 24.85 18.17 24.6C15.95 24.35 13.62 23.48 13.62 19.62C13.62 18.52 14.01 17.62 14.65 16.92C14.55 16.67 14.2 15.64 14.75 14.25C14.75 14.25 15.59 13.98 17.5 15.29C18.3 15.07 19.15 14.95 20 14.95C20.85 14.95 21.7 15.07 22.5 15.29C24.41 13.98 25.25 14.25 25.25 14.25C25.8 15.64 25.45 16.67 25.35 16.92C25.99 17.62 26.38 18.52 26.38 19.62C26.38 23.49 24.04 24.34 21.82 24.59C22.18 24.9 22.5 25.51 22.5 26.45C22.5 27.79 22.49 28.87 22.49 29.2C22.49 29.46 22.67 29.78 23.18 29.68C27.14 28.34 30 24.56 30 20.1C30 14.52 25.52 10 20 10Z" fill="#FFFFFF"/>
    </svg>`
  },
  applemusic: {
    name: 'Apple Music',
    category: 'entertainment',
    defaultPrice: 8900,
    defaultCurrency: 'KRW',
    bg: '#FA233B',
    svg: `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="amG" x1="0" y1="0" x2="0" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#FC5C74"/>
          <stop offset="100%" stop-color="#FA233B"/>
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="10" fill="url(#amG)"/>
      <path d="M27.5 11.5L16.5 13.7V25.1C15.9 24.8 15.2 24.7 14.5 24.8C12.7 25.1 11.4 26.6 11.7 28.1C11.9 29.6 13.6 30.6 15.4 30.3C17.1 30 18.3 28.7 18.3 27.3V17.4L25.7 15.9V23.2C25.1 22.9 24.4 22.8 23.7 22.9C21.9 23.2 20.6 24.7 20.9 26.2C21.1 27.7 22.8 28.7 24.6 28.4C26.3 28.1 27.5 26.8 27.5 25.4V11.5Z" fill="#FFFFFF"/>
    </svg>`
  },
  disney: {
    name: 'Disney+',
    category: 'entertainment',
    defaultPrice: 9900,
    defaultCurrency: 'KRW',
    bg: '#0B1A59',
    svg: `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="dpG" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#0A1D56"/>
          <stop offset="100%" stop-color="#1A5BA6"/>
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="10" fill="url(#dpG)"/>
      <path d="M10 18.5C14 13.5 24 12.5 30 17" stroke="#64D2FF" stroke-width="2" stroke-linecap="round"/>
      <text x="19" y="27" text-anchor="middle" fill="#FFFFFF" font-family="system-ui, sans-serif" font-weight="800" font-size="14">D+</text>
    </svg>`
  },
  tving: {
    name: 'TVING',
    category: 'entertainment',
    defaultPrice: 9500,
    defaultCurrency: 'KRW',
    bg: '#FF153C',
    svg: `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="40" height="40" rx="10" fill="#FF153C"/>
      <path d="M11 13.5H25V17.5H20V28H15.8V17.5H11V13.5Z" fill="#FFFFFF"/>
      <circle cx="28" cy="25.5" r="2.8" fill="#FFFFFF"/>
    </svg>`
  },
  adobe: {
    name: 'Adobe CC',
    category: 'productivity',
    defaultPrice: 26400,
    defaultCurrency: 'KRW',
    bg: '#FA0F00',
    svg: `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="40" height="40" rx="10" fill="#FA0F00"/>
      <path d="M22.8 11H29.5V29L22.8 11Z" fill="#FFFFFF"/>
      <path d="M17.2 11H10.5V29L17.2 11Z" fill="#FFFFFF"/>
      <path d="M20 17.7L24.4 29H21.2L19.9 25.4H16.8L20 17.7Z" fill="#FFFFFF"/>
    </svg>`
  },
  onepassword: {
    name: '1Password',
    category: 'productivity',
    defaultPrice: 2.99,
    defaultCurrency: 'USD',
    bg: '#0094F5',
    svg: `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="40" height="40" rx="10" fill="#0094F5"/>
      <circle cx="20" cy="20" r="11" fill="#FFFFFF"/>
      <circle cx="20" cy="20" r="7.5" fill="#1A8CFF"/>
      <rect x="18" y="14.5" width="4" height="11" rx="2" fill="#FFFFFF"/>
    </svg>`
  },
  microsoft: {
    name: 'Microsoft 365',
    category: 'productivity',
    defaultPrice: 8900,
    defaultCurrency: 'KRW',
    bg: '#FFFFFF',
    border: '#E5E7EB',
    svg: `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="40" height="40" rx="10" fill="#FFFFFF"/>
      <rect x="10.5" y="10.5" width="8.5" height="8.5" rx="1.5" fill="#F25022"/>
      <rect x="21" y="10.5" width="8.5" height="8.5" rx="1.5" fill="#7FBA00"/>
      <rect x="10.5" y="21" width="8.5" height="8.5" rx="1.5" fill="#00A4EF"/>
      <rect x="21" y="21" width="8.5" height="8.5" rx="1.5" fill="#FFB900"/>
    </svg>`
  },
  melon: {
    name: 'Melon',
    category: 'entertainment',
    defaultPrice: 7900,
    defaultCurrency: 'KRW',
    bg: '#00CD3C',
    svg: `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="40" height="40" rx="10" fill="#00CD3C"/>
      <path d="M11 26V14.5H15L20 21.5L25 14.5H29V26H25.2V19.6L20 26.2L14.8 19.6V26H11Z" fill="#FFFFFF"/>
    </svg>`
  },
  baemin: {
    name: '배민클럽',
    category: 'membership',
    defaultPrice: 3990,
    defaultCurrency: 'KRW',
    bg: '#2AC1BC',
    svg: `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="40" height="40" rx="10" fill="#2AC1BC"/>
      <text x="20" y="25" text-anchor="middle" fill="#FFFFFF" font-family="system-ui, sans-serif" font-weight="900" font-size="14">배민</text>
    </svg>`
  },
  gym: {
    name: '헬스 / 피트니스',
    category: 'lifestyle',
    defaultPrice: 55000,
    defaultCurrency: 'KRW',
    bg: '#F97316',
    svg: `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="40" height="40" rx="10" fill="#F97316"/>
      <path d="M12 16V24M28 16V24M9.5 18V22M30.5 18V22M12 20H28" stroke="#FFFFFF" stroke-width="2.8" stroke-linecap="round"/>
    </svg>`
  },
  telecom: {
    name: '통신비',
    category: 'utility',
    defaultPrice: 45000,
    defaultCurrency: 'KRW',
    bg: '#6366F1',
    svg: `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="40" height="40" rx="10" fill="#6366F1"/>
      <path d="M13 24.5C13 20.6 16.1 17.5 20 17.5C23.9 17.5 27 20.6 27 24.5" stroke="#FFFFFF" stroke-width="2.3" stroke-linecap="round"/>
      <path d="M10 21.5C10 15.9 14.5 11.5 20 11.5C25.5 11.5 30 15.9 30 21.5" stroke="#FFFFFF" stroke-width="2.3" stroke-linecap="round" opacity="0.65"/>
      <circle cx="20" cy="25.5" r="2.5" fill="#FFFFFF"/>
    </svg>`
  }
};

const CUSTOM_COLORS = [
  '#18181B', '#EF4444', '#F97316', '#EAB308',
  '#22C55E', '#14B8A6', '#0EA5E9', '#3B82F6',
  '#6366F1', '#8B5CF6', '#EC4899', '#64748B'
];

const CATEGORIES = {
  entertainment: { ko: '엔터테인먼트', en: 'Entertainment', color: '#E11D48' },
  ai: { ko: 'AI · 개발', en: 'AI & Dev', color: '#7C3AED' },
  productivity: { ko: '생산성', en: 'Productivity', color: '#2563EB' },
  cloud: { ko: '클라우드', en: 'Cloud', color: '#0284C7' },
  membership: { ko: '멤버십', en: 'Membership', color: '#059669' },
  lifestyle: { ko: '라이프스타일', en: 'Lifestyle', color: '#EA580C' },
  utility: { ko: '통신 · 고정비', en: 'Utility', color: '#4F46E5' }
};

function renderBrandIcon(sub) {
  if (sub.iconKey && BRAND_PRESETS[sub.iconKey]) {
    return BRAND_PRESETS[sub.iconKey].svg;
  }
  const color = sub.customColor || '#18181B';
  const glyph = (sub.customGlyph || (sub.name ? sub.name.trim().charAt(0).toUpperCase() : '?')).slice(0, 2);
  const fontSize = glyph.length > 1 ? 13 : 17;
  return `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="40" height="40" rx="10" fill="${color}"/>
    <text x="20" y="25.5" text-anchor="middle" fill="#FFFFFF" font-family="system-ui, -apple-system, sans-serif" font-weight="700" font-size="${fontSize}">${escapeXml(glyph)}</text>
  </svg>`;
}

function escapeXml(str) {
  return String(str).replace(/[<>&'"]/g, c => ({
    '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;'
  }[c]));
}

  root.SubCal.Icons = { BRAND_PRESETS, CUSTOM_COLORS, CATEGORIES, renderBrandIcon };
})(window);
