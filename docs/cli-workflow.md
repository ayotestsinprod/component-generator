# A terminal-first workflow

For the simplest setup, run `npx skills@latest add ayotestsinprod/component-generator` from your project and then describe the workflow directly to your coding agent. The clone-and-helper path below is optional.

## 1. Choose a receiving project

Use an existing React project with shadcn configured, a lockfile and a working preview. Keep a clean commit or working copy for comparison. The skill can help establish a foundation for a new project, but the CLI helper deliberately does not choose a framework or install dependencies.

## 2. Prepare a brief

To use the optional brief helper, clone this repository first:

```sh
git clone https://github.com/ayotestsinprod/component-generator.git
cd component-generator
```

Edit one of the examples. Then, from this repository:

```sh
node bin/component-generator.mjs prompt examples/delivery-routes.md /absolute/path/to/app > /tmp/component-brief.txt
```

This reads only the named brief and checks the target has a package.json. It prints instructions containing absolute paths; it does not inspect secrets, call a provider or execute the brief. It uses the skill in this clone, so rerun it if you move the clone.

## 3. Run your agent

Open your preferred authenticated coding agent in the app directory and ask it to read `/tmp/component-brief.txt` and complete the task. An interactive session lets it ask meaningful follow-up questions. Use that agent's documented noninteractive mode only when the brief is sufficiently complete; this package does not launch agents or disable their approvals.

Expect a component, a demo fixture/preview entry in the host project, proportionate design notes and actual validation results. Install the separately attributed Emil companion if you want its motion guidance; see the README. The contract should map UI roles to installed imports, record source authority rules, and explain disclosure and motion. It should not appear as explanation text inside the component.

## 4. Preview and compare

Run the app's documented dev/preview command. With browser tools, ask the agent to exercise the resting state, exception, resolution, keyboard dismissal, narrow viewport and reduced motion. Without them, run code checks and perform visual review yourself. CLI orchestration does not remove the need to render UI.

## 5. Iterate without losing the baseline

Commit or save each generated version in your project with its brief, contract and test fixture. Compare the same data and states. Name the concrete mismatch (for example, a later email silently replaces portal authority) instead of only asking for “more polish.” Nothing in this package syncs generations to a cloud library.

## Updating or uninstalling

The installer fails if the destination already exists. Compare local changes before replacing it; do not silently discard customized skill files. To uninstall, remove only the copied `shadcn-interaction-design` folder using your normal file manager or host's uninstall flow. The helper changes no shell profiles, credentials or global agent configuration.
