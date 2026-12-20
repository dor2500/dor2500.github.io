import type { L10n } from '../i18n'

export type Category = 'android' | 'windows' | 'desktop' | 'web' | 'games' | 'bots'
export type Platform =
  | 'android' | 'androidtv' | 'webos' | 'tizen' | 'wearos' | 'windows' | 'macos' | 'linux'
  | 'web' | 'stremio' | 'kodi' | 'homeassistant' | 'whatsapp' | 'telegram' | 'cli'

export type Mockup =
  | { kind: 'terminal'; title: string; lines: string[] }
  | { kind: 'chat'; app: 'whatsapp' | 'telegram'; title: string; msgs: { me?: boolean; text: L10n }[] }
  | { kind: 'phone-browser'; url: string }
  | { kind: 'phone-signal' }
  | { kind: 'dashboard'; title: string }
  | { kind: 'player'; title: string }

export type Curated = {
  category: Category
  tagline: L10n
  platforms: Platform[]
  stack: string[]
  /** Index of the screenshot to use on the card. */
  coverIndex?: number
  /** Screenshot indexes to hide (not product UI). */
  skip?: number[]
  wide?: boolean
  mockup?: Mockup
  /** Trailer with sound, played inside the project dialog. */
  trailer?: { src: string; poster: string }
}

export const CATEGORIES: { id: Category | 'all'; label: L10n }[] = [
  { id: 'all', label: { en: 'All', he: 'הכל' } },
  { id: 'android', label: { en: 'Android', he: 'אנדרואיד' } },
  { id: 'windows', label: { en: 'Windows tools', he: 'כלים ל-Windows' } },
  { id: 'desktop', label: { en: 'Browsers & desktop', he: 'דפדפנים ודסקטופ' } },
  { id: 'web', label: { en: 'Web apps', he: 'אפליקציות רשת' } },
  { id: 'games', label: { en: 'Games', he: 'משחקים' } },
  { id: 'bots', label: { en: 'Bots & self-hosted', he: 'בוטים ואירוח עצמי' } },
]

export const PLATFORM_LABEL: Record<Platform, L10n> = {
  android: { en: 'Android', he: 'אנדרואיד' },
  androidtv: { en: 'Android TV', he: 'Android TV' },
  webos: { en: 'LG webOS', he: 'LG webOS' },
  tizen: { en: 'Samsung Tizen', he: 'סמסונג Tizen' },
  wearos: { en: 'Wear OS', he: 'Wear OS' },
  windows: { en: 'Windows', he: 'Windows' },
  macos: { en: 'macOS', he: 'macOS' },
  linux: { en: 'Linux', he: 'לינוקס' },
  web: { en: 'Web', he: 'דפדפן' },
  stremio: { en: 'Stremio', he: 'Stremio' },
  kodi: { en: 'Kodi', he: 'Kodi' },
  homeassistant: { en: 'Home Assistant', he: 'Home Assistant' },
  whatsapp: { en: 'WhatsApp', he: 'וואטסאפ' },
  telegram: { en: 'Telegram', he: 'טלגרם' },
  cli: { en: 'Command line', he: 'שורת פקודה' },
}

export const FLAGSHIPS = ['israel-tv-plus', 'pulse-speed'] as const

