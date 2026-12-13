# Arquitetura de informação — POC PPGMCS

**Versão de trabalho: 03/12/2026.** Estrutura temática escolhida para orientar a POC. **Não é aprovação institucional**, nem autorização para publicar regras ou serviços como oficiais.

## Referência e princípio

A organização do PPGCC/UFMG é referência para separar assuntos e facilitar a navegação, sem transportar automaticamente processos, resoluções, direitos ou competências da UFMG para a Unimontes.

- **6 menus temáticos** representam a navegação de entrada.
- **FAQ ("Como podemos ajudar?")**, **Agenda** e **Documentos** são áreas transversais; devem ser acessíveis por links de contexto, não duplicadas em cada menu.
- Os itens do catálogo têm tipos distintos: **processo**, **subprocesso**, **serviço informativo**, **conteúdo institucional** e **contato**. A quantidade de cartões **não** é quantidade de processos oficialmente reconhecidos.
- A POC é **estática**: sem login, protocolo, coleta de dados, sistema de requerimentos integrado ou calendário oficial.
- As funcionalidades de administração e homologação pertencem aos fluxos internos da governança, não ao menu público.

## Mapa dos menus

### 1. Ingresso
- Processo seletivo do mestrado
- Disciplina isolada
- Recursos e resultados da seleção
- **Resoluções e regras de ingresso**: edital, regimento, requisitos e vigência

### 2. Vida Acadêmica
- Matrícula, rematrícula e ajustes
- Plano de estudo e integralização de créditos
- Estudo dirigido e orientação
- Créditos especiais e aproveitamento
- Proficiência em língua estrangeira
- Estágio em docência
- Itens em triagem: trancamento parcial/total, desligamento, histórico e segunda via

### 3. Qualificação e Defesa
- Informações sobre bancas e qualificações
- Acompanhamento de pesquisa
- Solicitação de agendamento de qualificação/defesa
- Documentos oficiais para apresentações
- Resultados
- Documentos pós-defesa: versão final, ficha catalográfica, folha de aprovação, depósito, declarações e diploma
- Itens em triagem: prorrogação, remarcação/cancelamento, nova tentativa de qualificação

### 4. Apoio ao Estudante
- Bolsas
- Restaurante Universitário (RU)
- Biblioteca
- **Assistência estudantil e auxílios**: alimentação, transporte, moradia ou outros apenas se previstos em edital aplicável
- **Acessibilidade e inclusão**
- **Apoio psicossocial e bem-estar**
- **Direitos, deveres e orientação do estudante**

**Atenção:** divulgar canais oficiais e critérios, mas não afirmar que pós-graduandos têm direito automático a qualquer benefício. Verificar elegibilidade, forma de inscrição, vigência do programa e unidades responsáveis.

### 5. Pesquisa e Oportunidades
- Parcerias e laboratórios
- Dashboard de oportunidades de vagas e pesquisa (**somente demonstração sem fonte de dados real**)
- Publicação em eventos
- Auxílio para eventos externos
- **Fale conosco**: atendimento institucional e encaminhamento; não é o formulário de demandas internas do projeto

### 6. Institucional
- Corpo docente
- Credenciamento/recredenciamento de docentes
- Autoavaliação do programa
- Solicitações ao colegiado
- Operação de agenda e publicação de bancas/eventos (**fluxo interno**, não solicitação acadêmica aberta)

## Navegação transversal

```mermaid
flowchart TD
  A["Portal PPGMCS"] --> B["6 menus temáticos"]
  A --> C["Como podemos ajudar? / FAQ"]
  A --> D["Documentos e normas"]
  A --> E["Agenda e bancas"]
  B --> F["Ficha do serviço/conteúdo"]
  C --> F
  D --> F
  E --> F
  F --> G{"Há ação oficial verificada?"}
  G -- Sim --> H["Acessar fonte, sistema ou canal externo"]
  G -- Não --> I["Orientações e responsável a confirmar"]
```

