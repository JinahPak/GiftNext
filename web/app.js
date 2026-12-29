import {
  BUILTIN_IDS,
  builtinOccasions,
  customOccasions,
  peopleOccasions,
  recommend,
  sortOccasions,
} from "./logic.js";

const KEY = "giftnext-state";
const INTERESTS = ["books", "cooking", "coffee", "tea", "games", "home", "skincare", "music", "tech", "fitness", "art"];
const RELATIONSHIPS = ["partner", "parent", "friend", "coworker", "kid"];
const AGES = ["child", "teen", "adult"];
const BUDGET_IDS = ["all", "under-25", "25-50", "25-100", "50-100", "100-200", "200-plus"];
const RADII = [5, 10, 25, 50, 100];
const THEMES = ["neutral", "christmas", "valentines", "easter", "mothers_day", "fathers_day", "birthday"];
const COLOUR_THEMES = ["neutral", "coral", "peach", "amber", "mint", "teal", "sky", "lavender", "plum", "sage", "sand"];

const copy = {
  en: {
    lang: "FR",
    people: "People",
    navHome: "Home",
    upNext: "Up next",
    lede: "Pick a day to find a gift. The closest one comes first.",
    cancel: "Cancel",
    today: "Today",
    tomorrow: "Tomorrow",
    inDays: (n) => `In ${n} days`,
    christmas: "Christmas",
    valentines: "Valentine’s Day",
    easter: "Easter",
    mothers_day: "Mother’s Day",
    fathers_day: "Father’s Day",
    birthday: "Birthday",
    graduation: "Graduation",
    housewarming: "Housewarming",
    remove: "Remove",
    addHoliday: "Add a holiday",
    holidayName: "Name",
    month: "Month",
    day: "Day",
    repeats: "Repeats every year on this date",
    note: "What kind of gifts fit this day?",
    save: "Save",
    ideas: "Show ideas",
    forWhom: "Who is this for?",
    relationship: "Relationship",
    age: "Age",
    interests: "Interests",
    budget: "Budget",
    radius: "Nearby radius",
    postal: "Canadian postal code",
    postalHint: "Optional. Gift ideas are searched live at Amazon.ca, Best Buy, Indigo, and IKEA.",
    beforeTax: "before tax",
    buy: "Buy at",
    empty: "Nothing in this budget. Pick another range.",
    savePerson: "Save this person",
    personName: "Name",
    saved: "Saved.",
    skipSave: "Don’t save",
    birthdayOpt: "Birthday",
    noPeople: "People you save show up here, and as chips next time.",
    delete: "Delete",
    back: "Back",
    privacy: "Privacy",
    priceNote: "Prices checked 5 Dec 2026. Confirm on the store page.",
    partner: "Partner",
    parent: "Parent",
    friend: "Friend",
    coworker: "Coworker",
    kid: "Kid",
    child: "Child",
    teen: "Teen",
    adult: "Adult",
    books: "Books",
    cooking: "Cooking",
    coffee: "Coffee",
    tea: "Tea",
    games: "Games",
    home: "Home",
    skincare: "Skincare",
    music: "Music",
    tech: "Tech",
    fitness: "Fitness",
    art: "Art",
    "under-25": "Under $25",
    "25-50": "$25–50",
    "25-100": "$25–100",
    "50-100": "$50–100",
    "100-200": "$100–200",
    "200-plus": "$200+",
    all: "All prices",
    gifts: (n) => `${n} gifts`,
    bestFirst: "Best matches for this day come first.",
    loading: "Searching Amazon.ca, Best Buy, Indigo, and IKEA…",
    whyOccasion: "Fits this day",
    whyPerson: "Fits who you picked",
    whyInterest: "Matches the interests",
    whyCustom: "Close to the note you wrote",
    whyProfile: "Fits the details you gave",
    nationwide: "Ships or sells across Canada",
    signIn: "Sign in",
    signInLede: "Ideas stay open without an account. Sign in to save a person, a gift, and Google Calendar reminders on this device.",
    email: "Email",
    continue: "Continue",
    signedIn: "Signed in",
    signOut: "Sign out",
    deleteAccount: "Delete account",
    deleteWarn: "This deletes people, dates, the postal code, and gifts you saved or bought on this device.",
    useLocation: "Use my location",
    whereTitle: "Where to look",
    whereHint: "For this holiday only. Pick one: a nearby distance, a postal code, or this device’s location. Amazon.ca and the other national stores still show up.",
    or: "or",
    reminders: "Reminders",
    remindersLede: "These stay with your sign-in on this device. Each one opens in Google Calendar so you can save it there. Nothing is emailed.",
    remindersNeedAccount: "Sign in to add, edit, or delete reminders.",
    addReminder: "Add a reminder",
    holiday: "Holiday",
    whenLabel: "When",
    lead21: "21 days before",
    lead7: "7 days before",
    edit: "Edit",
    openCalendar: "Google Calendar",
    saveCalendar: "Save and open Google Calendar",
    noReminders: "No reminders yet. Add one for an upcoming holiday.",
    calendarDetails: "GiftNext reminder. Nothing is emailed.",
    restoreHint: "Tap a name to put that holiday back.",
    bought: "Already bought",
    skip: "Skip",
    restore: "Add back",
    removedHolidays: "Removed holidays",
    theme: "Colour",
    notes: "Notes, such as an allergy",
    city: "City",
    neutral: "Ivory",
    coral: "Coral",
    peach: "Peach",
    amber: "Amber",
    mint: "Mint",
    teal: "Teal",
    sky: "Sky",
    lavender: "Lavender",
    plum: "Plum",
    sage: "Sage",
    sand: "Sand",
    },
  fr: {
    lang: "EN",
    people: "Personnes",
    navHome: "Accueil",
    upNext: "À venir",
    lede: "Choisissez un jour pour trouver un cadeau. Le plus proche est en haut.",
    cancel: "Annuler",
    today: "Aujourd’hui",
    tomorrow: "Demain",
    inDays: (n) => `Dans ${n} jours`,
    christmas: "Noël",
    valentines: "Saint-Valentin",
    easter: "Pâques",
    mothers_day: "Fête des Mères",
    fathers_day: "Fête des Pères",
    birthday: "Anniversaire",
    graduation: "Remise de diplôme",
    housewarming: "Pendaison de crémaillère",
    remove: "Retirer",
    addHoliday: "Ajouter une fête",
    holidayName: "Nom",
    month: "Mois",
    day: "Jour",
    repeats: "Chaque année, à cette date",
    note: "Quels cadeaux conviennent à cette journée?",
    save: "Enregistrer",
    ideas: "Voir les idées",
    forWhom: "Pour qui?",
    relationship: "Lien",
    age: "Âge",
    interests: "Intérêts",
    budget: "Budget",
    radius: "Rayon",
    postal: "Code postal canadien",
    postalHint: "Facultatif. Les idées viennent d’une recherche en direct chez Amazon.ca, Best Buy, Indigo et IKEA.",
    beforeTax: "avant taxes",
    buy: "Acheter chez",
    empty: "Rien dans ce budget. Choisissez une autre fourchette.",
    savePerson: "Enregistrer cette personne",
    personName: "Nom",
    saved: "Enregistré.",
    skipSave: "Ne pas enregistrer",
    birthdayOpt: "Anniversaire",
    noPeople: "Les personnes enregistrées apparaissent ici, et comme pastilles la prochaine fois.",
    delete: "Supprimer",
    back: "Retour",
    privacy: "Confidentialité",
    priceNote: "Prix vérifiés le 5 déc. 2026. Confirmez sur la page du magasin.",
    partner: "Partenaire",
    parent: "Parent",
    friend: "Ami",
    coworker: "Collègue",
    kid: "Enfant",
    child: "Enfant",
    teen: "Ado",
    adult: "Adulte",
    books: "Livres",
    cooking: "Cuisine",
    coffee: "Café",
    tea: "Thé",
    games: "Jeux",
    home: "Maison",
    skincare: "Soins",
    music: "Musique",
    tech: "Techno",
    fitness: "Sport",
    art: "Art",
    "under-25": "Moins de 25 $",
    "25-50": "25–50 $",
    "25-100": "25–100 $",
    "50-100": "50–100 $",
    "100-200": "100–200 $",
    "200-plus": "200 $ et plus",
    all: "Tous les prix",
    gifts: (n) => `${n} cadeaux`,
    bestFirst: "Les meilleurs choix pour cette journée sont en premier.",
    loading: "Recherche sur Amazon.ca, Best Buy, Indigo et IKEA…",
    whyOccasion: "Convient à cette journée",
    whyPerson: "Convient à la personne choisie",
    whyInterest: "Correspond aux intérêts",
    whyCustom: "Proche de votre note",
    whyProfile: "Correspond aux détails donnés",
    nationwide: "Vendu partout au Canada",
    signIn: "Connexion",
    signInLede: "Les idées restent ouvertes sans compte. Connectez-vous pour enregistrer une personne, un cadeau et des rappels Google Agenda sur cet appareil.",
    email: "Courriel",
    continue: "Continuer",
    signedIn: "Connecté",
    signOut: "Fermer la session",
    deleteAccount: "Supprimer le compte",
    deleteWarn: "Cela supprime les personnes, les dates, le code postal et les cadeaux enregistrés ou achetés sur cet appareil.",
    useLocation: "Utiliser ma position",
    whereTitle: "Où chercher",
    whereHint: "Pour ce jour seulement. Choisissez-en un : une distance, un code postal, ou la position de cet appareil. Amazon.ca et les autres chaînes nationales restent visibles.",
    or: "ou",
    reminders: "Rappels",
    remindersLede: "Ils restent avec votre connexion sur cet appareil. Chacun s’ouvre dans Google Agenda pour que vous l’y enregistriez. Aucun courriel n’est envoyé.",
    remindersNeedAccount: "Connectez-vous pour ajouter, modifier ou supprimer des rappels.",
    addReminder: "Ajouter un rappel",
    holiday: "Fête",
    whenLabel: "Quand",
    lead21: "21 jours avant",
    lead7: "7 jours avant",
    edit: "Modifier",
    openCalendar: "Google Agenda",
    saveCalendar: "Enregistrer et ouvrir Google Agenda",
    noReminders: "Aucun rappel. Ajoutez-en un pour une fête à venir.",
    calendarDetails: "Rappel GiftNext. Aucun courriel n’est envoyé.",
    restoreHint: "Touchez un nom pour remettre cette fête.",
    bought: "Déjà acheté",
    skip: "Passer",
    restore: "Remettre",
    removedHolidays: "Fêtes retirées",
    theme: "Couleur",
    notes: "Notes, comme une allergie",
    city: "Ville",
    neutral: "Ivoire",
    coral: "Corail",
    peach: "Pêche",
    amber: "Ambre",
    mint: "Menthe",
    teal: "Sarcelle",
    sky: "Ciel",
    lavender: "Lavande",
    plum: "Prune",
    sage: "Sauge",
    sand: "Sable",
  },
};

