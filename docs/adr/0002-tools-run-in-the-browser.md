# 2. Tools run only in the browser

**Status:** accepted, 2026-12-23

**Context:** People paste tokens, credentials and customer data into this kind of tool.

**Decision:** All processing happens in the browser. A Content-Security-Policy with `connect-src 'none'` enforces it, so a mistake or a compromised dependency cannot send data with a network request.

**Consequences:** Tools cannot call APIs. A tool that needs one must change this decision explicitly, and only for its own page.
