# Gerações acadêmicas, aplicabilidade normativa e guia consolidado — proposta

**Data:** 13/12/2026. **Status: HIPÓTESE PARA SABATINA — não aprovada pelo grupo ou homologada pela Unimontes.** O conteúdo deste documento é desenho de sistema, não interpretação oficial de normas do PPGMCS.

## 1. Problema

A consulta de normas só por data de publicação pode apresentar regras erradas para o acadêmico. Aplicabilidade pode depender de edital de seleção, ingresso efetivo, turma, vínculo, transições, normas gerais de vigência imediata ou disposições específicas e excepcionais.

A [página de normas do PPGMCS](https://ppgmcs.com.br/documentos) distingue expressamente o **Regimento 2024 e as linhas 2024 (ingressantes a partir de 2025/1)** do **Regimento 2022**. O portal de resoluções do CEPEx/Unimontes cataloga atos referentes ao programa, incluindo [CEPEx nº 398/2024](https://unimontes.br/wp-content/uploads/2024/05/resolucao_cepex398.pdf), resolução nº 034/2022 e nº 375/2020. **Essa evidência não basta para determinar a regra aplicável a todas as gerações ou assuntos**; precisa ser revisada a partir do texto integral, das disposições transitórias e das alterações posteriores.

## 2. Três entidades distintas

1. **Turma/ingresso:** registro da turma acadêmica, período efetivo de ingresso, edital e eventuais retificações. Código de referência proposto: `ING-2025-1`. Não pressupor que o número do edital e a data da matrícula sejam equivalentes.
2. **Geração normativa (perfil de aplicabilidade):** grupo de ingressos aos quais se aplica uma mesma linha-base de regras, identificado por código estável como `GEN-REG-2024`. Uma geração pode abranger várias turmas; uma turma pode ter exceções por matéria ou situação.
3. **Documento normativo/ato:** objeto independente, versionado e rastreável, contendo identificador formal, órgão emissor, data, publicação, vigência, alcance, artigos relevantes, URL oficial, arquivo original e relação com outros atos.

A geração é a referência consolidada do estudante; **os atos oficiais permanecem a fonte normativa**. Um guia aprovado por geração é o ponto de consulta unificado, mas **não substitui documentos oficiais**.

## 3. Como definir o nome de cada geração

Exibir ao estudante um nome legível, por exemplo **“Geração Regimento 2024 — ingressantes a partir de 2025/1”**, se os órgãos competentes confirmarem essa abrangência. Manter ID estável `GEN-REG-2024`, nome amigável, descrição, intervalo de ingresso confirmado e status `proposto`, `validado`, `arquivado`.

**Evitar** batizar automaticamente uma geração `2025` pelo ano de publicação da resolução: ano da norma, ano do edital e período de ingresso são dimensões distintas. Também evitar chamar todos os ingressantes anteriores de “Regimento 2022” sem conferir o regime e as disposições transitórias aplicáveis.

## 4. Consulta orientada ao estudante

```mermaid
flowchart TD
 A["Qual o seu edital ou período de ingresso?"] --> B["Selecionar edital / turma confirmada"]
 B --> C["Resolver perfil normativo aplicável"]
 C --> D{"Dados suficientes e sem conflito?"}
 D -- "Não" --> E["Exibir incerteza e pedir conferência à secretaria"]
 D -- "Sim" --> F["Página da geração / guia consolidado"]
 F --> G["Escolher assunto: créditos, qualificação, defesa..."]
 G --> H["Regra resumida + atos que a fundamentam"]
 H --> I["Documento oficial + artigos + alterações"]
 I --> J["Data da revisão, aprovador e histórico"]
```

Busca textual e navegação dos seis menus poderão ser filtradas pelo perfil identificado. O estudante pode trocar a geração, mas **isso altera somente a visualização**, não suas informações acadêmicas oficiais.

## 5. Registro mínimo proposto

### Turma/edital
`intake_id`, `nome`, `edital_id`, `edital_retificacoes[]`, `periodo_ingresso`, `modalidade`, `geracao_sugerida`, `confirmacao`, `fonte`.

### Geração normativa
`generation_id`, `nome_publico`, `descricao`, `intakes[]`, `base_normativa[]`, `valid_from`, `valid_to`, `status_validacao`, `responsavel`, `last_reviewed_at`, `guide_version`.

### Ato normativo
`act_id`, `tipo`, `numero`, `ano`, `orgao_emissor`, `data_assinatura`, `data_publicacao`, `inicio_vigencia`, `fim_vigencia`, `artigos`, `url_oficial`, `arquivo_checksum`, `altera[]`, `revoga[]`, `disposicoes_transitorias[]`, `aplicabilidade_explicita`.

### Regra por matéria
`rule_id`, `topic`, `generation_ids[]`, `intake_overrides[]`, `valid_from`, `valid_to`, `effective_scope`, `rule_summary`, `source_act_ids[]`, `source_articles[]`, `precedence_basis`, `verification_status`, `reviewer`.

**Importante:** não deduzir automaticamente precedência jurídica apenas pela data. Conflitos, revogações tácitas, normas gerais de efeito imediato e transições devem ser analisados pelas instâncias competentes. Em caso de ausência de cobertura ou choque entre atos, apresentar **“aplicabilidade a confirmar”**, não uma resposta presumida.

## 6. Guia vivo por geração

Cada geração pode possuir uma URL estável, por exemplo `/geracoes/gen-reg-2024/`, gerada estaticamente após revisão. O guia precisa apresentar:

- nome e abrangência confirmada da geração;
- versão do guia, data de revisão, responsável e status;
- assuntos: matrícula, créditos, proficiência, orientação, qualificação, defesa, prorrogação, bolsas (quando aplicável);
- síntese da regra com links diretos para **ato e artigo/parágrafo**;
- quadro “O que mudou?” com atos posteriores, data e escopo;
- linha do tempo das alterações e versões anteriores do guia;
- dúvidas e casos de exceção com canal oficial de esclarecimento.

A própria geração é a **fonte de consulta atualizada** no portal; a fundamentação continua sendo o conjunto de documentos oficiais vinculados.

## 7. Fluxo de atualização normativa

1. Receber nova resolução, deliberação ou retificação com fonte verificável.
2. Registrar o ato original, integridade, publicação, vigência e relação com atos anteriores.
3. Propor quais regras, gerações, turmas e assuntos são afetados.
4. Encaminhar a interpretação de aplicabilidade para a autoridade competente.
5. Após aprovação, gerar **nova versão** das regras e dos guias afetados, preservando histórico, justificativas e referências exatas.
6. Regerar páginas e índices do portal estático; sinalizar mudança relevante e, se aprovado, notificar públicos interessados.
7. Revisar continuamente documentos sem alteração explícita para evitar links quebrados ou informações vencidas.

**Sem efeito retroativo presumido:** a data de publicação do ato, data de vigência, data de aplicação e gerações atingidas precisam ser campos independentes.

## 8. Vínculo com templates editoriais

O T06 — Norma/resolução cadastra o **documento original e suas relações**. Uma proposta nova, a ser debatida, é **T26 — Guia consolidado por geração** (ou especialização do T25 — página institucional permanente). A geração e suas regras estruturadas são dados mestres; o guia é uma visualização/publicação derivada.

Não permitir aprovar o guia se qualquer regra essencial não tiver fonte, alcance e autoridade de validação documentados. “Guia validado” não transforma o guia em ato normativo.

## 9. Condições de aceite para eventual MVP

- Seleção por edital e período de ingresso com desambiguação quando necessário.
- Cada orientação mostra geração, fonte, artigo, revisão e status.
- Versão anterior de guia e histórico de atos ficam acessíveis.
- Exceções por edital, data, turma e assunto não são ocultadas.
- Uma atualização normativa invalida/encaminha à revisão todos os guias relacionados antes de regenerá-los.
- Se não for possível provar qual regra se aplica, exibir dúvida explícita e encaminhar à secretaria.
- Nenhum dado individual de matrícula precisa ser coletado no portal para filtrar regras.

## 10. Deliberações pendentes

**Não homologado:** nomenclatura de gerações; quem confirma qual turma usa qual regimento; atos e artigos base; possível uso da expressão “guia oficial”; responsabilidade por interpretação e validação; tratamento de exceções e casos individuais; limites de consulta pública; ciclo de revisão e obrigação de republicar; formato de T26; prioridade do MVP.

Antes de publicar regras reais, secretaria/coordenação e demais órgãos competentes devem verificar os textos originais e as disposições transitórias. Esta documentação não faz tal determinação.

## 11. Complemento de escopo — quadro de obrigações por geração

**DA-01 — Demanda essencial proposta para o site futuro; não aprovada nem implementada.** A consolidação precisa operar **por obrigação e por matéria**, e não pela falsa premissa de que cada regimento novo substitui integralmente o anterior. Cada geração deverá dispor, após validação, de um quadro único com obrigações, prazos, datas/marcos, base de contagem, excepcões e as fontes oficiais que sustentam a regra vigente naquela geração. Uma regra de 2022 poderá continuar pertinente após a edição de um ato de 2024, mas **isso não pode ser presumido** sem análise dos textos oficiais e das disposições pertinentes.

É necessária revisão de todas as gerações potencialmente afetadas por cada ato novo, preservação do histórico e indicação explícita de itens ainda não verificados. Esta fase limita-se ao **registro do requisito**; não se está criando esquema definitivo do template, motor de precedência normativa, cálculo de prazos ou implantação. Detalhamento e competências deverão ser discutidos com os colegas e confirmados pelas instâncias competentes.

Veja [levantamento da demanda DA-01](levantamento.md#demanda-acadêmica-essencial--quadro-de-obrigações-por-geração-13122026).

## 12. Protótipo de página dedicada e referências externas

A [POC de consulta por geração](../prototypes/portal/geracoes.html) é uma subpágina independente na seção Documentos. O estudante seleciona período/edital, filtra obrigações por assunto e vê exemplos de documentos de fundamentação e histórico. Nenhum prazo do demonstrativo representa requisito real e nenhuma geração foi homologada.

O desenho considera referências de navegação: **University of Kansas — Catalog Year** (requisitos vinculados ao ano de catálogo e versões arquivadas); **Instituto de Psicologia da USP — Regimentos e Regulamentos** (versões por período de ingresso e alteração parcial); e **University of Missouri — Catalog Editions** (regras sobre edição aplicável). Esses exemplos inspiram a experiência, mas não podem ser transplantados como normas do PPGMCS.

- https://registrar.ku.edu/catalog-year
- https://www.ip.usp.br/site/pos_graduacao/regimentos-da-comissao-de-pos-graduacao-e-regulamentos-dos-programas/
- https://catalog.missouri.edu/academicpolicies/catalogyear/

## 13. Estrutura editorial proposta do guia de geração

A necessidade DA-01 passa a ter especificação de um **template de categorias e itens repetíveis** com pré-requisitos, prazo, marco de contagem, comprovantes, dependências, impedimentos/alertas e fontes normativas. Editais carregariam o carimbo de geração; retificações e resultados carregariam o código do edital. O portão entre resultado final e validação do guia deve preservar o prazo legal da divulgação e requer deliberação coletiva. Consulte [modelo T26 e vínculos editoriais](template-quadro-geracao-vinculos-editais.md) e [editor demonstrativo](../prototypes/portal/editor-geracao.html).
