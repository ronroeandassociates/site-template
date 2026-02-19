export type CanonArea = "field" | "stack" | "authority";
export type CanonKind = "definition" | "model" | "architecture" | "note";
export type CanonStatus = "public" | "draft" | "private";

export type CanonEntry = {
  slug: string;
  title: string;
  area: CanonArea;
  kind: CanonKind;
  status: CanonStatus;
  version: string; // e.g., v0.1, v1.0
  summary: string;
  updated: string; // ISO date: YYYY-MM-DD
  sections: Array<{ heading: string; body: string[] }>;
};

export const CANON_AREAS: Record<CanonArea, { label: string; desc: string }> = {
  field: {
    label: "Field Definition",
    desc: "Definitions, primitives, and boundary conditions for Formation Architecture.",
  },
  stack: {
    label: "Institutional Stack Models",
    desc: "Layered reference architectures: constitutional layers, roles, and decision systems.",
  },
  authority: {
    label: "Authority Signal Engineering",
    desc: "Legitimacy patterns, signal flow, and credibility scaffolding over time.",
  },
};

export const CANON_ENTRIES: CanonEntry[] = [
  {
    slug: "formation-architecture-field-definition",
    title: "Formation Architecture — Field Definition",
    area: "field",
    kind: "definition",
    status: "draft",
    version: "v0.1",
    updated: "2026-02-18",
    summary:
      "Definition and boundaries of the field; core primitives and what the discipline is not.",
    sections: [
      {
        heading: "Definition",
        body: [
          "Formation Architecture is the discipline of making an institution’s invisible scaffolding explicit—then designing it to endure.",
          "The core problem: institutions fail when governance, structure, and authority are implicit, inconsistent, or unmaintained.",
        ],
      },
      {
        heading: "Boundaries",
        body: [
          "Not trend-driven productivity content.",
          "Not vibes-based frameworks without primitives, definitions, or verification discipline.",
        ],
      },
      {
        heading: "Primitives",
        body: [
          "Boundary: what the system is responsible for (and what it is not).",
          "Charter: the declared purpose and constraints of a governed unit.",
          "Authority: legitimacy and decision rights as a designed signal system.",
        ],
      },
    ],
  },
  {
    slug: "institutional-stack-layer-model",
    title: "Institutional Stack — Layer Model",
    area: "stack",
    kind: "model",
    status: "draft",
    version: "v0.1",
    updated: "2026-02-18",
    summary:
      "A layered model for institutional legibility: constitutional layers, roles, boundaries, and execution alignment.",
    sections: [
      {
        heading: "Model overview",
        body: [
          "Institutions can be understood as a stack: constitution → governance → roles → processes → artifacts → telemetry.",
          "Legibility requires explicit boundaries between layers and explicit ownership of artifacts.",
        ],
      },
      {
        heading: "Invariants",
        body: [
          "No charter, no project.",
          "Ownership must be explicit or the artifact is not canonical.",
        ],
      },
    ],
  },
  {
    slug: "authority-signal-integrity",
    title: "Authority Signal Engineering — Signal Integrity",
    area: "authority",
    kind: "model",
    status: "draft",
    version: "v0.1",
    updated: "2026-02-18",
    summary:
      "Authority as signal: legitimacy patterns, signal decay, and credibility scaffolding over time.",
    sections: [
      {
        heading: "Claim",
        body: [
          "Authority is not a vibe; it is a signal system with inputs, validation, and decay.",
          "Institutions must design for signal integrity: clear claims, verification, and durable proofs.",
        ],
      },
      {
        heading: "Failure modes",
        body: [
          "Over-claiming without proof.",
          "Ambiguous ownership of canonical statements.",
          "Inconsistent enforcement of boundaries and charters.",
        ],
      },
    ],
  },
];

export function getCanonEntry(slug: string) {
  return CANON_ENTRIES.find((e) => e.slug === slug) || null;
}

export function groupCanonByArea() {
  return CANON_ENTRIES.reduce<Record<CanonArea, CanonEntry[]>>(
    (acc, entry) => {
      acc[entry.area].push(entry);
      return acc;
    },
    { field: [], stack: [], authority: [] }
  );
}

export function isPublic(entry: CanonEntry) {
    return entry.status === "public";
  }
  
  export function getPublicCanonEntries() {
    return CANON_ENTRIES.filter(isPublic);
  }
  
  export function getPublicCanonEntry(slug: string) {
    const entry = getCanonEntry(slug);
    return entry && isPublic(entry) ? entry : null;
  }
  
  export function groupPublicCanonByArea() {
    return getPublicCanonEntries().reduce<Record<CanonArea, CanonEntry[]>>(
      (acc, entry) => {
        acc[entry.area].push(entry);
        return acc;
      },
      { field: [], stack: [], authority: [] }
    );
  }
  

export function statusLabel(status: CanonStatus) {
  if (status === "public") return "Public";
  if (status === "draft") return "Draft";
  return "Private";
}

export function kindLabel(kind: CanonKind) {
  if (kind === "definition") return "Definition";
  if (kind === "model") return "Model";
  if (kind === "architecture") return "Architecture";
  return "Note";
}
