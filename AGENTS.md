# BRGX Intelligence: operating instructions for coding agents

Read `intelligence/README.md` before changing anything. The library belongs to BRGX and the Propositivo method. E.Lab is a closed historical client project; Pessoal is separate. Do not access or modify E.Lab operations without new explicit authorization. Do not transfer records across those contexts.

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

## BRGX current direction (2026-12-03)
Read `strategy/README.md` first. Only three commercial products: `products/classe` (12-lesson online course), `products/propositivo` (diagnosis and action plan), `products/plano-a` (continuous development). Intelligence is internal and transversal, never a separate product. Use `commercial/README.md` for offers and qualification. Earlier E.Lab-specific rules and tests are historical, not default policies for new clients. No client records or credentials in GitHub. Do not launch new automated jobs or publish commercial offers without explicit authorization.

## Ferramentas externas em tarefas BRGX
Em tarefas BRGX neste checkout, consulte [o guia de integrações](intelligence/integrations/README.md) quando a solicitação envolver pesquisa e coleta autorizadas (Apify), revisão de texto (Humanizer), produção de vídeo (HyperFrames), Google Workspace (CLI), engenharia de software (Agent Skills) ou testes de interface (Playwright CLI). Escolha só a ferramenta relevante. Antes de dizer que ela está disponível, confira sua instalação e permissões no ambiente em uso; um submódulo no GitHub não é uma instalação.

Não carregue credenciais, não amplie escopos, não acione serviços pagos ou tarefas em segundo plano só por encontrar este guia. Não use as ferramentas em E.Lab ou Pessoal com base nesta regra. Se o ambiente não tiver a ferramenta, informe a limitação e use um recurso equivalente já autorizado quando ele atender ao pedido.
