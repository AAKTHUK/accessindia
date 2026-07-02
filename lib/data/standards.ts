// Demo dataset. Standard numbers and subjects are real and public;
// scheme notes are simplified for demonstration.

export type Standard = {
  code: string;
  title: string;
  chapter: string;      // HSN chapter num
  scheme: "ISI / FMCS" | "CRS" | "Hallmarking";
  area: string;
};

export const standards: Standard[] = [
  { code: "IS 2062", title: "Hot-rolled structural steel", chapter: "72", scheme: "ISI / FMCS", area: "Steel" },
  { code: "IS 1786", title: "High-strength deformed steel bars (TMT)", chapter: "72", scheme: "ISI / FMCS", area: "Steel" },
  { code: "IS 277", title: "Galvanized steel sheets", chapter: "72", scheme: "ISI / FMCS", area: "Steel" },
  { code: "IS 269", title: "Ordinary Portland cement", chapter: "25", scheme: "ISI / FMCS", area: "Building materials" },
  { code: "IS 13252 (Pt 1)", title: "IT equipment — safety", chapter: "85", scheme: "CRS", area: "Electronics" },
  { code: "IS 616", title: "Audio/video equipment — safety", chapter: "85", scheme: "CRS", area: "Electronics" },
  { code: "IS 16046 (Pt 2)", title: "Lithium cells and batteries — safety", chapter: "85", scheme: "CRS", area: "Electronics" },
  { code: "IS 16102 (Pt 1)", title: "Self-ballasted LED lamps", chapter: "85", scheme: "CRS", area: "Lighting" },
  { code: "IS 14286", title: "Crystalline-silicon PV modules", chapter: "85", scheme: "CRS", area: "Renewables" },
  { code: "IS 694", title: "PVC-insulated cables up to 1100 V", chapter: "85", scheme: "ISI / FMCS", area: "Electrical" },
  { code: "IS 1293", title: "Plugs and socket-outlets", chapter: "85", scheme: "ISI / FMCS", area: "Electrical" },
  { code: "IS 302 (Pt 1)", title: "Household electrical appliances — safety", chapter: "85", scheme: "ISI / FMCS", area: "Appliances" },
  { code: "IS 1391", title: "Room air conditioners", chapter: "84", scheme: "ISI / FMCS", area: "Appliances" },
  { code: "IS 9873 (series)", title: "Safety of toys", chapter: "95", scheme: "ISI / FMCS", area: "Toys" },
  { code: "IS 15644", title: "Electric toys — safety", chapter: "95", scheme: "ISI / FMCS", area: "Toys" },
  { code: "IS 15298 (Pt 2)", title: "Personal protective footwear", chapter: "64", scheme: "ISI / FMCS", area: "Footwear" },
  { code: "IS 4151", title: "Protective helmets for two-wheeler riders", chapter: "65", scheme: "ISI / FMCS", area: "Automotive safety" },
  { code: "IS 15633 (series)", title: "Passenger-car pneumatic tyres", chapter: "40", scheme: "ISI / FMCS", area: "Automotive" },
  { code: "IS 15627", title: "Two/three-wheeler pneumatic tyres", chapter: "40", scheme: "ISI / FMCS", area: "Automotive" },
  { code: "IS 2553 (Pt 1)", title: "Safety glass — architectural", chapter: "70", scheme: "ISI / FMCS", area: "Building materials" },
  { code: "IS 4985", title: "Unplasticized PVC pipes", chapter: "39", scheme: "ISI / FMCS", area: "Plastics" },
  { code: "IS 12701", title: "Rotational-moulded water storage tanks", chapter: "39", scheme: "ISI / FMCS", area: "Plastics" },
  { code: "IS 733", title: "Wrought aluminium bars, rods, sections", chapter: "76", scheme: "ISI / FMCS", area: "Non-ferrous" },
  { code: "IS 1554", title: "PVC power cables — heavy duty", chapter: "85", scheme: "ISI / FMCS", area: "Electrical" },
];
