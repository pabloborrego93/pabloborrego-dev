# pabloborrego.dev

Developer tools that run entirely in the browser. See `README.md` for the structure and `docs/adr/` for past decisions.

## Commands

- `npm run dev`: local server
- `npm run check`: format, types, tests and build. Run it before saying a change is finished.
- `npm run format`: fix formatting

## Workflow

- New tools and behavior changes start with an OpenSpec change. Do not write code until the user has approved the proposal.
- Bug fixes: write the failing test first. Change the spec only if the spec was wrong.
- Small visual changes need no spec.
- One branch per change. Never push to `main`: merging deploys to production.

## Tools

Each tool lives in `apps/web/src/tools/<tool-name>/`:

- `<tool-name>.ts`: pure logic, with no React and no DOM access
- `<tool-name>.test.ts`: tests that cover every scenario in the spec
- `<ToolName>.tsx`: the interface

Its page is `apps/web/src/pages/<tool-name>.astro` and its spec is `openspec/specs/<tool-name>/spec.md`.

## Rules

- User input never leaves the browser. Do not weaken the Content-Security-Policy in `apps/web/astro.config.mjs`.
- Do not store, log or put in the URL anything the user types.
- Prefer browser APIs over new dependencies.
- Use the tokens in `packages/ui/src/styles.css`, never raw colors or sizes. Move a component to `packages/ui` when a second tool needs it.
- Code, interface and documentation are in English.
- This repository is public: no secrets, emails or AWS account IDs.
- Pin GitHub Actions to a commit SHA.
