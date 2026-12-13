# Sistema editorial de publicações — requisitos e arquitetura proposta

**Versão de referência:** 13/12/2026. **Situação: PROPOSTA EM DEBATE — todas as decisões funcionais e técnicas deste documento estão pendentes de análise e aprovação dos colegas.** A POC demonstra hipóteses, não consenso, homologação ou autorização de implantação.

## Como interpretar este documento

Termos como **deverá**, **requer**, **adotaria** e **recomenda-se** descrevem hipóteses de arquitetura ou requisitos de segurança **caso o grupo escolha essa solução**. Não representam compromissos aprovados. Na reunião, revisar pertinência, alternativas, responsáveis e evidências de cada escolha.

## 1. Separação de responsabilidades

- **Site público:** estático e gerado a partir de conteúdo estruturado aprovado. O GitHub Pages é **exclusivamente demonstrativo**; hospedagem definitiva a definir. O site público não autentica pessoas e não executa submissões.
- **Sistema editorial privado:** serviço separado para receber rascunhos, validar e-mails, gerenciar anexos, registrar decisões, notificações, revisões e conteúdo estruturado. Requer backend e armazenamento protegidos.
- **Gerador/publicador:** transforma registros com status publicável em páginas, listagens, agenda, documentos, FAQ e índice de busca. Executa validação, geração de artefatos e publicação controlada.
- **Governança do repositório:** Google Forms → Sheets → Apps Script → GitHub Issues trata **demandas de desenvolvimento e melhoria**, não publicações ou requerimentos acadêmicos.

## 2. Princípio editorial

Todo conteúdo do site deverá ter um **tipo de conteúdo** respaldado por um template/versionamento, mesmo que permanente: páginas institucionais, contato, professores, FAQ, notícias, documentos, calendário e oportunidades. **Um template não corresponde a cada um dos 51 registros do catálogo acadêmico.** Esses registros são destinos, referências ou objetos relacionados às publicações.

Cada template declara:
- código e versão;
- campos obrigatórios, opcionais, formatos, validações e textos explicativos;
- tipos de anexos admitidos, tamanhos e necessidade de análise;
- destinos automáticos por identificador estável;
- destaques e destinos opcionais sujeitos à aprovação;
- perfis autorizados a submeter, revisar e aprovar;
- exigência de evidência/autorização de divulgação;
- condições de início, término, retificação, expiração e arquivamento.

**Fonte da verdade:** uma publicação única, referenciada por múltiplos componentes do portal. Não duplicar registros para cada página em que apareça.

## 3. Catálogo proposto de templates

A seleção inicial prevê **25 templates editoriais**, detalhados em [catálogo de templates](catalogo-templates-publicacao.md). A POC interativa implementa **seis modelos demonstrativos**, não a totalidade.

| Bloco | Templates | Exemplos |
| --- | --- | --- |
| Ingresso e Vida Acadêmica | T01–T06 | Edital, resultado, oferta de disciplina, prazo, procedimento, norma |
| Qualificação e Defesa | T07–T11 | Banca de qualificação, banca de defesa, resultado autorizado, documento, dissertação |
| Apoio ao Estudante | T12–T14 | Bolsa, serviço universitário, direitos/deveres |
| Pesquisa e Oportunidades | T15–T21 | Evento, vaga, chamada, laboratório, projeto, notícia, mobilidade/auxílio |
| Institucional e transversal | T22–T25 | Perfil, comunicado, FAQ, página permanente |

**Atenção:** um requerimento individual (solicitar banca, auxílio, histórico, colegiado) não é uma publicação pública. O template serve para divulgar o procedimento, edital, decisão publicável ou informação, sem substituir o sistema administrativo competente.

## 4. Acesso sem cadastro tradicional

- O autor informa um e-mail; o servidor verifica domínio permitido configurado e prova de controle da caixa por código/link temporário. Não há senha ou criação de conta convencional, **mas há identidade mínima interna vinculando e-mail verificado, protocolos e autorização**.
- Envio de código por e-mail é **autenticação passwordless de um fator**, não MFA/2FA por si só. A interface não pode anunciar essa verificação como segundo fator.
- Tokens de acesso de uso único, curta validade, revogação, limites de tentativas e proteção antiautomação. Respostas de recuperação não devem revelar se determinado e-mail possui cadastro/submissões.
- Autor pode recuperar o acesso por novo desafio ao mesmo endereço verificado para consultar seus próprios registros. Troca de e-mail/autoria requer fluxo próprio de verificação e auditoria.
- **Aprovadores e administradores:** identidade explicitamente autorizada, autorização aplicada pelo servidor a cada operação e autenticação multifator real (por exemplo passkey/WebAuthn ou provedor corporativo com MFA). Só pertencer ao domínio não concede aprovação.

### Papéis

