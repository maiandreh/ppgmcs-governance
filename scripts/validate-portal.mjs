#!/usr/bin/env node
// Verificação sem dependências externas da POC e do catálogo estruturado.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const html = readFileSync('prototypes/portal/index.html', 'utf8');
const catalog = JSON.parse(readFileSync('data/portal/catalogo.json', 'utf8'));
const match = html.match(/<script type="application\/json" id="seed">([\s\S]*?)<\/script>/);
assert.ok(match, 'O HTML precisa conter script#seed com JSON');
const seed = JSON.parse(match[1]);

for (const key of ['themes', 'items', 'requirements', 'fields']) {
  assert.deepEqual(seed[key], catalog[key], 'Dados divergentes no campo ' + key + ': atualizar HTML e JSON');
}

assert.equal(seed.themes.length, 6, 'O catálogo interno mantém seis grupos acadêmicos');
assert.equal(seed.items.length, 51, 'Revisar a contagem de itens e atualizar a verificação quando o catálogo mudar');
assert.equal(seed.requirements.length, 32, 'Revisar o checklist de requisitos e atualizar a verificação');
const ids = new Set();
const themeMap = new Map(seed.themes.map(t => [t.code, t]));
for (const item of seed.items) {
  assert.ok(item.id && !ids.has(item.id), 'ID ausente ou duplicado: ' + item.id);
  ids.add(item.id);
  const theme = themeMap.get(item.group);
  assert.ok(theme, 'Menu desconhecido: ' + item.id);
  assert.equal(item.groupTitle, theme.title, 'Nome de menu divergente: ' + item.id);
  assert.ok(theme.subs.includes(item.sub), 'Subárea não declarada: ' + item.id + '/' + item.sub);
}
const reqIds = seed.requirements.map(r => r.id);
assert.equal(new Set(reqIds).size, reqIds.length, 'IDs de requisitos duplicados');
assert.ok(!html.includes('docs.google.com/forms/d/e/'), 'Formulário interno não deve integrar a POC');
assert.ok(!html.includes('RASCUNHO EM ELABORA%C3%87%C3%83O'), 'O portal principal não deve conter marca d’água');
assert.ok(!html.includes('id="requisitos"'), 'A seção interna de requisitos não deve aparecer no portal público');
console.log('POC consistente: ' + seed.themes.length + ' menus, ' + seed.items.length + ' itens, ' + seed.requirements.length + ' requisitos.');

const editorial = readFileSync('prototypes/portal/publicacoes.html','utf8');
assert.ok(!html.includes('href="./publicacoes.html"'), 'A ferramenta de autoria deve ficar fora da navegação pública');
assert.ok(editorial.includes('href="./index.html"'), 'A POC editorial deve permitir voltar ao portal');
assert.ok(!editorial.includes('RASCUNHO EM ELABORA%C3%87%C3%83O'), 'A subpágina não deve conter marca d’água');
assert.ok(editorial.includes('const examples='), 'A subpágina deve oferecer exemplos completos para os templates');
assert.ok(editorial.includes('fillExample(t)'), 'O template deve carregar seu exemplo automaticamente');
assert.ok(editorial.includes('Nenhuma mensagem foi enviada.'), 'A verificação deve ser explicitamente fictícia');
assert.ok(editorial.includes('A prévia não publica o conteúdo.') && editorial.includes('PPGMCS_DemoPublicacoes.preview(draft'), 'A prévia deve mostrar como a publicação ficará no portal, sem registrar publicação real');

const releaseNotes = readFileSync('prototypes/portal/notas-versao.html','utf8');
const demoHub = readFileSync('prototypes/portal/atalhos.html','utf8');
assert.ok(demoHub.includes('href="./notas-versao.html"'), 'Central de demonstracoes precisa acessar as notas de versao');
assert.ok(releaseNotes.includes('v0.1.0-demo') && releaseNotes.includes('Enxoval Geracional'), 'Notas de versao precisam identificar a linha de base e funcionalidades');
assert.ok(releaseNotes.includes('não é um lançamento institucional'), 'A versao demonstrativa precisa ser identificada');

