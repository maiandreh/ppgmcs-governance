# Vínculo entre editais, gerações e quadro de obrigações — proposta para sabatina

**Status:** hipótese funcional ainda não deliberada pelos colegas, sem homologação institucional. **Não é interpretação normativa.** Atualização: 13/12/2026.

## Motivação e referência de interface

O [Planejador Completo de Prazos do Mestrado PPGMCS — v1.0.0](../../prototypes/portal/README.md), fornecido como referência de trabalho em 13/12/2026, organiza a experiência acadêmica em semestres, disciplinas/créditos, bancas assistidas, pré-requisitos para qualificação, créditos especiais, depósito e defesa, pós-defesa e cronologia. Também permite datas de ingresso e de marcos reais, metas pessoais, comprovantes e checklists.

**Reaproveitar a organização por categorias e marcos, não importar seus números como regras oficiais.** Os valores que o planejador apresenta (por exemplo 38/28 créditos, cinco bancas, 14/23 meses, 60 dias) são valores daquela versão do planejador e **não estão certificados como vigentes para qualquer geração**. O quadro normativo da geração exige fontes específicas e conferência institucional.

## 1. Identificadores e relações obrigatórios

| Tipo editorial | Chave necessária | Relação obrigatória | Regra de consistência |
| --- | --- | --- | --- |
| **Edital de seleção** (T01) | `edital_id` estável, ex. `ED-PROVA-2027-01` | `generation_id`/carimbo de geração, ex. `GEN-PROVA-2027-1` | Identificar a geração proposta desde a abertura; vínculo sujeito à confirmação do ingresso efetivo. Edital não é geração nem norma. |
| **Retificação/revisão de edital** (subtipo proposto T01-R) | `publication_id` e `edital_id` | `revises_publication_id`, `revision_number` | Não criar edital independente nem trocar a geração silenciosamente; registrar mudança, fonte e justificativa. |
| **Resultado parcial, recurso e resultado final** (subtipos propostos T02) | `publication_id`, `edital_id`, `result_stage` | Vínculo ao mesmo edital; `generation_id` derivado e verificável | Cada resultado referencia o edital, tipo/etapa e versão pertinente. Não inferir matrícula efetivada de uma aprovação na seleção. |
| **Quadro de obrigações da geração** (candidato T26) | `generation_id`, `guide_version` | `edital_ids[]` e `source_act_ids[]` | Um **guia vigente aprovado por geração**, versionado. Atualizações geram revisão; não sobrescrever histórico. |
| **Ato normativo** (T06) | `act_id`, órgão, número, data | `affects_generation_ids[]`, tópicos, regras, dispositivos | Registrar se complementa, altera, excepciona ou revoga **cada regra pertinente**, sem inferir revogação global. |

**Regra:** `edital_id` e `generation_id` são identificadores diferentes, ambos imutáveis após publicação, salvo retificação formal com rastreabilidade. Um edital pode corresponder a uma geração, mas **não presumir relação 1:1**: ingresso efetivo, modalidades, retificações e exceções podem exigir vínculo revisto ou múltiplas turmas.

## 2. Template proposto T26 — Quadro consolidado de obrigações por geração

O **template é a estrutura para cadastrar e revisar uma geração**, não um formulário para cada estudante. Seu resultado, depois de aprovado, alimenta a [página dedicada de gerações](../prototypes/portal/geracoes.html). O estudante vê o quadro; a equipe editorial mantém os dados. Não transformar o portal principal em editor normativo.

### Cabeçalho do documento

- Identificador e nome público da geração; descrição de abrangência, período de ingresso e **editais vinculados**.
- Referência de regimento-base **sem pressupor substituição integral** de normas anteriores.
- Responsável pela elaboração; revisor acadêmico e aprovador competente; fonte e evidência da interpretação.
- Versão da publicação, estado (rascunho, em revisão, ajustes, aprovado, publicado, superado), data da revisão e registro de alterações.
- Aviso de pendências e exceções para casos ainda não confirmados.

