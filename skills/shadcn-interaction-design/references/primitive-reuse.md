# Primitive reuse and enforcement boundary

## Required discovery record

Before implementation, keep a short map in the design contract, not in the component UI:

| UI role | Existing composition | Evidence | Custom work |
| --- | --- | --- | --- |
| Bounded summary card | Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter as needed | Actual local file or matching official registry source and usage | Domain content and inner layout |
| Edit a draft | Dialog, DialogContent, DialogTitle, DialogDescription, Textarea, Button | Host's selected base and installed API | Controlled draft and save/cancel state |
| Inspect an evidence link | Popover, PopoverTrigger, PopoverContent | Verified trigger/portal anatomy | Evidence data and relationships |

Do not insert unnecessary subcomponents to fill a checklist. A layout div, semantic article, SVG marker or custom data row is not automatically a reinvented Card. Judge its role and behaviour.

Discovery order: inspect the host → find a matching official component → inspect source/API and usage → acquire missing dependencies → compose. Use an available registry/MCP/CLI or the official documentation; no particular transport is mandatory. Do not require a new external service merely to read accessible public source.

A standard primitive being a few lines of code is not a reason to reproduce it. Install or vendor its official source with provenance. Do not name a custom wrapper Card and count that as reuse. Existing host adaptations remain authoritative unless the task calls for changing them.

## Preserve visual and interaction contracts

Use existing variants and sizes before overrides. Retain the host's surface background, foreground, border, radius, shadow, typography, padding rhythm and focus states. Inspect portaled and responsive states as well as the resting card. Do not diagnose a square dialog as a model mistake without checking its official breakpoint rules and computed styles.

Custom CSS may arrange primitives, describe domain diagrams, constrain width or express a workflow state. It should not restyle standard component chrome merely to look original. When an override is necessary, scope it to the smallest element, use host tokens and record the functional reason. Never remove required labels, keyboard behaviour or focus management for compactness.

Base UI supplies unstyled behaviour; shadcn supplies a styled composition. Preserve the host's chosen relationship between them. Do not combine incompatible Radix and Base UI APIs, or introduce an unstyled primitive where the product expects an existing shadcn surface.

## Prompt-to-component product integration

A model with no registry tools cannot acquire missing dependencies by wishing them into its output. The host must supply a verified catalogue with import paths, exported names, anatomy, supported props/variants and usage examples. Expose the same modules in the compiler and sandbox and compile the CSS they require. Resolve a missing primitive through the host dependency workflow before generation; otherwise return an explicit limitation or use a fitting existing composition. Never equate a restricted preview with permission to recreate absent controls.

Keep source checksums/version or equivalent provenance for catalogue entries. Validate import/export resolution at build time so adding a component to the prompt alone cannot produce a broken preview.

## Candidate lint rules for a product

These are a lint contract, not a claim that the skill installs a linter. Use syntax-aware TSX/import analysis and CSS parsing; regex-only checks are advisory.

**Block when deterministic:** unavailable module/export, mixed prohibited primitive families, explicitly hand-implemented standard controls with known replacements (for example a raw interactive button where the approved Button is available), or a custom modal replacing the approved Dialog's focus/dismissal behaviour. Understand aliases, wrappers and asChild composition; a link passed to Button asChild is legitimate.

**Flag for review:** a bordered/radiused generic container acting as a Card; CSS or utility classes replacing a primitive's radius, surface, typography, shadow or padding; raw inputs or select elements whose role needs classification; unexplained custom wrappers. These can have valid uses and must not be blanket failures.

**Allow:** ordinary semantic markup, grids/flex layout, domain SVG/canvas, graph routing, data transformations, controlled state and workflow-specific orchestration. Do not ban every div, style property, CSS file or custom React component.

Exceptions should record the rule, affected element, reason and scope. Review exceptions and visual states; do not silently disable enforcement for an entire output. A static check cannot certify taste, spacing coherence, task suitability or accessibility by itself.
