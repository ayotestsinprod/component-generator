# Component Generator

A portable skill for designing and building reusable React components on a shadcn and AI Elements foundation. Bring a workflow and a coding agent: get a component that uses the project's existing primitives, deliberate disclosure, semantic colour and purposeful motion.

The skill handles the design decisions between “make this workflow” and “write the JSX”: discover the actual task, map states, choose a composition, reuse verified primitives, implement behaviour, apply motion, and review the result.

**Version 0.3.0.** This is a skill package, not a hosted app or a new component library. The terminal helper prepares prompts and installs files; your chosen coding agent performs generation. No playground frontend, shared API key or provider SDK is required. A browser is still needed to inspect rendered references and visually verify the output.

## Install with one command

Run this from your React project:

```sh
npx skills@latest add ayotestsinprod/component-generator
```

Choose your coding agent when prompted. To select this skill explicitly:

```sh
npx skills@latest add ayotestsinprod/component-generator --skill shadcn-interaction-design
```

Then ask your agent:

> Use shadcn-interaction-design to build a compact evidence disagreement resolver for my project.

The [skills installer](https://github.com/vercel-labs/skills) downloads the skill and supporting references directly from GitHub. You do not need to clone this repository or run our helper. Follow the installer's current Node.js requirements. Project installation is the default; add `-g` if you want a personal installation across projects. Restart or refresh your agent if it does not discover the new skill immediately.

See [tool setup](docs/tool-setup.md) for agent-specific details, or the [CLI walkthrough](docs/cli-workflow.md) for the optional brief helper and manual workflow. This repository is the skill source; `skills` is the npm-distributed installer. No separate npm publication of this repository is required for this command.

## Motion companion — Emil Kowalski

For motion and design-engineering guidance, install **[Emil Kowalski’s Skills for Designers and Engineers](https://github.com/emilkowalski/skills)** separately:

```sh
npx skills@latest add emilkowalski/skills
```

Choose the applicable skills (for example `animate`, `choreograph` and `review-animations`). Our skill discovers the installed companion when motion work calls for it. It does not install it automatically or contain copies of Emil's source. Without it, ordinary component work continues using the host's existing transitions, with the missing companion reported. See [motion integration](skills/shadcn-interaction-design/references/motion.md).

## Design enrichment and vocabulary

Before code, follow **brief → understand → retrieve patterns → choose one design → check components → generate → verify**. The [enrichment guide](skills/shadcn-interaction-design/references/design-enrichment.md) turns intent into an explicit approach without asking users to know design terminology.

The [25-entry design vocabulary](skills/shadcn-interaction-design/references/design-vocabulary.md) includes definitions, when to use and avoid each pattern, variants, meaningful alternatives, interaction, motion, component mappings and sources. Its [JSON version](skills/shadcn-interaction-design/references/design-vocabulary.json) supports retrieval. It is a starting catalogue, not an exhaustive taxonomy or a replacement for project/API inspection. Keep the chosen approach with revisions and refresh it when requirements change.

Try the [price range](examples/price-range.md) and [connected workflow](examples/connected-workflow.md) briefs. Enrichment chooses one approach with a reasoned alternative; it does not generate multiple competing versions.

## Find references by task

The [reference guide](skills/shadcn-interaction-design/references/reference-guide.md) starts from search, forms, data, editing, navigation, monitoring and other user tasks. shadcn and AI Elements supply the foundation; a [directory of 30 external libraries](skills/shadcn-interaction-design/references/library-directory.md) broadens the examples without prescribing one visual language. Retrieval status and source-access limits are explicit. These references are not installed dependencies or visual-quality benchmarks.

## What goes in a brief?

Describe who is acting, the decision they make, the data they see, what an action commits, and what can go wrong. Add a reference URL if useful, plus existing project constraints. You do not need to prescribe every card or animation. The agent should ask about consequential gaps and make routine visual decisions itself.

Earlier illustrative briefs: the [evidence resolver](examples/evidence-resolver.md), [delivery route review](examples/delivery-routes.md), or [decision inbox](examples/decision-inbox.md). These are synthetic briefs, not customer data or claimed benchmark results. For broader evaluation, use the unrelated tasks in the [evaluation guide](skills/shadcn-interaction-design/references/evaluation.md).

## How it works

1. Inspect the project's actual shadcn components, foundation, tokens and dependencies.
2. Clarify the workflow and write a short state/design contract outside the product UI.
3. Inspect supplied references using the host's browser, recording what was actually seen.
4. Choose a composition that exposes the user's decision without turning every component into a dashboard.
5. Implement with existing primitives; custom layout and domain graphics remain legitimate.
6. Use the separately installed Emil Kowalski companion for relevant motion work; verify behaviour, keyboard use, reduced motion and responsive states.

[SKILL.md](skills/shadcn-interaction-design/SKILL.md) is the entry point. References load as needed. Optional `agents/openai.yaml` supplies OpenAI UI metadata; other hosts can ignore it.

## CLI-only use

The design conversation and coding can happen entirely in a terminal. The result is still React UI: run the receiving project's normal preview to see it. See the [CLI walkthrough](docs/cli-workflow.md), including browser setup, API integration boundaries and an honest evaluation procedure.

## Scope and limitations

This skill does not provide credentials, internet access, a browser, a React scaffold, or runtime lint enforcement. It does not bundle paid AffectUI components. It respects the receiving project's Base UI or Radix choice. A text-only model can use the guidance but cannot inspect interactions or validate appearance without tools. Model and host capabilities affect results; identical quality across providers has not been established.

## Development and attribution

```sh
npm test
npm run check
```

See [contributing](CONTRIBUTING.md) and [validation notes](docs/validation.md). Original material is MIT licensed. Emil’s separately distributed skills remain his work; see [third-party notices](THIRD_PARTY_NOTICES.md). This project is independent of shadcn, AffectUI, Emil Kowalski and model providers.
