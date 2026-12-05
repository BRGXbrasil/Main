# BRGX — site institucional unificado
2026-12-04. Nova versão do site: três ofertas oficiais, 12 aulas, método, trajetória profissional, acervo institucional e demonstração BRGX Hub. Preserva os sites antigos; não republica dados de clientes. Fonte de mídia: BRGXbrasil/site, commit 147d15fa2ebefa2d4f9798c6e4a026fabcd95cdf, oito arquivos autorizados para reaproveitamento pelo proprietário; confirmar direitos de republicação e contato antes de produção. Não afirma que fotos sejam registros documentais autênticos nem que referências profissionais sejam clientes atuais.

[Site oficial da BRGX](https://brgx-brasil.web.app/?v=a8396502)

## Publicação de revisão
No Cloud Shell autenticado, baixe o diretório hosting do Main, entre nele e execute:

```bash
bash prepare-assets.sh && bash capture-hub.sh && node validate.mjs && firebase hosting:channel:deploy revisao --expires 7d --project brgx-brasil
```
O script baixa somente os oito arquivos permitidos do commit fixo, confere o hash Git e os copia para public/assets. A validação impede publicar arquivos fora da lista. Somente public/ é hospedado. Vídeo sob demanda, sem reprodução automática. Nenhuma chave, dados de cliente ou propriedade intelectual interna deve ser publicada. O deploy definitivo, após conferência visual, direitos de mídia e links, é `firebase deploy --only hosting --project brgx-brasil`.

## Hub e segurança
BRGXbrasil/app se declara demonstração fictícia em seu README e interface. O repositório hub contém referências legadas de operação; não publicar seu link como acesso comercial enquanto a segregação e autenticação não forem homologadas. O acesso de clientes é encaminhado por WhatsApp. A leitura estática não certifica a segurança nem a disponibilidade do app.

## Estado confirmado
Repositório Main retornou private=false em 04/12/2026; restaurar privacidade pelo proprietário após verificar dependências de GitHub Pages. Nenhuma mudança de visibilidade nesta sessão. Nenhum deploy Firebase, faturamento, alteração de Supabase ou sistema legado executado. Verificações estáticas do HTML e configuração: 13/13 aprovadas. Teste exato Node, integridade binária baixada, browser, vídeo, contato e link da demo pendentes na revisão. O código de validação deve ser executado antes do deploy.

Documentação: https://firebase.google.com/docs/hosting/test-preview-deploy

## Fontes da revisão de 4 de dezembro de 2026

- [Código do site institucional](https://github.com/BRGXbrasil/Main/tree/main/hosting)
- [Código da demonstração com dados fictícios](https://github.com/BRGXbrasil/app)
- [Acervo de mídia na revisão usada pelo site](https://github.com/BRGXbrasil/site/tree/147d15fa2ebefa2d4f9798c6e4a026fabcd95cdf/assets)
- [Central de Produtos e Operação no Google Drive](https://drive.google.com/drive/folders/1roimsyg6jVVL5HAVkEvcnMg9vAkKZDal) (acesso interno)

Na prévia, confira a galeria em celular e computador, as nove áreas visíveis e o aviso junto ao botão da demonstração. Para reverter uma publicação, restaure a versão anterior no histórico de versões do Firebase Hosting.

## Identidade visual

A assinatura oficial é BRGX com X em cobre. A versão quadrada é o avatar para Instagram e TikTok. Os nomes das soluções são Classe, Diagnóstico ProPositivo e Plano A.
