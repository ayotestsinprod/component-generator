# Tool setup

The portable unit is the whole `skills/shadcn-interaction-design/` folder, not only SKILL.md. Relative references must remain intact. Install from your project with:

```sh
npx skills@latest add ayotestsinprod/component-generator
```

Select your agent when prompted. The installer handles the supported agent directories. You can also clone the repository and point an agent at SKILL.md manually.

## Claude Code

Use the one-command installer above and select Claude Code, or copy the folder to your project's `.claude/skills/`. Start or refresh your Claude Code session and invoke `/shadcn-interaction-design` with the workflow. Follow the host's normal permission and authentication setup. [Official skills documentation](https://code.claude.com/docs/en/skills).

## OpenAI / Codex

Use Codex's skill installer with this repository's `skills/shadcn-interaction-design` path, or point the agent directly to the cloned SKILL.md. Ask it to use `$shadcn-interaction-design` after installation. Follow the current host documentation for the appropriate personal or project skill directory; the helper accepts that directory explicitly rather than guessing your configuration. [Official skill documentation](https://developers.openai.com/codex/skills/).

## Gemini CLI

Use Gemini CLI's skill installation/discovery flow with this skill folder, or explicitly ask Gemini to read the cloned SKILL.md and relevant references. Follow the installed version's help for skill commands and reload requirements. [Official skills documentation](https://geminicli.com/docs/cli/skills/).

## Other coding agents

Give the agent filesystem access to this folder and the receiving React project, then paste the prompt emitted by the helper. Native skill discovery is convenient, not required. If the tool only accepts uploads, attach the relevant supporting files too; a URL to this repository does not ensure that the model retrieves them.

## Direct model APIs

An API does not automatically discover local skills or execute instructions as tools. Your application must load SKILL.md, provide a way to retrieve supporting references, supply project/source context, and implement the tool loop for editing, builds and browser inspection. Vision input is needed for screenshots. Authentication and charges belong to your own provider account. This repository does not include that API runtime; the coding-agent workflow is the runnable v0.1 path.

## Reference browsing

Connect a browser integration supported by your host that can open public URLs, return screenshots, click controls and inspect changed states. Test it on a harmless public demo before expecting reference fidelity. Search or HTML fetch alone cannot verify layout, interaction or motion. If unavailable, the agent must say so and distinguish its interpretation from observed evidence. The skill does not bypass host permissions or inaccessible pages.

## Separate motion companion

Run `npx skills@latest add emilkowalski/skills` in the intended project and select your agent and relevant skills. This is Emil Kowalski's own distribution. Refresh the agent's inventory if needed; do not assume a GitHub link loads the skill. Our motion adapter discovers available installed skills, including host namespaces. If missing, it reports the limitation and continues with the host's existing transitions.
