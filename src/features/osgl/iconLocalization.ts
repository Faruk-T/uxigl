export type IconLocale = 'tr' | 'en';

export interface LocalizedIconTerms {
  tr: string[];
  en: string[];
}

export const POPULAR_ICON_ORDER: readonly string[] = [
  'folder',
  'folder_open',
  'folder_special',
  'home',
  'star',
  'favorite',
  'work',
  'dashboard',
  'settings',
  'person',
  'group',
  'mail',
  'chat',
  'call',
  'notifications',
  'calendar_month',
  'schedule',
  'watch',
  'alarm',
  'timer',
  'search',
  'shopping_cart',
  'shopping_bag',
  'payments',
  'account_balance',
  'account_balance_wallet',
  'credit_card',
  'receipt_long',
  'local_shipping',
  'inventory_2',
  'analytics',
  'bar_chart',
  'pie_chart',
  'trending_up',
  'description',
  'cloud',
  'lock',
  'shield',
  'key',
  'palette',
  'auto_awesome',
  'rocket_launch',
  'bolt',
  'code',
  'terminal',
  'database',
  'school',
  'photo_camera',
  'music_note',
  'movie',
  'map',
  'location_on',
  'flight',
  'directions_car',
  'restaurant',
  'coffee',
  'fitness_center',
  'medical_services',
  'pets',
  'eco',
  'edit',
  'delete',
];

const POPULAR_RANK_MAP = new Map<string, number>(
  POPULAR_ICON_ORDER.map((name, idx) => [name, idx])
);

export function getIconPopularityRank(iconName: string, hasLocalizedTerms: boolean): number {
  const direct = POPULAR_RANK_MAP.get(iconName);
  if (direct !== undefined) return direct;
  if (EXACT_ICON_TERMS[iconName]) return 1000;
  const startsWithDigit = /^\d/.test(iconName);
  if (startsWithDigit) return 9000;
  if (hasLocalizedTerms) {
    const wordCount = iconName.split('_').length;
    return 2000 + wordCount * 100;
  }
  return 5000 + iconName.split('_').length * 100;
}

/**
 * Exact icon name localization entries (TR / EN).
 */
