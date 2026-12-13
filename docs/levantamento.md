# Levantamento inicial de necessidades

**Fonte:** conversa de 19–21/11/2026 do grupo. **Status:** levantamento preliminar, sem priorização ou aprovação de escopo.

A divisão entre processos e conteúdos foi apresentada para revisão do grupo. Ainda não se trata de backlog implementável.

## Processos e serviços listados

- Agendamento da qualificação
- Agendamento da dissertação
- Atividade Acadêmica de Créditos Especiais
- Disciplinas de Estudos Dirigidos
- Trancamento parcial e total
- Aproveitamento de disciplinas cursadas em outro PPG
- Matrícula e rematrícula
- Plano de estudos
- Orientação acadêmica
- Prorrogação de prazo
- Procedimentos após a defesa
- Diploma e declaração de conclusão
- Formulários e requerimentos
- Avaliação do programa

## Conteúdos listados

- Como ingressar; requisitos para obtenção do título
- Regulamento e resoluções; teses e dissertações; FAQ
- Sobre o programa; processo seletivo e editais; vagas e público-alvo
- Aluno especial; bolsas e auxílios; calendário acadêmico
- Disciplinas ofertadas; proficiência em língua estrangeira
- Área de concentração e linhas de pesquisa; corpo docente
- Projetos de pesquisa; grupos e laboratórios; produção acadêmica
- Egressos; internacionalização; eventos e seminários
- Notícias e comunicados; coordenação, colegiado e secretaria
- Documentos institucionais; contato e localização
- Acesso a sistemas; acessibilidade

## Considerações levantadas na conversa

- Mapear fluxos por perfis de usuário (estudantes, docentes, secretaria) com BPMN, UML, fluxogramas ou histórias de usuário.
- Levar acessibilidade em consideração desde o início, inclusive textos alternativos para imagens e leitores de tela.
- Uma docente relatou que não existe imposição geral de WordPress; essa informação **não equivale a autorização definitiva** de arquitetura, infraestrutura ou implantação.
- A definição das equipes antecede o desenvolvimento.

## Próximo passo

Refinar demandas individualmente: problema, usuários, processo atual, base normativa, dono do processo, impacto, dependências e critérios de aceite.

## Agenda acadêmica, eventos e bancas — requisito acrescentado

Foi solicitada uma seção central de calendário no portal, capaz de divulgar eventos científicos, próximas bancas de qualificação e defesa, atividades e prazos acadêmicos. A grade mensal deve coexistir com lista cronológica, filtros e possibilidade de adicionar compromissos a agendas externas. A publicação precisa de fonte oficial, validação, responsável por atualização e tratamento de remarcação/cancelamento.

Especificação funcional e fluxo Mermaid: [Requisitos da agenda e bancas](requisitos-portal-agenda.md).

## Central de ajuda / FAQ — requisito acrescentado

A seção **Como podemos ajudar?** deve ser independente, com perguntas e respostas expansíveis, pesquisa e filtros por público. Algumas respostas terão atalhos diretos para serviços ou fontes oficiais verificadas; outras trarão apenas instruções, quando não houver serviço digital aprovado. A origem e a vigência das orientações devem ser validadas. Ver [especificação da central de ajuda e FAQ](requisitos-portal-faq.md).

## Atualização de escopo — 03/12/2026

**Este documento é o registro histórico do levantamento inicial**; não deve ser usado como mapa de navegação atual. O direcionamento da POC passou a ter **seis menus temáticos** e **51 registros candidatos**, detalhados em [Arquitetura do portal](arquitetura-portal.md) e [Catálogo mestre](catalogo-processos.md). Os complementos incluem regras de ingresso, RU, biblioteca, assistência e direitos estudantis e "Fale conosco" em Pesquisa e Oportunidades. O checklist original de 22 requisitos ganhou propostas RF-23 a RF-32 em [Requisitos do MVP](requisitos-portal-mvp.md). Os registros não estão homologados.

## Demanda acadêmica essencial — quadro de obrigações por geração (13/12/2026)

**ID de levantamento: DA-01 · Prioridade proposta: Essencial (P0) · Status: demanda candidata, pendente de sabatina e validação institucional.**

**Necessidade:** o acadêmico deverá conseguir localizar, a partir do edital/turma e período de ingresso, um **quadro consolidado e atualizado de obrigações, prazos e datas/marcos acadêmicos da geração**. O regimento mais recente não deve ser tratado como substituição integral e automática de todo o conteúdo dos regimentos anteriores. Disposições anteriores podem permanecer aplicáveis, salvo alteração/revogação/afastamento devidamente confirmado.

**Conteúdo mínimo proposto do quadro:**
- obrigação ou atividade (ex.: matrícula/rematrícula, créditos, proficiência, plano de estudos, qualificação, defesa e entrega final);
- prazo/regra de contagem, marco inicial, data-limite quando determinável, condições e exceções;
- geração/edital/turma a que se aplica; situação `confirmada`, `pendente de conferência` ou `não aplicável`;
- ato original, dispositivo específico, resoluções, deliberações e retificações posteriores que o **mantiveram, alteraram, excepcionaram ou revogaram**, com links oficiais;
- responsável, data de revisão, versão e histórico de mudanças.

**Critério de aceite conceitual:** a consulta de uma geração deve mostrar todos os itens aplicáveis em um único local, preservando regras anteriores ainda vigentes e sinalizando ambiguidades sem inventar prazos. Uma nova deliberação deve disparar a revisão dos quadros das gerações potencialmente atingidas; o conteúdo somente poderá ser apresentado como validado após conferência de autoridade competente.

**Escopo nesta etapa:** registrar como demanda acadêmica **essencial ao site futuro** e vinculá-la à arquitetura de gerações. **Não desenvolver** agora o template de obrigações, o motor de regras, a consolidação, prazos automáticos ou a interpretação normativa. O funcionamento, a responsabilidade e a prioridade permanecem sujeitos à aprovação dos colegas.

Referência para detalhamento posterior: [gerações e vigência normativa](geracoes-vigencia-normativa.md).
