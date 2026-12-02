# CI Pipeline Drill (Task 02)

A minimal Node.js project with a GitHub Actions CI pipeline that runs on **every push** and **every pull request**, executing **Install**, **Lint**, and **Test** stages.

## Project Structure

```text
.
├── .github/
│   └── workflows/
│       └── ci.yml          # GitHub Actions CI workflow (push + pull_request)
├── eslint.config.mjs       # ESLint v9 flat configuration
├── package.json            # Scripts and devDependencies
├── package-lock.json       # Lockfile used by `npm ci`
├── src/
│   └── index.js            # Sample math utilities module
└── test/
    └── index.test.js       # Unit tests using Node's built-in test runner
```

## How to Run Locally

Prerequisites: **Node.js 22+** and **npm**.

```bash
# 1. Install dependencies (clean install from lockfile)
npm ci

# 2. Run linter
npm run lint

# 3. Run unit tests
npm test
```

## Pipeline Overview

Defined in [.github/workflows/ci.yml](.github/workflows/ci.yml):

1. **Triggers**: `push` (all branches) and `pull_request` (all target branches).
2. **Install**: Runs `npm ci` with Node 22 and npm caching enabled.
3. **Lint**: Runs `npm run lint` (`eslint .`) to enforce code quality rules (`eqeqeq`, `no-unused-vars`, `no-var`, `prefer-const`).
4. **Test**: Runs `npm test` (`node --test`) to verify all unit tests pass.

## Design Decisions

- **Node.js built-in test runner (`node --test`)**: Keeps the dependency footprint small (only `eslint`, `@eslint/js`, and `globals` in `devDependencies`) with zero extra test framework overhead.
- **Sequential stages in a single job**: Running `Install` -> `Lint` -> `Test` in one Ubuntu job avoids duplicating `npm ci` across separate runners and fails fast if linting catches an issue before tests run.
- **`npm ci` over `npm install`**: Guarantees reproducible builds in CI using `package-lock.json`.
- **Unfiltered `push` and `pull_request` triggers**: Ensures every push to any branch and every PR runs the pipeline automatically.

## Demonstrating Red & Green Pipeline Evidence

To show a deliberately failing ("red") commit alongside a passing ("green") pipeline:

1. Push the clean working commit to `main` (produces a **green** CI run).
2. Create a feature branch (e.g. `git checkout -b test-broken-ci`), introduce a failing change (such as an unused variable or broken assertion in `src/index.js`), commit, and push / open a Pull Request (produces a **red** CI run).
3. Fix the issue on the branch and push again (produces a **green** CI run on the PR), then merge the PR into `main`.
