# Design vocabulary: intent, pattern and behaviour

This is a curated decision aid, not a complete inventory or a fixed set of templates. Definitions and selection guidance below are original summaries; source links identify further authoritative reading. API details must be checked against the installed implementation. Read relevant entries, not the entire list for every small task.

The layers distinguish what a control is, how components are arranged, how people interact, and how feedback moves. An elastic slider is a range-control choice plus a motion treatment; the treatment must earn its place. The machine-readable [catalogue](design-vocabulary.json) contains the same guidance for retrieval.

## Range slider

**Layer:** control. Two handles select the lower and upper bounds of a numeric interval.

**Use when:** Use for quick exploration of a bounded numeric range; pair it with exact inputs when users need precision.

**Avoid when:** Avoid when choices are named categories, limits are unbounded, or precision is the only task. Do not conflate a two-ended interval with a single maximum budget.

**Variants:** Dual-thumb range; Single-thumb maximum; Range plus numeric inputs.

**Meaningful alternatives:** Two numeric fields for exact entry; Preset radio options for a small set of meaningful ranges.

**Interaction:** Keep minimum at or below maximum; clamp or reject invalid input explicitly. Label both thumbs distinctly; preserve keyboard step/Home/End behaviour and stable focus. Keep typed input and drag values synchronized; use onValueCommit for expensive work, not every pointer event.

**Motion:** Keep the thumb tracking the pointer immediately. Animate secondary feedback only; elasticity must not make the selected amount ambiguous.

**Implementation candidates:** slider, input, label. Verify available exports and APIs.

