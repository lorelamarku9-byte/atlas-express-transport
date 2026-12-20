/**
 * Single source of truth for all Atlas Express Transport business content.
 *
 * Anything wrapped in `tbd("...")` is NOT confirmed yet and renders on the site
 * as a visible amber "Confirm: ..." placeholder. To publish a real value,
 * replace `tbd("Phone number")` with a plain string, e.g. "(586) 555-0100".
 */

export type TBD = { tbd: true; label: string };
export type Field = string | TBD;

export const tbd = (label: string): TBD => ({ tbd: true, label });
export const isTBD = (v: unknown): v is TBD =>
  typeof v === "object" && v !== null && (v as TBD).tbd === true;
/** Plain-text value of a field ("" when unconfirmed). */
export const text = (v: Field) => (isTBD(v) ? "" : v);

/* ------------------------------------------------------------------ */
/* Company                                                             */
/* ------------------------------------------------------------------ */

export const company = {
  name: "Atlas Express Transport LLC",
  shortName: "Atlas Express",
  tagline: "Specialized Transportation. Reliable Delivery.",
  city: "Macomb",
  state: "Michigan",
  stateCode: "MI",
  /** Display phone, e.g. "(586) 555-0100" */
  phone: "(586) 246-5821" as Field,
  /** E.164 for tel: links, e.g. "+15865550100" */
  phoneHref: "+15862465821" as Field,
  email: "operations@atlasexpresstransport.com" as Field,
  streetAddress: "52717 Paint Creek Dr" as Field,
  postalCode: "48042" as Field,
  hours: [
    { days: "Monday – Friday", time: tbd("Weekday hours") as Field },
    { days: "Saturday", time: tbd("Saturday hours") as Field },
    { days: "Sunday", time: tbd("Sunday hours") as Field },
  ],
  serviceArea: tbd("Service area (e.g. Michigan & Midwest)") as Field,
  usdot: "3851956" as Field,
  mc: "1404318" as Field,
  /** Operating authority / registration numbers (as shown on the trucks). */
  credentials: [
    { label: "USDOT", value: "3851956", note: "U.S. DOT number" },
    { label: "MC", value: "1404318", note: "FMCSA motor carrier authority" },
  ],
  foundedYear: 2021,
  foundedDate: "2021-02-08",
  instagram: "https://www.instagram.com/atlasexpresstransport/",
  instagramHandle: "@atlasexpresstransport",
  /** Shown only once, quietly, on the Fleet spec table. Update as the fleet grows. */
  fleetSize: "4+ trucks and growing",
  copyrightYear: 2026,
  siteUrl: "https://www.atlasexpresstransport.com", // domain to be confirmed
};

/* ------------------------------------------------------------------ */
/* Images                                                              */
/* ------------------------------------------------------------------ */

/**
 * Photo slots. Set `src` to a file in /public/images (e.g. "/images/fleet/truck-1.jpg")
 * once real photos are available. Slots with `src: null` render a labelled placeholder.
 */
export type Photo = { src: string | null; alt: string; label: string };

const photo = (label: string, alt: string, src: string | null = null): Photo => ({
  src,
  alt,
  label,
});

export const images = {
  logo: null as string | null, // e.g. "/images/logo/atlas-express-logo.png"
  hero: photo(
    "Hero: Atlas Express truck on the road",
    "Atlas Express Transport trailer with branded tarp on a Michigan highway",
    "/images/hero/atlas-trailer-on-the-road.webp",
  ),
  about: photo(
    "The Atlas Express fleet",
    "Black Atlas Express Transport trucks lined up at sunset",
    "/images/fleet/atlas-fleet-lineup.webp",
  ),
  fleet: photo(
    "The Atlas Express fleet",
    "Black Atlas Express Transport trucks lined up at sunset",
    "/images/fleet/atlas-fleet-lineup.webp",
  ),
  intro: photo(
    "Process piping loaded for delivery",
    "Process piping spools on an Atlas Express Conestoga trailer inside a large warehouse",
    "/images/work/process-piping-conestoga.webp",
  ),
};

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */

