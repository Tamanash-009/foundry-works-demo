import {projects,matchingProjects,validateBrief,briefMarkdown} from './model.js';
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
let filter='all',currentBrief=null,lastFocus=null,toastTimer;
function renderProjects(){
 const visible=matchingProjects(filter);
 $('project-count').textContent=visible.length+' '+(visible.length===1?'concept':'concepts');
 $('project-grid').innerHTML=visible.map(p=>`<article class="project-card"><button class="project-photo" data-project="${p.id}" aria-label="Open ${esc(p.name)} concept detail"><img src="${p.image}" alt="${esc(p.alt)}" width="1000" height="650" loading="lazy"><span class="project-no">${p.number} / CONCEPT</span><span class="open-arrow" aria-hidden="true">↗</span></button><div class="project-info"><div class="project-meta"><span>${esc(p.label)}</span><span>Fictional study</span></div><h3>${esc(p.name)}.</h3><p>${esc(p.summary)}</p><button class="project-link" data-project="${p.id}">Read the concept brief <span aria-hidden="true">→</span></button></div></article>`).join('');
}
function openDialog(dialog){
 lastFocus=document.activeElement;dialog.showModal();document.body.classList.add('modal-open');
}
function closeDialog(dialog){dialog.close();}
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('close',()=>{document.body.classList.remove('modal-open');if(lastFocus instanceof HTMLElement)lastFocus.focus();}));
function projectDetail(id){
 const p=projects.find(x=>x.id===id);if(!p)return;
 $('project-dialog-content').innerHTML=`<div class="dialog-image"><img src="${p.image}" alt="${esc(p.alt)}"></div><div class="dialog-body"><p class="eyebrow">PROJECT CONCEPT / ${p.number} · ${esc(p.label)}</p><h2 id="project-dialog-title">${esc(p.name)}.</h2><span class="note-label"><span class="demo-dot"></span>Fictional concept; illustration only.</span><h3>Intended brief</h3><p>${esc(p.brief)}</p><h3>Illustrative scope</h3><ul>${p.scope.map(x=>'<li>'+esc(x)+'</li>').join('')}</ul><h3>Questions for a real project</h3><ul>${p.considerations.map(x=>'<li>'+esc(x)+'</li>').join('')}</ul><button class="button outline" data-close="project-dialog">Back to concepts</button></div>`;
 openDialog($('project-dialog'));
}
function menu(close=false){
 const button=$('menu-toggle'),nav=$('site-nav'),next=close?false:button.getAttribute('aria-expanded')!=='true';
 button.setAttribute('aria-expanded',String(next));nav.classList.toggle('open',next);
}
$('menu-toggle').addEventListener('click',()=>menu());
$('site-nav').addEventListener('click',e=>{if(e.target.closest('a'))menu(true);});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('menu-toggle').getAttribute('aria-expanded')==='true'){menu(true);$('menu-toggle').focus();}});
$('filters').addEventListener('click',e=>{const btn=e.target.closest('[data-filter]');if(!btn)return;filter=btn.dataset.filter;document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));renderProjects();});
document.addEventListener('click',e=>{const p=e.target.closest('[data-project]');if(p)projectDetail(p.dataset.project);const c=e.target.closest('[data-close]');if(c)closeDialog($(c.dataset.close));});
$('brief-form').addEventListener('submit',e=>{
 e.preventDefault();const raw=Object.fromEntries(new FormData(e.currentTarget));const {brief,errors}=validateBrief(raw);
 if(errors.length){$('form-error').hidden=false;$('form-error').textContent=errors.join(' ');return;}
 $('form-error').hidden=true;currentBrief=brief;$('brief-preview').textContent=briefMarkdown(brief);openDialog($('brief-dialog'));
});
$('brief-form').addEventListener('input',()=>{$('form-error').hidden=true;});
function toast(s){clearTimeout(toastTimer);$('toast').hidden=false;$('toast').textContent=s;toastTimer=setTimeout(()=>$('toast').hidden=true,3000);}
$('download-brief').addEventListener('click',()=>{
 if(!currentBrief)return;
 const blob=new Blob([briefMarkdown(currentBrief)],{type:'text/markdown;charset=utf-8'}),url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='foundry-works-local-inquiry-draft.md';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(url);a.remove();},1000);toast('Local draft downloaded. Nothing was sent.');
});
if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>{});
renderProjects();
