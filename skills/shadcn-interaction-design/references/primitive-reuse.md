# Reuse the vocabulary, preserve the behaviour

Start from the task, then discover available components and composites. The examples below are search directions, not an exhaustive catalogue or a prescribed layout. Follow [foundation.md](foundation.md) and the [reference guide](reference-guide.md) to current official examples.

| User task | Candidates to inspect | Choice that matters |
| --- | --- | --- |
| Find a record or run a command | Command, Combobox, Input Group, result list | Search scope, ranking and keyboard selection |
| Enter or revise structured data | Field, Input, Select, Calendar, Checkbox, validation | Data shape, error placement and commit timing |
| Scan, compare or bulk edit | Data Table, sorting/filtering, selection, pagination | Item volume, visible attributes and bulk-action scope |
| Navigate or organise | Tabs, Breadcrumb, Sidebar, navigation menu, tree | Stable location versus a temporary view switch |
| Read or edit generated content | AI Elements Message, Prompt Input, File Tree; existing editor/diff | Ownership, streaming, editing and version boundaries |
| Track ongoing work | Queue, Task, Trace, Progress, Skeleton, Empty | Known progress versus indeterminate work; retry granularity |
| Understand relationships | Existing graph/map/scheduler, layout/SVG and controls | Spatial meaning, dependency and density |
| Inspect or act locally | Popover, menu, inline expansion, persistent detail, Dialog | Duration, comparison needs and consequences of dismissal |
| Summarise or analyse | Chart, table, description list, Card when a boundary helps | Accurate encoding, units and meaningful grouping |

## Discovery in practice

Inspect installed components and nearby compositions, then official docs/registry when needed. Read the actual exports, relevant anatomy and a working usage example before importing an unfamiliar component. Add a missing matching primitive when appropriate; do not invent an API or silently build an imitation of an available standard control.

Record a short role → chosen component → source/import mapping for the important decisions. Scale this down for small edits. The mapping should support implementation, not become a fixed form the model fills at the expense of design.

## Boundaries that matter

Preserve accessibility, keyboard behaviour, labels, focus, dismissal and state semantics. Match the host's tokens and primitive family. Use existing variants where they fit. Adapt density, layout or styling when the task warrants it; explain consequential departures, not every class name.

Semantic HTML, flex/grid, bespoke data rows, graphs, canvas, layout CSS and state orchestration are legitimate. A bordered section is not automatically a Card. A new workflow may need a new composition. Avoid both recreating an available control's behaviour and forcing a poor-fitting control into the task solely for adherence.

If a dependency cannot be obtained, describe the limitation and choose an honest feasible approach. Do not label an adaptation as the unavailable library component.

## When building a constrained generator

Keep its catalogue, actual runtime exports and CSS compiler in agreement. Validate imports at build time. Prompt guidance is not runtime lint enforcement. Static checks can catch missing exports and known API mismatches; they cannot certify visual quality. Human review is appropriate for custom chrome and wrappers, not a blanket ban on divs or CSS.