const presentation = readFileSync('prototypes/portal/sistema-editorial.html','utf8');
const detailedPresentation = readFileSync('prototypes/portal/sistema-editorial-detalhada.html','utf8');
assert.ok(!html.includes('href="./sistema-editorial.html"'), 'A apresentação técnica fica na central de demonstrações, não no portal acadêmico');
assert.ok(editorial.includes('href="./sistema-editorial.html"'), 'O simulador editorial deve acessar a apresentação');
assert.ok(presentation.includes('href="./publicacoes.html"'), 'A apresentação deve apontar para o simulador');
assert.ok(presentation.includes('href="./index.html"'), 'A apresentação deve retornar ao portal');
assert.ok(presentation.includes('Descentralizar a produção de conteúdo'), 'Abertura deve descrever autoria descentralizada');
assert.ok(presentation.includes('sem editar HTML') && presentation.includes('verificação por e-mail'), 'Abertura deve explicar manutenção simplificada e acesso sem senha convencional');
assert.ok(presentation.includes('class="flow-diagram"'), 'A apresentação deve conter fluxograma editorial');
assert.ok(presentation.includes('Enxoval Geracional') && presentation.includes('Resultado final da seleção') && presentation.includes('edital_id'), 'Anexos devem abordar gestão geracional e dependências editoriais');
assert.ok(presentation.includes('Solicitar ajustes') && presentation.includes('Rejeitar'), 'O fluxo deve mostrar os caminhos de ajuste e rejeição');
assert.equal((presentation.match(/class="slide(?: active)?"/g) || []).length, 10, 'A apresentação deve ter 7 slides principais e 3 complementares');
assert.equal((presentation.match(/class="speaker"/g) || []).length, 10, 'Cada slide deve ter notas de defesa');
for (const id of ['prev','next','notes','full','print']) {
  assert.ok(presentation.includes('id="' + id + '"'), 'Controle ausente na apresentação: ' + id);
}
assert.ok(presentation.includes('requestFullscreen') && presentation.includes("window.print()"), 'A apresentação precisa de tela cheia e impressão');
assert.equal((detailedPresentation.match(/class="slide(?: active)?"/g) || []).length, 15, 'O backup detalhado deve preservar 15 slides');
assert.ok(detailedPresentation.includes('T01–T06') && detailedPresentation.includes('T22–T25'), 'O material detalhado deve preservar o catálogo integral');
assert.ok(!presentation.includes('RASCUNHO EM ELABORA%C3%87%C3%83O'), 'A apresentação não deve ter marca d’água');

const generations = readFileSync('prototypes/portal/geracoes.html','utf8');
assert.ok(html.includes('href="./geracoes.html"'), 'A área de documentos deve abrir a página dedicada de gerações');
assert.ok(generations.includes('href="./index.html#documentos"'), 'A página de gerações deve voltar à área documental');
assert.ok(generations.includes('Protótipo sem valor normativo.'), 'A página deve sinalizar dados ilustrativos sem valor normativo');
assert.ok(generations.includes('https://ppgmcs.com.br/documentos'), 'A página deve referenciar a fonte oficial de normas');
assert.ok(generations.includes('data-topic="qualificacao"') && generations.includes('data-topic="defesa"'), 'O guia deve permitir filtragem por assunto');
assert.ok(['2024_1','2024_2','2025_1','2026_1','2027_1'].every(id=>generations.includes("'"+id+"'")), 'Guia deve conter cinco gerações fictícias completas');
assert.ok(generations.includes('credits:24') && generations.includes('credits:28') && generations.includes('credits:30'), 'Guia precisa mostrar regras distintas de créditos');
assert.ok(generations.includes('SIM-RES-2026-04') && generations.includes('SIM-DEL-2026-07'), 'Guia precisa ilustrar alteração parcial e exceção por geração');
assert.ok(generations.includes('addMonths(') && generations.includes('addDays('), 'Prazos do guia devem ser calculados a partir das datas fictícias');
assert.ok(generations.includes('id="rules-list"') && generations.includes('id="history"'), 'Guia precisa de acervo de atos e histórico por geração');

