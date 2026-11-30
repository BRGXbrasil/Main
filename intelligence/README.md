# BRGX Intelligence v1.0

**Estado:** piloto funcional, 30/11/2026. **Proprietária:** BRGX. **Método:** Propositivo. **Coordenação:** Chico.

O propósito é preservar, localizar, atualizar, reutilizar e **executar** conhecimentos aprovados, sem recriar agentes, repositórios ou sistemas já existentes.

## Separação obrigatória
- **BRGX:** propriedade intelectual, código genérico, governança e métodos.
- **E.Lab:** cliente, documentos operacionais e dados de pessoas/atendimento no ambiente autorizado. Não incorporar dados do E.Lab ao código.
- **Pessoal:** esfera independente, sem ingestão automática na BRGX ou no E.Lab.
- O Supabase ativo hoje contém operação E.Lab; não deve ser tratado como banco próprio da BRGX Intelligence.
- Fontes e decisões anteriores nunca são excluídas ou sobrescritas automaticamente.

## Estrutura
- `../AGENTS.md`: instruções para agentes e limites de execução.
- `skills/*/SKILL.md`: 18 protocolos com gatilhos, entradas, procedimentos, verificações e controles.
- `engine/core.mjs`: funções puras de auditoria, reconciliação, estoque e comercial.
- `engine/cli.mjs`: execução local com arquivos JSON, sem rede e sem dependências.
- `tests/*.test.mjs`: casos sintéticos de regressão.
- `STATUS.md`: registro de verificação, riscos e integrações não concluídas.

## Uso local (Node.js 20+)
Execute em um clone autorizado deste repositório:
```sh
cd intelligence
npm test
node engine/cli.mjs estoque /caminho-privado/estoque.json
node engine/cli.mjs conciliar /caminho-privado/relatorio-a.json /caminho-privado/relatorio-b.json
node engine/cli.mjs auditar /caminho-privado/dados.json
node engine/cli.mjs comercial /caminho-privado/ativacoes.json 100
```
Não subir arquivos reais de clientes para o GitHub. Os quatro comandos leem JSON local e imprimem JSON; nenhuma informação é enviada a terceiros por esse motor.

### Exemplo sintético para estoque
```json
[{"code":"DFU-A","stock":1,"outflow30":2,"minimum":5,"inbound":0}]
```
Saída: pedido sugerido **2**, não a diferença entre o mínimo e o saldo. A projeção de dez dias é uma hipótese com consumo uniforme e deve ser conferida antes da compra.

### Exemplo sintético para ativação comercial
```json
[{"client":"cliente-teste-1","origin":"activation","status":"completed"},
 {"client":"cliente-teste-2","origin":"activation","status":"booked"}]
```
A meta é calculada sobre oportunidades elegíveis informadas separadamente. O motor só contabiliza clientes com atendimento concluído derivado das ativações; não atribui automaticamente receita.

## Estado real e limitações
O motor foi testado em casos sintéticos; **não** há integração direta com AVEC, sincronização Monday, gatilho programado, nem instalação automática global destas skills no ChatGPT. A biblioteca se consulta e usa conscientemente a partir de seu repositório.
A auditoria de segurança do E.Lab, com achados e pontos a verificar, está em documento separado no Drive do cliente.
As referências de terceiros foram consultadas para inspiração, sem copiar executáveis:
- Data Analytics Skills (MIT): https://github.com/nimrodfisher/data-analytics-skills
- McKinsey Style Visualization (MIT): https://github.com/kgraph57/mckinsey-style-visualization-skill
- Tufte Data Visualization (MIT): https://github.com/caylent/tufte-data-viz
- D3 Visualization em Open Design (repositório Apache-2.0): https://github.com/nexu-io/open-design/blob/main/skills/d3-visualization/SKILL.md

## Documentação principal
Dossiê BRGX: https://docs.google.com/document/d/10FEtpSZBz3PcGSf_3jnCQGbeYsLsPdG4WrFdrQfwrTg/edit
Notebook Supabase E.Lab: https://supabase.com/dashboard/project/yrmsnykdxxqomkvxqnki/explorer/notebook/f99691f2-02c0-45e4-93f1-02f82f83a2c1
Auditoria E.Lab: https://docs.google.com/document/d/1-6mtBJbDvHm6iSm1m1Qwi5xbrzxGb52Zmq-rXa5egJA/edit

**Princípio:** nenhuma conclusão sem fonte e validação; nenhuma alteração de operação sem permissão e reversibilidade.
