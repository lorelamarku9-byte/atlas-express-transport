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
  phone: tbd("Phone number") as Field,
  /** E.164 for tel: links, e.g. "+15865550100" */
  phoneHref: tbd("Phone number (tel link)") as Field,
  email: tbd("Business email") as Field,
  streetAddress: tbd("Street address") as Field,
  postalCode: tbd("ZIP code") as Field,
  hours: [
    { days: "Monday – Friday", time: tbd("Weekday hours") as Field },
    { days: "Saturday", time: tbd("Saturday hours") as Field },
    { days: "Sunday", time: tbd("Sunday hours") as Field },
  ],
  serviceArea: tbd("Service area (e.g. Michigan & Midwest)") as Field,
  usdot: tbd("USDOT number") as Field,
  mc: tbd("MC number") as Field,
  instagram: "https://www.instagram.com/atlasexpresstransport/",
  fleetSize: "4",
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
    "Hero: Atlas Express truck hauling cargo on the highway",
    "Atlas Express Transport truck hauling specialized cargo",
  ),
  about: photo(
    "Owner / family with truck",
    "The family behind Atlas Express Transport with one of their trucks",
  ),
  intro: photo(
    "Truck being loaded at a customer facility",
    "Cargo being loaded onto an Atlas Express trailer",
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
    photo: photo("Specialized freight load", "Specialized freight secured on a trailer"),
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
    photo: photo("Industrial machine on trailer", "Industrial machinery strapped down on a trailer"),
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
    photo: photo("Automotive tooling load", "Automotive tooling loaded for transport"),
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
    photo: photo("Manufacturing equipment delivery", "Manufacturing equipment being delivered"),
  },
  {
    slug: "flatbed",
    title: "Flatbed Transportation",
    short: "Open-deck hauling for loads that need side or overhead loading.",
    description:
      "Flatbed and open-deck trailers for freight that is loaded by crane or forklift from the side or top — steel, structural materials, machinery and other loads that don’t fit inside an enclosed trailer.",
    cargoExamples: [
      "Steel and structural materials",
      "Building and construction materials",
      "Machinery and equipment",
      "Palletized heavy freight",
    ],
    industries: ["Construction", "Manufacturing", "Industrial equipment"],
    icon: "layers",
    confirmed: false,
    photo: photo("Flatbed trailer with load", "Loaded flatbed trailer"),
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
    confirmed: false,
    photo: photo("Oversized load", "Oversized cargo on a trailer"),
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
    photo: photo("Automotive industry load", "Automotive equipment ready for transport"),
  },
  {
    slug: "manufacturing",
    title: "Manufacturing",
    short: "Production equipment, materials and finished goods.",
    description:
      "From raw materials inbound to finished machinery outbound, we support manufacturers with dependable transportation that keeps lines running and customers supplied.",
    needs: ["New equipment deliveries", "Plant relocations", "Finished product shipments", "Molds and dies"],
    icon: "factory",
    photo: photo("Manufacturing industry load", "Manufacturing equipment on a trailer"),
  },
  {
    slug: "industrial-machinery",
    title: "Industrial Machinery",
    short: "Heavy, high-value and sensitive machinery.",
    description:
      "Machinery dealers, rebuilders and end users trust us to move equipment that is heavy, expensive and often irreplaceable — loaded carefully and secured properly.",
    needs: ["Proper securement and protection", "Coordination with riggers", "Dealer-to-customer deliveries", "Auction and used-equipment pickups"],
    icon: "cog",
    photo: photo("Industrial machinery load", "Heavy industrial machine secured for transport"),
  },
  {
    slug: "construction",
    title: "Construction & Infrastructure",
    short: "Materials and equipment to and from job sites.",
    description:
      "Job sites need materials and equipment delivered when the crew is ready for them. We haul construction materials, components and equipment to sites across the region.",
    needs: ["Job-site deliveries", "Structural materials", "Equipment moves", "Scheduled drop windows"],
    icon: "hardhat",
    photo: photo("Construction materials load", "Construction materials loaded on a truck"),
  },
  {
    slug: "logistics",
    title: "Logistics & Freight",
    short: "A dependable capacity partner for brokers and 3PLs.",
    description:
      "Freight brokers and logistics providers need carriers who answer the phone and do what they say. We are a responsive, communicative partner for specialized loads.",
    needs: ["Reliable specialized capacity", "Proactive status updates", "Clean paperwork", "Direct dispatcher contact"],
    icon: "truck",
    photo: photo("Logistics / freight load", "Freight loaded and ready for delivery"),
  },
] as const;