const generationEditor = readFileSync('prototypes/portal/editor-geracao.html','utf8');
assert.ok(editorial.includes('href="./editor-geracao.html"'), 'Subpágina editorial deve acessar o template T26');
assert.ok(!generations.includes('href="./editor-geracao.html"'), 'Consulta pública por geração não deve expor o editor');
assert.ok(generationEditor.includes('id="categories"') && generationEditor.includes('id="add-category"'), 'Template T26 deve permitir categorias dinâmicas');
assert.ok(generationEditor.includes('data-field="deadline"') && generationEditor.includes('data-field="avoid"'), 'Cada item deve informar prazo e alerta');
assert.ok(generationEditor.includes('edital_id') && generationEditor.includes('generation_id'), 'O modelo deve registrar chaves de edital e geração');
assert.ok(generationEditor.includes('Simular envio para revisão') && generationEditor.includes('Simular aprovação'), 'O template deve demonstrar revisão');
assert.ok(generationEditor.includes('Aprovação apenas ilustrativa.'), 'Nenhuma aprovação real pode ser anunciada');

const selectionAdmin = readFileSync('prototypes/portal/coord-processo-seletivo.html','utf8');
assert.ok(selectionAdmin.includes('name="robots" content="noindex,nofollow,noarchive"'), 'POC de coordenação precisa se identificar como não indexável');
assert.ok(!html.includes('href="./coord-processo-seletivo.html"'), 'A coordenação não deve aparecer na navegação pública');
assert.ok(selectionAdmin.includes('function conditions()') && selectionAdmin.includes("approved('guia')"), 'Encerramento deve requerer quadro T26 aprovado');
assert.ok(selectionAdmin.includes("approved('resultado_final')") && selectionAdmin.includes("approved('edital')"), 'Encerramento deve exigir edital e resultado final');
assert.ok(selectionAdmin.includes("edital_id:code") && selectionAdmin.includes("generation_id:gen"), 'Publicações devem preservar relação com edital e geração');
assert.ok(selectionAdmin.includes("Solicitar publicação") && selectionAdmin.includes("Simular aprovação"), 'A POC deve representar solicitação e decisão separadas');

assert.ok(selectionAdmin.includes('function canDecide(p)') && selectionAdmin.includes('actor()!==p.requested_by'), 'Solicitante não pode aprovar sua própria publicação, mesmo na simulação');
assert.ok(selectionAdmin.includes('requested_by:actor()') && selectionAdmin.includes('approved_by=actor()'), 'Solicitante e aprovador devem ser registrados distintamente');

const institutionalAreas = ['institucional','ensino','pesquisa','ingresso','vida-academica','documentos','comunicacao'];
for (const area of institutionalAreas) {
  const page = readFileSync('prototypes/portal/' + area + '.html', 'utf8');
  assert.ok(html.includes('href="./' + area + '.html"'), 'O portal deve abrir a área: ' + area);
  assert.ok(page.includes('<h1>') && page.includes('href="./index.html"'), 'Página institucional inválida: ' + area);
  assert.ok(!page.includes('href="./publicacoes.html"'), 'Páginas públicas não devem expor a autoria editorial');
}
assert.ok(!html.includes('Sua vida acadêmica, do ingresso à conclusão.'), 'A capa não deve utilizar linguagem de campanha');
assert.ok(!html.includes('id="jornada"'), 'A homepage deve priorizar o acervo institucional');
const shortcuts = readFileSync('prototypes/portal/atalhos.html','utf8');
for (const target of ['index.html', 'sistema-editorial.html', 'publicacoes.html', 'geracoes.html', 'editor-geracao.html', 'coord-processo-seletivo.html']) {
  assert.ok(shortcuts.includes('href="./' + target + '"'), 'A central de navegação deve apontar para ' + target);
}
assert.ok(shortcuts.includes('não dispõe de autenticação, privacidade nem controle de permissões'), 'Central deve alertar sobre acesso público à POC de coordenação');