export type Service = {
  slug: string;
  title: string;
  short: string;
  description: string;
  cargoExamples: string[];
  industries: string[];
  icon: "package" | "cog" | "car" | "factory" | "layers" | "maximize";
  /** false = listed in the brief as "subject to confirmation" */
  confirmed: boolean;
  photo: Photo;
};

export const services: Service[] = [
  {
    slug: "specialized-freight",
    title: "Specialized Freight Transportation",
    short:
      "Freight that needs more than a standard dry van — secured, handled and delivered with care.",
    description:
      "Not every load fits a standard trailer or a standard process. We plan each specialized shipment around the cargo itself: how it is loaded, how it is secured and how it is delivered, with one point of contact from pickup to drop-off.",
    cargoExamples: [
      "High-value or sensitive equipment",
      "Irregular-shaped loads",
      "Time-sensitive production parts",
      "Crated and skidded freight",
    ],
    industries: ["Automotive", "Manufacturing", "Logistics & freight"],
    icon: "package",
    confirmed: true,
    photo: photo("Specialized freight load", "Tarped Atlas Express trailer protecting a specialized load", "/images/fleet/atlas-tarped-trailer-city.webp"),
  },
  {
    slug: "industrial-machinery",
    title: "Industrial Machinery Transportation",
    short:
      "Presses, CNC machines, production equipment and heavy machinery moved safely between facilities.",
    description:
      "Machinery moves demand careful planning, proper securement and drivers who understand what is on the deck. We work with your plant and rigging teams to move industrial equipment between facilities, suppliers and job sites.",
    cargoExamples: [
      "CNC and machining centers",
      "Stamping presses and dies",
      "Compressors and generators",
      "Conveyor and production-line equipment",
    ],
    industries: ["Manufacturing", "Industrial equipment", "Construction"],
    icon: "cog",
    confirmed: true,
    photo: photo("Industrial machine on trailer", "Injection molding machine chained down on a trailer at a loading dock", "/images/work/injection-molding-machine.webp"),
  },
  {
    slug: "automotive-equipment",
    title: "Automotive Equipment Transportation",
    short:
      "Tooling, fixtures, racks and equipment for Michigan’s automotive manufacturers and suppliers.",
    description:
      "Based in Macomb County, we are close to the heart of the automotive industry. We move tooling, fixtures, dunnage, racks and plant equipment for OEMs and Tier 1–3 suppliers on the schedules production depends on.",
    cargoExamples: [
      "Tooling and fixtures",
      "Returnable racks and dunnage",
      "Assembly-line equipment",
      "Prototype and test equipment",
    ],
    industries: ["Automotive", "Manufacturing"],
    icon: "car",
    confirmed: true,
    photo: photo("Automotive robots load", "Row of industrial welding robots secured on a flatbed", "/images/cargo/industrial-robots-flatbed.webp"),
  },
  {
    slug: "manufacturing-equipment",
    title: "Manufacturing Equipment Transportation",
    short:
      "Plant relocations, new equipment deliveries and transfers between production sites.",
    description:
      "Whether you are commissioning a new line, relocating equipment or shipping finished machinery to a customer, we coordinate pickup windows and delivery around your facility’s schedule to keep downtime to a minimum.",
    cargoExamples: [
      "Plant relocation equipment",
      "Newly built machinery for end customers",
      "Molds and dies",
      "Material-handling equipment",
    ],
    industries: ["Manufacturing", "Industrial equipment", "Automotive"],
    icon: "factory",
    confirmed: true,
    photo: photo("Manufacturing equipment delivery", "Atlas Express flatbed loaded with industrial electrical cabinets and crated equipment inside a plant", "/images/cargo/atlas-equipment-load-plant.webp"),
  },
  {
    slug: "flatbed",
    title: "Flatbed Transportation",
    short: "53' open flatbeds, flatbed Conestogas and step-deck Conestogas.",
    description:
      "53' open flatbeds for freight loaded by crane or forklift from the side or top, plus flatbed and step-deck Conestogas with a rolling tarp system that keeps machinery and finished equipment covered and dry without manual tarping. Step-decks add extra height for taller loads.",
    cargoExamples: [
      "Steel and structural materials",
      "Building and construction materials",
      "Machinery and equipment",
      "Palletized heavy freight",
    ],
    industries: ["Construction", "Manufacturing", "Industrial equipment"],
    icon: "layers",
    confirmed: true,
    photo: photo("Flatbed trailer with load", "Tarped flatbed trailer on the road", "/images/hero/atlas-trailer-on-the-road.webp"),
  },
  {
    slug: "oversized-cargo",
    title: "Oversized Cargo Transportation",
    short: "Over-dimensional loads, with the planning and permits they require.",
    description:
      "Over-width, over-height and over-length freight requires route planning, permits and the right equipment. Tell us the dimensions and we will tell you honestly what we can move and how.",
    cargoExamples: [
      "Over-width machinery",
      "Large fabricated components",
      "Tall equipment and tanks",
      "Construction equipment",
    ],
    industries: ["Construction", "Industrial equipment", "Manufacturing"],
    icon: "maximize",
    confirmed: true,
    photo: photo("Oversized load", "Curved steel arch structure strapped on an Atlas Express flatbed trailer", "/images/cargo/atlas-steel-arch-trailer.webp"),
  },
];