### Categorias com itens repetíveis

O editor adiciona **categorias**, depois **pré-requisitos/obrigações** dentro de cada categoria. Categorias candidatas: vínculo e matrícula; currículo e disciplinas; créditos e produção acadêmica; participação em bancas; qualificação; defesa e depósito; pós-defesa; proibições, impedimentos e alertas; situações especiais.

Cada item deve permitir:

| Campo | Função |
| --- | --- |
| `item_id`, `category_id`, `title` | Identidade estável, categoria e descrição curta |
| `kind` | Pré-requisito obrigatório, condição opcional, marco, vedação/impedimento, alerta ou recomendação de planejamento |
| `required` | Obrigatoriedade e condições (não confundir recomendação com norma) |
| `rule_summary` | Redação clara da obrigação, inclusive alternativas de cumprimento |
| `deadline` | Tipo: data fixa, meses/dias após marco, semestre, antecedência ou condição; unidade, valor, marco inicial e regra de contagem |
| `completion_evidence` | Evidência ou documento necessário à comprovação |
| `depends_on[]` | Pré-requisitos de outro item (ex.: qualificação depende de crédito/bancas) |
| `avoidance` | O que evitar: reprovação, perda de prazo, pendência de créditos; condição e **consequência somente quando sustentada por norma** |
| `source_act_ids[]`, `source_articles[]` | Atos oficiais, dispositivos e respectivos links |
| `applicability` | Gerações, editais, ingresso, exceções, vigência por matéria |
| `review_status` | Conferido, pendente, conflitante, não aplicável; responsável e justificativa |

O prazo deve guardar **regra-base e marco**, não apenas uma data calculada: ex. “N meses após ingresso” versus “até DD/MM/AAAA”. Datas pessoais são calculadas só depois de informar marco correto e nunca inventadas na edição normativa. Prever suspensão, prorrogação e contagem especial quando verificadas.

### Itens que precisam ser evitados

Modelar **impedimentos/vedações e riscos separadamente**. “Evitar reprovações” pode ser conselho prudencial; “duas reprovações causam desligamento” só deve aparecer como obrigação/consequência normativa se houver dispositivo exato aplicável. Cada alerta deve carregar gravidade, natureza (recomendação ou regra), condição, consequência verificável e fonte. Nunca inventar sanções.

## 3. Portão editorial entre resultado final e aprovação de publicação

Há dois processos distintos: **homologação acadêmica do resultado seletivo** pela autoridade competente e **aprovação editorial** para publicar. O desenho abaixo sugere um portão para garantir a existência do guia daquela geração.

```mermaid
flowchart TD
 A["T01: edital com carimbo generation_id"] --> B["T01-R: retificações ligadas a edital_id"]
 B --> C["T02: resultado final ligado a edital_id"]
 C --> D{"Resultado oficialmente validado?"}
 D -- "Não" --> C
 D -- "Sim" --> E["Preparar ou revisar T26 da generation_id"]
 E --> F["Categorias, pré-requisitos, prazos, riscos, fontes"]
 F --> G{"Revisão normativa competente"}
 G -- "Ajustes" --> E
 G -- "Rejeitado" --> H["Pendência e encaminhamento"]
 G -- "Aprovado" --> I["Publicar/atualizar guia daquela geração"]
 I --> J{"Aprovação editorial da publicação relacionada"}
 J -- "Sim" --> K["Publicar resultado e link para o guia"]
 J -- "Não" --> L["Devolver ou ajustar publicação"]
```

