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

## Branches and environments

1. Create a branch from `develop` and open a pull request to `develop`. Merging deploys to [preview.pabloborrego.dev](https://preview.pabloborrego.dev).
2. When the preview looks right, open a pull request from `develop` to `main`. Merging deploys to [pabloborrego.dev](https://pabloborrego.dev).

Merge `develop` into `main` with a merge commit, not squash or rebase: otherwise the two branches drift apart.

## License

[MIT](LICENSE)
