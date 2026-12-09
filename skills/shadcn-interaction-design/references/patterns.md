# Choose patterns from the work

Use this as a set of questions, not a taxonomy every UI must fit. Consult the [reference guide](reference-guide.md) for concrete starting points.

- **Find and select:** Is the user searching known items, exploring choices or invoking commands? Distinguish keyboard selection from committing an action; account for no results and retained queries.
- **Enter and edit:** Does input save immediately, submit as a batch or create a draft? Keep errors near their causes and preserve user work on failure. Inline editing may suit repeated work better than a modal.
- **Compare and analyse:** Which dimensions must remain visible together? Tables, aligned lists and charts can outperform cards. Preserve units, sorting/filtering scope and honest quantitative encodings.
- **Navigate and organise:** Are items a hierarchy, collection, schedule or board? Choose according to the relationship, not the visual trend. Selection and navigation are distinct; offer keyboard alternatives to drag when needed.
- **Read and create:** Is the artifact text, code, media or structured data? Consider a dedicated workspace, version history or diff. Chat is useful for conversation but need not contain the result or every control.
- **Monitor and recover:** What can run independently? Show progress only when known. Scope retry/cancel to actual operations and keep partial results visible when useful. A chronological log and dependency graph answer different questions.
- **Decide and commit:** Is the user inspecting, choosing, saving, approving or publishing? Give consequential actions truthful feedback and an appropriate recovery path. Not every task needs a confirmation gate.
- **Coordinate and explore:** Do spatial position, ownership or adjacency carry meaning? Consider lanes, trees, maps or domain graphics with accessible alternatives. Do not infer dependencies from presentation order.

These patterns can combine. Keep the scope requested by the user. Details can be inline, persistent or disclosed; choose based on frequency and comparison needs. Earlier [case studies](case-studies.md) illustrate a few combinations without defining the default shape.
