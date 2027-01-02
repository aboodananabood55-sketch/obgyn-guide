/* One hub for the five OB/GYN sites (guide, study site, question bank, oral cases, image bank). They share one origin, so this one file gives all of them:
   1) the "All sites" button and menu, 2) one Google account, 3) the choice about progress that was on the device before signing in, with one hour to change one's mind.
   Load it in <head> before the site's own scripts: <script src="…/hub.js?v=N" data-site="guide|learn|bank|oral|images"></script>
   Cloud: users/{uid} + /p/{lecture} + /img/{id} (study site) · /bank/v1 (question bank) · /sites/oral, /sites/plan, /sites/images. The web config is public by design; the rules let each account reach only its own data.
   4) the error watch.
   Never rename: obg-learn-v1, obgyn-bank-v1, obg-appr, obg-plan, obg-img (progress), obg-learn-cloud, obgb-cloud, obg-*-cloud (last copy agreed with the account), obg-acct, obg-old, obg-learn-in. */
(function(){'use strict';
const me=typeof document!=='undefined'&&document.currentScript,j=JSON.stringify,has=(o,k)=>!!o&&Object.prototype.hasOwnProperty.call(o,k),obj=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{};
/* ================= joining two copies: b = last agreed copy, m = this device, r = the account ================= */
function keys(b,m,r,pick){const o={};for(const k of new Set([...Object.keys(m),...Object.keys(r)])){const v=pick(k,has(b,k)?b[k]:undefined,has(m,k)?m[k]:undefined,has(r,k)?r[k]:undefined);if(v!==undefined)o[k]=v;}return o;}
const three=both=>(k,b,m,r)=>{const B=j(b),M=j(m),R=j(r);if(M===R)return m;if(M===B)return r;if(R===B)return m;if(m===undefined)return r;if(r===undefined)return m;return both(m,r,k);};
const newer=(m,r)=>((r&&r[1])||0)>((m&&m[1])||0)?r:m,mine=m=>m,either=(m,r)=>m||r;
const notes=(m,r)=>!m?r:!r?m:m.includes(r)?m:r.includes(m)?r:m+'\n\n'+r;
const marks=(m,r)=>{const o=m.slice();for(const h of r)if(!o.some(x=>x.f===h.f&&x.s<h.e&&x.e>h.s))o.push(h);return o;};
function joinBank(b,m,r){b=obj(b);const o={...m,v:1};
  o.last=keys(obj(b.last),obj(m.last),obj(r.last),three(newer));
  const A=obj(b.a),Ma=obj(m.a),Ra=obj(r.a);o.a={};
  for(const c of new Set([...Object.keys(Ma),...Object.keys(Ra)])){const x=keys(obj(A[c]),obj(Ma[c]),obj(Ra[c]),three((p,q,id)=>newer(obj(m.last)[id],obj(r.last)[id])===obj(r.last)[id]&&has(obj(r.last),id)?q:p));if(Object.keys(x).length||has(Ma,c)&&has(Ra,c))o.a[c]=x;}
  o.nt=keys(obj(b.nt),obj(m.nt),obj(r.nt),three(notes));o.hl=keys(obj(b.hl),obj(m.hl),obj(r.hl),three(marks));
  o.fl=keys(obj(b.fl),obj(m.fl),obj(r.fl),three(mine));o.sk=keys(obj(b.sk),obj(m.sk),obj(r.sk),three(mine));
  o.rs=keys(obj(b.rs),obj(m.rs),obj(r.rs),three((p,q)=>Math.max(p,q)));
  for(const k of['snap','xp','fsel'])o[k]=keys(obj(b[k]),obj(m[k]),obj(r[k]),three(mine));
  for(const k of new Set([...Object.keys(m),...Object.keys(r)]))if(!['v','last','a','nt','hl','fl','sk','rs','snap','xp','fsel'].includes(k)){const v=three(mine)(k,b[k],m[k],r[k]);if(v===undefined)delete o[k];else o[k]=v;}
  return o;}
const joinOral=(b,m,r)=>({v:1,done:keys(obj(obj(b).done),obj(m.done),obj(r.done),three((x,y)=>(y.t||0)>(x.t||0)?y:x)),sel:keys(obj(obj(b).sel),obj(m.sel),obj(r.sel),three(mine)),pq:keys(obj(obj(b).pq),obj(m.pq),obj(r.pq),three(mine))});
const joinImg=(b,m,r)=>({v:1,q:keys(obj(obj(b).q),obj(m.q),obj(r.q),three(newer))});
/* study plan: card by card; a step ticked on either side stays ticked */
function cards(p){const o={},n={};(obj(p).w||[]).forEach((w,wi)=>(w||[]).forEach((c,i)=>{let id=c.t+':'+(c.t==='C'?c.x:c.r);n[id]=(n[id]||0)+1;if(n[id]>1)id+='#'+n[id];o[id]={w:wi,i,c};}));return o;}
function joinPlan(b,m,r){b=obj(b);const C=keys(cards(b),cards(m),cards(r),three((x,y)=>{const s={...y.c.s,...x.c.s};for(const k in s)s[k]=(obj(x.c.s)[k]||obj(y.c.s)[k])?1:s[k];const c={...x.c,s};const t=notes(x.c.n,y.c.n);if(t!==undefined)c.n=t;return{w:x.w,i:x.i,c};})),w=[[],[],[],[],[],[],[],[]];
  Object.values(C).sort((x,y)=>x.i-y.i).forEach(x=>(w[x.w]||w[7]).push(x.c));const h=keys({g:b.g,st:b.st},{g:m.g,st:m.st},{g:r.g,st:r.st},three(either));return{...r,...m,v:1,g:h.g||0,st:h.st||'',w};}
function joinLearn(a,b){let ch=false;for(const k of['done','rev','ann','sh','pos']){a[k]=a[k]||{};for(const i in(b[k]||{})){const x=a[k][i],y=b[k][i];if(!x||(y.u||0)>(x.u||0)){a[k][i]=y;ch=true;}}}if(b.last&&(!a.last||b.last.u>a.last.u)){a.last=b.last;ch=true;}return ch;}
const flat=x=>x&&typeof x==='object'?(Array.isArray(x)?x.map(flat):Object.keys(x).sort().reduce((o,k)=>{const v=flat(x[k]);if(v!==undefined&&!(v&&typeof v==='object'&&!Array.isArray(v)&&!Object.keys(v).length))o[k]=v;return o;},{})):x;
const same=(a,b)=>j(flat(a))===j(flat(b));
if(typeof module!=='undefined'){module.exports={joinBank,joinOral,joinImg,joinPlan,joinLearn,same};return;}


/* ================= error watch =================
   A script error, a missing file or a failed save sends one short line to the owner's private sheet: site, page, error, kind of device. Never a name, an e-mail, an answer or a note.
   At most 5 lines per page and 15 a day per device; the same error once a day. */
const report=(()=>{const U=window.__ERRURL||(/\.github\.io$/.test(location.hostname)?'https://script.google.com/macros/s/AKfycbzJVkX6ROHxaspHBRF1LhzobormsSkSwEn7lAHtLnphmu3sazXbtF_ORhjZ26LpnpsehA/exec':''),EK='obg-err',F=window.fetch&&window.fetch.bind(window),VER=(me.src.match(/v=([\w.]+)/)||[])[1]||'';let n=0;
 const ua=navigator.userAgent,dev=()=>[/iPad/.test(ua)||/Macintosh/.test(ua)&&navigator.maxTouchPoints>1?'iPad':/iPhone/.test(ua)?'iPhone':/Android/.test(ua)?(/Mobile/.test(ua)?'Android phone':'Android tablet'):/Windows/.test(ua)?'Windows':/Mac/.test(ua)?'Mac':'other',(ua.match(/(?:CriOS|Chrome|FxiOS|Firefox|EdgA?|SamsungBrowser)\/\d+/g)||[]).pop()||(ua.match(/Version\/[\d.]+/)||['?'])[0].replace('Version','Safari'),/FBAN|FBAV|Instagram|WhatsApp|Telegram|; wv\)/i.test(ua)?'in-app':'',innerWidth+'px','v'+VER].filter(Boolean).join(' ');
 const clean=s=>String(s||'').replace(/(["'“`])[^"'”`]{25,}(["'”`])/g,'$1…$2').replace(/[\w.+-]+@[\w-]+\.[\w.]+/g,'…').replace(/\?[^\s:)]*/g,'').replace(location.origin,'').slice(0,300);
 function send(t,m,w){try{if(!U||!F||n>=5||!navigator.onLine)return;m=clean(m);const where=clean((w?w+' @ ':'')+location.pathname.replace(/^.*?\/(obgyn-[^/]+)/,'$1')+location.hash.replace(/^(#s:).*/,'$1').replace(/^(#\/search).*/,'$1')).slice(0,200),day=new Date().toISOString().slice(0,10),k=t+'|'+m+'|'+(w||'');let e={};try{e=JSON.parse(localStorage.getItem(EK))||{};}catch(x){}if(e.d!==day)e={d:day,k:[]};if(e.k.includes(k)||e.k.length>=15)return;e.k.push(k);try{Storage.prototype.setItem.call(localStorage,EK,JSON.stringify(e));}catch(x){}n++;
  F(U,{method:'POST',mode:'no-cors',keepalive:true,headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({k:'__err',s:me.dataset.site+(top===self?'':' (split)'),t,m,w:where,d:dev()})}).catch(()=>{});}catch(x){}}
 const alien=s=>/(?:chrome|moz|safari-web|safari)-extension:|webkit-masked-url|userscript|gtx\/|translate_a|googleapis\.com\/_\//i.test(s||''),net=/Failed to fetch|Load failed|NetworkError|network error|aborted|AbortError|offline|unavailable|timed? ?out|Importing a module script failed|dynamically imported|ResizeObserver|NotAllowedError|not allowed by the user agent/i;
 const frame=e=>{const l=String(e&&e.stack||'').split('\n').find(x=>/https?:.*:\d+/.test(x));return l?(l.match(/([\w.-]*(?:\?[^:]*)?:\d+(?::\d+)?)\)?\s*$/)||[])[1]:'';};
 addEventListener('error',e=>{const t=e.target;if(t&&t!==window&&t.tagName){const u=t.currentSrc||t.src||t.href||'';if(!/^https?:/.test(u)||alien(u)||new URL(u).origin!==location.origin)return;
   F&&F(u,{method:'HEAD',cache:'no-store'}).then(r=>{if(r.status>=400)send('missing file',t.tagName.toLowerCase()+' '+r.status+' '+new URL(u).pathname);}).catch(()=>{});return;}/* a weak connection is not an error of the site: only files that are really missing count */
  const s=(e.error&&e.error.stack||'')+(e.filename||'');if(!e.message||/^Script error/.test(e.message)||alien(s)||net.test(e.message)||e.filename&&!e.filename.startsWith(location.origin))return;send('script',e.message,frame(e.error)||(e.filename||'').split('/').pop()+':'+e.lineno);},true);
 addEventListener('unhandledrejection',e=>{const r=e.reason,m=r&&(r.message||r.code)||String(r),s=r&&r.stack||'';if(!r||alien(s)||net.test(m)||net.test(r.name)||!s&&typeof r==='object'&&!r.message)return;send('promise',(r.name&&r.name!=='Error'?r.name+': ':'')+m,frame(r));});
 if(F)window.fetch=function(a,o){const p=F(a,o);p.then(r=>{try{if(r.status>=400&&(!o||!/HEAD/i.test(o.method||''))&&new URL(r.url).origin===location.origin)send('missing file','fetch '+r.status+' '+new URL(r.url).pathname);}catch(x){}},()=>{});return p;};
 const out=(t,e,w)=>{const m=e&&(e.code||e.message)||String(e);if(!net.test(m)&&!net.test(e&&e.message||''))send(t,m+(e&&e.code&&e.message&&!e.message.includes(e.code)?' '+e.message:''),w);};out.url=U;out.raw=o=>{if(U&&F)F(U,{method:'POST',mode:'no-cors',keepalive:true,headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(o)}).catch(()=>{});};return out;})();

/* ================= storage ================= */
const SITE=me.dataset.site,ROOT=new URL('.',me.src).href,TOP=top===self,AR=document.documentElement.lang==='ar',raw=Storage.prototype.setItem;
const G=k=>{try{return localStorage.getItem(k);}catch(e){return null;}},P=k=>{try{return JSON.parse(G(k));}catch(e){return null;}},W=(k,v)=>raw.call(localStorage,k,typeof v==='string'?v:j(v)),X=k=>{try{localStorage.removeItem(k);}catch(e){}};
const AK='obg-acct',OK='obg-old',IN='obg-learn-in',HOUR=3600e3,LK='obg-learn-v1';
const BOX={
 bank:{key:'obgyn-bank-v1',ck:'obgb-cloud',path:['bank','v1'],join:joinBank,pick:x=>x,n:x=>Object.keys(obj(x.last)).length||Object.keys({...x.nt,...x.fl,...x.hl}).length},
 oral:{key:'obg-appr',ck:'obg-appr-cloud',path:['sites','oral'],join:joinOral,pick:x=>({v:1,done:obj(x.done),sel:obj(x.sel),pq:obj(x.pq)}),n:x=>Object.keys(obj(x.done)).length+Object.values(obj(x.pq)).filter(Boolean).length},
 guide:{key:'obg-plan',ck:'obg-plan-cloud',path:['sites','plan'],join:joinPlan,pick:x=>x,n:x=>(x.w||[]).reduce((a,w)=>a+(w||[]).length,0)},
 images:{key:'obg-img',ck:'obg-img-cloud',path:['sites','images'],join:joinImg,pick:x=>({v:1,q:obj(x.q)}),n:x=>Object.keys(obj(x.q)).length}};
const learnN=x=>[Object.values(obj(x.done)).filter(d=>d.on!==0&&d.on!==false).length,Object.values(obj(x.ann)).filter(n=>!n.del).length];
const KEYS=[LK,...Object.values(BOX).map(b=>b.key)],CKS=['obg-learn-cloud',...Object.values(BOX).map(b=>b.ck)],BY=Object.fromEntries(Object.entries(BOX).map(([n,b])=>[b.key,n]));
let frozen=false;
Storage.prototype.setItem=function(k,v){let mineLS=false;try{mineLS=this===localStorage;}catch(e){}if(mineLS&&frozen&&KEYS.includes(k))return;try{raw.call(this,k,v);}catch(e){if(mineLS&&KEYS.includes(k))report('device storage',e,k);throw e;}if(mineLS&&BY[k]===SITE)dirty();};
/* progress that is gone from this browser (cleared by the browser or by hand) is fetched again, never sent as a deletion */
if(!G(LK))X('obg-learn-cloud');for(const n in BOX)if(!G(BOX[n].key))X(BOX[n].ck);
/* what the student chose on the last page is carried out here, before the site's own scripts read anything */
const acct=()=>P(AK)||{},old=()=>{const o=P(OK);if(!o)return null;if(Date.now()-o.at>HOUR){X(OK);return null;}return o;};
(function(){const a=acct();if(!a.todo)return;
 if(a.todo==='new'){const d={};KEYS.forEach(k=>{const v=G(k);if(v)d[k]=v;});if(Object.keys(d).length){KEYS.forEach(X);try{W(OK,{uid:a.uid,at:Date.now(),d});}catch(e){try{for(const k in d)W(k,d[k]);}catch(x){}W(AK,{});return;}}CKS.forEach(X);}
 if(a.todo==='back'){const o=P(OK);if(o){const put=(k,f)=>{if(!o.d[k])return;let x;try{x=JSON.parse(o.d[k]);}catch(e){return;}const c=P(k);W(k,c?f(c,x):x);};
   try{put(LK,(c,x)=>{joinLearn(c,x);return c;});for(const n in BOX)put(BOX[n].key,(c,x)=>({...c,...BOX[n].join({},c,x)}));X('obg-learn-cloud');X(OK);}catch(e){}}}
 W(AK,{uid:a.uid,done:a.todo});})();

/* ================= anonymous visit count (for the owner) =================
   Once a day per device, and once for each site it opens that day. Sent: the site, the kind of device, and whether the device is new. No id, no name, no address, no page: the sheet holds only totals per day.
   The device itself remembers the day (key obg-visit {f:first day, d:last day, s:[sites of that day]}), so nothing has to be known about it. */
(function(){if(!TOP||navigator.webdriver&&!window.__ERRURL)return;const U=report.url;if(!U||G('obg-owner')==='1')return;const VK='obg-visit',day=new Date().toLocaleDateString('en-CA',{timeZone:'Asia/Amman'}),v=P(VK)||{};
 const before=v.f||[...KEYS,'obg-seen','obg-grp','obg-theme','obg-tour','obg-learn-guide','obg-learn-home','obg-snd','obgb-cloud'].some(k=>G(k)!==null);/* used the sites before the count began: not a new device */
 if(v.d===day&&(v.s||[]).includes(SITE))return;
 setTimeout(()=>{if(!navigator.onLine)return;const x=P(VK)||{},first=x.d!==day,s=first?[]:x.s||[];if(s.includes(SITE))return;try{W(VK,{f:x.f||day,d:day,s:[...s,SITE]});}catch(e){return;}
  const ua=navigator.userAgent,dv=/iPad/.test(ua)||/Macintosh/.test(ua)&&navigator.maxTouchPoints>1?'iPad':/iPhone/.test(ua)?'iPhone':/Android/.test(ua)?(/Mobile/.test(ua)?'Android phone':'Android tablet'):/Windows/.test(ua)?'Windows':/Mac/.test(ua)?'Mac':'Other';
  report.raw({k:'__hit',s:SITE,a:first?1:0,n:first&&!before?1:0,c:x.f?0:1,d:dv});},4000);})();

/* ================= words ================= */
const T=AR?{all:'كل المواقع',here:'إنت هون',in:'تسجيل دخول',acct:'حسابك',inn:'سجّل دخول',inl:'حساب واحد لكل المواقع',
 h:'تقدمك معك على كل أجهزتك',p:'سجّل دخول بحساب Google مرة وحدة، وبيشتغل على المواقع الخمسة: خطتك، ومحاضراتك وملاحظاتك، وإجاباتك ببنك الأسئلة، وتدريبك على الأورال وبنك الصور.',p2:'بدون حساب بيضل كل شي محفوظ على هاد الجهاز بس.',app:'Google ما بيسمح بتسجيل الدخول من جوا واتساب أو تليجرام. افتح الصفحة بكروم أو Safari أول.',go:'المتابعة بحساب Google',no:'مش هلأ',close:'سكّر',out:'تسجيل خروج',as:'مسجل دخول باسم',kept:'تقدمك على المواقع الخمسة محفوظ بحسابك.',saved:t=>'انحفظ بحسابك الساعة '+t+'.',fail:'ما قدرنا نوصل لحسابك هلأ. كل شي محفوظ على هاد الجهاز وبنبعته بعدين.',
 bye:'سجّلت خروج. تقدمك لسا موجود على هاد الجهاز.',hi:'سجّلت دخول. تقدمك صار ينحفظ بحسابك.',
 q:'لقينا تقدم قديم على هاد الجهاز',qp:'شو بدك نعمل فيه؟',add:'ضيفه لحسابي',addp:'بينجمع مع اللي بحسابك، وبيصير معك على كل أجهزتك.',nw:'ابدأ بدونه',nwp:'بتشوف بس اللي بحسابك. بتقدر ترجّع القديم خلال ساعة.',own:'إذا الجهاز مش إلك أو التقدم لحدا ثاني، اختار «ابدأ بدونه».',
 n:{learn:(d,a)=>['موقع الدراسة',[d&&d+' جزء مقروء',a&&a+' ملاحظة وتظليل'].filter(Boolean).join('، ')],bank:n=>['بنك الأسئلة',n+' سؤال'],oral:n=>['الأورال والكيسات',n+' تدريب'],guide:n=>['خطة الدراسة',n+' بطاقة'],images:n=>['بنك الصور',n+' صورة']},
 back:t=>'تركت تقدم هاد الجهاز القديم على جنب. بتقدر ترجّعه لحسابك لحد الساعة '+t+'.',bb:'رجّعه لحسابي',backed:'رجع تقدمك القديم وانضاف لحسابك.',load:'تسجيل الدخول ما فتح. افحص الإنترنت.',wait:'لحظة، لسا بيحمّل. جرّب كمان مرة.',e:{c:'انسكرت نافذة Google.',b:'المتصفح منع نافذة Google. اكبس الزر كمان مرة. إذا ضلت، اسمح بالنوافذ المنبثقة لهاد الموقع.',n:'ما في إنترنت.',x:'ما زبط تسجيل الدخول. جرّب من كروم أو Safari.'},
 s:{guide:['الدليل','الخطة والمصادر والامتحانات'],learn:['موقع الدراسة','المحاضرات مشروحة'],bank:['بنك الأسئلة','أسئلة السنوات'],oral:['الأورال والكيسات','كيسات وهيستوري وفحص'],images:['بنك الصور','صور الامتحان']}}
:{all:'All sites',here:'You are here',in:'Sign in',acct:'Your account',inn:'Sign in',inl:'One account for all sites',
 h:'Keep your progress on every device',p:'Sign in once with Google and it works on all five sites: your study plan, your lectures and notes, your answers in the question bank, and your practice on oral cases and images.',p2:'Without an account everything stays on this device only.',app:'Google does not allow sign-in inside WhatsApp or Telegram. Open this page in Chrome or Safari first.',go:'Continue with Google',no:'Not now',close:'Close',out:'Sign out',as:'Signed in as',kept:'Your progress on all five sites is kept in your account.',saved:t=>'Saved to your account at '+t+'.',fail:'Could not reach your account just now. Everything is safe on this device and will be sent later.',
 bye:'Signed out. Your progress is still on this device.',hi:'Signed in. Your progress is saved in your account.',
 q:'There is earlier progress on this device',qp:'What should happen to it?',add:'Add it to my account',addp:'It joins what your account already has and follows you to every device.',nw:'Start without it',nwp:'You see only what is in your account. You can bring this back for one hour.',own:'If this device or this progress belongs to someone else, choose “Start without it”.',
 n:{learn:(d,a)=>['Study site',[d&&d+(d>1?' parts read':' part read'),a&&a+(a>1?' notes and marks':' note or mark')].filter(Boolean).join(', ')],bank:n=>['Question bank',n+(n>1?' questions':' question')],oral:n=>['Oral cases',n+(n>1?' practised':' practised')],guide:n=>['Study plan',n+(n>1?' cards':' card')],images:n=>['Image bank',n+(n>1?' images':' image')]},
 back:t=>'The earlier progress of this device was left out. You can still add it to your account until '+t+'.',bb:'Bring it back',backed:'Your earlier progress is back and added to your account.',load:'Sign-in could not load. Check your connection.',wait:'One moment, still loading. Try again.',e:{c:'The Google window was closed.',b:'The browser blocked the Google window. Press the button again. If it still does not open, allow pop-ups for this site.',n:'No connection.',x:'Sign-in did not work. Try again in Chrome or Safari.'},
 s:{guide:['Guide','Plan, sources and exams (Arabic)'],learn:['Study site','The lectures, explained'],bank:['Question bank','Past papers'],oral:['Oral cases','Cases, history, examination'],images:['Image bank','Pictures for the exam']}};
const URLS={guide:ROOT,learn:ROOT+'learn/',bank:new URL('../obgyn-bank/',ROOT).href,oral:ROOT+'approach/',images:ROOT+'imagebank/'};
const I={guide:'<path d="M4 6l5-2 6 2 5-2v14l-5 2-6-2-5 2zM9 4v14M15 6v14"/>',learn:'<path d="M12 6.5C10 5 7 4.5 4 5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V5c-3-.5-6 0-8 1.5zM12 6.5v13"/>',bank:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 12.5l2.7 2.7L16 9.5"/>',oral:'<path d="M4 5h16v11H11l-4 4v-4H4zM8 9h8M8 12h5"/>',images:'<rect x="4" y="5" width="16" height="14" rx="2.5"/><circle cx="9" cy="10" r="1.7"/><path d="M5 17l5-4 3 2.5 3-3 3 3"/>',grid:'<rect x="4" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6"/>',user:'<circle cx="12" cy="8.5" r="3.7"/><path d="M5 20c.6-4 3.4-6 7-6s6.400 2 7 6"/>'},svg=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),clock=t=>new Date(t).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'}),el=(h)=>{const d=document.createElement('div');d.innerHTML=h;return d.firstElementChild;};
const inapp=/FBAN|FBAV|Instagram|WhatsApp|Telegram|Line\/|; wv\)/i.test(navigator.userAgent);

/* ================= the account ================= */
window.OGFB={apiKey:'AIzaSyCqIIGQLwMe50xNCxt5YaoRNwuE5hZz14c',authDomain:'obgyn-study.firebaseapp.com',projectId:'obgyn-study',storageBucket:'obgyn-study.firebasestorage.app',messagingSenderId:'492267534275',appId:'1:492267534275:web:58b8e464d95ad4b77e2f76'};
let auth,db,user=null,on=null,un=null,msg='',ready=null,tm=null,busy=false;/* user = signed in, on = signed in AND the choice is made: only then anything is sent or received */
const js=u=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=no;document.head.appendChild(s);});
const boot=()=>ready=ready||(async()=>{const b='https://www.gstatic.com/firebasejs/10.12.2/firebase-';await js(b+'app-compat.js');await Promise.all([js(b+'auth-compat.js'),js(b+'firestore-compat.js')]);firebase.initializeApp(OGFB);auth=firebase.auth();db=firebase.firestore();auth.onAuthStateChanged(state);})().catch(e=>{ready=null;throw e;});
const udoc=()=>db.collection('users').doc(user.uid),said=ok=>{msg=ok?T.saved(clock(Date.now())):T.fail;show();};
function found(){const o=[],l=P(LK);if(l){const[d,a]=learnN(l);if(d||a)o.push(T.n.learn(d,a));}for(const n of['bank','oral','images','guide']){const x=P(BOX[n].key),c=x?BOX[n].n(x):0;if(c)o.push(T.n[n](c));}return o;}
/* ---- one engine for the question bank, oral cases, study plan and image bank ---- */
function box(n){const b=BOX[n],live=n===SITE,doc=()=>udoc().collection(b.path[0]).doc(b.path[1]),kept=()=>{const x=P(b.ck)||{};return x.uid===user.uid?x:{};},base=()=>kept().s||{},agree=(s,k)=>{try{W(b.ck,{uid:user.uid,s,n:k});}catch(e){}},stored=o=>!frozen&&same(b.pick(P(b.key)||{}),o);/* the agreed copy is noted only when this device really holds the joined progress: otherwise the next visit would read the gap as "deleted by the student" */
 const get=()=>b.pick(live&&n==='bank'&&window.QB?QB.S:P(b.key)||{v:1});
 function take(bs,r){const m=get(),o=b.join(bs,m,r);if(live&&n==='bank'&&window.QB){const v=QB.view();if(v.name==='quiz'&&has(obj(m.snap),v.c))o.snap[v.c]=m.snap[v.c];/* the open list never changes under the student */if(!same(o,m)&&!frozen)QB.take(o);return stored(o);}
  if(frozen)return false;if(!same(o,m)){try{W(b.key,{...(P(b.key)||{}),...o});}catch(e){return false;}if(live&&window.HUBSITE)HUBSITE.take(P(b.key));}return stored(o)||same(o,m);}
 async function push(){const u=on;if(!u||same(get(),base())||same(get(),{v:1})&&!kept().s&&!live)return;let sent,k;await db.runTransaction(async t=>{const d=doc(),s=await t.get(d);let r=null;if(s.exists)try{r=JSON.parse(s.data().s);}catch(e){}const m=JSON.parse(j(get()));sent=r?b.join(base(),m,r):m;k=(s.exists&&s.data().n||0)+1;t.set(d,{s:j(sent),n:k,u:Date.now()});});if(on===u&&take(base(),sent))agree(sent,k);}
 function got(s){if(!on||!s.exists||s.metadata.hasPendingWrites)return;if(busy||live&&typing()){setTimeout(()=>got(s),1200);return;}let r;try{r=JSON.parse(s.data().s);}catch(e){return;}const k=s.data().n||0,q=kept();if(q.s&&k<=(q.n||0))return;/* an older save that arrives late must not undo a newer one */if(!take(q.s||{},r))return;agree(r,k);if(!same(get(),r))dirty();}
 return{push,now:()=>doc().get().then(got),listen:()=>doc().onSnapshot(got,()=>{})};}
/* ---- the study site: marks are joined one by one, by time; other sites only send what is waiting ---- */
const idb=()=>new Promise((ok,no)=>{const r=indexedDB.open('obg-learn-img',1);r.onupgradeneeded=()=>r.result.createObjectStore('i');r.onsuccess=()=>ok(r.result);r.onerror=no;}),imgGet=async k=>{const d=await idb();return new Promise(ok=>{const r=d.transaction('i').objectStore('i').get(k);r.onsuccess=()=>ok(r.result);r.onerror=()=>ok(null);});};
const learn=(()=>{const CK='obg-learn-cloud',J=t=>{try{return JSON.parse(t||'{}');}catch(e){return{};}},live=SITE==='learn';let S,seen={},rest='';
 const load=()=>{S=live&&window.OGL?OGL.S:Object.assign({v:1,done:{},rev:{},ann:{},sh:{},pos:{},last:null},P(LK)||{});const x=P(CK)||{};seen=x.uid===user.uid?x.pg||{}:{};rest=x.uid===user.uid?x.r||'':'';};
 const save=()=>{if(live&&window.OGL){OGL.save(true);return;}const now=P(LK);if(now)joinLearn(S,now);if(has(S,'ann')&&(now||Object.keys(S.ann).length||Object.keys(S.done).length))W(LK,S);};
 const keep=()=>{try{W(CK,{uid:user.uid,pg:seen,r:rest});}catch(e){}},hash=s=>{let h=0;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return s.length+'.'+h;},small=()=>{const{ann,...r}=S;return r;};
 const newest=o=>Math.max(0,...Object.values(o).map(n=>n.u||0)),groups=()=>{const g={};for(const i in S.ann){const n=S.ann[i],p=(n.b?n.b.split('.')[0]:null)||n.pg||'_';(g[p]=g[p]||{})[i]=n;}return g;};
 async function push(){const u=on;if(!u)return;load();if(!live&&!P(LK))return;const g=groups(),dirt=Object.keys(g).filter(p=>newest(g[p])>(seen[p]||0)),up={};if(!live&&!dirt.length&&hash(j(small()))===rest)return;
  for(const p of dirt){const r=udoc().collection('p').doc(p);await db.runTransaction(async t=>{const s=await t.get(r);if(s.exists)joinLearn(S,{ann:J(s.data().ann)});const x=groups()[p];if(!x){delete up[p];dirty(3000,true);return;}/* the mark was taken back while this was being sent */up[p]=newest(x);t.set(r,{ann:j(x)});});}
  await db.runTransaction(async t=>{const r=udoc(),s=await t.get(r);if(s.exists)joinLearn(S,J(s.data().learn));const pg={...((s.data()||{}).pg||{})};for(const p in up)pg[p]=Math.max(pg[p]||0,up[p]);t.set(r,{learn:j(small()),pg,updated:firebase.firestore.FieldValue.serverTimestamp()});});
  if(on===u){for(const p in up)seen[p]=up[p];rest=hash(j(small()));keep();save();}}
 async function pull(s){const x=s.data()||{};let ch=joinLearn(S,J(x.learn));for(const p in x.pg||{})if(x.pg[p]>(seen[p]||0)){const g=await udoc().collection('p').doc(p).get();if(g.exists&&joinLearn(S,{ann:J(g.data().ann)}))ch=true;seen[p]=x.pg[p];}keep();if(ch){OGL.save(true);OGL.refresh();}}
 async function pics(){for(const n of Object.values(S.ann).filter(n=>n.k==='m'&&!n.del&&n.f)){const d=await imgGet(n.f).catch(()=>0);if(d){const r=udoc().collection('img').doc(n.f),s=await r.get().catch(()=>0);if(s&&!s.exists)await r.set({d}).catch(()=>{});}}}
 if(live)addEventListener('DOMContentLoaded',()=>{OGL.cloudImg=async k=>{if(!on)return null;const s=await udoc().collection('img').doc(k).get();return s.exists?s.data().d:null;};OGL.pushImg=async(k,d)=>{if(on)try{await udoc().collection('img').doc(k).set({d});}catch(e){}};addEventListener('ogl-save',()=>dirty(1800,true));});
 return{push,pics,now:()=>udoc().get().then(s=>s.exists&&pull(s)),listen:()=>udoc().onSnapshot(s=>{if(!s.metadata.hasPendingWrites&&s.exists)pull(s).catch(()=>{});},()=>{})};})();
const ACT=SITE==='learn'?learn:box(SITE);
/* a card that is being edited or moved is not replaced */
const typing=()=>!!(window.TOURING||window.HUBSITE&&HUBSITE.busy&&HUBSITE.busy());
async function push(){clearTimeout(tm);tm=null;if(!on)return;if(busy||typing()){dirty(3000);return;}busy=true;const u=on;try{await ACT.push();if(on===u)said(true);}catch(e){report('save to account',e);said(false);if(on===u)dirty(SITE==='learn'?30000:60000);}busy=false;}
/* the bank and the small sites send at most once a minute (the free plan counts every save); the study site shortly after the last change */
function dirty(ms,again){if(!on)return;if(again){clearTimeout(tm);tm=null;}if(!tm)tm=setTimeout(push,ms||60000);}
/* back to a page that stayed open (laptop asleep, another device used meanwhile): the newest progress is fetched at once */
let left=0;const fresh=()=>{if(on&&un)ACT.now().catch(()=>{});};document.addEventListener('visibilitychange',()=>{if(document.hidden)left=Date.now();else if(Date.now()-left>20000)fresh();});addEventListener('pageshow',e=>{if(e.persisted)fresh();});
addEventListener('online',()=>{if(on){fresh();push();}});document.addEventListener('visibilitychange',()=>{if(document.hidden&&on&&tm)push();});addEventListener('pagehide',()=>{if(on&&tm)push();});
async function start(){if(on||!user)return;const u=on=user;await push();if(on!==u)return;if(!un)un=ACT.listen();
 /* progress of the other sites that is still only on this device */
 if(TOP)for(const n of['learn',...Object.keys(BOX)])if(n!==SITE&&on===u)try{await(n==='learn'?learn:box(n)).push();}catch(e){report('save to account',e,n);}
 if(TOP&&on===u&&P(LK))try{if(SITE!=='learn'&&!acct().pics||SITE==='learn'){await learn.pics();if(on===u)W(AK,{...acct(),pics:1});}}catch(e){}}
function decide(){if(!user||on)return;const a=acct();if(a.todo)return;if(a.uid===user.uid){start();return;}
 const was=k=>(P(k)||{}).uid===user.uid;if(was('obg-learn-cloud')||was('obgb-cloud')||!found().length){W(AK,{uid:user.uid});start();return;}
 if(TOP)ask();}
function state(u){const first=u&&(!user||user.uid!==u.uid);user=u;if(!u||first){if(un){un();un=null;}on=null;clearTimeout(tm);tm=null;msg='';}
 try{u?W(IN,'1'):X(IN);}catch(e){}label();show();if(first)decide();if(!u)document.getElementById('hubq')?.remove();}
/* the page is loaded again so that every script starts from the new state; until then nothing may write the old one back */
function redo(todo){const a={uid:user?user.uid:acct().uid,todo};frozen=true;on=null;clearTimeout(tm);try{W(AK,a);}catch(e){}location.reload();}
addEventListener('storage',e=>{if(frozen)return;if(e.key===AK){let a={};try{a=JSON.parse(e.newValue)||{};}catch(x){}if(a.todo||a.done){frozen=true;on=null;clearTimeout(tm);setTimeout(()=>location.reload(),250);}else{if(a.uid)document.getElementById('hubq')?.remove();decide();}}
 else if(e.key===IN&&e.newValue)boot().catch(()=>{});else if(e.key===OK)note();
 else if(window.HUBSITE&&BY[e.key]===SITE&&e.newValue)try{HUBSITE.take(JSON.parse(e.newValue));}catch(x){}});

/* ================= what the student sees ================= */
const css=`.hubb svg,.hubm svg,.hubd svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;flex:none}.hubb{display:inline-flex;align-items:center;gap:6px;white-space:nowrap}.hubb svg{width:18px;height:18px;fill:currentColor;stroke:none}
.hubm,.hubd,.hubn{--hb:#fffdfb;--hi:#2d1f2a;--hm:#6d5a68;--hl:#e6d8e0;--ha:#7b3f61;--hs:#f6ebf1;font:400 16px/1.45 "Source Sans 3","IBM Plex Sans Arabic",system-ui,Segoe UI,Tahoma,sans-serif;color:var(--hi);text-align:start}
.hubm *,.hubd *,.hubn *{box-sizing:border-box}
.hubm{position:fixed;z-index:120;width:min(330px,calc(100vw - 16px));background:var(--hb);border:1px solid var(--hl);border-radius:16px;box-shadow:0 14px 44px rgba(30,10,25,.28);padding:8px;max-height:calc(100dvh - 20px);overflow:auto}
.hubm a,.hubm button{display:flex;width:100%;gap:12px;align-items:center;padding:9px 10px;border-radius:11px;text-decoration:none;color:var(--hi);background:none;border:0;font:inherit;text-align:start;cursor:pointer;min-height:50px}.hubm a:hover,.hubm button:hover{background:var(--hs)}.hubm :focus-visible,.hubd :focus-visible,.hubn :focus-visible{outline:2px solid var(--ha);outline-offset:1px}
.hubm i{display:grid;place-items:center;width:36px;height:36px;border-radius:10px;background:var(--hs);color:var(--ha);flex:none;font-style:normal}.hubm b{display:block;font-weight:600;line-height:1.3}.hubm small{display:block;color:var(--hm);font-size:13.5px;line-height:1.35}.hubm .cur{background:var(--hs)}.hubm .cur i{background:var(--ha);color:var(--hb)}.hubm hr{border:0;border-top:1px solid var(--hl);margin:6px 4px}
.hubd{position:fixed;inset:0;z-index:130;background:rgba(25,10,20,.5);display:grid;place-items:center;padding:16px;overflow:auto}.hubd .hx{background:var(--hb);border-radius:18px;padding:22px;width:min(480px,100%);box-shadow:0 20px 60px rgba(20,5,15,.4)}.hubd h3{margin:0 0 8px;font:600 21px/1.3 "Gabarito","Reem Kufi",inherit;color:var(--hi)}.hubd p{margin:0 0 12px}.hubd .m{color:var(--hm);font-size:15px}.hubd .er{color:#b3261e;min-height:0}.hubd .er:empty{display:none}
.hubd .rw,.hubn .rw{display:flex;gap:10px;flex-wrap:wrap}.hubd .hb,.hubn .hb{font:600 16px/1.2 inherit;font-family:inherit;padding:11px 18px;border-radius:12px;border:1px solid var(--ha);background:var(--ha);color:var(--hb);cursor:pointer;min-height:44px}.hubd .gh,.hubn .gh{background:none;color:var(--ha);border-color:var(--hl)}
.hubd ul{list-style:none;margin:0 0 14px;padding:0;border:1px solid var(--hl);border-radius:12px}.hubd li{display:flex;justify-content:space-between;gap:12px;padding:8px 13px}.hubd li+li{border-top:1px solid var(--hl)}.hubd li span{color:var(--hm)}
.hubd .ch{display:block;width:100%;text-align:start;font:inherit;color:var(--hi);background:none;border:1.5px solid var(--hl);border-radius:13px;padding:12px 15px;margin:0 0 10px;cursor:pointer}.hubd .ch b{display:block;font-weight:600}.hubd .ch small{color:var(--hm);font-size:14.5px}.hubd .ch.pr{border-color:var(--ha);background:var(--hs)}.hubd .ch:hover{border-color:var(--ha)}
.hubd .ol{border:1px solid var(--hl);background:var(--hs);border-radius:12px;padding:12px 14px;margin:0 0 14px}.hubd .ol p{margin:0 0 9px}
.hubn{position:fixed;z-index:110;inset-inline:0;margin:auto;bottom:calc(74px + env(safe-area-inset-bottom));width:min(560px,calc(100vw - 20px));background:var(--hb);border:1px solid var(--hl);border-radius:14px;box-shadow:0 12px 40px rgba(30,10,25,.28);padding:13px 15px}.hubn p{margin:0 0 10px}.hubn .hb{padding:8px 15px;min-height:40px}
.reading .hubn{display:none}@media print{.hubb,.hubm,.hubd,.hubn{display:none!important}}`;
const dark='{--hb:#241b22;--hi:#f1e7ee;--hm:#bba9b5;--hl:#46363f;--ha:#dfa3c4;--hs:#35272f}',dcss=`:root[data-theme=dark] :is(.hubm,.hubd,.hubn)${dark}:root[data-theme=dark] .hubd .er{color:#ffb4ab}@media(prefers-color-scheme:dark){:root:not([data-theme=light]) :is(.hubm,.hubd,.hubn)${dark}:root:not([data-theme=light]) .hubd .er{color:#ffb4ab}}`;
{const s=document.createElement('style');s.textContent=css+dcss+(TOP?'':'[data-hub],[data-tour],.sitebar{display:none!important}');document.head.appendChild(s);}
const name=()=>(user.displayName||user.email||T.acct).split(' ')[0].slice(0,12);
/* buttons in the pages: data-hub = all sites, data-acct = account (data-acct="long" for the wide one) */
function label(){const put=(b,t)=>{if(b.textContent!==t)b.textContent=t;};document.querySelectorAll('[data-hub]').forEach(b=>{if(!b.firstElementChild){b.innerHTML=svg('grid')+'<span></span>';b.type='button';b.classList.add('hubb');b.title=T.all;b.setAttribute('aria-label',T.all);b.setAttribute('aria-haspopup','true');}put(b.lastElementChild,b.dataset.hub||T.all);});
 document.querySelectorAll('[data-acct]').forEach(b=>{const l=b.dataset.acct==='long';put(b,user?(l?T.acct:name()):(l?T.go:T.in));b.classList.toggle('in',!!user);});const w=document.getElementById('acctmsg');if(w)put(w,user?T.as+' '+(user.email||name())+'.':'');}
const shut=()=>{const m=document.querySelector('.hubm');if(m){m.remove();document.querySelectorAll('[data-hub]').forEach(b=>b.setAttribute('aria-expanded','false'));return true;}return false;};
function menu(b){if(shut())return;const m=el(`<div class="hubm noann" role="menu" dir="${AR?'rtl':'ltr'}">${Object.keys(URLS).map(k=>`<a role="menuitem" href="${URLS[k]}" class="${k===SITE?'cur':''}"${k===SITE?' aria-current="page"':''}><i>${svg(k)}</i><span><b>${T.s[k][0]}</b><small>${k===SITE?T.here:T.s[k][1]}</small></span></a>`).join('')}<hr><button type="button" role="menuitem" data-acct-open><i>${svg('user')}</i><span><b>${user?T.acct:T.inn}</b><small>${user?esc(user.email||name()):T.inl}</small></span></button></div>`);
 document.body.appendChild(m);b.setAttribute('aria-expanded','true');const r=b.getBoundingClientRect(),w=m.offsetWidth,W_=document.documentElement.clientWidth;m.style.left=Math.max(8,Math.min(W_-w-8,AR?r.right-w:r.left))+'px';m.style.top=Math.max(8,Math.min(innerHeight-m.offsetHeight-8,r.bottom+8))+'px';m.querySelector('a:not(.cur)').focus({preventScroll:true});}
const dlg=(id,h)=>{document.getElementById(id)?.remove();const d=el(`<div class="hubd noann" id="${id}" dir="${AR?'rtl':'ltr'}"><div class="hx" role="dialog" aria-modal="true">${h||''}</div></div>`);document.body.appendChild(d);return d;};
function open(){shut();const m=dlg('am');m.addEventListener('click',e=>{if(e.target===m)m.remove();});show();m.querySelector('button')?.focus();}
function show(){const m=document.getElementById('am');if(!m)return;const x=m.firstElementChild,q=s=>x.querySelector(s),o=user&&old();
 x.innerHTML=user?`<h3>${T.acct}</h3><p>${T.as} <span dir="ltr">${esc(user.email||name())}</span></p><p class="m">${esc(msg||T.kept)}</p>${o&&o.uid===user.uid?`<div class="ol"><p>${T.back(clock(o.at+HOUR))}</p><button class="hb" data-b>${T.bb}</button></div>`:''}<div class="rw"><button class="hb" data-c>${T.close}</button><button class="hb gh" data-o>${T.out}</button></div>`
 :`<h3>${T.h}</h3><p>${T.p}</p><p class="m">${T.p2}</p>${inapp?`<p><b>${T.app}</b></p>`:''}<p class="er" id="ae" role="alert"></p><div class="rw"><button class="hb" data-g>${T.go}</button><button class="hb gh" data-c>${T.no}</button></div>`;
 const err=t=>{const e=document.getElementById('ae');if(e)e.textContent=t;};q('[data-c]').onclick=()=>m.remove();if(q('[data-b]'))q('[data-b]').onclick=()=>redo('back');
 if(user)q('[data-o]').onclick=async e=>{e.target.disabled=true;if(on)await push();await auth.signOut();m.remove();tell(T.bye);};
 else{boot().catch(()=>err(T.load));q('[data-g]').onclick=()=>{if(!auth){err(T.wait);return;}const p=new firebase.auth.GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});auth.signInWithPopup(p).then(()=>{m.remove();if(!document.getElementById('hubq'))tell(T.hi);}).catch(e=>{if(!/popup-closed|cancelled-popup/.test(e.code))report('sign-in',e);err({'auth/popup-closed-by-user':T.e.c,'auth/cancelled-popup-request':T.e.c,'auth/popup-blocked':T.e.b,'auth/network-request-failed':T.e.n}[e.code]||T.e.x);});};}}
/* earlier progress on this device: nothing is sent or received before the answer */
function ask(){if(document.getElementById('hubq'))return;document.getElementById('am')?.remove();const d=dlg('hubq',`<h3>${T.q}</h3><ul>${found().map(([a,b])=>`<li><b>${a}</b><span>${b}</span></li>`).join('')}</ul><p>${T.qp}</p><button class="ch pr" data-y><b>${T.add}</b><small>${T.addp}</small></button><button class="ch" data-n><b>${T.nw}</b><small>${T.nwp}</small></button><p class="m" style="margin:4px 0 0">${T.own}</p>`);
 d.querySelector('[data-y]').onclick=()=>{d.remove();W(AK,{uid:user.uid});start();tell(T.hi);};d.querySelector('[data-n]').onclick=()=>redo('new');d.querySelector('[data-y]').focus();}
function tell(t){document.querySelector('.hubn.t')?.remove();const n=el(`<div class="hubn t noann" role="status" dir="${AR?'rtl':'ltr'}"><p style="margin:0">${t}</p></div>`);document.body.appendChild(n);setTimeout(()=>n.remove(),4500);}
function note(){document.querySelector('.hubn.o')?.remove();const o=old();if(!TOP||!o||o.q)return;const n=el(`<div class="hubn o noann" role="status" dir="${AR?'rtl':'ltr'}"><p>${T.back(clock(o.at+HOUR))}</p><div class="rw"><button class="hb" data-b>${T.bb}</button><button class="hb gh" data-c>${T.close}</button></div></div>`);
 n.querySelector('[data-b]').onclick=()=>redo('back');n.querySelector('[data-c]').onclick=()=>{try{W(OK,{...o,q:1});}catch(e){}n.remove();};document.body.appendChild(n);setTimeout(()=>{if(n.isConnected&&!old())n.remove();},o.at+HOUR-Date.now()+500);}
document.addEventListener('click',e=>{const t=e.target,h=t.closest('[data-hub]');if(h){e.preventDefault();menu(h);return;}if(t.closest('[data-acct],[data-acct-open]')){open();return;}if(!t.closest('.hubm'))shut();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&(shut()||document.getElementById('am'))){document.getElementById('am')?.remove();e.stopPropagation();}},true);addEventListener('resize',shut);addEventListener('hashchange',shut);
function dom(){label();const a=document.getElementById('app');if(a)new MutationObserver(label).observe(a,{childList:true});note();const x=acct();if(x.done){if(x.done==='back')tell(T.backed);if(TOP)W(AK,{uid:x.uid});}if(G(IN))boot().catch(()=>{});}
/* the menu works before a heavy page (the image bank) has finished loading; the study site waits for its own scripts */
let ran=false;const go=()=>{if(!ran){ran=true;dom();}};if(document.readyState!=='loading')go();else{const t=setInterval(()=>{if(SITE!=='learn'&&document.querySelector('[data-hub]')&&document.querySelector('#grid,#nav+*,main'))go();if(ran)clearInterval(t);},100);document.addEventListener('DOMContentLoaded',()=>{clearInterval(t);go();label();});}
window.HUB={push,open,report,get user(){return user;},get on(){return !!on;}};
})();
