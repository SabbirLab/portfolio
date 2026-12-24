'use strict';
const $ = selector => document.querySelector(selector);
const fields = $('#fields'), statusLine = $('#status'), error = $('#error');
const clean = node => node.textContent.replace(/\s+/g,' ').trim();
let doc, data, certs, section='Profile', source, dirty=false, pending=0, download, currentDraft;
const q = selector => doc.querySelector(selector);
const all = selector => [...doc.querySelectorAll(selector)];
const key = location.pathname;
const maxBytes = 12 * 1024 * 1024;
const controls = ['#save','#reset','#show','#publish'];
function ready(enabled) {
  controls.forEach(id=>$(id).disabled=!enabled);
}
ready(false);
function mark(){
  dirty=true;
  error.textContent='';
  statusLine.textContent='Unsaved changes on this device';
}
function element(parent,tag,text,cls) {
  const node=document.createElement(tag);
  if(text) node.textContent=text;
  if(cls) node.className=cls;
  parent.append(node);
  return node;
}
function button(parent,text,action,cls){
  const node=element(parent,'button',text,cls);
  node.onclick=action;
  return node;
}
function field(parent,label,value,apply,type='text',optional=false){
  const wrap=element(parent,'label',label);
  const input=element(wrap,type==='long'?'textarea':'input');
  if(type!=='long') input.type=type;
  input.value=value||'';
  input.required=!optional;
  input.oninput=()=>{
    input.setCustomValidity('');
    const value=input.value.trim();
    if(!optional && !value) input.setCustomValidity('Enter a value.');
    if(type==='url' && value && !/^https:\/\//i.test(value)) input.setCustomValidity('Use a complete HTTPS link.');
    if(input.validity.valid){apply(value);mark();}
  };
  return input;
}
function text(parent,label,node,type){
  return field(parent,label,clean(node),val=>node.textContent=val,type);
}
function group(title){
  const box=element(fields,'details');
  element(box,'summary',title);
  return box;
}
function list(parent,label,container){
  const parts=[...container.children];
  field(parent,label,parts.map(clean).join(', '),value=>{
    const names=value.split(',').map(t=>t.trim()).filter(Boolean);
    if(names.length) container.replaceChildren(...names.map(name=>{const span=doc.createElement('span');span.textContent=name;return span;}));
  });
}
function file(parent,label,kind,apply,src){
  if(src && !src.startsWith('data:application/pdf')) {
    const pic=element(parent,'img');pic.alt='Current image';pic.src=src;
  }
  const input=element(element(parent,'label',label),'input');
  input.type='file';
  input.accept=kind==='pdf'?'application/pdf':'image/png,image/jpeg,image/webp'+(kind==='both'?',application/pdf':'');
  input.onchange=async()=>{
    const f=input.files[0];if(!f)return;
    pending++;ready(false);
    try{
      if(!input.accept.split(',').includes(f.type)||f.size>4*1024*1024||!f.size)throw Error('Choose a supported file up to 4 MB.');
      const contents=await new Promise((resolve,reject)=>{
        const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=reject;r.readAsDataURL(f);
      });
      if(f.type==='application/pdf'){
        if(!(await f.slice(0,5).text()).startsWith('%PDF-'))throw Error('Choose a valid PDF.');
      }else{
        const pic=new Image();pic.src=contents;await pic.decode();
        if(pic.naturalWidth*pic.naturalHeight>30000000)throw Error('Please resize the image first.');
        const prior=input.parentNode.previousElementSibling;
        if(prior?.tagName==='IMG')prior.src=contents;
      }
      apply(contents);mark();statusLine.textContent=f.name+' added to this draft. Save before leaving.';
    }catch(e){input.value='';error.textContent=e.message||'Could not read the selected file.';}
    finally{pending--;ready(!pending);}
  };
}
function valid(){
  if(pending)return false;
  const bad=fields.querySelector(':invalid');
  if(bad){if(bad.closest('details'))bad.closest('details').open=true;bad.reportValidity();return false;}
  return true;
}
function profile(){
  const name=q('.copy h1');
  field(fields,'Full name',clean(name),v=>{
    for(const node of all('.copy h1,.profile h2,.foot h3:first-child').filter(n=>!n.closest('.foot')||n===q('.foot h3')))node.textContent=v;
    q('.logo').lastChild.textContent=v.split(' ')[0];
    q('.portrait-frame img').alt=v;q('.profile').setAttribute('aria-label',v+' profile');
    q('footer .row span').lastChild.textContent=' '+v+'. All rights reserved.';
    doc.title=v+' | '+clean(q('.discipline'));
    q('meta[property="og:title"]').content=doc.title;
  });
  field(fields,'Headline',clean(q('.discipline')),v=>{q('.discipline').textContent=v;doc.title=clean(name)+' | '+v;q('meta[property="og:title"]').content=doc.title;});
  text(fields,'Availability',q('.copy .status'));
  text(fields,'Photo card subtitle',q('.profile p'));
  const bio=q('.copy p:not(.discipline)');
  const initial=bio.cloneNode(true);
  field(fields,'Bio',clean(bio),v=>{
    bio.textContent=v;
    for(const link of initial.querySelectorAll('a')){
      const n=[...bio.childNodes].find(t=>t.nodeType===3 && t.data.includes(link.textContent));
      if(n){const part=n.splitText(n.data.indexOf(link.textContent));part.splitText(link.textContent.length);part.replaceWith(link.cloneNode(true));}
    }
    q('meta[name=description]').content=v;q('meta[property="og:description"]').content=v;
  },'long');
  text(fields,'Footer summary',q('.foot p'),'long');
  file(fields,'Profile photo · JPG, PNG or WebP','image',v=>q('.portrait-frame img').src=v,q('.portrait-frame img').getAttribute('src'));
  file(fields,'Replace CV · PDF','pdf',v=>data.cv=v);
  element(fields,'small','Each file can be up to 4 MB. The complete page can be up to 12 MB. Upload public files only.');
}
function contact(){
  field(fields,'Public email',q('.direct a').getAttribute('href').slice(7),v=>{
    all('a[href^="mailto:"]').forEach(a=>a.setAttribute('href','mailto:'+v));
    q('.direct a span').lastChild.textContent=v;
    q('#contact .primary').lastChild.textContent=v;
  },'email');
  const locationText=q('.direct p span').lastChild;
  field(fields,'Location',locationText.textContent,v=>locationText.textContent=v);
  all('.copy .quick a').forEach((a,i)=>field(fields,a.title,a.getAttribute('href'),v=>{
    a.setAttribute('href',v);all('.foot .quick a')[i].setAttribute('href',v);
  },'url'));
}
function expertise(){
  all('.expertise span').forEach((node,i)=>text(fields,'Card skill '+(i+1),node));
  list(fields,'Tools and skills · comma separated',q('.skill-list'));
  all('.cap a').forEach(a=>{
    const box=group(clean(a.querySelector('h3')));
    text(box,'Area',a.querySelector('h3'));text(box,'Description',a.querySelector('p'),'long');
    text(box,'Link label',a.querySelector('span'));
  });
}
function research(){
  const records=q('.research-records');
  if (!records){element(fields,'p','This older draft predates research records. Start from the live version to add them.');return;}
  element(fields,'p','Keep proposed work separate from completed research. A record appears on the portfolio only after publication.');
  button(fields,'+ Add research record',()=>{
    if(!valid())return;
    const item=doc.createElement('article');
    item.innerHTML='<small>Project report</small><h3>New research record</h3><p></p>';
    records.append(item);mark();render();fields.lastChild.open=true;fields.lastChild.scrollIntoView();
  });
  all('.interests article').forEach((a,i)=>{
    const box=group(clean(a.querySelector('h3')));
    text(box,'Short label on homepage',all('.copy .tags a')[i]);
    text(box,'Research interest',a.querySelector('h3'));text(box,'Description',a.querySelector('p'),'long');
    if(a.querySelector('.metric'))text(box,'Evaluation metric',a.querySelector('.metric'));
  });
  all('.research-records article').forEach(item=>{
    const box=group(clean(item.querySelector('h3')));
    text(box,'Type and date',item.querySelector('small'));
    text(box,'Title',item.querySelector('h3'));
    text(box,'Authors, methods and findings',item.querySelector('p'),'long');
    let link=item.querySelector('a');
    field(box,'Report or paper URL · optional',link?.href,v=>{
      if(!v){link?.remove();link=null;return;}
      if(!link)link=element(item,'a','Read report');
      link.href=v;link.target='_blank';link.rel='noopener noreferrer';
    },'url',true);
    button(box,'Remove record',()=>{if(confirm('Remove this record from the draft?')){item.remove();box.remove();mark();}},'remove');
  });
}
function background(){
  all('.timeline-item,.edu-row,.awards').forEach(item=>{
    const box=group(clean(item.querySelector('h3')));
    item.querySelectorAll('.timeline-date,.mono,small,h3,h4,p').forEach(n=>{
      text(box,n.matches('p')?'Description':n.matches('h3')?'Title':n.matches('h4')?'Organization':'Label',n,n.matches('p')?'long':'text');
    });
  });
  text(fields,'Academic recognition',q('#education > p'));
}
function renumber(){
  all('.project .media span').forEach((s,i)=>s.textContent=String(i+1).padStart(2,'0'));
  q('.numbers a:last-child b').textContent=all('.project').length;
}
function projects(){
  button(fields,'+ Add project',()=>{
    if(!valid())return;
    const item=doc.createElement('article');
    item.className='project';item.dataset.needsPhoto="true";item.dataset.category='Engineering';
    item.innerHTML='<div class="media"><img loading="lazy" src="assets/umrt-logo.webp" alt="New project"><span></span></div><div class="info"><small>Engineering</small><h3>New project</h3><p></p><details><summary>Engineering notes</summary><p></p></details></div>';
    q('.projects').append(item);renumber();mark();render();fields.lastChild.open=true;fields.lastChild.scrollIntoView();
  });
  button(fields,'Private project draft',openPad);
  element(fields,'p','Use Private project draft to prepare unfinished work without including it in the site export.');
  all('.project').forEach(item=>{
    const get=s=>item.querySelector(s),title=get('h3'),box=group(clean(title));
    field(box,'Project name',clean(title),v=>{title.textContent=v;get('img').alt=v;box.firstChild.textContent=v;});
    field(box,'Filter category',item.dataset.category,v=>item.dataset.category=v);
    text(box,'Tools',get('small'));text(box,'Summary',get('.info > p'),'long');
    item.querySelectorAll('details h4,details p').forEach(n=>text(box,n.matches('p')?'Engineering notes':'Subheading',n,n.matches('p')?'long':'text'));
    let link=get('.info > a');
    field(box,'Project URL · optional',link?.getAttribute('href').startsWith('https://')?link.getAttribute('href'):'',v=>{
      if(!v){link?.remove();link=null;return;}
      if(!link)link=element(get('.info'),'a','Project link');
      link.href=v;link.target='_blank';link.rel='noopener noreferrer';link.textContent='Project link';
    },'url',true);
    file(box,'Project image','image',v=>{delete item.dataset.needsPhoto;get('img').src=v;get('.media').removeAttribute('style');get('.media').classList.remove('badge');},get('img').getAttribute('src'));
    if(item.dataset.needsPhoto){
      box.querySelector('img').remove();
      box.querySelector('input[type=file]').required=true;
    }
    if(!item.id)button(box,'Remove from draft',()=>{
      if(confirm('Remove this project from the draft?')){item.remove();box.remove();renumber();mark();}
    },'remove');
    else element(box,'small','Linked from the homepage. Edit this featured project in place.');
  });
}
function certificates(){
  button(fields,'+ Add certificate',()=>{
    if(!valid())return;
    certs.push({title:'New certificate',issuer:'',date:'',category:'Course'});mark();render();fields.lastChild.open=true;fields.lastChild.scrollIntoView();
  });
  for(const entry of certs){
    const box=group(entry.title);
    for(const [k,label] of Object.entries({title:'Certificate name',issuer:'Issuer',date:'Date',category:'Category',link:'Verification URL · optional'}))
      field(box,label,entry[k],v=>{entry[k]=v;if(k==='title')box.firstChild.textContent=v;},k==='link'?'url':'text',k==='link');
    file(box,'Certificate image or PDF','both',v=>{entry.upload=v;delete entry.file;},entry.upload||(entry.file?'assets/certificates/'+entry.file:''));
    button(box,'Remove from draft',()=>{
      if(confirm('Remove this certificate from the draft?')){certs.splice(certs.indexOf(entry),1);box.remove();mark();}
    },'remove');
  }
}
// This separate IndexedDB record is never read by pageHTML or the public site.
const padKey=key+'-private-project';
let pad={}, padDirty=false;
const padFields=[
  ['name','Project title','Analog circuit design'],
  ['category','Category','VLSI'],
  ['tools','Tools','Cadence · circuit simulation'],
  ['summary','Project summary','Describe the design objective.'],
  ['method','Design and test conditions','Topology, process, supply, load, corners and simulation setup'],
  ['results','Results and limitations','Enter measured or simulated values with units.'],
  ['url','GitHub or report URL · optional','https://github.com/']
];
async function openPad(){
  if(!valid())return;
  try{pad=await storage('readonly',s=>s.get(padKey))||{};}
  catch{error.textContent='Browser storage is unavailable. Enable site storage to use the private draft.';return;}
  const root=$('#pad-fields');
  root.replaceChildren();
  $('#pad-status').textContent='';
  padDirty=false;
  for(const [name,label,hint] of padFields){
    const input=element(element(root,'label',label),['summary','method','results'].includes(name)?'textarea':'input');
    input.placeholder=hint;input.value=pad[name]||'';
    input.oninput=()=>{pad[name]=input.value;padDirty=true;$('#pad-status').textContent='Unsaved project draft';};
  }
  const fileInput=element(element(root,'label','Schematic or waveform · JPG, PNG or WebP'),'input');
  fileInput.type='file';fileInput.accept='image/png,image/jpeg,image/webp';
  const img=element(root,'img');img.hidden=!pad.image;if(pad.image)img.src=pad.image;
  fileInput.onchange=async()=>{
    const f=fileInput.files[0];if(!f)return;
    $('#pad-save').disabled=$('#pad-add').disabled=true;
    try{
      if(!fileInput.accept.split(',').includes(f.type)||f.size>4194304)throw Error();
      const url=await new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(f);});
      const photo=new Image();photo.src=url;await photo.decode();
      img.src=url;img.hidden=false;pad.image=url;padDirty=true;
      $('#pad-status').textContent='Unsaved image';
    }catch{fileInput.value='';$('#pad-status').textContent='Use a valid JPG, PNG or WebP up to 4 MB.';}
    finally{$('#pad-save').disabled=$('#pad-add').disabled=false;}
  };
  $('#project-pad').showModal();
}
async function savePad(){
  try{await storage('readwrite',s=>s.put(pad,padKey));padDirty=false;$('#pad-status').textContent='Saved on this device only.';return true;}
  catch{$('#pad-status').textContent='Storage failed. Check available space.';return false;}
}
$('#pad-save').onclick=savePad;
$('#project-pad').oncancel=e=>{if(padDirty && !confirm('Close without saving project changes?'))e.preventDefault();};
$('#project-pad').onclose=()=>{padDirty=false;};
$('#pad-close').onclick=()=>{if(!padDirty||confirm('Close without saving project changes?'))$('#project-pad').close();};
$('#pad-clear').onclick=async()=>{
  if(!confirm('Delete the private project draft from this browser?'))return;
  await storage('readwrite',s=>s.delete(padKey));$('#project-pad').close();
};
$('#pad-add').onclick=async()=>{
  const msg=$('#pad-status');
  if(padFields.slice(0,-1).some(([name])=>!pad[name]?.trim())||!pad.image){msg.textContent='Fill in the project details and select a schematic or image first.';return;}
  let url;
  if(pad.url?.trim()){
    try{url=new URL(pad.url);if(url.protocol!=='https:')throw Error();}
    catch{msg.textContent='Enter a valid HTTPS address.';return;}
  }
  if(all('.project h3').some(n=>clean(n).toLowerCase()===pad.name.trim().toLowerCase())){msg.textContent='This title already exists in Projects.';return;}
  if(!await savePad())return;
  const article=doc.createElement('article');
  article.className='project';article.dataset.category=pad.category.trim();
  const media=element(article,'div','','media'),img=element(media,'img');
  img.src=pad.image;img.alt=pad.name;img.loading='lazy';element(media,'span');
  const info=element(article,'div','','info');
  element(info,'small',pad.tools);element(info,'h3',pad.name.trim());element(info,'p',pad.summary);
  const notes=element(info,'details');
  element(notes,'summary','Engineering notes');element(notes,'h4','Design and test conditions');
  element(notes,'p',pad.method);element(notes,'h4','Results and limitations');element(notes,'p',pad.results);
  if(url){const link=element(info,'a','Project link');link.href=url.href;link.target='_blank';link.rel='noopener noreferrer';}
  q('.projects').append(article);renumber();mark();$('#project-pad').close();render();fields.lastChild.open=true;fields.lastChild.scrollIntoView();
};
const sections={Profile:profile,Contact:contact,Expertise:expertise,Research:research,Background:background,Projects:projects,Certificates:certificates};
function render(){
  fields.replaceChildren();element(fields,'h2',section);sections[section]();
  document.querySelectorAll('nav button').forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===section)));
}
function parse(html){
  doc=new DOMParser().parseFromString(html,'text/html');
  data=JSON.parse(q('#portfolio-data').textContent);
  certs=data.certificates||structuredClone(window.CERTIFICATES);
  render();
}
function pageHTML(){
  data.certificates=certs;
  q('#portfolio-data').textContent=JSON.stringify(data).replace(/</g,'\\u003c');
  return '<!doctype html>\n'+doc.documentElement.outerHTML;
}
function storage(mode,operation){
  return new Promise((resolve,reject)=>{
    const req=indexedDB.open('sabbir-portfolio-drafts',1);
    req.onupgradeneeded=()=>req.result.createObjectStore('pages');
    req.onerror=()=>reject(req.error);
    req.onsuccess=()=>{
      const db=req.result,tx=db.transaction('pages',mode);
      const request=operation(tx.objectStore('pages'));
      tx.oncomplete=()=>{db.close();resolve(request.result);};
      tx.onabort=()=>{db.close();reject(tx.error);};
    };
  });
}
async function getPage(){
  const response=await fetch('index.html',{cache:'no-store'});
  if(!response.ok)throw Error('Could not load the current homepage.');
  return response.text();
}
function packagePage(){
  if(!valid())return;
  const html=pageHTML();
  if(new Blob([html]).size>maxBytes){error.textContent='Page exceeds 12 MB. Choose smaller files.';return;}
  return html;
}
$('#save').onclick=async()=>{
  const html=packagePage();if(!html)return;
  try{
    await storage('readwrite',s=>s.put({html,base:source},key));
    dirty=html!==pageHTML();statusLine.textContent='Draft saved in this browser only.';
  }catch{error.textContent='Browser storage is unavailable. Download a copy using Publish changes.';}
};
$('#reset').onclick=async()=>{
  if(!confirm('Discard this local draft and reload the public site?'))return;
  try{await storage('readwrite',s=>s.delete(key));}catch{}
  dirty=false;location.reload();
};
$('#show').onclick=()=>{
  const html=packagePage();if(!html)return;
  $('#preview iframe').srcdoc=html;$('#preview').showModal();
};
$('#back').onclick=()=>$('#preview').close();
$('#preview').onclose=()=>$('#preview iframe').removeAttribute('srcdoc');
$('#done').onclick=()=>$('#steps').close();
$('#publish').onclick=async()=>{
  const html=packagePage();if(!html)return;
  try{
    const latest=await getPage();
    if(latest!==source && !confirm('The public page changed since this draft was started. Publishing could overwrite newer edits. Download this draft for review?'))return;
    const blob=new Blob([html],{type:'text/html'});
    if(download)URL.revokeObjectURL(download);
    download=URL.createObjectURL(blob);$('#export').href=download;
    $('#size').textContent=(latest!==source?'Review the newer live changes before publishing. ':'')+'Page size '+(blob.size/1048576).toFixed(2)+' MB. Downloading keeps the live site unchanged.';
    $('#steps').showModal();
  }catch(e){error.textContent=e.message;}
};
window.addEventListener('beforeunload',e=>{if(dirty||padDirty){e.preventDefault();e.returnValue='';}});
(async()=>{
  try{
    source=await getPage();
    try{currentDraft=await storage('readonly',s=>s.get(key));}catch{}
    if(currentDraft && currentDraft.html!==source && confirm('Resume the draft saved in this browser? Cancel to start from the live page.')){
      source=currentDraft.base;parse(currentDraft.html);statusLine.textContent='Local draft restored.';
    }else{parse(source);statusLine.textContent='Editing a copy of the live page.';}
    for(const label of Object.keys(sections))button($('nav'),label,()=>{if(valid()){section=label;render();}});
    ready(true);
  }catch(e){fields.textContent='The editor needs the published site or a local HTTP server. Reload the page to retry.';error.textContent=e.message;}
})();
