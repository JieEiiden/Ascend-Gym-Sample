// All business details live here. `sample: true` means the value is made up and
// must be replaced before launch. Set SHOW_SAMPLE_TAGS to false once they are real.
export const SHOW_SAMPLE_TAGS = true;
/** Keeps this sample out of Google. For a real gym, set to false and remove X-Robots-Tag from vercel.json. */
export const HIDE_FROM_SEARCH = true;

export type Lang = 'id' | 'en';
export type PlanId = 'regular' | 'all';
export type Term = 1 | 3 | 12;

/** Total price in rupiah for the whole term. */
export const plans: Record<PlanId, { sample: boolean; price: Record<Term, number> }> = {
  regular: { sample: true, price: { 1: 450_000, 3: 1_275_000, 12: 4_500_000 } },
  all: { sample: true, price: { 1: 750_000, 3: 2_100_000, 12: 7_500_000 } },
};
/** Free days added when someone joins by the end of their free trial day. 0 turns the offer off. */
export const trialBonus = { sample: true, days: 7 };

export const terms: Term[] = [1, 3, 12];

export const hours = {
  sample: true,
  rows: [
    { key: 'weekdays', time: '05.30 - 23.00' },
    { key: 'weekend', time: '06.00 - 21.00' },
  ] as const,
};

/** Arrival times offered on the free trial form. Keep them inside the opening hours. */
export const trialTimes = ['06.00', '08.00', '10.00', '12.00', '14.00', '16.00', '18.00', '20.00'];

export const contact = {
  /** International format without +, e.g. '62812...'. While null, WhatsApp buttons stay hidden. */
  whatsapp: null as string | null,
  /** Shown on the page. Sample until you have the real number. */
  phone: '08xxxxxxxxxx',
  street: { id: 'Jalan xxxxxx', en: 'xxxxxx street' },
  sample: true,
  area: 'Pamulang, Tangerang Selatan, Banten',
};

export const parkingIsSample = true;

const q = encodeURIComponent('Pamulang, Tangerang Selatan');
export const map = {
  embed: `https://www.google.com/maps?q=${q}&z=14&output=embed`,
  directions: `https://www.google.com/maps/dir/?api=1&destination=${q}`,
};

export const branches = [
  { name: 'Pamulang', area: { id: 'Indonesia', en: 'Indonesia' }, sample: false },
  { name: 'BSD', area: { id: 'Indonesia', en: 'Indonesia' }, sample: true },
  { name: 'Bintaro', area: { id: 'Indonesia', en: 'Indonesia' }, sample: true },
  { name: 'Depok', area: { id: 'Indonesia', en: 'Indonesia' }, sample: true },
  { name: 'Orchard', area: { id: 'Singapura', en: 'Singapore' }, sample: true },
  { name: 'Kuala Lumpur', area: { id: 'Malaysia', en: 'Malaysia' }, sample: true },
  { name: 'Bangkok', area: { id: 'Thailand', en: 'Thailand' }, sample: true },
  { name: 'Tokyo', area: { id: 'Jepang', en: 'Japan' }, sample: true },
  { name: 'Dubai', area: { id: 'Uni Emirat Arab', en: 'United Arab Emirates' }, sample: true },
  { name: 'London', area: { id: 'Inggris', en: 'United Kingdom' }, sample: true },
  { name: 'Sydney', area: { id: 'Australia', en: 'Australia' }, sample: true },
  { name: 'New York', area: { id: 'Amerika Serikat', en: 'United States' }, sample: true },
];
/** Counted from the list above and used in the text on the home page. */
export const clubs = branches.length;
export const countries = new Set(branches.map((b) => b.area.en)).size;

export const rupiah = (n: number) => 'Rp ' + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');

export const routes = {
  home: { en: '/', id: '/id/' },
  membership: { en: '/membership/', id: '/id/membership/' },
  trial: { en: '/trial/', id: '/id/trial/' },
  register: { en: '/register/', id: '/id/daftar/' },
  payment: { en: '/payment/', id: '/id/pembayaran/' },
  branches: { en: '/branches/', id: '/id/cabang/' },
  location: { en: '/location/', id: '/id/lokasi/' },
  faq: { en: '/faq/', id: '/id/faq/' },
  privacy: { en: '/privacy/', id: '/id/privasi/' },
  terms: { en: '/terms/', id: '/id/syarat/' },
} as const;
export type Page = keyof typeof routes;
