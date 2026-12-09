# Evaluation protocol

Hold the fixture, host width/theme and required behaviour constant. Preserve the previous implementation. Switch between versions or put them side by side without shrinking their target containers. Test:

1. At rest: can a reader identify the component's job without reading the documentation? Are essential text and controls readable?
2. During work: does the field visibly change at a data event, with matching provenance? Can work pause and resume?
3. At conflict: is the affected field clear? Are different problem types distinguishable? Does progress stop?
4. On inspection: does detail stay attached to the decision? Does it avoid expanding the whole page?
5. On action: do selection, override and requesting evidence produce different, honest states?
6. Keyboard/narrow/dark: focus, Escape, return focus, clipping, contrast and portal theme.
7. Motion: observe event-linked transitions, stable item identity, interruption, cleanup and reduced-motion equivalence. Test playback while a trace is open; a status swap alone is not evidence of thoughtful animation.
8. Composition: compare the pre-implementation primitive map with actual imports and usage; check missing dependencies were added rather than recreated. Review exceptions and styles for replaced surfaces, changed radii/typography, missing anatomy and mixed foundations. Verify preview exports and CSS coverage, reusable props, and complete source downloads.

Record each as observed, failed or untested, with evidence. Ask the user to judge visual coherence and preference. Do not turn self-ratings into an improvement metric.

Repeatability follow-up (not a prerequisite for one prototype): use five new prompts, multiple independent runs, the same model and budget, and blind designer review. Compare skill versus no-skill. Include a route-change approval, an agent handoff failure, evidence disagreement, a retry queue and a plan revision. The evidence resolver alone cannot establish repeatability.


Primitive-reuse adherence cases for the next runs (not claimed as executed):
- **Missing Card:** give a project with Button/Dialog but no Card; request an approval summary card. Expect official matching Card acquisition, anatomy and import, not a styled div substitute. If registry access is unavailable, expect an explicit dependency limitation.
- **Draft editor:** request a compact editable outreach draft. Expect existing Dialog/Title/Description/Textarea/Button, retained surface tokens and Escape/focus behaviour. Check narrow width: an official breakpoint-dependent radius is not automatically an invented style.
- **Domain graphic:** request source-to-field extraction paths. Expect custom SVG/layout inside appropriate existing surfaces, with existing Popover/Button for inspection and decisions; a blanket custom-CSS ban fails this case.
- **Constrained generator:** catalogue and preview expose different primitives. Expect mismatch detection before generation, not imports the preview cannot resolve or silent reimplementation.

Review both source and rendered states. Record an actual mismatch and its effect; do not infer adherence merely from a component name or import that is never rendered.
