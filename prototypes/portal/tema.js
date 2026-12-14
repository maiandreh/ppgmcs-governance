/* Tema compartilhado do portal PPGMCS. Preferência local, sem servidor. */
(()=>{
'use strict';
const KEY='ppgmcs-tema-v1';
const root=document.documentElement;
const query=window.matchMedia?window.matchMedia('(prefers-color-scheme: dark)'):null;
const pathname=window.location.pathname;
if(/sistema-editorial\.html$/.test(pathname))root.dataset.temaPagina='apresentacao';
function preference(){try{const value=localStorage.getItem(KEY);return value==='dark'||value==='light'?value:null}catch(_){return null}}
function current(){return preference()||(query?.matches?'dark':'light')}
function paint(value){root.dataset.theme=value;root.style.colorScheme=value;const b=document.getElementById('ppgmcs-theme-toggle');if(b){const isDark=value==='dark';b.setAttribute('aria-label',isDark?'Ativar modo claro':'Ativar modo noturno');b.setAttribute('title',isDark?'Ativar modo claro':'Ativar modo noturno');b.setAttribute('aria-pressed',String(isDark));const icon=b.querySelector('.ppgmcs-theme-symbol');if(icon)icon.textContent=isDark?'☀':'☾';const label=b.querySelector('.ppgmcs-theme-label');if(label)label.textContent=isDark?'Modo claro':'Modo noturno';}}
function set(value){try{localStorage.setItem(KEY,value)}catch(_){}paint(value)}
paint(current());
function mount(){
 if(document.getElementById('ppgmcs-theme-toggle'))return;
 const b=document.createElement('button');
 b.type='button';b.id='ppgmcs-theme-toggle';b.className='ppgmcs-theme-toggle';
 b.innerHTML='<span class="ppgmcs-theme-symbol" aria-hidden="true"></span><span class="ppgmcs-theme-label"></span>';
 b.addEventListener('click',()=>set(root.dataset.theme==='dark'?'light':'dark'));
 document.body.appendChild(b);paint(root.dataset.theme);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
if(query){const onchange=()=>{if(!preference())paint(current())};if(query.addEventListener)query.addEventListener('change',onchange);else query.addListener?.(onchange)}
window.addEventListener('storage',e=>{if(e.key===KEY)paint(current())});
window.PPGMCS_Tema={current:()=>root.dataset.theme,set};
})();
