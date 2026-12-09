# Reference guide by user task

Start with the receiving project and the relevant official shadcn or AI Elements pattern. Use external examples to answer a specific design question, not to replace the foundation. The categories below are recommendations for exploration, not claims of verified visual quality.

## Task routes

| Task | Foundation to consult | Additional example or catalogue | What to inspect |
| --- | --- | --- | --- |
| Find/select/run commands | [shadcn component index](https://ui.shadcn.com/docs/components): Command, Combobox, Input Group | [Kobra Command Menu](https://kobra.systems/components/command-menu) | Query retention, groups, keyboard movement, empty results, action versus selection |
| Fill out or revise data | [Base UI component index](https://base-ui.com/react/overview/about): Field, Form, Number Field; host's shadcn equivalents | [Kitze advanced select field](https://ui.kitze.io/component/form-field-advanced-select) | Labels, validation, multi-selection, commit behaviour and density |
| Compare records or bulk edit | [shadcn Data Table](https://ui.shadcn.com/docs/components/data-table) | [Panelo](https://www.paneloui.com/), [Beautiful UI](https://www.beautifului.dev/): records/filter/diff tables | Alignment, filtering scope, selection, editing and persistent comparison |
| Organise by status or time | [shadcn component index](https://ui.shadcn.com/docs/components): Calendar, Date Picker, Tabs | [Cult Kanban Board](https://www.cult-ui.com/docs/components/kanban-board), Panelo calendars | Whether grouping or chronology matters; keyboard alternatives to drag |
| Read, create and revise artifacts | [AI Elements](https://ui.shadcn.com/docs/ai-elements): Message, Prompt Input, File Tree, Checkpoint | [Designme](https://designme.dev/): response versions and inline diff listed in catalogue | Artifact versus conversation, streaming, edit ownership and version recovery |
| Follow ongoing agent work | [AI Elements Queue](https://ui.shadcn.com/docs/ai-elements/base/queue), Task, Tool and Plan from the index | [AffectUI](https://www.affectui.com/components), [Detent](https://detentui.com/), [UI Stacks](https://uistacks.dev/) | Independence, concurrency, cancellation, partial results and retry scope |
| Locate files and trace sources | [AI Elements File Tree](https://ui.shadcn.com/docs/ai-elements/base/file-tree), [Sources](https://ui.shadcn.com/docs/ai-elements/base/sources) | AffectUI source/agent compositions, Designme delegation/trace catalogue | Hierarchy versus chronology; provenance tied to the relevant artifact |
| Analyse and monitor | [shadcn charts](https://ui.shadcn.com/charts), Data Table | [Ingot](https://ingotui.com/), [BoardUI](https://www.boardui.com/), Panelo | Units, comparisons, density, filtering and chart/table agreement |
| Compose a larger workspace | [shadcn blocks](https://ui.shadcn.com/blocks): navigation and layout; host's primitives | [Accordee demo](https://demo.accordee.app/), [PaceUI](https://paceui.com/), [ObsidianUI](https://www.obsidianui.dev/components) | Navigation hierarchy, persistent context and responsive work areas; use only when a screen is requested |
| Refine feedback and motion | Existing primitive behaviour, [Emil companion](motion.md) | [Transitions](https://transitions.dev/), [beUI](https://beui.dev/), [Componentry](https://componentry.dev/) | Trigger, purpose, interruption and reduced motion; avoid effects that obscure work |
| Add visual identity | [Colour and identity guidance](colour-and-identity.md), host assets | [Kubai Icons](https://icons.kubai.design/) for general icons | Optical size, consistent stroke, meaningful labels; general icons are not verified brand logos |
| Explore presentation directions | Host theme and scope | [Avara](https://avaraui.com/), [21st](https://21st.dev/), [HorizonX](https://horizonx.so/) | Hierarchy and composition; marketing effects need not transfer into task-heavy UI |

The linked AI Elements examples currently resolve to Base UI variants. A host using Radix should locate the matching variant/API, not import the Base UI version blindly. An SDK is only needed for actual runtime integration; static fixtures do not require provider credentials.

## How much to retrieve

Choose relevant categories, then inspect a small useful sample. Read the actual component page, not just the library home page, before claiming its APIs or behaviour. For interaction-led references, observe the rendered states using [public-web.md](public-web.md). Preserve a short record of URL, state/action, observed result, source availability and what transfers to the new task.

If the example does not fit, broaden the search. This guide is not an allowlist, mandatory reading sequence or ranked quality benchmark. User-provided references and the host's own components may be more useful.

## Evidence and source access

Catalogue/documentation text was retrieved on 9 December 2026. No visual or interaction audit was performed for this directory. Direct component text was retrieved for Kobra Command Menu, Cult Kanban, Kitze advanced select and the linked shadcn Data Table/Queue/Sources/File Tree examples. Designme's response-versions entry was listed on its home page, but retrieving the detail page failed; inspect it before relying on it.

Consult the [complete library directory](library-directory.md) for all supplied sites and retrieval limitations. Free/pro labels and licenses vary per item and change; verify the specific item before copying source. Do not infer that every component is free, accessible, compatible or accessible to assistive technology from a library's branding.
