/* The lecture on one side, its past-paper questions on the other. The questions are the real question bank in a frame, so every answer is saved in the bank itself. */
(function(){'use strict';const{$,$$}=OGL,H=document.documentElement,K='obg-learn-split',SS='ogl-split',URL_='../../obgyn-bank/';
let set={r:.5,d:'side'};try{Object.assign(set,JSON.parse(localStorage.getItem(K))||{});}catch(e){}
let on=false,shown=false,cur=null;try{on=sessionStorage.getItem(SS)==='1';}catch(e){}
const store=()=>{try{localStorage.setItem(K,JSON.stringify(set));}catch(e){}};
const IC={side:'<svg viewBox="0 0 24 24" width="20" height="20"><rect x="3.5" y="5" width="17" height="14" rx="2.5"/><path d="M12 5v14"/></svg>',below:'<svg viewBox="0 0 24 24" width="20" height="20"><rect x="4.5" y="3.5" width="15" height="17" rx="2.5"/><path d="M4.5 12h15"/></svg>'};
/* the page whose questions are shown: a lecture (L:) or a complaint (c:) */
const lec=id=>{const m=OGL.IDX.find(x=>x.id===id);if(!m)return null;return m.qn?m:null;},cat=m=>(m.kind==='topic'?'c:':'L:')+m.id;
const here=()=>{const h=location.hash.split('/');return h[1]==='l'?lec(h[2]):null;};
const wide=()=>innerWidth>=700,dir=()=>wide()?set.d:'below';
const p=document.createElement('section');p.className='spl noann';p.hidden=true;p.setAttribute('aria-label','Past-paper questions');
p.innerHTML=`<div class="sph" role="separator" tabindex="0" title="Drag to change the size" aria-label="Size of the two sides"><i></i></div><div class="spt"><b></b><button type="button" class="spk" data-s="back" hidden>Lecture questions</button><button type="button" data-s="dir"></button><a target="_blank" rel="noopener" title="Open in the question bank" aria-label="Open in the question bank"><svg viewBox="0 0 24 24" width="19" height="19"><path d="M14 4.5h5.5V10M19.5 4.5 11 13M10 5.5H6.5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V14"/></svg></a><button type="button" data-s="x" title="Close the questions" aria-label="Close the questions"><svg viewBox="0 0 24 24" width="20" height="20"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div><div class="spf"><p class="spw"><i></i>Opening the questions…</p></div>`;
document.body.appendChild(p);const bar=$('.sph',p);
/* the page rules for small screens must follow the width of the lecture side, not of the window */
let R=null;function rules(sw){if(!R){R=[];for(const s of document.styleSheets){if(!/\/app\.css/.test(s.href||''))continue;for(const r of s.cssRules)if(r.media&&/(max|min)-width/.test(r.media.mediaText))R.push([r,r.media.mediaText]);}}for(const[r,t]of R)r.media.mediaText=sw?t.replace(/((?:max|min)-width:\s*)([\d.]+)px/g,(m,a,n)=>a+(+n+sw)+'px'):t;}
OGL.vw=()=>H.clientWidth-(shown&&dir()==='side'?p.offsetWidth:0);OGL.vh=()=>innerHeight-(shown&&dir()==='below'?p.offsetHeight:0);
function size(){const d=dir(),T=d==='side'?H.clientWidth:innerHeight,mn=d==='side'?Math.min(330,T*.42):Math.min(230,T*.4);return Math.round(Math.min(T-mn,Math.max(mn,T*(1-set.r))));}
function lay(){const d=dir(),n=shown?size():0;H.classList.toggle('split',shown);H.classList.toggle('sbelow',shown&&d==='below');p.classList.toggle('below',d==='below');H.style.setProperty('--sw',(d==='side'?n:0)+'px');H.style.setProperty('--sb',(d==='below'?n:0)+'px');rules(shown&&d==='side'?n+innerWidth-H.clientWidth:0);
 const b=$('[data-s=dir]',p);b.hidden=!wide();b.innerHTML=d==='side'?IC.below:IC.side;b.title=d==='side'?'Put the questions below':'Put the questions beside';b.setAttribute('aria-label',b.title);bar.setAttribute('aria-orientation',d==='side'?'vertical':'horizontal');bar.setAttribute('aria-valuenow',Math.round(set.r*100));}
function frame(m){let f=$('iframe',p);const u=URL_+'#'+cat(m);$('.spt b',p).textContent=m.short+': past papers';$('.spt a',p).href=u;
 if(!f){f=document.createElement('iframe');f.title='Past-paper questions';f.src=u;$('.spf',p).appendChild(f);ready(f,0);}
 else if(cur!==m.id||!shown)home(f,m,u);cur=m.id;}
/* always this lecture's questions: when the student walked to another page of the bank, bring the list back; when he is still in the list, keep his question */
const at=(w,m)=>{const v=w.QB&&w.QB.view();return !v||v.c===cat(m);};
function home(f,m,u){try{const w=f.contentWindow;if(w.QB&&at(w,m)&&cur===m.id)return;if(w.QB&&w.QB.open){w.QB.open(cat(m));return;}w.history.replaceState(null,'',w.location.pathname+w.location.search);w.location.replace(new URL(u,location.href).href);}catch(e){f.src=u;}}
function away(w){const m=here();$('[data-s=back]',p).hidden=!m||at(w,m);const k=$('[data-s=back]',p);if(m)k.textContent=m.kind==='topic'?'Complaint questions':'Lecture questions';}
/* inside the frame: no own steps in the browser history (its Home would move the lecture back), one theme for both sides, and a waiting sign until the questions are there */
function ready(f,n){let w=null;try{w=f.contentWindow;if(!w.__DP)w=null;}catch(e){w=null;}if(!w){if(n<600)setTimeout(()=>ready(f,n+1),40);return;}w.history.pushState=()=>{};w.addEventListener('popstate',e=>e.stopImmediatePropagation(),true);/* its own step back would close the list that was just asked for */theme();const s=w.document.createElement('style');s.textContent='#thm{display:none!important}';w.document.head.appendChild(s);$('.spw',p)?.remove();new w.MutationObserver(()=>away(w)).observe(w.document.getElementById('app'),{childList:true});away(w);}
function theme(){const f=$('iframe',p);try{const r=f.contentDocument.documentElement,t=H.getAttribute('data-theme');t?r.setAttribute('data-theme',t):r.removeAttribute('data-theme');}catch(e){}}
new MutationObserver(theme).observe(H,{attributes:true,attributeFilter:['data-theme']});
const lab=()=>{const m=here();$$('[data-split]').forEach(b=>{b.hidden=!m;b.classList.toggle('on',shown);b.setAttribute('aria-pressed',shown);const t=shown?'Close the questions':'Past-paper questions beside the text';b.title=t;b.setAttribute('aria-label',t);const s=$('span',b);if(s)s.textContent=shown?'Close the questions':'Solve past papers beside';});};
function sync(){const m=here(),w=on&&!!m&&!!$('.doc')&&(!OGL.touring||OGL.tourSplit);if(w)frame(m);if(w!==shown){OGL.view.keep(()=>{shown=w;p.hidden=!w;lay();});}lab();}
function open(o){on=o;try{sessionStorage.setItem(SS,o?'1':'0');}catch(e){}if(o){OGL.closePop&&OGL.closePop();OGL.find&&OGL.find.close();if($('#side.open'))dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'}));}sync();}
document.addEventListener('click',e=>{if(e.target.closest('[data-split]')){open(!shown);return;}const b=e.target.closest('.spt [data-s]');if(!b)return;if(b.dataset.s==='x')open(false);else if(b.dataset.s==='back'){const m=here(),f=$('iframe',p);if(m&&f)home(f,m,URL_+'#'+cat(m));}else OGL.view.keep(()=>{set.d=dir()==='side'?'below':'side';store();lay();});});
/* drag the line; the lecture is laid out again when the finger leaves it */
bar.addEventListener('pointerdown',e=>{if(e.button)return;e.preventDefault();bar.setPointerCapture(e.pointerId);const g=document.createElement('div'),sd=dir()==='side';g.className='spg '+(sd?'':'below');document.body.appendChild(g);p.classList.add('drag');let v=null;const mv=x=>{const T=sd?H.clientWidth:innerHeight;v=Math.min(.75,Math.max(.25,(sd?x.clientX:x.clientY)/T));g.style[sd?'left':'top']=v*T+'px';};mv(e);let moved=false;const m2=x=>{moved=true;mv(x);};
 const end=ok=>{bar.removeEventListener('pointermove',m2);bar.onpointerup=bar.onpointercancel=null;g.remove();p.classList.remove('drag');if(ok&&moved)OGL.view.keep(()=>{set.r=v;store();lay();});};bar.addEventListener('pointermove',m2);bar.onpointerup=()=>end(true);bar.onpointercancel=()=>end(false);});
bar.addEventListener('keydown',e=>{const k={ArrowLeft:-.05,ArrowUp:-.05,ArrowRight:.05,ArrowDown:.05}[e.key];if(!k)return;e.preventDefault();OGL.view.keep(()=>{set.r=Math.min(.75,Math.max(.25,set.r+k));store();lay();});});
let W=0,T=0;addEventListener('resize',()=>{if(shown&&(W!==innerWidth||T!==innerHeight)){W=innerWidth;T=innerHeight;lay();}});
new MutationObserver(sync).observe($('#app'),{childList:true});addEventListener('hashchange',()=>setTimeout(sync,0));sync();
OGL.split={open,get shown(){return shown;},lec};
})();
