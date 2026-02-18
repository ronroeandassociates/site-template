# Repository Structure
## Institutional File Taxonomy & Organizational Doctrine

This document defines the structural organization of the Foundation Architect Institute repository.

It exists to:

- maintain long-term architectural clarity
- prevent structural entropy
- align development with institutional doctrine
- support scalable institutional growth

This structure follows Formation Architecture principles and institutional governance standards.

---

# Structural Philosophy

The repository is organized according to three core principles:

1. Conceptual hierarchy mirrors intellectual hierarchy.
2. Structure reduces cognitive load for contributors.
3. Documentation is treated as architecture.

---

# Top-Level Directory Structure

foundationarchitect-site/

├── app/  
├── components/  
├── lib/  
├── styles/  
├── public/  
├── docs/  
├── scripts/ (optional)  
└── configuration files

---

# Directory Definitions

## app/

Purpose:

Primary Next.js application routes.

Responsibilities:

- page routing
- layout architecture
- high-level UI composition

Guidelines:

- Keep route structure semantic.
- Avoid business logic here where possible.

---

## components/

Purpose:

Reusable interface modules.

Examples:

- navigation systems
- layout primitives
- typography components
- content blocks

Rules:

- Components must be modular.
- Avoid deeply nested dependencies.

Naming:

PascalCase descriptive naming.

---

## lib/

Purpose:

Shared logic and utilities.

Examples:

- data formatting
- API connectors
- helper functions
- domain logic modules

Guidelines:

- Avoid UI code here.
- Maintain separation between presentation and logic.

---

## styles/

Purpose:

Global styling framework.

Includes:

- Tailwind configuration
- typography definitions
- color tokens
- spacing system

Principle:

Design tokens define system identity.

---

## public/

Purpose:

Static assets.

Examples:

- images
- icons
- OpenGraph assets
- fonts (if required)

Rules:

- Avoid storing large unused assets.
- Optimize for performance.

---

## docs/

Purpose:

Institutional documentation layer.

Core Files:

README.md — operational onboarding  
ARCHITECTURE.md — structural doctrine  
CONTRIBUTING.md — governance workflow  
INSTITUTIONAL_STACK.md — authority architecture  
REPO_STRUCTURE.md — taxonomy definition

Principle:

Documentation reflects institutional architecture.

---

## scripts/ (optional)

Purpose:

Operational automation scripts.

Examples:

- deployment helpers
- build automation
- maintenance utilities

Rules:

- Scripts must include usage comments.
- Avoid embedding secrets.

---

# Configuration Files

Common examples:

package.json  
tailwind.config.js  
tsconfig.json  
next.config.js  

Guidelines:

- Keep configuration minimal.
- Document significant changes.

---

# Naming Doctrine

Guidelines:

- Use descriptive semantic naming.
- Avoid abbreviations unless standardized.
- Align naming with institutional terminology.

Examples:

CanonicalLayout.tsx  
AuthorityHeroSection.tsx  
FormationDiagram.tsx

---

# Architectural Separation Rules

Maintain clear separation between:

Presentation Layer → components/  
Application Layer → app/  
Logic Layer → lib/  
Documentation Layer → docs/

Do not mix responsibilities.

---

# Documentation Governance

Documentation must be updated when:

- architectural changes occur
- major components added
- deployment model changes
- institutional role shifts

Documentation is not optional.

---

# AI Development Compatibility

This structure supports AI-assisted workflows.

Guidelines:

- AI-generated files must follow taxonomy.
- Avoid arbitrary folder creation.
- Preserve institutional naming conventions.

---

# Scaling Strategy

As platform grows, consider adding:

app/(marketing)/  
app/(canon)/  
app/(research)/  

This maintains conceptual clarity at scale.

---

# Institutional Doctrine Alignment

This structure aligns with:

- Formation Architecture Model
- Doctrine OS governance principles
- Institutional Authority Flywheel
- Canon Narrative Spine

---

# Institutional Notice

This repository contains proprietary institutional intellectual property.

Unauthorized reproduction prohibited.

---

Foundation Architect Institute
Institutional Architecture Canon
