# secure-app

> **Intentionally vulnerable demo application. Do not deploy.**

Used in Demos 3 and 4 of the GH-100 training:

- `package.json` pins old versions of `lodash` and `express` so Dependabot raises alerts and security update PRs.
- `index.js` reflects user input into HTML so CodeQL default setup raises a cross-site scripting alert.
- `.github/workflows/ci.yml` provides the `build` status check used in the ruleset demo.
