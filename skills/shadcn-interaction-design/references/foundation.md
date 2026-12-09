# Foundation and provenance

Checked 5 December 2026. Verify installed-version APIs before use; these links are references, not permission to change unrelated configuration.

- Principles: https://ui.shadcn.com/docs — editable source, composition, distribution, considered defaults, AI readiness.
- Official implementation skill: https://ui.shadcn.com/docs/skills — project detection, APIs, CLI, registry and theming. Our skill adds interaction scope and evaluation rather than duplicating its command reference.
- Theme tokens: https://ui.shadcn.com/docs/theming — background/foreground, card, popover, muted, accent, destructive, border, input and ring. Use the host's representation (OKLCH vs HSL), not an assumed conversion.
- Registry: https://ui.shadcn.com/docs/registry — source distribution; retain licensing.
- Primitives: https://ui.shadcn.com/docs/components/popover and https://ui.shadcn.com/docs/components/dialog — choose the installed base variant; do not mix APIs from Base UI and Radix.

Aesthetic references are separate from API authority. Record what you borrowed: e.g. source-to-field trace, classic inset tray, or compact conflict popover. Do not fetch gated source or imply a paid kit is included.

If the host lacks Tailwind, either add a scoped, supported build for official components or clearly label an adaptation. Do not claim fidelity from naming a class `shadcn`. Keep resets and typography from leaking into unrelated UI. Portals need theme tokens too.

For a reproducible test, retain: dependency lockfile, registry/source provenance, baseline revision, fixture, design contract, and observed results. A distributable component must include every local dependency or explain the required imports.
