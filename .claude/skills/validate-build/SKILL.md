---
name: validate-build
description: Run lint + typecheck + production build, then smoke-test the running site in Chrome via the claude-in-chrome MCP. Use after any non-trivial change to the portfolio.
---

# validate-build

End-to-end validation pipeline for the portfolio.

## Steps

1. **Static checks** (in `/Users/andreatorres/dev/portafolio`)
   ```bash
   npm run lint
   npm run typecheck   # if missing, run: npx tsc --noEmit
   npm run build
   ```
   If any step fails: stop, surface the error verbatim, fix the root cause, re-run.

2. **Dev server smoke test**
   ```bash
   npm run dev   # background
   ```
   Wait for "Ready in" log, then open Chrome.

3. **Browser checks** (via `mcp__claude-in-chrome__*`)
   - `tabs_context_mcp` → `tabs_create_mcp` if needed
   - `navigate` to `http://localhost:3000`
   - `read_page` filter=`interactive` to confirm the navbar links + CTAs render
   - `read_console_messages` with `onlyErrors: true` to catch React/hydration errors
   - Resize check at 375 / 768 / 1280 via `resize_window`
   - Verify each section renders (Hero, About, Experience, Projects, Skills, Contact)
   - Verify dark/light theme toggle works if present

4. **Report**
   - One short paragraph: what was tested, what passed, what failed.
   - Always include the dev-server PID so the user can stop it if you leave it running.