/* ------------------------------------------------------------------ */
/* Fleet                                                               */
/* ------------------------------------------------------------------ */

export const fleet = {
  summary:
    "A compact, well-maintained fleet operated by people who know every truck by name. Our size means direct communication and real accountability on every load.",
  trucks: [
    { name: "Truck 1", type: tbd("Truck make / model") as Field, trailer: tbd("Trailer type") as Field, photo: photo("Truck 1", "Atlas Express truck 1") },
    { name: "Truck 2", type: tbd("Truck make / model") as Field, trailer: tbd("Trailer type") as Field, photo: photo("Truck 2", "Atlas Express truck 2") },
    { name: "Truck 3", type: tbd("Truck make / model") as Field, trailer: tbd("Trailer type") as Field, photo: photo("Truck 3", "Atlas Express truck 3") },
    { name: "Truck 4", type: tbd("Truck make / model") as Field, trailer: tbd("Trailer type") as Field, photo: photo("Truck 4", "Atlas Express truck 4") },
  ],
  specs: [
    { label: "Power units", value: "4" as Field },
    { label: "Truck types", value: tbd("Truck types") as Field },
    { label: "Trailer types", value: tbd("Trailer types") as Field },
    { label: "Max legal load", value: tbd("Load capacity (lbs)") as Field },
    { label: "Deck length", value: tbd("Deck length (ft)") as Field },
    { label: "Deck width", value: tbd("Deck width") as Field },
    { label: "Max load height", value: tbd("Max cargo height") as Field },
    { label: "Securement equipment", value: tbd("Straps / chains / tarps etc.") as Field },
  ],
  capabilities: [
    "Load securement for machinery and irregular freight",
    "Coordination with shipper and receiver rigging teams",
    "Scheduled pickup and delivery windows",
    "Direct driver / dispatcher communication",
  ],
  gallery: [
    photo("Fleet line-up", "Atlas Express fleet lined up"),
    photo("Truck – side profile", "Side profile of an Atlas Express truck"),
    photo("Trailer detail", "Atlas Express trailer detail"),
    photo("Securement detail", "Close-up of cargo securement"),
    photo("On the road", "Atlas Express truck on the highway"),
    photo("Night / dawn shot", "Atlas Express truck at dawn"),
  ],
};

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

export const projects = [
  {
    title: "CNC Machining Center",
    category: "Industrial Machinery",
    text: "Machining center moved between two Southeast Michigan facilities. Example entry — replace with a real project.",
    photo: photo("Project photo: CNC machine", "CNC machining center secured on a trailer"),
  },
  {
    title: "Automotive Tooling",
    category: "Automotive",
    text: "Tooling and fixtures delivered to a Tier 1 supplier on a production deadline. Example entry — replace with a real project.",
    photo: photo("Project photo: tooling", "Automotive tooling loaded on a trailer"),
  },
  {
    title: "Production Line Equipment",
    category: "Manufacturing",
    text: "Conveyor and line equipment for a plant relocation. Example entry — replace with a real project.",
    photo: photo("Project photo: line equipment", "Production line equipment ready for transport"),
  },
];

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/fleet", label: "Fleet" },
  { href: "/industries", label: "Industries" },
  { href: "/contact", label: "Contact" },
] as const;

export const cargoTypes = [
  ...services.map((s) => s.title),
  "Other / not sure",
];
