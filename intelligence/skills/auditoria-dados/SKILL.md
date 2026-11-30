---
name: auditoria-dados
description: Use when validating imported reports, identifying missing fields, duplicate business keys, period mismatches or unreliable totals.
version: 1.0.0
---
# auditoria-dados
Responsável funcional: Check. Estado: piloto não validado.
## Entrada
Tabelas e dicionário. Confirmar domínio, fontes, autorização e período.
## Procedimento
Verificar esquema, tipos, nulos, duplicatas pela chave de negócio, datas e totais; reconciliar antes de excluir registros.
## Saída
Relatório de qualidade com contagens e evidências. Incluir fontes, premissas, limitações e próximos passos.
## Aceite
Duplicata e nulo sinalizados sem alterar origem.
Não inventar dados; manter originais; não transferir informações entre domínios; solicitar aprovação para efeitos externos não autorizados.

## Acionamento e segurança
Carregar somente quando o pedido corresponder à descrição. Antes de agir, identificar origem, período, unidade e autorização; separar BRGX, E.Lab e Pessoal; apresentar dados ausentes e incertezas; não modificar sistemas externos, publicar nem enviar mensagens sem autorização adequada. Executar teste sintético ou caso de referência e registrar evidência antes de declarar validação.
