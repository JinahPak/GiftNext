import assert from "node:assert/strict";
import {
  builtinOccasions,
  daysUntil,
  easterSunday,
  nthWeekday,
  recommend,
  sortOccasions,
} from "./logic.js";

const dec5 = new Date(2026, 11, 5);
const christmas = builtinOccasions(dec5, []).find((item) => item.id === "christmas");
assert.equal(daysUntil(christmas.date, dec5), 20);

const easter = easterSunday(2027);
assert.equal(easter.getFullYear(), 2027);
assert.equal(easter.getMonth(), 2);
assert.equal(easter.getDate(), 28);

const mothers = nthWeekday(2027, 4, 0, 2);
assert.equal(mothers.getMonth(), 4);
assert.equal(mothers.getDate(), 9);

const fathers = nthWeekday(2027, 5, 0, 3);
assert.equal(fathers.getMonth(), 5);
assert.equal(fathers.getDate(), 20);

const ordered = sortOccasions(builtinOccasions(dec5, []));
assert.equal(ordered[0].id, "christmas");
assert.ok(ordered[0].days < ordered[1].days);

const products = [
  {
    id: "toy",
    name: "Puzzle",
    description: "wooden puzzle for a child",
    price_cad: 19.99,
    occasions: ["easter", "birthday"],
    relationships: ["kid"],
    age_bands: ["child"],
    interests: ["games"],
  },
  {
    id: "book",
    name: "Atomic Habits",
    description: "hardcover about habits",
    price_cad: 27,
    occasions: ["graduation", "birthday"],
    relationships: ["friend"],
    age_bands: ["adult"],
    interests: ["books"],
  },
  {
    id: "watch",
    name: "Fitbit",
    description: "fitness tracker",
    price_cad: 129.99,
    occasions: ["fathers_day"],
    relationships: ["parent"],
    age_bands: ["adult"],
    interests: ["fitness"],
  },
];

const graduation = recommend(products, {
  occasionId: "graduation",
  interests: ["books"],
  budget: "25-100",
});
assert.equal(graduation.items[0].product.id, "book");
assert.equal(graduation.items.some((item) => item.product.id === "watch"), false);

const easterIdeas = recommend(products, { occasionId: "easter", budget: "under-25" });
assert.equal(easterIdeas.items[0].product.id, "toy");

const kids = recommend(products, { relationship: "kid", budget: "under-25" });
assert.equal(kids.items.length, 1);
assert.equal(kids.items[0].product.id, "toy");

const hidden = recommend(products, {
  occasionId: "graduation",
  interests: ["books"],
  budget: "25-100",
  boughtIds: ["book"],
});
assert.equal(hidden.items.some((item) => item.product.id === "book"), false);

const localOnly = recommend(
  [{
    id: "local",
    name: "Local mug",
    description: "made nearby",
    price_cad: 30,
    occasions: ["birthday"],
    relationships: ["friend"],
    age_bands: ["adult"],
    interests: ["coffee"],
    availability: "local",
    cities: ["Vancouver"],
  }],
  { occasionId: "birthday", budget: "25-50", city: "Toronto" },
);
assert.equal(localOnly.items.length, 0);

const allergic = recommend(
  [
    {
      id: "cocoa",
      name: "Hot chocolate",
      description: "chocolate shavings",
      price_cad: 16,
      occasions: ["christmas"],
      relationships: ["friend"],
      age_bands: ["adult"],
      interests: ["coffee"],
    },
    {
      id: "scarf",
      name: "Scarf",
      description: "wool scarf",
      price_cad: 20,
      occasions: ["christmas"],
      relationships: ["friend"],
      age_bands: ["adult"],
      interests: ["home"],
    },
  ],
  { occasionId: "christmas", budget: "under-25", note: "peanut allergy" },
);
assert.equal(allergic.items.some((item) => item.product.id === "cocoa"), false);
assert.equal(allergic.items[0].product.id, "scarf");

const wine = {
  id: "wine",
  name: "Red wine",
  description: "bottle of wine",
  price_cad: 22,
  occasions: ["christmas"],
  relationships: [],
  age_bands: ["adult"],
  interests: [],
  adult_only: true,
};
assert.equal(recommend([wine], { occasionId: "christmas", budget: "under-25" }).items.length, 0);
assert.equal(recommend([wine], { occasionId: "christmas", budget: "under-25", age: "adult" }).items.length, 1);

const profiled = recommend(
  [
    { ...wine, id: "headset", name: "Gaming headset", description: "wireless headphones", adult_only: false },
    { ...wine, id: "cookbook", name: "Salt Fat Acid Heat", description: "cookbook about cooking", adult_only: false },
  ],
  { occasionId: "christmas", budget: "under-25", age: "adult", mlScores: { headset: 0.2, cookbook: 0.72 } },
);
assert.equal(profiled.items[0].product.id, "cookbook");
assert.ok(profiled.items[0].matched.includes("profile"));

console.log("logic ok");
