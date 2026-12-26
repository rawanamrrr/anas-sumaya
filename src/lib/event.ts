// Everything about the wedding in one place.

export const GROOM = { first: "أنس", family: "الأدهمي" };
export const BRIDE = { first: "سمية", family: "الحكيم" };

// With diacritics for formal Gulf calligraphy in the hero
export const GROOM_CALLIGRAPHY = { first: "أَنَس", family: "الأَدْهَمي" };
export const BRIDE_CALLIGRAPHY = { first: "سُمَيَّة", family: "الحَكيم" };

export const HOSTS = [
  "سلم محمد سعيد الواعظ",
  "إسراء وليد العود",
] as const;

export const VENUE = "قاعة فندق بوليفارد";
export const MAP_URL = "https://maps.app.goo.gl/UyqmsBB2kkBKBZDd9?g_st=aw";

// Saturday 30 January 2027, 7:00 PM local venue time.
export const WEDDING_DATE = new Date(2027, 0, 30, 19, 0, 0).getTime();

const RLM = "\u200F"; // keeps day on the right: ٣٠ / ١ / ٢٠٢٧
export const DATE_TEXT = `٣٠${RLM}/${RLM}١${RLM}/${RLM}٢٠٢٧`;

export const toArabicDigits = (value: string | number) =>
  String(value).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);
