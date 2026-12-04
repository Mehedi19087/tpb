const specialPages = {
  latest: "/archive",
  newstoday: "/newstoday",
  photostory: "/photostory",
  tube: "/tube",
  archive: "/archive-calendar",
  contact: "/contact",
};

export const DEFAULT_TPB_CATEGORIES = [
  { id: 1, name: "আজকের সংবাদ", slug: "newstoday", subcategories: [] },
  { id: 2, name: "রাজনীতি", slug: "politics", subcategories: [] },
  { id: 3, name: "জাতীয়", slug: "national", subcategories: [] },
  { id: 4, name: "সারাদেশ", slug: "country", subcategories: [] },
  { id: 5, name: "আন্তর্জাতিক", slug: "international", subcategories: [] },
  { id: 6, name: "অর্থনীতি", slug: "economy", subcategories: [] },
  { id: 7, name: "মতামত ও বিশ্লেষণ", slug: "opinion", subcategories: [] },
  { id: 8, name: "খেলাধুলা", slug: "sports", subcategories: [] },
  { id: 9, name: "বিনোদন", slug: "entertainment", subcategories: [] },
  { id: 10, name: "তথ্যপ্রযুক্তি", slug: "tech", subcategories: [] },
  { id: 11, name: "শিক্ষা ও চাকরি", slug: "education", subcategories: [] },
  { id: 12, name: "জীবনযাপন", slug: "lifestyle", subcategories: [] },
];

export const DEFAULT_RMP_CATEGORIES = DEFAULT_TPB_CATEGORIES;

export const categoryOrder = [
  "newstoday",
  "politics",
  "national",
  "bangladesh",
  "country",
  "samagrabangladesh",
  "international",
  "world",
  "economy",
  "business",
  "opinion",
  "sports",
  "sport",
  "entertainment",
  "glitz",
  "tech",
  "education",
  "lifestyle",
  "latest",
  "photostory",
  "tube",
  "archive",
  "contact",
];

export function categoryHref(slug) {
  return Object.hasOwn(specialPages, slug) ? specialPages[slug] : `/category/${encodeURIComponent(slug)}`;
}

export function navigationItems(categories) {
  const source = categories && categories.length > 0 ? categories : DEFAULT_TPB_CATEGORIES;
  return source.map((category) => ({
    label: category.name,
    href: categoryHref(category.slug),
    slug: category.slug,
  }));
}

export function isHomeCategory(slug) {
  return ![...Object.keys(specialPages)].includes(slug);
}
