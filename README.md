# Component Generator

A portable skill for designing and building reusable React components on a shadcn foundation. Bring a workflow and a coding agent: get a component that uses the project's existing primitives, deliberate disclosure, semantic colour and purposeful motion.

The skill handles the design decisions between “make this workflow” and “write the JSX”: discover the actual task, map states, choose a composition, reuse verified primitives, implement behaviour, apply motion, and review the result.

**Version 0.1.0.** This is a skill package, not a hosted app or a new component library. The terminal helper prepares prompts and installs files; your chosen coding agent performs generation. No playground frontend, shared API key or provider SDK is required. A browser is still needed to inspect rendered references and visually verify the output.

## Start in five minutes

```sh
git clone https://github.com/ayotestsinprod/component-generator.git
cd component-generator
node bin/component-generator.mjs check
node bin/component-generator.mjs prompt examples/evidence-resolver.md /absolute/path/to/your-react-project
```

Node 20+ is needed only for the optional helper. No `npm install` is needed. Copy the printed prompt into your authenticated coding agent running in the target project. It will read this local skill and the relevant supporting files. Keep the clone accessible to that agent; remote agents need their own copy.

For repeated use, copy the complete skill directory into your tool's skills location. The helper refuses to overwrite an existing installation:

```sh
# Example: Claude Code project installation
node bin/component-generator.mjs install /absolute/path/to/your-project/.claude/skills
```

Then ask: “Use shadcn-interaction-design to build the workflow in my brief.” See [tool setup](docs/tool-setup.md) for Codex, Claude Code, Gemini CLI and other hosts.

## What goes in a brief?

Describe who is acting, the decision they make, the data they see, what an action commits, and what can go wrong. Add a reference URL if useful, plus existing project constraints. You do not need to prescribe every card or animation. The agent should ask about consequential gaps and make routine visual decisions itself.

Try the [evidence resolver](examples/evidence-resolver.md), [delivery route review](examples/delivery-routes.md), or [decision inbox](examples/decision-inbox.md). These are synthetic briefs, not customer data or claimed benchmark results.

## How it works

1. Inspect the project's actual shadcn components, foundation, tokens and dependencies.
2. Clarify the workflow and write a short state/design contract outside the product UI.
3. Inspect supplied references using the host's browser, recording what was actually seen.
4. Choose a composition that exposes the user's decision without turning every component into a dashboard.
5. Implement with existing primitives; custom layout and domain graphics remain legitimate.
6. Apply the bundled Emil Kowalski motion guidance and verify behaviour, keyboard use, reduced motion and responsive states.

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

See [contributing](CONTRIBUTING.md) and [validation notes](docs/validation.md). Original material is MIT licensed. The vendored Emil Kowalski guidance retains its own MIT notice, pinned revision and file hashes; see [third-party notices](THIRD_PARTY_NOTICES.md). This project is independent of shadcn, AffectUI, Emil Kowalski and model providers.