const state = load();
let products = [];
let screen = { name: "home" };
let searchGen = 0;
const draft = {
  personId: "",
  relationship: "",
  age: "",
  interests: [],
  budget: "all",
  skippedIds: [],
  skippedInterests: [],
  adding: false,
  editingReminder: "",
};

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || "{}");
    return {
      lang: saved.lang === "fr" ? "fr" : "en",
      radius: RADII.includes(saved.radius) ? saved.radius : 25,
      postal: saved.postal || "",
      city: saved.city || "",
      removed: saved.removed || [],
      places: saved.places && typeof saved.places === "object" ? saved.places : {},
      customs: saved.customs || [],
      people: saved.people || [],
      bought: saved.bought || {},
      account: saved.account || "",
      reminders: Array.isArray(saved.reminders) ? saved.reminders : [],
    };
  } catch {
    return blankState();
  }
}

function blankState() {
  return {
    lang: "en", radius: 25, postal: "", city: "", places: {}, removed: [], customs: [], people: [],
    bought: {}, account: "", reminders: [],
  };
}

function persist() {
  localStorage.setItem(KEY, JSON.stringify(state));
}

function t(key) {
  return copy[state.lang][key];
}

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (key === "class") node.className = value;
    else if (key.startsWith("on") && typeof value === "function") node.addEventListener(key.slice(2).toLowerCase(), value);
    else if (value != null && value !== false) node.setAttribute(key, value);
  }
  for (const child of [].concat(children)) {
    if (child == null || child === false) continue;
    node.append(child instanceof Node ? child : document.createTextNode(String(child)));
  }
  return node;
}

