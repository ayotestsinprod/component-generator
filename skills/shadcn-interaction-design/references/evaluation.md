# Evaluate usefulness and correctness

Scale checks to the change. A small control does not require a dashboard review; a rich workflow needs more than a screenshot. For comparisons keep the brief, fixture, container and theme constant and retain a baseline.

- **Task fit:** Can the person locate the information and complete the intended task? Are repeated actions efficient? Is anything essential unnecessarily hidden?
- **Real behaviour:** Exercise the normal path, changed input and relevant empty/loading/error states. Confirm what actions actually commit and what retry, cancel or undo means. Do not manufacture a conflict for a workflow that has none.
- **Foundation:** Verify the important imports, APIs and rendered behaviour. Custom layout is legitimate. Check whether adaptations have broken labels, keyboard operation, focus or theme consistency.
- **Composition:** Does the arrangement reflect the information's relationships? Can necessary comparisons happen without excessive opening and closing? Check realistic content length and volume.
- **Presentation:** Inspect narrow layouts, applicable dark mode and portaled surfaces. Check readability, overflow and contrast. Source inspection alone cannot verify appearance.
- **Motion:** For animated changes, check interruption, newest-state correctness, focus and reduced motion. Use the separate Emil companion for motion review when available; report whether actual playback was observed.

Record observed, failed or untested, with relevant evidence. Separate subjective taste from functional correctness. A self-assigned quality score is not an evaluation result.

## Generalisation tests

Use unrelated tasks, not only the cases that shaped the skill. Candidate briefs: a keyboard-first asset picker; bulk editing a product inventory; a room-booking calendar with overlapping availability; a document editor with revisions; a long-running import with partial failure; an analytics view with filtering and units. Include both AI and non-AI work, and vary scale and host constraints.

To evaluate the skill's effect, hold model/settings and task constant, compare with and without the skill, run multiple trials, and seek blind design review. These are proposed evaluations, not results. Installation tests do not establish model adherence or visual improvement.
