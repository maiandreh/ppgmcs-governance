# Apresentação PPGMCS — execução local (offline)

## Antes da apresentação
1. Com internet, baixe **o repositório inteiro** em GitHub > Code > Download ZIP, ou clone com `git clone https://github.com/maiandreh/ppgmcs-governance.git`.
2. Extraia o ZIP. Não salve apenas o HTML isolado: as páginas compartilham JavaScript, CSS e arquivos relativos.
3. No Ubuntu, abra o terminal na pasta raiz e execute `bash apresentar-local.sh`.
4. Abra **http://127.0.0.1:8765/sistema-editorial.html** no Firefox (ou outro navegador).
5. Abra também **http://127.0.0.1:8765/publicacoes.html** para demonstração e **http://127.0.0.1:8765/index.html** para conferir a publicação.
6. Desative o Wi-Fi para ensaiar o fluxo antes do dia. Acesse as páginas, use o código fictício `123456`, envie e aprove uma publicação, abra o link público e confirme a agenda quando aplicável.

## Observações
- O servidor local usa apenas Python 3 e arquivos do repositório; não precisa de GitHub Pages.
- A publicação é uma **simulação**: os registros aprovados ficam no armazenamento do **mesmo navegador e origem**. Não alterne entre `file://`, `localhost` e `127.0.0.1` durante a demonstração; use sempre `127.0.0.1:8765`.
- Conteúdo de terceiros (ex.: capas remotas, links institucionais, componentes de calendário CDN) pode depender de internet. Para a apresentação offline, priorize **apresentação, editor, aprovação, página pública e navegação interna**; não dependa de imagens externas nem de adicionar a agenda de terceiros.
- A apresentação principal possui **9 slides para o percurso de 15 minutos**. Os slides **10–12 são anexos opcionais** sobre dependências editoriais, Dossiê Normativo da Geração e resultado final; use-os somente se houver perguntas ou tempo.
- O backup anterior, com 15 slides, permanece em `prototypes/portal/sistema-editorial-detalhada.html`.
- Navegação dos slides: setas ← →; tecla **N** para notas; **F** para tela cheia. Reserve 3–4 minutos para discussão.
- Se a porta 8765 já estiver em uso, execute `bash apresentar-local.sh 8766` e altere a porta nas URLs.

## Roteiro de 15 minutos
- 0:00–1:00: propósito e problema.
- 1:00–3:00: template, papéis e processo.
- 3:00–6:00: fluxograma e distribuição.
- 6:00–10:30: demonstração de uma publicação de ponta a ponta.
- 10:30–11:30: requisitos para operação institucional.
- 11:30–15:00: perguntas, críticas e próximos passos.
