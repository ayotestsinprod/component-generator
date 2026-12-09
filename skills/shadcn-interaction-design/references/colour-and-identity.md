# Purposeful colour and recognisable identity

A neutral shadcn foundation does not require a monochrome workflow. Preserve the host surfaces and typography, then use colour where it helps distinguish state, source or action. Do not recolour every card or every tool to make the result look lively.

## Colour roles

Use host semantic tokens with light and dark variants: informative/active, waiting/warning, completed/success and error/destructive. Use a restrained accent for a meaningful selection or active path; use tinted surfaces sparingly. Accompany colour with text and, when helpful, a glyph. A deferred item is not a success and a brand's green logo does not indicate completion. Distinguish proposal, approved, applied and override states honestly.

Check legibility on the actual surface and in both themes. Do not use pale brand colours for essential small text. Give colour a stated role in the design contract. Existing Badge variants remain the foundation; scoped semantic status treatment is a justified addition when the host has no such variant. Avoid rainbow categories, arbitrary gradients, decorative side stripes and repeated inset boxes that add no information hierarchy.

## Named tools and logos

Use a sourced brand mark for a named product when available. Do not put a closed list of company names or embedded logo paths in the skill. Lucide-style symbols describe actions and generic concepts; Mail is not Gmail and Database is not MongoDB. “SQL” is a language/category, not a vendor logo; use a generic database icon unless a specific product is named.

Discover approved assets from the host first, then a verified brand asset or versioned icon catalogue. Keep source URL/version, license metadata and original geometry. Follow the available brand colour/monochrome treatment; do not invent, redraw from memory, distort or recolour a mark to communicate an error. Keep brand and status indicators separate. Use a quiet neutral backing or an authorised monochrome variant where contrast requires it.

At small sizes use consistent optical sizing, roughly 16–20 px for the total inline slot next to tool names, including any backing/padding; preserve aspect ratio with contain sizing and inspect optical balance; allow a little more space in source nodes. Keep text labels for clarity. Hide a redundant logo from assistive technology, or provide an accessible name when it is the only identity. A logo must never imply that a real account is connected when the component uses sample data.

Use a shared repository-backed resolver rather than a per-demo asset list. The host may expose `ToolLogo name={productName} slug={optionalVerifiedSlug}`. Prefer existing approved assets, otherwise resolve from a maintained catalogue. Simple Icons documents a CDN at `https://cdn.simpleicons.org/[slug]`; normalise uncomplicated names and accept a verified slug for exceptions. Wikimedia filenames are not reliably just company names: use a real catalogue/API result rather than inventing a Wikimedia URL. Preserve source attribution in the resolver documentation; never invent brand geometry.

Keep lookup policy in the shared host helper, not in each generated component. In a sandbox, allow the repository's image origin specifically; do not grant generated code general network access. Render external SVG as an image, not injected markup. Keep one stable-size slot during loading, success and failure. If the name is unknown, the mark is removed, or the request fails, show the first letter of the display name (S for Stripe, G for Google) with the company label. Reset failure state when the identity changes; do not retry indefinitely or replace it with an unrelated brand. Expose the same helper API to the generator, compiler and runtime. A valid catalogue slug can still fail, so do not promise universal coverage.

Repository documentation: https://github.com/simple-icons/simple-icons#cdn-usage . The CDN supplies repository marks, not necessarily full-colour official wordmarks. For production assets requiring a particular variant or immutable version, resolve and cache a verified asset with its provenance instead.

## Inspect as a composition

Review default, selected, working, error and resolved states in light/dark and narrow containers. Colour, logos and motion should clarify the same workflow; none compensates for the wrong decision model. Inspect dialogs inside the actual preview viewport: an official responsive default may still need a documented host adaptation to preserve a consistent radius and gutter.
