// Single place to edit business details. Everything on the page, the JSON-LD
// structured data, sitemap and manifest read from here.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export const site = {
  name: 'زرنقش',
  nameEn: 'Zarnaghsh',
  tagline: 'چاپ طلاکوب روی کارتن، جعبه و بسته‌بندی',
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://zarnaghsh.shop').replace(/\/$/, ''),
  basePath,
  locale: 'fa_IR',

  phone: '+989122895475',
  phoneDisplay: '۰۹۱۲ ۲۸۹ ۵۴۷۵',
  whatsapp: '989122895475',
  // Every number shown on the site, in display order. The first is the main one.
  phones: [
    { tel: '+989122895475', display: '۰۹۱۲ ۲۸۹ ۵۴۷۵', short: '۰۹۱۲', whatsapp: '989122895475' },
    { tel: '+989339752422', display: '۰۹۳۳ ۹۷۵ ۲۴۲۲', short: '۰۹۳۳', whatsapp: '989339752422' },
  ],
  // Leave empty to hide the link from the page and the structured data.
  telegram: '',
  instagram: '',
  email: '',
  city: 'تهران',
  region: 'تهران',
  streetAddress: 'اتوبان بعثت، خیابان بروجردی، کارگاه زرنقش',
  address: 'تهران، اتوبان بعثت، خیابان بروجردی، کارگاه زرنقش',
  geo: { latitude: 35.647675, longitude: 51.437079 },
  // Per-piece price of foil stamping, for the structured data. The price page states the same range in lib/guides.ts.
  priceRange: 'هر عدد ۱۵٬۰۰۰ تا ۳۰٬۰۰۰ تومان',
  openingHours: 'شنبه تا پنجشنبه، ۹ صبح تا ۷ عصر',
  openingHoursSchema: ['Sa-Th 09:00-19:00'],

  // Paste the content value of the Google Search Console HTML-tag verification here.
  googleSiteVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? '',
} as const;

const whatsappText = encodeURIComponent('سلام، برای سفارش طلاکوب از سایت زرنقش پیام می‌دهم.');
const toWhatsappHref = (number: string) => `https://wa.me/${number}?text=${whatsappText}`;

export const whatsappHref = toWhatsappHref(site.whatsapp);

/** One WhatsApp link per number, in the same order as site.phones. */
export const whatsappLinks = site.phones.map((p) => ({
  href: toWhatsappHref(p.whatsapp),
  display: p.display,
  short: p.short,
}));

export const mapHref = `https://www.google.com/maps/search/?api=1&query=${site.geo.latitude},${site.geo.longitude}`;

export const asset = (path: string) => `${basePath}${path}`;

export const absoluteUrl = (path = '/') => `${site.url}${path}`;
