# BRGX — site institucional unificado
2026-12-04. Nova versão do site: três ofertas oficiais, 12 aulas, método, trajetória profissional, acervo institucional e demonstração BRGX Hub. Preserva os sites antigos; não republica dados de clientes. Fonte de mídia: BRGXbrasil/site, commit 147d15fa2ebefa2d4f9798c6e4a026fabcd95cdf, oito arquivos autorizados para reaproveitamento pelo proprietário; confirmar direitos de republicação e contato antes de produção. Não afirma que fotos sejam registros documentais autênticos nem que referências profissionais sejam clientes atuais.

## Publicação de revisão
No Cloud Shell autenticado, baixe o diretório hosting do Main, entre nele e execute:

```bash
bash prepare-assets.sh && node validate.mjs && firebase hosting:channel:deploy revisao --expires 7d --project brgx-brasil
```
O script baixa somente os oito arquivos permitidos do commit fixo, confere o hash Git e os copia para public/assets. A validação impede publicar arquivos fora da lista. Somente public/ é hospedado. Vídeo sob demanda, sem reprodução automática. Nenhuma chave, dados de cliente ou propriedade intelectual interna deve ser publicada. O deploy definitivo, após conferência visual, direitos de mídia e links, é `firebase deploy --only hosting --project brgx-brasil`.

## Hub e segurança
BRGXbrasil/app se declara demonstração fictícia em seu README e interface. O repositório hub contém referências legadas de operação; não publicar seu link como acesso comercial enquanto a segregação e autenticação não forem homologadas. O acesso de clientes é encaminhado por WhatsApp. A leitura estática não certifica a segurança nem a disponibilidade do app.

## Estado confirmado
Repositório Main retornou private=false em 04/12/2026; restaurar privacidade pelo proprietário após verificar dependências de GitHub Pages. Nenhuma mudança de visibilidade nesta sessão. Nenhum deploy Firebase, faturamento, alteração de Supabase ou sistema legado executado. Verificações estáticas do HTML e configuração: 13/13 aprovadas. Teste exato Node, integridade binária baixada, browser, vídeo, contato e link da demo pendentes na revisão. O código de validação deve ser executado antes do deploy.

Documentação: https://firebase.google.com/docs/hosting/test-preview-deploy
