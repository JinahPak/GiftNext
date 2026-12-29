export const BUDGETS = {
  all: [0, 100000],
  "under-25": [0, 25],
  "25-50": [25, 50],
  "25-100": [25, 100],
  "50-100": [50, 100],
  "100-200": [100, 200],
  "200-plus": [200, 10000],
};

export function daysUntil(target, from) {
  const start = Date.UTC(from.getFullYear(), from.getMonth(), from.getDate());
  const end = Date.UTC(target.getFullYear(), target.getMonth(), target.getDate());
  return Math.round((end - start) / 86400000);
}

export function nextAnnual(month, day, from) {
  const start = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  let year = from.getFullYear();
  let date = new Date(year, month - 1, day);
  if (date < start) date = new Date(year + 1, month - 1, day);
  return date;
}

export function nthWeekday(year, monthIndex, weekday, n) {
  const first = new Date(year, monthIndex, 1);
  const delta = (weekday - first.getDay() + 7) % 7;
  return new Date(year, monthIndex, 1 + delta + (n - 1) * 7);
}

export function easterSunday(year) {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(year, month - 1, day);
}

function nextComputed(compute, from) {
  const start = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  let date = compute(from.getFullYear());
  if (date < start) date = compute(from.getFullYear() + 1);
  return date;
}

export const BUILTIN_IDS = ["christmas", "valentines", "easter", "mothers_day", "fathers_day"];

export function builtinOccasions(from, removedIds) {
  const removed = new Set(removedIds || []);
  const items = [
    { id: "christmas", month: 12, day: 25, theme: "christmas", kind: "builtin" },
    { id: "valentines", month: 2, day: 14, theme: "valentines", kind: "builtin" },
    { id: "mothers_day", theme: "mothers_day", kind: "builtin", compute: (year) => nthWeekday(year, 4, 0, 2) },
    { id: "fathers_day", theme: "fathers_day", kind: "builtin", compute: (year) => nthWeekday(year, 5, 0, 3) },
    { id: "easter", theme: "easter", kind: "builtin", compute: easterSunday },
  ];
  return items
    .filter((item) => !removed.has(item.id))
    .map((item) => {
      const date = item.compute ? nextComputed(item.compute, from) : nextAnnual(item.month, item.day, from);
      return { ...item, date, days: daysUntil(date, from), personId: null };
    });
}

export function peopleOccasions(people, from) {
  const rows = [];
  for (const person of people || []) {
    if (person.birthdayMonth && person.birthdayDay) {
      const date = nextAnnual(person.birthdayMonth, person.birthdayDay, from);
      rows.push({
        id: `birthday:${person.id}`,
        occasionId: "birthday",
        theme: "birthday",
        kind: "person",
        personId: person.id,
        date,
        days: daysUntil(date, from),
      });
    }
    for (const key of ["graduation", "housewarming"]) {
      if (!person[key]) continue;
      const date = new Date(person[key] + "T00:00:00");
      const days = daysUntil(date, from);
      if (days < 0) continue;
      rows.push({
        id: `${key}:${person.id}`,
        occasionId: key,
        theme: "neutral",
        kind: "person",
        personId: person.id,
        date,
        days,
      });
    }
  }
  return rows;
}

export function customOccasions(customs, from) {
  return (customs || []).map((item) => {
    const date = item.annual
      ? nextAnnual(item.month, item.day, from)
      : new Date(item.year, item.month - 1, item.day);
    const days = daysUntil(date, from);
    return {
      id: `custom:${item.id}`,
      customId: item.id,
      theme: item.theme || "neutral",
      kind: "custom",
      name: item.name,
      note: item.note || "",
      date,
      days,
      personId: null,
      past: days < 0,
    };
  }).filter((item) => item.annual || !item.past);
}

export function sortOccasions(rows) {
  return [...rows].sort((a, b) => a.days - b.days || (a.kind === "person" ? -1 : 1));
}

function budgetBounds(budgetId) {
  return BUDGETS[budgetId] || BUDGETS["25-100"];
}

function tokens(text) {
  return (text || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .split(/[^a-z0-9]+/)
    .filter((word) => word.length > 2);
}

function blockedByNote(product, note) {
  const text = tokens(note).join(" ");
  if (!text) return false;
  const food = tokens(`${product.name} ${product.description} ${product.interests.join(" ")}`);
  const allergic = /peanut|nut|noix|allerg/.test(text);
  if (!allergic) return false;
  return food.some((word) => ["chocolate", "tea", "cookie", "cake", "food"].includes(word));
}

export function recommend(products, query) {
  const [minPrice, maxPrice] = budgetBounds(query.budget || "25-100");
  const bought = new Set(query.boughtIds || []);
  const skipped = new Set(query.skippedIds || []);
  const skippedInterests = new Set(query.skippedInterests || []);
  const age = query.age || (query.relationship === "kid" ? "child" : "");
  const words = tokens(`${query.customName || ""} ${query.customNote || ""} ${query.keywords || ""}`);
  const city = (query.city || "").toLowerCase();

  let pool = products.filter((product) => !bought.has(product.id));
  pool = pool.filter((product) => product.price_cad >= minPrice && product.price_cad <= maxPrice);
  pool = pool.filter((product) => !blockedByNote(product, query.note));
  pool = pool.filter((product) => {
    if (!product.availability || product.availability === "national") return true;
    if (!city) return false;
    return (product.cities || []).some((item) => item.toLowerCase() === city);
  });
  pool = pool.filter((product) => !(product.adult_only && age !== "adult"));
  if (age) pool = pool.filter((product) => product.age_bands.includes(age));

  const ranked = pool.map((product) => {
    let score = 1;
    const matched = [];
    if (query.occasionId && product.occasions.includes(query.occasionId)) {
      score += 5;
      matched.push("occasion");
    }
    if (query.relationship && product.relationships.includes(query.relationship)) {
      score += 2;
      matched.push("relationship");
    }
    const interestHits = (query.interests || []).filter((interest) => product.interests.includes(interest));
    if (interestHits.length) {
      score += interestHits.length * 3;
      matched.push("interests");
    }
    if (words.length) {
      const blob = tokens(`${product.name} ${product.description} ${product.interests.join(" ")}`);
      const hits = words.filter((word) => blob.includes(word));
      if (hits.length) {
        score += Math.min(hits.length, 4) * 2;
        if (query.customName || query.customNote) matched.push("custom");
      }
    }
    if (skipped.has(product.id)) score -= 6;
    if (product.interests.some((interest) => skippedInterests.has(interest))) score -= 2;
    if (product.price_cad < 12) score -= 3;
    if ((product.name || "").length > 90) score -= 2;
    const similarity = Number((query.mlScores || {})[product.id]);
    if (Number.isFinite(similarity)) {
      score += similarity * 20;
      if (similarity >= 0.25) matched.push("profile");
    }
    return { product, score, matched };
  });

  ranked.sort((a, b) => b.score - a.score || a.product.name.length - b.product.name.length);
  return { items: ranked, totalInBudget: pool.length };
}
