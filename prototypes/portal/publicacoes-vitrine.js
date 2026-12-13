/* Vitrine editorial demonstrativa PPGMCS: sem backend nem publicação real. */
(()=>{
'use strict';
const STORE='ppgmcs-editorial-aprovados-v1';
const seeded=[{"id":"exemplo-01","type":"edital","title":"Processo seletivo para ingresso no mestrado — edição demonstrativa","description":"Modelo de publicação de edital, com etapas de inscrição, documentos exigidos, cronograma e vínculo com a geração acadêmica.","date":"2027-02-08","extra":"Ingresso · Edital ilustrativo","image":"edital.svg","example":true},{"id":"exemplo-02","type":"edital","title":"Retificação do cronograma de seleção — exemplo","description":"Exemplo de retificação associada ao edital de ingresso, preservando histórico e acesso à versão anterior.","date":"2027-02-16","extra":"Ingresso · Retificação ilustrativa","image":"edital.svg","example":true},{"id":"exemplo-03","type":"edital","title":"Resultado final do processo seletivo — exemplo","description":"Como um resultado homologado seria apresentado com identificação do edital, data e arquivo de referência.","date":"2027-03-03","extra":"Ingresso · Resultado ilustrativo","image":"edital.svg","example":true},{"id":"exemplo-04","type":"noticia","title":"Laboratório apresenta projeto de modelagem aplicada","description":"Notícia de exemplo sobre uma iniciativa acadêmica de pesquisa interdisciplinar e desenvolvimento de modelos computacionais.","date":"2027-03-16","extra":"Pesquisa · Notícia ilustrativa","image":"noticia.svg","example":true},{"id":"exemplo-05","type":"noticia","title":"Produção científica: publicação de resultados de pesquisa","description":"Modelo de notícia de divulgação científica com resumo, fonte e indicação de equipe responsável.","date":"2027-04-08","extra":"Pesquisa · Notícia ilustrativa","image":"noticia.svg","example":true},{"id":"exemplo-06","type":"noticia","title":"Integração entre pesquisa, ensino e extensão","description":"Exemplo de comunicado sobre atividades abertas à comunidade acadêmica e colaborações do programa.","date":"2027-05-06","extra":"Institucional · Notícia ilustrativa","image":"noticia.svg","example":true},{"id":"exemplo-07","type":"evento","title":"Seminário de Modelagem Computacional e Sistemas","description":"Evento ilustrativo com programação, local de realização, data e orientações de participação.","date":"2027-05-20","extra":"Evento · Programação ilustrativa","image":"evento.svg","example":true},{"id":"exemplo-08","type":"evento","title":"Oficina de visualização de dados científicos","description":"Atividade demonstrativa para pesquisadores e estudantes, com informações sobre público e inscrição.","date":"2027-06-03","extra":"Evento · Programação ilustrativa","image":"evento.svg","example":true},{"id":"exemplo-09","type":"evento","title":"Encontro de grupos de pesquisa","description":"Exemplo de evento para apresentação e discussão de trabalhos em andamento.","date":"2027-07-08","extra":"Evento · Programação ilustrativa","image":"evento.svg","example":true},{"id":"exemplo-10","type":"qualificacao","title":"Banca de qualificação — análise de dados acadêmicos","description":"Exemplo de divulgação de banca com data, horário, participantes e local.","date":"2027-03-18","extra":"Qualificação · Banca ilustrativa","image":"qualificacao.svg","example":true},{"id":"exemplo-11","type":"qualificacao","title":"Banca de qualificação — sistemas inteligentes","description":"Modelo de anúncio público de qualificação com resumo da pesquisa e composição da banca.","date":"2027-05-06","extra":"Qualificação · Banca ilustrativa","image":"qualificacao.svg","example":true},{"id":"exemplo-12","type":"defesa","title":"Defesa de dissertação — técnicas de visualização","description":"Exemplo de página de defesa com data, horário, local e referência ao trabalho acadêmico.","date":"2027-04-06","extra":"Defesa · Banca ilustrativa","image":"qualificacao.svg","example":true},{"id":"exemplo-13","type":"defesa","title":"Defesa de dissertação — modelagem de processos","description":"Modelo de publicação de defesa com resumo e orientações para participação.","date":"2027-06-10","extra":"Defesa · Banca ilustrativa","image":"qualificacao.svg","example":true},{"id":"exemplo-14","type":"documento","title":"Orientações para qualificação e defesa","description":"Exemplo de registro documental com versão, data de referência e link de acesso ao acervo normativo.","date":"2027-02-02","extra":"Documento · Orientação ilustrativa","image":"documento.svg","example":true},{"id":"exemplo-15","type":"documento","title":"Modelo de requerimento acadêmico atualizado","description":"Registro demonstrativo de atualização de documento acadêmico, com vigência e histórico de mudanças.","date":"2027-03-25","extra":"Documento · Modelo ilustrativo","image":"documento.svg","example":true},{"id":"exemplo-16","type":"documento","title":"Guia de obrigações acadêmicas por geração","description":"Exemplo de disponibilização de guia que reúne prazos e obrigações com referência a resoluções específicas.","date":"2027-04-10","extra":"Documento · Guia ilustrativo","image":"documento.svg","example":true},{"id":"exemplo-17","type":"oportunidade","title":"Chamada para participação em projeto de pesquisa","description":"Publicação de oportunidade ilustrativa, com perfil desejado, responsável e prazo de manifestação de interesse.","date":"2027-04-27","extra":"Oportunidade · Chamada ilustrativa","image":"oportunidade.svg","example":true},{"id":"exemplo-18","type":"oportunidade","title":"Vaga de colaboração em análise de dados","description":"Exemplo de divulgação de atividade colaborativa vinculada a projeto de pesquisa do programa.","date":"2027-05-31","extra":"Oportunidade · Chamada ilustrativa","image":"oportunidade.svg","example":true},{"id":"exemplo-19","type":"oportunidade","title":"Convite para grupo de estudos em computação científica","description":"Exemplo de publicação destinada à participação acadêmica em atividades de estudo e pesquisa.","date":"2027-06-22","extra":"Oportunidade · Chamada ilustrativa","image":"oportunidade.svg","example":true}];
const types={edital:'Processo seletivo',noticia:'Notícia',evento:'Evento acadêmico',qualificacao:'Qualificação',defesa:'Defesa',documento:'Documento',oportunidade:'Oportunidade'};
const destinations={edital:['ingresso','inicio'],noticia:['comunicacao','inicio','institucional','pesquisa'],evento:['comunicacao','inicio','pesquisa'],qualificacao:['vida-academica','inicio'],defesa:['vida-academica','inicio','pesquisa'],documento:['documentos','ensino','vida-academica','institucional'],oportunidade:['pesquisa','inicio']};
const asset=t=>'./assets/'+({edital:'edital',noticia:'noticia',evento:'evento',qualificacao:'qualificacao',defesa:'qualificacao',documento:'documento',oportunidade:'oportunidade'}[t]||'noticia')+'.svg';
function sanitize(record){
 if(!record||!Object.hasOwn(types,record.type))return null;
 const clean=(v,max)=>String(v??'').trim().slice(0,max);
 const day=clean(record.date,10);
 return {id:clean(record.id,90),type:record.type,title:clean(record.title,180),description:clean(record.description,1500),date:/^\d{4}-\d{2}-\d{2}$/.test(day)?day:'',extra:clean(record.extra,200),image:asset(record.type),example:true,approvedLocally:true,featured:!!record.featured};
}
function saved(){try{const data=JSON.parse(localStorage.getItem(STORE)||'[]');return Array.isArray(data)?data.map(sanitize).filter(Boolean):[]}catch{return []}}
function all(){return [...saved().reverse(),...seeded]}
function publish(record){
 const next=sanitize({...record,id:'local-'+Date.now()+'-'+Math.random().toString(36).slice(2,7)});
 if(!next||!next.title||!next.description)throw Error('Conteúdo inválido para prévia local');
 const existing=saved().filter(r=>r.id!==next.id);
 localStorage.setItem(STORE,JSON.stringify([...existing,next].slice(-30)));
 return next.id;
}
function dateLabel(d){if(!d||!/^\d{4}-\d{2}-\d{2}$/.test(d))return 'Data não informada';const [y,m,day]=d.split('-');return day+'/'+m+'/'+y}
function node(tag,className,text){const el=document.createElement(tag);if(className)el.className=className;if(text!=null)el.textContent=text;return el}
function card(record){
 const a=node('a','editorial-record');a.href='./publicacao.html?id='+encodeURIComponent(record.id);
 const img=node('img','editorial-record-image');img.src=record.image.startsWith('./')?record.image:'./assets/'+record.image;img.alt='Ilustração editorial';img.loading='lazy';img.width=800;img.height=450;
 const body=node('div','editorial-record-body');
 const meta=node('span','editorial-record-meta',(types[record.type]||record.type)+' · '+dateLabel(record.date));
 const title=node('strong','editorial-record-title',record.title);
 const desc=node('span','editorial-record-description',record.description);
 const label=node('span','editorial-record-label',record.approvedLocally?'Simulação aprovada neste navegador':'Exemplo de publicação');
 body.append(meta,title,desc,label);a.append(img,body);return a
}
const style=`
.editorial-record-intro{font-size:13px;color:#526875;margin:8px 0 17px}
.editorial-record-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin:16px 0 26px}
.editorial-record{display:flex;min-width:0;background:#fff;border:1px solid #dce5e7;border-radius:11px;overflow:hidden;text-decoration:none;color:#173240;box-shadow:0 4px 15px #14334208}
.editorial-record:hover{border-color:#7eb3ad;background:#fafdfc}
.editorial-record-image{width:36%;max-width:170px;aspect-ratio:1;object-fit:cover;flex-shrink:0}
.editorial-record-body{padding:14px;display:flex;flex-direction:column;gap:6px;min-width:0}
.editorial-record-meta{color:#176e67;font-size:11px;font-weight:750}
.editorial-record-title{font-size:14px;line-height:1.32}
.editorial-record-description{font-size:12px;color:#526875;line-height:1.4;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.editorial-record-label{font-size:10px;color:#8a6527;margin-top:auto}
.editorial-record-note{background:#fff7e8;color:#805619;border:1px solid #ecd7b4;border-radius:8px;padding:11px 13px;margin:15px 0;font-size:12px}
.editorial-record-count{font-size:12px;color:#526875}
.editorial-article{background:#fff;border:1px solid #dce5e7;border-radius:12px;overflow:hidden;margin:16px 0 30px}
.editorial-article img{width:100%;max-height:290px;object-fit:cover;display:block}
.editorial-article-main{padding:26px}.editorial-article h1{font-size:clamp(24px,4vw,35px);line-height:1.2;margin:8px 0}
.editorial-article p{color:#526875}.editorial-article-meta{font-size:12px;color:#17706a;font-weight:750}
@media(max-width:840px){.editorial-record-grid{grid-template-columns:1fr}}
@media(max-width:540px){.editorial-record-image{width:32%;max-width:126px}.editorial-record-description{display:none}.editorial-record-body{padding:11px}.editorial-article-main{padding:17px}}
`;
const tag=document.createElement('style');tag.textContent=style;document.head.append(tag);
function render(){
 document.querySelectorAll('[data-publications]').forEach(container=>{
  const scope=container.dataset.publications;
  const count=Math.max(1,Math.min(30,Number(container.dataset.limit)||6));
  let list=all().filter(r=>scope==='inicio'||scope==='todas'||(destinations[r.type]||[]).includes(scope));
  if(scope==='institucional')list=list.filter(r=>r.type==='noticia'||r.type==='documento');
  list=list.slice(0,count);
  const wrap=node('div','editorial-record-grid');list.forEach(r=>wrap.append(card(r)));
  container.replaceChildren();
  if(list.length)container.append(wrap);else container.append(node('p','editorial-record-intro','Nenhuma publicação cadastrada.'));
  const foot=node('p','editorial-record-count',list.length+' publicações de exemplo ou de aprovação simulada nesta página.');container.append(foot);
 });
 const detail=document.querySelector('[data-publication-detail]');
 if(detail){
  const id=new URLSearchParams(location.search).get('id');
  const item=all().find(r=>r.id===id);
  if(!item){detail.append(node('p','','Publicação não encontrada nesta demonstração.'));return}
  document.title=item.title+' · PPGMCS';
  const article=node('article','editorial-article');
  const img=node('img');img.src=item.image.startsWith('./')?item.image:'./assets/'+item.image;img.alt='Ilustração da publicação';
  const main=node('div','editorial-article-main');
  main.append(node('div','editorial-article-meta',(types[item.type]||item.type)+' · '+dateLabel(item.date)),node('h1','',item.title),node('p','',item.description),node('p','',item.extra||''));
  main.append(node('p','editorial-record-note',item.approvedLocally?'Aprovação simulada somente neste navegador. Esta publicação não foi disponibilizada por um servidor e não tem validade oficial.':'Conteúdo ilustrativo de demonstração. Não representa publicação, edital ou evento confirmado pelo PPGMCS.'));
  article.append(img,main);detail.append(article)
 }
}
function calendarEntries(){
 return all().filter(p=>p.approvedLocally&&['evento','qualificacao','defesa'].includes(p.type)&&p.date).map(p=>({day:p.date,kind:types[p.type],title:p.title+' — simulação local',info:'Atividade aprovada na simulação, sem confirmação institucional'}));
}
function count(){return saved().length}
function clear(){localStorage.removeItem(STORE)}
window.PPGMCS_DemoPublicacoes={all,saved,publish,render,calendarEntries,count,clear,types};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',render);else render();
window.addEventListener('storage',e=>{if(e.key===STORE)render()});
})();
