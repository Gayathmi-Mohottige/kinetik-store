export type Gender = "men" | "women" | "unisex";

export type Category =
  | "Tees"
  | "Tanks"
  | "Leggings"
  | "Joggers"
  | "Shorts"
  | "Hoodies"
  | "Sports Bras"
  | "Accessories";

export type Product = {
  slug: string;
  name: string;
  price: number; // LKR
  gender: Gender;
  category: Category;
  tag?: "new" | "bestseller";
  colors: string[];
  sizes: string[];
  images: string[]; // [0] primary, [1] hover
  blurb: string;
};

/**
 * Placeholder product photography — swap these for real product shots before
 * launch. Each entry is a deterministic Picsum seed so images never 404;
 * replace the `img()` calls below with your CDN/asset URLs.
 */
function img(seed: string): string {
  return `https://picsum.photos/seed/${seed}/900/1125`;
}

const SIZES_APPAREL = ["XS", "S", "M", "L", "XL", "XXL"];
const SIZES_WOMEN = ["XS", "S", "M", "L", "XL"];
const ONE_SIZE = ["One Size"];
const SHOE_SIZES = ["40", "41", "42", "43", "44", "45"];

export const products: Product[] = [
  // ---- MEN ----
  {
    slug: "vantablack-hoodie",
    name: "Vantablack Hoodie",
    price: 9800,
    gender: "men",
    category: "Hoodies",
    tag: "bestseller",
    colors: ["Jet Black", "Graphite"],
    sizes: SIZES_APPAREL,
    images: [img("kinetik-vantablack-hoodie-1"), img("kinetik-vantablack-hoodie-2")],
    blurb:
      "A heavyweight fleece hoodie engineered for total light absorption. Brushed interior, dropped shoulder, zero branding.",
  },
  {
    slug: "stormtrack-toggle-jogger",
    name: "Stormtrack Toggle Jogger",
    price: 8500,
    gender: "men",
    category: "Joggers",
    tag: "new",
    colors: ["Jet Black", "Olive"],
    sizes: SIZES_APPAREL,
    images: [img("kinetik-stormtrack-jogger-1"), img("kinetik-stormtrack-jogger-2")],
    blurb:
      "Water-resistant shell jogger with articulated knees and a toggle-lock waistband built for cold starts.",
  },
  {
    slug: "apex-training-tee",
    name: "Apex Training Tee",
    price: 3200,
    gender: "men",
    category: "Tees",
    colors: ["Black", "White", "Volt"],
    sizes: SIZES_APPAREL,
    images: [img("kinetik-apex-tee-1"), img("kinetik-apex-tee-2")],
    blurb:
      "A four-way stretch training tee with a laser-cut hem and moisture-wicking mesh yoke.",
  },
  {
    slug: "momentum-tank",
    name: "Momentum Tank",
    price: 2800,
    gender: "men",
    category: "Tanks",
    colors: ["Black", "Grey Marle"],
    sizes: SIZES_APPAREL,
    images: [img("kinetik-momentum-tank-1"), img("kinetik-momentum-tank-2")],
    blurb:
      "Drop-armhole training tank in a featherweight jersey that stays dry through the last set.",
  },
  {
    slug: "recon-training-shorts",
    name: "Recon Training Shorts",
    price: 4200,
    gender: "men",
    category: "Shorts",
    tag: "bestseller",
    colors: ["Black", "Navy"],
    sizes: SIZES_APPAREL,
    images: [img("kinetik-recon-shorts-1"), img("kinetik-recon-shorts-2")],
    blurb:
      "A 7-inch training short with a bonded liner and zip security pocket for keys and cards.",
  },
  {
    slug: "ironclad-compression-tee",
    name: "Ironclad Compression Tee",
    price: 3900,
    gender: "men",
    category: "Tees",
    colors: ["Black", "Charcoal"],
    sizes: SIZES_APPAREL,
    images: [img("kinetik-ironclad-tee-1"), img("kinetik-ironclad-tee-2")],
    blurb:
      "Second-skin compression tee with flatlock seams that disappear under a jacket or alone in the gym.",
  },
  {
    slug: "grid-runner-shorts",
    name: "Grid Runner Shorts",
    price: 3600,
    gender: "men",
    category: "Shorts",
    tag: "new",
    colors: ["Black", "Volt"],
    sizes: SIZES_APPAREL,
    images: [img("kinetik-grid-runner-shorts-1"), img("kinetik-grid-runner-shorts-2")],
    blurb:
      "A 5-inch split-hem runner built with reflective trims for early starts and late finishes.",
  },

  // ---- WOMEN ----
  {
    slug: "airsculpt-leggings",
    name: "AirSculpt Leggings",
    price: 6200,
    gender: "women",
    category: "Leggings",
    tag: "bestseller",
    colors: ["Black", "Mocha", "Sage"],
    sizes: SIZES_WOMEN,
    images: [img("kinetik-airsculpt-leggings-1"), img("kinetik-airsculpt-leggings-2")],
    blurb:
      "Second-skin sculpting leggings in a buttery, squat-proof fabric with a pocketed high-rise waistband.",
  },
  {
    slug: "flux-seamless-sports-bra",
    name: "Flux Seamless Sports Bra",
    price: 3400,
    gender: "women",
    category: "Sports Bras",
    tag: "new",
    colors: ["Black", "Blush"],
    sizes: SIZES_WOMEN,
    images: [img("kinetik-flux-bra-1"), img("kinetik-flux-bra-2")],
    blurb:
      "Seamless knit bra with medium support and a racerback cut engineered to move with you, not against you.",
  },
  {
    slug: "contour-ribbed-tank",
    name: "Contour Ribbed Tank",
    price: 2600,
    gender: "women",
    category: "Tanks",
    colors: ["Black", "Cream"],
    sizes: SIZES_WOMEN,
    images: [img("kinetik-contour-tank-1"), img("kinetik-contour-tank-2")],
    blurb:
      "A ribbed, body-skimming tank that layers clean under a hoodie or stands alone in the studio.",
  },
  {
    slug: "halo-cropped-hoodie",
    name: "Halo Cropped Hoodie",
    price: 7400,
    gender: "women",
    category: "Hoodies",
    tag: "bestseller",
    colors: ["Black", "Stone"],
    sizes: SIZES_WOMEN,
    images: [img("kinetik-halo-hoodie-1"), img("kinetik-halo-hoodie-2")],
    blurb:
      "Cropped fleece hoodie with a raw hem and oversized hood, cut for rest days and warmups alike.",
  },
  {
    slug: "sculptline-high-rise-legging",
    name: "Sculptline High-Rise Legging",
    price: 6800,
    gender: "women",
    category: "Leggings",
    colors: ["Black", "Deep Teal"],
    sizes: SIZES_WOMEN,
    images: [img("kinetik-sculptline-legging-1"), img("kinetik-sculptline-legging-2")],
    blurb:
      "A rib-panelled high-rise legging with compressive support built for heavy lifting days.",
  },
  {
    slug: "velocity-sports-bra",
    name: "Velocity Sports Bra",
    price: 3100,
    gender: "women",
    category: "Sports Bras",
    colors: ["Black", "Volt"],
    sizes: SIZES_WOMEN,
    images: [img("kinetik-velocity-bra-1"), img("kinetik-velocity-bra-2")],
    blurb:
      "High-impact bra with a moulded shelf and adjustable straps, tested for sprint intervals.",
  },
  {
    slug: "studio-wrap-tank",
    name: "Studio Wrap Tank",
    price: 2900,
    gender: "women",
    category: "Tanks",
    tag: "new",
    colors: ["Black", "Sand"],
    sizes: SIZES_WOMEN,
    images: [img("kinetik-studio-wrap-tank-1"), img("kinetik-studio-wrap-tank-2")],
    blurb:
      "A relaxed wrap-front tank in brushed cotton-feel jersey, built for the walk between studio and street.",
  },

  // ---- UNISEX / ACCESSORIES ----
  {
    slug: "court-trainer",
    name: "Court Trainer",
    price: 17500,
    gender: "unisex",
    category: "Accessories",
    tag: "bestseller",
    colors: ["Black/Volt", "Triple White"],
    sizes: SHOE_SIZES,
    images: [img("kinetik-court-trainer-1"), img("kinetik-court-trainer-2")],
    blurb:
      "A responsive court-to-street trainer with a lime midsole pop and a knit upper that breathes under load.",
  },
  {
    slug: "vertex-duffel-bag",
    name: "Vertex Duffel Bag",
    price: 8900,
    gender: "unisex",
    category: "Accessories",
    colors: ["Black", "Olive"],
    sizes: ONE_SIZE,
    images: [img("kinetik-vertex-duffel-1"), img("kinetik-vertex-duffel-2")],
    blurb:
      "A water-resistant duffel with a vented shoe compartment and a moulded base that stands on its own.",
  },
  {
    slug: "flexband-resistance-set",
    name: "Flexband Resistance Set",
    price: 4500,
    gender: "unisex",
    category: "Accessories",
    tag: "new",
    colors: ["Black"],
    sizes: ONE_SIZE,
    images: [img("kinetik-flexband-set-1"), img("kinetik-flexband-set-2")],
    blurb:
      "Three-tier resistance bands with a canvas carry pouch, built for warmups, activation, and travel days.",
  },
  {
    slug: "kinetik-grip-socks",
    name: "Kinetik Grip Socks",
    price: 1450,
    gender: "unisex",
    category: "Accessories",
    colors: ["Black", "White"],
    sizes: ["S/M", "L/XL"],
    images: [img("kinetik-grip-socks-1"), img("kinetik-grip-socks-2")],
    blurb:
      "Crew-length grip socks with silicone tread, built for studio floors and barefoot lifting alike.",
  },
];

export const categories: Category[] = [
  "Tees",
  "Tanks",
  "Leggings",
  "Joggers",
  "Shorts",
  "Hoodies",
  "Sports Bras",
  "Accessories",
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function bestsellers(): Product[] {
  return products.filter((p) => p.tag === "bestseller");
}

export function newArrivals(): Product[] {
  return products.filter((p) => p.tag === "new");
}

export function byGender(gender: Gender): Product[] {
  return products.filter((p) => p.gender === gender);
}

export function related(product: Product, limit = 4): Product[] {
  return products
    .filter(
      (p) =>
        p.slug !== product.slug &&
        (p.category === product.category || p.gender === product.gender)
    )
    .slice(0, limit);
}
