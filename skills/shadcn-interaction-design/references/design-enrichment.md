# Enrich intent before generating code

Follow: user brief → understand the task → retrieve relevant patterns → choose one design → check components → generate → verify.

## Understand

Retain the user's actors, data, actions, constraints and commitment semantics. Resolve consequential ambiguities using workflow-discovery guidance; do not make the user specify component names or animation curves. Distinguish supplied facts from designer assumptions. Do not infer a graph just because the word “workflow” appears.

## Retrieve

Use the [vocabulary](design-vocabulary.md) and its [structured catalogue](design-vocabulary.json). Match by intent and behaviour as well as literal component names. Read definitions, use/avoid conditions, variants and alternatives for relevant candidates. Consult the reference guide and official APIs when the catalogue is insufficient. A ranked keyword shortlist is a retrieval aid, not a designer decision or a universal taxonomy.

## Choose one design

Produce one design approach before TSX: task summary; selected patterns and reasons; layout and relationship model; interactions; motion purpose; responsive behaviour; important checks; and explicit limitations. State the meaningful alternative and why the chosen approach fits better. This is a rationale, not multiple generated options or an extra selection gate.

A price-range brief may lead to two thumbs plus exact fields. Detents need meaningful increments; elasticity is optional presentation and must not compromise precise values. A connected workflow may need nodes and edges when actual branching/joining matters; independent tasks may instead need a queue. Do not embellish the task with invented approvals, business rules or dependencies.

## Check feasibility

Map selected controls to verified module exports in the host. Resolve missing dependencies before implementation when the host permits installation. If a fixed sandbox cannot provide an essential component, report the limitation and revise the approach explicitly rather than silently substituting a lookalike. Reuse primitive behaviour as well as appearance: do not rebuild dragging, keyboard selection or ARIA bookkeeping behind an existing primitive with DOM queries and capture handlers. Use documented props and callbacks; revise incompatible assumptions explicitly. Custom layout/SVG for real relationships is legitimate. The design approach must name what is custom and why.

## Generate and verify

Pass the approach, relevant vocabulary entries, verified component APIs and reference evidence to generation. Keep the approach with the output and revision history. Refresh it whenever the brief, answers or revision changes; do not apply a stale plan. Explain the approach in plain language through an optional disclosure rather than exposing a compliance form.

Check the result against that approach: actual controls and exports, numeric/selection rules, relationships, user actions, keyboard/focus, narrow layout and motion. A source check can catch unavailable imports, not visual suitability. Preserve earlier versions and record observed versus untested behaviour. Keep enrichment separate from claims of independent design review.