## Fonte de dados e localização dos arquivos

| Arquivo | Papel |
| --- | --- |
| [POC HTML](../prototypes/portal/index.html) | Front navegável, com catálogo e requisitos embutidos para funcionar isoladamente |
| [Catálogo JSON](../data/portal/catalogo.json) | Espelho versionado dos 51 itens, seis menus e 32 requisitos da POC |
| [Matriz de processos](catalogo-processos.md) | Indexação, status, referências e decisão esperada |
| [Requisitos do MVP](requisitos-portal-mvp.md) | Escopo, regras de aceite, dependências |
| [FAQ](requisitos-portal-faq.md) | Perguntas vinculadas aos processos e links contextuais |
| [Agenda](requisitos-portal-agenda.md) | Bancas, eventos, publicação e validação |

**Sincronização:** nesta fase o `index.html` possui uma cópia do catálogo em `<script id="seed" type="application/json">`. Alterar o JSON **não** altera automaticamente o HTML. Qualquer mudança de item/menu/requisito exige atualizar ambos e verificar a correspondência. Em etapa posterior, gerar o HTML a partir do JSON no build seria preferível.

## Evolução editorial proposta — 13/12/2026

A publicação de todo conteúdo público passará por templates versionados, inclusive páginas permanentes, FAQ, normas e agenda. Isso é uma camada de autoria **separada** dos seis menus e dos 51 registros de processos e conteúdos. [Sistema editorial](sistema-editorial-publicacoes.md) · [Catálogo T01–T25](catalogo-templates-publicacao.md) · [Apresentação visual](../prototypes/portal/sistema-editorial.html).

O site definitivo deverá ser **gerado estaticamente** a partir de conteúdo aprovado. O Pages é só demonstrativo. Verificação por e-mail e aprovação dependem de backend privado; não são implementadas pelo HTML atual.

## Consulta por geração e aplicabilidade normativa (hipótese em avaliação)

Além da estrutura em seis menus, a orientação apresentada deve poder ser filtrada por **edital, turma e geração normativa**, sem presumir que o regimento mais recente se aplica a todos. Propõe-se um [guia consolidado por geração](geracoes-vigencia-normativa.md), vinculado a resoluções, deliberações, artigos, versões e histórico de alterações. A definição de gerações e interpretação de regras **ainda depende da sabatina e de validação institucional**.

A POC agora inclui uma [página dedicada de consulta por geração](../prototypes/portal/geracoes.html), acessível pela **seção Documentos**, sem ocupar a página inicial com um quadro normativo. O conteúdo de obrigações é deliberadamente ilustrativo, pendente de conferência institucional.

## Critérios de aceitação estrutural

1. Os seis menus e respectivos subassuntos devem ser localizáveis por teclado e em dispositivos móveis.
2. Todos os registros devem ter ID estável e vinculação a um dos seis menus.
3. Conteúdo orientativo não deve ser apresentado como solicitação protocolável.
4. Links externos devem ser verificados, apresentar destino identificável e não presumir disponibilidade.
5. Normas e benefícios devem informar aplicabilidade, vigência e status de revisão antes de publicação institucional.
6. O FAQ deve ser independente e referenciar os mesmos processos do catálogo.
7. Dados de bancas e eventos permanecem fictícios até autorização de publicação.
8. O formulário de demandas Google Forms → GitHub Issues é um canal de **governança do projeto**, não um atendimento acadêmico implantado.
9. A implantação na hospedagem do GitHub Pages é demonstração, não homologação institucional.

## Próximas validações

- Revisar o catálogo com secretaria, estudantes, orientadores e colegiado.
- Verificar funcionalidades reais do sistema de requerimentos; evitar duplicação.
- Conferir normas e regras específicas do PPGMCS, inclusive por turma de ingresso.
- Validar canais e elegibilidade para cada modalidade de assistência ao estudante.
- Identificar responsáveis editoriais por cada serviço, conteúdo, resolução e evento.
