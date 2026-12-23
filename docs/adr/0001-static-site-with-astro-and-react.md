# 1. Static site with Astro and React

**Status:** accepted, 2026-12-23

**Context:** The site is a set of small independent tools. Each one should load fast and be easy to find in search engines.

**Decision:** One Astro site with one page per tool. Pages are static HTML; React is used only for the interactive part of each tool.

**Consequences:** One build and one deployment for every tool. There is no server, so anything that needs one would be a separate decision.
