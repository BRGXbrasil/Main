# BRGX Intelligence v1.1 — registro de governança
Data: 2026-12-01. Estado: candidato à revisão; não é release operacional.
Base: [manual v1.0](README.md), [status](STATUS.md), [agentes](../AGENTS.md).
## Inventário inicial
| Ativo | Contexto | Visibilidade | Autoridade |
|---|---|---|---|
| Main | BRGX | privada | núcleo de inteligência confirmado |
| principal | BRGX | pública | referência técnica; não importar automaticamente |
| meu | BRGX (preliminar) | pública | versão oficial pendente |
| site | BRGX (preliminar) | pública | versão oficial pendente |
| app | E.Lab (preliminar) | pública | versão oficial pendente |
| E.Lab | E.Lab | pública | hub candidato; publicação a conferir |
| Meu-perfil | E.Lab | pública | versão oficial pendente |
| eLab-recepcao | E.Lab | pública | sobreposição a verificar |
| eLab-estoque | E.Lab | pública | sobreposição a verificar |
| eLab-limpeza | E.Lab | pública | sobreposição a verificar |
| mestrechalita | Pessoal (preliminar) | pública | privacidade a revisar |
Fonte: inventário GitHub e STATUS.md. Visibilidade pública não comprova vazamento.
## Registro de decisões
- D001: manter Main privado como núcleo; preservar os demais repositórios.
- D002: Chico coordena os dez papéis existentes; não criar duplicatas.
- D003: separar BRGX, cliente e Pessoal; não copiar registros pessoais ou de clientes.
- D004: GitHub para código/versionamento, Drive para documentos, Monday para execução, Supabase para dados autorizados. Integrações não presumidas.
- D005: preservar regras de negócio v1.0; alterações somente com testes e rastreabilidade.
Fontes: AGENTS.md, README.md, STATUS.md e autorização de implantação de 01/12. D004 é direção de arquitetura, não integração validada.
## Recuperação e memória versionada
Consultar primeiro AGENTS.md, depois README.md e STATUS.md; carregar apenas a skill pertinente. Consultar o documento original no Drive quando necessário. Registrar novas decisões por ID, data, contexto, fonte, estado (proposta/aprovada/substituída), responsável e referência à decisão anterior. Não apagar histórico. Git registra revisões; isso não equivale à memória automática do ChatGPT.
## Critérios de promoção
- Identificar commits e URLs oficiais de cada publicação.
- Auditar exposição e permissões sem alterar visibilidade automaticamente.
- Conferir catálogo completo das 18 skills e dez papéis com as fontes.
- Conferir dossiê Drive e evitar duplicação de conteúdo.
- Executar npm test no repositório e validar casos autorizados.
- Registrar rollback e resultados; não modificar produção E.Lab.
## Limites
AVEC, Monday e instalação global de skills não validados. Não há auditoria integral de histórico nem confirmação de segurança dos repositórios públicos. Nenhum dado real foi incorporado. A v1.0 permanece intacta.