/* ------------------------------------------------------------------ */
/* Why choose us                                                       */
/* ------------------------------------------------------------------ */

export const reasons = [
  {
    title: "Family-Owned",
    text: "A family business with our name on every load. You deal with owners who care about the outcome, not a call center.",
    icon: "users",
  },
  {
    title: "Personalized Service",
    text: "Every shipment is planned around your cargo, your facility and your timeline — not a one-size-fits-all process.",
    icon: "handshake",
  },
  {
    title: "Specialized Cargo Experience",
    text: "Machinery, tooling and irregular loads are what we do. We know how to load, secure and deliver them properly.",
    icon: "wrench",
  },
  {
    title: "Reliable Delivery",
    text: "We commit to realistic pickup and delivery windows and then we hit them. Reliability is the whole job.",
    icon: "clock",
  },
  {
    title: "Direct Communication",
    text: "Talk directly to the people moving your freight. Quick answers, proactive updates, no runaround.",
    icon: "phone",
  },
] as const;

/* ------------------------------------------------------------------ */
/* Industries                                                          */
/* ------------------------------------------------------------------ */

export const industries = [
  {
    slug: "automotive",
    title: "Automotive",
    short: "OEMs and Tier 1–3 suppliers across Southeast Michigan.",
    description:
      "Automotive production runs on tight schedules. We move tooling, fixtures, racks and plant equipment for manufacturers and suppliers, with the timing and communication production teams depend on.",
    needs: ["Just-in-time delivery windows", "Tooling and fixture moves", "Rack and dunnage returns", "Plant equipment transfers"],
    icon: "car",
    photo: photo("Automotive industry load", "Industrial robots for an automotive plant secured on a flatbed", "/images/cargo/industrial-robots-flatbed.webp"),
  },
  {
    slug: "manufacturing",
    title: "Manufacturing",
    short: "Production equipment, materials and finished goods.",
    description:
      "From raw materials inbound to finished machinery outbound, we support manufacturers with dependable transportation that keeps lines running and customers supplied.",
    needs: ["New equipment deliveries", "Plant relocations", "Finished product shipments", "Molds and dies"],
    icon: "factory",
    photo: photo("Manufacturing industry load", "Industrial cabinets and crated parts strapped on an Atlas Express flatbed", "/images/cargo/atlas-equipment-load-plant.webp"),
  },
  {
    slug: "industrial-machinery",
    title: "Industrial Machinery",
    short: "Heavy, high-value and sensitive machinery.",
    description:
      "Machinery dealers, rebuilders and end users trust us to move equipment that is heavy, expensive and often irreplaceable — loaded carefully and secured properly.",
    needs: ["Proper securement and protection", "Coordination with riggers", "Dealer-to-customer deliveries", "Auction and used-equipment pickups"],
    icon: "cog",
    photo: photo("Industrial machinery load", "Injection molding machine secured with chains for transport", "/images/work/injection-molding-machine.webp"),
  },
  {
    slug: "construction",
    title: "Construction & Infrastructure",
    short: "Materials and equipment to and from job sites.",
    description:
      "Job sites need materials and equipment delivered when the crew is ready for them. We haul construction materials, components and equipment to sites across the region.",
    needs: ["Job-site deliveries", "Structural materials", "Equipment moves", "Scheduled drop windows"],
    icon: "hardhat",
    photo: photo("Construction materials load", "Structural steel arch secured on a flatbed", "/images/cargo/atlas-steel-arch-trailer.webp"),
  },
  {
    slug: "logistics",
    title: "Logistics & Freight",
    short: "A dependable capacity partner for brokers and 3PLs.",
    description:
      "Freight brokers and logistics providers need carriers who answer the phone and do what they say. We are a responsive, communicative partner for specialized loads.",
    needs: ["Reliable specialized capacity", "Proactive status updates", "Clean paperwork", "Direct dispatcher contact"],
    icon: "truck",
    photo: photo("Logistics / freight load", "Atlas Express trailer delivering freight", "/images/hero/atlas-trailer-on-the-road.webp"),
  },
] as const;

