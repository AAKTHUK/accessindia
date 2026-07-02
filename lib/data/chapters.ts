// Demo dataset. Chapter numbers and headings follow the public Harmonized
// System nomenclature. Tariff-line counts and coverage figures are
// illustrative sample values, not a verified extract of the Indian Customs
// Tariff. Chapter 77 is reserved in the HS and therefore absent.

export type Chapter = {
  num: string;          // "01" … "98"
  slug: string;
  title: string;
  lines: number;        // sample tariff-line count
  qco: number;          // sample count of lines under a BIS QCO
  std: number;          // sample count of mapped Indian Standards
  keywords: string[];
  note?: string;        // regulatory colour for the detail page
};

export type SampleLine = {
  code: string;
  desc: string;
  regime: string;       // BIS-ISI | BIS-CRS | CDSCO | FSSAI | BEE | WPC | EPR | None
  order: string;        // instrument that makes it mandatory
  standards: string[];
  note: string;
};

export const chapters: Chapter[] = [
  { num: "01", slug: "chapter-01-live-animals", title: "Live animals", lines: 44, qco: 0, std: 0, keywords: ["animals", "livestock"] },
  { num: "02", slug: "chapter-02-meat", title: "Meat and edible meat offal", lines: 68, qco: 0, std: 0, keywords: ["meat"] },
  { num: "03", slug: "chapter-03-fish", title: "Fish, crustaceans and other aquatic invertebrates", lines: 300, qco: 0, std: 0, keywords: ["fish", "seafood", "shrimp"] },
  { num: "04", slug: "chapter-04-dairy", title: "Dairy produce; birds' eggs; natural honey", lines: 52, qco: 0, std: 5, keywords: ["dairy", "milk", "cheese", "honey", "eggs"], note: "Dairy and honey imports clear through FSSAI's Food Import Clearance System (FICS) at the port; several lines also need a DGFT sanitary import permit." },
  { num: "05", slug: "chapter-05-animal-origin", title: "Products of animal origin, not elsewhere specified", lines: 66, qco: 0, std: 0, keywords: ["animal products"] },
  { num: "06", slug: "chapter-06-live-plants", title: "Live trees and other plants; cut flowers", lines: 25, qco: 0, std: 0, keywords: ["plants", "flowers"] },
  { num: "07", slug: "chapter-07-vegetables", title: "Edible vegetables and certain roots and tubers", lines: 100, qco: 0, std: 0, keywords: ["vegetables"] },
  { num: "08", slug: "chapter-08-fruit-nuts", title: "Edible fruit and nuts; peel of citrus fruit", lines: 110, qco: 0, std: 0, keywords: ["fruit", "nuts", "almonds"] },
  { num: "09", slug: "chapter-09-coffee-tea-spices", title: "Coffee, tea, maté and spices", lines: 138, qco: 0, std: 1, keywords: ["coffee", "tea", "spices"] },
  { num: "10", slug: "chapter-10-cereals", title: "Cereals", lines: 56, qco: 0, std: 0, keywords: ["cereals", "wheat", "rice"] },
  { num: "11", slug: "chapter-11-milling", title: "Products of the milling industry; malt; starches", lines: 38, qco: 0, std: 0, keywords: ["flour", "malt", "starch"] },
  { num: "12", slug: "chapter-12-oil-seeds", title: "Oil seeds and oleaginous fruits; industrial plants", lines: 112, qco: 0, std: 0, keywords: ["seeds", "soybean"] },
  { num: "13", slug: "chapter-13-gums-resins", title: "Lac; gums, resins and other vegetable extracts", lines: 48, qco: 0, std: 0, keywords: ["gum", "resin"] },
  { num: "14", slug: "chapter-14-plaiting-materials", title: "Vegetable plaiting materials", lines: 14, qco: 0, std: 0, keywords: ["bamboo", "rattan"] },
  { num: "15", slug: "chapter-15-fats-oils", title: "Animal or vegetable fats and oils; edible fats", lines: 122, qco: 0, std: 0, keywords: ["oil", "palm oil", "edible oil"], note: "Edible oils are FSSAI-regulated at import and periodically subject to DGFT import-policy conditions on refined grades." },
  { num: "16", slug: "chapter-16-meat-fish-preparations", title: "Preparations of meat, fish or crustaceans", lines: 46, qco: 0, std: 0, keywords: ["canned fish"] },
  { num: "17", slug: "chapter-17-sugars", title: "Sugars and sugar confectionery", lines: 40, qco: 0, std: 0, keywords: ["sugar", "confectionery"] },
  { num: "18", slug: "chapter-18-cocoa", title: "Cocoa and cocoa preparations", lines: 16, qco: 0, std: 0, keywords: ["cocoa", "chocolate"] },
  { num: "19", slug: "chapter-19-cereal-preparations", title: "Preparations of cereals, flour, starch or milk", lines: 34, qco: 0, std: 4, keywords: ["biscuits", "pasta", "infant food"], note: "Infant foods and cereal preparations route through FSSAI FICS; infant milk substitutes carry additional labelling obligations under the IMS Act." },
  { num: "20", slug: "chapter-20-vegetable-preparations", title: "Preparations of vegetables, fruit or nuts", lines: 74, qco: 0, std: 0, keywords: ["juice", "jam"] },
  { num: "21", slug: "chapter-21-edible-preparations", title: "Miscellaneous edible preparations", lines: 42, qco: 0, std: 0, keywords: ["sauces", "supplements", "coffee mix"] },
  { num: "22", slug: "chapter-22-beverages", title: "Beverages, spirits and vinegar", lines: 64, qco: 0, std: 2, keywords: ["water", "wine", "whisky", "beverages"] },
  { num: "23", slug: "chapter-23-food-residues", title: "Residues from food industries; animal fodder", lines: 64, qco: 2, std: 1, keywords: ["fodder", "feed"] },
  { num: "24", slug: "chapter-24-tobacco", title: "Tobacco and manufactured tobacco substitutes", lines: 50, qco: 0, std: 0, keywords: ["tobacco", "cigarettes"] },
  { num: "25", slug: "chapter-25-salt-stone-cement", title: "Salt; sulphur; earths and stone; lime and cement", lines: 168, qco: 9, std: 14, keywords: ["cement", "gypsum", "salt", "marble"], note: "Cement is one of India's oldest mandatory-certification products: imported cement must carry the ISI mark under the Cement (Quality Control) Order before it can be sold." },
  { num: "26", slug: "chapter-26-ores", title: "Ores, slag and ash", lines: 72, qco: 0, std: 0, keywords: ["ore", "iron ore"] },
  { num: "27", slug: "chapter-27-mineral-fuels", title: "Mineral fuels, mineral oils and products of their distillation", lines: 115, qco: 3, std: 6, keywords: ["fuel", "coal", "petroleum", "lpg"] },
  { num: "28", slug: "chapter-28-inorganic-chemicals", title: "Inorganic chemicals; compounds of precious metals", lines: 320, qco: 14, std: 13, keywords: ["chemicals", "caustic soda", "acid"], note: "A growing list of inorganic chemicals (caustic soda, soda ash, calcium carbide, among others) is notified under chemical QCOs administered with DPIIT." },
  { num: "29", slug: "chapter-29-organic-chemicals", title: "Organic chemicals", lines: 1010, qco: 13, std: 8, keywords: ["organic chemicals", "solvents", "acetic acid"] },
  { num: "30", slug: "chapter-30-pharma", title: "Pharmaceutical products", lines: 220, qco: 0, std: 0, keywords: ["pharma", "medicines", "drugs"], note: "Pharmaceuticals bypass BIS entirely — imports are licensed by CDSCO under the Drugs and Cosmetics Act, with port-office NOCs at clearance." },
  { num: "31", slug: "chapter-31-fertilisers", title: "Fertilisers", lines: 30, qco: 4, std: 4, keywords: ["fertiliser", "urea"], note: "Fertiliser imports are controlled under the Fertiliser (Control) Order with FCO registration in addition to any BIS coverage." },
  { num: "32", slug: "chapter-32-dyes-paints", title: "Tanning or dyeing extracts; dyes, pigments, paints", lines: 330, qco: 0, std: 0, keywords: ["paint", "dye", "pigment", "ink"] },
  { num: "33", slug: "chapter-33-cosmetics", title: "Essential oils; perfumery, cosmetic or toilet preparations", lines: 120, qco: 0, std: 0, keywords: ["cosmetics", "perfume", "skincare", "shampoo", "makeup"], note: "Cosmetics require CDSCO import registration on Form COS-2 before customs clearance — a PGA regime frequently mistaken for BIS." },
  { num: "34", slug: "chapter-34-soaps", title: "Soaps, washing and lubricating preparations, waxes", lines: 56, qco: 0, std: 0, keywords: ["soap", "detergent", "lubricant"] },
  { num: "35", slug: "chapter-35-glues-enzymes", title: "Albuminoidal substances; glues; enzymes", lines: 36, qco: 0, std: 0, keywords: ["glue", "enzymes", "gelatin"] },
  { num: "36", slug: "chapter-36-explosives", title: "Explosives; pyrotechnic products; matches", lines: 22, qco: 0, std: 0, keywords: ["explosives", "fireworks", "matches"], note: "PESO licensing under the Explosives Act governs this chapter; imports need prior approval well before shipment." },
  { num: "37", slug: "chapter-37-photographic", title: "Photographic or cinematographic goods", lines: 96, qco: 0, std: 0, keywords: ["film", "photographic"] },
  { num: "38", slug: "chapter-38-misc-chemicals", title: "Miscellaneous chemical products", lines: 205, qco: 9, std: 4, keywords: ["chemical products", "additives", "biodiesel"] },
  { num: "39", slug: "chapter-39-plastics", title: "Plastics and articles thereof", lines: 415, qco: 31, std: 20, keywords: ["plastic", "pvc", "polymer", "pipes", "water tank"], note: "Polymer feedstocks and finished plastic products (PVC pipes, water tanks, feeding bottles) sit under separate QCOs; EPR registration under the Plastic Waste Management Rules applies to packaging imports." },
  { num: "40", slug: "chapter-40-rubber", title: "Rubber and articles thereof", lines: 162, qco: 52, std: 11, keywords: ["rubber", "tyres", "tires", "tubes", "gloves"], note: "New pneumatic tyres cannot be imported without BIS licensing of the overseas plant under the Pneumatic Tyres and Tubes QCO — one of the most enforcement-heavy regimes at ports." },
  { num: "41", slug: "chapter-41-hides-leather", title: "Raw hides and skins and leather", lines: 48, qco: 0, std: 0, keywords: ["leather", "hides"] },
  { num: "42", slug: "chapter-42-leather-articles", title: "Articles of leather; travel goods, handbags", lines: 60, qco: 3, std: 1, keywords: ["handbags", "wallets", "luggage"] },
  { num: "43", slug: "chapter-43-furskins", title: "Furskins and artificial fur", lines: 20, qco: 0, std: 0, keywords: ["fur"] },
  { num: "44", slug: "chapter-44-wood", title: "Wood and articles of wood; wood charcoal", lines: 250, qco: 76, std: 15, keywords: ["wood", "plywood", "mdf", "timber"], note: "Plywood, MDF and particle boards are notified under the Wood-Based Boards QCO; raw timber additionally needs plant-quarantine clearance." },
  { num: "45", slug: "chapter-45-cork", title: "Cork and articles of cork", lines: 10, qco: 0, std: 0, keywords: ["cork"] },
  { num: "46", slug: "chapter-46-basketware", title: "Manufactures of straw; basketware and wickerwork", lines: 12, qco: 0, std: 0, keywords: ["basket", "wicker"] },
  { num: "47", slug: "chapter-47-pulp", title: "Pulp of wood; recovered paper or paperboard", lines: 20, qco: 0, std: 0, keywords: ["pulp", "waste paper"] },
  { num: "48", slug: "chapter-48-paper", title: "Paper and paperboard; articles of paper pulp", lines: 210, qco: 7, std: 4, keywords: ["paper", "paperboard", "tissue"] },
  { num: "49", slug: "chapter-49-printed-books", title: "Printed books, newspapers and pictures", lines: 32, qco: 0, std: 0, keywords: ["books", "printed"] },
  { num: "50", slug: "chapter-50-silk", title: "Silk", lines: 28, qco: 0, std: 0, keywords: ["silk"] },
  { num: "51", slug: "chapter-51-wool", title: "Wool, fine or coarse animal hair", lines: 100, qco: 0, std: 0, keywords: ["wool"] },
  { num: "52", slug: "chapter-52-cotton", title: "Cotton", lines: 420, qco: 10, std: 1, keywords: ["cotton", "yarn", "fabric"] },
  { num: "53", slug: "chapter-53-vegetable-fibres", title: "Other vegetable textile fibres; paper yarn", lines: 60, qco: 0, std: 0, keywords: ["jute", "flax"] },
  { num: "54", slug: "chapter-54-man-made-filaments", title: "Man-made filaments", lines: 240, qco: 0, std: 1, keywords: ["polyester", "filament", "nylon"], note: "Upstream polyester lines (PTA, MEG, fibre grades) have moved in and out of QCO coverage — verify the current notification before contracting." },
  { num: "55", slug: "chapter-55-staple-fibres", title: "Man-made staple fibres", lines: 210, qco: 0, std: 5, keywords: ["viscose", "staple fibre"] },
  { num: "56", slug: "chapter-56-nonwovens-cordage", title: "Wadding, felt and nonwovens; twine, cordage, ropes", lines: 54, qco: 20, std: 24, keywords: ["nonwoven", "geotextile", "rope"], note: "Technical textiles — geotextiles, protective textiles, agrotextiles — are covered by a rolling series of QCOs issued with the Ministry of Textiles." },
  { num: "57", slug: "chapter-57-carpets", title: "Carpets and other textile floor coverings", lines: 90, qco: 5, std: 2, keywords: ["carpet", "rugs"] },
  { num: "58", slug: "chapter-58-special-woven", title: "Special woven fabrics; lace; tapestries", lines: 82, qco: 2, std: 2, keywords: ["lace", "velvet"] },
  { num: "59", slug: "chapter-59-coated-textiles", title: "Impregnated, coated or laminated textile fabrics", lines: 70, qco: 4, std: 10, keywords: ["coated fabric", "tarpaulin"] },
  { num: "60", slug: "chapter-60-knitted-fabrics", title: "Knitted or crocheted fabrics", lines: 46, qco: 2, std: 2, keywords: ["knitted fabric"] },
  { num: "61", slug: "chapter-61-knitted-apparel", title: "Apparel and clothing accessories, knitted", lines: 188, qco: 9, std: 3, keywords: ["t-shirt", "knitwear", "apparel"] },
  { num: "62", slug: "chapter-62-woven-apparel", title: "Apparel and clothing accessories, not knitted", lines: 252, qco: 17, std: 6, keywords: ["shirts", "trousers", "apparel", "garments"] },
  { num: "63", slug: "chapter-63-made-up-textiles", title: "Other made-up textile articles; sets; rags", lines: 114, qco: 34, std: 10, keywords: ["bedsheets", "towels", "bags"] },
  { num: "64", slug: "chapter-64-footwear", title: "Footwear, gaiters and the like; parts thereof", lines: 66, qco: 52, std: 19, keywords: ["footwear", "shoes", "sneakers", "boots", "sandals"], note: "Almost the entire chapter is under the footwear QCOs — every retail pair, imported or domestic, must be made in a BIS-licensed plant and carry the Standard Mark." },
  { num: "65", slug: "chapter-65-headgear", title: "Headgear and parts thereof", lines: 15, qco: 5, std: 3, keywords: ["helmets", "caps", "headgear"], note: "Two-wheeler helmets must conform to IS 4151 under the Helmets QCO; non-ISI helmets are seizable at retail as well as at the port." },
  { num: "66", slug: "chapter-66-umbrellas", title: "Umbrellas, walking-sticks and parts", lines: 8, qco: 0, std: 0, keywords: ["umbrella"] },
  { num: "67", slug: "chapter-67-feathers-flowers", title: "Prepared feathers; artificial flowers", lines: 14, qco: 0, std: 0, keywords: ["artificial flowers"] },
  { num: "68", slug: "chapter-68-stone-cement-articles", title: "Articles of stone, plaster, cement or mica", lines: 86, qco: 12, std: 12, keywords: ["tiles", "stone articles", "gypsum board"] },
  { num: "69", slug: "chapter-69-ceramics", title: "Ceramic products", lines: 62, qco: 0, std: 0, keywords: ["ceramic", "tiles", "sanitaryware"] },
  { num: "70", slug: "chapter-70-glass", title: "Glass and glassware", lines: 108, qco: 28, std: 9, keywords: ["glass", "safety glass", "mirrors", "bottles"], note: "Toughened and laminated safety glass for buildings and vehicles requires the ISI mark under the Safety Glass QCO." },
  { num: "71", slug: "chapter-71-precious", title: "Pearls, precious stones and precious metals", lines: 140, qco: 0, std: 0, keywords: ["gold", "diamonds", "jewellery"], note: "Hallmarking of gold jewellery is a BIS regime, but it binds the retailer, not the customs gate — import policy for bullion is DGFT/RBI territory." },
  { num: "72", slug: "chapter-72-iron-steel", title: "Iron and steel", lines: 520, qco: 470, std: 34, keywords: ["steel", "iron", "hr coil", "cr coil", "rebar", "billets"], note: "The Steel QCOs blanket most of this chapter: an overseas mill needs an FMCS licence per plant, per standard, before a single coil can ship. The Steel Import Monitoring System (SIMS) registration is additional." },
  { num: "73", slug: "chapter-73-steel-articles", title: "Articles of iron or steel", lines: 260, qco: 144, std: 60, keywords: ["pipes", "fasteners", "steel articles", "wire"] },
  { num: "74", slug: "chapter-74-copper", title: "Copper and articles thereof", lines: 94, qco: 24, std: 11, keywords: ["copper", "copper tubes"] },
  { num: "75", slug: "chapter-75-nickel", title: "Nickel and articles thereof", lines: 26, qco: 0, std: 0, keywords: ["nickel"] },
  { num: "76", slug: "chapter-76-aluminium", title: "Aluminium and articles thereof", lines: 96, qco: 58, std: 22, keywords: ["aluminium", "aluminum", "foil", "extrusions"], note: "Aluminium and aluminium-alloy products entered QCO coverage in recent notifications — transition dates differ by product form, so check the compliance date for your exact line." },
  { num: "78", slug: "chapter-78-lead", title: "Lead and articles thereof", lines: 16, qco: 0, std: 0, keywords: ["lead"] },
  { num: "79", slug: "chapter-79-zinc", title: "Zinc and articles thereof", lines: 20, qco: 0, std: 0, keywords: ["zinc"] },
  { num: "80", slug: "chapter-80-tin", title: "Tin and articles thereof", lines: 10, qco: 0, std: 0, keywords: ["tin"] },
  { num: "81", slug: "chapter-81-other-base-metals", title: "Other base metals; cermets", lines: 80, qco: 0, std: 0, keywords: ["titanium", "tungsten"] },
  { num: "82", slug: "chapter-82-tools-cutlery", title: "Tools, implements and cutlery of base metal", lines: 96, qco: 9, std: 9, keywords: ["tools", "cutlery", "blades"] },
  { num: "83", slug: "chapter-83-misc-base-metal", title: "Miscellaneous articles of base metal", lines: 60, qco: 18, std: 19, keywords: ["locks", "hinges", "fittings"] },
  { num: "84", slug: "chapter-84-machinery", title: "Machinery and mechanical appliances; parts", lines: 1075, qco: 130, std: 34, keywords: ["machinery", "pumps", "compressors", "air conditioner", "ac", "refrigerator", "laptop", "computer", "printer"], note: "The widest chapter in the tariff. Machinery QCOs, BEE star labelling for cooling appliances, and CRS for computing products all intersect here — classification drives everything." },
  { num: "85", slug: "chapter-85-electrical", title: "Electrical machinery and equipment; parts", lines: 628, qco: 230, std: 58, keywords: ["electronics", "mobile", "phone", "smartphone", "battery", "cables", "led", "tv", "television", "charger", "adapter", "camera", "solar", "router"], note: "Home of the Compulsory Registration Scheme (CRS): electronics register per model, per factory on self-declared test reports — a different animal from ISI licensing. Wireless products add WPC ETA on top." },
  { num: "86", slug: "chapter-86-railway", title: "Railway locomotives and rolling stock", lines: 40, qco: 0, std: 0, keywords: ["railway", "locomotive"] },
  { num: "87", slug: "chapter-87-vehicles", title: "Vehicles other than railway; parts and accessories", lines: 230, qco: 13, std: 4, keywords: ["cars", "vehicles", "auto parts", "ev", "motorcycle"], note: "Vehicles homologate through CMVR type-approval at ARAI/ICAT rather than BIS; specific components (tyres, safety glass, helmets for riders) carry their own QCOs." },
  { num: "88", slug: "chapter-88-aircraft", title: "Aircraft, spacecraft and parts thereof", lines: 30, qco: 0, std: 0, keywords: ["aircraft", "drones"], note: "Drones are governed by DGCA type-certification and import authorisation through DGFT — a policy area updated frequently." },
  { num: "89", slug: "chapter-89-ships", title: "Ships, boats and floating structures", lines: 30, qco: 0, std: 0, keywords: ["ships", "boats"] },
  { num: "90", slug: "chapter-90-instruments", title: "Optical, measuring, medical or surgical instruments", lines: 258, qco: 16, std: 11, keywords: ["medical devices", "instruments", "meters", "sensors", "thermometer"], note: "Medical devices are CDSCO territory: risk-classified licensing (MD-14/15) with an Authorised Indian Agent. Measuring instruments split between BIS and Legal Metrology approval." },
  { num: "91", slug: "chapter-91-clocks-watches", title: "Clocks and watches and parts thereof", lines: 62, qco: 8, std: 3, keywords: ["watches", "clocks", "smartwatch"] },
  { num: "92", slug: "chapter-92-musical-instruments", title: "Musical instruments; parts and accessories", lines: 18, qco: 0, std: 0, keywords: ["guitar", "piano", "musical"] },
  { num: "93", slug: "chapter-93-arms", title: "Arms and ammunition; parts and accessories", lines: 20, qco: 0, std: 0, keywords: ["arms", "ammunition"] },
  { num: "94", slug: "chapter-94-furniture-lighting", title: "Furniture; bedding, mattresses; luminaires", lines: 72, qco: 44, std: 25, keywords: ["furniture", "mattress", "lamps", "lighting", "chairs"], note: "Mattresses and an expanding list of furniture items are QCO-notified; LED luminaires in this chapter fall under CRS instead — the same shipment can straddle both schemes." },
  { num: "95", slug: "chapter-95-toys-sports", title: "Toys, games and sports requisites", lines: 60, qco: 6, std: 4, keywords: ["toys", "games", "sports", "puzzles", "dolls"], note: "The Toys QCO requires every factory — including each overseas supplier — to hold an ISI licence to IS 9873 / IS 15644. Sample testing at ports is routine." },
  { num: "96", slug: "chapter-96-misc-manufactures", title: "Miscellaneous manufactured articles", lines: 98, qco: 12, std: 7, keywords: ["pens", "lighters", "brushes", "buttons"] },
  { num: "97", slug: "chapter-97-art", title: "Works of art, collectors' pieces and antiques", lines: 24, qco: 0, std: 0, keywords: ["art", "antiques", "paintings"] },
  { num: "98", slug: "chapter-98-project-imports", title: "Project imports; laboratory chemicals; baggage", lines: 20, qco: 0, std: 0, keywords: ["project imports", "baggage"] },
];

