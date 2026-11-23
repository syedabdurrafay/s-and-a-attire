// Static catalog for S & A Attire (outlet: men, women and more).
// All product photography is local, served from /public/available and /public/soldout.
//
// HOW TO ADD A NEW PRODUCT LATER
//   1. Put the image in the right folder under /public.
//   2. Add ONE line in the matching list below:  ["file-name.jpeg"]  or  ["file-name.jpeg", "Custom Name"]
//   3. Done. The shop grid, filters, category tiles and the product page all update automatically.

// Category order used by the shop filter and the category tiles.
// Categories with no products yet (Hoodies, Pants) stay hidden until you add products.
export const categories = [
  "Check Shirts",
  "Shirts",
  "T-Shirts",
  "Jackets",
  "Hoodies",
  "Pants",
  "Zip Necks",
  "Other",
];

// Kept for compatibility with any code that still imports it.
export const productTypes = categories;

// ---------- Prices (PKR) ----------
const PRICES = {
  "Check Shirts": 3500,
  Shirts: 3500,
  "T-Shirts": 1799,
  Jackets: 4500,
  // Hoodies: 0,   // add price when hoodie photos are ready
  // Pants: 0,     // add price when pants photos are ready
};

// ---------- Sizes ----------
const SIZES = {
  "Check Shirts": ["S", "M", "L", "XL", "XXL"],
  Shirts: ["S", "M", "L", "XL", "XXL"],
  "T-Shirts": ["S", "M", "L", "XL"],
  Jackets: ["S", "M", "L", "XL"],
};

const DEFAULT_SIZES = ["S", "M", "L", "XL"];
const DEFAULT_BLURB = "From the S & A Attire outlet.";

const BLURBS = {
  "Check Shirts": "Checked shirt from the S & A Attire outlet. Easy to style, easy to wear.",
  Shirts: "Everyday shirt from the S & A Attire outlet, a clean fit for any day.",
  "T-Shirts": "Comfortable everyday tee from the S & A Attire outlet.",
  Jackets: "Layer-ready jacket from the S & A Attire outlet.",
};

// ---------- Builder ----------
const counters = {};

function item({ category, prefix, label, folder, file, name, sold = false }) {
  counters[prefix] = (counters[prefix] || 0) + 1;
  const n = String(counters[prefix]).padStart(2, "0");
  const sizes = SIZES[category] || DEFAULT_SIZES;
  return {
    slug: `${prefix}-${n}`,
    name: name || `${label} ${n}`,
    category,
    type: category,
    price: PRICES[category],
    // encodeURI turns spaces in file names into %20 so the image URL is valid.
    image: encodeURI(`/${folder}/${file}`),
    blurb: BLURBS[category] || DEFAULT_BLURB,
    details: [`Available sizes: ${sizes.join(", ")}`, "Outlet piece, limited stock"],
    sizes,
    sold,
  };
}

function group(category, prefix, label, folder, files, sold = false) {
  return files.map((f) => {
    const [file, name] = Array.isArray(f) ? f : [f];
    return item({ category, prefix, label, folder, file, name, sold });
  });
}

// ---------- AVAILABLE ----------
const availableCheckShirts = group(
  "Check Shirts",
  "check-shirt",
  "Check Shirt",
  "available/checkshirts",
  [
    "chckshrtyel.jpeg",
    "checkshirtgy.jpeg",
    "checkshirtred.jpeg",
    "checkshrtgr.jpeg",
    "checkshrtyello.jpeg",
    "WhatsApp Image 2026-11-18 at 1.46.57 AM (1).jpeg",
  ]
);

const availableShirts = group("Shirts", "shirt", "Shirt", "available/shirts", [
  "lineblshrt.jpeg",
  "liningshirt.jpeg",
  "WhatsApp Image 2026-11-18 at 1.46.55 AM (1).jpeg",
  "WhatsApp Image 2026-11-18 at 1.46.55 AM (2).jpeg",
  "WhatsApp Image 2026-11-18 at 1.46.55 AM.jpeg",
  "WhatsApp Image 2026-11-18 at 1.46.56 AM (2).jpeg",
  "WhatsApp Image 2026-11-18 at 1.46.56 AM (4).jpeg",
  "WhatsApp Image 2026-11-18 at 1.46.56 AM.jpeg",
  "WhatsApp Image 2026-11-18 at 1.46.57 AM (2).jpeg",
  "WhatsApp Image 2026-11-18 at 1.46.57 AM (3).jpeg",
  "WhatsApp Image 2026-11-18 at 1.46.59 AM (1).jpeg",
  "WhatsApp Image 2026-11-18 at 1.46.59 AM (2).jpeg",
  "WhatsApp Image 2026-11-18 at 1.46.59 AM (3).jpeg",
  "WhatsApp Image 2026-11-18 at 1.46.59 AM.jpeg",
  "WhatsApp Image 2026-11-18 at 1.47.00 AM (1).jpeg",
  "WhatsApp Image 2026-11-18 at 1.47.00 AM (2).jpeg",
  "WhatsApp Image 2026-11-18 at 1.47.00 AM.jpeg",
  "WhatsApp Image 2026-11-18 at 1.47.01 AM (3).jpeg",
]);

