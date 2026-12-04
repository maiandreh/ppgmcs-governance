# Como contribuir com a reestruturação do PPGMCS

> **Canal padrão para novas demandas:** [Formulário PPGMCS](https://docs.google.com/forms/d/e/1FAIpQLScMfcz1FtOyBGHIW5whgcdp14P3vui7PoHPUHSfkJieHMIk-g/viewform). Este procedimento substitui a orientação anterior de abrir uma Issue diretamente no GitHub.

## Para quem deseja registrar um problema ou sugestão

1. Preencha o [formulário de demandas](https://docs.google.com/forms/d/e/1FAIpQLScMfcz1FtOyBGHIW5whgcdp14P3vui7PoHPUHSfkJieHMIk-g/viewform) explicando o problema, quem é afetado e, se possível, a melhoria esperada.
2. **Não insira dados pessoais ou sigilosos nos campos descritivos.** O repositório e suas Issues são públicos.
3. Uma resposta válida é registrada na planilha de controle e processada pela integração Google Sheets / Apps Script.
4. O GitHub recebe uma Issue para triagem. O registro **não implica aprovação, priorização ou compromisso de implementação**.
5. A equipe responsável avalia duplicidade temática, classifica, esclarece requisitos e encaminha para validação institucional quando pertinente.

## Para estudantes e colaboradores que executam as demandas

1. Trabalhem a partir da Issue criada pela integração, usando comentários, tarefas vinculadas ou Pull Requests.
2. Registrem fontes, regras institucionais, dependências, critérios de aceite e quem aprovará cada decisão.
3. Para mudanças institucionais, validem o escopo antes de implementar; revisão técnica e homologação são etapas diferentes.
4. Criem uma branch e um Pull Request associado à Issue; solicitem revisão por pares.
5. Registrem a aprovação ou recusa com justificativa; encerrem a Issue após a conclusão documentada.

## Exceções de criação manual

Integrantes com acesso ao GitHub podem criar Issues diretamente para tarefas **internas de manutenção**, problemas técnicos no próprio repositório, subtarefas de demandas existentes ou contingência quando o formulário estiver indisponível. Isso não substitui o canal público de recebimento.

## Identificação e contato do solicitante

A proposta é coletar nome, e-mail e vínculo institucional **somente no ambiente Google com acesso restrito**. A configuração atual desses campos deve ser verificada pelos administradores antes de divulgar essa funcionalidade como implantada. Mesmo quando coletados, nome e e-mail **não devem ser copiados para a Issue pública**.

Consulte [fluxo de entrada, publicação e privacidade](docs/fluxos/entrada-formulario.md) e [guia técnico da integração](integrations/google-forms/README.md).

## Alterações na arquitetura, catálogo e POC

Antes de editar o front, consulte [Arquitetura do portal](docs/arquitetura-portal.md), [Catálogo](docs/catalogo-processos.md) e [Requisitos do MVP](docs/requisitos-portal-mvp.md). Para incluir, fundir ou retirar um item:

1. Preserve IDs já usados; registre o motivo da mudança, a fonte e a classificação (processo, subprocesso, conteúdo ou contato).
2. Identifique o menu/subárea de destino dentre os seis temas definidos para a POC.
3. Atualize **`data/portal/catalogo.json` e `script#seed` de `prototypes/portal/index.html`**; por enquanto não há geração automática entre os dois.
4. Rode `node scripts/validate-portal.mjs` na raiz do repositório e confira títulos, filtros, FAQ, links e comportamento em dispositivos móveis e por teclado.
5. Não invente norma, prazo, elegibilidade ou canal de atendimento. Considere tudo pendente até validação documental e da unidade competente.
6. Faça a mudança em branch/PR vinculada à demanda; registre revisão técnica e validação institucional, quando aplicáveis, antes de divulgar como oficial.

A POC não contém formulário de governança. O canal "Fale conosco" não substitui o fluxo Google Forms → GitHub Issues.
