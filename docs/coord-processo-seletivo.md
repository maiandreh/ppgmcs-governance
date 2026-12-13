# Área da coordenação — Processo seletivo com aprovação por pares

**Status:** proposta sujeita à sabatina e aprovação acadêmica. A POC do painel está em `prototypes/portal/coord-processo-seletivo.html`. **Não publicada no GitHub Pages**, não ligada ao menu público e sem autenticação. Como o próprio repositório é público, o arquivo não é privado; não inserir dados reais.

## Intenção

Um **processo seletivo é um contêiner** com identificação própria, edital principal, atos subsequentes, notícia, resultados e quadro de obrigações da geração. A analogia com **submarinos nucleares** refere-se ao **princípio de duas pessoas (two-person rule)**: uma pessoa solicita a publicação e outra, distinta e autorizada, deve decidir. Não se trata de aprovar por maioria nem de exigir dois aprovadores adicionais. A organização em edital, retificações e resultados decorre do próprio processo seletivo, independentemente dessa analogia.

**Papéis propostos:** uma pessoa da coordenação abre/solicita publicação; outra pessoa distinta, formalmente habilitada, analisa e aprova/rejeita ou pede ajustes. É obrigatório impedir autoaprovação em todas as publicações, inclusive edital, retificações, notícias, resultados e T26. A operação real exige identidades verificadas, autorização por operação aplicada no servidor, MFA dos aprovadores, auditoria e regras para delegação/ausência.

## Estrutura

| Publicação vinculada | Chave obrigatória | Condição de operação |
| --- | --- | --- |
| Processo seletivo | `process_id`, `edital_id`, `generation_id` | Abre o contêiner; cria carimbo de geração |
| Edital | `edital_id`, `generation_id` | Primeira publicação a solicitar e aprovar |
| Retificação | `edital_id`, versão e documento retificado | Solicitação/decisão própria, repetível |
| Notícia/comunicado | `edital_id` | Solicitação/decisão própria, repetível |
| Resultado parcial | `edital_id`, etapa | Solicitação/decisão própria, repetível |
| Resultado final | `edital_id`, etapa final | Solicitação/decisão própria; respeitar prazo institucional/legal |
| Quadro da geração — T26 | `generation_id`, versão, fontes | Revisão normativa por item e aprovação competente antes de orientar como validado |

O registro guarda protocolo, autor, revisor/aprovador, estado, histórico, fonte, versão, prazo e ligação ao processo. A mesma geração pode, conforme análise, associar-se a mais de um edital. Retificações nunca apagam o edital original e notícias ou resultados não podem perder o contexto de seleção.

## Regra das duas pessoas

1. Cada solicitação guarda `requested_by` (identidade verificada), versão e data.
2. Revisão, solicitação de ajustes, rejeição e aprovação são realizadas por outra pessoa com autorização para aquela operação. **`approved_by != requested_by`** é invariante verificado no backend.
3. Um mesmo integrante pode estar habilitado a solicitar e aprovar em geral, mas jamais aprovar a **própria** solicitação. Havendo alterações substantivas, uma nova versão exige nova análise independente.
4. A POC oferece seleção de pessoas fictícias para demonstrar a proibição de autoaprovação; isso **não é controle de acesso real**.
5. Encerramento do processo também poderá exigir uma segunda pessoa para homologar o encerramento; decidir na sabatina.

## Estados e portão de encerramento

```mermaid
flowchart TD
 A["Abrir processo seletivo (process_id + edital_id + generation_id)"] --> B["Solicitar publicação do edital"]
 B --> C{"Edital aprovado?"}
 C -- "Não / ajustes" --> B
 C -- "Sim" --> D["Submeter retificações, notícias e resultados conforme necessário"]
 D --> E["Publicar resultado final validado"]
 E --> F["Preparar ou atualizar quadro T26 da geração"]
 F --> G{"T26 aprovado por competência normativa?"}
 G -- "Ajustes" --> F
 G -- "Sim" --> H{"Há solicitações obrigatórias pendentes?"}
 H -- "Sim" --> D
 H -- "Não" --> I["Encerrar processo seletivo"]
```

**Proposta de invariante:** `encerrar` só é permitido após edital e resultado final aprovados, guia T26 aprovado para a mesma `generation_id` e inexistência de solicitações pendentes. Uma publicação individual pode ter vida própria antes do encerramento. O resultado final pode precisar ser divulgado **antes** da conclusão do quadro; não bloquear obrigação oficial de publicar resultados sem norma que autorize isso.

**Riscos e limites da POC:** os botões simulam identidades escolhidas pelo próprio navegador, não verificam identidade, autorização de servidor, fontes, regras ou persistência; o T26 aprovado dentro deste painel é um marcador demonstrativo, não a aprovação real do editor T26. O sistema definitivo deverá exigir a mesma identidade/versionamento de artefato, revisar disposições transitórias e impedir encerramento com guia de outra geração.

## Privacidade e publicação

- Na POC: arquivo **fora do workflow de publicação** e sem link do portal ou da apresentação pública; `noindex` é apenas preferência de indexação e **não** protege arquivo.
- No futuro: editor em backend privado, autenticação de coordenação e autorização por processo/ação, MFA para aprovação, segregação de funções e logs; o site gerado recebe apenas publicações aprovadas, sem dados operacionais.

## Para deliberação

1. Quem tem competência de iniciar, revisar, aprovar e encerrar o processo? A política de duas pessoas para cada publicação é proposta como condição indispensável; a autoridade específica ainda precisa ser estabelecida.
2. Quais publicações são exigidas e quais são opcionais? Retificações e comunicados podem ser numerosos.
3. O quadro T26 será requisito obrigatório para **encerrar** o processo (proposta) ou também para finalizar publicações anteriores?
4. Quais exceções deverão ter aprovação expressa?
5. Como vincular a homologação formal dos resultados sem permitir que a aprovação editorial a substitua?
6. Como trabalhar com edital que abre mais de uma turma/geração?

Referências: [encadeamento edital/geração/T26](template-quadro-geracao-vinculos-editais.md), [documentação de gerações](geracoes-vigencia-normativa.md), [sistema editorial](sistema-editorial-publicacoes.md).
