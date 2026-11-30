---
name: automacao
description: Use when a repetitive business task can be automated with triggers, permissions, idempotency and rollback.
version: 1.0.0
---
# automacao
Responsável funcional: Check. Estado: piloto não validado.
## Entrada
Rotina e sistemas. Confirmar domínio, fontes, autorização e período.
## Procedimento
Identificar gatilho, idempotência, permissões, falhas, logs e reversão; testar simulação antes de ativar.
## Saída
Plano executável e log. Incluir fontes, premissas, limitações e próximos passos.
## Aceite
Repetição não duplica tarefa.
Não inventar dados; manter originais; não transferir informações entre domínios; solicitar aprovação para efeitos externos não autorizados.

## Acionamento e segurança
Carregar somente quando o pedido corresponder à descrição. Antes de agir, identificar origem, período, unidade e autorização; separar BRGX, E.Lab e Pessoal; apresentar dados ausentes e incertezas; não modificar sistemas externos, publicar nem enviar mensagens sem autorização adequada. Executar teste sintético ou caso de referência e registrar evidência antes de declarar validação.
