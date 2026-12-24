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
- One branch per change, created from `develop`, with its pull request to `develop`. Merging deploys to `preview.pabloborrego.dev`.
- Production is a pull request from `develop` to `main`. Never push to `main` or `develop` directly.

## Tools

Each tool lives in `apps/web/src/tools/<tool-name>/`:

- `<tool-name>.ts`: pure logic, with no React and no DOM access
- `<tool-name>.test.ts`: tests that cover every scenario in the spec
- `<ToolName>Tool.tsx`: the interface. The suffix is needed because Windows does not tell `Jwt` from `jwt`

Its page is `apps/web/src/pages/<tool-name>.astro` and its spec is `openspec/specs/<tool-name>/spec.md`.

`/tools/` lists the tools in `apps/web/src/tools/directory.ts`. Set `available: true` in the same change that adds the page: a test checks that both match.

## Design

`/styleguide/` shows every token and component. Look there before creating something new.

- Build tools with the components and `pb-*` classes of `packages/ui`. If something is missing, add it there and to the style guide.
- Use the tokens in `packages/ui/src/tokens.css`, never raw colors or sizes. Text needs a contrast of 4.5:1 in both themes, and `tokens.test.ts` checks it.
- No `style` attributes in the HTML: the Content-Security-Policy blocks them.
- One primary button per page. Buttons in panel heads are ghost buttons.
- Color never carries meaning alone: add a sign or a text.
- Everything works with the keyboard. Tab always leaves the code editor.
- Texts are short and in sentence case. Name actions with a verb ("Compare", "Copy"). An error says where it is and what is wrong ("Line 2, column 17: missing comma"), with no apologies.

## Rules

- User input never leaves the browser. Do not weaken the Content-Security-Policy in `apps/web/astro.config.mjs`.
- The home page explains the real infrastructure and pipeline. If a change makes one of its texts false, update it.
- Do not store, log or put in the URL anything the user types.
- Prefer browser APIs over new dependencies.
- Code, interface and documentation are in English.
- This repository is public: no secrets, emails or AWS account IDs.
- Pin GitHub Actions to a commit SHA.