// Vitrine editorial e prévia dinâmica: componentes locais publicados com o portal.
assert.ok(html.includes('id="destaques"') && html.includes('id="highlights-track"'), 'O portal precisa da vitrine de destaques');
assert.ok(!html.includes('Portal acadêmico · Prova de conceito'), 'A capa não deve se apresentar como prova de conceito');
for (const type of ['edital','noticia','evento']) {
  assert.ok(html.includes('src="./assets/' + type + '.svg"'), 'Destaque sem imagem: ' + type);
}
for (const type of ['edital','qualificacao','noticia','evento','oportunidade','documento']) {
  const asset=readFileSync('prototypes/portal/assets/' + type + '.svg', 'utf8');
  assert.ok(asset.includes('<svg') && asset.includes('viewBox='), 'Arte ilustrativa inválida: ' + type);
}
assert.ok(editorial.includes('id="pub-image"') && editorial.includes('id="live-cover"'), 'O editor precisa de entrada de imagem e prévia');
assert.ok(editorial.includes('function renderLivePreview()') && editorial.includes("addEventListener('input',renderLivePreview)"), 'Prévia deve atualizar durante edição');
assert.ok(editorial.includes("id:'edital'") && editorial.includes("image:'./assets/edital.svg'"), 'Edital precisa de template ilustrado');

const contactPage=readFileSync('prototypes/portal/fale-conosco.html','utf8');
assert.ok(html.includes('href="./fale-conosco.html"'),'Portal precisa acessar Fale Conosco');
assert.ok(contactPage.includes('id="contact-form"') && contactPage.includes('id="lookup-form"'),'Contato precisa de envio e consulta');
assert.ok(contactPage.includes("localRecords.set(code") && contactPage.includes("localRecords.get(code"),'Protocolo de demonstração precisa ser consultável');
assert.ok(contactPage.includes('não envia mensagens à secretaria') && contactPage.includes('https://ppgmcs.com.br/contato'),'Contato não pode simular envio real');

const slides = (html.match(/class="highlight-item"/g)||[]).length;
assert.ok(slides >= 8, 'Portal deve exibir ao menos 8 publicações no carrossel');
assert.ok(html.includes('id="highlight-toggle"') && html.includes('window.setInterval'), 'Carrossel deve rotacionar automaticamente, com opção de pausa');
assert.ok(html.includes('prefers-reduced-motion') && html.includes('visibilitychange'), 'Rotação deve respeitar preferências de movimento e visibilidade');
const academicEvents = html.match(/"day":"2027-[0-9]{2}-[0-9]{2}"/g)||[];
assert.ok(academicEvents.length >= 20, 'Calendário precisa de variedade de atividades ao longo de 2027');
assert.ok(html.includes('Ambiente de visualização. Conteúdos e datas ilustrativos, sem validade oficial.'), 'O portal deve identificar discretamente o ambiente de visualização');
assert.ok(contactPage.includes('id="faq-search"') && (contactPage.match(/class="faq-item"/g)||[]).length >= 8, 'Fale Conosco precisa de pelo menos oito perguntas frequentes pesquisáveis');

