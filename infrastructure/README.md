# Infrastructure

One CloudFormation template in `us-east-1`: private S3 bucket, CloudFront, certificate and DNS records. It is deployed twice:

| Branch    | Stack                          | Address                          |
| --------- | ------------------------------ | -------------------------------- |
| `main`    | `pabloborrego-dev-web`         | https://pabloborrego.dev         |
| `develop` | `pabloborrego-dev-preview-web` | https://preview.pabloborrego.dev |

The preview has no `www` address and asks search engines not to index it. Everything else is the same, so it also tests infrastructure changes. It is public, like the code.

- `website.yaml`: the template. It includes the CloudFront function that handles redirects and directory indexes.
- `viewer-request.test.ts`: tests for that function.
- `production.json` and `preview.json`: project name, domain and hosted zone of each environment.

## How it is deployed

Every push to `main` or `develop` runs `.github/workflows/pipeline.yml`: build and checks, then the stack, then the site files. There is nothing to run by hand.

It needs one repository secret in GitHub (_Settings → Secrets and variables → Actions → Secrets_): `AWS_ACCOUNT_ID`. It is a secret, not a variable, because the logs of a public repository are public and only secrets are hidden in them. It must not be an environment secret: the AWS roles reject jobs that use an environment.

The DNS zone and the deployment roles live in the private `aws-account-admin` repository. Each environment has its own three roles, and those of the preview cannot change production. If a deployment fails with `AccessDenied`, the role is missing a permission and has to be changed there.

## Check a change

```bash
npm test
pipx run cfn-lint==1.64.0 infrastructure/website.yaml
```