export const EXACT_ICON_TERMS: Record<string, LocalizedIconTerms> = {
  watch: { tr: ['saat', 'kol saati', 'akıllı saat', 'zaman'], en: ['watch', 'wristwatch', 'time', 'clock'] },
  watch_later: { tr: ['sonra izle', 'saat', 'zaman', 'bekle'], en: ['watch later', 'time', 'clock', 'schedule'] },
  watch_off: { tr: ['saat kapalı', 'kol saati'], en: ['watch off', 'wristwatch'] },
  schedule: { tr: ['saat', 'program', 'takvim', 'zamanlama'], en: ['schedule', 'clock', 'time'] },
  alarm: { tr: ['alarm', 'çalar saat', 'saat', 'hatırlatıcı'], en: ['alarm', 'clock', 'reminder'] },
  timer: { tr: ['zamanlayıcı', 'kronometre', 'sayaç', 'saat'], en: ['timer', 'stopwatch', 'countdown'] },
  hourglass_empty: { tr: ['kum saati', 'bekleme', 'süre'], en: ['hourglass', 'wait', 'time'] },
  folder: { tr: ['klasör', 'dizin', 'dosya'], en: ['folder', 'directory', 'files'] },
  folder_open: { tr: ['açık klasör', 'klasör', 'dizin'], en: ['open folder', 'directory'] },
  folder_special: { tr: ['özel klasör', 'favori klasör', 'yıldızlı'], en: ['special folder', 'starred'] },
  home: { tr: ['ev', 'ana sayfa', 'başlangıç'], en: ['home', 'house', 'main'] },
  settings: { tr: ['ayarlar', 'tercihler', 'yapılandırma', 'dişli'], en: ['settings', 'preferences', 'gear', 'config'] },
  star: { tr: ['yıldız', 'favori', 'önemli', 'puan'], en: ['star', 'favorite', 'rating'] },
  favorite: { tr: ['kalp', 'favori', 'beğeni', 'sevgi'], en: ['heart', 'favorite', 'like', 'love'] },
  work: { tr: ['iş', 'çanta', 'ofis', 'kariyer'], en: ['work', 'briefcase', 'office', 'job'] },
  school: { tr: ['okul', 'eğitim', 'mezuniyet', 'üniversite'], en: ['school', 'education', 'graduation'] },
  payments: { tr: ['ödeme', 'para', 'finans', 'nakit'], en: ['payments', 'money', 'cash', 'finance'] },
  account_balance: { tr: ['banka', 'finans', 'kurum', 'bakiye'], en: ['bank', 'finance', 'institution'] },
  account_balance_wallet: { tr: ['cüzdan', 'bakiye', 'para', 'ödeme'], en: ['wallet', 'balance', 'money'] },
  credit_card: { tr: ['kredi kartı', 'kart', 'ödeme'], en: ['credit card', 'payment'] },
  receipt_long: { tr: ['fatura', 'fiş', 'makbuz', 'muhasebe'], en: ['receipt', 'invoice', 'bill'] },
  shopping_cart: { tr: ['sepet', 'alışveriş', 'market'], en: ['shopping cart', 'buy', 'store'] },
  shopping_bag: { tr: ['alışveriş çantası', 'çanta', 'mağaza'], en: ['shopping bag', 'store', 'retail'] },
  local_shipping: { tr: ['kargo', 'teslimat', 'nakliye', 'kamyon'], en: ['shipping', 'delivery', 'truck', 'logistics'] },
  inventory_2: { tr: ['stok', 'depo', 'envanter', 'kutu'], en: ['inventory', 'stock', 'box', 'warehouse'] },
  rocket_launch: { tr: ['roket', 'başlat', 'lansman', 'hızlı'], en: ['rocket', 'launch', 'startup', 'fast'] },
  dashboard: { tr: ['panel', 'gösterge paneli', 'özet'], en: ['dashboard', 'overview', 'panel'] },
  analytics: { tr: ['analiz', 'rapor', 'grafik', 'istatistik'], en: ['analytics', 'report', 'chart', 'stats'] },
  bar_chart: { tr: ['çubuk grafik', 'grafik', 'rapor', 'istatistik'], en: ['bar chart', 'graph', 'stats'] },
  pie_chart: { tr: ['pasta grafik', 'grafik', 'oran'], en: ['pie chart', 'graph', 'ratio'] },
  trending_up: { tr: ['yükseliş', 'artış', 'büyüme', 'trend'], en: ['trending up', 'growth', 'increase'] },
  person: { tr: ['kişi', 'kullanıcı', 'profil'], en: ['person', 'user', 'profile'] },
  group: { tr: ['grup', 'ekip', 'takım', 'kullanıcılar'], en: ['group', 'team', 'users', 'people'] },
  mail: { tr: ['posta', 'eposta', 'mesaj', 'zarf'], en: ['mail', 'email', 'message', 'envelope'] },
  chat: { tr: ['sohbet', 'mesaj', 'konuşma'], en: ['chat', 'message', 'conversation'] },
  call: { tr: ['arama', 'telefon', 'çağrı'], en: ['call', 'phone', 'telephone'] },
  notifications: { tr: ['bildirim', 'zil', 'uyarı'], en: ['notifications', 'bell', 'alert'] },
  lock: { tr: ['kilit', 'güvenlik', 'şifre', 'gizli'], en: ['lock', 'security', 'private', 'password'] },
  shield: { tr: ['kalkan', 'güvenlik', 'koruma'], en: ['shield', 'security', 'protection'] },
  key: { tr: ['anahtar', 'şifre', 'erişim'], en: ['key', 'password', 'access'] },
  cloud: { tr: ['bulut', 'depolama', 'internet'], en: ['cloud', 'storage', 'sync'] },
  calendar_month: { tr: ['takvim', 'ay', 'tarih', 'etkinlik'], en: ['calendar', 'month', 'date', 'event'] },
  description: { tr: ['belge', 'dosya', 'metin', 'doküman'], en: ['document', 'file', 'text', 'page'] },
  code: { tr: ['kod', 'yazılım', 'geliştirici', 'programlama'], en: ['code', 'developer', 'programming'] },
  terminal: { tr: ['terminal', 'konsol', 'komut satırı'], en: ['terminal', 'console', 'cli'] },
  database: { tr: ['veritabanı', 'veri', 'sunucu'], en: ['database', 'data', 'server'] },
  palette: { tr: ['palet', 'renk', 'tema', 'tasarım'], en: ['palette', 'color', 'theme', 'design'] },
  auto_awesome: { tr: ['yapay zeka', 'sihirli', 'parıltı', 'akıllı'], en: ['ai', 'magic', 'sparkle', 'smart'] },
  search: { tr: ['ara', 'arama', 'büyüteç', 'bul'], en: ['search', 'find', 'magnifier'] },
  delete: { tr: ['sil', 'çöp kutusu', 'kaldır'], en: ['delete', 'trash', 'remove'] },
  edit: { tr: ['düzenle', 'kalem', 'değiştir'], en: ['edit', 'pencil', 'modify'] },
  music_note: { tr: ['müzik', 'nota', 'ses', 'şarkı'], en: ['music', 'note', 'audio', 'song'] },
  movie: { tr: ['film', 'sinema', 'video'], en: ['movie', 'cinema', 'video'] },
  photo_camera: { tr: ['kamera', 'fotoğraf', 'çekim'], en: ['camera', 'photo', 'capture'] },
  map: { tr: ['harita', 'konum', 'yol tarifi'], en: ['map', 'location', 'navigation'] },
  location_on: { tr: ['konum', 'yer', 'pin', 'adres'], en: ['location', 'pin', 'place', 'address'] },
  flight: { tr: ['uçak', 'uçuş', 'seyahat', 'tatil'], en: ['flight', 'airplane', 'travel'] },
  directions_car: { tr: ['araba', 'araç', 'otomobil', 'ulaşım'], en: ['car', 'vehicle', 'drive'] },
  restaurant: { tr: ['restoran', 'yemek', 'lokanta'], en: ['restaurant', 'food', 'dining'] },
  coffee: { tr: ['kahve', 'kafe', 'içecek'], en: ['coffee', 'cafe', 'drink'] },
  fitness_center: { tr: ['spor', 'fitness', 'egzersiz', 'ağırlık'], en: ['fitness', 'gym', 'workout', 'sport'] },
  medical_services: { tr: ['sağlık', 'tıp', 'hastane', 'doktor'], en: ['medical', 'health', 'hospital', 'doctor'] },
  pets: { tr: ['evcil hayvan', 'pati', 'kedi', 'köpek'], en: ['pets', 'paw', 'animal'] },
  eco: { tr: ['doğa', 'çevre', 'yaprak', 'yeşil'], en: ['eco', 'nature', 'leaf', 'green'] },
  bolt: { tr: ['şimşek', 'enerji', 'hızlı', 'elektrik'], en: ['bolt', 'lightning', 'energy', 'fast'] },
};

