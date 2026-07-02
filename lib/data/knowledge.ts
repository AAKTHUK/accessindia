export type KnowledgeEntry = {
  slug: string;
  category: "explainers" | "articles" | "case-studies";
  title: string;
  dek: string;
  minutes: number;
  tag: string;
  body: string[];
};

export const knowledge: KnowledgeEntry[] = [
  {
    slug: "what-a-qco-actually-changes",
    category: "explainers",
    title: "What a Quality Control Order actually changes",
    dek: "India has published product standards for decades. A QCO is the instrument that turns one of them from good practice into law.",
    minutes: 4,
    tag: "BIS",
    body: [
      "An Indian Standard on its own is voluntary. A manufacturer can choose to follow IS 2062 for structural steel or ignore it; the Bureau of Indian Standards will not come knocking either way. A Quality Control Order is the gazette notification, issued by a line ministry under the BIS Act, 2016, that removes that choice for a named list of products.",
      "Once a QCO takes effect, three things change at once. The product cannot be manufactured, imported, stored for sale, or sold in India unless it conforms to the notified standard. Conformity has to be demonstrated through a BIS conformity-assessment scheme — usually an ISI licence for the factory or a CRS registration for the model. And the obligation attaches to the goods themselves, which is why customs can stop a consignment at the port even when the importer acted in good faith.",
      "The practical consequence for importers is that the licensing unit is almost never the brand. Under the ISI and FMCS schemes it is the manufacturing plant; under CRS it is the model-and-factory pair. A brand sourcing from three factories needs three licences, and switching suppliers means starting the clock again.",
      "QCOs also arrive with transition dates, and those dates are where most import plans break. The gap between notification and enforcement has ranged from six months to several years, and extensions are announced — or not — close to the deadline. Reading the gazette, rather than a summary of it, is the only reliable way to know where a product stands today.",
    ],
  },
  {
    slug: "isi-fmcs-crs-three-doors",
    category: "explainers",
    title: "ISI, FMCS, CRS: three doors into the same building",
    dek: "BIS runs more than one conformity scheme, and choosing the wrong mental model for your product is the most common first mistake.",
    minutes: 5,
    tag: "BIS",
    body: [
      "Most compliance conversations about India collapse everything into 'BIS certification'. In practice there are three distinct routes, with different applicants, different timelines, and different failure modes.",
      "The ISI mark scheme licenses an Indian factory to mark products against a standard. BIS officers audit the plant, samples go to BIS-recognised labs, and the licence lives with the premises. The Foreign Manufacturers Certification Scheme, FMCS, is the same architecture extended overseas: a BIS officer travels to the foreign plant, the manufacturer appoints an Authorised Indian Representative to carry statutory liability in India, and marking fees are secured through a deposit. Budget nine to fourteen months end to end, not the shorter figures often quoted.",
      "The Compulsory Registration Scheme, CRS, covers electronics and a growing list of adjacent products. There is no factory audit; the manufacturer submits test reports from a BIS-recognised lab for each model and receives a registration number. It is faster — typically weeks rather than months — but the registration is brittle: a new factory, and in many cases a significant component change, means a fresh registration.",
      "The decision tree, then, starts with the product's notified standard. If the QCO points to an ISI-scheme standard and your plant is outside India, you are in FMCS territory and should plan for the long timeline. If it points to a CRS standard, your constraint is lab capacity and model discipline. Products that straddle both — LED lighting is the classic example — need the scope question answered line by line before anything is shipped.",
    ],
  },
  {
    slug: "who-the-air-really-is",
    category: "explainers",
    title: "Who the Authorised Indian Representative really is",
    dek: "The AIR looks like a mailbox requirement. Indian law treats it as the person who answers when something goes wrong.",
    minutes: 4,
    tag: "FMCS",
    body: [
      "A foreign manufacturer cannot hold a BIS licence under FMCS without appointing an Authorised Indian Representative — an entity resident in India who represents the manufacturer before the Bureau. On the application form this looks like an administrative field. In the regulations it is a liability allocation.",
      "The BIS conformity-assessment framework makes the AIR responsible for the manufacturer's compliance with the Act and the licence conditions. If marked goods fail surveillance testing, if marking fees go unpaid, if the licence is misused, the AIR is the party within Indian jurisdiction. That includes exposure to penalties under the BIS Act, 2016, which carries criminal provisions.",
      "This is why the choice of AIR belongs in a negotiated contract rather than an onboarding checklist. The agreement should deal with indemnities, information rights, what happens on licence suspension, insurance, and exit — because an AIR who resigns mid-licence can freeze the manufacturer's ability to ship until a replacement is registered.",
      "Importers sometimes volunteer to act as AIR for their own supplier to speed things up. It can be the right call, but it should be priced as what it is: accepting statutory liability for a factory you do not control.",
    ],
  },
  {
    slug: "when-customs-holds-your-consignment",
    category: "articles",
    title: "When customs holds your consignment for a BIS mismatch",
    dek: "Demurrage starts on day one. Your options narrow by the week. A field guide to the four exits and the order in which to try them.",
    minutes: 7,
    tag: "Ports",
    body: [
      "A detention memo for a BIS issue usually means one of three things: the tariff line is QCO-covered and no licence or registration exists; a licence exists but the goods fall outside its scope; or the marking on the goods does not match the certificate. Each has a different exit, and the clock is unkind to all of them — container ground rent and demurrage accrue from the first day, and after roughly a month the economics of abandonment start to compete with the economics of release.",
      "The first exit is demonstrating that the detention is wrong: the goods are genuinely outside the QCO's scope, or the licence does cover them. This is a classification-and-scope argument made in writing to the customs officer, ideally with the certification body's confirmation attached. It is the cheapest exit and the one most often fumbled by treating it as a conversation instead of a documented representation.",
      "The second is rectification where the defect is curable — re-marking under supervision, or completing a registration that was in process. Customs has discretion here and exercises it unevenly across ports; what clears in one commissionerate may not in another.",
      "The third is re-export. It surrenders the commercial value of the shipment in India but stops the cost bleed and avoids confiscation proceedings. It requires its own permission and is easier to obtain before adjudication begins than after.",
      "The fourth is adjudication: contesting confiscation, paying redemption fine and penalty, and clearing the goods if the order allows it. It is the slowest and least predictable path, and for QCO-covered goods with no licence at all it frequently ends in destruction or mandatory re-export rather than release.",
      "The pattern across all four: decisions made in the first week — what you write, what you concede, whether you involve the certification body — set the range of outcomes for everything that follows.",
    ],
  },
  {
    slug: "reading-the-fmcs-clock",
    category: "articles",
    title: "Reading the FMCS clock honestly",
    dek: "The published timeline and the real calendar are different documents. Planning against the wrong one costs a shipping season.",
    minutes: 6,
    tag: "FMCS",
    body: [
      "Ask how long a foreign manufacturer needs to obtain a BIS licence and you will hear a figure of six to nine months. The figure is not wrong so much as incomplete: it measures the Bureau's processing, not the applicant's calendar.",
      "The real calendar starts earlier. Assembling the application — factory documentation, quality manuals aligned to the Scheme of Testing and Inspection, the AIR appointment, in-house lab evidence — routinely takes six to ten weeks for a first-time applicant. Then comes the audit visit: a BIS officer must travel to the plant, and visit scheduling depends on officer availability for that country, travel approvals, and how many other applicants are in the queue.",
      "Samples drawn during the audit go to BIS-recognised labs, and the testing time is standard-dependent — some steel and cement standards involve tests that run for weeks by their nature. Non-conformities discovered at this stage restart portions of the process. After a successful grant recommendation, the marking-fee security and licence formalities add their own tail.",
      "Stacked end to end, nine to fourteen months is the honest planning range, with the far end common for first applications in complex product areas. The operational conclusion is simple: if a QCO's enforcement date is under a year away and your plant is not yet in the queue, the realistic question is not how to make the date but how to bridge it — inventory positioning, alternate licensed sources, or a documented representation on timelines. Businesses that plan against the published figure discover this at the port.",
    ],
  },
  {
    slug: "scope-creep-in-qco-notifications",
    category: "articles",
    title: "Scope creep: when your product wanders into a QCO",
    dek: "Products do not move. Notifications do. How coverage expands between the line you classified and the line customs reads.",
    minutes: 6,
    tag: "Policy",
    body: [
      "The hardest QCO problems are not the products squarely named in a notification. They are the ones nearby: the accessory shipped with a covered product, the semi-finished form of a covered material, the multi-function device that matches a covered description in one of its functions.",
      "Coverage disputes usually trace to one of three gaps. The first is between HSN classification and QCO wording — notifications describe products in standard-committee language, not tariff language, and the mapping between the two is an exercise, not a lookup. The second is between product generations: a standard written for one technology gets applied to its successor, and nobody amended the scope. The third is between the parts and the whole — whether components inside a finished product need their own compliance is answered differently across QCOs, and sometimes across ports.",
      "The defensive playbook has three moves. Classify first and in writing, because every scope argument begins with the tariff line. Read the notified standard's own scope clause, which frequently excludes what the QCO's title seems to include. And where genuine ambiguity remains, seek the position in writing — from the certification body or the administering ministry — before the goods ship, because the same question asked at the port is asked with demurrage running.",
      "Scope creep also runs in reverse: exclusions and exemption windows appear in amendment notifications that never make the news. A product that was covered last quarter may have a carve-out today. This is the argument for reading gazette amendments as they issue rather than annually.",
    ],
  },
  {
    slug: "nordwerk-first-licence-new-standard",
    category: "case-studies",
    title: "Nordwerk Systems: first FMCS licence under a brand-new standard",
    dek: "Demo case study — licensing a European plant against a standard with no precedent, no product manual, and no fee schedule.",
    minutes: 5,
    tag: "Demo scenario",
    body: [
      "Scenario (illustrative): Nordwerk Systems, a fictional European manufacturer of elevator safety components, faced a newly notified QCO pointing to an Indian Standard that no manufacturer — Indian or foreign — had ever been licensed against. There was no product manual, no settled Scheme of Testing and Inspection, and no marking-fee precedent.",
      "The sequencing problem was that the usual FMCS playbook assumes an existing certification pathway. Here, every artefact had to be created in parallel with the application: proposing a testing scheme derived from the standard's clauses, agreeing sample sizes and lab assignments where no lab had run the full suite, and mapping the plant's existing European test evidence to the Indian Standard's requirements clause by clause so the audit could focus on genuine deltas.",
      "The decisive move was treating the Bureau as a counterpart rather than a gate: written submissions proposing each missing artefact, so that review could proceed on a draft instead of waiting for one to exist. The licence that resulted set the template later applicants followed.",
      "The transferable lesson: for first-of-kind standards, the applicant who arrives with a workable proposal for the missing pieces shortens everyone's timeline — including their own.",
    ],
  },
  {
    slug: "aquametric-scope-relief",
    category: "case-studies",
    title: "Aquametric: relief where the standard lagged the technology",
    dek: "Demo case study — when globally accepted materials fail a specification annex nobody has updated.",
    minutes: 4,
    tag: "Demo scenario",
    body: [
      "Scenario (illustrative): Aquametric, a fictional metering manufacturer, had products stalled in certification not on safety, accuracy, or performance — all of which passed — but on a material-specification annex in the Indian Standard that predated the composite materials the industry had long since adopted globally.",
      "The instinctive route, requesting a standard amendment, would have taken years through the committee process. The faster route ran through the administering ministry: a documented representation showing that the deviation was confined to the annex, that every performance clause was met, and that the prescribed material offered no safety advantage — supported by international standard equivalence and field data.",
      "Relief arrived as a time-bound exemption permitting import while the standard's revision was taken up, with conditions on marking and disclosure. Not a precedent that removes the obligation, but a bridge that kept supply moving without asking anyone to waive safety.",
      "The transferable lesson: distinguish arguments about compliance from arguments about the standard itself. The first belongs with the certification body; the second, framed with evidence, belongs with the ministry that owns the QCO.",
    ],
  },
];

export const categoryMeta: Record<string, { label: string; blurb: string }> = {
  explainers: { label: "Explainers", blurb: "Plain-language answers to the questions every importer asks first." },
  articles: { label: "Articles", blurb: "Longer reads on how the regime behaves in practice — at ports, in timelines, in scope disputes." },
  "case-studies": { label: "Case studies", blurb: "Illustrative scenarios showing how difficult matters get resolved. Company names are fictional." },
};

export function getEntries(category: string) {
  return knowledge.filter((k) => k.category === category);
}
export function getEntry(category: string, slug: string) {
  return knowledge.find((k) => k.category === category && k.slug === slug);
}
