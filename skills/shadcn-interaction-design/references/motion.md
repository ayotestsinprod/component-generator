# Motion pass using Emil Kowalski’s guidance

Use the pinned upstream [animate skill](emil/skills/animate/SKILL.md) to build motion, then check it against [animation standards](emil/skills/review-animations/STANDARDS.md). Read the [recipes](emil/skills/animate/RECIPES.md) when a matching interaction needs custom motion. For a requested standalone animation review, use [review-animations](emil/skills/review-animations/SKILL.md). Upstream files are unmodified; [provenance](emil/provenance.json) records their commit and hashes, and [LICENSE](emil/LICENSE) preserves the MIT notice. Do not invent a competing timing or easing catalogue.

## Two passes, one first delivery

1. **Structure and behaviour:** compose the installed shadcn primitives, establish the states, implement the real decision, changed input, error, completion and undo. The UI must work without animation. This is an internal implementation stage, not the delivered static draft.
2. **Motion and review:** apply the upstream frequency/purpose gate, select existing motion tokens or upstream values, implement justified transitions, then review and repair against the animation standards before delivery. Keep the component compact and preserve its workflow. Include an honest motion summary in the design contract: trigger, affected element, purpose, frequency, properties, duration/easing, interruption and reduced-motion behaviour, plus what deliberately stays instant.

The first user-visible artifact includes both passes. A prompt-to-component host may do both within one model request; that is instruction-level self-review, not separate model calls, automatic lint enforcement or independent visual QA. Do not claim that a model has watched or measured the animation without actual browser evidence.

## Host composition takes precedence

Reuse the existing primitive's motion and lifecycle before adding anything. Do not wrap an animated Dialog/Popover in a second entry animation, rewrite its chrome, or swap the host's Radix foundation for Base UI just because an upstream recipe uses Base UI attributes. Translate recipes through the installed primitive API only when a custom treatment is necessary; origin and open/closed attributes must actually exist in that host.

Upstream skills are motion references within this workflow. Their standalone greetings, report formats and cross-skill routing do not replace the user's deliverable or the host's structured response schema. Preserve existing dependency constraints. Use only packages and helpers actually available in the receiving project. If a recipe recommends a library, verify its installation and API before importing it. Read the bundled dependent references when needed; do not assume that every host exposes all of them automatically.

Keep the whole card, inputs, open popovers and focused controls stable. For rapidly changing values use retargetable transitions or an instant update. Do not add repeat animations merely because a helper is available.

## Workflow invariants

Animation must never determine whether an approval, rejection or save actually happened. Commit state immediately; motion can communicate the change. Maintain accurate values and provenance during transitions. An independent inbox item must not acquire an invented dependency through a sequence animation.

Preserve stable item keys. Clean up timers, listeners and animation frames on interruption and unmount. Rapid updates must settle on the newest valid state without closing an inspection or stealing focus. Keep routine keyboard-driven actions immediate; never delay their state change or navigation for animation.

Only explicit demo playback may use a timer to simulate progress. Provide play/pause, step and reset when a demonstration needs playback, and stop at human decision gates. Do not add an autoplay loop to normal product UI.

Respect prefers-reduced-motion for both CSS and JavaScript. Retain gentle fades only if they aid comprehension and the host policy allows them. Preserve stricter host preferences rather than bypassing them. Gate hover movement to fine pointers that support hover. Status and essential information must remain readable without animation or colour.

## Verification

Exercise normal updates, rapid repeated updates, an open disclosure during change, undo, keyboard operation and reduced motion. Verify entry/exit lifecycle and focus, not just the existence of an animation class. Review narrow containers and portaled surfaces. Report which checks ran and which aspects of motion still need visual judgment. A static source check cannot establish smoothness or a quality score.
