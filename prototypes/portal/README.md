# POC do portal PPGMCS — navegação em seis menus

**Status:** demonstração funcional para discussão. **Não** representa portal institucional homologado, não autentica usuários, não registra requerimentos e não possui agenda real.

## Abrir

**[Central de navegação dos seis HTMLs](atalhos.html)** — acesso rápido aos protótipos, inclusive ao painel demonstrativo da coordenação.

- [HTML autocontido do portal](index.html) — pode ser aberto localmente em navegador.
- [Subpágina editorial demonstrativa](publicacoes.html) — templates, código fictício, acompanhante, revisão e prévia de publicação.
- [Editor demonstrativo do quadro da geração](editor-geracao.html) — proposta T26, categorias, requisitos, prazos, riscos, códigos de edital e geração, revisão e aprovação fictícias.
- [Consulta documental por geração](geracoes.html) — página dedicada, acionada na seção Documentos, com obrigações ilustrativas por assunto, fontes e histórico.
- [Apresentação do sistema editorial](sistema-editorial.html) — apresentação em 15 telas para reuniões, com fluxograma colorido, justificativas, decisões, notas de defesa, tela cheia e impressão.
- [Site demonstrativo no GitHub Pages](https://maiandreh.github.io/ppgmcs-governance/) — somente após configuração e conclusão do deploy.
- [Workflow de publicação](../../.github/workflows/deploy-portal.yml): publica os sete HTMLs da demonstração (`index.html`, `publicacoes.html`, `sistema-editorial.html`, `geracoes.html`, `editor-geracao.html`, `coord-processo-seletivo.html` e `atalhos.html`) e as imagens SVG locais e `.nojekyll`.

## Fluxo editorial demonstrativo

A subpágina `publicacoes.html` é acessível pelo menu e pela área superior do portal. Simula acesso com código `123456` já carregado, sete templates com campos preenchidos automaticamente, imagens SVG e prévia em tempo real e dados fictícios, indicação opcional de acompanhante, envio para análise, decisão, recuperação por e-mail fictício, reenvio de ajustes e distribuição de conteúdo. **Não envia e-mail, não autentica contas, não registra dados em servidor e não publica no portal**. Os dados ficam apenas na sessão ativa e devem ser fictícios. A área do aprovador é puramente ilustrativa, sem permissão real.

## Documentação do sistema editorial

- [Regras, papéis, estados e arquitetura](../../docs/sistema-editorial-publicacoes.md)
- [Catálogo proposto de 25 templates](../../docs/catalogo-templates-publicacao.md)

A apresentação inclui uma proposta de identificação de gerações acadêmicas e guias normativos com fontes rastreáveis. É um deck de hipóteses para a sabatina dos colegas, **sem decisões de grupo aprovadas**: navegue com ←/→, ative as notas de fala com N, use F para tela cheia e P para imprimir/salvar em PDF. Ela expõe o fluxo, alternativas, riscos e a distinção entre autor, acompanhante e aprovador. O simulador oferece sete exemplos fictícios pré-preenchidos. As páginas HTML são estáticas e não implementam autenticação, envio ou hospedagem definitiva.

## Organização adotada

1. **Ingresso:** mestrado, disciplina isolada, resultados/recursos, regras e resoluções.
2. **Vida Acadêmica:** matrícula, plano de estudos, estudo dirigido, orientação, créditos, proficiência e estágio em docência.
3. **Qualificação e Defesa:** bancas, acompanhamento, agendamento, apresentações, resultados e documentação pós-defesa.
4. **Apoio ao Estudante:** bolsas, RU, biblioteca, assistência/permanência, acessibilidade/inclusão, acolhimento psicossocial, direitos e orientações.
5. **Pesquisa e Oportunidades:** laboratórios/parcerias, dashboard conceitual, eventos, auxílios e "Fale conosco".
6. **Institucional:** docentes, credenciamento, autoavaliação, colegiado e agenda interna.

FAQ, agenda e normas/documentos são experiências transversais. O catálogo reúne **51 itens candidatos**, não 51 processos reconhecidos como oficiais. As normas e a elegibilidade para benefícios são pendências editoriais.

## Funcionalidades da demonstração

- Navegação por seis menus e filtros por subárea;
- Busca e cartões com ficha conceitual dos registros;
- Jornada do estudante, seções de documentos, pesquisa e apoio;
- FAQ expansível com vínculos ao catálogo;
- Agenda fictícia com calendário;
- Requisitos RF-01–RF-32 documentados no repositório, mas **sem checklist no portal público**;
- HTML estático, sem Google Forms, login ou persistência de solicitações;
- **Sem marca d'água** nas duas páginas; avisos textuais identificam o caráter demonstrativo.

## Limites e fontes

- Dados de eventos são fictícios e não confirmam bancas ou prazos.
- Links e contatos externos inseridos como candidatos precisam de verificação antes do uso institucional.
- A existência de RU, biblioteca ou edital de auxílio **não** comprova elegibilidade individual de pós-graduandos.
- O "Fale conosco" é um encaminhamento informativo; não é o formulário da governança e não cria protocolos.

## Manutenção dos dados

O HTML incorpora JSON em `script#seed` para funcionar sem servidor. O espelho [`data/portal/catalogo.json`](../../data/portal/catalogo.json) mantém o inventário no repositório. **Alterações exigem atualização dos dois arquivos** enquanto não houver um processo de build automatizado.

Consulte [mapa dos menus](../../docs/arquitetura-portal.md), [matriz de processos](../../docs/catalogo-processos.md), [requisitos do MVP](../../docs/requisitos-portal-mvp.md), [FAQ](../../docs/requisitos-portal-faq.md) e [agenda](../../docs/requisitos-portal-agenda.md).

## Verificação técnica

Na raiz do repositório, execute `node scripts/validate-portal.mjs` para verificar que a POC, o catálogo JSON e os IDs dos menus/requisitos continuam consistentes. O workflow de publicação executa essa checagem antes do deploy e bloqueia divergências.

## Implantação

1. Em **Settings → Pages**, definir **Source: GitHub Actions**.
2. Em **Actions → Publicar protótipo HTML no GitHub Pages**, executar manualmente se o push não iniciar um deploy.
3. Verificar sucesso do job e o endereço no Pages.

Publicação de POC no Pages não é publicação oficial do PPGMCS. Não enviar informações pessoais ou documentos internos à demonstração.

## Versão de segurança antes da página de gerações

Os três HTMLs anteriores estão preservados em [`backups/portal/v2026-12-13-pre-geracoes/`](../../backups/portal/v2026-12-13-pre-geracoes/) com manifesto, SHA de arquivo e cópias verificadas. Essa pasta não integra a publicação no Pages.

## Encadeamento editorial de ingresso (proposta)

O [contrato de referência](../../docs/template-quadro-geracao-vinculos-editais.md) especifica carimbo `generation_id` no edital, `edital_id` em retificações e resultados e a proposta T26 para quadro de obrigações. A aprovação fictícia em `editor-geracao.html` **não** publica nem atualiza `geracoes.html`. A obrigatoriedade do portão entre resultado final e guia é tema da sabatina; a divulgação do resultado oficial não deve ser atrasada por regra puramente editorial não homologada.

## POC não publicada da área da coordenação

A proposta de [Processo seletivo com aprovação por pares](coord-processo-seletivo.html) possui **simulação publicada via GitHub Pages** e aparece na central de navegação, mas não no menu do portal principal. A página apresenta solicitações e aprovações independentes de edital, retificações, notícias, resultados e T26, com **duas pessoas distintas** na solicitação e aprovação (regra de não autoaprovação), além do bloqueio ilustrativo do encerramento até a aprovação do quadro da mesma geração. **Arquivo não publicado não é privado**: o repositório é público e a POC não possui controle de acesso. Consulte [o fluxo e decisões pendentes](../../docs/coord-processo-seletivo.md).

**Atenção à exposição:** a central e a tela de coordenação são acessíveis publicamente no Pages, apesar do aviso `noindex`. Nenhum dado real deve ser digitado; uma implantação privada exige autenticação e autorização no servidor.

## Versão visual v1.0-RC — 13/12/2026

A página inicial apresenta linguagem de portal acadêmico, preservando sinalização de conteúdos de exemplo e fontes oficiais para regras e prazos. A vitrine tem três casos (edital, notícia, evento futuro de 2027). Os sete modelos de publicações exibem imagens vetoriais locais e pré-visualização de título, descrição, data e capa em tempo real. É possível selecionar imagem do dispositivo durante a edição, sem upload; a imagem existe apenas na sessão. As imagens locais estão em [assets/](assets/) e fazem parte do deploy. A versão não significa funcionamento dos serviços nem homologação institucional. Ver [registro da versão](../../docs/versoes/portal-v1.0-rc.md).

## Arquitetura institucional de navegação — revisão de 13/12/2026

O [portal](index.html) foi reorganizado segundo a referência do PPGCC/UFMG: a navegação pública agora apresenta páginas autônomas [O Programa](institucional.html), [Ensino](ensino.html), [Pesquisa](pesquisa.html), [Ingresso](ingresso.html), [Vida Acadêmica](vida-academica.html), [Documentos](documentos.html) e [Comunicação](comunicacao.html). A homepage é uma entrada institucional com publicações, consultas rápidas, documentos, serviços e agenda — não uma apresentação de arquitetura de informação ou jornada de produto.

Os itens de catálogo interno continuam no HTML e no JSON sem perda de dados, mas são consultáveis em Serviços e requerimentos. As ferramentas editoriais permanecem acessíveis somente por URLs próprias e pela central de navegação para testes; a página pública e a consulta por geração não oferecem botões de autoria. As páginas informativas dirigem o visitante às fontes existentes em `ppgmcs.com.br` quando ainda não há dados confiáveis para replicação. **A separação de menu não protege as páginas editoriais publicadas no GitHub Pages**; um backend privado é condição de implantação real.

Antes da reorganização, o HTML da homepage foi preservado em [backup pré-institucional](../../backups/portal/v2026-12-13-pre-institucional/index.html).

## Conteúdo distribuído após aprovação editorial — 13/12/2026

O portal público agora apresenta **19 registros editoriais inteiramente ilustrativos**, distribuídos por tipo entre as sete páginas de consulta, além da homepage. As páginas têm quadros e listagens acadêmicas adicionais e os registros possuem uma página individual de leitura em `publicacao.html?id=...`.

Em `publicacoes.html`, após a etapa de **aprovação simulada** de um template, o conteúdo é convertido em um registro de leitura local e aparece automaticamente, **somente naquele navegador**, no acervo da(s) seção(ões) correspondente(s). Bancas e eventos são também incluídos no calendário; registros com destaque solicitado aparecem no carrossel. O fluxo utiliza `localStorage` com a chave `ppgmcs-editorial-aprovados-v1`, limitada a 30 publicações locais, e não realiza deploy nem altera páginas reais de outras pessoas.

O documento e a imagem exibidos são **exemplos, sem validade institucional**. Imagens selecionadas pelo usuário no formulário do editor são pré-visualizadas localmente; o registro de vitrine utiliza a ilustração padrão do template, porque a imagem temporária do navegador não é um arquivo publicado. Um backend real deverá fazer armazenamento e verificação editorial de imagens autorizadas, com versão, licença, texto alternativo e fonte.
