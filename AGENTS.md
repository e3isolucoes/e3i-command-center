# AGENTS.md

Guidance for future Codex work in the `e3i-command-center` repository.

## Product vision
- Build a command-center application for the E3I operating method: clarify intent, turn it into actionable plans, execute with accountability, inspect outcomes, and improve the system.
- Favor operator speed, trustworthy status, and decision clarity over decorative complexity.
- Preserve a product surface that can grow from a lean repository into a production web application without ad hoc patterns.

## E3I method
Use E3I as the default workflow for product and implementation decisions:
1. **Explore**: understand the user goal, current repository state, constraints, and available data before changing code.
2. **Engineer**: design the smallest coherent architecture that solves the current problem and can be extended.
3. **Implement**: make focused, reviewable changes with clear ownership of files and behavior.
4. **Inspect**: test, verify, document assumptions, and identify follow-up work before declaring completion.

## Architecture rules
- Keep domain logic separate from presentation code. UI components should orchestrate interactions, not own business rules.
- Prefer explicit data flow and typed boundaries between UI, server actions/API routes, persistence, and external services.
- Add shared abstractions only after at least two real call sites need them.
- Do not introduce global state, background jobs, queues, or external services without documenting the operational reason.
- Keep configuration environment-driven; never hard-code deploy-specific URLs, secrets, tenant IDs, or credentials.

## UX principles
- Design for a command-center experience: fast scanning, clear hierarchy, decisive calls to action, and visible system state.
- Make loading, empty, success, and error states intentional for every user-facing flow.
- Use concise, action-oriented copy. Avoid jargon unless it directly supports the E3I workflow.
- Preserve accessibility: semantic HTML, keyboard navigation, visible focus states, sufficient contrast, and meaningful labels.
- Prefer responsive layouts that work first on typical laptop screens and degrade cleanly on mobile.

## Folder structure
- Keep this root-level file as the repository-wide instruction source.
- If an application is added, prefer a conventional structure such as:
  - `app/` or `src/app/`: routes, layouts, and page-level composition.
  - `components/`: reusable UI components.
  - `features/`: E3I/domain-specific workflows and feature modules.
  - `lib/`: framework-agnostic utilities, clients, and shared helpers.
  - `server/`: server-only services, actions, API handlers, and integrations.
  - `db/`, `prisma/`, or `supabase/`: schema, migrations, seeds, and database clients.
  - `tests/` or colocated `*.test.*`: unit, integration, and behavior tests.
- Keep files close to the behavior they support; move code outward only when reuse is real.

## Coding standards
- Optimize for readability, small functions, and explicit names that describe product behavior.
- Prefer TypeScript for application code when a JS/TS stack is introduced; use strict types at external and persistence boundaries.
- Do not wrap imports in `try/catch` blocks.
- Avoid broad refactors mixed with feature work. Keep diffs focused and easy to review.
- Use existing tooling and conventions once introduced; do not add competing formatters, test runners, or state libraries casually.
- Document non-obvious tradeoffs in code comments near the decision, not in unrelated docs.

## Testing expectations
- Run the narrowest meaningful automated checks for the files you change, then broader checks when practical.
- Add or update tests for new domain logic, server behavior, data transformations, permission checks, and bug fixes.
- For UI changes, verify important states: loading, empty, error, populated, and responsive behavior.
- If a check cannot run because tooling or dependencies are absent, state the limitation clearly in the final response.

## Database expectations
- Treat schema changes as product changes: explain what new capability they support.
- Use migrations for schema changes; do not rely on manual database edits.
- Prefer explicit constraints, indexes for queried fields, and clear ownership columns for multi-user data.
- Keep seeds deterministic and safe to rerun.
- Never commit production data, database dumps, credentials, or personally identifiable information.

## Security constraints
- Never commit secrets, tokens, private keys, `.env` values, or credentials.
- Validate inputs at server and persistence boundaries; never trust client-only checks.
- Enforce authorization server-side for every user-specific or organization-specific resource.
- Keep server-only code out of client bundles.
- Sanitize or encode user-provided content before rendering; avoid unsafe HTML unless reviewed and justified.
- Use least-privilege credentials for integrations and document required environment variables without values.

## Definition of done
A task is done when:
- The change directly supports the requested product outcome and follows the E3I method.
- The architecture remains simple, explicit, and consistent with the repository conventions.
- Relevant tests/checks have been run or limitations are documented.
- User-facing behavior includes appropriate UX states and accessibility considerations.
- Database and security implications have been reviewed when applicable.
- Documentation or examples are updated when behavior, setup, or environment requirements change.
- Git status is clean after committing the completed work.