function uid() {
  return Math.random().toString(36).slice(2, 10);
}

function money(amount) {
  return new Intl.NumberFormat(state.lang === "fr" ? "fr-CA" : "en-CA", {
    style: "currency",
    currency: "CAD",
  }).format(amount);
}

function when(days) {
  if (days === 0) return t("today");
  if (days === 1) return t("tomorrow");
  return t("inDays")(days);
}

function formatDate(date) {
  return date.toLocaleDateString(state.lang === "fr" ? "fr-CA" : "en-CA", {
    month: "long",
    day: "numeric",
  });
}

function occasionRows() {
  const today = new Date();
  const builtins = builtinOccasions(today, state.removed);
  const personal = peopleOccasions(state.people, today);
  const customs = customOccasions(state.customs, today).filter((item) => item.days >= 0);
  return sortOccasions([...builtins, ...personal, ...customs]);
}

function rowTitle(row) {
  if (row.kind === "custom") return row.name;
  if (row.kind === "person") {
    const person = state.people.find((item) => item.id === row.personId);
    const label = t(row.occasionId);
    return person ? `${person.name} · ${label}` : label;
  }
  return t(row.id);
}

function setTheme(theme) {
  document.body.dataset.theme = theme || "neutral";
}

function chip(label, pressed, onClick) {
  return el("button", { class: "chip", type: "button", "aria-pressed": pressed ? "true" : "false", onclick: onClick }, [label]);
}

function renderHome() {
  const rows = occasionRows();
  setTheme(draft.previewTheme || rows[0]?.theme || "neutral");
  const list = el("div", { class: "agenda" });
  for (const row of rows) {
    list.append(el("div", { class: "holiday" }, [
      el("button", {
        class: "holiday-open",
        type: "button",
        onclick: () => openOccasion(row),
      }, [
        el("strong", {}, [rowTitle(row)]),
        el("em", {}, [`${formatDate(row.date)} · ${when(row.days)}`]),
      ]),
      el("button", { class: "quiet", type: "button", onclick: () => removeRow(row) }, [t("remove")]),
    ]));
  }

  const form = draft.adding ? el("form", {
    class: "panel",
    onsubmit: (event) => {
      event.preventDefault();
      const data = new FormData(event.target);
      const month = Number(data.get("month"));
      const day = Number(data.get("day"));
      const name = String(data.get("name") || "").trim();
      if (!name || month < 1 || month > 12 || day < 1 || day > 31) return;
      const id = uid();
      state.customs.push({
        id,
        name,
        month,
        day,
        year: new Date().getFullYear(),
        annual: data.get("annual") === "on",
        note: String(data.get("note") || "").trim(),
        theme: String(data.get("theme") || "neutral"),
      });
      draft.previewTheme = "";
      draft.adding = false;
      persist();
      const row = customOccasions(state.customs, new Date()).find((item) => item.customId === id);
      if (row) openOccasion(row);
      else render();
    },
  }, [
    el("h2", {}, [t("addHoliday")]),
    field(t("holidayName"), el("input", { name: "name", required: "true", maxlength: "60" })),
    el("div", { class: "grid2" }, [
      field(t("month"), el("input", { name: "month", type: "number", min: "1", max: "12", required: "true" })),
      field(t("day"), el("input", { name: "day", type: "number", min: "1", max: "31", required: "true" })),
    ]),
    field(t("note"), el("input", { name: "note", maxlength: "140" })),
    field(t("theme"), el("select", {
      name: "theme",
      onchange: (event) => {
        draft.previewTheme = event.target.value;
        setTheme(event.target.value);
      },
    }, COLOUR_THEMES.map((theme) => el("option", {
      value: theme,
      selected: (draft.previewTheme || "neutral") === theme ? "selected" : null,
    }, [t(theme)])))),
    el("label", {}, [
      el("input", { type: "checkbox", name: "annual", checked: "checked" }),
      " ",
      t("repeats"),
    ]),
    el("button", { class: "solid", type: "submit" }, [t("save")]),
  ]) : null;

  const removed = state.removed.length
    ? el("div", { class: "panel" }, [
      el("h2", {}, [t("removedHolidays")]),
      el("p", { class: "meta" }, [t("restoreHint")]),
      el("div", { class: "chips" }, state.removed.map((id) => chip(t(id), false, () => {
        state.removed = state.removed.filter((item) => item !== id);
        persist();
        render();
      }))),
    ])
    : null;

  mount([
    el("h1", {}, [t("upNext")]),
    el("p", { class: "lede" }, [t("lede")]),
    list,
    el("div", { class: "home-tools" }, [
      el("button", {
        class: draft.adding ? "ghost" : "solid",
        type: "button",
        onclick: () => {
          draft.adding = !draft.adding;
          if (!draft.adding) draft.previewTheme = "";
          render();
        },
      }, [draft.adding ? t("cancel") : t("addHoliday")]),
    ]),
    form,
    removed,
  ]);
}

