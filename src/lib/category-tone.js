const CATEGORY_TONES = {
  politics: "tone-crimson",
  rajniti: "tone-crimson",
  bangladesh: "tone-emerald",
  national: "tone-emerald",
  samagrabangladesh: "tone-emerald",
  country: "tone-emerald",
  international: "tone-blue",
  world: "tone-blue",
  economy: "tone-amber",
  business: "tone-amber",
  opinion: "tone-purple",
  sport: "tone-teal",
  sports: "tone-teal",
  cricket: "tone-teal",
  education: "tone-indigo",
  tech: "tone-indigo",
  technology: "tone-indigo",
  lifestyle: "tone-rose",
  glitz: "tone-rose",
  entertainment: "tone-rose",
};

const FALLBACK_TONES = [
  "tone-crimson",
  "tone-emerald",
  "tone-blue",
  "tone-amber",
  "tone-purple",
  "tone-teal",
  "tone-indigo",
  "tone-rose",
];

export function getCategoryTone(slug = "", label = "") {
  const key = String(slug || "").toLowerCase().trim();
  if (key && Object.hasOwn(CATEGORY_TONES, key)) return CATEGORY_TONES[key];

  const seed = key || label;
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  return FALLBACK_TONES[hash % FALLBACK_TONES.length];
}
