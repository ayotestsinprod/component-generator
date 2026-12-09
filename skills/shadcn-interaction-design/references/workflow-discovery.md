# Clarify the workflow, not a questionnaire

Reconstruct actor, incoming item, current state, decision, side effect, exception and completion from the brief. Separate facts, consequential unknowns and reasonable implementation assumptions. Ask only where different answers produce a different interaction or state machine. A longer questionnaire is not automatically better discovery.

## High-value ambiguities

- **Relationship:** independent queue items, ordered dependent steps, or concurrent work? “The next card appears” describes presentation; it does not prove data dependence. For independent decisions, do not invent a wizard, shared project brief or downstream effects.
- **Commitment:** does approve accept a proposal, save a draft, send/publish, or release an agent? What feedback confirms that specific action? Ask only if not already clear.
- **User input:** does a freeform constraint change options, revise a draft, request another proposal or merely annotate? Show its material effect. Do not acknowledge text and then ignore it.
- **Exception:** what happens when evidence is missing, a tool fails or a preference conflicts? Ask for the important case; do not invent an arbitrary conflict merely to fill a second question.
- **Presentation:** watching versus deciding, expected item volume and whether people must compare items together. Ask only if this changes the component's scope.
- **Identity:** named tools, source systems and real sample fields. Use names already provided; ask about tools only if identity changes the workflow.

Phrase the actual ambiguity plainly with alternatives and a brief explanation of what the answer changes. Example: “Are these three independent approvals, or does each choice feed the next one?” Avoid abstract terminology and generic style questionnaires. Never ask the user for radius, easing, card anatomy or accessibility decisions the designer should own.

A complete brief may need no questions. A genuinely underspecified workflow may need several; prioritise the material ones and keep the effort proportionate. In a bounded app, allow a short adaptive set and make the workflow interpretation editable before generation. Report constraints honestly rather than asking performative questions for an inflexible implementation.

## First-delivery gate

Before rendering, compare the proposed interaction against the user's answers. Verify independence/dependencies, commit semantics, freeform-input effects, exception and result. Check labels and sample data support that story. Resolve avoidable contradictions before delivering. Carry the interpretation and answers into revisions and saved artifacts; never silently return to assumptions the user already corrected.