[Source and further guidance](https://www.w3.org/WAI/ARIA/apg/patterns/slider-multithumb/).

## Numeric input and stepper

**Layer:** control. A labelled numeric field, optionally with increment/decrement controls.

**Use when:** Use when exact values, units, bounds or repeatable increments matter.

**Avoid when:** Avoid for identifiers such as postcodes or account numbers; numerical appearance does not make something a quantity.

**Variants:** Direct input; Stepper; Prefix/suffix unit.

**Meaningful alternatives:** Slider for exploration; Select/radio for a few permitted quantities.

**Interaction:** Allow temporary editing states such as an empty field; validate on commit without silently changing intent. Expose unit, bounds and error; ensure keyboard entry works.

**Motion:** Value changes should be immediate; optional feedback must not move focus.

**Implementation candidates:** input, button, label. Verify available exports and APIs.

[Source and further guidance](https://ui.shadcn.com/docs/components).

## Discrete selection

**Layer:** control. A small set of labelled choices where selection determines a value or mode.

**Use when:** Use when all options are meaningful and seeing them together helps compare.

**Avoid when:** Avoid for dozens of options or when each item is actually navigation to a different document.

**Variants:** Single selection; Multiple toggles; Segmented mode switch.

**Meaningful alternatives:** Select for longer option lists; Tabs for switching related content panels.

**Interaction:** Make single versus multiple selection explicit. Keep selected state persistent and keyboard operable; do not confuse toggles with one-shot commands.

**Motion:** A small selection-indicator transition may clarify changes; avoid delayed selection.

**Implementation candidates:** toggle-group, toggle. Verify available exports and APIs.

[Source and further guidance](https://ui.shadcn.com/docs/components).

## Searchable selection / combobox

**Layer:** control. A query field with selectable matching options.

**Use when:** Use when users recognize the desired item but the list is too long to scan.

**Avoid when:** Avoid when users must compare many attributes simultaneously; a result table may be better.

**Variants:** Single selection; Multi-selection; Async results.

**Meaningful alternatives:** Select for short lists; Command menu for actions; Search-results page for rich comparison.

**Interaction:** Define matching and empty results; retain the query after temporary dismissal when useful. Support arrow navigation, Enter, Escape and labels; async results must not announce stale data.

**Motion:** Keep typing responsive; animate the popup using existing primitive behaviour.

**Implementation candidates:** command, popover, button. Verify available exports and APIs.

[Source and further guidance](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/).

## Command menu

**Layer:** control. A searchable collection of actions or destinations.

**Use when:** Use for broad command discovery and fast keyboard access.

**Avoid when:** Avoid as the only discoverable route to essential actions for novices.

**Variants:** Inline palette; Dialog palette; Grouped actions.

**Meaningful alternatives:** Visible toolbar for frequent actions; Combobox when choosing a field value.

**Interaction:** Group commands meaningfully, explain disabled actions and preserve keyboard navigation. Dismiss after the command commits; distinguish navigation from destructive actions.

**Motion:** Use existing dialog transitions; no delay before accepting keystrokes.

**Implementation candidates:** command, dialog. Verify available exports and APIs.

[Source and further guidance](https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/).

## Action button

**Layer:** control. A control that executes an action rather than navigating to a resource.

**Use when:** Use for a clear operation with an understandable result.

**Avoid when:** Avoid using a button for normal navigation or a link for an in-place action.

**Variants:** Primary; Secondary; Destructive; Icon with accessible name; Busy state.

**Meaningful alternatives:** Link for navigation; Toggle for persistent on/off state.

**Interaction:** Use verb labels; prevent duplicate submissions while preserving understandable busy feedback. Keep destructive intent clear and maintain focus after completion.

**Motion:** Press feedback may acknowledge action; do not delay the action to finish animation.

**Implementation candidates:** button. Verify available exports and APIs.

[Source and further guidance](https://ui.shadcn.com/docs/components).

## Button group and split button

**Layer:** composition. A grouping of related actions; a split button pairs a default action with a separate alternatives menu.

**Use when:** Use a split button when one action is clearly the common default and related variants exist. Use an ordinary group for equally visible related actions.

**Avoid when:** Avoid hiding critical equally likely choices behind the split menu or combining unrelated commands.

**Variants:** Adjacent action group; Primary action plus menu trigger; Icon-and-label pair.

**Meaningful alternatives:** Single button for one action; Menu-only button when no default exists; Toggle group for selected modes.

**Interaction:** Label the primary action and menu trigger independently. Opening the menu must not execute the primary action; preserve menu keyboard and focus semantics.

**Motion:** Use the menu primitive transition; keep the primary action immediate.

**Implementation candidates:** button, dropdown-menu. Verify available exports and APIs.

[Source and further guidance](https://ui.shadcn.com/docs/components).

## Floating action button

**Layer:** composition. A prominent action anchored above content, often near a viewport edge.

**Use when:** Use for one frequent creation action that must remain reachable in a large canvas or scrolling view.

**Avoid when:** Avoid in dense desktop toolbars, for several competing primary actions, or where it obscures content or mobile controls.

**Variants:** Icon-only with accessible label; Extended labelled action.

**Meaningful alternatives:** Sticky toolbar; Ordinary primary button in context.

**Interaction:** Keep placement stable with safe-area spacing and visible focus. Provide an accessible name and test overlap at narrow widths.

**Motion:** Subtle appearance can explain availability; avoid persistent bouncing.

**Implementation candidates:** button. Verify available exports and APIs.

[Source and further guidance](https://m3.material.io/components/floating-action-button/overview).

## Switch versus checkbox

**Layer:** control. A switch changes an on/off setting; a checkbox selects an item or records a boolean in a form.

**Use when:** Use a switch for an immediately applied setting; a checkbox for selection or a change committed with a form.

**Avoid when:** Avoid ambiguous save semantics or a switch whose off state cannot be understood.

**Variants:** Immediate switch; Form checkbox; Indeterminate selection checkbox.

**Meaningful alternatives:** Radio/segmented control for named alternatives; Button for a one-time operation.

**Interaction:** Associate a persistent label, expose checked/indeterminate state and preserve keyboard input. Report failed persistence honestly; do not leave a successful-looking state after rejection.

**Motion:** Use primitive state feedback; meaningful state must not depend on motion.

**Implementation candidates:** switch, checkbox, label. Verify available exports and APIs.

[Source and further guidance](https://www.w3.org/WAI/ARIA/apg/patterns/).

## Tabs

**Layer:** navigation. A compact switch between related content panels in one context.

**Use when:** Use when panels are peers and only one needs to be visible at a time.

**Avoid when:** Avoid when comparing panels side by side is essential or when each item should be a navigable page.

**Variants:** Automatic activation; Manual activation; Vertical tabs.

**Meaningful alternatives:** Navigation links for locations; Resizable panels for comparison; Accordion for stacked disclosure.

**Interaction:** Preserve tab/tabpanel relationships and arrow-key navigation. Use manual activation if switching is expensive; avoid destroying unsaved edits on panel change.

**Motion:** Keep focus stable; avoid unnecessary large panel slides during frequent switching.

**Implementation candidates:** tabs. Verify available exports and APIs.

[Source and further guidance](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/).

## Accordion and inline disclosure

**Layer:** control. A labelled trigger reveals a section without leaving its context.

**Use when:** Use for optional details that are not needed simultaneously.

**Avoid when:** Avoid hiding required instructions or information people repeatedly compare.

**Variants:** One section open; Multiple sections open; Single inline disclosure.

**Meaningful alternatives:** Persistent details; Tabs for peer views; Popover for short anchored inspection.

**Interaction:** Expose expanded state; keep trigger keyboard operable. Preserve user expansion choices during unrelated updates.

**Motion:** Height transitions should not obscure focus or make long content slow to access.

**Implementation candidates:** accordion. Verify available exports and APIs.

[Source and further guidance](https://www.w3.org/WAI/ARIA/apg/patterns/accordion/).

## Popover and hover preview

**Layer:** control. An anchored surface provides context about a nearby item.

**Use when:** Use a popover for short local inspection; hover/focus preview for optional supplementary context.

**Avoid when:** Avoid hover-only essential information, long sustained editing, or comparisons that require multiple details to stay open.

**Variants:** Click-to-inspect popover; Noninteractive hover preview; Inline citation with source link.

**Meaningful alternatives:** Inline expansion; Persistent detail panel; Dialog for a focused editing task.

**Interaction:** Support click and keyboard access; hover preview must also work on focus where appropriate. Keep source links explicit and label their destination; interactive links belong in a suitable interactive surface, not a tooltip.

**Motion:** Preserve primitive dismissal and collision behaviour; optional previews should not chase the pointer.

**Implementation candidates:** popover, button. Verify available exports and APIs.

[Source and further guidance](https://ui.shadcn.com/docs/ai-elements).

## Tooltip

**Layer:** control. A brief noninteractive explanation of a control.

**Use when:** Use for supplemental labels or short hints where the core task still works without it.

**Avoid when:** Avoid interactive links, required errors, source comparison or instructions available only on hover.

**Variants:** Text hint; Keyboard shortcut hint.

**Meaningful alternatives:** Visible label for essential meaning; Popover for interactive content.

**Interaction:** Expose hover and focus consistently; preserve dismiss behaviour. Keep accessible names independently meaningful.

**Motion:** Use the host delay and transition; do not make frequently used controls wait.

**Implementation candidates:** tooltip. Verify available exports and APIs.

[Source and further guidance](https://www.w3.org/WAI/ARIA/apg/patterns/tooltip/).

## Dialog versus persistent editor

**Layer:** composition. A focused surface supports editing or a consequential decision; persistence depends on the task.

**Use when:** Use a dialog for bounded work that benefits from focus. Use a persistent panel for long-lived editing or continuous comparison with the main view.

**Avoid when:** Avoid turning every small action into a modal or dismissing drafts during unrelated updates.

**Variants:** Modal dialog; Inline editor; Persistent side-by-side panel.

**Meaningful alternatives:** Popover for small local edits; Dedicated page for substantial authoring.

**Interaction:** Label the dialog and describe its purpose; restore focus on close. Preserve draft state appropriately; distinguish saving, discarding and sending.

**Motion:** Keep primitive entry/exit behaviour; avoid double animations.

**Implementation candidates:** dialog, textarea, input, button. Verify available exports and APIs.

[Source and further guidance](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/).

## Table and bulk actions

**Layer:** composition. Aligned rows and columns support comparing records across shared attributes.

**Use when:** Use for repeated structured records, sorting/filtering and multi-record operations.

**Avoid when:** Avoid for unrelated objects with inconsistent attributes or primarily spatial relationships.

**Variants:** Read-only table; Selectable table with bulk toolbar; Inline editable cells.

**Meaningful alternatives:** List for simple records; Cards for heterogeneous objects; Chart for quantitative patterns.

**Interaction:** Define whether selection spans filtered pages; keep bulk action scope visible. Use semantic table markup; add grid keyboard behaviour only when implementing a true interactive grid.

**Motion:** Keep row identity stable; subtle feedback may indicate updates without shifting the target.

**Implementation candidates:** table, checkbox, dropdown-menu, button. Verify available exports and APIs.

[Source and further guidance](https://ui.shadcn.com/docs/components).

## Master–detail composition

**Layer:** composition. A collection and a persistent detail area share one view.

**Use when:** Use when users repeatedly inspect items and need collection context.

**Avoid when:** Avoid for a single item or when the available width makes both panels unreadable.

**Variants:** Side-by-side list/detail; Stacked narrow layout; Detail with next/previous navigation.

**Meaningful alternatives:** Popover for occasional inspection; Dedicated item page; Table for simultaneous comparison.

**Interaction:** Keep selection and keyboard focus distinct; preserve scroll position. At narrow widths provide a clear way back to the collection and retain the selected item.

**Motion:** A restrained detail change can orient users; keep navigation and inputs stable.

**Implementation candidates:** button, separator. Verify available exports and APIs.

[Source and further guidance](https://ui.shadcn.com/docs/components).

## Connected workflow / node-link diagram

**Layer:** composition. Nodes represent steps or actors; connectors represent explicit dependencies or transfers.

**Use when:** Use when branching, merging, provenance or handoffs are necessary to understand the work.

**Avoid when:** Avoid for independent items with no relationships, long simple lists, or connections added only as decoration.

**Variants:** Sequential pipeline; Parallel branches with a join; Actor-to-tool graph.

**Meaningful alternatives:** Timeline for chronology; Swimlanes for ownership; List/queue for independent work.

**Interaction:** Represent actual dependency edges; a join cannot complete before required inputs. Offer focusable node inspection and a textual relationship summary; connectors should not be the only source of meaning. Keep node status separate from selection; scoped retry must not erase successful branches.

**Motion:** Animate state changes or active edges only when helpful; never let an animation completion advance the workflow.

**Implementation candidates:** card, button, badge, popover, progress. Verify available exports and APIs.

[Source and further guidance](https://ui.shadcn.com/docs/ai-elements).

## Swimlanes

**Layer:** composition. Parallel lanes group work by owner, role or system.

**Use when:** Use when responsibility and transfer between actors matter more than arbitrary visual ordering.

**Avoid when:** Avoid adding lanes for every trivial operation or suggesting that lane position itself establishes dependency.

**Variants:** Actor lanes; System lanes; Status lanes when explicitly labelled.

**Meaningful alternatives:** Node-link diagram for topology; Timeline for chronology; Table for assignments.

**Interaction:** Label lanes; expose handoff source and destination in text. Preserve readable order on mobile and keyboard access to each item.

**Motion:** A transfer transition may explain ownership change while stable lane labels anchor the view.

**Implementation candidates:** card, button, badge. Verify available exports and APIs.

[Source and further guidance](https://ui.shadcn.com/docs/ai-elements).

## Timeline and activity log

**Layer:** composition. An ordered record of events, with timestamps when meaningful.

**Use when:** Use to answer what happened and in what order.

**Avoid when:** Avoid implying causality from chronology or using a log instead of a visible current task.

**Variants:** Simple activity list; Grouped run trace; Expandable event details.

**Meaningful alternatives:** Node-link for dependencies; Queue for outstanding work; Status summary for the current state.

**Interaction:** Preserve event order and time zones; distinguish pending activity from completed facts. Do not steal scroll from users inspecting earlier events.

**Motion:** New-event feedback should be restrained; avoid replaying the entire history.

**Implementation candidates:** accordion, badge, button. Verify available exports and APIs.

[Source and further guidance](https://ui.shadcn.com/docs/ai-elements).

## Queue and task list

**Layer:** composition. A collection of work items with individual lifecycle and controls.

**Use when:** Use when multiple items can wait, run, fail or complete independently.

**Avoid when:** Avoid a connected pipeline when items have no dependency. Do not invent one global progress value without a meaningful denominator.

**Variants:** FIFO queue; Priority queue; Concurrent job list.

**Meaningful alternatives:** Workflow graph for dependent work; Timeline for history.

**Interaction:** Scope cancellation and retry; keep partial results and item identity. Distinguish queued from running and failed from cancelled.

**Motion:** A completed item may move only with clear continuity; maintain focus when rows leave.

**Implementation candidates:** progress, badge, button, dropdown-menu. Verify available exports and APIs.

[Source and further guidance](https://ui.shadcn.com/docs/ai-elements).

## Progress and loading feedback

**Layer:** feedback. Feedback communicates known progress, indeterminate work or missing content.

**Use when:** Use determinate progress when a truthful total exists; indeterminate feedback when it does not.

**Avoid when:** Avoid fabricated percentages or shimmering content that has actually failed.

**Variants:** Determinate bar; Indeterminate indicator; Skeleton; Empty/error state.

**Meaningful alternatives:** Status text for brief work; Step list for meaningful stages.

**Interaction:** Expose status without excessive announcements; provide recovery or cancellation where supported. Do not label a failed or overridden result as success.

**Motion:** Motion may signal active work; reduced motion must retain understandable status.

**Implementation candidates:** progress, badge. Verify available exports and APIs.

[Source and further guidance](https://ui.shadcn.com/docs/components).

## Detents and snapping

**Layer:** interaction. A control settles at meaningful increments or anchor values.

**Use when:** Use when actual permitted values or meaningful thresholds justify snapping.

**Avoid when:** Avoid invented price tiers, hidden value changes, or sticky snapping that prevents valid fine adjustments.

**Variants:** Fixed steps; Labelled thresholds; Optional snap points.

**Meaningful alternatives:** Continuous input for exploration; Explicit presets alongside exact entry.

**Interaction:** Make step size and anchors understandable; ensure keyboard and typed values use the same rules. Visual tick marks are not detents unless selection actually snaps.

**Motion:** A brief settle may communicate snapping; never allow animation to change the committed value.

**Implementation candidates:** slider, input. Verify available exports and APIs.

[Source and further guidance](https://www.radix-ui.com/primitives/docs/components/slider).

## Elastic resistance and spring feedback

**Layer:** motion. Visual resistance or spring-like feedback gives a direct-manipulation control a physical feel.

**Use when:** Consider for low-frequency exploratory dragging when the product tone supports it and bounds remain clear.

**Avoid when:** Avoid on precise financial entry, high-frequency keyboard actions or when overshoot could imply an invalid selected value. Do not add it solely because a slider exists.

**Variants:** Bounded visual resistance; Release spring; Gentle press response.

**Meaningful alternatives:** Immediate bounded tracking; Small opacity/colour feedback; No animation.

**Interaction:** Keep real values clamped and pointer tracking responsive; do not silently introduce a new input rule. Retarget or cancel on interruption; provide reduced-motion equivalence.

**Motion:** Consult the installed Emil companion for implementation judgement. Animate presentation, not the authoritative value.

**Implementation candidates:** Host-specific presentation; no standalone primitive implied. Verify available exports and APIs.

[Source and further guidance](https://github.com/emilkowalski/skills).

## Progressive disclosure

**Layer:** interaction. Reveal secondary information at the point where it becomes useful.

**Use when:** Use to reduce distraction while keeping the main action understandable.

**Avoid when:** Avoid hiding required context, repeated comparisons or essential actions behind several layers.

**Variants:** Inline expansion; Anchored inspection; Persistent detail on selection.

**Meaningful alternatives:** Always-visible detail for frequent comparison; Separate view for substantial work.

**Interaction:** Make the trigger discoverable and labelled; preserve opened context during unrelated changes. Choose hover, focus and click deliberately rather than making every interaction hover-only.

**Motion:** Disclosure motion should preserve continuity without slowing repeated work.

**Implementation candidates:** accordion, popover. Verify available exports and APIs.

[Source and further guidance](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/).

## Inline citation and source link

**Layer:** interaction. A reference marker attaches a claim to a source that can be inspected or opened.

**Use when:** Use where the relationship between a particular claim and its evidence matters.

**Avoid when:** Avoid source badges that imply verification without supporting evidence, or links hidden in a noninteractive tooltip.

**Variants:** Inline marker with popover; Direct labelled link; Source list for a whole artifact.

**Meaningful alternatives:** Plain link for navigation; Evidence comparison for conflicting claims.

**Interaction:** Keep the marker keyboard accessible and expose source title/context. Distinguish inspecting a preview from navigating to the original; retain provenance.

**Motion:** Use restrained anchored disclosure; no decorative motion implying certainty.

**Implementation candidates:** popover, button. Verify available exports and APIs.

[Source and further guidance](https://ui.shadcn.com/docs/ai-elements).

