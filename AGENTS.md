<!--
SPDX-FileCopyrightText: 2026 The Fisher Slopworks Co
SPDX-License-Identifier: AGPL-3.0-or-later
-->

# jira-cli

Check command: `bun run check` (CI also runs `bun run build`).

## Definition of done

- **English only** across code, comments, docs, commits, issues, and PRs (except localization).
- **Branching & PRs:** never commit to `main` or merge locally; branch off `origin/main` as `<type>/<short-task>` (`fix/`, `feat/`, `refactor/`, `chore/`), one cohesive change per PR, squash-merge on GitHub.
- **PR title & commits:** conventional commit with a required scope (enforced by `.github/workflows/pr-title.yml`; add new scopes there) and zero AI attribution in commits, PR title, or PR body.
- **Before opening:** `bun run check` green, then open the PR and report its URL.

## Invariants

- **Transport vs policy:** `@slopworks/jira` is pure transport (no filesystem, env vars, or stored session). Session/credential storage and CLI policy stay here, never upstream.
- **`jira search` passes JQL verbatim:** never add default scope, status filters, or sorting, and never hide truncated result totals.
- **Command contract:** commands return exit codes (`0` ok, `1` error, `2` usage, `3` unreachable, `130` interrupted) and never throw; network failures stay `JiraUnreachableError` (`3`), never "not found" or auth failure. Only wrap reads and idempotent sign-ins in `withRetry`.
- **Headless keyring:** `Bun.secrets` calls must degrade gracefully to absent credentials on headless systems or locked keyrings.
- **Minimal runtime dependencies:** weigh any new dependency heavily; `@slopworks/jira` is currently the only runtime dependency and has none of its own.
- **Generic fixtures:** use `PROJ-*` keys, English statuses, and invented summaries in tests; no real tracker data.