function removeRow(row) {
  if (row.kind === "builtin") state.removed.push(row.id);
  if (row.kind === "custom") state.customs = state.customs.filter((item) => item.id !== row.customId);
  if (row.kind === "person" && row.occasionId === "birthday") {
    const person = state.people.find((item) => item.id === row.personId);
    if (person) {
      person.birthdayMonth = null;
      person.birthdayDay = null;
    }
  }
  if (row.kind === "person" && (row.occasionId === "graduation" || row.occasionId === "housewarming")) {
    const person = state.people.find((item) => item.id === row.personId);
    if (person) person[row.occasionId] = "";
  }
  persist();
  render();
}

function placeFor(row) {
  const saved = state.places?.[row.id] || {};
  const radius = Number(saved.radius);
  return {
    radius: RADII.includes(radius) ? radius : 25,
    postal: saved.postal || "",
    city: saved.city || "",
    mode: saved.mode || "",
  };
}

function savePlace(row, patch) {
  state.places[row.id] = { ...placeFor(row), ...patch };
  persist();
}

function whereToLook(row) {
  const place = placeFor(row);
  const choice = (mode, node) => el("div", { class: place.mode === mode ? "choice on" : "choice" }, [node]);
  return el("div", { class: "panel" }, [
    el("h2", {}, [t("whereTitle")]),
    el("p", { class: "meta" }, [t("whereHint")]),
    el("div", { class: "choices" }, [
      choice("radius", field(t("radius"), el("select", {
        onchange: (event) => {
          savePlace(row, { mode: "radius", radius: Number(event.target.value) });
          render();
        },
      }, RADII.map((km) => el("option", { value: String(km), selected: place.radius === km ? "selected" : null }, [`${km} km`]))))),
      el("p", { class: "or" }, [t("or")]),
      choice("postal", field(t("postal"), el("input", {
        value: place.postal,
        placeholder: "V6B 1A1",
        maxlength: "7",
        onchange: (event) => lookupPostal(row, event.target.value),
      }))),
      el("p", { class: "or" }, [t("or")]),
      choice("device", el("button", { class: "ghost", type: "button", onclick: () => useLocation(row) }, [t("useLocation")])),
    ]),
    place.city && place.mode !== "radius" ? el("p", { class: "meta" }, [`${t("city")}: ${place.city}`]) : null,
  ]);
}

function field(label, control) {
  return el("div", { class: "field" }, [el("label", {}, [label]), control]);
}

function openOccasion(row) {
  draft.personId = row.personId || "";
  draft.relationship = "";
  draft.age = "";
  draft.interests = [];
  draft.budget = "all";
  draft.skippedIds = [];
  draft.skippedInterests = [];
  const occasionId = row.kind === "builtin" ? row.id : row.occasionId;
  if (!draft.personId && occasionId === "mothers_day") draft.relationship = "parent";
  if (!draft.personId && occasionId === "fathers_day") draft.relationship = "parent";
  if (!draft.personId && occasionId === "valentines") draft.relationship = "partner";
  if (row.personId) {
    const person = state.people.find((item) => item.id === row.personId);
    if (person) {
      draft.relationship = person.relationship || "";
      draft.age = person.age || "";
      draft.interests = [...(person.interests || [])];
    }
  }
  navigate({ name: "occasion", row });
}

function renderOccasion() {
  const row = screen.row;
  setTheme(row.theme || "neutral");
  const people = el("div", { class: "chips" });
  const occasionId = row.kind === "builtin" ? row.id : row.occasionId;
  const ordered = [...state.people].sort((a, b) => {
    if (occasionId !== "easter") return 0;
    return ageRank(a) - ageRank(b);
  });
  for (const person of ordered) {
    people.append(chip(person.name, draft.personId === person.id, () => {
      draft.personId = draft.personId === person.id ? "" : person.id;
      if (draft.personId) {
        draft.relationship = person.relationship || "";
        draft.age = person.age || "";
        draft.interests = [...(person.interests || [])];
      }
      render();
    }));
  }
  mount([
    backButton(),
    el("h1", {}, [rowTitle(row)]),
    el("p", { class: "lede" }, [when(row.days)]),
    el("h2", {}, [t("forWhom")]),
    people,
    group(t("relationship"), RELATIONSHIPS, draft.relationship, (id) => {
      draft.relationship = draft.relationship === id ? "" : id;
      render();
    }),
    group(t("age"), AGES, draft.age, (id) => {
      draft.age = draft.age === id ? "" : id;
      render();
    }),
    group(t("interests"), INTERESTS, draft.interests, (id) => {
      draft.interests = draft.interests.includes(id)
        ? draft.interests.filter((item) => item !== id)
        : draft.interests.concat(id);
      render();
    }, true),
    group(t("budget"), BUDGET_IDS, draft.budget, (id) => {
      draft.budget = id;
      render();
    }),
    whereToLook(row),
    el("div", { class: "action" }, [
      el("button", { class: "go", type: "button", onclick: showIdeas }, [t("ideas")]),
    ]),
  ]);
}

