# Governança colaborativa do PPGMCS

Iniciativa voluntária de reorganização do portal, conteúdo, serviços acadêmicos, processos e instrumentos de autoavaliação do PPGMCS/Unimontes.

> **Escopo de POC e documentação em evolução.** A arquitetura em seis menus é a direção escolhida para o protótipo; regras acadêmicas, serviços, benefícios e publicação institucional dependem de validação pelas instâncias competentes.

## Protótipo atual — seis menus temáticos

**[Abrir portal acadêmico](prototypes/portal/index.html)** · [Simular publicações](prototypes/portal/publicacoes.html) · [Apresentação do sistema editorial](prototypes/portal/sistema-editorial.html) · [Instruções e limites](prototypes/portal/README.md)

[GitHub Pages](https://maiandreh.github.io/ppgmcs-governance/) — disponível quando configurado em **Settings → Pages → GitHub Actions**. A automação publica exclusivamente os HTMLs demonstrativos do portal; não significa homologação institucional.

| Menu | Núcleo dos assuntos |
| --- | --- |
| **1. Ingresso** | Mestrado, disciplina isolada, recursos/resultados, **resoluções e regras** |
| **2. Vida Acadêmica** | Matrícula, plano de estudos, orientação, créditos, proficiência, estágio em docência; outros processos em triagem |
| **3. Qualificação e Defesa** | Bancas, pesquisa, agendamento, apresentações, resultados e documentos pós-defesa |
| **4. Apoio ao Estudante** | Bolsas, RU, biblioteca, **assistência, permanência, acessibilidade, acolhimento, direitos e deveres** |
| **5. Pesquisa e Oportunidades** | Parcerias/laboratórios, oportunidades, eventos, auxílios, **fale conosco** |
| **6. Institucional** | Docentes, credenciamento, autoavaliação, colegiado e gestão de agenda |

**FAQ ("Como podemos ajudar?"), Agenda e Documentos** são áreas transversais, acessadas de mais de um menu. A POC apresenta **51 registros candidatos**, entre processos, subprocessos, informações e contatos — não 51 processos homologados. **32 requisitos (RF-01–RF-32) estão documentados, mas o checklist não aparece no portal público.**

## Versão visual candidata

A [versão v1.0-RC](docs/versoes/portal-v1.0-rc.md) apresenta a página pública com destaques ilustrados de seleção, notícia e evento; os modelos editoriais possuem capas SVG e prévia dinâmica durante o preenchimento. A validação acadêmica e institucional ainda não ocorreu.

## Onde estão as definições atuais

- [Arquitetura de informação e menus](docs/arquitetura-portal.md) — **ponto de partida**
- [Sistema editorial: templates, acesso, aprovação e geração estática](docs/sistema-editorial-publicacoes.md)
- [Template T26 e vínculo edital → geração → resultado → obrigações](docs/template-quadro-geracao-vinculos-editais.md) — proposta para sabatina
- [Editor HTML de quadro por geração](prototypes/portal/editor-geracao.html) — simulação sem publicação real
- [Gerações acadêmicas, vigência e guias normativos](docs/geracoes-vigencia-normativa.md) — proposta para discussão e conferência institucional
- [Catálogo de 25 templates de publicação](docs/catalogo-templates-publicacao.md)
- [Catálogo mestre — 51 itens](docs/catalogo-processos.md)
- [Catálogo estruturado JSON](data/portal/catalogo.json) — espelho do conteúdo embutido no HTML
- [Requisitos do MVP, RF-01 a RF-32](docs/requisitos-portal-mvp.md)
- [FAQ e central de ajuda](docs/requisitos-portal-faq.md)
- [Agenda, bancas e eventos](docs/requisitos-portal-agenda.md)
- [Levantamento original — histórico](docs/levantamento.md)

O `index.html` é um protótipo autocontido e mantém uma cópia do catálogo no elemento `script#seed`. **A edição do JSON isoladamente não modifica o HTML**: atualizar ambos até existir build de geração automatizada.

## Publicações acadêmicas (sistema proposto)

**Hipótese ainda sujeita à avaliação dos colegas:** todo conteúdo público derivaria de um template versionado, com destinos automáticos e publicação após aprovação. Autor entra sem senha por verificação de e-mail (um fator, não MFA), escolhe modelo e pode indicar um acompanhante para ciência. Acompanhante **não aprova**; revisores e aprovadores têm identidade e permissões específicas, com MFA real para aprovação. Propõe-se que o portal definitivo seja **gerado estaticamente** por conteúdo autorizado, sujeito à análise técnica e à deliberação coletiva. **GitHub Pages permanece apenas uma POC.** Não existe backend de submissão ou envio de e-mails implementado.

## Registrar demandas de melhoria no projeto

O canal de entrada da equipe é o [Formulário de demandas PPGMCS](https://docs.google.com/forms/d/e/1FAIpQLScMfcz1FtOyBGHIW5whgcdp14P3vui7PoHPUHSfkJieHMIk-g/viewform), integrado a Google Sheets → Apps Script → GitHub Issues para triagem. **Não inclua dados pessoais, credenciais ou informações sigilosas em descrições**; as Issues são públicas. Isso é **governança do projeto**, e não protocolo de requerimentos acadêmicos nem o "Fale conosco" do programa.

## Governança e colaboração

- [Como contribuir](CONTRIBUTING.md)
- [Papéis e aprovações](docs/governanca.md)
- [Frentes de trabalho](docs/frentes-de-trabalho.md)
- [Entrada do formulário](docs/fluxos/entrada-formulario.md)
- [Fluxo de demandas](docs/fluxos/demandas.md)
- [Fluxo de aprovação](docs/fluxos/aprovacao.md)
- [Registro de decisões](docs/decisoes/README.md)
- [Decisão de trabalho: arquitetura da POC em seis menus](docs/decisoes/2026-12-03-arquitetura-poc.md)
- [Validador de consistência HTML / JSON](scripts/validate-portal.mjs) — executado no workflow de publicação
- [Integração Google Forms / GitHub Issues](integrations/google-forms/README.md)

```mermaid
flowchart LR
  A["Demanda de melhoria"] --> B["Triagem e refinamento"]
  B --> C["Fonte e processo validáveis"]
  C --> D["POC / implementação"]
  D --> E["Revisão técnica"]
  E --> F["Homologação institucional quando necessária"]
  F --> G["Publicação autorizada"]
```

**Governança:** estudantes elaboram e testam; secretaria, docentes e instâncias competentes conferem regras e aprovam conteúdo conforme atribuições. Revisão de Pull Request não equivale a homologação acadêmica.

**Referência de organização:** [PPGCC/UFMG](https://ppgcc.dcc.ufmg.br/), sem transposição automática de suas normas ou benefícios.
