/* The "?" guide of the guide site, the question bank, the oral cases and the image bank (the study site has its own, learn/guide.js, with the same look).
   <button data-tour> opens the list of steps; every step points at the real button on the real page.
   Nothing the student has is changed: while window.TOURING is on, the sites do not save, and at the end the page is put back as it was.
   Load after the site's own scripts: <script src="…/tour.js?v=N"></script>. Key (never rename): obg-tour {site:{n:step, seen:1}}. */
(function(){'use strict';
if(top!==self)return;
const SITE=(document.querySelector('script[data-site]')||{dataset:{}}).dataset.site,AR=document.documentElement.lang==='ar',K='obg-tour',touch=matchMedia('(pointer:coarse)').matches;
const $=(q,r)=>(r||document).querySelector(q),$$=(q,r)=>[...(r||document).querySelectorAll(q)],vis=e=>e&&e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden',one=(...q)=>()=>{for(const x of q){const e=$$(x).find(vis);if(e)return e;}},all=q=>()=>$$(q).filter(vis);
const mem=()=>{try{return(JSON.parse(localStorage.getItem(K))||{})[SITE]||{};}catch(e){return{};}},note=x=>{try{const a=JSON.parse(localStorage.getItem(K))||{};a[SITE]=x;localStorage.setItem(K,JSON.stringify(a));}catch(e){}};
const has=x=>$$('h2,h3').find(h=>h.textContent.trim()===x),box=h=>h&&h.closest('.sect');
const W=AR?{h:'كيف تستعمل الموقع',p:'جولة قصيرة على الصفحة نفسها. بتقدر توقف بأي لحظة وترجعلها بعدين، وما بتغيّر إشي بتقدمك.',go:'ورّيني',c:n=>'كمّل من الخطوة '+n,again:'من الأول',of:(a,b)=>a+' من '+b,back:'رجوع',leave:'خلص',next:'التالي',fin:'تم',x:'سكّر',tip:'أول مرة هون؟ علامة <b>?</b> بتشرحلك كل إشي بالموقع.',no:'مش هلأ',t:'كيف تستعمل الموقع'}
:{h:'How to use this site',p:'A short tour on the page itself. Leave it whenever you like and come back later. It does not change your progress.',go:'Show me around',c:n=>'Continue from step '+n,again:'Start again',of:(a,b)=>a+' of '+b,back:'Back',leave:'Leave',next:'Next',fin:'Finish',x:'Leave the guide',tip:'New here? This <b>?</b> shows you how everything works.',no:'Not now',t:'How to use this site'};

/* ================= the steps =================  p = page to show first, e = what to point at (one element or several), h = the words */
const COMMON=AR?[
 {t:'كل المواقع',p:'home',e:one('[data-hub]'),h:'هاي الكبسة موجودة فوق بالمواقع الخمسة. بتوديك من أي موقع للثاني: الدليل، موقع الدراسة، بنك الأسئلة، الأورال والكيسات، وبنك الصور.'},
 {t:'الحساب (اختياري)',p:'home',e:one('#acct','[data-hub]'),h:()=>(vis($('#acct'))?'':'على التلفون بتلاقيه جوا كبسة المواقع. ')+'حساب Google واحد للمواقع الخمسة. سجّل دخول بأي واحد فيهم، وبيمشي تقدمك معك على التلفون والتابلت واللابتوب.</p><p>إذا على جهازك تقدم قديم، الموقع بيسألك: تضيفه لحسابك أو تبدأ بدونه. وإذا اخترت بدونه بالغلط، بتقدر ترجّعه خلال ساعة. وبدون حساب كل إشي بيضل محفوظ على جهازك.'},
 {t:'فاتح أو غامق',p:'home',e:one('#thm'),h:'بتبدّل بين الفاتح والغامق وزي جهازك. اختيارك بيمشي على المواقع كلها.'}]
:[{t:'The other sites',p:'home',e:one('[data-hub]'),h:'This button is at the top of all five sites. It takes you to the guide, the study site, the question bank, the oral cases or the image bank.'},
 {t:'Sign in (optional)',p:'home',e:one('#acct'),h:'One Google account works on all five sites. Sign in on any of them, and your progress follows you to your phone, tablet and laptop.</p><p>If this device already has progress, you are asked whether to add it to your account or start without it. If you start without it by mistake, you can bring it back for one hour. Without an account everything is still saved on this device.'},
 {t:'Light or dark',p:'home',e:one('#thm'),h:'Changes between light, dark, and the same as your device. Your choice works on all the sites.'}];
const END=AR?{t:'هيك خلصنا',p:'home',e:one('[data-tour]'),h:'مش لازم تحفظ كل هاد. علامة <b>?</b> بتضل هون، وبتقدر تفتح أي خطوة لحالها.'}:{t:'That is all',p:'home',e:one('[data-tour]'),h:'You do not need to remember it. This <b>?</b> stays here, and you can open any step again.'};
const STEPS={
bank:()=>[
 {t:'Your numbers',p:'home',e:one('.stats'),h:'How many questions there are, how many you answered, and how many of them were right.'},
 {t:'Search',p:'home',e:one('.searchbox'),h:'Type any word, or a question number like <b>F123</b>. Open one result, or press <b>Practise these</b> to solve them all as a set.'},
 {t:'F, M, R, G, H',p:'home',e:one('.cdb'),h:'What the letter before each question number means, and which questions belong to older batches. In a question, press its number to see the same explanation.'},
 {t:'Mini OSCE papers',p:'home',e:()=>[box(has('Mini OSCE papers')).querySelector('h2'),$('#mini .tile')],h:'Past Mini OSCE questions arranged in stations. <b>Hayat recalls</b> are the ones this batch wrote after its exam. A set you started opens where you stopped.'},
 {t:'Final papers',p:'home',e:()=>[$('#final h2'),$('#final .tile')],h:'Papers of about 50 questions from all topics together. Good near the exam.'},
 {t:'PDF of any set',p:'home',e:()=>$('#final .tile [data-pdf]'),h:'Makes a file of the whole set to print or save: the question, an empty space, then the answer. When you have answered questions in a set, <b>Reset</b> appears here too, to solve it again from the start.'},
 {t:'By doctor and lecture',p:'home',e:()=>[$('#lectures h2'),$('#lectures .doc')],h:'Open a doctor, then a lecture. Best right after you study it. The bar shows what you got right and wrong.'},
 {t:'By complaint',p:'home',e:()=>[$('#complaints h2'),$('#complaints .doc')],h:'Starts from what the patient says: bleeding, no period, a painful abdomen. It is the same arrangement as on the study site.'},
 {t:'Older batches',p:'home',e:one('.oldbox'),h:'Papers from older years are off at the start. Tick this to add them to every set, or solve them alone in the <b>Older batches</b> part below. Some of their topics may no longer be taught.'},
 {t:'Build your own set',p:'home',e:()=>[box(has('Build your own set')).querySelector('h2'),$('.filters .fg')],h:'Choose any mix: exam, batch, doctor, lecture, complaint, or things like <b>Not answered</b>, <b>Got wrong</b> and <b>Repeated</b>. The number at the bottom shows how many questions fit. Then press <b>Start</b>, or make a PDF of them.'},
 {t:'Repeated questions',p:'home',e:()=>{const s=box(has('Repeated questions'));return[s.querySelector('h2'),s.querySelector('.feature')];},h:'Ideas that were asked more than once, the most repeated first.'},
 {t:'My lists',p:'home',e:()=>box(has('My lists')),h:'These fill by themselves while you solve: your <b>mistakes</b>, what you answered <b>correctly</b>, what you <b>flagged</b>, and your <b>notes</b>. Redo your mistakes from here.'},
 {t:'Answer a question',p:'quiz',e:one('.opts'),h:()=>'<b>Tick the square</b> to answer. The right answer and the explanation come at once. <b>Tap the words</b> of an option to cross it out while you think.'+(touch?'':'</p><p>On a keyboard: A to E answers, the arrows move, F flags.')},
 {t:'The explanation',p:'answered',e:one('.fb'),h:'Why the right answer is right, why each other option is wrong, and the point to take home. This is only an example: it is not counted in your answers.'},
 {t:'Read it at the source',p:'answered',e:one('.srclinks'),h:'Opens the lecture slides, with the slide number written on the button, and the sheets of the same lecture.'},
 {t:'The small labels',p:'answered',e:one('.qmeta .b-rep','.qmeta .b-cor','.qmeta .badge'),h:'<b>Repeated ×3</b>: asked three times. <b>Corrected</b>: the old key was wrong, and the question tells you why. <b>Rebuilt</b>: written again from a student’s memory. <b>Possibly deleted</b>: the topic may no longer be taught.'},
 {t:'Highlight',p:'answered',e:()=>{const x=$('.expl li')||$('.stem');pickWords(x);const q=getSelection();if(q.rangeCount)scrollBy({top:q.getRangeAt(0).getBoundingClientRect().top-Math.min(300,innerHeight*.45),behavior:'instant'});return()=>[getSelection().rangeCount&&getSelection().getRangeAt(0).getBoundingClientRect(),vis($('.hlbar'))&&$('.hlbar').getBoundingClientRect()];},wait:450,h:()=>(touch?'Press and hold on a word, then drag':'Drag over any words')+' in the question or in the explanation. Four colours appear. Tap a highlight later to change it or erase it.'},
 {t:'Note and Flag',p:'answered',e:all('.qmeta .flagbtn'),h:'<b>Note</b>: write what you want to remember. It saves by itself. <b>Flag</b>: keep the question to come back to. Both are collected in My lists.'},
 {t:'All questions of the set',p:'pal',e:()=>[$('[data-act=pal]'),$('.palette')],h:'This button shows every number: green is right, red is wrong. Press a number to go straight to it.'},
 {t:'Next, and the result',p:'answered',e:one('#navbar .rw'),h:'Move between the questions. After the last one you see your result for each lecture, and you can retry only the ones you missed.'},
 {t:'Move your progress',p:'home',e:one('.transfer'),h:'Signing in is the easy way. If you do not want an account, download a file or copy a code here, and load it on the other device.'},
 ...COMMON,END],
oral:()=>[
 {t:'Where to begin',p:'#home',e:one('.go'),h:'Everything on the site starts from here: the cases, history taking, examination, and practice.'},
 {t:'How to think',p:'#think',e:one('.step'),h:'The fixed order for any obstetric or gynaecological case, and how the oral station works. <b>Read this first.</b> Under each step you can open a case that uses it.'},
 {t:'History taking',p:'#history',e:()=>[$('.seg'),$('#app .chips')],h:'The full history in order: what to ask, why, and how to say it. Choose obstetric or gynaecological, then press a part to go to it. <b>Test yourself</b> is at the end of the parts.'},
 {t:'Past pregnancies',p:'#preg',e:one('.pgt'),h:'Every question about her earlier pregnancies, by trimester. <b>If she says yes</b> tells you what to ask next and what it changes now. Tick what you asked; the ticks stay.'},
 {t:'History by complaint',p:'#hfocus',e:()=>$$('#app details.card')[0],h:'For one complaint only: open it to see the questions that matter, and why.'},
 {t:'Examination stations',p:'#exam',e:()=>$('#app .list .ci:nth-child(2)')||$('#app .ci'),h:'Each station is one examination, as in the exam, with pictures.'},
 {t:'Inside a station',p:'#station',e:one('.tabs'),h:'<b>DO</b>: the steps you are marked on, in order, and what to say. <b>Findings & viva</b>: what you may find, what it means, and what the examiner asks. <b>Self-test</b>: say each step, then check it.'},
 {t:'One-page checklist',p:'#exam',e:one('a[href="#checklist"]'),h:'All the stations in short, and how to report a normal examination. For the last minutes before the exam.'},
 {t:'The cases',p:'#cases',e:one('.seg'),h:'All oral cases, from the most common to the least. Or arrange them <b>By lecture</b>.'},
 {t:'Choose which cases',p:'#cases',e:()=>$$('#app .bar').find(b=>b.querySelector('[data-k=freq]')),h:'Obstetrics or gynaecology, how common, one lecture, or only what was <b>asked in past orals</b>. Your choice also works in Practice.'},
 {t:'Inside a case',p:'#case',e:()=>[$('.box.open'),$('.box.one')],h:'First the case as the examiner says it, then how to open your answer. Under it: differentials, history, examination, investigations and management, each with the reason.'},
 {t:'Quick questions and the short answer',p:'#case',e:()=>{const h=has('Quick oral questions');return h&&h.closest('.card');},h:'What the examiner may add. Think, then press the question to see the answer. After them comes the <b>one-line answer</b> to say aloud, and the exact sheet page and slide.'},
 {t:'Practice',p:'#practice',e:()=>$$('#app .card')[0],h:'An oral exam with yourself. Take a random case or choose one. Below it: taking her past history, a history drill, and an examination self-test.'},
 {t:'Practise a case',p:'#practise',e:()=>$$('#app .stage')[0],h:'Read the case and say your answer aloud. Press <b>Reveal</b>, then tick what you said. <b>Finish and save score</b> at the end keeps your score beside the case.'},
 {t:'Print or PDF',p:'#print',e:()=>$$('#app .bar').slice(0,3),h:'Everything in one file, or tick the cases you want and make one PDF of them.'},
 {t:'Search',p:'#home',e:one('#nav a[data-r=search]'),h:'Finds a word in the cases, the history and the examination together. Several words: all of them must be there.'},
 ...COMMON.map(s=>({...s,p:'#home'})),{...END,p:'#home'}],
images:()=>[
 {t:'A picture and its card',p:'read',e:one('#grid .card','.bar'),h:'Every picture that can come in the exam. Under it: what you see, the diagnosis, the key point, and links to the sheet and the slides. <b>Tap the picture</b> to make it bigger.'},
 {t:'Where the picture is from',p:'read',e:()=>$('#grid .card .tag')&&$$('.tag',$('#grid .card')),h:'The lecture, and the source: <b>Slides</b>, <b>Said in lecture</b> (mentioned but not shown), or <b>Outside</b>. A red <b>Stressed</b> means the lecture stressed it.'},
 {t:'One lecture',p:'read',e:one('#fl'),h:'Choose a lecture to see only its pictures. Pictures load when you reach them, and the ones you choose come first, so it also works on a slow connection.'},
 {t:'Search',p:'read',e:one('#fq'),h:'Type a diagnosis, a sign or any word: placenta, snowstorm, forceps.'},
 {t:'Choose the source',p:'read',e:()=>[$('#ft'),$('#fs').closest('label')],h:'Only pictures from the slides, for example, or only what was <b>stressed in the lecture</b>.'},
 {t:'Flashcards',p:'flash',e:()=>[$('[data-m=flash]'),$('#one .card')],h:'You see the picture alone. Say what it is, then press <b>Show answer</b>. Words on the picture that give the answer away stay covered until then.'},
 {t:'Questions',p:'quiz',e:()=>[$('[data-m=quiz]'),$('#one .opts')],h:'Choose the diagnosis from four answers. Your answers are saved, and in your account if you sign in.'},
 {t:'After you answer',p:'done',e:one('#one .opts'),h:'Green is the right answer, and the explanation opens under it. This is only an example: it is not counted in your answers.'},
 {t:'What is left, and what was wrong',p:'read',e:one('#fa'),h:'After you solve some questions, choose <b>Not answered yet</b> or <b>Answered wrong</b> to see only those.'},
 {t:'PDF',p:'read',e:one('#pdfb'),h:'Makes a file of the pictures you filtered: a study sheet, a quiz without the names, or both. Choose one lecture first, so the file is not too big.'},
 ...COMMON.map(s=>({...s,p:'read'})),{...END,p:'read'}],
guide:()=>[
 {t:'الشجرة',p:'home',e:()=>$$('#tree .node').slice(0,2),h:'هاي هي الميجر كله، مرتّب بالتسلسل اللي بتحتاجه. ابدأ من الأول وانزل فرع فرع، وبآخر كل صفحة سهم للفرع اللي بعده.'},
 {t:'الإشعارات',p:'home',e:one('.nbox'),h:'كل إشي جديد على الموقع بينزل هون بتاريخه. نفس الإشي من الجرس فوق، والرقم عليه يعني في جديد ما شفته.'},
 {t:'جدول مجموعتي',p:'groups',e:one('#gp'),h:'اكبس رقم مجموعتك: بيطلعلك مستشفاك كل أسبوع، وشفتك، ومحاضرات الخميس.'},
 {t:'فهرس المحاضرات',p:'lectures',e:()=>$('#q').closest('.tools'),h:'دوّر على محاضرة بالاسم أو باسم الدكتور، أو شوف بس التوليد أو النسائية أو الأثقل.'},
 {t:'بطاقة المحاضرة',p:'lectures',e:()=>$('#lecwrap .lec'),h:'النجوم بتحكيلك قديش المحاضرة ثقيلة. وعلامة 📘 يعني إلها شيت من موقعنا. اكبس عليها بتفتح كل ملفاتها.'},
 {t:'كل ملفات المحاضرة',p:'drawer',wait:380,e:()=>[$('#drawer .pill.p-must')&&$('#drawer .pill.p-must').parentElement,$('#drawer .pill.p-ws')&&$('#drawer .pill.p-ws').parentElement],h:'<b>إجباري</b>: السلايدات، وأسئلة الدكتور، وكويز السنوات. تحتهم <b>شيت الموقع</b> فيه كل مصادر المحاضرة بمكان واحد، وبعده التسجيل والتفريغ والملخصات. كل رابط بيفتح الملف نفسه.'},
 {t:'موقع الدراسة',p:'lectures',e:()=>[$('#obglearn h3'),$('#obglearn p')],h:'كل المحاضرات مشروحة، وبتقدر تعلّم وتكتب عليها، وتحل أسئلة السنوات جنب الشرح. هو كمان فيه علامة <b>?</b> بتشرحه.'},
 {t:'أي مصدر أدرس؟',p:'resources',e:()=>[$('#r-ws .hd')],h:'هون كل مصدر: إجباري ولا تكميلي، وشو بيغني عن شو. والشيتات مقسمة حسب الدكتور، وفي كبسة بتنزّلهم كلهم مرة وحدة.'},
 {t:'سوّي لي خطة',p:'myplan',e:one('#pgen'),h:'جاوب كم سؤال: كيف بتدرس، شو هدفك، ومن أي أسبوع بدك تبلش. الموقع بيوزّع المحاضرات على الأسابيع، وبعدها بتغيّر فيها زي ما بدك.'},
 {t:'أو ركّبها بإيدك',p:'myplan',e:one('#ppal'),h:'هون المحاضرات والمراجعات قطع جاهزة، وبتقدر تكتب مهمة خاصة فيك. كل قطعة بتنحط بالأسبوع اللي بتختاره.'},
 {t:'بطاقة بالخطة',p:'plancard',e:()=>$('#pboard .pc'),h:()=>'علّم ✓ على كل خطوة خلصتها، والسهم ↗ بيفتح ملفها. بتقدر تكتب ملاحظة، أو تنقل البطاقة لأسبوع ثاني من القائمة اللي تحتها'+(touch?'.':'، أو تسحبها بالماوس.')+(DEMO?' (هاي بطاقة مثال، مش رح تنضاف لخطتك.)':'')},
 {t:'شو ناقصك؟',p:'plancard',e:one('#phints .phint'),h:'الموقع بينبهك: محاضرة مش بالخطة، أو خطوات فاتت أسابيعها. كبسة وحدة بتوزعهم، وإذا ما عجبك في تراجع.'},
 {t:'احفظ خطتك أو انقلها',p:'myplan',e:()=>['#plink','#pbak','#ppdf'].map(x=>$(x)),h:'خطتك بتنحفظ لحالها. إذا مسجل دخول بتلاقيها على كل أجهزتك. وبدون حساب بتقدر تنقلها برابط أو ملف، أو تنزّلها PDF.'},
 {t:'السنوات',p:'soon',e:()=>$('#obgbank .hd'),h:'بنك الأسئلة فيه كل أسئلة السنوات مشروحة، وتحته بنك الصور والأورال. هدول مصدرك للسنوات، والباقي ملفات خام لمين بده يرجعلها.'},
 {t:'مجرّبات الطلاب',p:'recalls',e:()=>$('#v-recalls details summary'),h:'أسئلة الميني أوسكي اللي كتبها طلاب الدفعة بعد امتحانهم. اكبس على المحطة بتفتح أسئلتها.'},
 {t:'صندوق الملاحظات',p:'home',e:one('.bar [data-fb]'),h:'لقيت غلط، أو رابط خربان، أو عندك اقتراح؟ اكتبه هون. مجهول بالكامل، وبتقدر ترفق صورة أو ملف.'},
 {t:'الصوت',p:'home',e:one('#snd'),h:'بتطفي صوت الكبسات أو بتشغّله.'},
 ...COMMON,END]};

/* ================= showing a page for a step, and putting the student's page back ================= */
let DEMO=false,kept=null;
function pickWords(p){if(!p)return;const w=document.createTreeWalker(p,4);let n;while(n=w.nextNode()){const m=/\b[A-Za-z]{4,}(?:\s+[A-Za-z]+){1,2}/.exec(n.nodeValue);if(m){const r=document.createRange();r.setStart(n,m.index);r.setEnd(n,m.index+m[0].length);const s=getSelection();s.removeAllRanges();s.addRange(r);return;}}}
const PAGE={
bank:{open(){},show(p){QB.tour(p);},close(){QB.tour(null);}},
oral:{open(){const a=$('#app');kept={h:location.hash,n:[...a.childNodes],r:($('#nav a.on')||{dataset:{}}).dataset.r};a.replaceChildren();},
 show(p){const c=C.find(x=>x.freq===1)||C[0],h={'#case':'#c:'+c.id,'#practise':'#p:'+c.id,'#station':'#x:'+(D.exam.stations.find(s=>s.do.length&&s.viva.length)||{}).id}[p]||p;history.replaceState(history.state,'',h);route();if(document.activeElement&&document.activeElement.tagName==='INPUT')document.activeElement.blur();},
 /* the same nodes come back, so ticks and typed answers of a case that was open are still there */
 close(stay){try{const x=JSON.parse(localStorage.getItem(KEY)||'{}');S=Object.assign({done:{},sel:{}},x);}catch(e){}FL=Object.assign({side:'',freq:'',L:'',q:'',oral:false},S.fl||{});HF=S.hf||'';if(stay)return;history.replaceState(history.state,'',kept.h||location.pathname+location.search);$('#app').replaceChildren(...kept.n);setNav(kept.r);}},
images:{open(){kept={mode,list,pos,score,n:[...$('#one').childNodes],g:$('#grid').className,o:$('#one').className,b:$$('[data-m]').map(b=>b.className)};},
 show(p){const c=C.find(x=>x.quiz&&x.leak&&x.b&&x.tier===1)||C.find(x=>x.quiz),m=p==='done'?'quiz':p;$$('[data-m]').forEach(b=>b.classList.toggle('on',b.dataset.m===m));
  if(p==='read'){$('#one').className='hide';$('#grid').className='';mode='read';return;}
  $('#grid').className='hide';$('#one').className='';mode=m;list=[c];pos=0;score=[0,0];show();if(p==='done'){$$('#one .opts button').forEach(b=>{if(b.textContent===c.dx)b.classList.add('ok');});$('#one .ans').classList.remove('hide');full($('#one .pic'),c);}},
 close(){rdA();mode=kept.mode;list=kept.list;pos=kept.pos;score=kept.score;$('#one').replaceChildren(...kept.n);$('#grid').className=kept.g;$('#one').className=kept.o;$$('[data-m]').forEach((b,i)=>b.className=kept.b[i]);}},
guide:{open(){closeLec();kept={v:($('.view.on')||{id:'v-home'}).id.slice(2),pal:$('#pal').classList.contains('on'),x:$('#pboard').scrollLeft};},
 show(p){const v={drawer:'lectures',plancard:'myplan'}[p]||p;if(drawer.classList.contains('on')){delete drawer.dataset.hp;closeLec();}
  if(!$('#v-'+v).classList.contains('on'))show(v);if(v==='lectures'&&!$('#lecwrap .lec')){filt='all';$('#q').value='';renderLecs();}
  if(p==='drawer'){drawer.dataset.hp='1';openLec(+$('#lecwrap .lec').dataset.i);}
  if(p==='plancard'&&!P.w.some(w=>w.length)){DEMO=true;P.w[0].push({t:'L',r:0,s:{ws:0,qb:0},n:''});renderPlan();}else if(p==='myplan'&&DEMO){DEMO=false;loadP();renderPlan();}},
 close(){if(drawer.classList.contains('on')){delete drawer.dataset.hp;closeLec();}if(DEMO||localStorage.getItem('obg-plan')){DEMO=false;loadP();renderPlan();}if(!$('#v-'+kept.v).classList.contains('on')){if(kept.v==='notifs'){location.reload();return;}show(kept.v);}$('#pal').classList.toggle('on',kept.pal);$('#pboard').scrollLeft=kept.x;}}}[SITE];

/* ================= the look ================= */
const L_='{--tb:#fffdfb;--ti:#2d1f2a;--tm:#6d5a68;--tl:#e6d8e0;--ta:#7b3f61;--ts:#f6ebf1}',D_='{--tb:#241b22;--ti:#f1e7ee;--tm:#bba9b5;--tl:#46363f;--ta:#dfa3c4;--ts:#35272f}',G=SITE==='bank'?['{--ta:#2E6B66;--ts:#DDEBE8;--tb:#fff;--ti:#1d2423;--tm:#5c6866;--tl:#dcdfdc}','{--ta:#7FC2BA;--ts:#1C302D;--tb:#1a2220;--ti:#e8eeec;--tm:#9fb0ad;--tl:#33413e}']:[L_,D_],A=':is(.trc,.trd,.trt)';
const st=document.createElement('style');st.textContent=`${A}${L_}${A}${G[0]}@media(prefers-color-scheme:dark){:root:not([data-theme=light]) ${A}${G[1]}}:root[data-theme=dark] ${A}${G[1]}
.trb i{font:700 15px/1 system-ui,sans-serif;font-style:normal}
.trx{position:fixed;inset:0;z-index:150}.trh{position:fixed;z-index:151;border-radius:12px;box-shadow:0 0 0 3px #ffd133,0 0 0 9999px rgba(18,12,18,.62);pointer-events:none;transition:all .22s}.trh.no{box-shadow:0 0 0 9999px rgba(18,12,18,.62)}
${A},${A} *{box-sizing:border-box}${A}{font-size:16px;line-height:1.5;color:var(--ti);background:var(--tb);text-align:start}
.trc{position:fixed;z-index:152;border-radius:16px;box-shadow:0 18px 50px rgba(0,0,0,.4);padding:16px 18px 14px;width:min(380px,calc(100vw - 20px));max-height:calc(100dvh - 20px);overflow:auto}
.trc h2,.trd h2{font-size:19.5px;line-height:1.35;margin:0 0 6px;padding-inline-end:34px;color:var(--ti)}.trc p{margin:0 0 9px;color:var(--ti)}.trc small{color:var(--tm);font-size:13.5px}
.trw{display:flex;gap:8px;margin-top:12px;flex-wrap:wrap}.trc .trw{justify-content:space-between;flex-wrap:nowrap}
${A} button{font:600 15px/1.2 inherit;font-family:inherit;border:1px solid var(--tl);background:none;color:var(--ta);border-radius:11px;padding:10px 15px;min-height:42px;cursor:pointer}${A} button.p{background:var(--ta);border-color:var(--ta);color:var(--tb)}${A} button:disabled{opacity:.4;cursor:default}${A} :focus-visible{outline:2px solid var(--ta);outline-offset:2px}
${A} .x{position:absolute;inset-inline-end:8px;top:8px;border:0;padding:0;width:36px;height:36px;min-height:0;border-radius:50%;font-size:23px;line-height:1;color:var(--tm)}
.trm{position:fixed;inset:0;z-index:149;background:rgba(18,12,18,.5);display:grid;place-items:center;padding:14px}.trd{position:relative;border-radius:18px;padding:20px;width:min(470px,100%);max-height:calc(100dvh - 28px);overflow:auto;box-shadow:0 20px 60px rgba(20,5,15,.4)}.trd p{margin:0 0 12px;color:var(--tm)}
.trd ol{list-style:none;margin:15px 0 0;padding:0;border-top:1px solid var(--tl)}.trd li button{display:block;width:100%;text-align:start;border:0;border-bottom:1px solid var(--tl);border-radius:0;font-weight:400;color:var(--ti);padding:10px 4px}.trd li button:hover{background:var(--ts)}
.trt{position:absolute;z-index:60;width:236px;border:1px solid var(--tl);border-radius:14px;box-shadow:0 12px 34px rgba(30,10,25,.28);padding:12px 14px;font-size:15px}.trt .trw{margin-top:9px}.trt button{padding:7px 12px;min-height:36px;font-size:14px}
@media print{.trx,.trh,.trc,.trm,.trt,.trb{display:none!important}}`;document.head.appendChild(st);

/* ================= the tour ================= */
let S_,at=-1,cat,hole,card,tick,tok=0,y0=0,last=null;const el=h=>{const d=document.createElement('div');d.innerHTML=h;return d.firstElementChild;},dir=AR?'rtl':'ltr';
function menu(){tip(0);$('.trm')&&$('.trm').remove();const s=STEPS[SITE](),n=mem().n||0,go=n>0&&n<s.length-1,m=el(`<div class="trm noann" dir="${dir}"><div class="trd" role="dialog" aria-modal="true" aria-label="${W.h}"><button class="x" data-x aria-label="${W.x}">×</button><h2>${W.h}</h2><p>${W.p}</p><div class="trw"><button class="p" data-st="${go?n:0}">${go?W.c(n+1):W.go}</button>${go?`<button data-st="0">${W.again}</button>`:''}</div><ol>${s.slice(0,-1).map((x,i)=>`<li><button data-st="${i}">${i+1}. ${x.t}</button></li>`).join('')}</ol></div></div>`);
 m.onclick=e=>{const b=e.target.closest('[data-st]');if(b){m.remove();start(+b.dataset.st);}else if(e.target===m||e.target.closest('[data-x]'))m.remove();};document.body.appendChild(m);$('.p',m).focus();}
function start(i){if(cat)return;S_=STEPS[SITE]();y0=scrollY;last=null;PAGE.open();window.TOURING=true;cat=el('<div class="trx"></div>');hole=el('<div class="trh no"></div>');card=el(`<div class="trc noann" dir="${dir}" role="dialog" aria-label="${W.h}"></div>`);document.body.append(cat,hole,card);addEventListener('keydown',keys,true);show_(Math.min(i,S_.length-1));}
/* every key stays with the tour, so a letter cannot answer a question behind it */
function keys(e){if(e.ctrlKey||e.metaKey||e.altKey)return;const k=e.key;if(k==='Escape')end();else if(k===(AR?'ArrowLeft':'ArrowRight'))show_(at+1);else if(k===(AR?'ArrowRight':'ArrowLeft')){if(at>0)show_(at-1);}else if(k==='Tab'){const b=$$('button:not(:disabled)',card),i=b.indexOf(document.activeElement);b[(i+(e.shiftKey?-1:1)+b.length)%b.length].focus();}else if(k==='Enter'||k===' '){e.stopPropagation();return;}else if(/^(Arrow|Page|Home|End)/.test(k)===false&&k.length>1)return;e.preventDefault();e.stopPropagation();}
async function show_(i){if(i>=S_.length){note({n:0,seen:1});end();return;}const my=++tok,s=S_[i];clearInterval(tick);at=i;note({n:i,seen:1});try{getSelection().removeAllRanges();}catch(e){}
 if(s.p!==last){last=s.p;try{PAGE.show(s.p);}catch(e){window.HUB&&HUB.report('guide',e,s.t);}}
 card.innerHTML=`<button class="x" data-q aria-label="${W.x}">×</button><small>${W.of(i+1,S_.length)}</small><h2>${s.t}</h2><p>${typeof s.h==='function'?s.h():s.h}</p><div class="trw"><button data-p ${i?'':'disabled'}>${W.back}</button><button data-q>${W.leave}</button><button class="p" data-n>${i===S_.length-1?W.fin:W.next}</button></div>`;
 $('[data-n]',card).onclick=()=>show_(at+1);$('[data-p]',card).onclick=()=>show_(at-1);$$('[data-q]',card).forEach(b=>b.onclick=()=>end());$('[data-n]',card).focus({preventScroll:true});
 let g=null;for(let k=0;k<25;k++){try{g=s.e();}catch(e){g=null;}if(typeof g==='function'||[].concat(g).some(x=>x&&vis(x)))break;await new Promise(r=>setTimeout(r,60));if(my!==tok)return;}
 const fn=typeof g==='function'?g:null,E=fn?[]:[].concat(g).filter(x=>x&&vis(x));if(!fn&&!E.length&&window.HUB)HUB.report('guide',Error('nothing to point at'),SITE+' '+s.t);
 const bars=$$('.bar,.topbar,#nav,nav').filter(b=>getComputedStyle(b).position==='sticky'),fixed=x=>{for(let n=x;n&&n!==document.body;n=n.parentElement){const p=getComputedStyle(n).position;if(p==='fixed'||p==='sticky')return true;}return false;};
 const R=()=>(fn?fn():E.map(x=>x.getBoundingClientRect())).filter(r=>r&&r.width);
 if(E.length&&!fixed(E[0])){const pc=E[0].closest('.pboard');if(pc)E[0].scrollIntoView({block:'nearest',inline:'center',behavior:'instant'});const r=R(),t=Math.min(...r.map(x=>x.top)),b=Math.max(...r.map(x=>x.bottom)),top=Math.max(0,...bars.filter(vis).map(x=>x.offsetHeight))+14,h=card.offsetHeight+30,room=innerHeight-top;let to=b-t+h<room?top+(room-(b-t)-h)/2:top;scrollTo({top:scrollY+t-to,behavior:'instant'});}
 else if(E.length&&fixed(E[0])){const d=E[0].closest('.drawer');if(d)E[0].scrollIntoView({block:'start',behavior:'instant'});else if(E[0].closest('#nav'))E[0].scrollIntoView({block:'nearest',inline:'center',behavior:'instant'});else if(!fn)scrollTo({top:0,behavior:'instant'});}
 const lay=()=>{if(my!==tok||!card)return;const q=R(),H=innerHeight,V=document.documentElement.clientWidth,h=card.offsetHeight,w=card.offsetWidth;hole.classList.toggle('no',!q.length);if(!q.length){hole.style.cssText='left:50%;top:50%;width:0;height:0';card.style.left=(V-w)/2+'px';card.style.top=(H-h)/2+'px';return;}
  const l=Math.max(3,Math.min(...q.map(r=>r.left))-6),t=Math.max(3,Math.min(...q.map(r=>r.top))-6),r=Math.min(V-3,Math.max(...q.map(r=>r.right))+6),b=Math.min(H-3,Math.max(...q.map(r=>r.bottom))+6);hole.style.cssText=`left:${l}px;top:${t}px;width:${r-l}px;height:${b-t}px`;
  let x=Math.max(10,Math.min((l+r)/2-w/2,V-w-10)),y;if(b+12+h<H-6)y=b+12;else if(t-12-h>6)y=t-12-h;else if(r+12+w<V-6){x=r+12;y=Math.max(8,Math.min(t,H-h-8));}else if(l-12-w>6){x=l-12-w;y=Math.max(8,Math.min(t,H-h-8));}else y=t>H-b?8:H-h-8;card.style.left=x+'px';card.style.top=y+'px';};
 lay();setTimeout(lay,s.wait||60);setTimeout(lay,(s.wait||60)+280);tick=setInterval(lay,500);}
function end(gone){if(!cat)return;tok++;clearInterval(tick);removeEventListener('keydown',keys,true);[cat,hole,card].forEach(x=>x.remove());cat=null;try{getSelection().removeAllRanges();}catch(e){}
 try{PAGE.close(gone);}catch(e){window.HUB&&HUB.report('guide',e,'end');}window.TOURING=false;if(!gone){scrollTo({top:y0,behavior:'instant'});setTimeout(()=>{if(!cat&&Math.abs(scrollY-y0)>4)scrollTo({top:y0,behavior:'instant'});},120);}}
/* the phone's Back button leaves the tour too */
addEventListener('popstate',()=>end(true));
document.addEventListener('click',e=>{if(e.target.closest('[data-tour]'))menu();});
/* one small pointer on the first visit, never a forced tour */
function tip(on){$$('.trt').forEach(x=>x.remove());const b=$$('[data-tour]').find(vis);if(!on||!b)return;const r=b.getBoundingClientRect(),t=el(`<div class="trt noann" dir="${dir}">${W.tip}<div class="trw"><button class="p" data-y>${W.go}</button><button data-n>${W.no}</button></div></div>`);document.body.appendChild(t);t.style.top=r.bottom+scrollY+9+'px';t.style.left=Math.max(8,Math.min(r.left+r.width/2-118,document.documentElement.clientWidth-244))+'px';$('[data-y]',t).onclick=()=>{note({n:0,seen:1});menu();};$('[data-n]',t).onclick=()=>{note({n:0,seen:1});tip(0);};}
const label=()=>$$('[data-tour]').forEach(b=>{if(b.title)return;b.type='button';b.classList.add('trb');b.title=W.t;b.setAttribute('aria-label',W.t);});label();if($('#app'))new MutationObserver(label).observe($('#app'),{childList:true});
if(!mem().seen)setTimeout(()=>{const home=SITE==='guide'?$('#v-home.on'):SITE==='oral'?!location.hash||location.hash==='#home':!location.hash;if(home&&!cat&&!$('.trm,.hubd,.hubm,.hubn')&&scrollY<200)tip(1);},2500);
addEventListener('hashchange',()=>tip(0));addEventListener('scroll',()=>{if(scrollY>400)tip(0);},{passive:true});
window.TOUR={start,show:show_,end,menu,get n(){return STEPS[SITE]().length;},get at(){return at;}};
})();