export const sampleLines: Record<string, SampleLine[]> = {
  "02": [
    { code: "0201 10", desc: "Beef carcasses, fresh or chilled", regime: "FSSAI", order: "Food Safety and Standards Act, 2006", standards: ["FSSAI Import Regulations"], note: "Import permit from FSSAI mandatory; beef imports are restricted — check DGFT policy before contracting." },
    { code: "0207 12", desc: "Frozen whole chickens", regime: "FSSAI", order: "FSSAI Import Regulations", standards: ["Food Safety Standards (Import) Regulations"], note: "Phytosanitary certificate and country-of-origin declaration required at each consignment." },
  ],
  "03": [
    { code: "0302 13", desc: "Atlantic salmon, fresh or chilled", regime: "FSSAI", order: "FSSAI Import Regulations", standards: ["Food Safety Standards (Import) Regulations"], note: "Health certificate from the exporting country's competent authority is mandatory; cold-chain audit at port." },
    { code: "0306 17", desc: "Shrimps and prawns, frozen", regime: "FSSAI", order: "FSSAI Import Regulations", standards: ["Food Safety Standards (Import) Regulations"], note: "Antibiotic residue testing (chloramphenicol, nitrofurans) required at port of entry." },
  ],
  "07": [
    { code: "0701 90", desc: "Potatoes, fresh or chilled", regime: "PQ + FSSAI", order: "Plant Quarantine Order, 2003", standards: ["PQ Regulations"], note: "Import permit from NPPO required; fumigation certificate and pest risk assessment mandatory." },
  ],
  "09": [
    { code: "0901 11", desc: "Coffee, not roasted, not decaffeinated", regime: "FSSAI + PQ", order: "FSSAI Import + Plant Quarantine", standards: ["Food Safety Standards"], note: "Dual clearance needed — FSSAI health certificate and PQ phytosanitary check at port." },
    { code: "0902 10", desc: "Green tea, not fermented", regime: "FSSAI", order: "FSSAI Import Regulations", standards: ["Food Safety Standards (Import) Regulations"], note: "Pesticide residue limits enforced under FSSAI; country-specific maximum residue levels apply." },
  ],
  "10": [
    { code: "1001 19", desc: "Wheat other than durum, bulk", regime: "FSSAI + DGFT", order: "FSSAI Import + DGFT Import Policy", standards: ["Food Safety Standards"], note: "State trading enterprise canalization applies for bulk imports; private importers need STE route." },
    { code: "1006 30", desc: "Semi-milled or wholly milled rice", regime: "FSSAI + DGFT", order: "FSSAI Import + canalized item", standards: ["Food Safety Standards"], note: "Non-basmati rice imports heavily regulated; check current DGFT notifications before shipment." },
  ],
  "17": [
    { code: "1701 14", desc: "Raw cane sugar", regime: "FSSAI + DGFT", order: "FSSAI + Canalized Import Policy", standards: ["Food Safety Standards (Sugar)"], note: "Import duty varies with global price band; TRQ mechanism applies in certain years." },
    { code: "1704 90", desc: "Sugar confectionery without cocoa", regime: "FSSAI", order: "FSSAI Import Regulations", standards: ["Food Safety Standards (Import) Regulations"], note: "Shelf life minimum 60% remaining at import; Hindi labelling on retail packs mandatory." },
  ],
  "21": [
    { code: "2106 90", desc: "Food preparations not elsewhere specified", regime: "FSSAI", order: "FSSAI Import Regulations", standards: ["Food Safety Standards (Import) Regulations"], note: "Broad category — classification drives the applicable standard; mis-declared lines are common." },
  ],
  "22": [
    { code: "2204 21", desc: "Wine in containers not exceeding 2 litres", regime: "FSSAI + State Excise", order: "FSSAI Import + State Excise Act", standards: ["Food Safety Standards (Alcoholic Beverages)"], note: "Federal import clearance plus state excise licence per destination state; English labelling required." },
    { code: "2208 30", desc: "Whiskies", regime: "FSSAI + State Excise", order: "FSSAI Import + State Excise Act", standards: ["Food Safety Standards (Alcoholic Beverages)"], note: "High import duty (150%); age statement and country-of-origin mandatory on label." },
  ],
  "25": [
    { code: "2523 21", desc: "White Portland cement", regime: "BIS-ISI", order: "Cement (Quality Control) Order", standards: ["IS 8042"], note: "Same FMCS licensing route as OPC; separate licence needed for each cement type." },
    { code: "2523 29", desc: "Ordinary Portland cement (OPC)", regime: "BIS-ISI", order: "Cement (Quality Control) Order", standards: ["IS 269"], note: "Foreign plants license under FMCS; every bag must carry the Standard Mark." },
    { code: "2523 90", desc: "Other hydraulic cements (PPC, PSC)", regime: "BIS-ISI", order: "Cement (Quality Control) Order", standards: ["IS 1489 (PPC)", "IS 455 (PSC)"], note: "Portland Pozzolana and Portland Slag cements each have a separate IS number and FMCS scope." },
  ],
  "28": [
    { code: "2814 10", desc: "Anhydrous ammonia", regime: "PESO + DGFT", order: "Explosives Act / PESO regulations", standards: ["IS 1149"], note: "Hazardous chemical — import licence from DGFT and PESO approval for storage required." },
    { code: "2836 20", desc: "Disodium carbonate (soda ash)", regime: "BIS-ISI", order: "Soda Ash QCO", standards: ["IS 251"], note: "Light and dense grades covered; overseas plant requires FMCS licence." },
  ],
  "29": [
    { code: "2933 59", desc: "Compounds containing pyrimidine rings (APIs)", regime: "CDSCO + DGFT", order: "Drugs and Cosmetics Act", standards: ["IP/BP/USP pharmacopoeial standards"], note: "Active pharmaceutical ingredients require NOC from CDSCO; New Drug approval if not listed." },
    { code: "2941 10", desc: "Penicillins (bulk API)", regime: "CDSCO", order: "Drugs and Cosmetics Act, 1940", standards: ["Indian Pharmacopoeia (IP)"], note: "Schedule X API — import only through licensed manufacturers; end-use declaration mandatory." },
  ],
  "30": [
    { code: "3004 20", desc: "Medicaments containing antibiotics", regime: "CDSCO", order: "Drugs and Cosmetics Act, 1940", standards: ["IP / BP / USP"], note: "Import licence under Form 10; product must appear in Schedule K or have specific CDSCO approval." },
    { code: "3006 60", desc: "Chemical contraceptive preparations", regime: "CDSCO", order: "Drugs and Cosmetics Act, 1940", standards: ["IP / WHO standards"], note: "New Drug classification for products not previously approved in India; CDSCO dossier required." },
  ],
  "31": [
    { code: "3102 10", desc: "Urea, whether or not in aqueous solution", regime: "DGFT + Canalized", order: "DGFT Import Policy — Canalised", standards: ["IS 2473"], note: "Agricultural urea is canalized through designated agencies; private import requires STE route." },
    { code: "3105 20", desc: "Mineral or chemical fertilisers (NPK)", regime: "DGFT + FCO", order: "Fertiliser (Control) Order, 1985", standards: ["FCO specification grades"], note: "Registration under Fertiliser Control Order required; nutrient ratio must match FCO grade." },
  ],
  "32": [
    { code: "3208 10", desc: "Paints and varnishes, polyester-based", regime: "BIS-ISI", order: "Paints and Varnishes QCO", standards: ["IS 101 series"], note: "Ready-mixed paints under QCO; exterior grades have more stringent IS coverage than interior." },
  ],
  "38": [
    { code: "3808 91", desc: "Insecticides for retail sale or as preparations", regime: "CIB&RC + CPCB", order: "Insecticides Act, 1968", standards: ["CIB&RC registration"], note: "Registration from Central Insecticides Board mandatory; banned active ingredients list checked at import." },
  ],
  "39": [
    { code: "3917 23", desc: "Rigid PVC pipes", regime: "BIS-ISI", order: "PVC Pipes QCO", standards: ["IS 4985"], note: "Water-supply grades require ISI marking; verify the exact sub-heading against the gazette notification." },
    { code: "3924 10", desc: "Tableware and kitchenware of plastics", regime: "BIS-ISI", order: "Plastic Goods QCO", standards: ["IS 7634"], note: "Food-contact plastics covered; FSSAI migration limits also apply to imported kitchenware." },
    { code: "3926 90", desc: "Other articles of plastics", regime: "BIS-ISI (selected)", order: "Plastic Goods QCO (selective)", standards: ["IS 14333", "IS 12235"], note: "QCO applicability depends on end-use — check specific gazette notification for your sub-heading." },
  ],
  "40": [
    { code: "4011 10", desc: "New pneumatic tyres, passenger cars", regime: "BIS-ISI", order: "Pneumatic Tyres and Tubes QCO", standards: ["IS 15633 series"], note: "FMCS licence per plant, per size range; radial and cross-ply covered under different IS numbers." },
    { code: "4011 40", desc: "New pneumatic tyres, motorcycles", regime: "BIS-ISI", order: "Pneumatic Tyres and Tubes QCO", standards: ["IS 15627"], note: "Enforcement-heavy line; unlicensed consignments face seizure at port, not just detention." },
    { code: "4016 10", desc: "Articles of cellular rubber (gaskets, seals)", regime: "No QCO", order: "No mandatory BIS certification", standards: ["Buyer spec / OEM standard"], note: "No QCO as of demo date; check DGFT import policy for any restricted sub-headings." },
  ],
  "44": [
    { code: "4407 10", desc: "Coniferous wood, sawn lengthwise", regime: "PQ + DGFT", order: "Plant Quarantine Order, 2003", standards: ["ISPM 15 (wood packaging)"], note: "Phytosanitary certificate and heat treatment (ISPM 15) for all wood packaging mandatory." },
    { code: "4412 33", desc: "Plywood with outer ply of tropical wood", regime: "BIS-ISI", order: "Plywood QCO", standards: ["IS 303", "IS 710"], note: "BWP and BWR grades both covered; overseas mills require FMCS licence per plant." },
    { code: "4418 20", desc: "Doors and frames of wood", regime: "BIS-ISI", order: "Wood-based Panel Products QCO (selected)", standards: ["IS 2202"], note: "Flush doors under QCO; solid wood panel doors — check current gazette coverage." },
  ],
  "48": [
    { code: "4802 56", desc: "Uncoated writing and printing paper, ≤ 40 g/m²", regime: "BIS-ISI (selected)", order: "Paper and Paper Products QCO", standards: ["IS 1848"], note: "Bond and copier paper grades are notified; newsprint and tissue follow separate treatment." },
    { code: "4818 10", desc: "Toilet paper", regime: "BIS-ISI", order: "Paper and Paper Products QCO", standards: ["IS 6649"], note: "Hygiene grades require ISI marking; wet-strength tissue tested for ply separation at port." },
  ],
  "54": [
    { code: "5402 11", desc: "High-tenacity yarn of nylon", regime: "BIS-ISI (selected)", order: "Textile Yarn QCO (selected lines)", standards: ["IS 1420"], note: "Industrial grades notified; apparel grades check DGFT restricted list before importing." },
  ],
  "64": [
    { code: "6401 10", desc: "Waterproof footwear, outer sole of rubber or plastics", regime: "BIS-ISI", order: "Footwear (Quality Control) Order", standards: ["IS 5557"], note: "Safety footwear grades have additional IS requirements; industrial boots carry EN-equivalent markings." },
    { code: "6403 99", desc: "Leather footwear, outer soles of rubber or plastics", regime: "BIS-ISI", order: "Footwear QCOs (leather and other)", standards: ["IS 15298 (Pt 2)"], note: "Retail footwear: manufacturing plant must be licensed — brand ownership alone is insufficient." },
    { code: "6404 11", desc: "Sports footwear with outer soles of rubber or plastics", regime: "BIS-ISI", order: "Footwear (Quality Control) Order", standards: ["IS 15298 series"], note: "Athletic and casual sport shoes both covered; sub-brand licensing is not acceptable to BIS." },
  ],
  "65": [
    { code: "6506 10", desc: "Protective helmets for two-wheeler riders", regime: "BIS-ISI", order: "Helmets for Riders of Two-Wheelers QCO", standards: ["IS 4151"], note: "Non-ISI helmets are prohibited for sale; consignments without licence are refused port clearance." },
    { code: "6506 99", desc: "Industrial safety helmets", regime: "BIS-ISI", order: "Industrial Safety Helmets QCO", standards: ["IS 2925"], note: "Construction-site hard hats covered; overseas plant needs FMCS licence." },
  ],
  "70": [
    { code: "7007 19", desc: "Toughened (tempered) safety glass", regime: "BIS-ISI", order: "Safety Glass QCO", standards: ["IS 2553 (Pt 1)"], note: "Architectural and automotive grades split across sub-headings; both notified under QCO." },
    { code: "7007 29", desc: "Laminated safety glass", regime: "BIS-ISI", order: "Safety Glass QCO", standards: ["IS 2553 (Pt 2)"], note: "Windscreen and building-facade grades both covered under this standard." },
    { code: "7010 90", desc: "Carboys, bottles, jars of glass", regime: "BIS-ISI (food contact)", order: "Glass Containers QCO", standards: ["IS 1392"], note: "Food-grade glass containers; migration testing for heavy metals applies at FSSAI level." },
  ],
  "72": [
    { code: "7208 39", desc: "Hot-rolled coil (HRC), thickness < 3 mm", regime: "BIS-ISI", order: "Steel and Steel Products QCO", standards: ["IS 2062"], note: "SIMS registration required before shipment; FMCS licence per overseas mill, per standard." },
    { code: "7209 17", desc: "Cold-rolled flat-rolled steel, width ≥ 600 mm", regime: "BIS-ISI", order: "Steel and Steel Products QCO", standards: ["IS 513"], note: "CRC grades for automotive stamping heavily monitored; mill test certificates cross-checked." },
    { code: "7214 20", desc: "TMT reinforcement bars", regime: "BIS-ISI", order: "Steel and Steel Products QCO", standards: ["IS 1786"], note: "Most-audited steel line; mill test certificates cross-checked against FMCS licence scope." },
    { code: "7219 14", desc: "Stainless steel flat-rolled products, hot-rolled", regime: "BIS-ISI", order: "Steel and Steel Products QCO", standards: ["IS 6911"], note: "Grades 304 and 316 notified; surface finish and dimensional tolerances checked at port." },
  ],
  "73": [
    { code: "7301 10", desc: "Sheet piling of iron or steel", regime: "BIS-ISI", order: "Steel Structures QCO", standards: ["IS 2314"], note: "Infrastructure-grade steel; BIS marking required at overseas rolling mill." },
    { code: "7318 15", desc: "Screws and bolts of iron or steel", regime: "BIS-ISI", order: "Fasteners QCO", standards: ["IS 1367 series"], note: "Structural fasteners (Grade 8.8 and above) notified; hex bolts and anchor bolts both covered." },
  ],
  "76": [
    { code: "7604 10", desc: "Aluminium bars, rods and profiles", regime: "BIS-ISI", order: "Aluminium Alloy Products QCO", standards: ["IS 733", "IS 739"], note: "Wrought aluminium alloys in building-grade profiles; extruded sections require ISI marking." },
    { code: "7610 10", desc: "Aluminium doors, windows, frames", regime: "BIS-ISI", order: "Aluminium Building Products QCO", standards: ["IS 1948"], note: "Architectural-grade fenestration; overseas fabricator must hold FMCS licence." },
  ],
  "84": [
    { code: "8408 20", desc: "Compression-ignition engines for vehicles", regime: "CMVR + BIS", order: "CMVR Type Approval", standards: ["AIS-137 (BS-VI emission norms)"], note: "Engine type-approval from ARAI or iCAT required before import; BS-VI compliance mandatory." },
    { code: "8415 10", desc: "Split air conditioners (residential)", regime: "BIS-ISI + BEE", order: "Air Conditioner QCO + BEE Star Labelling", standards: ["IS 1391 (Pt 1)"], note: "Two regulators, two timelines — BEE label registration runs parallel to BIS ISI licence." },
    { code: "8450 11", desc: "Household washing machines, capacity ≤ 10 kg", regime: "BIS-ISI + BEE", order: "Washing Machine QCO + BEE", standards: ["IS 302 (Pt 2/Sec 7)"], note: "BEE 5-star rating mandatory for retail; BIS registration required at overseas factory." },
    { code: "8471 30", desc: "Laptops and portable computers", regime: "BIS-CRS", order: "Electronics & IT Goods (CRS) Order", standards: ["IS 13252 (Pt 1)"], note: "Model-level CRS registration; DGFT import-authorisation for second-hand IT hardware also applies." },
    { code: "8481 20", desc: "Valves for oleohydraulic or pneumatic transmissions", regime: "BIS-ISI (selected)", order: "Pressure Vessels & Valves QCO", standards: ["IS 4819"], note: "Industrial safety valves notified; hydraulic cartridge valves — check sub-heading before filing." },
  ],
  "85": [
    { code: "8504 40", desc: "Static converters (inverters, UPS)", regime: "BIS-CRS", order: "Electronics & IT Goods (CRS) Order", standards: ["IS 16242 (Pt 1)"], note: "Solar inverters and UPS systems both notified; capacity thresholds determine exact standard." },
    { code: "8507 60", desc: "Lithium-ion batteries and packs", regime: "BIS-CRS", order: "Electronics & IT Goods (CRS) Order", standards: ["IS 16046 (Pt 2)"], note: "Cell and pack register separately; UN 38.3 transport testing is additional, not a substitute." },
    { code: "8517 13", desc: "Smartphones", regime: "BIS-CRS + WPC", order: "Electronics & IT Goods (CRS) Order", standards: ["IS 13252 (Pt 1)"], note: "CRS registration per model + WPC ETA for radio interfaces (now largely self-declared)." },
    { code: "8517 62", desc: "Base stations (telecom)", regime: "BIS-CRS + WPC", order: "Electronics & IT Goods (CRS) Order + WPC", standards: ["IS 13252 (Pt 1)"], note: "Telecom network equipment requires WPC spectrum clearance in addition to CRS registration." },
    { code: "8528 72", desc: "Colour television receivers and monitors", regime: "BIS-CRS", order: "Electronics & IT Goods (CRS) Order", standards: ["IS 616"], note: "Model-level CRS; panel size and technology (LCD, OLED) do not change the registration requirement." },
    { code: "8539 52", desc: "LED lamps", regime: "BIS-CRS", order: "Electronics & IT Goods (CRS) Order", standards: ["IS 16102 (Pt 1)"], note: "Luminaires vs lamps classify differently — CRS scope follows the standard, not the marketing name." },
    { code: "8541 43", desc: "Crystalline-silicon PV modules", regime: "BIS-CRS + ALMM", order: "Solar PV (CRS) Order + MNRE ALMM", standards: ["IS 14286"], note: "ALMM listing is the practical gate for utility projects, on top of BIS CRS registration." },
    { code: "8544 49", desc: "Insulated cables and wires", regime: "BIS-ISI", order: "Cables QCO", standards: ["IS 694", "IS 1554"], note: "ISI licensing at the cable plant; voltage class and conductor material determine the exact standard." },
  ],
  "86": [
    { code: "8607 19", desc: "Axles and wheels for railway rolling stock", regime: "RDSO + BIS", order: "RDSO Approval + BIS QCO", standards: ["IS 1220"], note: "Railway safety items require RDSO type-approval before BIS marking; dual-agency process." },
  ],
  "87": [
    { code: "8703 23", desc: "Passenger motor vehicles, engine 1000–1500 cc", regime: "CMVR + BIS", order: "CMVR Type Approval + AIS", standards: ["AIS-137 (BS-VI)", "AIS-145 (safety)"], note: "Full type-approval from ARAI or iCAT required; homologation can take 6–12 months for new models." },
    { code: "8708 99", desc: "Other parts and accessories for motor vehicles", regime: "BIS-ISI (selected)", order: "Automotive Parts QCOs (selective)", standards: ["IS 1929", "IS 2742"], note: "Critical safety parts (brakes, steering) notified; non-safety parts generally free to import." },
    { code: "8711 20", desc: "Motorcycles, engine 50–250 cc", regime: "CMVR + BIS", order: "CMVR Type Approval", standards: ["AIS-137 (BS-VI emission norms)"], note: "Two-wheelers need ARAI homologation; CBU imports attract 100% basic customs duty." },
  ],
  "90": [
    { code: "9006 53", desc: "Digital cameras (photographic)", regime: "BIS-CRS", order: "Electronics & IT Goods (CRS) Order", standards: ["IS 13252 (Pt 1)"], note: "Camera bodies with electronic imaging sensors notified under CRS; check professional-grade exemption." },
    { code: "9018 11", desc: "Electrocardiographs (ECG machines)", regime: "CDSCO", order: "Medical Device Rules, 2017", standards: ["IEC 60601-2-25 / IS equivalent"], note: "Class B medical device; import licence MD-15 from CDSCO through an Authorised Indian Agent." },
    { code: "9018 90", desc: "Medical devices (general)", regime: "CDSCO", order: "Medical Device Rules, 2017", standards: ["Risk-class based (A–D)"], note: "Import licence through Form MD-15; BIS does not apply to most regulated medical devices." },
    { code: "9026 10", desc: "Instruments for measuring flow of liquids", regime: "Legal Metrology", order: "Legal Metrology (Packaged Commodities) Rules", standards: ["IS 13485 (flow meters)"], note: "Trade meters require Legal Metrology approval; industrial meters — check if OIML certification accepted." },
  ],
  "94": [
    { code: "9401 61", desc: "Upholstered seats for domestic use", regime: "BIS-ISI (selected)", order: "Furniture QCO (selected lines)", standards: ["IS 4899"], note: "Upholstered furniture with foam: flammability requirements apply under the furniture QCO." },
    { code: "9403 20", desc: "Metal furniture, other", regime: "BIS-ISI", order: "Furniture QCO", standards: ["IS 4899 series"], note: "Office furniture and storage systems; steel grades must comply with IS 513 / IS 2062 at source." },
    { code: "9405 11", desc: "Chandeliers and ceiling luminaires", regime: "BIS-CRS", order: "Electronics & IT Goods (CRS) Order (luminaires)", standards: ["IS 10322 (Pt 5/Sec 1)"], note: "LED luminaires notified under CRS; conventional fluorescent fittings follow ISI route." },
  ],
  "95": [
    { code: "9503 00", desc: "Toys (non-electric and electric)", regime: "BIS-ISI", order: "Toys (Quality Control) Order", standards: ["IS 9873 series", "IS 15644"], note: "Each overseas factory needs its own ISI licence; port sampling is routine and rigorous." },
    { code: "9504 50", desc: "Video game consoles and machines", regime: "BIS-CRS", order: "Electronics & IT Goods (CRS) Order", standards: ["IS 13252 (Pt 1)"], note: "Gaming consoles treated as IT goods under CRS; handheld and stationary consoles both covered." },
    { code: "9506 91", desc: "Articles and equipment for general physical exercise", regime: "No QCO", order: "No mandatory BIS certification", standards: ["Buyer specification / CE equivalent"], note: "Gym equipment generally free import; electrical treadmills may attract BIS under appliances QCO." },
  ],
};

