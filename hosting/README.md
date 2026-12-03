# BRGX | Firebase Hosting — preparação
03/12/2026. Site institucional estático de pré-lançamento, isolado do acervo privado. O site anterior BRGXbrasil/site permanece intacto. Não há checkout ativo nem publicação Firebase confirmada. O número comercial usado no WhatsApp foi reaproveitado do site anterior; validar titularidade e funcionamento antes de publicar. Design editorial independente, sem imagens ou depoimentos de clientes. Preços não publicados até validação. Não representa o Hub de gestão nem expõe Intelligence.
## Implantação de baixo custo
1. Autorizar Firebase na conta Google principal. Reutilizar projeto BRGX se existente e seguro; caso contrário, criar projeto exclusivo Spark (não habilitar Blaze, Analytics, Cloud Run ou faturamento automaticamente).
2. Usar Firebase Hosting clássico, não App Hosting. Configuração em hosting/firebase.json; apenas hosting/public será publicado.
3. Com Firebase CLI instalado e autenticado em ambiente confiável, entrar em hosting/ e executar `firebase hosting:channel:deploy revisao --expires 7d --project ID_REAL`. A URL de revisão pode ser pública para quem a possui; nunca incluir dados privados.
4. Conferir mobile, navegação, três ofertas, contato, ausência de conteúdo interno, HTTPS e consumo.
5. Após aprovação da revisão, executar `firebase deploy --only hosting --project ID_REAL`. Não desligar a hospedagem antiga até validar a nova.
6. Integrar GitHub somente depois da publicação validada. Usar fluxo oficial Firebase, permissões mínimas e credenciais guardadas em secrets; nunca em arquivos ou chat. Não ativar implantação automática sem autorização.
## Proteção de ativos
Main privado, conteúdo público limitado ao diretório public. Intelligence, produtos internos, documentos, submódulos e quaisquer dados de cliente ficam fora da publicação. Supabase separado para novos clientes somente quando necessário e com RLS/testes de isolamento; não reutilizar E.Lab. Nenhuma nova automação recorrente ou plano pago. Hotmart será configurada quando gravações e condições de venda estiverem prontas.
## Fontes oficiais
https://firebase.google.com/docs/hosting/quickstart
https://firebase.google.com/docs/hosting/test-preview-deploy
https://firebase.google.com/docs/hosting/github-integration
https://firebase.google.com/docs/hosting/usage-quotas-pricing

## Validação repetível sem serviço pago
Antes de qualquer deploy, executar `node validate.mjs` dentro de `hosting/`. O script não chama APIs nem publica conteúdo. Nesta sessão foram conferidas nove condições estáticas sobre os arquivos reais do GitHub, além da lista do diretório público contendo somente index.html. O script foi registrado e conferido por leitura; sua execução exata no Node e a validação visual em navegador ainda estão pendentes. O Firebase não estava instalado/conectado nesta sessão; nenhum projeto, cobrança, workflow ou deploy foi criado.
