# Ferramentas externas | BRGX Intelligence

Os seis projetos abaixo estão vinculados como submódulos Git com revisões fixadas. Isso integra as fontes a este repositório sem criar forks ou copiar seu histórico para o Main. O vínculo não instala executáveis, não registra skills, não autentica contas e não aciona Work, Codex ou GitHub Actions.

| Projeto | Uso BRGX | Ativação manual, somente quando necessária |
| --- | --- | --- |
| [apify-mcp-server](https://github.com/apify/apify-mcp-server/tree/7b897cbacc45bf3abdb70af9afece413421a6d6b) | MCP de pesquisa e coleta | Vincular manualmente ao cliente MCP com OAuth ou segredo fora do Git. Trabalhar só com fontes autorizadas e conferir consumo e cobrança na Apify antes de rodar um Actor. |
| [humanizer](https://github.com/blader/humanizer/tree/a32f24407364c74c812b43c15926d638bee1e072) | Skill de revisão de texto | Revisar a skill e carregar apenas no projeto escolhido. Usar como apoio à edição, sem substituir os critérios de voz, conteúdo e precisão da BRGX. |
| [hyperframes](https://github.com/heygen-com/hyperframes/tree/fcfbdca4959cea25bfc6b8b13666da6294ed861a) | CLI e skills de vídeo | Em um ambiente local, conferir requisitos de Node e FFmpeg da revisão fixada. Validar primeiro com material fictício e render local; não ativar render em nuvem. |
| [googleworkspace-cli](https://github.com/googleworkspace/cli/tree/8e945eed02a8230af122ec6247cc218d28c1f1ce) | CLI do Google Workspace | Requer instalação e autorização Google separadas. Usar a conta da BRGX e escopos mínimos. Não conceder acesso ao E.Lab ou a contas pessoais por padrão. |
| [agent-skills](https://github.com/addyosmani/agent-skills/tree/57d90c8b288b6d87787e6451f24af6e095ef4488) | Biblioteca de skills de engenharia | Avaliar cada skill antes de promover para uso no projeto. Priorizar lacunas como revisão de código e evitar duplicação das skills BRGX existentes. |
| [playwright-cli](https://github.com/microsoft/playwright-cli/tree/bca79d3697a752a0b7fbfaeb09bcff18b9dab0a2) | CLI e skills de navegador | Usar para testes de interface em projeto local ou ambiente autorizado. Não reutilizar perfis de produção nem gravar cookies, sessões ou credenciais no Git. |

## Baixar uma ferramenta num checkout local

Depois de abrir um checkout que contenha este commit, substitua `humanizer` pelo nome da ferramenta desejada:

```sh
git submodule update --init -- intelligence/integrations/upstream/humanizer
git submodule status -- intelligence/integrations/upstream/humanizer
```

O segundo comando deve mostrar o commit indicado no link da tabela, sem prefixo `+`, `-` ou `U`. O primeiro apenas baixa a fonte; não executa a instalação. Revise o código, as instruções e a licença naquela revisão antes de instalar. Evite atualizações automáticas ou depender de `latest`; atualize o commit de cada submódulo separadamente após revisão.

## Limites

- Esta pasta não é uma pasta de descoberta automática de skills. As regras e a biblioteca existentes da BRGX continuam intactas.
- Não guardar chaves, dados de clientes ou capturas de sessões na BRGX Intelligence. Não alterar E.Lab, Pessoal, banco de produção nem automações.
- Para desfazer localmente apenas um download, use `git submodule deinit -- intelligence/integrations/upstream/humanizer` depois de preservar alterações locais. Para retirar a integração do histórico de uma branch já incorporada, reverta seu commit, sem reescrever o histórico.
