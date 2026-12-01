/**
 * Use-case content. Drives the homepage tabs, the /use-cases hub, each
 * /use-cases/[slug] page, the sitemap, JSON-LD and llms.txt.
 */

export type UseCase = {
  slug: string;
  /** Short tab label on the homepage. */
  label: string;
  /** <title> and H1, phrased the way engineers search. */
  title: string;
  h1: string;
  /** Meta description, ~150 characters. */
  description: string;
  /** Answer-first opening paragraph: the passage answer engines should quote. */
  answer: string;
  pipeline: string[];
  /** Two summary cards shown on the homepage tab. */
  cards: { title: string; body: string }[];
  problem: { heading: string; body: string[] };
  checks: { heading: string; items: { term: string; detail: string }[] };
  inputs: string[];
  output: string[];
  faq: { q: string; a: string }[];
};

export const USE_CASES: UseCase[] = [
  {
    slug: "drawing-review",
    label: "Drawing review",
    title: "Offshore Structural Drawing Review",
    h1: "Drawing review for offshore structural drawing sets",
    description:
      "Check every sheet of an offshore structural drawing set for inconsistencies and missing information, including sections, dimensions, welds and inspection callouts.",
    answer:
      "Nazara reads every sheet in an offshore structural drawing set: general arrangements, detail drawings and fabrication drawings. It extracts members, sections, dimensions, welds and inspection callouts, then flags items that disagree between sheets and details or notes with information missing. Each finding cites the sheet and revision it came from, and a checking engineer accepts or rejects it.",
    pipeline: ["General arrangement", "Detail drawings", "Fabrication drawings"],
    cards: [
      {
        title: "Find inconsistencies across the set before issue.",
        body: "Sections, dimensions and references are compared sheet to sheet, so a change on one drawing is checked everywhere the same item appears.",
      },
      {
        title: "Find missing information on details and notes.",
        body: "Weld sizes, inspection categories, material grades and tolerances are checked for presence as well as for correctness.",
      },
    ],
    problem: {
      heading: "Why drawing checks miss things",
      body: [
        "A jacket or topsides package can run to hundreds of sheets across several revisions. The same brace, node or plate appears on the general arrangement, on one or more detail drawings and again on the fabrication drawings, and every occurrence has to agree.",
        "On sets that size, manual checking usually means sampling. A late change on one sheet is easy to miss on another. Missing callouts, such as a weld size, an inspection category or a material grade, are harder to spot than wrong ones because there is nothing on the sheet to catch the eye.",
      ],
    },
    checks: {
      heading: "What the drawing review checks",
      items: [
        { term: "Cross-sheet consistency", detail: "Member sizes, sections, plate thicknesses and dimensions compared wherever the same item appears in the set." },
        { term: "References and callouts", detail: "Detail, section and sheet references resolved, so a pointer to a detail that does not exist or was renumbered is flagged." },
        { term: "Weld and NDT information", detail: "Weld types and sizes and inspection categories checked for presence on every detail that needs them." },
        { term: "Materials and tolerances", detail: "Material grades and tolerance notes checked against the general notes and the project's stated requirements." },
        { term: "Revision carry-through", detail: "Changes in one revision traced to the other sheets that show the same item." },
      ],
    },
    inputs: ["Issued or for-check drawing sets (PDF)", "General notes and drawing registers", "Previous revisions, where available"],
    output: [
      "A list of findings, each with severity, sheet number and revision",
      "The extracted member, section and callout data the checks ran against",
      "Engineer decisions (accepted, rejected or commented) recorded per finding",
    ],
    faq: [
      {
        q: "Can AI check structural engineering drawings?",
        a: "It can do the repetitive parts of the check. Nazara extracts members, sections, dimensions, welds and inspection callouts from offshore structural drawings and compares them across the set. Engineering judgement and sign-off stay with the checking engineer, who reviews every finding.",
      },
      {
        q: "Does it check every sheet or a sample?",
        a: "Every sheet you upload. Cross-sheet checks run across the whole set, which is where late changes made on a single sheet are usually caught.",
      },
      {
        q: "Does it mark up or change the drawings?",
        a: "No. It produces a list of findings that reference the sheet and revision. Your team changes the drawings, after an engineer has accepted a finding.",
      },
    ],
  },
  {
    slug: "calculation-checks",
    label: "Calculation checks",
    title: "Structural Calculation Checking for Offshore Design",
    h1: "Structural calculation checking for offshore design",
    description:
      "Check the loads, material properties and factors in structural calculations against the project design basis, with every difference referenced.",
    answer:
      "Nazara compares the inputs used in hand calculations and calculation reports, such as loads, material properties and resistance factors, with the values agreed in the project design basis. It also checks that units and values are used consistently within and across calculations. Recomputing member and connection capacities is available for the checks set up for your code and connection types, and the scope is agreed before a pilot starts.",
    pipeline: ["Design basis", "Hand calculations", "Calculation reports"],
    cards: [
      {
        title: "Check calculation inputs against the design basis.",
        body: "Loads, material properties and factors used in a calculation are compared with the values the project agreed.",
      },
      {
        title: "Recompute the checks you rely on.",
        body: "Where a check is set up for your code, the result is recomputed and shown next to the reported value.",
      },
    ],
    problem: {
      heading: "Why calculation checking takes so long",
      body: [
        "Many calculation errors are in the inputs rather than the method. A superseded load, a yield strength for the wrong thickness range or a factor from a different code edition can sit inside an otherwise correct calculation.",
        "Finding them means reading each calculation against the design basis line by line and then repeating the routine checks by hand. That is slow, and it puts senior time into lookups and arithmetic.",
      ],
    },
    checks: {
      heading: "What the calculation check covers",
      items: [
        { term: "Inputs vs design basis", detail: "Loads, load factors, material properties and resistance factors compared with the values in the project design basis." },
        { term: "Units and consistency", detail: "The same quantity used consistently within a calculation and across related calculations." },
        { term: "Recomputed checks", detail: "Capacity checks set up for your code and connection types are recomputed and compared with the calculation report. Which checks are covered is confirmed during scoping." },
        { term: "Source of each input", detail: "Each input traced to the clause or table it should come from in the design basis." },
      ],
    },
    inputs: ["Project design basis", "Hand calculations and calculation reports", "Relevant client specifications"],
    output: [
      "Input mismatches, with the design-basis value and where the input was used",
      "Recomputed results next to the reported values, for the checks in scope",
      "A record of the engineer's decision on each finding",
    ],
    faq: [
      {
        q: "Does Nazara replace calculation checking by an engineer?",
        a: "No. It does the comparison passes and presents the differences with references. A qualified engineer decides whether each difference is an error and owns the check.",
      },
      {
        q: "What is checked against the design basis?",
        a: "The inputs a calculation depends on: loads and load factors, material properties and resistance factors. Each is compared with the value the project agreed in its design basis.",
      },
      {
        q: "Does it check member and connection capacities?",
        a: "Only for the checks that have been set up for your code and connection types. For a bolted connection, for example, that can include bolt shear and tension, bearing, block shear and prying. We confirm which checks are covered during scoping, so you know before a pilot starts.",
      },
    ],
  },
  {
    slug: "model-drawing-comparison",
    label: "Model ↔ drawing",
    title: "Analysis Model vs Drawing Comparison",
    h1: "Analysis model vs drawing comparison",
    description:
      "Compare member sizes, node geometry and joint details between the structural analysis model and the issued drawings, and find revisions that were never carried through.",
    answer:
      "Nazara checks that the structural analysis model and the issued drawings describe the same structure. Member sizes, node geometry and joint details in the in-place model are compared with what was drawn. When the model changes late in design, it shows which drawings still carry the old member or connection.",
    pipeline: ["Analysis model", "Member schedule", "Issued drawings"],
    cards: [
      {
        title: "Keep the analysis model and the drawings in step.",
        body: "Member sizes, node geometry and joint details in the model are compared with what was drawn and issued.",
      },
      {
        title: "Find revisions that were never carried through.",
        body: "When the model changes late in design, see which drawings still show the old member or connection.",
      },
    ],
    problem: {
      heading: "Why models and drawings drift apart",
      body: [
        "On an offshore jacket or topsides, the analysis model and the drawings are produced by different people on different schedules. A brace upsized after an in-place or fatigue run, or a can thickness changed at a node, has to be picked up on every drawing that shows it.",
        "When it is not, the structure that gets fabricated is not the one that was analysed. These mismatches tend to be found late, at checking, at fabrication or by the certifying body, when they cost the most to fix.",
      ],
    },
    checks: {
      heading: "What the comparison covers",
      items: [
        { term: "Member sizes", detail: "Diameter, wall thickness and section for each member, compared between the model and every drawing it appears on." },
        { term: "Node geometry", detail: "Node positions and member connectivity compared with the framing shown on the drawings." },
        { term: "Joint details", detail: "Can and stub thicknesses and joint details compared with what the model assumes." },
        { term: "Revision drift", detail: "Model changes traced to drawings that still show the superseded member or connection." },
      ],
    },
    inputs: ["Structural analysis model output", "Member schedules", "Issued drawing sets (PDF)"],
    output: [
      "A mismatch list, for example “Brace B-214: drawing shows Ø610×19, model uses Ø610×22”",
      "The drawing sheet and model member behind every mismatch",
      "Engineer decisions recorded per finding, ready to export",
    ],
    faq: [
      {
        q: "How do you check that drawings match the analysis model?",
        a: "Nazara extracts member sizes, node geometry and joint details from the model output and from the drawings, then compares them item by item. Each mismatch is listed with the drawing sheet and model member it came from.",
      },
      {
        q: "Which analysis software does it work with?",
        a: "The early access program covers structural analysis output used on offshore projects. Tell us which software and formats your team uses when you apply and we will confirm whether it is supported.",
      },
      {
        q: "Can it tell which drawings are out of date after a model change?",
        a: "Yes. When a member or connection changes in the model, it flags the drawings that still show the previous size or detail.",
      },
    ],
  },
  {
    slug: "code-compliance",
    label: "Code & spec compliance",
    title: "Offshore Code and Specification Compliance Review",
    h1: "Code and specification compliance review",
    description:
      "Review offshore structural packages against the client specification, the project design basis and codes such as API RP 2A, ISO 19902 and NORSOK N-004.",
    answer:
      "Nazara turns the client specification, the project design basis and the design codes the job calls up, such as API RP 2A, ISO 19902, NORSOK N-004, DNV-RP-C203 and AWS D1.1, into a checklist that is run on every package. Each finding links the requirement, the evidence on the drawing or calculation, and the engineer's decision, which gives you a QA/QC record for internal review or the certifying body.",
    pipeline: ["Client specification", "Project design basis", "Design codes"],
    cards: [
      {
        title: "Review against the requirements that govern the job.",
        body: "The client specification and project requirements become a checklist that is run on every package.",
      },
      {
        title: "Keep a QA/QC record as you go.",
        body: "Each item links the requirement, the evidence and the engineer's decision, ready for internal review or the certifying body.",
      },
    ],
    problem: {
      heading: "Why compliance review is hard to do consistently",
      body: [
        "Every offshore project has its own set of requirements: the client specification, the project design basis and the codes they call up. Weld categories, inspection extents, material requirements and documentation rules differ from job to job.",
        "Reviewers keep those requirements in their heads or in spreadsheets, and the evidence that each one was met ends up spread across mark-ups and emails. That makes a review hard to repeat and hard to demonstrate to a certifying body.",
      ],
    },
    checks: {
      heading: "What the compliance review covers",
      items: [
        { term: "Client specification", detail: "Project-specific requirements, such as weld and NDT categories and material requirements, checked on every package." },
        { term: "Project design basis", detail: "Agreed design criteria and values checked wherever drawings and calculations depend on them." },
        { term: "Design codes", detail: "Requirements from the codes the work is reviewed against, such as API RP 2A, ISO 19902, NORSOK N-004, DNV-RP-C203 and AWS D1.1." },
        { term: "Evidence and decision", detail: "Each requirement linked to the evidence found and the engineer's decision on it." },
      ],
    },
    inputs: ["Client specifications", "Project design basis", "Drawing sets and calculation reports to review"],
    output: [
      "A requirement-by-requirement checklist with evidence for each item",
      "Non-compliances and gaps raised as findings with references",
      "An exportable QA/QC record of every engineer decision",
    ],
    faq: [
      {
        q: "Which offshore structural codes does Nazara check against?",
        a: "The codes your work is reviewed against, such as API RP 2A, ISO 19902, NORSOK N-004, DNV-RP-C203 and AWS D1.1, together with the client specification and project design basis for the job. Which clauses are covered is confirmed during scoping.",
      },
      {
        q: "Can the QA/QC record be shared with a certifying body?",
        a: "Yes. Each finding links the requirement, the evidence and the engineer's decision, and the record can be exported as a PDF report, CSV register or comment sheet.",
      },
      {
        q: "Does it work with our own client specification?",
        a: "Yes. Your client specification and project requirements are turned into the checklist, so the review follows the requirements of your job rather than a generic list.",
      },
    ],
  },
];

export function getUseCase(slug: string) {
  return USE_CASES.find((u) => u.slug === slug);
}
