---
name: shadcn-interaction-design
description: Design and implement reusable React components and composed blocks using shadcn and AI Elements. Use for workflow-to-component design, reference-informed composition, and interaction redesign; preserve the receiving project's foundation and requested scope.
---

# shadcn interaction design

Translate a person's task into a useful interaction. Explore the available component vocabulary before deciding the shape. The contribution of this skill is workflow understanding, composition and evaluation; upstream libraries remain the authority for their APIs and behaviour.

## Understand the task and the receiving project

Establish the requested unit (component, block or screen), who uses it, what they do, the data relationships, and what a successful action changes. Use [workflow-discovery.md](references/workflow-discovery.md) for consequential unknowns. A complete brief needs no interview. Do not invent an approval, conflict or agent sequence for a task that has none.

Inspect the project's components.json, dependencies, components/ui, theme, typography and nearby work. Use [foundation.md](references/foundation.md): shadcn is the primary component foundation; AI Elements is the first reference for agentic compositions; Base UI or Radix behaviour follows the host's actual choice. Preserve an existing compatible setup. Do not install an AI runtime for a static demonstration.

## Discover relevant references and components

Read [reference-guide.md](references/reference-guide.md) when selecting examples. It routes by user task rather than industry. Start with the relevant official pattern; consult a small number of external examples only when they address a design question. The [library directory](references/library-directory.md) is optional exploration, not a required reading list or an approved dependency list.

For a supplied URL, use [public-web.md](references/public-web.md). Distinguish retrieved documentation, observed rendered states and accessible source. Do not claim visual inspection from HTML text. A library supporting the shadcn CLI does not necessarily share the host's primitive foundation or theme.

Use [primitive-reuse.md](references/primitive-reuse.md) to discover existing controls and compositions. Verify actual APIs before using them. Search broadly enough to find a table, command menu, editor, calendar, tree or queue when appropriate; do not default to cards and dialogs. Custom layout, domain graphics and new compositions remain legitimate.

## Enrich the brief before code

Follow [design-enrichment.md](references/design-enrichment.md) and retrieve relevant entries from the [design vocabulary](references/design-vocabulary.md). Choose one approach with a short rationale, meaningful alternatives, interactions and component feasibility. This pass supplies design terminology the user may not know; it must not invent their requirements. Pass the approach into implementation and keep it with revisions.

## Choose the composition

Use [composition.md](references/composition.md) and [patterns.md](references/patterns.md) to choose an arrangement from the task's relationships, volume and interaction frequency. For an ambiguous layout, compare plausible alternatives. Do not require multiple designs for an obvious small change.

Keep a proportionate design note outside the product UI: task and scope; important states and commitment; chosen arrangement and disclosure; relevant primitive/source mapping; reference evidence and limitations; checks to perform. Record consequential decisions, not an exhaustive compliance form. Existing project notes may serve this purpose.

Keep the host's tokens and visual language. Apply [colour-and-identity.md](references/colour-and-identity.md) where state or tool identity matters. Typography, density and surface choices should fit the host and task, not a universal pixel recipe. Details may stay visible when comparison or repeated use warrants them; progressive disclosure is a tool, not a rule to hide everything.

## Implement behaviour, then motion

Implement the real states and actions first, with reusable props/data separate from demo fixtures. Preserve keyboard operation, focus, truthful feedback and theme behaviour. Do not mistake a source timestamp for authority, a draft for a sent message, or a proposal for an applied change.

Follow [motion.md](references/motion.md) for the separately installed **Emil Kowalski — Skills for Designers and Engineers** companion. Discover and read its relevant installed skill when available; do not claim that this repository contains his guidance or silently install it. Preserve existing primitive transitions. Missing companion guidance does not block ordinary component work: report the limitation and use the host's documented behaviour. Add custom motion only when it serves the task and can be checked.

## Evaluate the result

Use [evaluation.md](references/evaluation.md) proportionately: inspect representative states, meaningful user input, keyboard/focus, narrow layouts and applicable reduced-motion behaviour. Check actual primitive usage and custom changes; importing a component is not proof that its behaviour is preserved. State what was run and what remains untested. Passing packaging checks is not evidence of visual quality.

The [case studies](references/case-studies.md) are optional historical examples, not templates for every output. For claims of repeatability, use unrelated tasks and independent review rather than reusing only the examples that shaped this skill.