| Perfil | Permissões propostas |
| --- | --- |
| Visitante | Ler conteúdo aprovado e publicado |
| Autor | Criar/editar rascunhos, submeter, acompanhar, corrigir versões devolvidas |
| Acompanhante | Receber avisos para ciência; não editar, revisar ou aprovar automaticamente |
| Revisor editorial | Conferir conteúdo e solicitar alterações, conforme escopo autorizado |
| Aprovador | Aprovar/rejeitar dentro dos templates/áreas autorizados |
| Administrador | Gerenciar templates, regras, delegações e publicação técnica sem substituir autoridade acadêmica |

Recomenda-se não permitir autoaprovação. A competência de cada decisão formal deve ser confirmada com secretaria, coordenação e outras instâncias aplicáveis.

## 5. Acompanhante opcional

- Em cada envio, autor pode indicar **um e-mail de docente/colaborador** que está ciente do assunto. Pode ser opcional ou obrigatório por template, a decidir.
- Sistema valida formato, domínio permitido e aplica limites/rate limiting; não envia conteúdo sensível a terceiros arbitrários.
- Aviso inicial identifica o protocolo e o assunto público/resumo seguro, informa que **não há poder de aprovação**, e fornece **canal para contato** com a equipe responsável (sem divulgar necessariamente o endereço pessoal do aprovador).
- Notificações de mudanças de status são opcionais; o destinatário pode interrompê-las. O convite não concede acesso à área privada.
- Nunca confundir acompanhante, orientador, responsável científico, solicitante, revisor e autoridade competente: papéis podem coincidir como pessoas, mas permissões são distintas.
- Registrar indicação, preferências e entrega das notificações sem expor informações privadas nas páginas públicas.

## 6. Fluxo de estados

```mermaid
flowchart TD
 A["Verificar e-mail do autor"] --> B["Selecionar template e versão"]
 B --> C["Preencher + anexar + indicar acompanhante"]
 C --> D["Rascunho"]
 D --> E["Submeter para revisão"]
 E --> F["Validar automaticamente e encaminhar"]
 F --> G{"Revisor/autoridade competente"}
 G -- "Solicitar ajustes" --> H["Devolvido ao autor"]
 H --> C
 G -- "Rejeitar" --> I["Rejeitado + justificativa"]
 G -- "Aprovar ou homologar" --> J["Aprovado"]
 J --> K{"Publicação imediata?"}
 K -- "Sim" --> L["Gerar site estático"]
 K -- "Não" --> M["Agendado"]
 M --> L
 L --> N["Publicado nas áreas configuradas"]
 N --> O["Retificar / expirar / arquivar com histórico"]
```

Estados de referência: `rascunho`, `em_revisao`, `ajustes_solicitados`, `rejeitado`, `aprovado`, `agendado`, `publicado`, `expirado`, `arquivado`. Reenviar gera nova revisão da mesma publicação, preservando trilha histórica. Alterações após aprovação exigem nova versão e, quando substantivas, nova aprovação.

## 7. Distribuição por marcadores

- Template define `destinations.required[]` e `destinations.optional[]` com identificadores estáveis, independentes do texto dos menus.
- Publicador constrói página canônica, componentes de agenda, listas, destaque e índice de pesquisa a partir do **mesmo** registro aprovado.
- Autor pode solicitar destinos opcionais; aprovador decide o destaque. Não permitir autor selecionar destinos fora do contrato do template.
- Agenda usa eventos com datas/fuso; cancelamentos e retificações precisam refletir-se na fonte, nas listas e nos metadados.
- Normas e benefícios exigem fonte, vigência, público aplicável e data de revisão. Conteúdo sem esses campos não deve ser promovido como orientação oficial.
- Destinos não representam permissões: uma publicação para a seção Institucional não fica automaticamente autorizada por escolher essa seção.

## 8. Notificações

Eventos mínimos: verificação de e-mail, submissão recebida, confirmação ao autor, ciência ao acompanhante, encaminhamento ao revisor/aprovador, ajustes, rejeição, aprovação, publicação/cancelamento e falha técnica. Tratar envio com filas/retries/idempotência, sem duplicar comunicações.

E-mails não devem conter código fixo de POC, links com dados pessoais em parâmetros, tokens em logs ou informações sensíveis indevidas. Os exemplos demonstrativos usam `123456` exclusivamente no navegador e **não enviam mensagens**.

## 9. Segurança e privacidade

Backend deve validar domínio e posse da caixa postal, autorização por template e ação, arquivos permitidos, tamanho, conteúdo, prazo, integridade e logs de decisão. Prever retenção, exclusão conforme política institucional, minimização de dados e avaliação LGPD. Separar repositório público/site gerado de dados privados, rascunhos e credenciais. GitHub Pages não é backend de autenticação.

## 10. Esquema mínimo de publicação (conceitual)