**Decisão ainda pendente:** exigir guia aprovado como **bloqueio rígido da publicação do resultado final** pode atrasar uma divulgação legalmente obrigatória. Alternativa recomendada para debate: **portão de conformidade com exceção formal** — o resultado final mantém seu prazo oficial; o sistema impede afirmar que o guia está validado, registra pendência, designa responsável e data de revisão, e só libera a página de orientação normativa consolidada depois de aprovada. O grupo deve deliberar se o portão bloqueia a divulgação, o encerramento administrativo do edital ou somente a publicação do guia.

## 4. Atualização por ato posterior

Nova deliberação/retificação é vinculada às categorias e itens impactados; o revisor confirma o que **permanece**, **é modificado**, **fica excepcionalmente afastado** ou **deixa de aplicar**. Uma nova versão do guia consolidado passa pelo mesmo fluxo de revisão e aprovação. A versão anterior permanece arquivada e a página dedicada apresenta “O que mudou?”. **Regimento mais recente não substitui automaticamente cada obrigação do anterior.**

## 5. Exemplos de payload (valores de demonstração, não oficiais)

```json
{
  "edital": {"edital_id": "ED-PROVA-2027-01", "generation_id": "GEN-PROVA-2027-1"},
  "retificacao": {"publication_id": "RET-PROVA-001", "edital_id": "ED-PROVA-2027-01", "revises_publication_id": "PUB-EDITAL-001"},
  "resultado_final": {"publication_id": "RES-PROVA-FINAL", "edital_id": "ED-PROVA-2027-01", "result_stage": "final"},
  "guia": {
    "generation_id": "GEN-PROVA-2027-1",
    "guide_version": 1,
    "edital_ids": ["ED-PROVA-2027-01"],
    "status": "em_revisao",
    "categories": [
      {"category_id": "qualificacao", "name": "Qualificação", "items": [
        {
          "item_id": "QUAL-EXEMPLO-01", "title": "Comprovar pré-requisitos",
          "kind": "prerequisite", "required": true,
          "deadline": {"kind": "relative", "anchor": "ingresso", "months": null},
          "avoidance": {"type": "warning", "text": "Evitar perda do prazo", "normative_consequence": null},
          "source_act_ids": [], "source_articles": [], "review_status": "pendente"
        }
      ]}
    ]
  }
}
```

Campos nulos e listas de fontes vazias tornam a regra **não publicável como validada**. O exemplo ilustra o contrato e não deve alimentar uma obrigação real.

## 6. Critérios de aceite propostos

1. Edital não é submetido sem `edital_id` e carimbo `generation_id`; retificação e todos os tipos de resultado exigem `edital_id` existente e resolução inequívoca.
2. Cada geração tem no máximo **um guia vigente aprovado**, mantendo versões anteriores e várias revisões em preparação.
3. Todo pré-requisito tem categoria, natureza, obrigação, prazo ou condição explícita, marco de contagem, fontes e aplicabilidade.
4. Alertas sobre reprovação, desligamento ou sanções distinguem recomendação de consequência normativa comprovada.
5. Nenhuma regra com fonte ausente ou aplicação conflitante é publicada como confirmada.
6. Atualização de um ato gera tarefa de revisão dos guias e itens impactados; a versão aprovada anterior permanece rastreável enquanto se resolve a pendência.
7. Resultado final publicado inclui link para o guia **quando este estiver validado**, ou aviso e encaminhamento quando não estiver.
8. Requisitos de disponibilização do resultado no prazo legal têm precedência sobre o bloqueio puramente editorial; exceções devem ser auditáveis.

## 7. Decisões para a sabatina

- Nome, abrangência e gestão de gerações (inclusive edital com várias turmas).
- Separar revisão de seleção, homologação do resultado e aprovação do guia.
- Portão rígido ou aviso de pendência com exceção institucional documentada.
- Categorias e itens mínimos por geração; impedimentos legais versus conselhos.
- Quem assina a consolidação por matéria; como versionar alterações parciais.
- Template T26 ou especialização dos templates T06/T25.
- Necessidade de cálculo individual futuro (inspirado no planejador), **fora do escopo imediato**.
