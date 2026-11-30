---
name: estoque
description: Lista de compra auditável
version: 1.0.0
---
# estoque
Responsável funcional: Chaves. Estado: piloto não validado.
## Entrada
SKU, saldo, consumo, pedidos em trânsito. Confirmar domínio, fontes, autorização e período.
## Procedimento
Cruzar código e unidade; aplicar regra E.Lab de não repor se consumo 30d <= saldo, salvo projeção justificada; se abaixo, referência é consumo, não mínimo; considerar 10 dias de entrega e pedidos em trânsito sem duplicação; sinalizar exceções sazonais.
## Saída
Lista de compra auditável. Incluir fontes, premissas, limitações e próximos passos.
## Aceite
Saldo 1, consumo 2, mínimo 5: referência 2 antes de ajustes.
Não inventar dados; manter originais; não transferir informações entre domínios; solicitar aprovação para efeitos externos não autorizados.
