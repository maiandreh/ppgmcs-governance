# Requisitos do portal — MVP baseado em seis menus

**Versão:** 03/12/2026. Esta especificação acompanha a POC e representa direção funcional para avaliação; não autoriza uso institucional.

## Escopo do MVP

Portal estático, responsivo e navegável; seis menus de conteúdo, catálogo de processos/serviços/contato, FAQ independente, normas e agenda demonstrativa. Os requisitos ficam documentados no repositório, sem checklist na interface pública. A **POC** não recebe requerimentos, não autentica usuários e não publica dados acadêmicos reais sem validação. Uma aplicação editorial privada é proposta para etapa futura.

## Requisitos já representados na POC

| ID | Prioridade | Requisito |
| --- | --- | --- |
| RF-01 | P0 | Catálogo de processos pesquisável e filtrável |
| RF-02 | P0 | Página de detalhes por processo |
| RF-03 | P0 | Identificação de etapas, requisitos e atores |
| RF-04 | P0 | Vínculo com fontes normativas e documentos |
| RF-05 | P0 | Aplicabilidade conforme regimento/turma quando pertinente |
| RF-06 | P0 | Navegação integrada entre FAQ e processos |
| RF-07 | P0 | Ações externas apenas com destinos verificados |
| RF-08 | P1 | Agenda e bancas integradas à navegação |
| RF-09 | P0 | Conteúdo pendente de validação claramente sinalizado |
| RF-10 | P0 | Experiência responsiva, teclado e acessibilidade |
| RF-11 | P0 | Dados separados da apresentação visual |
| RF-12 | P0 | Sem registro real de solicitações ou coleta pessoal |
| RF-13 | P1 | Catálogo de disciplinas, ofertas e horários |
| RF-14 | P1 | Estrutura curricular e requisitos de formação |
| RF-15 | P0 | Normas com vigência, substituições e situação |
| RF-16 | P1 | Orientações por situação acadêmica |
| RF-17 | P1 | Página individual de banca com dados autorizados |
| RF-18 | P2 | Catálogo de produção acadêmica com fontes |
| RF-19 | P1 | Navegação pela fase da jornada acadêmica |
| RF-20 | P0 | Origem, responsável e última revisão do conteúdo |
| RF-21 | P0 | Separação entre conteúdo institucional e componentes |
| RF-22 | P1 | Links cruzados entre FAQ, processos, documentos e calendário |

## Complementos de requisitos da POC e do portal — 03/12/2026

| ID proposto | Prioridade | Requisito | Critério de aceite |
| --- | --- | --- | --- |
| RF-23 | P0 | Seis menus temáticos consistentes | Todos os registros de catálogo têm grupo e subárea válidos; menu desktop/mobile navegável |
| RF-24 | P0 | Ingresso com regras e resoluções | Regras, edital e regimento são distinguíveis; status e vigência visíveis antes de orientar solicitação |
| RF-25 | P1 | Apoio estudantil ampliado | RU, biblioteca, bolsas, auxílios, acessibilidade, acolhimento e direitos em seção localizável |
| RF-26 | P0 | Sem promessas indevidas de benefício | Cada apoio aponta a fonte, o público elegível e a condição de confirmação; nenhum direito presumido |
| RF-27 | P1 | Fale conosco em Pesquisa e Oportunidades | Canal informativo visível, sem formulário de protocolos fictício e separado da governança do projeto |
| RF-28 | P1 | Distinção entre processo e informação | Fichas informativas não exibem uma tramitação fictícia; serviços operacionais indicam onde são executados |
| RF-29 | P0 | Inventário auditável | ID estável, origem, subárea e classificação preliminar, com trilha de validação |
| RF-30 | P0 | Sincronização entre HTML e JSON | Alteração de catálogo reflete em ambos; contagem e IDs devem coincidir |
| RF-31 | P0 | Fontes e contatos verificados | Nenhum link apresentado como oficialmente operacional sem conferência editorial |
| RF-32 | P1 | Dashboard de oportunidades orientado a fontes | A POC distingue vagas exemplificativas de publicações verificadas, sem inventar ofertas |