const availableTShirts = group("T-Shirts", "t-shirt", "T-Shirt", "available/tshirts", [
  "tshirtoff.jpeg",
  "tshrt.jpeg",
  "WhatsApp Image 2026-11-23 at 2.51.36 PM.jpeg",
]);

// Jackets: names come from the file names (edit any name here if a colour is wrong).
const availableJackets = group("Jackets", "jacket", "Jacket", "available/jackets", [
  ["blackjckt.jpeg", "Black Jacket"],
  ["bluejacaket.jpeg", "Blue Jacket"],
  ["brownjacket.jpeg", "Brown Jacket"],
  ["brownjckt.jpeg", "Brown Jacket (2)"],
  ["charcoaljacaket.jpeg", "Charcoal Jacket"],
  ["darkbluejckt.jpeg", "Dark Blue Jacket"],
  ["darkgreenjacket.jpeg", "Dark Green Jacket"],
  ["denimjacket.jpeg", "Denim Jacket"],
  ["dnmjckt.jpeg", "Denim Jacket (2)"],
  ["lightcharcoaljacaket.jpeg", "Light Charcoal Jacket"],
  ["lightgreenjckt.jpeg", "Light Green Jacket"],
  ["maroonjacket.jpeg", "Maroon Jacket"],
  ["mroonjckt.jpeg", "Maroon Jacket (2)"],
  "WhatsApp Image 2026-11-18 at 1.47.19 AM.jpeg",
]);

// ---------- SOLD OUT ----------
// Every image in /public/soldout is listed here. They show with a "Sold" badge
// and can't be opened or ordered. Zip Necks and Other have no price yet (price is hidden).
// To move an image to a different category, move its line to another group below.
const soldCheckShirts = group(
  "Check Shirts",
  "check-shirt",
  "Check Shirt",
  "soldout",
  ["shirt2.jpg", "shirt3.jpg", "shirt4.jpeg", "shirt5.jpg", "shirt6.jpeg"],
  true
);

const soldShirts = group(
  "Shirts",
  "shirt",
  "Shirt",
  "soldout",
  [
    "shirt1.jpeg",
    "blackshirt1.jpg",
    "shirtlime.jpeg",
    "shrtbl.jpeg",
    "shrtgray.jpeg",
    "shrtlime.jpeg",
    "shrtred.jpeg",
  ],
  true
);

const soldZipNecks = group(
  "Zip Necks",
  "zip-neck",
  "Zip Neck",
  "soldout",
  [
    ["neckzipblck.jpeg", "Zip Neck — Black"],
    ["neckzipblu.jpeg", "Zip Neck — Blue"],
    ["neckzipw.jpeg", "Zip Neck — White"],
    ["zipneckblck.jpeg", "Zip Neck — Black (2)"],
    ["zipneckblk.jpeg", "Zip Neck — Black (3)"],
    ["zipneckblue.jpeg", "Zip Neck — Blue (2)"],
    ["zipneckbr.jpeg", "Zip Neck — Brown"],
    ["zipneckmaron.jpeg", "Zip Neck — Maroon"],
  ],
  true
);

// Remaining soldout images (names didn't say what they are). Rename / move as needed.
const soldOther = group(
  "Other",
  "item",
  "Item",
  "soldout",
  [
    "1.jpg",
    "2.jpg",
    "bestduoo.jpg",
    "bestduuu.jpg",
    "m1.jpg",
    "model1.jpg",
    "modelman.jpg",
    "qin-fan-KfqgYzoH3Vk-unsplash.jpg",
    "room.jpg",
    "WhatsApp Image 2026-11-23 at 2.51.56 PM.jpeg",
    "WhatsApp Image 2026-11-23 at 2.52.17 PM.jpeg",
  ],
  true
);

export const products = [
  ...availableCheckShirts,
  ...availableShirts,
  ...availableTShirts,
  ...availableJackets,
  ...soldCheckShirts,
  ...soldShirts,
  ...soldZipNecks,
  ...soldOther,
];

export function getProductBySlug(slug) {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category) {
  if (!category || category === "All") return products;
  return products.filter((p) => p.category === category);
}

export function getProductsByType(type) {
  if (!type || type === "All") return products;
  return products.filter((p) => p.type === type);
}

export function formatPKR(amount) {
  // Products without a price yet (e.g. some sold-out items) show nothing.
  if (typeof amount !== "number") return "";
  return `Rs. ${amount.toLocaleString("en-PK")}`;
}

// Every product has a real local image, so this just returns it directly.
export function getProductImage(product) {
  return product.image;
}