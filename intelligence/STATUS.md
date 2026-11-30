# BRGX Intelligence v1.0 | Registro de entrega e limites
Atualização: 2026-11-30. Fonte documental e código: repositório privado BRGXbrasil/Main.

## Entregas verificadas
- 11 repositórios GitHub acessíveis enumerados; 10 públicos, 1 privado. Nenhum foi renomeado, arquivado, publicado ou fundido.
- Biblioteca privada `intelligence/skills/` contém 18 skills com gatilhos "Use when" e critérios de segurança/acionamento.
- Código original `engine/core.mjs` implementa funções determinísticas: `analyzeStock`, `reconcile`, `auditRows`, `conversionMetrics`. 12 cenários sintéticos executados sobre o conteúdo recuperado do GitHub, todos aprovados; não incluem integração AVEC.
- Interface local JSON `engine/cli.mjs` criada; testes adicionais de CLI passaram em cópia local equivalente (Node 22). Os testes persistidos no GitHub ainda não foram executados por um runner conectado ao repositório.
- Regras de agentes em `AGENTS.md`; dez papéis recuperados de fontes anteriores, sem rebatizá-los.
- Pasta BRGX Intelligence no Drive criada dentro de 01 BRGX, com dossiê documental próprio.
- Auditoria técnica E.Lab escrita separadamente em 02_E.Lab; notebook somente leitura criado no Supabase.
- Consulta às quatro bibliotecas externas: MIT para data-analytics-skills, mckinsey-style-visualization-skill e tufte-data-viz; Apache-2.0 no repositório open-design. Nenhum código externo instalado.
- Referências de estilo examinadas para redação direta e objetiva; não incluídas amostras pessoais neste repo.

## Catálogo GitHub, sem migrar arquivos
- BRGXbrasil/meu: projeto próprio amplo com site, service worker, funções e arquivos de sistema, pública.
- BRGXbrasil/app: páginas do aplicativo E.Lab, pública.
- BRGXbrasil/site: site e páginas do método/negócio, pública.
- BRGXbrasil/principal: referências técnicas e 174 diretórios de skills em .claude/skills, pública; não duplicar no Main.
- BRGXbrasil/Main: repositório privado da BRGX Intelligence, dedicado a código genérico.
- BRGXbrasil/E.Lab: hub operacional e testes, pública; não modificar publicação sem revisão.
- BRGXbrasil/Meu-perfil: formulário e rotinas de perfil E.Lab, pública.
- BRGXbrasil/eLab-recepcao, eLab-estoque, eLab-limpeza: páginas independentes pequenas, públicas; possível sobreposição com Hub, mas não remover sem inspeção funcional.
- BRGXbrasil/mestrechalita: motor interpretativo pessoal e testes, público; revisão de privacidade separada.
Classificações são preliminares, baseadas no inventário de pastas e código de entrada; não são auditoria integral de todos os commits.

## Supabase: observações de segurança, sem alterações de produção
- Projeto ativo denominado BRGXbrasil's Project abriga 12 tabelas públicas do E.Lab com RLS; segundo projeto de homologação está inativo.
- Alerta: verificação de senhas vazadas desativada. Requer ajuste via Auth/configuração autorizada.
- Linter: 6 tabelas com RLS sem políticas (possível bloqueio intencional), 1 função pública SECURITY DEFINER, dez funções SECURITY DEFINER disponíveis para perfis autenticados, 2 chaves estrangeiras sem índice, 1 índice aparentemente sem uso.
- Funções específicas inspecionadas: `elab_queue_public` retorna projeção selecionada da fila; `elab_ops_set_user_role` verifica papel owner; `elab_ops_admin_users` verifica papéis autorizados; `elab-profile-read` usa assinatura ECDSA e curta validade temporal. Alertas exigem testes, não justificam revogação automática.
- Notebook Supabase: https://supabase.com/dashboard/project/yrmsnykdxxqomkvxqnki/explorer/notebook/f99691f2-02c0-45e4-93f1-02f82f83a2c1
- Auditoria E.Lab: https://docs.google.com/document/d/1-6mtBJbDvHm6iSm1m1Qwi5xbrzxGb52Zmq-rXa5egJA/edit

## Barreiras de conclusão total
1. AVEC: nenhuma integração direta/API documentada e autenticada encontrada; testar conectividade requer interface autorizada, sem inventar endpoints.
2. Execução autônoma: skills e motor existem como arquivos; conexão nativa global dos protocolos ao ChatGPT, execução periódica e agendamento ainda não implantados.
3. Clientes: regras de estoque e funil tiveram casos sintéticos, mas não auditoria com dados reais AVEC nesta implantação.
4. Segurança: ajuste de proteção contra senhas vazadas indisponível nas ações atualmente conectadas; remediação depende de inspeção operacional e configuração no painel.
5. Superpowers: técnica de desenvolvimento e skills existentes acessíveis, sem instalação de scripts terceiros; nenhum subagente externo executado.
6. Inventário: estrutura recuperada, auditoria de histórico completo e validação de versões oficiais de todos os métodos ainda aberta.

## Critério para nova release
Executar suite oficial no ambiente do próprio repositório, registrar resultados com dados E.Lab autorizados e anonimizados, verificar autorização por perfil no Supabase, conferir divergências reais AVEC, habilitar integrações apenas após segurança e aprovação. Preservar release anterior e rastrear reversão.

## Verificação adicional de fonte operacional (30/11/2026)
Leitura agregada e somente consulta à tabela `public.elab_ops_stock_reference`: 1.080 linhas, 564 com saldo e saída de 30 dias, 200 marcadas para revisão de saídas, 8 ambíguas e 5 com saída maior que saldo. Referências de saldo em 14/11/2026 e de movimentação até 13/11/2026. Estes indicadores não constituem pedido; a fonte deve ser atualizada antes de produção. Dados individuais dos clientes não foram copiados para o código.
