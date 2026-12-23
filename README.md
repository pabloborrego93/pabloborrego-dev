# pabloborrego.dev

Small, fast tools for developers. They run entirely in your browser: what you paste never leaves your computer.

## Run it

You need Node 26 (`.nvmrc`).

```bash
npm install
npm run dev      # http://localhost:4321
npm run check    # format, types, tests and build: the same as the pipeline
```

## Structure

```
apps/web/          the site: Astro pages, React for the interactive parts
packages/ui/       design tokens and shared components
infrastructure/    AWS stack
openspec/specs/    what the site and each tool do today
openspec/changes/  changes in progress
docs/adr/          technical decisions and why they were made
```

## How changes are made

Every tool starts with a specification, using [OpenSpec](https://github.com/Fission-AI/OpenSpec) and Claude Code. Install it once with `npm install -g @fission-ai/openspec`.

1. `/openspec-propose` describes the change: proposal, requirements and tasks. No code yet.
2. A person reviews and corrects it.
3. `/openspec-apply-change` implements it.
4. `/openspec-archive-change` moves the requirements into `openspec/specs/`.

Bug fixes and small visual changes go straight to code, with a test when they fix a bug.

Changes reach `main` through a pull request. Merging deploys to production.

## License

[MIT](LICENSE)
