# Portal PPGMCS — versão candidata de interface (v1.0-RC)

**Data:** 13/12/2026. **Estado:** versão visual candidata para apresentação e sabatina, **não homologada** pela coordenação nem autorizada como portal institucional oficial.

## Escopo da versão

- Página inicial com título e textos orientados ao estudante, sem expressões de bastidor como “prova de conceito”, “catálogo candidato” ou “demonstração do portal” na capa;
- Vitrine de três destaques com imagens editoriais locais: **processo seletivo**, **notícia** e **evento acadêmico ilustrativo de 2027**, em carrossel com botões e indicadores;
- Acesso às áreas Ingresso, Vida Acadêmica, Qualificação e Defesa, Apoio ao Estudante, Pesquisa e Oportunidades e Institucional, além de Documentos, Agenda e FAQ;
- Portal público encaminha a consulta normativa por geração para `geracoes.html`, sem colocar o guia detalhado na página principal;
- Simulador de publicações com **sete modelos ilustrados**, incluindo edital, qualificação, defesa, evento, oportunidade, notícia e documento;
- Prévia editorial **durante o preenchimento**: título, texto, data, informações complementares e imagem (ilustração padrão ou imagem local escolhida) refletem alterações sem exigir envio ou aprovação;
- Apresentação e outros simuladores disponíveis pela `atalhos.html`, separados da navegação pública normal.

## Origem das imagens

As seis capas vetoriais originais estão em `prototypes/portal/assets/` e são copiadas pelo workflow ao Pages. Não dependem de provedor de fotos, token ou hotlink externo. A mesma arte de banca atende aos modelos de qualificação e defesa.

## Dados de exemplo e limites

Os três destaques da página inicial são **exemplos e não anunciam inscrições, notícias ou eventos reais**. Datas futuras ilustrativas, nomes de pessoas e regras que não passaram por validação nunca devem ser tratados como oficialmente confirmados.

O simulador não envia e-mails, não armazena arquivos em servidor, não autentica aprovadores e não executa publicação real. A imagem local escolhida é exibida com URL temporária no navegador, sem upload. A implementação posterior exigirá validação de formato/licença, tamanho, direitos de imagem, texto alternativo, processamento/armazenamento seguro e revisão editorial.

**Mesmo sem a expressão “POC” na capa, o endereço do Pages continua sendo um ambiente público de avaliação.** Antes de adotar domínio institucional, confirmar autoridade sobre conteúdos, fontes, calendário, responsáveis, segurança, LGPD e acessibilidade.

## Arquivos da versão

| Caminho | Responsabilidade |
| --- | --- |
| `prototypes/portal/index.html` | Portal voltado ao estudante e vitrine |
| `prototypes/portal/publicacoes.html` | Templates ilustrados e prévia dinâmica |
| `prototypes/portal/assets/*.svg` | Capas dos templates e destaques |
| `prototypes/portal/geracoes.html` | Página documental de gerações |
| `prototypes/portal/atalhos.html` | Acesso às demais telas de avaliação |
| `scripts/validate-portal.mjs` | Validação estática |
| `.github/workflows/deploy-portal.yml` | Montagem e publicação dos HTMLs/ilustrações |

Backup preservado dos HTMLs anteriores ao desenvolvimento de gerações: [v2026-12-13-pre-geracoes](../../backups/portal/v2026-12-13-pre-geracoes/README.md).

## Critérios de conferência visual

1. Abrir a página inicial em desktop e celular; conferir carrossel, textos, links e transparência sobre os três casos de exemplo.
2. Conferir navegação por teclado e botões do carrossel.
3. Abrir `publicacoes.html`, entrar com o código **fictício** `123456`, percorrer todos os sete templates e verificar suas capas.
4. Editar título, descrição, data e complemento: a prévia deve mudar imediatamente. Selecionar uma imagem local de até 4 MB e verificar a atualização visual.
5. Simular envio e aprovação: a prévia aprovada deve mostrar a mesma imagem e conteúdo. Isso não representa publicação no portal.
6. Verificar que `index.html` não contém link de administração da coordenação nem apresenta a apresentação técnica em sua navegação normal.
7. Conferir build e deploy do GitHub Actions; aprovação da interface não equivale à homologação acadêmica.

## Pendências deliberativas

As regras de aplicabilidade normativa por geração, vínculos formais de edital e resultado, conteúdo T26, permissão de publicar, autenticação real, notificação por e-mail e operação administrativa continuam em análise dos colegas.
