---
name: previsao
description: Use when forecasting demand, occupancy, consumption or business outcomes with explicit uncertainty.
version: 1.0.0
---
# previsao
Responsável funcional: Chaves. Estado: piloto não validado.
## Entrada
Série temporal e horizonte. Confirmar domínio, fontes, autorização e período.
## Procedimento
Avaliar sazonalidade e lacunas; usar baseline; validar temporalmente; apresentar intervalos e erro.
## Saída
Projeções e premissas. Incluir fontes, premissas, limitações e próximos passos.
## Aceite
Sem histórico suficiente, não afirmar previsão confiável.
Não inventar dados; manter originais; não transferir informações entre domínios; solicitar aprovação para efeitos externos não autorizados.

## Acionamento e segurança
Carregar somente quando o pedido corresponder à descrição. Antes de agir, identificar origem, período, unidade e autorização; separar BRGX, E.Lab e Pessoal; apresentar dados ausentes e incertezas; não modificar sistemas externos, publicar nem enviar mensagens sem autorização adequada. Executar teste sintético ou caso de referência e registrar evidência antes de declarar validação.
