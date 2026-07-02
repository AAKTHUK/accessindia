export type Industry = {
  slug: string;
  name: string;
  blurb: string;
  chapters: string[];   // HSN chapter nums
  regimes: string[];
  watch: string;        // what to watch for — detail page colour
};

export const industries: Industry[] = [
  { slug: "steel", name: "Steel & Metals", blurb: "Mill licensing under FMCS, SIMS registration, and the widest QCO net in the tariff.", chapters: ["72", "73", "74", "76"], regimes: ["BIS FMCS", "SIMS", "DGFT"], watch: "Licence scope is per plant and per standard — a mill licensed for IS 2062 cannot ship IS 1786 material against it." },
  { slug: "electronics", name: "Electronics & IT", blurb: "CRS model registration, WPC ETA for radios, and import-authorisation policy for IT hardware.", chapters: ["85", "84"], regimes: ["BIS CRS", "WPC", "DGFT", "E-waste EPR"], watch: "CRS is per model, per factory. A casing change can survive; a new factory cannot." },
  { slug: "appliances", name: "Consumer Appliances", blurb: "Where ISI licensing meets BEE star labelling — two regulators on one shipment.", chapters: ["84", "85"], regimes: ["BIS ISI", "BEE", "E-waste EPR"], watch: "BEE label registration runs on its own clock; plan it in parallel with BIS, not after." },
  { slug: "toys-sports", name: "Toys & Sports", blurb: "Factory-level ISI licensing to IS 9873 / IS 15644 with routine port sampling.", chapters: ["95"], regimes: ["BIS ISI / FMCS"], watch: "Every overseas factory in your supply chain needs its own licence — consolidators cannot cover for unlicensed plants." },
  { slug: "footwear", name: "Footwear & Leather", blurb: "Near-total QCO coverage for retail footwear; leather goods largely outside it.", chapters: ["64", "42", "41"], regimes: ["BIS ISI / FMCS"], watch: "Brand ownership is irrelevant — the manufacturing plant holds the licence and the liability." },
  { slug: "textiles", name: "Textiles & Apparel", blurb: "Technical textiles under rolling QCOs while conventional apparel stays open.", chapters: ["52", "54", "56", "61", "62", "63"], regimes: ["BIS ISI", "Ministry of Textiles"], watch: "Feedstock QCOs (fibres, yarns) can bind you even when the finished garment is uncovered." },
  { slug: "machinery", name: "Machinery & Capital Goods", blurb: "Machinery QCOs arriving in waves, with project-import concessions still available.", chapters: ["84", "82"], regimes: ["BIS ISI / FMCS", "DGFT"], watch: "Check the compliance date on new machinery QCOs — enforcement often starts before licences can realistically be obtained." },
  { slug: "automotive", name: "Automotive & Components", blurb: "CMVR type-approval for vehicles; component-level QCOs for tyres, glass, and helmets.", chapters: ["87", "40", "70"], regimes: ["ARAI / CMVR", "BIS ISI"], watch: "A homologated vehicle can still be stopped for a non-compliant component — tyres are the classic case." },
  { slug: "chemicals", name: "Chemicals & Petrochemicals", blurb: "An expanding list of chemical QCOs administered with DPIIT, plus CPCB touchpoints.", chapters: ["28", "29", "38"], regimes: ["BIS ISI / FMCS", "CPCB"], watch: "Chemical QCO deadlines shift frequently; contract with the gazette, not the press release." },
  { slug: "plastics", name: "Plastics & Polymers", blurb: "Feedstock and finished-product QCOs plus EPR under the Plastic Waste Rules.", chapters: ["39"], regimes: ["BIS ISI", "CPCB EPR"], watch: "EPR registration is a market-access condition for packaging even where no QCO applies." },
  { slug: "building-materials", name: "Building Materials & Glass", blurb: "Cement, safety glass, and board products — some of the oldest mandatory marks in India.", chapters: ["25", "68", "70", "44"], regimes: ["BIS ISI / FMCS"], watch: "Wood-based boards joined the QCO list recently; older supply contracts may predate the obligation." },
  { slug: "furniture", name: "Furniture & Wood", blurb: "Mattresses and furniture items under QCO, luminaires under CRS — one showroom, two schemes.", chapters: ["94", "44"], regimes: ["BIS ISI", "BIS CRS"], watch: "Knock-down furniture kits classify differently from assembled units; scope disputes are common." },
  { slug: "medical", name: "Medical Devices", blurb: "CDSCO risk-class licensing through an Authorised Indian Agent — not a BIS regime.", chapters: ["90", "30"], regimes: ["CDSCO"], watch: "The Authorised Agent carries statutory liability; treat the appointment as a negotiated contract." },
  { slug: "food", name: "Food & Agri", blurb: "FSSAI clearance at the port gate, with product approval and labelling upstream.", chapters: ["04", "15", "19", "21"], regimes: ["FSSAI", "Plant/Animal Quarantine"], watch: "Shelf-life at the time of clearance matters — FSSAI requires a minimum remaining validity." },
  { slug: "renewables", name: "Renewables & Solar", blurb: "CRS registration for modules and inverters plus ALMM listing for project eligibility.", chapters: ["85"], regimes: ["BIS CRS", "MNRE ALMM"], watch: "ALMM, not BIS, is the practical gate for utility-scale projects — sequence both." },
];

export function getIndustry(slug: string) {
  return industries.find((i) => i.slug === slug);
}