const publicRecordPage=readFileSync('prototypes/portal/publicacao.html','utf8');
const publicationEngine=readFileSync('prototypes/portal/publicacoes-vitrine.js','utf8');
assert.ok(publicRecordPage.includes('data-publication-detail') && publicRecordPage.includes('publicacoes-vitrine.js'), 'Página detalhada deve usar motor de publicações');
assert.ok(html.includes('data-publications="inicio"') && html.includes('publicacoes-vitrine.js'), 'Home deve apresentar publicações e conteúdos aprovados em simulação');
assert.ok(editorial.includes('PPGMCS_DemoPublicacoes.publish(record)'), 'A aprovação de template deve projetar a publicação no portal');
assert.ok(editorial.includes('approved-page-link') && editorial.includes('Simulação'), 'Após aprovação deve existir link de consulta simulada');
assert.ok(publicationEngine.includes("const STORE='ppgmcs-editorial-aprovados-v1'") && publicationEngine.includes('localStorage.setItem(STORE'), 'A projeção demonstrativa deve persistir apenas neste navegador');
assert.ok(publicationEngine.includes('data-publication-detail') && publicationEngine.includes('calendarEntries'), 'Publicações devem abrir detalhes e alimentar agenda');
for (const area of ['institucional','ensino','pesquisa','ingresso','vida-academica','documentos','comunicacao']) {
 const page=readFileSync('prototypes/portal/'+area+'.html','utf8');
 assert.ok(page.includes('data-publications="'+area+'"'), 'Área sem listagem de publicações: '+area);
 assert.ok(page.includes('id="consultas"') && page.includes('class="academic-table"'), 'Área sem conteúdo acadêmico de consulta: '+area);
 assert.ok(page.includes('publicacoes-vitrine.js'), 'Área sem motor de projeção editorial: '+area);
}
assert.ok((publicationEngine.match(/"id":"exemplo-/g)||[]).length >= 19, 'A vitrine deve conter no mínimo 19 exemplos de publicação');

// A interface pública não deve exibir métricas de desenvolvimento em cartões ou textos editoriais.
assert.ok(!publicationEngine.includes('publicações de exemplo ou de aprovação simulada nesta página'), 'Remover contador explicativo da vitrine');
assert.ok(!html.includes('Conteúdo ilustrativo</span>') && !html.includes('Exemplos de como editais'), 'Remover linguagem de desenvolvimento dos destaques');
for (const area of ['institucional','ensino','pesquisa','ingresso','vida-academica','documentos','comunicacao']) {
 const page=readFileSync('prototypes/portal/'+area+'.html','utf8');
 assert.ok(!page.includes('Ambiente demonstrativo: nomes') && !page.includes('Os registros abaixo são exemplos'), 'Área institucional ainda mostra linguagem de protótipo: '+area);
}

assert.ok(publicationEngine.includes('grid-auto-rows:max-content') && publicationEngine.includes('height:158px'), 'Os cartões do acervo devem ter dimensões compactas e altura controlada');
assert.ok(editorial.includes('id="open-public-preview"') && editorial.includes('calendar-preview-link'), 'Editor deve mostrar a prévia do portal e oferecer acesso à agenda');
assert.ok(html.includes('buildCalendarEvents') && html.includes('refreshCalendarData') && html.includes('initialCalendarMonth'), 'Agenda deve carregar eventos locais e abrir no mês relevante');
assert.ok(publicationEngine.includes("ppgmcs:publications-changed") && publicationEngine.includes('function preview(record,target)'), 'Acervo deve disponibilizar prévia do portal e notificar atualizações');

assert.ok(html.includes('data-agenda-action="share"') && html.includes('data-agenda-action="calendar"'), 'Agenda precisa de ações laterais para compartilhar e adicionar');
assert.ok(html.includes('navigator.share') && html.includes('navigator.clipboard'), 'Compartilhamento deve oferecer compartilhamento nativo ou cópia do link');
assert.ok(html.includes('cdn.jsdelivr.net/npm/add-to-calendar-button@3') && html.includes('window.atcb_action(config,button)'), 'Adicionar à agenda deve usar o seletor multicalendário');
assert.ok(html.includes("if(appleDevice)return ['apple','google'") && html.includes("if(android)return ['google','ical'"), 'O seletor deve ordenar os serviços conforme o dispositivo');
assert.ok(html.includes("listStyle:'modal'") && html.includes("language:'pt_BR'"), 'O seletor deve ter escolha acessível de calendário em português');
assert.ok(html.includes('googleCalendarUrl(event)'), 'Deve existir fallback para Google Agenda quando o componente externo estiver indisponível');
assert.ok(!html.includes('BEGIN:VCALENDAR') && !html.includes("a.download='ppgmcs-agenda-"), 'A agenda não deve baixar arquivos ICS');
assert.ok(html.includes("url.searchParams.set('evento'") && html.includes("url.searchParams.set('titulo'"), 'Eventos oficiais de vitrine e registros locais devem oferecer links compartilháveis');
assert.ok(html.includes('data-agenda-index') && html.includes('event-action-status'), 'Cada evento deve associar ações e feedback acessível');

const themeJS=readFileSync('prototypes/portal/tema.js','utf8');
const themeCSS=readFileSync('prototypes/portal/tema.css','utf8');
assert.ok(themeJS.includes("prefers-color-scheme: dark") && themeJS.includes("localStorage.setItem(KEY,value)") && themeJS.includes("window.addEventListener('storage'"), 'Tema deve seguir o dispositivo, salvar a escolha e sincronizar paginas');
assert.ok(themeJS.includes("aria-pressed") && themeJS.includes("ppgmcs-theme-toggle"), 'Controle de tema deve ser acessivel');
assert.ok(themeCSS.includes('html[data-theme="dark"]') && themeCSS.includes('data-tema-pagina="apresentacao"][data-theme="light"]'), 'Modo noturno deve cobrir o portal e o modo claro deve cobrir os slides');
for(const page of ['index','atalhos','notas-versao','institucional','ensino','pesquisa','ingresso','vida-academica','documentos','comunicacao','fale-conosco','geracoes','publicacao','publicacoes','sistema-editorial','coord-processo-seletivo','editor-geracao']){
  const file=readFileSync('prototypes/portal/'+page+'.html','utf8');
  const cssRef=file.match(/<link\b[^>]*\bhref=["']\.\/tema\.css(?:\?[^"']*)?["'][^>]*>/i);
  const jsRef=file.match(/<script\b[^>]*\bsrc=["']\.\/tema\.js(?:\?[^"']*)?["'][^>]*>/i);
  assert.ok(cssRef && jsRef, 'Tema compartilhado ausente em '+page);
  const headEnd=file.indexOf('</head>');
  assert.ok(headEnd>=0 && cssRef.index<headEnd && jsRef.index<headEnd, 'Tema deve carregar antes da renderizacao em '+page);
}

const themeRefinements=readFileSync('prototypes/portal/tema.css','utf8');
assert.ok(themeRefinements.includes('body .highlights .heading{') && themeRefinements.includes('background:transparent!important'), 'Carrossel nao deve ter cabecalho escuro isolado');
assert.ok(themeRefinements.includes('.highlights .highlight-content h3') && themeRefinements.includes('.highlights .highlight-content p'), 'Titulo e descricao dos destaques precisam de contraste no tema noturno');
assert.ok(themeRefinements.includes('.highlights .highlights-controls button') && themeRefinements.includes('.highlights .highlights-dots button'), 'Controles de destaque devem ser legiveis no tema noturno');
assert.ok(themeRefinements.includes('#publicacoes.page-section') && themeRefinements.includes('#servicos.page-section'), 'Seções adjacentes precisam de fundos coerentes');

const correctedTheme=readFileSync('prototypes/portal/tema.css','utf8');
assert.ok(!correctedTheme.includes('body :is(.heading,.hero:not(.intro),.pale'), 'Cabeçalhos nao podem receber fundo retangular por seletor global');
assert.ok(correctedTheme.includes('body #chips .chip') && correctedTheme.includes('body #subchips .chip'), 'Filtros precisam de estilos escuros especificos');
assert.ok(correctedTheme.includes('body #chips .chip[aria-pressed="true"]') && correctedTheme.includes('color:#fff!important'), 'Filtro selecionado deve manter contraste forte');
assert.ok(correctedTheme.includes('body :is(.catalog-arrow,.highlights-controls button)') && correctedTheme.includes('color:#f3fbfa!important'), 'Setas e controles precisam de contraste no modo noturno');
assert.ok(correctedTheme.includes('body #documentos .heading') && correctedTheme.includes('background:transparent!important'), 'Faixa de regulamentos deve usar cabecalho transparente');

assert.ok(html.includes('html[data-theme="dark"] #chips .chip') && html.includes('html[data-theme="dark"] .page-section .heading'), 'A home deve possuir um fallback CSS local para controles e titulos');