/* ------------------------------------------------------------------ */
/* Fleet                                                               */
/* ------------------------------------------------------------------ */

export const fleet = {
  summary:
    "A modern, well-maintained and growing fleet, run by owners who stay involved in every load. As we expand, you keep the same direct communication and real accountability.",
  specs: [
    { label: "Fleet", value: company.fleetSize as Field },
    { label: "Trailer length", value: "53 ft" as Field },
    { label: "Trailer types", value: "Open flatbed · Flatbed Conestoga · Step-deck Conestoga" as Field },
    { label: "Securement", value: "Chains, straps, binders & tarps" as Field },
    { label: "Authority", value: "USDOT 3851956 · MC 1404318" as Field },
  ],
  trailers: [
    {
      name: "53' Open Flatbed",
      text: "Fully open deck for side, top or crane loading. Ideal for steel, structural materials, machinery and oversized-width freight.",
    },
    {
      name: "53' Flatbed Conestoga",
      text: "Flatbed with a rolling tarp system. Side-loadable like a flatbed, but your cargo travels fully covered and protected from weather.",
    },
    {
      name: "53' Step-Deck Conestoga",
      text: "Lower rear deck for taller loads, with the same rolling tarp protection. Great for tall machinery and equipment that needs to stay dry.",
    },
  ],
  capabilities: [
    "Covered (Conestoga) and open-deck trailer options",
    "Load securement for machinery and irregular freight",
    "Coordination with shipper and receiver rigging teams",
    "Scheduled pickup and delivery windows",
    "Direct driver / dispatcher communication",
  ],
  gallery: [
    photo("The fleet", "Atlas Express trucks lined up at sunset", "/images/fleet/atlas-fleet-lineup.webp"),
    photo("On the road", "Atlas Express trailer with branded tarp on a tree-lined highway", "/images/hero/atlas-trailer-on-the-road.webp"),
    photo("Tarped load", "Atlas Express truck with tarped load", "/images/fleet/atlas-tarped-trailer-city.webp"),
    photo("Plant equipment load", "Atlas Express flatbed with strapped industrial cabinets inside a plant", "/images/cargo/atlas-equipment-load-plant.webp"),
    photo("Machinery securement", "Injection molding machine secured with chains and binders", "/images/work/injection-molding-machine.webp"),
    photo("Industrial robots", "Industrial robots secured on a flatbed", "/images/cargo/industrial-robots-flatbed.webp"),
    photo("Steel structure", "Curved steel structure on a flatbed", "/images/cargo/atlas-steel-arch-trailer.webp"),
  ],
};

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

