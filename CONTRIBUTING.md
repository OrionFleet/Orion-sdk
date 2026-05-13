# Contributing to Orion SDK

Thank you for your interest in contributing to the Orion SDK!

## Local Setup

1. Clone the repository (if applicable).
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env` and configure your test environment.

## Coding Standards

- Use idiomatic TypeScript.
- Follow the existing project structure.
- Maintain strict typing (avoid `any`).
- Document public APIs with TSDoc comments.
- Run `npm run lint` and `npm run format` before submitting changes.

## Testing Expectations

- All new features must include unit tests.
- Ensure all tests pass with `npm test`.
- Use the `MockOrionClient` for testing logic that doesn't require a live RPC.

## Documentation Expectations

- Update relevant files in `docs/` if architecture or flows change.
- Keep the `README.md` up to date with new features.
- Generate API docs with `npm run docs` to verify TSDoc comments.

## Pull Request Guidelines

1. Create a descriptive branch name.
2. Keep PRs focused on a single change.
3. Include a summary of changes and why they are necessary.
4. Link to any related issues.

## Release Expectations

Releases are handled by the maintainers. Versioning follows [Semantic Versioning](https://semver.org/).
