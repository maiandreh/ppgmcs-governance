# Decisão de trabalho — sistema editorial e geração estática

**Data:** 13/12/2026. **Status:** PROPOSTA PARA DEBATE — não deliberada nem aprovada pelos colegas, equipe, coordenação ou instâncias institucionais. Este documento registra hipóteses de trabalho a serem submetidas à crítica e validação coletiva.

## Hipóteses de arquitetura e funcionamento submetidas à avaliação

1. Site público será gerado de dados estruturados e publicações aprovadas; GitHub Pages permanece **somente demonstrativo**.
2. Todo conteúdo público possuirá um template, inclusive páginas permanentes, FAQ, normas e contato.
3. Templates versionados definem campos, regras, marcadores de distribuição e aprovadores elegíveis por área.
4. Autores submetem sem conta/senha convencional, com verificação de posse do e-mail e domínios permitidos a definir; desafio por e-mail **não equivale a MFA**.
5. Submissão pode indicar docente/colaborador para ciência, sem concessão de aprovação. Notificações posteriores são opt-in.
6. Revisão, rejeição, devolução, aprovação e publicação dependem de autorização de servidor; aprovadores usam MFA real, auditabilidade e permissão explícita.
7. Autor recupera suas submissões por novo desafio ao e-mail verificado; o fluxo não é um sistema de requerimentos acadêmicos.
8. Revisões e retificações geram histórico. Uma publicação única alimenta múltiplos destinos, sem duplicação.
9. Catálogo proposto T01–T25; seis templates demonstrativos e cinco priorizados para MVP real.
10. POC conta com três páginas: portal, simulador e apresentação do sistema. **Nenhuma** implementa autenticação ou notificações reais.

## Evidências e referências

- [Arquitetura do sistema](../sistema-editorial-publicacoes.md)
- [25 templates propostos](../catalogo-templates-publicacao.md)
- [Apresentação do fluxo](../../prototypes/portal/sistema-editorial.html)
- [Simulador](../../prototypes/portal/publicacoes.html)
- [Portal público demonstrativo](../../prototypes/portal/index.html)

## Questões para a sabatina e deliberação coletiva

Confirmação dos domínios institucionais aceitos; lista e competência de aprovadores; infraestrutura de autenticação e e-mail; hospedagem definitiva; política de dados/arquivos; integração com sistemas existentes; critérios de homologação e publicação de conteúdos normativos. Não divulgar a proposta como sistema operacional.

## Critério para mudança de status

Até a reunião de avaliação, **nenhuma das dez hipóteses acima deve ser apresentada como decisão de grupo**. Ao final, registrar separadamente: pontos aceitos como orientação técnica; pontos que exigem alteração; pontos rejeitados; responsáveis por validação acadêmica e de segurança; data e participantes da deliberação; evidências e próximos passos. Aceite em reunião não equivale à homologação institucional ou autorização de produção.
