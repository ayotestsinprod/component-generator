---
name: shadcn-interaction-design
description: Design and implement reusable React components or composed blocks on a shadcn foundation, especially stateful AI workflows. Use for prompt-to-component work, interaction redesign, or requests for consistent shadcn design quality. Complements shadcn API guidance; does not turn a component request into a full application.
---

# shadcn interaction design

Make a reusable interaction that belongs in its host product. Start with the user's decision and the states they need to understand. A familiar-looking card is not sufficient.

## Establish the foundation

Inspect the host's `components.json`, package manifest, installed `components/ui`, font assets, tokens and nearby components. Reuse its base library and theme. If absent, choose one supported shadcn foundation and state that choice; do not silently replace the host's stack. Read [foundation.md](references/foundation.md) for sourcing and composition. Use the official shadcn skill when available for CLI/API work; this skill supplies the design decisions it does not settle.

## Discover primitives before implementation

Before writing component markup or CSS, read [primitive-reuse.md](references/primitive-reuse.md). Map each standard surface, control and disclosure to an installed component or a matching official registry item. Inspect its actual exports, anatomy and a usage example; links or remembered APIs are not discovery evidence.

Missing locally does not mean unavailable. Add the matching official component and its dependencies within the authorized project scope before composing it. Preserve the host's shadcn style and Base UI or Radix foundation; do not replace the foundation merely because current documentation defaults to another variant. If installation or lookup is unavailable, report the concrete limitation and choose a supported composition only when it still meets the workflow. Never silently replace a missing standard primitive with a lookalike.

Use existing primitives for standard surfaces and behaviour. Custom markup and CSS are for domain graphics, layout, data and interaction orchestration that the library does not supply. Preserve primitive anatomy, variants, tokens, responsive defaults and accessibility behaviour. Any exception or style override must identify the specific workflow requirement and why existing composition is insufficient. Record source provenance and local changes.

## Write a short design contract before implementation

Keep this with the test case or implementation notes, not inside the product UI:

- **Unit:** component, composed block, or screen; what fits inside it and what belongs to its host.
- **Decision:** what the person must understand or choose.
- **State sequence:** idle → work → exception → choice → result, adapted to the actual workflow. Name state-changing events and persistence boundaries.
- **Disclosure:** what is visible at rest, on focus/hover, on click, and only during a consequential action.
- **Composition:** UI role → primitive and subcomponents → verified source/import → installed or needed dependency; identify domain-specific code, justified exceptions, token/font source and target container constraints.
- **Colour and identity:** roles for accent/status colours, light/dark tokens, known tool identities and sourced logo availability; keep status separate from brand identity.
- **Motion:** event → animated element → purpose → timing → interruption and reduced-motion behaviour; distinguish product events from demo playback.
- **Acceptance:** observable behaviour plus visual checks; identify subjective judgments separately.

Read [workflow-discovery.md](references/workflow-discovery.md) before clarification. Ask only about consequential unknowns, with no fixed question quota. Clarify independent items versus dependent steps, what a human action commits, and how freeform input changes the result when these are ambiguous. Infer supplied facts and own routine visual decisions; do not make the user do the design work.

## Inspect public references

When a prompt includes a reference URL, follow [public-web.md](references/public-web.md). Use the host’s browser to inspect the rendered demo and meaningful states, and web tools for supporting documentation. Record the evidence and access limitations. There is no vendor allowlist in this skill; browser capabilities come from its host.

## Choose the visual composition

Read [composition.md](references/composition.md) before choosing a layout. Identify entities and relationships, consider two arrangements, and record the chosen hierarchy, durable artifacts, disclosure and responsive structure in the contract. Translate references only from evidence actually retrieved or observed. A bounded component need not be one enclosing card.

## Design the sequence, then compose

Read [patterns.md](references/patterns.md) for stateful AI interactions.

Read [colour-and-identity.md](references/colour-and-identity.md) when distinguishing workflow states, sources or named tools. Show information where it is acted upon. Keep a compact resting state by deferring details, not by making essential text tiny. Prefer the host's 14px control/body scale and 12px secondary metadata; adjust only with evidence from the reference and readability checks. Use host spacing/radius tokens, a single font family, and a restrained set of weights. Do not invent a new visual language per component.

For a component request, omit page headings, navigation, dashboard metrics, explanation panels and installation UI from the component itself. A documentation page can surround it. A block can legitimately compose several small components; do not force every workflow into one tiny card.

Choose one disclosure surface per intent:
- Tooltip: short, nonessential label; never the sole carrier of evidence or required actions.
- Popover: local evidence or a small decision attached to the triggering field.
- Dropdown menu: a compact list of commands; use its keyboard semantics.
- Dialog: longer writing, multi-field input, or an override that needs acknowledgement.
- Sheet/persistent panel: sustained comparison or cross-item work, when justified by the task.

Keep inspection separate from commitment. Use hover/focus to illuminate relationships, click to inspect, and an explicit action to commit. A resolution must change the state; an override must not become a green success. A later source is not automatically authoritative.

Before the first delivery, follow [motion.md](references/motion.md): first establish the working shadcn structure and behaviour, then apply the bundled Emil Kowalski animation guidance and review standards. Deliver the resulting component with justified motion already included; do not require the user to ask for an animation revision. Preserve existing primitive transitions. Keep the frequency/purpose gate: an instant update is correct when motion would hinder the task. The adapter explains host constraints, workflow truth, reduced motion and the difference between self-review and visual verification.

## Implement and evaluate

Before the first delivery, simulate a normal action, changed user input, an exception, and undo/reset against the contract. Resolve discrepancies without waiting for user feedback. Review the narrow and dark presentation, including portals, layout density and motion. This is self-review, not a claim of independent visual testing or a numerical quality score.

Audit for reinvention before delivery: verify that the mapped primitives are actually used, remove hand-built substitutes, and review custom styles for overrides of primitive surfaces. Follow the linting boundary in [primitive-reuse.md](references/primitive-reuse.md); passing a heuristic is not proof of visual fidelity. For prompt-to-component products, keep the model catalogue, compiler allowlist, preview exports and generated CSS coverage synchronized. Do not claim runtime enforcement when only prompt instructions exist.

Keep reusable data/props separate from demo fixtures. Preserve source/decision provenance where relevant. Use semantic theme tokens, including portaled surfaces; test the host's dark mode rather than hardcoding white overlays. Use one primitive family consistently and keep its focus, dismissal and collision-handling behaviour.

When improving an existing design, preserve a runnable baseline and compare the same fixture and states in the same container. Read [evaluation.md](references/evaluation.md). Inspect at least the resting, exception and resolution surfaces, plus keyboard dismissal and a narrow viewport. Test the state transitions that could misrepresent a user's decision. Do not write tests that merely assert your chosen CSS classes.

Report what changed, the checks actually performed, and what remains subjective or untested. One improved example is a case study, not evidence of general repeatability. Never label self-review as independent evaluation or invent a numerical quality score.