## Demanda essencial adicional para avaliação — DA-01 (13/12/2026)

**Quadro de obrigações, prazos e datas por geração acadêmica — prioridade proposta P0, ainda não aprovada.** A partir do edital/turma e período de ingresso, o estudante deverá consultar, em uma fonte consolidada, os deveres e marcos acadêmicos que se aplicam à sua geração, com prazo, base de cálculo, exceções, situação de validação, fonte oficial e histórico de alterações. O quadro deve considerar tanto dispositivos anteriores **que permaneçam aplicáveis** quanto novas resoluções e deliberações, sem supor que um regimento posterior substitua integralmente todos os anteriores.

**Critérios de aceite futuros:** identificar geração; listar obrigações e prazos por assunto; vincular cada regra a seus atos e artigos; sinalizar conflitos e aplicabilidade pendente; revisar quadros afetados após novo ato; conservar versões e revisão institucional. Não calcular datas finais ou declarar regras oficiais sem fonte e validação competentes.

**Limite do trabalho atual:** somente levantamento e documentação, **sem protótipo/implementação do motor normativo**. Esta demanda não modifica os 32 requisitos ou os 51 itens já espelhados no HTML/JSON da POC.

Detalhes: [registro da demanda](levantamento.md#demanda-acadêmica-essencial--quadro-de-obrigações-por-geração-13122026) e [proposta de gerações normativas](geracoes-vigencia-normativa.md).

## Critérios de aceite comuns

1. Busca pelo nome, código ou subárea recupera os itens esperados; filtros por menu e status funcionam.
2. A ficha informa natureza preliminar, origem e limitações do registro.
3. FAQ, normas, agenda e catálogo seguem a mesma nomenclatura e não contradizem o tipo de registro.
4. Calendário contém apenas eventos fictícios no demonstrativo, identificados como tal.
5. Informações acadêmicas, regras, benefícios e dados pessoais dependem de validação da fonte e do responsável.
6. Navegação móvel, teclado, foco visível, texto de links e contraste devem ser testados.
7. Os links externos que ainda não foram verificados devem ser tratados como candidatos e não como funcionalidades garantidas.
8. Mudanças de conteúdo institucional devem passar por revisão documental e homologação na competência própria.

## Sistema editorial previsto — 13/12/2026

O novo [sistema editorial de publicações](sistema-editorial-publicacoes.md) é **uma evolução futura, não uma funcionalidade executada pelo HTML estático**. Terá templates versionados para todo conteúdo público, verificação de e-mail sem senha para autores, recuperação de submissões, acompanhante para ciência, revisores/aprovadores com políticas de autorização, MFA real para aprovação, histórico/auditoria, notificações e publicação estática automatizada. A [lista proposta de 25 templates](catalogo-templates-publicacao.md) mapeia conteúdos permanentes e temporários; o primeiro MVP real priorizará cinco. A apresentação do fluxo é uma [terceira página demonstrativa](../prototypes/portal/sistema-editorial.html).

## Fora do escopo imediato

- Substituição do sistema de requerimentos do PPGMCS;
- Login e perfis administrativos reais na POC HTML; previstos exclusivamente para implementação editorial com backend;
- Cadastro/atualização real de bancas e prazos;
- Processamento de inscrição para bolsas, auxílios ou RU;
- Integração com dados pessoais, matrícula ou histórico;
- Importação automática de oportunidades sem curadoria e fonte confiável.

## Definição de pronto

Uma versão candidata a homologação só estará pronta quando: catálogo classificado e sem duplicidades indevidas; normas e links revisados; responsáveis e aprovadores definidos; checklist funcional testado; acessibilidade revisada; publicação autorizada. A POC atual não satisfaz automaticamente esses requisitos.

## Referências do projeto

- [Arquitetura de informação](arquitetura-portal.md)
- [Catálogo mestre de processos](catalogo-processos.md)
- [Agenda e bancas](requisitos-portal-agenda.md)
- [FAQ](requisitos-portal-faq.md)
- [Fluxo de homologação](fluxos/aprovacao.md)