export const projects = [
  {
    title: "Injection Molding Machine",
    category: "Industrial Machinery",
    text: "A full-size injection molding machine chained down at the dock, with the Conestoga tarp rolled back for loading.",
    photo: photo("Project photo: injection molding machine", "Injection molding machine chained on a trailer at a loading dock", "/images/work/injection-molding-machine.webp"),
  },
  {
    title: "Industrial Robots",
    category: "Automotive",
    text: "A full row of industrial robots secured on a flatbed for delivery to an automotive plant.",
    photo: photo("Project photo: robots", "Industrial robots secured on a flatbed", "/images/cargo/industrial-robots-flatbed.webp"),
  },
  {
    title: "Structural Steel Arch",
    category: "Construction",
    text: "A long curved steel structure supported on a custom frame and strapped for transport.",
    photo: photo("Project photo: steel arch", "Curved structural steel on a flatbed", "/images/cargo/atlas-steel-arch-trailer.webp"),
  },
];

/* ------------------------------------------------------------------ */
/* Our Work: real loads hauled by Atlas Express                         */
/* ------------------------------------------------------------------ */

export const workCategories = ["Machinery & equipment", "Steel & fabrication", "Building materials", "Our fleet"] as const;
export type WorkCategory = (typeof workCategories)[number];
export type WorkPhoto = Photo & { src: string; category: WorkCategory; caption: string };

const work = (file: string, category: WorkCategory, label: string, caption: string, alt: string): WorkPhoto => ({
  src: file.startsWith("/") ? file : `/images/work/${file}.webp`,
  category,
  label,
  caption,
  alt,
});