export function getChapter(slug: string) {
  return chapters.find((c) => c.slug === slug);
}

export const tariffTotals = {
  chapters: chapters.length,
  lines: chapters.reduce((a, c) => a + c.lines, 0),
  qco: chapters.reduce((a, c) => a + c.qco, 0),
  std: chapters.reduce((a, c) => a + c.std, 0),
  "01": [
    { code: "0101 21", desc: "Pure-bred breeding horses", regime: "DGFT + Animal Quarantine", order: "Prevention of Cruelty to Animals Act / DGFT Policy", standards: ["AQ Regulations"], note: "Import of live horses requires Animal Quarantine clearance and DGFT licence; race horses need FSSAI clearance too." },
    { code: "0106 19", desc: "Other live mammals (pets, zoo animals)", regime: "DGFT + CITES + AQ", order: "Wildlife Protection Act + CITES + DGFT", standards: ["AQ Regulations"], note: "CITES Appendix-listed species need export permit from origin country and DGFT import permission." },
  ],
  "04": [
    { code: "0401 10", desc: "Milk and cream, not concentrated, fat ≤ 1%", regime: "FSSAI", order: "Food Safety and Standards Act, 2006", standards: ["Food Safety Standards (Import) Regulations"], note: "FSSAI import clearance mandatory; shelf life checks and cold-chain compliance enforced at port." },
    { code: "0402 10", desc: "Milk powder, fat ≤ 1.5%", regime: "FSSAI + DGFT", order: "FSSAI Import + DGFT Policy", standards: ["IS 1165 (skimmed milk powder)"], note: "Skimmed milk powder imports subject to tariff-rate quotas in certain years; check current DGFT notification." },
    { code: "0406 10", desc: "Fresh (unripened) cheese", regime: "FSSAI", order: "FSSAI Import Regulations", standards: ["Food Safety Standards (Dairy)"], note: "Product-specific import clearance; origin country food safety certificate required per lot." },
  ],
  "05": [
    { code: "0502 10", desc: "Pigs', hogs' or boars' bristles and hair", regime: "DGFT", order: "DGFT Import Policy", standards: ["Buyer specification"], note: "Generally free import; import from countries with African Swine Fever outbreaks is restricted." },
    { code: "0508 00", desc: "Coral and similar materials, shells, unworked", regime: "CITES + DGFT", order: "Wildlife Protection Act + CITES", standards: ["CITES Appendix II"], note: "CITES Appendix II — export permit from country of origin and DGFT clearance required." },
  ],
  "06": [
    { code: "0601 10", desc: "Bulbs, tubers, tuberous roots, dormant", regime: "PQ", order: "Plant Quarantine Order, 2003", standards: ["ISPM 15 / PQ Regulations"], note: "Phytosanitary certificate from exporting country's NPPO mandatory; dormant planting material inspected at port." },
    { code: "0602 10", desc: "Unrooted cuttings and slips", regime: "PQ", order: "Plant Quarantine Order, 2003", standards: ["PQ Regulations"], note: "Import permit required; risk assessment done species by species; some genera on prohibited list." },
  ],
  "08": [
    { code: "0801 11", desc: "Desiccated coconuts", regime: "FSSAI + PQ", order: "FSSAI Import + PQ Order", standards: ["Food Safety Standards"], note: "Dual clearance: phytosanitary certificate and FSSAI health certificate required per shipment." },
    { code: "0805 10", desc: "Oranges, fresh or dried", regime: "FSSAI + PQ", order: "FSSAI Import + PQ Order", standards: ["Food Safety Standards (Import) Regulations"], note: "Maximum residue levels for pesticides enforced at Indian ports; PQ pest inspection at entry." },
    { code: "0808 10", desc: "Apples, fresh", regime: "FSSAI + PQ", order: "FSSAI Import + PQ Order", standards: ["Food Safety Standards (Import) Regulations"], note: "Fire blight and codling moth are key pest concerns; fumigation on arrival often required from certain origins." },
  ],
  "11": [
    { code: "1101 00", desc: "Wheat or meslin flour", regime: "FSSAI + DGFT", order: "FSSAI Import + DGFT Policy", standards: ["IS 1009 (wheat flour)"], note: "Import of wheat flour restricted — check DGFT current policy; FSSAI clearance mandatory." },
    { code: "1108 12", desc: "Maize (corn) starch", regime: "FSSAI", order: "FSSAI Import Regulations", standards: ["Food Safety Standards"], note: "Food-grade starch requires FSSAI import clearance; industrial-grade starch follows DGFT policy only." },
  ],
  "12": [
    { code: "1201 90", desc: "Soybeans, whether or not broken", regime: "FSSAI + PQ + DGFT", order: "FSSAI + PQ + GMO policy", standards: ["Food Safety Standards"], note: "GM soybean imports require GEAC approval; conventional soybeans need PQ and FSSAI clearance." },
    { code: "1211 90", desc: "Plants and parts used in pharmacy or perfumery", regime: "DGFT + AQ/PQ", order: "DGFT Policy + PQ Order", standards: ["Pharmacopoeia standards (where applicable)"], note: "Medicinal plant imports regulated under DGFT; endangered species need CITES documentation." },
  ],
  "13": [
    { code: "1301 10", desc: "Lac (shellac)", regime: "DGFT", order: "DGFT Import Policy", standards: ["IS 1168 (shellac)"], note: "Generally free import; mostly exported from India — check current export/import symmetry." },
    { code: "1302 19", desc: "Other vegetable saps and extracts", regime: "FSSAI / CDSCO", order: "Food Safety Act / Drugs & Cosmetics Act", standards: ["Applicable pharmacopoeia / food standards"], note: "Regulatory agency depends on end-use: food supplement (FSSAI), drug (CDSCO), cosmetic (CDSCO)." },
  ],
  "14": [
    { code: "1401 10", desc: "Bamboos", regime: "PQ + DGFT", order: "Plant Quarantine Order, 2003", standards: ["ISPM 15 / PQ Regulations"], note: "Phytosanitary certificate required; bamboo is a host for several quarantine pests." },
    { code: "1404 90", desc: "Other vegetable products not elsewhere specified", regime: "DGFT", order: "DGFT Import Policy", standards: ["Buyer specification"], note: "Free import for most lines; check if the specific material is a scheduled item under the WPA." },
  ],
  "15": [
    { code: "1507 10", desc: "Crude soya-bean oil", regime: "FSSAI + DGFT", order: "FSSAI Import + DGFT Policy", standards: ["FSSAI standards for edible oils"], note: "Edible-grade crude oils require FSSAI clearance; import duties adjusted periodically to protect domestic oilseeds." },
    { code: "1511 10", desc: "Crude palm oil", regime: "FSSAI + DGFT", order: "FSSAI Import + DGFT Policy", standards: ["FSSAI standards for edible oils"], note: "One of India's largest import categories; tariff rate and TRQ adjusted frequently — check before booking." },
    { code: "1516 20", desc: "Hydrogenated vegetable fats and oils (vanaspati)", regime: "FSSAI + BIS-ISI", order: "FSSAI Import + Vanaspati QCO", standards: ["IS 6340"], note: "Partially hydrogenated oils face trans-fat restrictions under FSSAI; ISI mark required on packed vanaspati." },
  ],
  "16": [
    { code: "1602 32", desc: "Prepared or preserved meat of poultry", regime: "FSSAI", order: "FSSAI Import Regulations", standards: ["Food Safety Standards (Import) Regulations"], note: "Halal / hygiene certificate from exporting country required; labelling in English mandatory on retail packs." },
    { code: "1604 14", desc: "Prepared tuna and skipjack", regime: "FSSAI", order: "FSSAI Import Regulations", standards: ["Food Safety Standards (Fish and Fish Products)"], note: "Histamine levels tested at port; country-of-origin certificate required for all canned fish." },
  ],
  "18": [
    { code: "1801 00", desc: "Cocoa beans, whole or broken, raw or roasted", regime: "FSSAI + PQ", order: "FSSAI Import + PQ Order", standards: ["Food Safety Standards"], note: "Phytosanitary certificate and FSSAI health certificate both required; fumigation on arrival may apply." },
    { code: "1806 32", desc: "Chocolate and cocoa preparations", regime: "FSSAI", order: "FSSAI Import Regulations", standards: ["Food Safety Standards (Chocolate)"], note: "Retail packs need English + Hindi bilingual labelling; shelf life minimum 60% at time of import." },
  ],
  "19": [
    { code: "1901 10", desc: "Preparations for infant use, retail sale", regime: "FSSAI + DGFT", order: "FSSAI (Infant Nutrition) + DGFT", standards: ["Food Safety Standards (Infant Nutrition)"], note: "Infant formula imports strictly regulated; brand registration with FSSAI required before import." },
    { code: "1905 31", desc: "Sweet biscuits", regime: "FSSAI", order: "FSSAI Import Regulations", standards: ["Food Safety Standards (Bakery Wares)"], note: "English + Hindi labelling mandatory; country-of-origin, allergen declaration, and nutritional info required." },
  ],
  "20": [
    { code: "2001 10", desc: "Cucumbers and gherkins, prepared or preserved in vinegar", regime: "FSSAI", order: "FSSAI Import Regulations", standards: ["Food Safety Standards (Import) Regulations"], note: "FSSAI import clearance per lot; acidity levels and preservative limits checked at port lab." },
    { code: "2009 11", desc: "Orange juice, frozen", regime: "FSSAI", order: "FSSAI Import Regulations", standards: ["Food Safety Standards (Fruit Juices)"], note: "Brix level and preservative content checked; no added colour permitted for 100% juice labelling." },
  ],
  "23": [
    { code: "2302 10", desc: "Bran, sharps of wheat", regime: "FSSAI + PQ", order: "FSSAI Import + PQ Order", standards: ["Food Safety Standards (Animal Feed)"], note: "PQ certificate for pest freedom; FSSAI clearance for food-grade bran used in human consumption." },
    { code: "2309 90", desc: "Other preparations used in animal feeding", regime: "FSSAI (animal feed)", order: "FSSAI (Feed Safety) + CIB&RC (if medicated)", standards: ["Feed Safety Standards"], note: "Medicated feeds require CIB&RC registration; plain feeds need FSSAI clearance and PQ certificate." },
  ],
  "24": [
    { code: "2401 10", desc: "Unstemmed or unstripped tobacco", regime: "DGFT + Canalized", order: "DGFT Import Policy — Restricted", standards: ["Tobacco Board Act regulations"], note: "Import restricted and canalized through Tobacco Board; private import requires specific DGFT licence." },
    { code: "2402 20", desc: "Cigarettes containing tobacco", regime: "DGFT + Canalized", order: "DGFT Import Policy — Restricted", standards: ["Cigarettes & Other Tobacco Products Act"], note: "Import only through licensed importers; pictorial health warnings mandatory under COTPA." },
  ],
  "26": [
    { code: "2601 11", desc: "Iron ores and concentrates, non-agglomerated", regime: "DGFT", order: "DGFT Import Policy", standards: ["IS 11690 (iron ore pellets)"], note: "Free import; but export is the main trade direction for Indian iron ore — check DGFT export policy." },
    { code: "2614 00", desc: "Titanium ores and concentrates (ilmenite)", regime: "DGFT + Atomic Minerals", order: "Atomic Minerals Directorate", standards: ["AMD regulations"], note: "Atomic Minerals Directorate oversight; import allowed under specific conditions — notify AMD." },
  ],
  "27": [
    { code: "2709 00", desc: "Petroleum oils, crude", regime: "DGFT + PESO + OISD", order: "DGFT + PESO + Oil Industry Safety Directorate", standards: ["OISD standards"], note: "Canalized through PSU refineries for direct import; PESO licence for port terminal storage mandatory." },
    { code: "2710 12", desc: "Aviation spirit (AVGAS)", regime: "DGFT + PESO + DGCA", order: "DGFT + PESO + DGCA requirements", standards: ["ASTM D910 / DEF STAN 91-090"], note: "DGCA oversight for aviation fuel; PESO licence for storage and handling; quality tested at uplift point." },
    { code: "2711 11", desc: "LNG (liquefied natural gas)", regime: "DGFT + PESO + PNGRB", order: "DGFT + PNGRB Regulations + PESO", standards: ["IS 15189 (LNG)"], note: "PNGRB regulates LNG terminals; PESO licence for storage; import via dedicated LNG terminals only." },
    { code: "2716 00", desc: "Electrical energy", regime: "Ministry of Power + CERC", order: "Electricity Act, 2003 + CERC Regulations", standards: ["CERC Grid Code"], note: "Import via designated cross-border interconnections; CERC approval for long-term import agreements." },
  ],
  "33": [
    { code: "3301 29", desc: "Essential oils other than of citrus fruit", regime: "FSSAI / CDSCO", order: "Food Safety Act / Drugs & Cosmetics Act", standards: ["Pharmacopoeia / FSSAI standards"], note: "Regulatory agency depends on end-use; food-flavour grade needs FSSAI, cosmetic-grade needs CDSCO." },
    { code: "3304 10", desc: "Lip make-up preparations", regime: "CDSCO", order: "Drugs and Cosmetics Act, 1940", standards: ["IS 6608 (lipstick)"], note: "Cosmetics import licence under Form 42 (D&C Act); registered importer must hold a valid licence." },
    { code: "3305 10", desc: "Shampoos", regime: "CDSCO", order: "Drugs and Cosmetics Act, 1940", standards: ["IS 6012 (shampoo)"], note: "All cosmetics need CDSCO import registration; labelling must include ingredients list in descending order." },
  ],
  "34": [
    { code: "3401 11", desc: "Soap for toilet use", regime: "BIS-ISI", order: "Soaps and Detergents QCO", standards: ["IS 286 (toilet soap)"], note: "ISI mark required; overseas manufacturer must hold FMCS licence; bath soaps and syndet bars both covered." },
    { code: "3402 20", desc: "Preparations for washing, retail packs", regime: "BIS-ISI", order: "Soaps and Detergents QCO", standards: ["IS 4955 (detergent powder)"], note: "Laundry detergents under QCO; phosphate content limits apply under BIS standard." },
  ],
  "35": [
    { code: "3501 10", desc: "Casein", regime: "FSSAI", order: "FSSAI Import Regulations", standards: ["Food Safety Standards (Dairy)"], note: "Food-grade casein requires FSSAI clearance; industrial-grade uses need FSSAI or CDSCO depending on application." },
    { code: "3506 10", desc: "Products suitable for use as glues or adhesives, retail", regime: "BIS-ISI (selected)", order: "Adhesives QCO (selected lines)", standards: ["IS 851"], note: "Phenolic and resorcinol adhesives notified; cyanoacrylate superglues — check current QCO coverage." },
  ],
  "36": [
    { code: "3601 00", desc: "Propellent powders", regime: "PESO + MHA + DGFT", order: "Explosives Act, 1884 + DGFT Restricted List", standards: ["PESO Explosives Rules"], note: "Highly restricted import; DGFT licence required; PESO approval for storage and handling mandatory." },
    { code: "3604 10", desc: "Fireworks", regime: "PESO + DGFT", order: "Explosives Act + DGFT Restricted", standards: ["IS 6903 (fireworks)"], note: "Fireworks import restricted; DGFT licence and PESO approval required; BIS standard applies to domestic sale." },
  ],
  "37": [
    { code: "3701 30", desc: "Photographic plates and film, flat, sensitized", regime: "DGFT", order: "DGFT Import Policy", standards: ["Buyer specification"], note: "Free import; specialist medical and industrial X-ray films may need AERB clearance if radiation-related." },
    { code: "3707 90", desc: "Chemical preparations for photographic use", regime: "DGFT + CPCB", order: "DGFT Policy + Hazardous Chemicals Rules", standards: ["MSDS compliance"], note: "Darkroom chemicals containing hazardous substances need CPCB notification and MSDS at customs." },
  ],
  "41": [
    { code: "4104 11", desc: "Full grain unsplit bovine leather", regime: "DGFT", order: "DGFT Import Policy", standards: ["IS 5676 (bovine leather)"], note: "Import of raw hides restricted for certain categories; finished leather generally free import." },
    { code: "4107 11", desc: "Full grain unsplit buffalo leather", regime: "DGFT", order: "DGFT Import Policy", standards: ["IS 5676"], note: "Check DGFT notification for current import policy; chrome-tanned leather imports face environmental scrutiny." },
  ],
  "42": [
    { code: "4202 11", desc: "Trunks, suitcases of leather", regime: "BIS-ISI (selected)", order: "Leather Goods QCO (selective)", standards: ["IS 12235 (luggage)"], note: "Quality marking under QCO for certain grades; high-value branded luggage check if category notified." },
    { code: "4203 10", desc: "Articles of apparel of leather", regime: "DGFT", order: "DGFT Import Policy", standards: ["Buyer specification"], note: "Generally free import; branded leather apparel check for applicable anti-dumping orders from certain origins." },
  ],
  "43": [
    { code: "4301 80", desc: "Other raw furskins", regime: "CITES + DGFT + WPA", order: "Wildlife Protection Act + CITES + DGFT", standards: ["CITES documentation"], note: "CITES Appendix I and II species strictly regulated; import permit from MOEFCC required." },
  ],
  "45": [
    { code: "4501 90", desc: "Natural cork, other than raw", regime: "DGFT", order: "DGFT Import Policy", standards: ["Buyer specification"], note: "Free import; processed cork blocks and sheets used in insulation and wine-stopper industries." },
  ],
  "46": [
    { code: "4601 21", desc: "Mats and matting of vegetable material", regime: "DGFT", order: "DGFT Import Policy", standards: ["Buyer specification"], note: "Coir and jute-based mats: India is a major producer — imports face competition-policy scrutiny." },
  ],
  "47": [
    { code: "4702 00", desc: "Chemical wood pulp, dissolving grades", regime: "DGFT + CPCB", order: "DGFT Import Policy + Forest Clearance", standards: ["Buyer specification"], note: "Environmental clearance may be needed for large volumes; check DGFT OGL status for wood pulp." },
    { code: "4707 10", desc: "Recovered (waste and scrap) paper of unbleached kraft", regime: "CPCB + DGFT", order: "Hazardous Waste Rules + DGFT", standards: ["CPCB Solid Waste (Management) Rules"], note: "Waste paper import allowed with CPCB pre-import approval; contamination limits strictly enforced." },
  ],
  "49": [
    { code: "4901 10", desc: "Printed books, in single sheets", regime: "DGFT", order: "DGFT Import Policy", standards: ["No BIS certification"], note: "Books are generally free import; copyright check under Copyright Act at customs for commercial lots." },
    { code: "4911 10", desc: "Trade advertising material, commercial catalogues", regime: "DGFT", order: "DGFT Import Policy", standards: ["No BIS certification"], note: "Printed promotional material free import; digital media on physical carriers check DGFT OGL policy." },
  ],
  "50": [
    { code: "5002 00", desc: "Raw silk (not thrown)", regime: "DGFT", order: "DGFT Import Policy", standards: ["IS 5 (raw silk)"], note: "Import duty applicable; Central Silk Board regulates quality of imported raw silk for blending." },
  ],
  "51": [
    { code: "5101 11", desc: "Greasy shorn wool, not carded or combed", regime: "PQ + DGFT", order: "DGFT Import Policy + PQ Order", standards: ["PQ Regulations (animal fibre)"], note: "Phytosanitary certificate required; anthrax-free certificate from exporting country mandatory." },
    { code: "5112 11", desc: "Woven fabric of combed wool, weight ≤ 200 g/m²", regime: "DGFT", order: "DGFT Import Policy", standards: ["IS 1390 (worsted fabric)"], note: "Generally free import; fine worsted suiting fabrics — check anti-dumping orders from major origins." },
  ],
  "52": [
    { code: "5201 00", desc: "Cotton, not carded or combed", regime: "DGFT + CPCB (pesticides)", order: "DGFT Import Policy", standards: ["IS 234 (cotton bales)"], note: "India imports ELS cotton; PQ certificate required; GM cotton check for GEAC compliance." },
    { code: "5208 11", desc: "Plain weave cotton fabric, weight ≤ 100 g/m²", regime: "DGFT", order: "DGFT Import Policy", standards: ["IS 1597 (cotton fabrics)"], note: "Textile fabrics generally free import; anti-dumping and safeguard duty orders from China apply to certain constructions." },
  ],
  "53": [
    { code: "5301 10", desc: "Flax, raw or retted", regime: "PQ + DGFT", order: "DGFT Import Policy + PQ Order", standards: ["PQ Regulations"], note: "Phytosanitary certificate required; flax fibre is an agriculture commodity subject to PQ checks." },
  ],
  "55": [
    { code: "5503 20", desc: "Polyester staple fibres, not carded or combed", regime: "DGFT", order: "DGFT Import Policy", standards: ["IS 13162 (polyester staple)"], note: "Anti-dumping duty orders from certain countries apply — verify current ADD orders before booking." },
    { code: "5516 14", desc: "Woven fabrics of artificial staple fibres, printed", regime: "DGFT", order: "DGFT Import Policy", standards: ["Buyer specification"], note: "Safeguard duty investigations have historically targeted viscose fabrics from certain origins." },
  ],
  "56": [
    { code: "5601 22", desc: "Wadding of synthetic fibres, other articles", regime: "DGFT", order: "DGFT Import Policy", standards: ["Buyer specification"], note: "Nonwoven wadding for stuffing and insulation; medical-grade wadding check CDSCO if for wound care." },
    { code: "5603 11", desc: "Nonwovens of man-made filaments, weight ≤ 25 g/m²", regime: "BIS-ISI (selected)", order: "Nonwovens QCO (selected lines)", standards: ["IS 6490 (nonwovens)"], note: "Geotextile grades and agricultural nonwovens may be notified; check current gazette for your application." },
  ],
  "57": [
    { code: "5701 10", desc: "Carpets and rugs of wool, knotted", regime: "DGFT", order: "DGFT Import Policy", standards: ["IS 287 (woollen carpets)"], note: "Handmade carpets: India is a major exporter; imports face stiff domestic-industry competition." },
    { code: "5703 20", desc: "Carpets and rugs of nylon, tufted", regime: "DGFT", order: "DGFT Import Policy", standards: ["IS 8963 (tufted carpets)"], note: "Generally free import; fire retardancy standards apply to carpets for commercial buildings." },
  ],
  "58": [
    { code: "5806 10", desc: "Narrow woven pile fabrics and chenille fabrics", regime: "DGFT", order: "DGFT Import Policy", standards: ["Buyer specification"], note: "Narrow fabrics for labels, trims and ribbons; country-of-origin marking required on retail packaging." },
  ],
  "59": [
    { code: "5902 10", desc: "Tyre cord fabric of nylon", regime: "DGFT", order: "DGFT Import Policy", standards: ["IS 9530 (tyre cord fabric)"], note: "Technical textile; no QCO as of demo date but used in regulated tyres — traceability to QCO tyres required." },
    { code: "5911 10", desc: "Textile fabrics for machinery use", regime: "DGFT", order: "DGFT Import Policy", standards: ["Buyer / OEM specification"], note: "Industrial textiles — no mandatory BIS certification for most technical fabric grades." },
  ],
  "60": [
    { code: "6006 22", desc: "Dyed knitted or crocheted fabric of cotton", regime: "DGFT", order: "DGFT Import Policy", standards: ["Buyer specification"], note: "Knitted fabric for garment cutting; generally free import — check anti-dumping orders from certain origins." },
  ],
  "61": [
    { code: "6109 10", desc: "T-shirts of cotton, knitted", regime: "DGFT", order: "DGFT Import Policy", standards: ["Buyer specification"], note: "Free import; countervailing duty orders from some origins may apply — verify current orders." },
    { code: "6110 20", desc: "Jerseys and pullovers of cotton", regime: "DGFT", order: "DGFT Import Policy", standards: ["Buyer specification"], note: "Ready-made garment import free; country-of-origin labelling required on retail packs." },
  ],
  "62": [
    { code: "6201 20", desc: "Overcoats and cloaks of cotton, men's", regime: "DGFT", order: "DGFT Import Policy", standards: ["Buyer specification"], note: "Woven garments generally free import; used/second-hand clothing import is restricted under DGFT." },
    { code: "6211 42", desc: "Women's garments of cotton", regime: "DGFT", order: "DGFT Import Policy", standards: ["Buyer specification"], note: "New garments free import; brand labelling and country-of-origin declaration mandatory at customs." },
  ],
  "63": [
    { code: "6301 20", desc: "Woollen blankets (other than electric)", regime: "DGFT", order: "DGFT Import Policy", standards: ["IS 1259 (blankets)"], note: "Generally free import; fire-retardancy testing for hotel and institutional supply grades." },
    { code: "6305 33", desc: "Sacks and bags of polyethylene or polypropylene strips", regime: "BIS-ISI (selected)", order: "FIBC / PP Woven Sacks QCO", standards: ["IS 14897 (FIBC)", "IS 9755 (woven sacks)"], note: "PP woven sacks for fertiliser and grain packaging notified; overseas weavers need FMCS licence." },
  ],
  "66": [
    { code: "6601 10", desc: "Garden or similar umbrellas", regime: "DGFT", order: "DGFT Import Policy", standards: ["Buyer specification"], note: "Generally free import; no QCO as of demo date." },
    { code: "6602 00", desc: "Walking sticks, canes and seat-sticks", regime: "DGFT", order: "DGFT Import Policy", standards: ["Buyer specification"], note: "Free import; orthopedic walking aids with electronic components may need CDSCO clearance." },
  ],
  "67": [
    { code: "6701 00", desc: "Skins and other parts of birds with their feathers", regime: "CITES + WPA + DGFT", order: "Wildlife Protection Act + CITES", standards: ["CITES Appendix documentation"], note: "Feathers from CITES-listed species are prohibited; non-listed species need export permit from origin." },
  ],
  "68": [
    { code: "6801 00", desc: "Setts, curbstones and flagstones of natural stone", regime: "DGFT", order: "DGFT Import Policy", standards: ["IS 1597 (natural stone)"], note: "Generally free import; radioactivity screening for granite from certain origins advised." },
    { code: "6811 82", desc: "Corrugated cement-asbestos sheets", regime: "DGFT + CPCB", order: "DGFT Restricted List + Asbestos Rules", standards: ["IS 459 (asbestos cement sheets)"], note: "Chrysotile asbestos cement products import requires CPCB compliance; blue and brown asbestos prohibited." },
    { code: "6907 21", desc: "Ceramic tiles, water absorption ≤ 0.5%", regime: "BIS-ISI", order: "Ceramic Tiles QCO", standards: ["IS 15622"], note: "Vitrified tiles and porcelain tiles notified under QCO; overseas manufacturer needs FMCS licence." },
  ],
  "69": [
    { code: "6901 00", desc: "Bricks and blocks of siliceous fossil meals", regime: "DGFT", order: "DGFT Import Policy", standards: ["IS 2042 (insulating bricks)"], note: "Free import; refractory and insulating grades — check applicable IS standard for high-temperature applications." },
    { code: "6910 10", desc: "Ceramic sinks, baths and washbasins of porcelain", regime: "BIS-ISI", order: "Vitreous Sanitaryware QCO", standards: ["IS 2556 series"], note: "Sanitary ware notified under QCO; overseas manufacturers need FMCS licence; each model range covered." },
  ],
  "71": [
    { code: "7102 31", desc: "Non-industrial diamonds, unworked or simply sawn", regime: "Kimberley Process + DGFT", order: "Kimberley Process Certification Scheme", standards: ["KPCS Certificate"], note: "Kimberley Process Certificate mandatory to prevent trade in conflict diamonds; Surat is the main import point." },
    { code: "7108 12", desc: "Gold in non-monetary form, other unwrought", regime: "DGFT + RBI + Nominated Banks", order: "DGFT Import Policy + RBI Gold Policy", standards: ["BIS hallmarking (for jewellery output)"], note: "Import only through RBI-nominated banks and agencies; 15% import duty applies; star trading house route available." },
    { code: "7113 19", desc: "Jewellery of precious metals other than silver", regime: "DGFT + BIS Hallmarking", order: "DGFT Restricted + BIS Hallmarking Order", standards: ["BIS Hallmarking Scheme"], note: "BIS hallmarking mandatory for gold jewellery sold in India since 2021; imported jewellery must be hallmarked." },
  ],
  "74": [
    { code: "7401 00", desc: "Copper mattes; cement copper", regime: "DGFT + CPCB", order: "DGFT Import Policy + Hazardous Waste Rules", standards: ["IS 191 (copper)"], note: "Check if the material qualifies as hazardous waste; scrap copper imports need CPCB pre-import approval." },
    { code: "7408 11", desc: "Copper wire, cross-section > 6 mm (rod)", regime: "DGFT", order: "DGFT Import Policy", standards: ["IS 613 (copper conductors)"], note: "Copper rod for wire drawing; free import currently — monitor anti-dumping petitions from domestic producers." },
  ],
  "75": [
    { code: "7502 10", desc: "Nickel, unwrought, not alloyed", regime: "DGFT", order: "DGFT Import Policy", standards: ["IS 6942 (nickel)"], note: "Free import for most grades; strategic metal — check DGFT for any current import restrictions." },
  ],
  "77": [
    { code: "7700 00", desc: "Chapter 77 reserved for future use", regime: "N/A", order: "N/A", standards: ["N/A"], note: "HS Chapter 77 is reserved by the WCO for future use; no tariff lines exist under this chapter." },
  ],
  "78": [
    { code: "7801 10", desc: "Refined lead, unwrought", regime: "DGFT + CPCB", order: "DGFT Import Policy + Hazardous Waste Rules", standards: ["IS 27 (refined lead)"], note: "Lead is a hazardous material; scrap lead needs CPCB pre-import approval; refined lead is free import." },
    { code: "7806 00", desc: "Other articles of lead (cable sheaths, weights)", regime: "DGFT", order: "DGFT Import Policy", standards: ["Buyer specification"], note: "RoHS compliance required for electronics applications; lead articles in consumer goods facing phase-out." },
  ],
  "79": [
    { code: "7901 11", desc: "Zinc, unwrought, not alloyed, purity ≥ 99.99%", regime: "DGFT", order: "DGFT Import Policy", standards: ["IS 209 (zinc)"], note: "High-purity zinc for galvanizing; free import — India is a significant zinc producer, imports fill peak demand." },
  ],
  "80": [
    { code: "8001 10", desc: "Tin, unwrought, not alloyed", regime: "DGFT", order: "DGFT Import Policy", standards: ["IS 26 (tin)"], note: "Free import; mainly used in soldering and tinplate; most sourced from Indonesia and Malaysia." },
  ],
  "81": [
    { code: "8101 94", desc: "Tungsten, unwrought, including bars and rods", regime: "DGFT", order: "DGFT Import Policy", standards: ["Buyer specification"], note: "Strategic metal; free import currently — used in cutting tools, defense, and lighting filaments." },
    { code: "8108 20", desc: "Titanium, unwrought including bars and rods", regime: "DGFT + DAE (if applicable)", order: "DGFT Import Policy", standards: ["ASTM / AMS aerospace specs"], note: "Aerospace-grade titanium: end-use declaration may be required; DAE oversight for nuclear applications." },
  ],
  "82": [
    { code: "8201 10", desc: "Spades and shovels", regime: "BIS-ISI (selected)", order: "Agricultural Tools QCO (selected lines)", standards: ["IS 3344 (spades and shovels)"], note: "Agricultural implements notified under selective QCO; check current gazette for your specific tool." },
    { code: "8211 91", desc: "Table knives with fixed blades", regime: "DGFT", order: "DGFT Import Policy", standards: ["Buyer specification"], note: "Kitchen knives free import; bladed weapons check Arms Act restrictions before importing." },
  ],
  "83": [
    { code: "8301 10", desc: "Padlocks of base metal", regime: "BIS-ISI", order: "Locks (Quality Control) Order", standards: ["IS 2209 (padlocks)"], note: "Padlocks notified under QCO; ISI marking required; overseas manufacturer needs FMCS licence." },
    { code: "8310 00", desc: "Sign-plates, name-plates, address-plates and similar", regime: "DGFT", order: "DGFT Import Policy", standards: ["Buyer specification"], note: "Free import; reflective road signs check IRC specifications and MORTH requirements for public infrastructure." },
  ],
  "88": [
    { code: "8802 20", desc: "Aeroplanes and aircraft, unladen weight ≤ 2000 kg", regime: "DGCA + DGFT", order: "Aircraft Act, 1934 + DGFT Policy", standards: ["DGCA Airworthiness Standards / FAA STC"], note: "DGCA type certificate or validation required before import; DGFT licence for aircraft import from certain countries." },
    { code: "8806 21", desc: "Unmanned aircraft (drones), MTOW ≤ 250 g", regime: "DGCA", order: "Drone Rules, 2021", standards: ["DGCA Drone Type Certificate"], note: "All drones require DGCA type certificate before import; registration on Digital Sky Portal mandatory." },
  ],
  "89": [
    { code: "8901 10", desc: "Cruise ships and passenger vessels", regime: "DGFT + DG Shipping", order: "Merchant Shipping Act + DGFT", standards: ["IMO SOLAS standards"], note: "Ship imports require DG Shipping approval; cabotage restrictions apply for coastal trade." },
    { code: "8906 10", desc: "Warships", regime: "MoD + DGFT", order: "Ministry of Defence + DGFT Restricted", standards: ["Defence Procurement Procedure"], note: "Government-to-government import only; strictly restricted — requires Cabinet Committee on Security approval." },
  ],
  "91": [
    { code: "9101 11", desc: "Wrist-watches, mechanical, with case of precious metal", regime: "DGFT + BIS Hallmarking", order: "DGFT Import Policy + BIS Hallmarking", standards: ["BIS Hallmarking (precious metal case)"], note: "Watch movement import separately classified; precious metal case needs BIS hallmark for retail sale." },
    { code: "9102 11", desc: "Wrist-watches with automatic winding, other", regime: "DGFT", order: "DGFT Import Policy", standards: ["Buyer specification"], note: "Free import for non-precious metal case watches; Legal Metrology Act applies to time-keeping instruments sold for trade." },
  ],
  "92": [
    { code: "9202 90", desc: "Other string musical instruments (guitars, violins)", regime: "DGFT + CITES", order: "DGFT Import Policy + CITES", standards: ["No BIS certification"], note: "Instruments made with rosewood or other CITES Appendix II species need export permit from origin country." },
    { code: "9207 10", desc: "Keyboard musical instruments (pianos, organs)", regime: "DGFT", order: "DGFT Import Policy", standards: ["No BIS certification"], note: "Free import; import duty applicable; antique pianos (>100 years) may need customs valuation by specialist." },
  ],
  "93": [
    { code: "9301 00", desc: "Military weapons other than revolvers, pistols and arms of heading 9307", regime: "MoD + DGFT", order: "Arms Act, 1959 + DGFT Restricted", standards: ["Defence Procurement Procedure"], note: "Strictly restricted — government import only through MoD; civilian import is prohibited." },
    { code: "9305 20", desc: "Parts and accessories for shotguns", regime: "MHA + DGFT", order: "Arms Act, 1959 + DGFT Restricted", standards: ["Arms Rules, 2016"], note: "Import of firearms and parts restricted; licence from MHA required; barrels and receivers are controlled parts." },
  ],
  "96": [
    { code: "9601 10", desc: "Worked ivory and articles of ivory", regime: "CITES + WPA + DGFT", order: "Wildlife Protection Act + CITES Appendix I", standards: ["CITES documentation"], note: "Commercial ivory trade is prohibited under CITES Appendix I; pre-convention antique ivory requires documentation." },
    { code: "9612 10", desc: "Typewriter or similar ribbons, inked or prepared", regime: "DGFT", order: "DGFT Import Policy", standards: ["Buyer specification"], note: "Free import; declining demand category — no QCO coverage." },
  ],
  "97": [
    { code: "9701 10", desc: "Paintings, drawings and pastels, executed by hand", regime: "DGFT + Custom Valuation", order: "DGFT Import Policy + Customs Act", standards: ["No BIS certification"], note: "Artworks free from basic customs duty (Section 26); anti-money laundering declaration required for high-value works." },
    { code: "9706 00", desc: "Antiques of an age exceeding one hundred years", regime: "DGFT + ASI", order: "DGFT Policy + Antiquities and Art Treasures Act", standards: ["ASI Authentication"], note: "Import of antiques is controlled; export from India of Indian antiques is prohibited under AATA 1972." },
  ],

};