function group(title, ids, selected, onPick, multi) {
  const wrap = el("div", {}, [el("h2", {}, [title]), el("div", { class: "chips" })]);
  const chips = wrap.querySelector(".chips");
  for (const id of ids) {
    const pressed = multi ? selected.includes(id) : selected === id;
    chips.append(chip(t(id), pressed, () => onPick(id)));
  }
  return wrap;
}

const OCCASION_QUERY = {
  christmas: "christmas gift",
  valentines: "valentine gift",
  easter: "easter gift",
  mothers_day: "gift for mom",
  fathers_day: "gift for dad",
  birthday: "birthday gift",
  graduation: "graduation gift",
  housewarming: "housewarming gift",
};

function searchWords(row) {
  const occasionId = row.kind === "builtin" ? row.id : row.occasionId;
  const parts = [];
  if (row.kind === "custom") parts.push(row.name, row.note);
  else if (OCCASION_QUERY[occasionId]) parts.push(OCCASION_QUERY[occasionId]);
  if (draft.relationship === "kid" || draft.age === "child") parts.push("kids");
  if (draft.age === "teen") parts.push("teen");
  parts.push(...draft.interests);
  return parts.filter(Boolean).join(" ");
}

function preferenceNote(note) {
  if (!note || /peanut|nut|noix|allerg/i.test(note)) return "";
  return note;
}

function profileQuery(row, person) {
  const parts = [searchWords(row)];
  if (draft.relationship) parts.push(`gift for a ${draft.relationship === "kid" ? "child" : draft.relationship}`);
  if (draft.age) parts.push(`${draft.age} age`);
  const note = preferenceNote(person?.notes || "");
  if (note) parts.push(note);
  return parts.filter(Boolean).join(". ").slice(0, 500);
}

function imageSrc(url) {
  if (!url) return "";
  return `/api/image?u=${encodeURIComponent(url)}`;
}

async function showIdeas(options = {}) {
  const replaceHistory = options.replace === true || screen.name === "ideas";
  const gen = ++searchGen;
  const row = screen.row;
  const person = state.people.find((item) => item.id === draft.personId);
  const boughtIds = person ? state.bought[person.id] || [] : state.bought.guest || [];
  const occasionId = row.kind === "builtin" ? row.id : row.occasionId;
  screen = { name: "loading", row };
  render();
  let list = [];
  try {
    const response = await fetch(`/api/search?q=${encodeURIComponent(searchWords(row))}`);
    if (response.ok) {
      const data = await response.json();
      list = (data.products || []).map((product) => ({
        ...product,
        occasions: product.occasions && product.occasions.length ? product.occasions : [occasionId].filter(Boolean),
        relationships: product.relationships || [],
        age_bands: product.age_bands || ["child", "teen", "adult"],
        interests: product.interests || [],
        availability: product.availability || "national",
      }));
    }
  } catch {
    list = [];
  }
  if (!list.length) list = products;
  let mlScores = {};
  try {
    const rankResponse = await fetch("/api/rank", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query: profileQuery(row, person),
        products: list.slice(0, 400).map((product) => ({
          id: product.id,
          text: `${product.name}. ${product.description || ""}`.slice(0, 400),
        })),
      }),
    });
    if (rankResponse.ok) {
      const ranked = await rankResponse.json();
      mlScores = ranked.scores || {};
    }
  } catch {
    mlScores = {};
  }
  const result = recommend(list, {
    occasionId: row.kind === "custom" ? "" : occasionId,
    customName: row.kind === "custom" ? row.name : "",
    customNote: row.kind === "custom" ? row.note : "",
    keywords: searchWords(row),
    relationship: draft.relationship,
    age: draft.age,
    interests: draft.interests,
    budget: draft.budget,
    boughtIds,
    skippedIds: draft.skippedIds,
    skippedInterests: draft.skippedInterests,
    note: person?.notes || "",
    city: (() => {
      const place = placeFor(row);
      return place.mode === "postal" || place.mode === "device" ? place.city : "";
    })(),
    mlScores,
  });
  if (gen !== searchGen) return;
  screen = { name: "ideas", row, result, saved: false };
  writeHistory(screen, replaceHistory);
  render();
}

