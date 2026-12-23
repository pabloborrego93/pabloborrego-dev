# Proposal

## Why

The site uses placeholder styles and has no shared controls. The visual design now exists, so every tool can start from the same look, components and keyboard behavior.

## What Changes

- Replace the placeholder tokens with the design: dark and light themes, IBM Plex fonts, a 4px grid.
- Add the shared components: button, copy button, tabs, fields, panel and code editor.
- Add the site frame: header with theme switch, and a status bar with the shortcuts of the page.
- Turn the home page into a filterable list of tools with a live example of the selected one.
- Add a public style guide page.

The design was delivered in Spanish. The site is in English, so all its texts are translated.

**Out of scope:** the tools themselves (JSON diff is the next change), the CV page, a real logo and an icon set.

## Capabilities

### New Capabilities

- `tool-directory`: the home page list, its filter, keyboard navigation and examples
- `tool-controls`: behavior every tool shares: copying, editing code, switching result views
- `style-guide`: the public page that shows the design tokens and components

### Modified Capabilities

- `website`: adds themes, and resources served only from the site itself

## Impact

- `packages/ui`: new tokens, fonts and React components
- `apps/web`: layout, home page, 404 page and a new `/styleguide/` page
- New development dependencies to test components: Testing Library and jsdom. Nothing new is sent to the browser except the fonts.
- No infrastructure changes
