# Security Policy

## Mitigating vulnerabilities

We have Renovate set up to automatically update dependencies, once a release is three days old. Yarn
holds every package to that age itself, indirect ones and updates by hand included
(`npmMinimalAgeGate` in `.yarnrc.yml`). It does not hold a version behind a tag such as `next`, so
no package is asked for by one. A security fix that cannot wait is let in by its exact version, in
`npmPreapprovedPackages` beside it.

No package runs code while it is installed, except those `dependenciesMeta` in `package.json` names.

Releases go out after every merged PR.

## Reporting a Vulnerability

Please email [webber@takken.io](mailto:webber@takken.io).

You can expect me to reply within a day or two. You can expect me to look into reported issues
within 4 weeks (usually much faster).
