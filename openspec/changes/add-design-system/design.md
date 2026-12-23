# Design

## Context

The design comes from Claude Design as plain CSS (tokens, `pb-*` component classes) and an HTML prototype. Its logic runs on a small runtime that is not meant for production. The site has a strict Content-Security-Policy.

## Goals / Non-Goals

**Goals:** keep the delivered CSS recognizable, so a later design export can be compared with it; ship as little JavaScript as possible.

**Non-Goals:** publishing `packages/ui`, or supporting other frameworks.

## Decisions

- **Keep the `pb-*` classes and token names.** React components in `packages/ui` are thin wrappers around them. Renaming would make every design update a manual translation.
- **Components are used in Astro without hydration when they do not need it.** Only the home list, the theme switch and the interactive examples of the style guide load JavaScript.
- **Theme:** `data-theme` on `<html>`, set by a small blocking script served from the site. It avoids the flash, and an external file is allowed by the policy without exceptions.
- **No `style` attributes in the HTML.** The policy blocks them. The prototype uses some for color samples and column widths; they become classes.
- **Fonts:** the eight IBM Plex files from the export, served from the site. The design guide suggests Google Fonts, but that would send visitors' IP addresses to a third party and the policy blocks it. The latin files are the only ones most visitors download.
- **Editor:** a real transparent `<textarea>` over highlighted lines, as designed, instead of a library such as CodeMirror. It keeps native behavior and adds no dependency.
- **Tool list in one file,** used by the home page and by the example panel, with an `available` flag.

## Risks / Trade-offs

- Repainting every line on each keystroke gets slow with large documents. → Measure it with a 1 MB document in the JSON diff change, before deciding whether to limit highlighting.
- The design uses 24px controls inside panel headers. → It meets the 24px minimum of WCAG 2.2 AA, and they grow to 44px on touch screens.