function renderIdeas() {
  const { row, result } = screen;
  setTheme(row.theme || "neutral");
  const cards = el("div", { class: "cards" });
  if (!result.items.length) {
    cards.append(el("p", { class: "warn" }, [t("empty")]));
  }
  for (const item of result.items) {
    const product = item.product;
    const why = [];
    if (item.matched.includes("occasion")) why.push(t("whyOccasion"));
    if (item.matched.includes("relationship") || item.matched.includes("interests")) why.push(t("whyPerson"));
    if (item.matched.includes("custom")) why.push(t("whyCustom"));
    if (item.matched.includes("profile")) why.push(t("whyProfile"));
    cards.append(el("article", { class: "card" }, [
      product.image_url ? el("img", { class: "photo", src: imageSrc(product.image_url), alt: product.name, referrerpolicy: "no-referrer" }) : null,
      el("div", { class: "price" }, [money(product.price_cad)]),
      el("strong", {}, [product.name]),
      el("div", { class: "meta" }, [`${product.retailer} · ${t("beforeTax")}`]),
      el("p", {}, [why.join(" · ") || t("nationwide")]),
      el("a", {
        class: "solid",
        href: product.product_url,
        target: "_blank",
        rel: "noreferrer",
      }, [`${t("buy")} ${product.retailer}`]),
      el("div", { class: "tools" }, [
        el("button", { class: "ghost", type: "button", onclick: () => markBought(product) }, [t("bought")]),
        el("button", { class: "ghost", type: "button", onclick: () => skipProduct(product) }, [t("skip")]),
      ]),
    ]));
  }

  const saveBox = screen.saved
    ? el("p", { class: "warn" }, [t("saved")])
    : el("form", {
      class: "panel",
      onsubmit: (event) => {
        event.preventDefault();
        const data = new FormData(event.target);
        const name = String(data.get("name") || "").trim();
        if (!name) return;
        const save = () => {
          const month = Number(data.get("month"));
          const day = Number(data.get("day"));
          state.people.push({
            id: uid(),
            name,
            relationship: draft.relationship,
            age: draft.age,
            interests: [...draft.interests],
            notes: String(data.get("notes") || "").trim(),
            birthdayMonth: month || null,
            birthdayDay: day || null,
            graduation: "",
            housewarming: "",
          });
          persist();
          screen.saved = true;
          render();
        };
        if (!state.account) {
          askSignIn(save);
          return;
        }
        save();
      },
    }, [
      el("h2", {}, [t("savePerson")]),
      field(t("personName"), el("input", { name: "name", required: "true", maxlength: "40" })),
      field(t("notes"), el("input", { name: "notes", maxlength: "140" })),
      el("div", { class: "grid2" }, [
        field(t("month"), el("input", { name: "month", type: "number", min: "1", max: "12" })),
        field(t("day"), el("input", { name: "day", type: "number", min: "1", max: "31" })),
      ]),
      el("button", { class: "solid", type: "submit" }, [t("save")]),
    ]);

  mount([
    backButton(),
    el("h1", {}, [rowTitle(row)]),
    el("p", { class: "lede" }, [t("gifts")(result.items.length) + ". " + t("bestFirst")]),
    group(t("budget"), BUDGET_IDS, draft.budget, (id) => {
      draft.budget = id;
      showIdeas({ replace: true });
    }),
    cards,
    draft.personId ? null : saveBox,
  ]);
}

function renderPeople() {
  setTheme("neutral");
  const list = el("div", { class: "list" });
  if (!state.people.length) list.append(el("p", { class: "lede" }, [t("noPeople")]));
  for (const person of state.people) {
    list.append(el("div", { class: "panel" }, [
      el("strong", {}, [person.name]),
      el("p", { class: "meta" }, [[person.relationship, person.age].filter(Boolean).map((id) => t(id)).join(" · ")]),
      el("div", { class: "grid2" }, [
        field(t("graduation"), el("input", {
          type: "date",
          value: person.graduation || "",
          onchange: (event) => {
            person.graduation = event.target.value;
            persist();
          },
        })),
        field(t("housewarming"), el("input", {
          type: "date",
          value: person.housewarming || "",
          onchange: (event) => {
            person.housewarming = event.target.value;
            persist();
          },
        })),
      ]),
      el("button", {
        class: "textbtn",
        type: "button",
        onclick: () => {
          state.people = state.people.filter((item) => item.id !== person.id);
          persist();
          render();
        },
      }, [t("delete")]),
    ]));
  }
  mount([
    backButton(),
    el("h1", {}, [t("people")]),
    list,
  ]);
}

function mount(nodes) {
  const app = document.querySelector("#app");
  app.replaceChildren(...nodes.filter(Boolean));
  document.querySelector("#people-btn").textContent = screen.name === "people" ? t("navHome") : t("people");
  document.querySelector("#lang-btn").textContent = t("lang");
  const signInBtn = document.querySelector("#signin-btn");
  signInBtn.textContent = state.account || t("signIn");
  signInBtn.title = state.account ? `${t("signedIn")}: ${state.account}` : t("signIn");
  const remindersBtn = document.querySelector("#reminders-btn");
  remindersBtn.hidden = !state.account;
  remindersBtn.textContent = t("reminders");
  document.documentElement.lang = state.lang === "fr" ? "fr-CA" : "en";
  document.querySelector("#privacy-link").textContent = t("privacy");
  document.querySelector("#price-note").textContent = t("priceNote");
}

function ageRank(person) {
  if (person.age === "child" || person.relationship === "kid") return 0;
  if (person.age === "teen") return 1;
  return 2;
}

function rowKey(row) {
  if (!row) return null;
  return {
    kind: row.kind,
    id: row.id,
    occasionId: row.occasionId || "",
    personId: row.personId || "",
    customId: row.customId || "",
  };
}

function snapshot(current) {
  return { name: current?.name || "home", rowKey: rowKey(current?.row) };
}

function writeHistory(current, replace) {
  const snap = snapshot(current);
  if (replace) history.replaceState(snap, "");
  else history.pushState(snap, "");
}

function navigate(next) {
  screen = next;
  writeHistory(screen, false);
  render();
}

function goBack() {
  history.back();
}

function backButton() {
  return el("button", { class: "back", type: "button", onclick: goBack }, [`← ${t("back")}`]);
}