/**
 * Token-level TR dictionary so all 4,300+ compound icons automatically get Turkish search terms.
 */
const TOKEN_TR: Record<string, string[]> = {
  watch: ['saat', 'kol saati', 'izle'],
  clock: ['saat', 'zaman'],
  time: ['zaman', 'saat'],
  alarm: ['alarm', 'saat'],
  timer: ['zamanlayıcı', 'sayaç'],
  calendar: ['takvim', 'tarih'],
  event: ['etkinlik', 'takvim'],
  date: ['tarih'],
  schedule: ['program', 'saat'],
  folder: ['klasör', 'dizin'],
  file: ['dosya', 'belge'],
  doc: ['belge', 'doküman'],
  document: ['belge', 'doküman'],
  description: ['belge', 'açıklama'],
  note: ['not'],
  book: ['kitap'],
  library: ['kütüphane'],
  home: ['ev', 'ana sayfa'],
  house: ['ev'],
  work: ['iş', 'ofis'],
  business: ['iş', 'şirket'],
  office: ['ofis'],
  school: ['okul', 'eğitim'],
  star: ['yıldız', 'favori'],
  favorite: ['favori', 'kalp'],
  heart: ['kalp'],
  thumb: ['beğeni'],
  person: ['kişi', 'kullanıcı'],
  people: ['kişiler', 'insanlar'],
  group: ['grup', 'ekip'],
  account: ['hesap', 'kullanıcı'],
  face: ['yüz', 'profil'],
  badge: ['rozet', 'kimlik'],
  mail: ['posta', 'eposta'],
  email: ['eposta', 'posta'],
  chat: ['sohbet', 'mesaj'],
  message: ['mesaj'],
  forum: ['forum', 'sohbet'],
  phone: ['telefon'],
  call: ['arama', 'çağrı'],
  notification: ['bildirim'],
  notifications: ['bildirimler'],
  bell: ['zil', 'bildirim'],
  lock: ['kilit', 'güvenlik'],
  unlock: ['kilit aç'],
  key: ['anahtar', 'şifre'],
  shield: ['kalkan', 'güvenlik'],
  security: ['güvenlik'],
  verified: ['doğrulanmış', 'onaylı'],
  cloud: ['bulut'],
  wifi: ['kablosuz', 'internet'],
  signal: ['sinyal'],
  network: ['ağ'],
  battery: ['pil', 'batarya'],
  power: ['güç'],
  bolt: ['şimşek', 'enerji'],
  electric: ['elektrik'],
  shop: ['mağaza', 'alışveriş'],
  shopping: ['alışveriş'],
  store: ['mağaza', 'dükkan'],
  cart: ['sepet'],
  bag: ['çanta'],
  money: ['para'],
  pay: ['ödeme'],
  payment: ['ödeme'],
  payments: ['ödemeler', 'para'],
  wallet: ['cüzdan'],
  bank: ['banka'],
  card: ['kart'],
  credit: ['kredi'],
  receipt: ['fiş', 'fatura'],
  sell: ['satış', 'etiket'],
  offer: ['teklif', 'indirim'],
  percent: ['yüzde', 'indirim'],
  chart: ['grafik'],
  graph: ['grafik'],
  analytics: ['analiz', 'rapor'],
  bar: ['çubuk'],
  pie: ['pasta'],
  table: ['tablo'],
  grid: ['ızgara'],
  list: ['liste'],
  dashboard: ['panel'],
  search: ['ara', 'arama'],
  find: ['bul'],
  filter: ['filtre'],
  sort: ['sırala'],
  settings: ['ayarlar'],
  tune: ['ayar', 'ince ayar'],
  build: ['inşa', 'araç'],
  edit: ['düzenle'],
  draw: ['çiz'],
  brush: ['fırça'],
  palette: ['palet', 'renk'],
  color: ['renk'],
  delete: ['sil', 'çöp'],
  remove: ['kaldır'],
  add: ['ekle', 'artı'],
  plus: ['artı'],
  close: ['kapat'],
  cancel: ['iptal'],
  check: ['onay', 'tamam'],
  done: ['tamam'],
  save: ['kaydet'],
  download: ['indir'],
  upload: ['yükle'],
  share: ['paylaş'],
  print: ['yazdır'],
  copy: ['kopyala'],
  paste: ['yapıştır'],
  link: ['bağlantı'],
  attach: ['ekle', 'ataç'],
  send: ['gönder'],
  refresh: ['yenile'],
  sync: ['eşitle', 'senkronize'],
  arrow: ['ok', 'yön'],
  back: ['geri'],
  forward: ['ileri'],
  up: ['yukarı'],
  down: ['aşağı'],
  left: ['sol'],
  right: ['sağ'],
  menu: ['menü'],
  more: ['daha fazla'],
  music: ['müzik'],
  audio: ['ses'],
  sound: ['ses'],
  volume: ['ses'],
  mic: ['mikrofon'],
  headphone: ['kulaklık'],
  headphones: ['kulaklık'],
  speaker: ['hoparlör'],
  play: ['oynat'],
  pause: ['duraklat'],
  stop: ['durdur'],
  video: ['video'],
  movie: ['film'],
  tv: ['televizyon'],
  camera: ['kamera'],
  photo: ['fotoğraf'],
  image: ['resim', 'görsel'],
  map: ['harita'],
  location: ['konum'],
  pin: ['sabitle', 'pin'],
  place: ['yer'],
  navigation: ['navigasyon', 'yön'],
  car: ['araba', 'araç'],
  bus: ['otobüs'],
  train: ['tren'],
  flight: ['uçak', 'uçuş'],
  bike: ['bisiklet'],
  shipping: ['kargo', 'teslimat'],
  truck: ['kamyon'],
  rocket: ['roket'],
  food: ['yemek'],
  restaurant: ['restoran', 'yemek'],
  coffee: ['kahve'],
  cafe: ['kafe'],
  cake: ['pasta'],
  drink: ['içecek'],
  water: ['su'],
  fire: ['ateş'],
  sun: ['güneş'],
  sunny: ['güneşli'],
  moon: ['ay'],
  night: ['gece'],
  light: ['ışık', 'açık'],
  dark: ['karanlık', 'koyu'],
  weather: ['hava'],
  rain: ['yağmur'],
  snow: ['kar'],
  eco: ['doğa', 'çevre'],
  park: ['park'],
  forest: ['orman'],
  pet: ['evcil hayvan'],
  pets: ['evcil hayvan'],
  medical: ['tıp', 'sağlık'],
  hospital: ['hastane'],
  health: ['sağlık'],
  sport: ['spor'],
  sports: ['spor'],
  fitness: ['spor', 'fitness'],
  game: ['oyun'],
  code: ['kod'],
  terminal: ['terminal'],
  computer: ['bilgisayar'],
  laptop: ['dizüstü', 'bilgisayar'],
  desktop: ['masaüstü'],
  smartphone: ['telefon', 'akıllı telefon'],
  tablet: ['tablet'],
  memory: ['bellek', 'ram'],
  storage: ['depolama'],
  database: ['veritabanı'],
  server: ['sunucu'],
  bug: ['hata', 'böcek'],
  warning: ['uyarı'],
  error: ['hata'],
  info: ['bilgi'],
  help: ['yardım'],
  support: ['destek'],
  language: ['dil'],
  translate: ['çeviri'],
  public: ['dünya', 'genel'],
  flag: ['bayrak'],
  gift: ['hediye'],
  trophy: ['kupa', 'ödül'],
  archive: ['arşiv'],
  inbox: ['gelen kutusu'],
  draft: ['taslak'],
  bookmark: ['yer imi'],
  tag: ['etiket'],
  label: ['etiket'],
  visibility: ['görünürlük', 'göz'],
  eye: ['göz'],
  fingerprint: ['parmak izi'],
  qr: ['qr kod'],
  science: ['bilim'],
  smart: ['akıllı'],
  auto: ['otomatik'],
  open: ['açık', 'aç'],
  new: ['yeni'],
  off: ['kapalı'],
  on: ['açık'],
};

export function normalizeSearchText(input: string): string {
  return input
    .toLocaleLowerCase('tr-TR')
    .replace(/ı/g, 'i')
    .replace(/İ/g, 'i')
    .replace(/ş/g, 's')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .replace(/_/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function buildLocalizedIconMeta(iconName: string): {
  termsTr: string[];
  termsEn: string[];
  searchIndex: string;
} {
  const exact = EXACT_ICON_TERMS[iconName];
  const tokens = iconName.split('_').filter(Boolean);

  const trSet = new Set<string>();
  const enSet = new Set<string>();

  if (exact) {
    exact.tr.forEach((t) => trSet.add(t));
    exact.en.forEach((t) => enSet.add(t));
  }

  for (const tok of tokens) {
    enSet.add(tok);
    const mapped = TOKEN_TR[tok];
    if (mapped) {
      mapped.forEach((t) => trSet.add(t));
    }
  }

  const readableEn = tokens.join(' ');
  if (readableEn) enSet.add(readableEn);

  const termsTr = Array.from(trSet);
  const termsEn = Array.from(enSet);
  const searchIndex = normalizeSearchText(`${iconName} ${termsEn.join(' ')} ${termsTr.join(' ')}`);

  return { termsTr, termsEn, searchIndex };
}
