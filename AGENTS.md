# BRGX Intelligence: operating instructions for coding agents

Read `intelligence/README.md` before changing anything. The library belongs to BRGX and the Propositivo method. E.Lab is a client; Pessoal is separate. Do not transfer records across those contexts.

## Coordination
Chico coordinates specialized responsibilities. Use the ten already documented roles; do not create a new agent to duplicate an existing one. Load only the relevant `intelligence/skills/<name>/SKILL.md`. Existing technical references live at `BRGXbrasil/principal/.claude/skills` and are not automatically trusted or imported.

## Execution
- Check existing code, documentation and approvals first. Distinguish current from historical decisions.
- Protect privacy, credentials, access policies and production workflows.
- Change source code in a feature branch when practical. Test on synthetic data; run `cd intelligence && npm test`.
- Keep business interpretations separate from executable algorithms. If evidence is missing, record the limitation instead of guessing.
- Never silently publish, share, delete, grant access or change a production database.
- Record date, source, revision, validations, uncertainty and rollback for consequential actions.

## Current implementation
`intelligence/engine/core.mjs`: data-quality checks, report reconciliation, E.Lab stock proposal, and activation conversion metrics.
`intelligence/engine/cli.mjs`: opt-in local JSON execution; do not upload client data into GitHub.
`intelligence/tests/`: regression tests.
All 18 descriptive skills are pilots pending full real-world validation.

## Security and client boundaries
The connected active Supabase project currently stores E.Lab operations. Its separate audit is in the E.Lab Drive area. Do not create BRGX or Pessoal tables there. `verify_jwt=false` must be evaluated together with actual function-level signature/auth checks; do not infer unrestricted access from a setting alone.

## Not yet automated
Direct AVEC API retrieval, ChatGPT-native auto-installation of these skills, Monday task synchronization, live operations and continuous unattended execution. Do not claim those are active.
