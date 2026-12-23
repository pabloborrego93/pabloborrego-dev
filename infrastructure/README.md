# Infrastructure

One CloudFormation stack, `pabloborrego-dev-web`, in `us-east-1`: private S3 bucket, CloudFront, certificate and DNS records.

- `website.yaml`: the template. It includes the CloudFront function that handles redirects and directory indexes.
- `viewer-request.test.ts`: tests for that function.
- `parameters.json`: domain and hosted zone.

## How it is deployed

Every push to `main` runs `.github/workflows/pipeline.yml`: build and checks, then the stack, then the site files. There is nothing to run by hand.

It needs one repository secret in GitHub (_Settings → Secrets and variables → Actions → Secrets_): `AWS_ACCOUNT_ID`. It is a secret, not a variable, because the logs of a public repository are public and only secrets are hidden in them. It must not be an environment secret: the AWS roles reject jobs that use an environment.

The DNS zone and the three deployment roles live in the private `aws-account-admin` repository. If a deployment fails with `AccessDenied`, the role is missing a permission and has to be changed there.

## Check a change

```bash
npm test
pipx run cfn-lint==1.64.0 infrastructure/website.yaml
```
