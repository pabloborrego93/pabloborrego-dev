# Proposal

## Why

The home page goes straight to a list of tools and says nothing about who makes them. The site is also a personal site: the first page should introduce its author, and the tools should be one click away.

## What Changes

- The home page introduces Pablo Borrego: name, a short text, a link to the tools and to LinkedIn, and a list of selected projects.
- Next to the text, a JWT shows the same presentation as a token and its decoded payload. It is a real token, so it can be pasted into the JWT tool when that exists.
- The list of tools moves, unchanged, from `/` to `/tools/`.
- The header shows Tools, Source and LinkedIn, in that order.
- The style guide leaves the header. Its page stays at `/styleguide/`, because it is used to review the design.

**Out of scope:** a CV with experience and dates, a photo, a contact form, the tools themselves.

## Capabilities

### New Capabilities

- `home`: the presentation page

### Modified Capabilities

- `tool-directory`: lives at `/tools/` instead of the home page
- `website`: adds the links of the header

## Impact

- `apps/web`: new home page, new `/tools/` page, header
- `/` keeps its address. No tool has been published yet, so no link breaks.
- No new dependencies and no infrastructure changes