```json
{
  "id": "pub-exemplo-0001",
  "template_id": "T07",
  "template_version": 1,
  "status": "em_revisao",
  "author_id": "identificador-interno",
  "companion": {"notified": true, "updates_opt_in": false},
  "data": {
    "title": "Qualificação fictícia",
    "date": "2027-03-18",
    "timezone": "America/Sao_Paulo"
  },
  "destinations": {
    "required": ["qualificacao-defesa", "agenda"],
    "optional_requested": ["inicio"]
  },
  "source": {"verified": false},
  "revision": 1
}
```

O e-mail real, conteúdo privado e token de acesso devem ficar em armazenamento protegido; exemplo acima não é API implementada.

## 11. Recorte de implantação

**Fase POC:** três páginas HTML sem backend: [portal](../prototypes/portal/index.html), [simulador de submissão](../prototypes/portal/publicacoes.html) e [apresentação do sistema](../prototypes/portal/sistema-editorial.html). Os exemplos são fictícios, e a prévia não altera o portal público.

**MVP futuro:** T07 qualificação, T08 defesa, T15 evento, T16 oportunidade e T20 notícia; verificar e-mail real, acompanhar protocolo, receber aprovação com MFA, publicar artefato estático. Demais templates após validação de conteúdo, fluxo e responsáveis.

## Consulta de normas por geração (nova proposta)

Para evitar recomendar regras de uma turma a outra, propõe-se cadastro independente de editais/turmas, gerações normativas e atos oficiais, além de guias consolidados versionados por geração. O sistema editorial registraria atos e suas alterações; a geração seria o filtro de aplicabilidade; o guia seria a fonte de consulta unificada, sem substituir atos originais. Essa proposta está detalhada em [gerações e vigência normativa](geracoes-vigencia-normativa.md) e precisa de verificação jurídica/acadêmica do alcance de cada ato antes de uso real.

## 12. Questões para avaliação colegiada — todas pendentes

Domínios que podem submeter e acompanhar; e-mails aprovadores por área; delegação/ausência; se acompanhante é obrigatório em algum modelo; modelo de notificações; provedores de e-mail/MFA; políticas para arquivos; retenção e LGPD; hospedagem definitiva; quem aprova conteúdo normativo versus apenas editorial; integração com sistema acadêmico existente. **Não inventar domínios institucionais permitidos nem listas de aprovadores.**

## 13. Registro da sabatina (a preencher após a reunião)

| Tema em discussão | Hipótese apresentada | Alternativas a considerar | Encaminhamento / responsável / data |
| --- | --- | --- | --- |
| Site estático gerado | Separar editor e portal público | CMS hospedado; atualização dinâmica | Pendente |
| Cobertura por templates | Templates versionados para todo conteúdo | Modelo híbrido; páginas manuais excepcionais | Pendente |
| Identificação do autor | Verificação por e-mail sem senha | SSO institucional; login convencional | Pendente |
| Aprovador | Lista restrita, MFA real, permissão por tipo | Plataforma institucional já existente | Pendente |
| Acompanhante | E-mail para ciência, sem aprovação | Sem notificação; grupos de acompanhamento | Pendente |
| Fluxo e histórico | Ajustar, rejeitar, aprovar, publicar | Revisão por múltiplas instâncias | Pendente |
| Escopo e templates | 25 candidatos; piloto de 5 | Catálogo menor ou priorização distinta | Pendente |
| Hospedagem e operação | Backend editorial separado do site estático | Solução integrada | Pendente |

**Não converter pendências em decisões até registrar manifestação explícita do grupo.** A avaliação dos colegas também não substitui homologação por órgão competente quando necessária.

## 14. Vínculos entre publicações de ingresso e quadro de geração

Proposta de vinculação por chaves estáveis: edital T01 com `edital_id` e `generation_id`; retificações T01-R e resultados T02 com `edital_id`; quadro T26 versionado por `generation_id` com categorias e itens de pré-requisito, prazo, impedimentos, risco e atos oficiais. A sequência resultado final → preparação/conferência do quadro → aprovação de guia é uma **hipótese de portão editorial**, sem impedir automaticamente a divulgação oficial do resultado enquanto o grupo não decidir. Especificação: [template por geração e encadeamento](template-quadro-geracao-vinculos-editais.md); [editor HTML da POC](../prototypes/portal/editor-geracao.html).

## Área reservada de coordenação para processos seletivos (proposta)

Para agrupar publicações com estados de revisão separados e exigir **aprovação por pares (princípio de duas pessoas, sem autoaprovação)**, propõe-se o **processo seletivo como contêiner de publicações relacionadas** (edital, retificação, notícia, resultados e T26). Cada publicação solicita aprovação própria. Um bloqueio de encerramento confere o resultado final e o quadro normativo aprovado para a mesma geração, sem atrasar automaticamente a divulgação oficial dos resultados. [Especificação](coord-processo-seletivo.md). [POC de coordenação (não publicada no Pages)](../prototypes/portal/coord-processo-seletivo.html). Esta solução depende de sabatina e autenticação real para ser implementada.
