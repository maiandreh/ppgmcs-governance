/* Vitrine editorial demonstrativa PPGMCS: sem backend nem publicação real. */
(()=>{
'use strict';
const STORE='ppgmcs-editorial-aprovados-v1';
const seeded=[{"id":"exemplo-01","type":"edital","title":"Processo seletivo para ingresso no mestrado — 2027/1","description":"Consulte as condições de ingresso, a documentação exigida, as etapas da seleção e as orientações para candidatos.","date":"2027-02-08","extra":"Seleção e ingresso","image":"edital.svg"},{"id":"exemplo-02","type":"edital","title":"Retificação do cronograma do processo seletivo","description":"Atualização do cronograma de seleção, com acesso ao edital de origem e às etapas relacionadas.","date":"2027-02-16","extra":"Seleção e ingresso","image":"edital.svg"},{"id":"exemplo-03","type":"edital","title":"Resultado final do processo seletivo 2027/1","description":"Informações sobre a etapa final de seleção e os documentos vinculados ao respectivo edital.","date":"2027-03-03","extra":"Seleção e ingresso","image":"edital.svg"},{"id":"exemplo-04","type":"noticia","title":"Pesquisa em modelagem computacional aplicada","description":"Atividades de investigação envolvendo modelos computacionais e aplicações interdisciplinares.","date":"2027-03-16","extra":"Comunicação científica","image":"noticia.svg"},{"id":"exemplo-05","type":"noticia","title":"Produção científica e resultados de pesquisa","description":"Publicações de pesquisas, divulgação de resultados e colaboração entre grupos acadêmicos.","date":"2027-04-08","extra":"Comunicação científica","image":"noticia.svg"},{"id":"exemplo-06","type":"noticia","title":"Integração entre pesquisa, ensino e extensão","description":"Atividades que conectam formação, produção científica e iniciativas da comunidade universitária.","date":"2027-05-06","extra":"Comunicação científica","image":"noticia.svg"},{"id":"exemplo-07","type":"evento","title":"Seminário de Modelagem Computacional e Sistemas","description":"Programação de apresentações, mesas de discussão e atividades voltadas à modelagem computacional.","date":"2027-05-20","extra":"Agenda acadêmica","image":"evento.svg"},{"id":"exemplo-08","type":"evento","title":"Oficina de Visualização de Dados Científicos","description":"Encontro sobre técnicas de representação, análise e comunicação visual de dados científicos.","date":"2027-06-03","extra":"Agenda acadêmica","image":"evento.svg"},{"id":"exemplo-09","type":"evento","title":"Encontro de Grupos de Pesquisa","description":"Apresentações de projetos em andamento e discussão de oportunidades de colaboração científica.","date":"2027-07-08","extra":"Agenda acadêmica","image":"evento.svg"},{"id":"exemplo-10","type":"qualificacao","title":"Banca de qualificação: análise de dados acadêmicos","description":"Apresentação acadêmica de pesquisa em análise de dados, com informações sobre a banca.","date":"2027-03-18","extra":"Bancas acadêmicas","image":"qualificacao.svg"},{"id":"exemplo-11","type":"qualificacao","title":"Banca de qualificação: sistemas inteligentes","description":"Sessão de qualificação na área de sistemas inteligentes, com resumo e informações acadêmicas.","date":"2027-05-06","extra":"Bancas acadêmicas","image":"qualificacao.svg"},{"id":"exemplo-12","type":"defesa","title":"Defesa de dissertação: técnicas de visualização","description":"Sessão de defesa de dissertação com informações sobre o trabalho e a composição da banca.","date":"2027-04-06","extra":"Bancas acadêmicas","image":"qualificacao.svg"},{"id":"exemplo-13","type":"defesa","title":"Defesa de dissertação: modelagem de processos","description":"Apresentação de trabalho acadêmico sobre modelagem e processos computacionais.","date":"2027-06-10","extra":"Bancas acadêmicas","image":"qualificacao.svg"},{"id":"exemplo-14","type":"documento","title":"Orientações para qualificação e defesa","description":"Consulte os requisitos, a documentação e as orientações acadêmicas para as etapas de banca.","date":"2027-02-02","extra":"Acervo documental","image":"documento.svg"},{"id":"exemplo-15","type":"documento","title":"Requerimentos acadêmicos e modelos de documentos","description":"Formulários e documentos de apoio a solicitações e procedimentos da vida acadêmica.","date":"2027-03-25","extra":"Acervo documental","image":"documento.svg"},{"id":"exemplo-16","type":"documento","title":"Guia de obrigações acadêmicas por geração","description":"Consulte as orientações organizadas por ingresso e suas referências normativas.","date":"2027-04-10","extra":"Acervo documental","image":"documento.svg"},{"id":"exemplo-17","type":"oportunidade","title":"Chamada para participação em projeto de pesquisa","description":"Informações sobre atividades de pesquisa, perfil de participação e contatos responsáveis.","date":"2027-04-27","extra":"Pesquisa e oportunidades","image":"oportunidade.svg"},{"id":"exemplo-18","type":"oportunidade","title":"Colaboração em projeto de análise de dados","description":"Participação em atividades colaborativas de análise e tratamento de dados.","date":"2027-05-31","extra":"Pesquisa e oportunidades","image":"oportunidade.svg"},{"id":"exemplo-19","type":"oportunidade","title":"Grupo de estudos em computação científica","description":"Atividades de estudo, discussão científica e desenvolvimento de conhecimentos em computação.","date":"2027-06-22","extra":"Pesquisa e oportunidades","image":"oportunidade.svg"}];
const types={edital:'Processo seletivo',noticia:'Notícia',evento:'Evento acadêmico',qualificacao:'Qualificação',defesa:'Defesa',documento:'Documento',oportunidade:'Oportunidade'};
const destinations={edital:['ingresso','inicio'],noticia:['comunicacao','inicio','institucional','pesquisa'],evento:['comunicacao','inicio','pesquisa'],qualificacao:['vida-academica','inicio'],defesa:['vida-academica','inicio','pesquisa'],documento:['documentos','ensino','vida-academica','institucional'],oportunidade:['pesquisa','inicio']};
const asset=t=>'./assets/'+({edital:'edital',noticia:'noticia',evento:'evento',qualificacao:'qualificacao',defesa:'qualificacao',documento:'documento',oportunidade:'oportunidade'}[t]||'noticia')+'.svg';
function sanitize(record){
 if(!record||!Object.hasOwn(types,record.type))return null;
 const clean=(v,max)=>String(v??'').trim().slice(0,max);
 const day=clean(record.date,10);
 return {id:clean(record.id,90),type:record.type,title:clean(record.title,180),description:clean(record.description,1500),date:/^\d{4}-\d{2}-\d{2}$/.test(day)?day:'',extra:clean(record.extra,200),image:asset(record.type),approvedLocally:true,featured:!!record.featured};
}
function saved(){try{const data=JSON.parse(localStorage.getItem(STORE)||'[]');return Array.isArray(data)?data.map(sanitize).filter(Boolean):[]}catch{return []}}
function all(){return [...saved().reverse(),...seeded]}
function publish(record){
 const next=sanitize({...record,id:'local-'+Date.now()+'-'+Math.random().toString(36).slice(2,7)});
 if(!next||!next.title||!next.description)throw Error('Conteúdo inválido para prévia local');
 const existing=saved().filter(r=>r.id!==next.id);
 localStorage.setItem(STORE,JSON.stringify([...existing,next].slice(-30)));
 window.dispatchEvent(new CustomEvent('ppgmcs:publications-changed',{detail:{id:next.id,type:next.type,date:next.date}}));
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
 const label=node('span','editorial-record-label',record.extra||'PPGMCS');
 body.append(meta,title,desc,label);a.append(img,body);return a
}
const style=`
.editorial-record-intro{font-size:13px;color:#526875;margin:8px 0 17px}
.editorial-record-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin:16px 0 26px;align-items:start;grid-auto-rows:max-content}
.editorial-record{display:grid;grid-template-columns:158px minmax(0,1fr);align-self:start;align-items:start;height:auto;min-height:158px;min-width:0;background:#fff;border:1px solid #dce5e7;border-radius:11px;overflow:hidden;text-decoration:none;color:#173240;box-shadow:0 4px 15px #14334208}
.editorial-record:hover{border-color:#7eb3ad;background:#fafdfc}
.editorial-record-image{display:block;width:158px;height:158px;object-fit:cover;align-self:start;min-width:0}
.editorial-record-body{padding:14px;display:flex;flex-direction:column;gap:6px;min-width:0;height:auto}
.editorial-record-meta{color:#176e67;font-size:11px;font-weight:750}
.editorial-record-title{font-size:15px;line-height:1.32}
.editorial-record-description{font-size:12px;color:#526875;line-height:1.4;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.editorial-record-label{font-size:11px;color:#61747a;margin-top:auto}
.editorial-record-note{background:#fff7e8;color:#805619;border:1px solid #ecd7b4;border-radius:8px;padding:11px 13px;margin:15px 0;font-size:12px}
.editorial-record-count{font-size:12px;color:#526875}
.editorial-article{background:#fff;border:1px solid #dce5e7;border-radius:12px;overflow:hidden;margin:16px 0 30px}
.editorial-article img{width:100%;max-height:290px;object-fit:cover;display:block}.portal-preview-section{margin-bottom:22px}.portal-preview-section>h3{font-size:16px;margin-bottom:9px}.portal-preview-section>.editorial-record-grid{grid-template-columns:1fr;max-width:710px}.portal-preview-section .editorial-article{max-width:710px}
.editorial-article-main{padding:26px}.editorial-article h1{font-size:clamp(24px,4vw,35px);line-height:1.2;margin:8px 0}
.editorial-article p{color:#526875}.editorial-article-meta{font-size:12px;color:#17706a;font-weight:750}
@media(max-width:840px){.editorial-record-grid{grid-template-columns:1fr}}
@media(max-width:540px){.editorial-record{grid-template-columns:104px minmax(0,1fr);min-height:112px}.editorial-record-image{width:104px;height:112px}.editorial-record-description{display:-webkit-box;-webkit-line-clamp:2}.editorial-record-body{padding:11px}.editorial-record-title{font-size:13px}.editorial-article-main{padding:17px}}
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
  if(item.approvedLocally)main.append(node('p','editorial-record-note','Conteúdo disponível somente neste navegador; não integra o acervo institucional.'));
  article.append(img,main);detail.append(article)
 }
}
function preview(record,target){
 const item={...record,id:record.id||'previsualizacao',title:record.title||'Título da publicação',description:record.description||'Descrição da publicação',image:record.image||asset(record.type)};
 const listing=node('section','portal-preview-section');
 listing.append(node('h3','','Nas listagens do portal'));
 const grid=node('div','editorial-record-grid');
 grid.append(card(item));listing.append(grid);
 const detail=node('section','portal-preview-section');
 detail.append(node('h3','','Página individual da publicação'));
 const article=node('article','editorial-article');
 const cover=node('img');cover.src=item.image;cover.alt='Capa da publicação';cover.loading='lazy';
 const inner=node('div','editorial-article-main');
 inner.append(node('div','editorial-article-meta',(types[item.type]||item.type||'Publicação')+' · '+dateLabel(item.date)),
 node('h1','',item.title),node('p','',item.description),node('p','',item.extra||''));
 article.append(cover,inner);detail.append(article);
 target.replaceChildren(listing,detail);
}
function calendarEntries(){
 return saved().filter(p=>['evento','qualificacao','defesa'].includes(p.type)&&p.date).map(p=>({day:p.date,kind:types[p.type],title:p.title,info:p.extra||'Atividade acadêmica',publicationId:p.id}));
}
function count(){return saved().length}
function clear(){localStorage.removeItem(STORE)}
window.PPGMCS_DemoPublicacoes={all,saved,publish,render,preview,calendarEntries,count,clear,types};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',render);else render();
window.addEventListener('storage',e=>{if(e.key===STORE)render()});
window.addEventListener('ppgmcs:publications-changed',render);
})();