export const workGallery: WorkPhoto[] = [
  work("injection-molding-machine", "Machinery & equipment", "Injection molding machine",
    "A full-size injection molding machine chained down at the dock, with the Conestoga tarp rolled back for loading.",
    "Yellow industrial injection molding machine chained on a trailer deck at a loading dock"),
  work("/images/cargo/atlas-equipment-load-plant.webp", "Machinery & equipment", "Plant equipment",
    "Industrial cabinets and crated equipment strapped down inside the customer’s plant, ready to roll.",
    "Atlas Express flatbed loaded with strapped industrial cabinets and crated equipment inside a plant"),
  work("/images/cargo/industrial-robots-flatbed.webp", "Machinery & equipment", "Industrial robots",
    "A full row of industrial robots secured on a flatbed for delivery to an automotive plant.",
    "Row of industrial robots secured on a flatbed inside a warehouse"),
  work("process-piping-conestoga", "Machinery & equipment", "Process piping spools",
    "Large process piping spools loaded inside the warehouse, ready for the Atlas Express Conestoga tarp to close.",
    "White process piping spools on an Atlas Express Conestoga trailer inside a warehouse"),
  work("piping-unloading-forklift", "Machinery & equipment", "Indoor delivery",
    "Unloading piping with a forklift and crane inside the customer’s facility: the Conestoga rolls back for side and overhead access.",
    "Red Atlas Express truck being unloaded by forklift and crane inside a large warehouse"),
  work("machine-components-warehouse", "Machinery & equipment", "Machine components",
    "Long machined components with edge protection and straps, loaded under cover so they stay clean and dry.",
    "White machined industrial components strapped on a covered trailer inside a warehouse"),
  work("/images/cargo/atlas-steel-arch-trailer.webp", "Steel & fabrication", "Structural steel arch",
    "A curved steel arch structure cribbed on timber and strapped down for transport.",
    "Curved steel arch structure strapped on an Atlas Express flatbed trailer"),
  work("steel-trusses", "Steel & fabrication", "Steel trusses",
    "Fabricated steel trusses on a 53′ flatbed, every strap protected with corner guards.",
    "Gray Atlas Express truck with steel trusses strapped on a flatbed outside an industrial building"),
  work("steel-plates-crane", "Steel & fabrication", "Heavy steel plates",
    "Heavy steel plates lifted by overhead crane onto dunnage, with protective covering to prevent damage.",
    "Overhead crane lowering a tarped steel plate onto wooden dunnage on a trailer deck"),
  work("steel-plates-shop", "Steel & fabrication", "Loaded in the fab shop",
    "Tarped steel plates strapped and chained inside a fabrication shop before the Conestoga is closed.",
    "Tarped steel plates strapped on a Conestoga trailer inside a fabrication shop"),
  work("oversize-engineered-lumber", "Building materials", "Oversize engineered lumber",
    "A wide load of engineered lumber, flagged with an “Oversize Load” banner and strapped down.",
    "Flatbed loaded with engineered lumber bundles and an Oversize Load banner"),
  work("engineered-joists-sunrise", "Building materials", "Engineered joists",
    "Bundles of engineered wood joists stacked and strapped for a construction supply delivery.",
    "Flatbed loaded with engineered wood joist bundles at sunrise"),
  work("insulation-panels-day", "Building materials", "Insulation panels",
    "Lightweight insulation panels stacked to full height, with edge protectors on every strap.",
    "Flatbed loaded high with wrapped insulation panels secured with yellow straps"),
  work("insulation-panels-night", "Building materials", "Night departure",
    "Palletized building panels secured and ready to roll after dark.",
    "Atlas Express truck 1062 with palletized panels on a flatbed at night"),
  work("palletized-bags", "Building materials", "Palletized bagged material",
    "A full flatbed of palletized bagged material, evenly spaced and strapped pallet by pallet.",
    "Flatbed with rows of palletized bags secured with yellow straps"),
  work("sheet-materials-covered", "Building materials", "Sheet materials",
    "Palletized sheet materials loaded under a covered dock, with the Conestoga tarp ready to roll forward.",
    "Palletized sheet materials strapped on a Conestoga trailer under a covered loading area"),
  work("/images/fleet/atlas-fleet-lineup.webp", "Our fleet", "The fleet",
    "Atlas Express trucks lined up and ready: a growing fleet held to the same standard on every truck.",
    "Black Atlas Express Transport trucks lined up at sunset"),
  work("/images/hero/atlas-trailer-on-the-road.webp", "Our fleet", "On the road",
    "A covered load heading out on the highway under the Atlas Express tarp.",
    "Atlas Express trailer with branded tarp on a tree-lined highway"),
  work("/images/fleet/atlas-tarped-trailer-city.webp", "Our fleet", "Tarped city delivery",
    "A fully tarped load making a city delivery, protected from weather from pickup to drop-off.",
    "Atlas Express truck with a fully tarped trailer in front of city buildings"),
  work("red-truck-conestoga", "Our fleet", "Truck 1060",
    "Truck 1060 with a 53′ Conestoga trailer, closed up and ready for the next load.",
    "Red Atlas Express Freightliner truck 1060 with a black Conestoga trailer"),
  work("silver-truck-conestoga", "Our fleet", "Truck 1062",
    "Truck 1062 with a Conestoga trailer: weather-protected flatbed capacity for sensitive freight.",
    "Silver Atlas Express Freightliner truck 1062 with a Conestoga trailer"),
];

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work & Fleet" },
  { href: "/industries", label: "Industries" },
  { href: "/contact", label: "Contact" },
] as const;

export const cargoTypes = [
  ...services.map((s) => s.title),
  "Other / not sure",
];
