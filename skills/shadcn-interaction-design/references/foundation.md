# Foundations and source authority

Documentation reviewed 9 December 2026. Verify the receiving project's installed version and base variant before implementing; current examples are not instructions to migrate a working host.

| Layer | Authority | Use it for |
| --- | --- | --- |
| Components and composition | [shadcn/ui](https://ui.shadcn.com/docs), [component catalogue](https://ui.shadcn.com/docs/components), [blocks](https://ui.shadcn.com/blocks) | Editable components, established anatomy and broader compositions |
| Agentic UI | [shadcn AI Elements](https://ui.shadcn.com/docs/ai-elements) | Conversation, queue, plan, tools, sources, files, confirmations and related interaction patterns |
| Primitive behaviour | [Base UI](https://base-ui.com/react/overview/about), or the host's existing Radix foundation | Focus, keyboard, dismissal, state and composition APIs; Base UI is unstyled, not a replacement theme |
| Project setup and discovery | [Official shadcn skill](https://ui.shadcn.com/docs/skills), [registry](https://ui.shadcn.com/docs/registry) | CLI, registry lookup, installation and dependency guidance |
| Theme | [shadcn theming](https://ui.shadcn.com/docs/theming), plus local tokens | Surface, typography, colour and radius conventions |
| AI application runtime, when needed | [Vercel AI SDK](https://ai-sdk.dev/docs/introduction) | Model/provider integration and AI application behaviour; it does not choose the visual composition |

AI Elements is a starting point for applicable agent interfaces, not a requirement to turn ordinary forms, scheduling, search or editing into chat. Consult the official index for current distribution and APIs; avoid assuming an older AI Elements package or import path still applies.

Use existing project sources first. When something is missing, inspect the matching official source and examples, then add dependencies within the task's authorized scope. Preserve the host's Base UI/Radix family and theme. Inspect complete composites as well as individual primitives; composing another queue from scratch is unnecessary if an appropriate existing pattern fits.

External libraries supply references and sometimes reusable source. Check their actual base, dependencies, theme compatibility and item license before reuse. A CLI installation path is not proof of compatibility. A public preview is not a source-code license. Record what transfers from an inspiration and what changes for this task.

Keep provenance proportional: note registry/source and meaningful local adaptations. For reproducible comparisons, retain the dependency lockfile, brief, fixture and relevant revision. Do not require a full source audit for every ordinary button.