function findRow(key) {
  if (!key) return null;
  return occasionRows().find((row) =>
    row.kind === key.kind &&
    row.id === key.id &&
    (row.personId || "") === (key.personId || "") &&
    (row.customId || "") === (key.customId || "")
  ) || null;
}

function restoreHistory(snap) {
  const name = snap?.name || "home";
  if (name === "occasion" || name === "ideas") {
    const row = findRow(snap.rowKey);
    if (!row) {
      screen = { name: "home" };
      render();
      return;
    }
    if (name === "ideas") {
      screen = { name: "occasion", row };
      showIdeas({ replace: true });
      return;
    }
    screen = { name: "occasion", row };
    render();
    return;
  }
  if (name === "signin") {
    screen = { name: "signin", next: null, previous: { name: "home" } };
    render();
    return;
  }
  if (name === "reminders") {
    screen = { name: "reminders" };
    render();
    return;
  }
  screen = { name: name === "people" ? "people" : "home" };
  render();
}

function askSignIn(next) {
  screen = { name: "signin", next, previous: screen };
  writeHistory(screen, false);
  render();
}

function renderSignIn() {
  setTheme("neutral");
  mount([
    backButton(),
    el("h1", {}, [t("signIn")]),
    el("p", { class: "lede" }, [t("signInLede")]),
    el("form", {
      class: "panel",
      onsubmit: (event) => {
        event.preventDefault();
        const email = String(new FormData(event.target).get("email") || "").trim().toLowerCase();
        if (!email.includes("@")) return;
        state.account = email;
        persist();
        const next = screen.next;
        screen = screen.previous || { name: "home" };
        writeHistory(screen, true);
        if (next) next();
        else render();
      },
    }, [
      field(t("email"), el("input", { name: "email", type: "email", required: "true" })),
      el("button", { class: "solid", type: "submit" }, [t("continue")]),
    ]),
  ]);
}

function markBought(product) {
  const apply = () => {
    const key = draft.personId || "guest";
    state.bought[key] = [...new Set([...(state.bought[key] || []), product.id])];
    persist();
    showIdeas();
  };
  if (!state.account) {
    askSignIn(apply);
    return;
  }
  apply();
}

function skipProduct(product) {
  draft.skippedIds = [...new Set(draft.skippedIds.concat(product.id))];
  draft.skippedInterests = [...new Set(draft.skippedInterests.concat(product.interests || []))];
  showIdeas();
}

function deleteAccount() {
  if (!window.confirm(t("deleteWarn"))) return;
  const lang = state.lang;
  Object.assign(state, blankState());
  state.lang = lang;
  persist();
  screen = { name: "home" };
  writeHistory(screen, true);
  render();
}

async function lookupPostal(row, raw) {
  const postal = String(raw || "").toUpperCase().trim();
  savePlace(row, { mode: "postal", postal, city: "" });
  render();
  const compact = postal.replace(/\s+/g, "");
  if (compact.length < 6) return;
  try {
    const response = await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&countrycodes=ca&postalcode=${encodeURIComponent(compact)}&limit=1`);
    const data = await response.json();
    const current = placeFor(row);
    if (current.mode !== "postal" || current.postal !== postal) return;
    const address = data[0]?.address || {};
    const city = address.city || address.town || address.village || "";
    if (city) savePlace(row, { mode: "postal", postal, city });
    render();
  } catch {
    render();
  }
}

async function useLocation(row) {
  if (!navigator.geolocation) return;
  navigator.geolocation.getCurrentPosition(async (position) => {
    const { latitude, longitude } = position.coords;
    try {
      const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`);
      const data = await response.json();
      const address = data.address || {};
      savePlace(row, {
        mode: "device",
        city: address.city || address.town || address.village || "",
        postal: address.postcode || placeFor(row).postal,
      });
      render();
    } catch {
      render();
    }
  });
}

function dateParts(date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

function parseDay(value) {
  const [year, month, day] = String(value || "").split("-").map(Number);
  if (!year || !month || !day) return new Date();
  return new Date(year, month - 1, day);
}

function shiftDate(date, days) {
  const next = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  next.setDate(next.getDate() + days);
  return next;
}

function calendarStamp(date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}${month}${day}`;
}

function calendarUrl(title, when) {
  const start = calendarStamp(when);
  const end = calendarStamp(shiftDate(when, 1));
  const text = encodeURIComponent(`GiftNext · ${title}`);
  const details = encodeURIComponent(t("calendarDetails"));
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${text}&dates=${start}/${end}&details=${details}`;
}

function openCalendar(reminder) {
  const row = occasionRows().find((item) => item.id === reminder.occasionId);
  const title = row ? rowTitle(row) : reminder.title;
  const when = row ? shiftDate(row.date, -reminder.lead) : shiftDate(parseDay(reminder.on), -reminder.lead);
  window.open(calendarUrl(title, when), "_blank", "noopener");
}

function leadSelect(selected) {
  return el("select", { name: "lead" }, [21, 7].map((lead) => el("option", {
    value: String(lead),
    selected: Number(selected) === lead ? "selected" : null,
  }, [t(lead === 21 ? "lead21" : "lead7")])));
}

