# 3. CloudFormation with least-privilege roles

**Status:** accepted, 2026-12-23

**Context:** The infrastructure is small. The pipeline runs in a public repository and must not hold AWS keys or be able to extend its own permissions.

**Decision:** Plain CloudFormation in a single `us-east-1` stack, because CloudFront needs its certificate there. GitHub Actions uses OIDC to assume roles defined in the separate, private `aws-account-admin` repository. CDK was discarded because of its broad bootstrap permissions, and Terraform because it needs a state to store and protect.

**Consequences:** A new kind of AWS resource first needs a permission change in `aws-account-admin`, deployed by hand.
