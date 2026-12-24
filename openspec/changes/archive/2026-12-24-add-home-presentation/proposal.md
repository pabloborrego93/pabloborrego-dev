# Proposal

## Why

The home page goes straight to a list of tools and says nothing about who makes them. The first page should introduce its author, a Solutions Architect. A CV would only repeat LinkedIn, so the page shows a real architecture instead: the one of this site, with public code that anyone can check.

## What Changes

- The home page shows the name, the role, a short text, and links to the tools and to LinkedIn.
- Below, "How this site works" explains two paths, piece by piece: what happens when someone opens a page, and what happens when something changes. It links to the technical decisions and to the infrastructure template.
- The list of tools moves, unchanged, from `/` to `/tools/`.
- The header shows Tools, Source and LinkedIn, in that order.
- The style guide leaves the header. Its page stays at `/styleguide/`, because it is used to review the design.

**Out of scope:** experience, technologies, a list of projects, a photo, a contact form, articles. A box that recognizes what is pasted and opens the right tool is a good later addition, once there are tools to open.

## Capabilities

### New Capabilities

- `home`: the presentation page

### Modified Capabilities

- `tool-directory`: lives at `/tools/` instead of the home page
- `website`: adds the links of the header

## Impact

- `apps/web`: new home page, new `/tools/` page, header
- `packages/ui`: the type styles of the style guide become shared classes
- No tool has been published yet, so no link breaks
- No new dependencies and no infrastructure changes