function renderReminders() {
  setTheme("neutral");
  if (!state.account) {
    mount([
      backButton(),
      el("h1", {}, [t("reminders")]),
      el("p", { class: "lede" }, [t("remindersNeedAccount")]),
      el("button", { class: "solid", type: "button", onclick: () => askSignIn(() => render()) }, [t("signIn")]),
    ]);
    return;
  }
  const rows = occasionRows();
  const list = el("div", { class: "list" });
  if (!state.reminders.length) list.append(el("p", { class: "meta" }, [t("noReminders")]));
  for (const reminder of state.reminders) {
    const row = rows.find((item) => item.id === reminder.occasionId);
    const title = row ? rowTitle(row) : reminder.title;
    const whenDate = row ? shiftDate(row.date, -reminder.lead) : shiftDate(parseDay(reminder.on), -reminder.lead);
    if (draft.editingReminder === reminder.id) {
      list.append(el("form", {
        class: "panel",
        onsubmit: (event) => {
          event.preventDefault();
          reminder.lead = Number(new FormData(event.target).get("lead"));
          if (row) reminder.title = rowTitle(row);
          draft.editingReminder = "";
          persist();
          render();
        },
      }, [
        el("strong", {}, [title]),
        field(t("whenLabel"), leadSelect(reminder.lead)),
        el("div", { class: "row-actions" }, [
          el("button", { class: "solid", type: "submit" }, [t("save")]),
          el("button", {
            class: "ghost",
            type: "button",
            onclick: () => {
              draft.editingReminder = "";
              render();
            },
          }, [t("cancel")]),
        ]),
      ]));
      continue;
    }
    list.append(el("div", { class: "reminder" }, [
      el("span", {}, [
        el("strong", {}, [title]),
        el("em", {}, [`${t(reminder.lead === 7 ? "lead7" : "lead21")} · ${formatDate(whenDate)}`]),
      ]),
      el("span", { class: "row-actions" }, [
        el("button", {
          class: "ghost",
          type: "button",
          onclick: () => {
            draft.editingReminder = reminder.id;
            render();
          },
        }, [t("edit")]),
        el("button", {
          class: "ghost",
          type: "button",
          onclick: () => {
            state.reminders = state.reminders.filter((item) => item.id !== reminder.id);
            persist();
            render();
          },
        }, [t("delete")]),
        el("button", { class: "solid", type: "button", onclick: () => openCalendar(reminder) }, [t("openCalendar")]),
      ]),
    ]));
  }
  const form = el("form", {
    class: "panel",
    onsubmit: (event) => {
      event.preventDefault();
      const data = new FormData(event.target);
      const occasionId = String(data.get("occasion") || "");
      const lead = Number(data.get("lead"));
      const row = rows.find((item) => item.id === occasionId);
      if (!row || (lead !== 21 && lead !== 7)) return;
      let reminder = state.reminders.find((item) => item.occasionId === occasionId && item.lead === lead);
      if (!reminder) {
        reminder = { id: uid(), occasionId, lead, title: rowTitle(row), on: dateParts(row.date) };
        state.reminders.push(reminder);
        persist();
      }
      openCalendar(reminder);
      render();
    },
  }, [
    el("h2", {}, [t("addReminder")]),
    field(t("holiday"), el("select", { name: "occasion" }, rows.map((row) => el("option", { value: row.id }, [rowTitle(row)])))),
    field(t("whenLabel"), leadSelect(21)),
    el("button", { class: "solid", type: "submit" }, [t("saveCalendar")]),
  ]);
  mount([
    backButton(),
    el("h1", {}, [t("reminders")]),
    el("p", { class: "lede" }, [`${state.account}. ${t("remindersLede")}`]),
    list,
    rows.length ? form : null,
    el("div", { class: "home-tools" }, [
      el("button", {
        class: "ghost",
        type: "button",
        onclick: () => {
          state.account = "";
          draft.editingReminder = "";
          persist();
          screen = { name: "home" };
          writeHistory(screen, true);
          render();
        },
      }, [t("signOut")]),
      el("button", { class: "textbtn", type: "button", onclick: deleteAccount }, [t("deleteAccount")]),
    ]),
  ]);
}

function renderLoading() {
  setTheme(screen.row?.theme || "neutral");
  mount([
    el("div", { class: "loading", role: "status", "aria-live": "polite" }, [
      el("div", { class: "spinner", "aria-hidden": "true" }),
      el("h1", {}, [rowTitle(screen.row)]),
      el("p", { class: "lede" }, [t("loading")]),
    ]),
  ]);
}

function render() {
  if (screen.name === "loading") renderLoading();
  else if (screen.name === "signin") renderSignIn();
  else if (screen.name === "occasion") renderOccasion();
  else if (screen.name === "ideas") renderIdeas();
  else if (screen.name === "people") renderPeople();
  else if (screen.name === "reminders") renderReminders();
  else renderHome();
}

async function start() {
  const response = await fetch("catalog/products.json");
  const data = await response.json();
  products = data.products;
  document.querySelector("#lang-btn").addEventListener("click", () => {
    state.lang = state.lang === "fr" ? "en" : "fr";
    persist();
    render();
  });
  document.querySelector("#people-btn").addEventListener("click", () => {
    if (screen.name === "people") goBack();
    else navigate({ name: "people" });
  });
  document.querySelector("#signin-btn").addEventListener("click", () => {
    if (state.account) {
      if (screen.name === "reminders") goBack();
      else navigate({ name: "reminders" });
      return;
    }
    if (screen.name === "signin") return;
    askSignIn(() => render());
  });
  document.querySelector("#reminders-btn").addEventListener("click", () => {
    if (!state.account) return;
    if (screen.name === "reminders") goBack();
    else navigate({ name: "reminders" });
  });
  history.replaceState({ name: "home" }, "");
  window.addEventListener("popstate", (event) => {
    searchGen += 1;
    restoreHistory(event.state || { name: "home" });
  });
  render();
}

start();
