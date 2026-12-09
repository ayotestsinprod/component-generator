# Delivery route review

Build a dispatcher block for reviewing a proposed route change for three drivers and eight synthetic stops. Show current and proposed stop order, changed arrival windows and one conflict: moving a refrigerated delivery to another driver who lacks suitable equipment. Routes are independent alternatives, not sequential agent tasks.

The dispatcher can inspect a changed stop, exclude it from the proposal and apply the remaining feasible changes. Applying commits a local demo revision; undo restores the prior routes. Explain the operational constraint in a local disclosure, not a permanent wall of text. Use supplied deterministic fixtures; do not claim a real optimizer or routing API. No real dispatch messages.

Use the host's shadcn primitives, compact multiple surfaces when useful, and motion that makes a stop move understandable without delaying the decision. Include keyboard, narrow viewport and reduced-motion checks. Keep map graphics optional; the core decision must work without a map.
