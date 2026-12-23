# Tasks

## 1. Foundations

- [ ] 1.1 Add the tokens for both themes, base styles and self-hosted fonts with their license to `packages/ui`
- [ ] 1.2 Test that the text and background pairs of both themes reach 4.5:1
- [ ] 1.3 Set up component tests with Testing Library and jsdom

## 2. Components, each with its tests first

- [ ] 2.1 Button, keyboard key and panel
- [ ] 2.2 Copy button: copied, refused and disabled
- [ ] 2.3 Tabs: arrows, Home, End and wrap-around
- [ ] 2.4 Text field and checkbox, with help and error texts
- [ ] 2.5 Code editor: exact text, line numbers, highlighting, error line, Tab leaves the editor

## 3. Site

- [ ] 3.1 Layout with header, theme switch and status bar, without a flash when loading
- [ ] 3.2 Tool list data and filter logic, with tests for every filter scenario
- [ ] 3.3 Home page with list, example panel and keyboard navigation
- [ ] 3.4 Style guide page
- [ ] 3.5 404 page with the new layout

## 4. Verification

- [ ] 4.1 `npm run check` passes
- [ ] 4.2 Compare home and style guide with the prototype in a real browser: both themes, 1280px and 390px wide
- [ ] 4.3 Check in the browser that there are no Content-Security-Policy errors and no requests to other domains
- [ ] 4.4 Update `packages/ui/README.md` and `CLAUDE.md` with the design rules