export const CURATED: Record<string, Curated> = {
  'israel-tv-plus': {
    category: 'web',
    tagline: { en: 'Live Israeli TV and radio on every screen, with live Hebrew dubbing', he: 'טלוויזיה ורדיו ישראליים בשידור חי בכל מסך, עם דיבוב חי לעברית' },
    platforms: ['webos', 'tizen', 'androidtv', 'android', 'wearos', 'windows', 'macos', 'linux', 'web', 'stremio', 'kodi', 'homeassistant'],
    stack: ['JavaScript', 'Kotlin', 'Jetpack Compose', 'Python', 'Cloudflare Workers', 'HLS'],
  },
  'pulse-speed': {
    category: 'android',
    tagline: { en: 'A Material You internet speed test with real network diagnostics', he: 'בדיקת מהירות אינטרנט ב-Material You עם כלי אבחון רשת אמיתיים' },
    platforms: ['android', 'androidtv', 'webos', 'tizen', 'windows', 'macos', 'linux', 'web', 'stremio', 'kodi', 'cli'],
    stack: ['Kotlin', 'Jetpack Compose', 'Material 3 Expressive', 'Coroutines', 'Firebase'],
  },

  'antigravity-remote': {
    category: 'android', wide: true,
    tagline: { en: 'Control Antigravity IDE from your phone: live agent chats, command approvals, terminal and files', he: 'שליטה ב-Antigravity IDE מהטלפון: שיחות סוכן בשידור חי, אישור פקודות, טרמינל וקבצים' },
    platforms: ['android', 'windows'], stack: ['Kotlin', 'Jetpack Compose', 'TypeScript', 'Node.js', 'WebSockets'],
  },
  tafnit: {
    category: 'android', wide: true,
    tagline: { en: 'Israeli public transit, fast and without ads', he: 'תחבורה ציבורית בישראל, מהירה ובלי פרסומות' },
    platforms: ['android'], stack: ['Kotlin', 'Jetpack Compose', 'Material You', 'GTFS'],
  },
  uptrack: {
    category: 'android',
    tagline: { en: 'Native Android update tracker built with Jetpack Compose and Material You', he: 'מעקב עדכונים מקורי לאנדרואיד ב-Jetpack Compose ו-Material You' },
    platforms: ['android'], stack: ['Kotlin', 'Jetpack Compose', 'Material You'],
  },
  'update-pulse': {
    category: 'android',
    tagline: { en: 'One feed for every app and service update you follow', he: 'פיד אחד לכל עדכוני האפליקציות והשירותים שאתם עוקבים אחריהם' },
    platforms: ['android'], stack: ['Kotlin', 'Jetpack Compose', 'Room', 'WorkManager'],
  },
  AdBlockVPN: {
    category: 'android', coverIndex: 1,
    tagline: { en: 'Blocks ads and trackers across the whole phone with a local DNS filter', he: 'חוסם פרסומות ומעקב בכל הטלפון דרך מסנן DNS מקומי' },
    platforms: ['android'], stack: ['Kotlin', 'Jetpack Compose', 'VpnService'],
  },
  NovaBrowser: {
    category: 'android',
    tagline: { en: 'An Android browser with ad blocking, reader mode and incognito built in', he: 'דפדפן לאנדרואיד עם חסימת פרסומות, מצב קריאה וגלישה בסתר מובנים' },
    platforms: ['android'], stack: ['Java', 'Android WebView'],
    mockup: { kind: 'phone-browser', url: 'nova://start' },
  },
  'jerusalem-tekoa-weather': {
    category: 'android',
    tagline: { en: 'Hebrew RTL weather & clothing advisor for Jerusalem and Tekoa with AGSL shaders', he: 'תחזית מזג אוויר והמלצות לבוש בעברית לירושלים ותקוע, עם שיידרים ב-AGSL' },
    platforms: ['android'], stack: ['Kotlin', 'Jetpack Compose', 'AGSL'],
  },
  'SignalFinder-AR': {
    category: 'android',
    tagline: { en: 'Walks you to the spot with the best signal before a speed test', he: 'מוביל אתכם לנקודה עם הקליטה הכי טובה לפני בדיקת מהירות' },
    platforms: ['android'], stack: ['Kotlin', 'Jetpack Compose', 'Sensors'],
    mockup: { kind: 'phone-signal' },
  },

  'ai-video-editor': {
    category: 'windows', wide: true,
    tagline: { en: 'Chat with Claude or Gemini to edit video projects across CapCut, Premiere, Resolve and more', he: 'צ׳אט עם Claude או Gemini לעריכת פרויקטי וידאו ב-CapCut, Premiere, Resolve ועוד' },
    platforms: ['windows'], stack: ['C#', 'Python', 'Claude', 'Gemini'],
  },
  'media-organizer': {
    category: 'windows',
    tagline: { en: 'Sorts Windows photos and videos into YYYY/MM/DD.MM using EXIF metadata, with undo and Hebrew path support', he: 'מיון אוטומטי של תמונות וסרטונים ב-Windows לפי מטא-דאטה EXIF, עם ביטול פעולה ותמיכה בעברית' },
    platforms: ['windows'], stack: ['Python', 'PowerShell', 'EXIF', 'CLI'],
  },
  'home-rms': {
    category: 'windows', wide: true,
    tagline: { en: 'Remote management for the computers on your home network, only with consent', he: 'ניהול מרחוק של המחשבים ברשת הביתית, רק באישור המשתמש' },
    platforms: ['windows'], stack: ['C#', '.NET 9', 'WPF', 'gRPC', 'Mutual TLS'],
  },
  'smart-tv-desktop-remote': {
    category: 'windows', wide: true,
    tagline: { en: 'Control LG, Samsung, Android TV, Roku, Vizio and Sony TVs from your PC', he: 'שליטה בטלוויזיות LG, סמסונג, Android TV, Roku, Vizio וסוני מהמחשב' },
    platforms: ['windows'], stack: ['JavaScript', 'Electron', 'WebSockets'],
  },
  Stratum: {
    category: 'windows', wide: true, coverIndex: 1,
    tagline: { en: 'A fast WinRAR-style archive manager written in Rust: ZIP, 7Z, RAR, TAR and SFX, in Hebrew and English, light and dark', he: 'מנהל ארכיונים מהיר בסגנון WinRAR, כתוב ב-Rust: ‏ZIP, ‏7Z, ‏RAR, ‏TAR ו-SFX, בעברית ובאנגלית, בהיר וכהה' },
    platforms: ['windows'], stack: ['Rust', 'Win32', 'Hebrew RTL'],
  },
  'exe-signer': {
    category: 'windows',
    tagline: { en: 'Inspects EXE files and signs them with a certificate it creates itself', he: 'בודק קובצי EXE וחותם עליהם בתעודה שהוא יוצר בעצמו' },
    platforms: ['windows'], stack: ['PowerShell', 'WPF', 'Authenticode'],
  },
  'ExeLat-PoC': {
    category: 'windows', coverIndex: 1,
    tagline: { en: 'Translates compiled Windows programs into right-to-left Hebrew', he: 'מתרגם תוכנות Windows מקומפלות לעברית מימין לשמאל' },
    platforms: ['windows'], stack: ['Python', 'PE resources', 'LLM'],
  },
  klidim: {
    category: 'desktop', wide: true, coverIndex: 1,
    tagline: { en: 'A Hebrew desktop piano with a built-in teacher, 7 instruments, falling notes and MIDI', he: 'פסנתר למחשב בעברית עם מורה מובנה, 7 כלי נגינה, תווים נופלים ומקלדת MIDI' },
    platforms: ['windows'], stack: ['TypeScript', 'Electron', 'React', 'Tone.js', 'Web MIDI'],
  },
  'usb-ai-technician': {
    category: 'windows',
    tagline: { en: 'A PC technician on a USB stick, guided by an offline local AI', he: 'טכנאי מחשבים על דיסק-און-קי, בהדרכת AI מקומי שעובד בלי אינטרנט' },
    platforms: ['windows'], stack: ['PowerShell', 'llama.cpp', 'gpt-oss-20b'],
    mockup: {
      kind: 'terminal', title: 'USB AI Technician',
      lines: ['> Start.cmd', '  Loading gpt-oss-20b on 127.0.0.1 ...  ready', '  Scanning installed programs: 84 found', '  AI flags 11 as bloatware. Keep any? [y/N]', '  Removing 11 programs ...  done', '  Windows Update (security only): 3 updates', '  All tasks finished. Safe to unplug.'],
    },
  },
  WinFlexSetupModern: {
    category: 'windows',
    tagline: { en: 'Scans a PC and applies gaming, privacy or debloat profiles, with one-click undo', he: 'סורק את המחשב ומחיל פרופילי גיימינג, פרטיות או ניקוי, עם ביטול בלחיצה' },
    platforms: ['windows'], stack: ['PowerShell'],
  },
  winFlexMenu: {
    category: 'windows', wide: true,
    tagline: { en: 'A control center for WinFlexOS with a fast WPF dashboard', he: 'מרכז בקרה ל-WinFlexOS עם לוח מחוונים מהיר ב-WPF' },
    platforms: ['windows'], stack: ['PowerShell', 'WPF'],
  },
  'office-installer': {
    category: 'windows',
    tagline: { en: 'Interactive PowerShell installer for Microsoft Office 2007–2024 & 365 with custom apps and languages', he: 'מתקין PowerShell אינטראקטיבי ל-Microsoft Office 2007–2024 ו-365 עם בחירת תוכנות ושפות' },
    platforms: ['windows', 'cli'], stack: ['PowerShell'],
  },
  'WinFlexOS-Setup': {
    category: 'windows',
    tagline: { en: 'The setup menu that runs after a WinFlexOS install', he: 'תפריט ההגדרה שרץ אחרי התקנת WinFlexOS' },
    platforms: ['windows'], stack: ['PowerShell'],
  },

  'crossbridge-sync': {
    category: 'desktop', wide: true,
    tagline: { en: 'Cross-platform PC-to-PC file, browser profile and app migration over LAN or USB direct link', he: 'העברת קבצים, פרופילי דפדפן ותוכנות בין מחשבים (Windows/macOS/Linux) ברשת מקומית או USB ישיר' },
    platforms: ['windows', 'macos', 'linux'], stack: ['TypeScript', 'Python', 'React', 'mDNS'],
  },
  'drift-browser': {
    category: 'desktop', wide: true,
    tagline: { en: 'A Chromium browser with vertical tabs, spaces, split view and Glance', he: 'דפדפן Chromium עם לשוניות אנכיות, מרחבים, מסך מפוצל ו-Glance' },
    platforms: ['windows', 'macos', 'linux', 'android'], stack: ['TypeScript', 'Electron', 'React'],
  },
  'nebula-ide': {
    category: 'desktop', wide: true,
    tagline: { en: 'An agent-first code editor on VSCodium, with Claude as the agent', he: 'עורך קוד שמתחיל מהסוכן, על VSCodium עם Claude' },
    platforms: ['windows'], stack: ['JavaScript', 'VSCodium', 'Claude'],
  },
  'vortex-browser': {
    category: 'desktop',
    tagline: { en: 'A Gecko browser with a floating canvas, spaces and hardened privacy', he: 'דפדפן על מנוע Gecko עם קנבס צף, מרחבים ופרטיות מוקשחת' },
    platforms: ['windows', 'macos', 'linux'], stack: ['CSS', 'Gecko', 'user.js'],
  },
  gfl: {
    category: 'desktop', wide: true,
    tagline: { en: '1:1 port of the official Google Gemini Desktop app for all Linux distributions, with Flatpak & Wayland support', he: 'התאמה מלאה (1:1) של אפליקציית Google Gemini Desktop לכל הפצות לינוקס, עם תמיכה ב-Flatpak ו-Wayland' },
    platforms: ['linux'], stack: ['JavaScript', 'Electron', 'Flatpak', 'Wayland'],
  },
  'moondrop-mm3a-tuner': {
    category: 'desktop', wide: true,
    tagline: { en: 'Windows sound-tuning tool for MOONDROP MM3A speakers with WebHID DSP, 8-band EQ and room calibration', he: 'כלי כוונון סאונד ל-Windows עבור רמקולי MOONDROP MM3A עם WebHID DSP, אקולייזר 8 ערוצים וכיול חדר' },
    platforms: ['windows'], stack: ['JavaScript', 'Electron', 'WebHID'],
  },
  'ytm-desktop': {
    category: 'desktop',
    tagline: { en: 'A desktop YouTube Music client with a built-in ad blocker', he: 'נגן YouTube Music למחשב עם חוסם פרסומות מובנה' },
    platforms: ['windows'], stack: ['TypeScript', 'Electron', 'React'],
    mockup: { kind: 'player', title: 'YouTube Music' },
  },

  'ai-dj-studio': {
    category: 'web', wide: true,
    tagline: { en: '100% local AI DJ remix and mashup studio with Web Audio DSP, FastAPI and Demucs stem separation', he: 'אולפן DJ מיקס ומאשאפ מבוסס AI מקומי עם Web Audio DSP, FastAPI והפרדת ערוצים ב-Demucs' },
    platforms: ['web', 'windows'], stack: ['Python', 'FastAPI', 'Web Audio', 'Demucs'],
  },
  'burgers-il': {
    category: 'web',
    tagline: { en: 'A curated Israeli burger guide with reviewed and approved spots across the country', he: 'מדריך ההמבורגרים שעברו סקירה ואישור מאת BURGERS.IL ברחבי הארץ' },
    platforms: ['web'], stack: ['JavaScript', 'HTML', 'CSS'],
    mockup: { kind: 'phone-browser', url: 'burgers.il' },
  },
  'tiktok-webos-tv': {
    category: 'web',
    tagline: { en: 'Phone-style 9:16 TikTok for LG Smart TVs, with a bundled webOS Node.js service and Magic Remote support', he: 'טיקטוק אנכי 9:16 בסגנון טלפון לטלוויזיות LG חכמות, עם שירות Node.js מובנה ותמיכה בשלט החכם' },
    platforms: ['webos'], stack: ['JavaScript', 'webOS SDK', 'Node.js', 'Luna Bus'],
  },
  'walkie-talkie': {
    category: 'web',
    tagline: { en: 'Push to talk in the browser, straight between devices, no sign-up', he: 'לוחצים ומדברים בדפדפן, ישירות בין המכשירים, בלי הרשמה' },
    platforms: ['web'], stack: ['HTML', 'WebRTC', 'PeerJS'],
  },
  'digital-recipe-book': {
    category: 'web', coverIndex: 1, wide: true,
    tagline: { en: 'A recipe book whose pages turn like a real leather-bound book', he: 'ספר מתכונים שהדפים שלו מתהפכים כמו בספר כרוך בעור' },
    platforms: ['web'], stack: ['TypeScript', 'Next.js', 'Supabase'],
  },
  'animal-speak-ai': {
    category: 'web',
    tagline: { en: 'Hebrew AI web app that translates dog, cat and bird sounds using Web Audio acoustic analysis and Gemini', he: 'אתר AI בעברית לתרגום קולות של כלבים, חתולים וציפורים באמצעות ניתוח אקוסטי ב-Web Audio ו-Gemini' },
    platforms: ['web'], stack: ['TypeScript', 'Web Audio', 'Gemini'],
    mockup: { kind: 'phone-browser', url: 'animalspeak.ai' },
  },
  'reelforge-ai': {
    category: 'web',
    tagline: { en: 'Zero-key AI vertical video engine with trend discovery, multi-scene scripts, Edge-TTS voiceovers and visuals', he: 'מנוע וידאו אנכי מבוסס AI עם איתור טרנדים, תסריטים מרובי סצנות וקריינות Edge-TTS' },
    platforms: ['windows', 'web'], stack: ['Python', 'TypeScript', 'Edge-TTS'],
  },
  'Command-Library-CMD-Terminal-': {
    category: 'web',
    tagline: { en: 'Offline-first library of CMD and terminal commands, in Hebrew and English', he: 'מאגר פקודות CMD וטרמינל שעובד גם בלי אינטרנט, בעברית ובאנגלית' },
    platforms: ['web'], stack: ['JavaScript', 'PWA'],
  },

  'retro-arcade-il': {
    category: 'games',
    tagline: { en: 'Nostalgic Hebrew retro arcade site with classic 90s and 2000s childhood games in the browser', he: 'אתר ארקייד נוסטלגי בעברית עם משחקי הילדות הקלאסיים של שנות ה-90 וה-2000 בדפדפן' },
    platforms: ['web'], stack: ['JavaScript', 'HTML', 'CSS'],
    mockup: { kind: 'dashboard', title: 'Retro Arcade IL' },
  },
  finjana: {
    category: 'games', wide: true,
    trailer: { src: '/shots/finjana/trailer.mp4', poster: '/shots/finjana/trailer.webp' },
    tagline: { en: 'A Hebrew mind-reading game: a coffee-reading grandma guesses what you are thinking of', he: 'משחק ניחושים בעברית: סבתא שקוראת בקפה ומגלה על מה חשבתם' },
    platforms: ['web'], stack: ['JavaScript', 'SVG', 'Web Audio'],
  },
  'strawberry-games': {
    category: 'games', wide: true,
    trailer: { src: '/shots/strawberry-games/trailer.mp4', poster: '/shots/strawberry-games/trailer.webp' },
    tagline: { en: 'Strawberry Games: a Hebrew arcade hub for all my games, with a strawberry roulette and an original monkey mini-game', he: 'משחקי התות: ארקייד בעברית שמרכז את כל המשחקים שלי, עם רולטת התות ומשחק קוף התותים' },
    platforms: ['web'], stack: ['JavaScript', 'Canvas', 'Web Audio'],
  },
  'minesweeper-ultra-4k': {
    category: 'games',
    tagline: { en: 'Minesweeper rebuilt in 4K vector graphics, with an AI solver and six themes', he: 'שולה המוקשים בגרפיקה וקטורית 4K, עם פותר AI ושש ערכות נושא' },
    platforms: ['windows', 'web'], stack: ['JavaScript', 'Canvas', 'Web Audio'],
  },
  'icy-tower-mario-he-4k': {
    category: 'games',
    tagline: { en: 'A Hebrew Super Mario edition of Icy Tower, up to 8K, playable in the browser', he: 'מהדורת סופר מריו של Icy Tower בעברית, עד 8K, גם בדפדפן' },
    platforms: ['windows', 'web'], stack: ['JavaScript', 'Ruffle'],
  },
  'sonic-flash-he': {
    category: 'games',
    tagline: { en: 'Ultimate Flash Sonic in Hebrew, upscaled for 4K and 8K screens', he: 'סוניק פלאש האולטימטיבי בעברית, מוגדל למסכי 4K ו-8K' },
    platforms: ['windows', 'web'], stack: ['Python', 'xBRZ'],
  },
  'ci3-hebrew-4k': {
    category: 'games', wide: true,
    tagline: { en: 'A Hebrew 4K launcher for Chicken Invaders 3 that runs the original game', he: 'משגר בעברית וב-4K לפולשי התרנגולות 3 שמריץ את המשחק המקורי' },
    platforms: ['windows'], stack: ['Go'],
  },
  'cs-remastered': {
    category: 'games', skip: [2],
    tagline: { en: 'A tactical shooter rebuilt with PBR materials and a modern UI in Godot', he: 'משחק יריות טקטי שנבנה מחדש עם חומרי PBR וממשק מודרני ב-Godot' },
    platforms: ['windows'], stack: ['GDScript', 'Godot'],
  },
  'geometry-dash-he': {
    category: 'games', wide: true,
    tagline: { en: 'Hebrew fan mod for Geometry Dash 2.2: full translation, 8-bit mode, 4K, FPS 1–120, Hebrew narrator & weekly song levels', he: 'מוד עברית ל-Geometry Dash 2.2: תרגום מלא, מצב 8bit, 4K, FPS 1–120, קריין בעברית ושלב שבועי מכל שיר' },
    platforms: ['windows'], stack: ['C++', 'Python'],
  },
  'airxonix-hd': {
    category: 'games', wide: true,
    tagline: { en: 'AirXonix (2003) remastered with a Direct3D 11 renderer up to 4K, true widescreen, Hebrew & new power-ups', he: 'רימאסטר ל-AirXonix (2003) עם מנוע Direct3D 11 עד 4K, מסך רחב, תרגום לעברית וכוחות חדשים' },
    platforms: ['windows'], stack: ['C++', 'Direct3D 11', 'HLSL'],
  },
  'pokemon-platinum-hebrew': {
    category: 'games', wide: true,
    tagline: { en: 'Full Hebrew fan translation of Pokémon Platinum (~40,000 lines), custom pixel font, RTL & high-res melonDS launcher', he: 'תרגום מעריצים מלא לעברית של פוקימון פלטינום (~40,000 שורות), פונט פיקסל מותאם, RTL ומשגר melonDS' },
    platforms: ['windows'], stack: ['Python', 'C#', 'melonDS'],
  },
  'tavern-roulette': {
    category: 'games',
    tagline: { en: 'Android Jetpack Compose party game for 2–8 players with shot-revolver physics, synthesized audio & QR multiplayer', he: 'משחק מסיבות לאנדרואיד ב-Jetpack Compose ל-2–8 שחקנים עם פיזיקת תוף, סאונד מסונתז ומולטיפלייר ב-QR' },
    platforms: ['android'], stack: ['Kotlin', 'Jetpack Compose', 'Canvas'],
  },
  'taki-desktop': {
    category: 'games',
    tagline: { en: 'Standalone Windows EXE launcher for the classic Hebrew Taki Flash game, powered by Ruffle', he: 'משגר EXE עצמאי ל-Windows עבור משחק הטאקי הקלאסי בפלאש בעברית, מבוסס Ruffle' },
    platforms: ['windows'], stack: ['C#', 'Ruffle'],
    mockup: { kind: 'dashboard', title: 'Taki Desktop' },
  },
  'gta-sa-hebrew-azrieli-pack': {
    category: 'games',
    tagline: { en: 'GTA San Andreas Hebrew translation, Azrieli Center spawn, God Mode & super vehicles pack with EXE installer', he: 'תרגום לעברית ל-GTA San Andreas, שיגור בעזריאלי, מצב אלמוות ורכבי-על עם מתקין EXE' },
    platforms: ['windows'], stack: ['Python', 'CLEO'],
  },
  'magical-tetris-hebrew-4k': {
    category: 'games',
    tagline: { en: 'Magical Tetris Challenge (GBC) with full Hebrew translation, custom 8×8 pixel font & 4K Windows EXE', he: 'Magical Tetris Challenge (GBC) בתרגום מלא לעברית, פונט 8×8 מותאם ומשגר 4K ל-Windows' },
    platforms: ['windows'], stack: ['Python'],
  },
  'naruto-un3-4k-hebrew': {
    category: 'games',
    tagline: { en: 'Naruto: Ultimate Ninja 3 4K Hebrew launcher with keyboard & mouse support and all 42 characters unlocked', he: 'משגר 4K בעברית ל-Naruto: Ultimate Ninja 3 עם תמיכה במקלדת ועכבר ופתיחת כל 42 הדמויות' },
    platforms: ['windows'], stack: ['Python', 'PCSX2'],
  },
  'pacman-collection-he': {
    category: 'games',
    tagline: { en: 'Hebrew fan translation of Pac-Man Collection (GBA) with a 4K upscaling Windows launcher', he: 'תרגום מלא לעברית של Pac-Man Collection (GBA) עם משגר 4K ופילטרים ל-Windows' },
    platforms: ['windows'], stack: ['Python', 'C#'],
  },
  'angry-birds-space-hebrew': {
    category: 'games',
    tagline: { en: 'Full Hebrew translation patch, custom Hebrew fonts and GUI installer for Angry Birds Space PC', he: 'חבילת תרגום מלאה לעברית, פונטים מותאמים ומתקין גרפי ל-Angry Birds Space במחשב' },
    platforms: ['windows'], stack: ['Python'],
  },
  'talking-tom-hebrew': {
    category: 'games',
    tagline: { en: 'Talking Tom Cat 2.7 in Hebrew with built-in Israeli Ars Mode (TTS + speech bubble) for modern Android', he: 'טום המדבר 2.7 בעברית מלאה עם מצב ערס מובנה (TTS ובועת דיבור) ותמיכה באנדרואיד מודרני' },
    platforms: ['android'], stack: ['Java', 'Android'],
  },
  'templerun-hebrew-mod': {
    category: 'games',
    tagline: { en: 'Hebrew translation and visual restyle patcher for Temple Run on Android', he: 'כלי תרגום לעברית וריסטייל חזותי למשחק Temple Run באנדרואיד' },
    platforms: ['android', 'windows'], stack: ['Python', 'C#'],
  },
  'webos-tv-games': {
    category: 'games',
    tagline: { en: 'Retro arcade games packaged for LG webOS TVs, with IPK installers', he: 'משחקי ארקייד רטרו לטלוויזיות LG webOS, עם קובצי IPK להתקנה' },
    platforms: ['webos'], stack: ['HTML', 'webOS SDK'],
  },

  YosefhalpAdBloker: {
    category: 'bots', wide: true,
    tagline: { en: 'Network-wide DNS ad blocker combining AdGuard Home & Pi-hole tools with Hebrew RTL UI for Linux & Windows', he: 'חוסם פרסומות רשתי ב-DNS המשלב כלי AdGuard Home ו-Pi-hole עם ממשק עברית מלא (RTL) ללינוקס ו-Windows' },
    platforms: ['linux', 'windows'], stack: ['TypeScript', 'Go', 'AdGuard Home', 'Pi-hole'],
  },
  'adguard-plus': {
    category: 'bots', wide: true,
    tagline: { en: 'Modern dark/light theme, AI assistant, self-repair and full Hebrew RTL UI for AdGuard Home', he: 'ערכת עיצוב מודרנית, עוזר AI, תיקון עצמי ותרגום מלא לעברית (RTL) עבור AdGuard Home' },
    platforms: ['linux', 'windows'], stack: ['Python', 'JavaScript', 'CSS'],
  },
  'pihole-plus': {
    category: 'bots', wide: true,
    tagline: { en: 'Modern theme, AI assistant and self-repair for Pi-hole v6, with full Hebrew RTL translation', he: 'עיצוב מודרני, עוזר AI ותיקון עצמי לממשק Pi-hole v6, עם תרגום מלא לעברית (RTL)' },
    platforms: ['linux'], stack: ['Python', 'JavaScript', 'CSS'],
  },
  'OmniBlock-DNS': {
    category: 'bots',
    tagline: { en: 'A self-hosted DNS ad blocker in the spirit of Pi-hole and AdGuard Home', he: 'חוסם פרסומות ב-DNS לאירוח עצמי, ברוח Pi-hole ו-AdGuard Home' },
    platforms: ['linux', 'windows'], stack: ['Node.js', 'React', 'Vite'],
    mockup: { kind: 'dashboard', title: 'OmniBlock DNS' },
  },
  botwave: {
    category: 'bots',
    tagline: { en: 'A Hebrew WhatsApp bot with personalities, reminders and a Windows manager', he: 'בוט וואטסאפ בעברית עם מצבי אישיות, תזכורות ותוכנת ניהול ל-Windows' },
    platforms: ['whatsapp', 'windows'], stack: ['Node.js', 'Baileys'],
    mockup: {
      kind: 'chat', app: 'whatsapp', title: 'BotWave',
      msgs: [
        { me: true, text: { en: 'Remind me to call Dana at 18:00', he: 'תזכיר לי להתקשר לדנה ב-18:00' } },
        { text: { en: 'Done. I will remind you at 18:00.', he: 'סגור. אזכיר לך ב-18:00.' } },
        { me: true, text: { en: '/mode pirate', he: '/מצב פיראט' } },
        { text: { en: 'Arr, pirate mode on, matey.', he: 'אהוי! מצב פיראט הופעל, חבר.' } },
      ],
    },
  },
  FixyBot: {
    category: 'bots',
    tagline: { en: 'A Telegram tech-support bot on Gemini that reads screenshots of errors', he: 'בוט תמיכה טכנית בטלגרם על Gemini שקורא צילומי מסך של תקלות' },
    platforms: ['telegram'], stack: ['Python', 'Gemini', 'Docker'],
    mockup: {
      kind: 'chat', app: 'telegram', title: 'FixyBot',
      msgs: [
        { me: true, text: { en: 'My Wi-Fi drops every few minutes', he: 'ה-Wi-Fi שלי מתנתק כל כמה דקות' } },
        { text: { en: 'Try turning off power saving for the network adapter. Steps: Device Manager, Network adapters, Properties, Power Management.', he: 'נסו לכבות חיסכון בחשמל לכרטיס הרשת: מנהל ההתקנים, מתאמי רשת, מאפיינים, ניהול צריכת חשמל.' } },
      ],
    },
  },
  'FixyBot-WhatsApp': {
    category: 'bots',
    tagline: { en: 'The same Gemini tech-support bot, on WhatsApp', he: 'אותו בוט תמיכה טכנית על Gemini, בוואטסאפ' },
    platforms: ['whatsapp'], stack: ['Python', 'Gemini'],
    mockup: {
      kind: 'chat', app: 'whatsapp', title: 'FixyBot',
      msgs: [
        { me: true, text: { en: 'Printer says offline', he: 'המדפסת מראה מנותקת' } },
        { text: { en: 'Restart the Print Spooler service, then remove and re-add the printer.', he: 'הפעילו מחדש את שירות Print Spooler, ואז הסירו והוסיפו את המדפסת מחדש.' } },
      ],
    },
  },
}
