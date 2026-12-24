# 4. Preview environment from the same template

**Status:** accepted, 2026-12-24

**Context:** Changes need to be seen on a real address before they reach production. The behavior that breaks most easily (redirects, security headers, caching) depends on CloudFront, not only on the site files.

**Decision:** The `develop` branch deploys a second copy of the CloudFormation stack to `preview.pabloborrego.dev`, with its own AWS roles. Amplify Hosting was discarded, not for its price, but because it would be a second deployment system with its own headers and redirects, so it could not show how production will behave.

**Consequences:** Infrastructure changes are tested before production, at almost no cost. There is one shared preview, not one per pull request. The preview is public.
