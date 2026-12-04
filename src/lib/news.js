import { API_BASE, DEFAULT_API_ORIGIN, TENANT_SLUG } from "./api-config.js";
import { normalizeArticle, decodeSegment, formatBengaliCalendarDate } from "./news-format.js";
import { categoryOrder, DEFAULT_TPB_CATEGORIES } from "./navigation.js";
import { withPublicationCredits } from "./publication.js";

export async function newsRequest(path, options = {}) {
  const { signal, headers, ...request } = options;
  const timeout = AbortSignal.timeout(12000);
  const response = await fetch(`${API_BASE}/api/news/${path}`, {
    ...request,
    headers: { "X-Tenant-Slug": TENANT_SLUG, ...headers },
    cache: "no-store",
    signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
  });
  if (!response.ok) {
    const error = new Error(`News request failed (${response.status})`);
    error.status = response.status;
    throw error;
  }
  return response.status === 204 ? null : response.json();
}

async function list(path, signal) {
  const initial = new URL(`/api/news/${path}`, API_BASE || DEFAULT_API_ORIGIN);
  const rows = [];
  const visited = new Set();
  let page = initial;
  while (!visited.has(page.search)) {
    visited.add(page.search);
    const data = await newsRequest(path.split("?")[0] + page.search, { signal });
    rows.push(...(Array.isArray(data) ? data : data?.results || []));
    if (!data?.next) break;
    const next = new URL(data.next, page);
    // Follow only this collection and keep using the configured API transport.
    if (next.pathname !== initial.pathname) break;
    page = next;
  }
  return rows;
}

export function getPublicationDates(now = new Date()) {
  return {
    dateLabel: now.toLocaleDateString("bn-BD", { timeZone: "Asia/Dhaka", dateStyle: "full" }),
    bengaliDateLabel: formatBengaliCalendarDate(now),
  };
}

export async function getNewsDataset(signal) {
  const results = await Promise.allSettled([list("categories/", signal), list("articles/", signal)]);
  const fetchedCategories =
    results[0].status === "fulfilled"
      ? results[0].value.map((c) => ({
          id: c.id,
          name: c.name,
          slug: c.slug,
          serial: typeof c.serial === "number" ? c.serial : null,
          subcategories: [],
        }))
      : [];
  const categories = fetchedCategories.length > 0 ? fetchedCategories : [...DEFAULT_TPB_CATEGORIES];
  categories.sort((a, b) => {
    const aHasSerial = typeof a.serial === "number";
    const bHasSerial = typeof b.serial === "number";
    if (aHasSerial && bHasSerial && a.serial !== b.serial) {
      return a.serial - b.serial;
    }
    if (aHasSerial !== bHasSerial) {
      return aHasSerial ? -1 : 1;
    }
    const aIdx = categoryOrder.indexOf(a.slug);
    const bIdx = categoryOrder.indexOf(b.slug);
    return (aIdx < 0 ? 99 : aIdx) - (bIdx < 0 ? 99 : bIdx);
  });
  const articles =
    results[1].status === "fulfilled"
      ? results[1].value
          .filter((a) => !a.status || a.status === "PUBLISHED")
          .map(normalizeArticle)
          .sort((a, b) => new Date(b.publishedISO) - new Date(a.publishedISO))
      : [];
  return {
    categories,
    articles,
    ...getPublicationDates(),
    error: results.some((r) => r.status === "rejected"),
  };
}

export async function getArticle(slug, signal) {
  try {
    const data = await newsRequest(`articles/${encodeURIComponent(decodeSegment(slug))}/`, { signal });
    if (!data || typeof data !== "object" || Array.isArray(data)) {
      return { article: null, error: true, notFound: false };
    }
    return {
      article: normalizeArticle(data),
      error: false,
    };
  } catch (error) {
    return { article: null, error: error.status !== 404, notFound: error.status === 404 };
  }
}

export const DEFAULT_EDITORIAL_BOARD = [
  {
    id: "default-2",
    serial: 2,
    role: "নির্বাহী সম্পাদক",
    name: "সম্পাদনা বিভাগ",
    title: "নির্বাহী সম্পাদক",
    extra: "রাজনীতি ও জাতীয় ডেস্ক",
    org: "দ্য পলিটিক্যাল ব্রিফ",
    featured: false,
  },
  {
    id: "default-3",
    serial: 3,
    role: "বার্তা সম্পাদক",
    name: "বার্তা কক্ষ",
    title: "বার্তা সম্পাদক",
    extra: "অনলাইন ও মাল্টিমিডিয়া ডেস্ক",
    org: "দ্য পলিটিক্যাল ব্রিফ",
    featured: false,
  },
];

export async function getEditorialBoard(signal) {
  try {
    const rows = await list("editorial-board/", signal);
    if (Array.isArray(rows) && rows.length > 0) {
      return withPublicationCredits(rows);
    }
  } catch {
    // Fallback to default board if endpoint is unavailable.
  }
  return withPublicationCredits(DEFAULT_EDITORIAL_BOARD);
}

export async function getCategoryArticles(slug, district = "", signal) {
  const query = new URLSearchParams({ category: slug, ...(district ? { district } : {}) });
  try {
    const rows = await list(`articles/?${query}`, signal);
    return {
      articles: rows.filter((a) => !a.status || a.status === "PUBLISHED").map(normalizeArticle),
      error: false,
    };
  } catch {
    return { articles: [], error: true };
  }
}
