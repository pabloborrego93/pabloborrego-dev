# Design

## The token

- The payload is the single source of the data: name, role, technologies and GitHub user. The page builds the token from it when the site is built, so both always match.
- It is signed with HS256 and the secret `pabloborrego.dev`. The secret is public on purpose: the token protects nothing, and anyone can verify it.
- It has no dates. A token that expires would look broken, and a build date would change the page on every deployment.
- The three parts have different colors and are separated by dots, so color is not the only signal.

## The page

- It is static HTML without React: nothing on it needs JavaScript.
- It uses the larger type styles of the design system (display, h2, body), which tools do not use.
- On narrow screens the text comes first and the token below it.

## Projects

A fixed list in the code, not read from the GitHub API: the Content-Security-Policy blocks network requests, and a chosen list says more than an automatic one.
