# Motion companion: Emil Kowalski

Motion and design-engineering guidance comes from **[Emil Kowalski — Skills for Designers and Engineers](https://github.com/emilkowalski/skills)**, maintained and authored by Emil. This file is our integration guidance; it is not his skill. His source is not bundled in this version.

## Install separately

```sh
npx skills@latest add emilkowalski/skills
```

Select the skills and agent in the upstream installer. For the motion workflow, relevant skills are `animate`, `choreograph` and `review-animations`. His broader `emil-design-eng` skill is another option for design-engineering guidance. Follow the upstream README for current names and plugin installation; do not silently install or rename third-party skills. A link alone does not load a skill.

## Use at the relevant point

Discover available skills through the host's skill inventory. Read the applicable installed entry point and its needed supporting references rather than assuming a path or invocation syntax. In Claude's plugin installation, names may be namespaced (for example `emil:animate`); use the host's actual registration.

- Establish working structure and state first.
- Use `animate` for a new purposeful transition, or `choreograph` when several elements need coordinated movement.
- Use `review-animations` when reviewing the resulting motion. Keep review scoped to the requested work.
- Record the companion used and, when available, installed version/revision for reproducibility.

Preserve existing primitive motion and lifecycle instead of applying an additional effect to every surface. Follow the host's dependencies, reduced-motion preferences, focus and input behaviour. Guidance does not authorize a framework migration or make unavailable imports valid.

If the companion is absent, say so and provide the install command. Continue useful implementation with the host's documented transitions or an instant change. Do not claim Emil's review occurred or recreate his skill from memory. Custom motion that depends on unavailable expertise can remain an explicitly reported follow-up.

## Workflow integrity remains ours to check

A transition must not determine whether a save or approval happened. Commit state correctly, retain identity and focus, and handle interruptions. Timed demo playback must remain separate from real operation. Verify actual playback where browser tooling permits; static inspection cannot establish smoothness.
