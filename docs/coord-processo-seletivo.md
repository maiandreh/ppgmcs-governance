# Área da coordenação — Processo seletivo por compartimentos

**Status:** proposta sujeita à sabatina e aprovação acadêmica. A POC do painel está em `prototypes/portal/coord-processo-seletivo.html`. **Não publicada no GitHub Pages**, não ligada ao menu público e sem autenticação. Como o próprio repositório é público, o arquivo não é privado; não inserir dados reais.

## Intenção

Um **processo seletivo é um contêiner** com identificação própria, edital principal, atos subsequentes, notícia, resultados e quadro de obrigações da geração. “Compartimentos” representa isolamento de estados/editorias e verificações entre etapas, não tecnologia de submarinos nem um padrão de segurança implementado.

**Papéis propostos:** coordenação abre o processo e solicita publicações; revisores conferem; aprovadores competentes autorizam cada publicação. A operação real requer login protegido e regras no servidor, aprovação auditável e impedimento de autoaprovação quando cabível.

## Estrutura

| Compartimento | Chave obrigatória | Condição de operação |
| --- | --- | --- |
| Processo seletivo | `process_id`, `edital_id`, `generation_id` | Abre o contêiner; cria carimbo de geração |
| Edital | `edital_id`, `generation_id` | Primeira publicação a solicitar e aprovar |
| Retificação | `edital_id`, versão e documento retificado | Solicitação/decisão própria, repetível |
| Notícia/comunicado | `edital_id` | Solicitação/decisão própria, repetível |
| Resultado parcial | `edital_id`, etapa | Solicitação/decisão própria, repetível |
| Resultado final | `edital_id`, etapa final | Solicitação/decisão própria; respeitar prazo institucional/legal |
| Quadro da geração — T26 | `generation_id`, versão, fontes | Revisão normativa por item e aprovação competente antes de orientar como validado |

O registro guarda protocolo, autor, revisor/aprovador, estado, histórico, fonte, versão, prazo e ligação ao processo. A mesma geração pode, conforme análise, associar-se a mais de um edital. Retificações nunca apagam o edital original e notícias ou resultados não podem perder o contexto de seleção.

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

**Riscos e limites da POC:** as aprovações simuladas são botões abertos para qualquer visitante do arquivo e não verificam identidade, fontes, regras ou persistência; o T26 aprovado dentro deste painel é um marcador demonstrativo, não a aprovação real do editor T26. O sistema definitivo deverá exigir a mesma identidade/versionamento de artefato, revisar disposições transitórias e impedir encerramento com guia de outra geração.

## Privacidade e publicação

- Na POC: arquivo **fora do workflow de publicação** e sem link do portal ou da apresentação pública; `noindex` é apenas preferência de indexação e **não** protege arquivo.
- No futuro: editor em backend privado, autenticação de coordenação e autorização por processo/ação, MFA para aprovação, segregação de funções e logs; o site gerado recebe apenas publicações aprovadas, sem dados operacionais.

## Para deliberação

1. Quem tem competência de iniciar, revisar, aprovar e encerrar o processo?
2. Quais publicações são exigidas e quais são opcionais? Retificações e comunicados podem ser numerosos.
3. O quadro T26 será requisito obrigatório para **encerrar** o processo (proposta) ou também para finalizar publicações anteriores?
4. Quais exceções deverão ter aprovação expressa?
5. Como vincular a homologação formal dos resultados sem permitir que a aprovação editorial a substitua?
6. Como trabalhar com edital que abre mais de uma turma/geração?

Referências: [encadeamento edital/geração/T26](template-quadro-geracao-vinculos-editais.md), [documentação de gerações](geracoes-vigencia-normativa.md), [sistema editorial](sistema-editorial-publicacoes.md).
