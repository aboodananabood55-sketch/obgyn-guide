/* Past pregnancies: every question. Own file, loaded after data.js. */
window.PG={
W:[['When, and where?','Year, hospital.'],['Weeks?','Term or preterm: which week, not which month.'],['Went into labour how?','By itself or induced. How many hours.'],['Way out?','Vaginal, forceps or ventouse, or caesarean. !Why the caesarean?'],['Weight, and the baby?','Boy or girl, weight, intensive care, anomalies, breastfeeding, alive and well now?'],['What went wrong?','Before the birth, during it, after it.'],['Well afterwards?','Bleeding, fever, clot, mood. How long in hospital?']],
S:[
{id:'open',t:'Before the first pregnancy',sub:'Count first, then open them one by one.',q:[
 ['How many times have you been pregnant, with every pregnancy, also the ones that did not continue?','','Gives gravida. Women often forget to count a miscarriage or an ectopic.'],
 ['How many did you give birth to after 24 weeks, alive or not?','','Gives para. Twins are one. A stillbirth after 24 weeks counts.'],
 ['How many are alive today?','A child died: when, how old, and of what?','An inherited disease, a birth injury or infection can come back.'],
 ['Are all the pregnancies from the same husband?','','Matters for rhesus disease and for inherited disease.','X'],
 ['Were you or your husband told about any disease in the family, or are you relatives?','','Thalassaemia, sickle cell, metabolic disease.','X']]},
{id:'con',t:'1 · Getting pregnant',sub:'Ask it for each pregnancy.',q:[
 ['Was it planned? How long did it take?','More than a year: what was done?','Subfertility may explain an older mother or a treated pregnancy.','M'],
 ['Did it come by itself, or with tablets, injections or in-vitro fertilisation (IVF)?','How many embryos were put back?','Treatment: more twins, and a higher risk of a low placenta.'],
 ['One baby or more?','One placenta or two? How were they born?','Twins raise nearly every risk.','M'],
 ['How long was the gap after the birth before it?','','Short gaps (a baby every year) raise the risks. The advice is 24 months between pregnancies.'],
 ['Did you take folic acid? Any other drug?','Which drug, and in which weeks?','Epilepsy drugs, warfarin, tablets for pressure or acne: think of anomalies.','M']]},
{id:'t1',t:'2 · First trimester (weeks 1–13)',sub:'In this pregnancy, during the first three months, was there…',q:[
 ['Bleeding or pain?','How much? Was a heartbeat seen? Did you stay in hospital? Any injection of anti-D?','Threatened miscarriage. A rhesus-negative woman may have needed anti-D.'],
 ['Vomiting so bad that you were admitted?','Weight loss? Drips?','Hyperemesis. Also think of twins or a mole.'],
 ['An early scan? Did it change your date?','','Shows whether "preterm" or "post-term" was true, or a wrong date.'],
 ['High pressure or sugar found at the first visit?','Did it stay after the birth?','Before 20 weeks it is chronic, not from the pregnancy.'],
 ['Fever, rash, or contact with a sick child?','','Infections that can harm the baby.'],
 ['Did you have your first visit and tests?','Blood group, haemoglobin, hepatitis B, urine?','An unbooked pregnancy is a high-risk one.']]},
{id:'t2',t:'3 · Second trimester (weeks 14–27)',sub:'From the fourth to the sixth month, was there…',q:[
 ['Bleeding, or water coming out?','At which week? What happened then?','Late miscarriage, early rupture of membranes.'],
 ['A stitch in the cervix, or a short cervix on the scan?','Which week was it put in and taken out?','Weak cervix: painless loss in the second trimester.'],
 ['The detailed scan at 18–22 weeks: was it normal?','What was found? Was it true after the birth?','Anomalies, and where the placenta was.'],
 ['The sugar test at 24–28 weeks?','Diet, tablets or insulin? Was it checked after the birth?','Gestational diabetes comes back, and becomes type 2 later.'],
 ['High pressure after 20 weeks?','From which week? Tablets? Protein in the urine?','The earlier it came, the more important it is now.'],
 ['Infections of the urine?','A kidney infection? Admission?','They bring early labour.'],
 ['When did you feel the baby move?','','About 18–20 weeks; earlier after the first pregnancy.']]},
{id:'t3',t:'4 · Third trimester (week 28 to the birth)',sub:'In the last three months, was there…',q:[
 ['Bleeding?','With pain or without? Was the placenta low? Blood transfusion?','Painless: placenta praevia. Painful: abruption. Both come back.'],
 ['High pressure, headache, blurred vision, swelling, pain under the ribs, or a fit?','Magnesium? Intensive care? Was the birth earlier because of it?','Pre-eclampsia or eclampsia.'],
 ['Was the baby small, or did he stop growing? Or very large?','Little or much water on the scan?','Growth restriction, or diabetes.'],
 ['Did he move less?','What was done?','Reduced movements can come before a death.'],
 ['Itching of the hands and feet, without a rash?','Bile acids? Birth earlier?','Cholestasis of pregnancy.'],
 ['Water before the labour?','Which week? How many hours or days until the birth? Fever?','Rupture of membranes, infection.'],
 ['Contractions before 37 weeks?','Did they stop with treatment? Injections for the lungs of the baby?','Preterm labour.'],
 ['A swollen leg, or sudden breathlessness?','A clot? Injections of heparin, and for how long?','A previous clot is the strongest risk for another.'],
 ['Did you pass your date?','By how many days? Was labour started for you?','Going past the date tends to happen again.'],
 ['Were you admitted at any time? Why, and for how long?','','She may forget the name of the disease, but not the admission.']]},
{id:'lab',t:'5 · Labour and birth',sub:'Now the day of the birth.',q:[
 ['Which year, and which hospital?','At home, or on the way?','You may need the notes, above all for a caesarean.'],
 ['At how many weeks?','Before 37: did labour start by itself, or did the doctors deliver you? Why?','A preterm birth by itself is a strong risk. A birth advised for high pressure is a different story.'],
 ['Did labour start by itself?','Induced: why, and with what?',''],
 ['How many hours was it? And the pushing?','','Very long: disproportion or weak contractions. Very short: it can happen again, so she comes early.','M'],
 ['How was he born: vaginal, forceps, ventouse, or caesarean?','Why was the instrument or the operation used?','The reason decides what is possible now.'],
 ['Was he head first?','','Breech or transverse.'],
 ['Were his shoulders stuck?','Injury to his arm? His weight?','Shoulder dystocia can come back.','X'],
 ['An episiotomy, or a tear?','Did it reach the back passage? Control of wind and stool now?','A severe tear changes the plan for the next birth.','X'],
 ['Epidural or general anaesthesia? Any problem with it?','','Tell the anaesthetist.','X'],
 ['Fever in labour? Was the water green?','','Infection, meconium.']]},
{id:'cs',t:'6 · If it was a caesarean',sub:'The part that every doctor checks.',q:[
 ['How many caesareans, and when was the last?','','Each one raises the risk of a low placenta: 2.2 times after one, 4.1 after two, 22.4 after three.'],
 ['WHY was it done?','Planned, or an emergency? How far had labour gone?','Breech or fetal distress may not come back. A contracted pelvis stays.'],
 ['At which week?','','A very early caesarean may have a cut in the upper part, because the lower segment has not formed.'],
 ['Did anybody tell you that you must not give birth vaginally again?','Do you have the operation report?','Classical (upper) cut: rupture about 5%, against 0.5% for a low cut. Never labour.'],
 ['Problems in it: much bleeding, blood transfusion, injury to the bladder, long stay?','','Adhesions, a harder next operation.'],
 ['Was the wound infected?','','Think of diabetes and obesity.'],
 ['Did you give birth vaginally after it?','','The best sign for another vaginal birth: the scar and the pelvis were tested.'],
 ['Any other operation on the uterus: fibroid removal, curettage?','','Another scar, or a damaged lining: rupture and placenta accreta.']]},
{id:'baby',t:'7 · The baby',sub:'For each baby. For twins, ask for each of them.',q:[
 ['Boy or girl? What was the weight?','','Below 2.5 kg: early or small. 4.5 kg or more: think of diabetes.'],
 ['Did he cry at once?','Did he need oxygen or a tube?','Asphyxia.','M'],
 ['Did he go to intensive care?','Why, and for how many days?','Early birth, infection, low sugar, breathing.'],
 ['Yellow in the first day? Light treatment, or a blood exchange?','Your blood group and his?','Rhesus or other antibodies: each pregnancy is worse.'],
 ['Infection in the first week?','Group B streptococcus?','If yes: antibiotics in every labour from now on.'],
 ['Any anomaly?','Which one? Were chromosomes tested?','Folic acid 5 mg after a spinal defect; detailed scan.'],
 ['How was he fed, and for how long?','Why did you stop?','Breast problems, and no milk after a great bleeding (Sheehan).'],
 ['Is he alive and well today? Does he walk and talk like the others?','If he died: when and why? Was there a post-mortem?','Ask it gently.']]},
{id:'post',t:'8 · After the birth (six weeks)',sub:'Most students forget this part.',q:[
 ['Did you bleed much?','Blood? Balloon, operation? Was the placenta removed by hand? In the first day, or later?','Postpartum haemorrhage: be ready this time.'],
 ['Fever?','From the uterus, wound, urine or breast? How was it treated?','Infection after the birth.'],
 ['High pressure or a fit after the birth?','','Pre-eclampsia can begin after the birth.'],
 ['A clot in the leg or lung?','','Heparin plan for this pregnancy.'],
 ['Breathlessness or a weak heart in the last month, or in the months after?','Is it normal now?','Peripartum cardiomyopathy comes back.'],
 ['Were you sad for more than two weeks? Did you need treatment?','Thoughts of harm? Admission?','Depression before is the strongest risk for it now. Ask also about bipolar disorder.'],
 ['Leaking of urine or stool, or something coming down?','','Pelvic floor.'],
 ['How long did you stay in hospital? Did you come back?','','A long stay means that something happened.'],
 ['Which contraception after it, and why did you stop?','','Links to the gynaecological history.']]},
{id:'loss',t:'9 · Every "plus": a pregnancy that ended early',sub:'Miscarriage, ectopic, molar, termination. Ask gently, and one by one.',q:[
 ['At which week did it end?','','First trimester: mostly chromosomes. Second trimester: cervix, uterus, antiphospholipid syndrome.'],
 ['Was a heartbeat seen before it stopped?','','A loss after 10 weeks with a normal fetus is a criterion of antiphospholipid syndrome.'],
 ['Did it start with bleeding and pain, or was it found on a scan? Or painless, with water first?','','Painless and late: a weak cervix.'],
 ['How was it treated: nothing, tablets, or curettage?','How many curettages? Fever, much bleeding, blood?','Curettage: adhesions, low placenta, accreta.'],
 ['Did you have two or more in a row?','Were you and your husband tested?','Recurrent loss: antiphospholipid antibodies, chromosomes, shape of the uterus.'],
 ['Was it outside the uterus?','Which side? Injection (methotrexate) or operation? Was the tube removed?','An ectopic can come back: early scan now.'],
 ['Was it a mole?','Was the hormone followed until zero? Chemotherapy?','It comes again in 2%, and 20% after two: early scan now.'],
 ['Did you get anti-D, if your group is negative?','','Prevents antibodies.'],
 ['Was a pregnancy ended? Why?','For a disease of the baby or of yours?','Ask it alone with her, without judgement.','X']]},
{id:'still',t:'10 · If a baby died in the uterus or after the birth',sub:'Say first: "I am sorry. May I ask you about it?" Use his name if she does.',q:[
 ['At which week? Did he stop moving before?','','The next pregnancy is watched closely from before this week.'],
 ['Was it before the labour or during it?','','Before: often the placenta. During: lack of oxygen, blocked labour, rupture.'],
 ['Was a cause found? Were the placenta or the baby examined?','Blood tests on you?','Growth restriction, diabetes, pressure, cholestasis, infection, clotting.'],
 ['How was he born?','','Vaginal in most.'],
 ['How are you with it now? Who helps you?','','Fear and depression in this pregnancy.']]},
{id:'all',t:'11 · Now look at all of them together',sub:'This is what turns a list into an answer.',q:[
 ['What came more than once?','','Repeated preterm births, repeated losses, repeated high pressure.'],
 ['Is it getting worse each time?','','Rhesus disease, number of scars.'],
 ['Do the weights go up?','','Diabetes that nobody found.'],
 ['When was the last birth?','','Short gap, or more than ten years: both raise risk.','X'],
 ['Which problem is still there today?','','Pressure, sugar, sadness, a weak scar.'],
 ['What would you have wanted to be different last time?','','Her fear tells you what to plan.','X']]}],
C:[
{id:'c1',t:'This pregnancy: first trimester',q:[['How did you know? When was the first scan?','','Dates and place of the pregnancy.'],['Planned? By itself or with treatment?','','Twins, support.'],['Bleeding, pain, vomiting?','','Miscarriage, ectopic, mole, hyperemesis.'],['Folic acid? Drugs in these weeks? Vaccines, X-ray, fever, rash, cats?','','Harm to the baby.'],['The booking visit: where, and were the tests normal?','','Blood count, group, urine and culture, hepatitis B, sugar.']]},
{id:'c2',t:'This pregnancy: second trimester',q:[['Detailed scan at 18–22 weeks: baby and placenta?','','Anomaly, low placenta.'],['When did you first feel him?','','About 18–20 weeks.'],['Sugar test at 24–28 weeks?','','Gestational diabetes.'],['Pressure at each visit?','','Before 20 weeks it is chronic.'],['Water, blood, pain, burning urine?','','Early rupture or labour, infection.'],['Anti-D at 28 weeks, if your group is negative?','','']]},
{id:'c3',t:'This pregnancy: third trimester',q:[['Does he move? How many times today? Any change?','','Ask it to everybody. Some doctors want the number: at least 10 a day.'],['The four questions: pain? water? blood? movements?','','Labour, rupture, haemorrhage, fetal wellbeing. Always right to ask.'],['Headache, vision, pain under the ribs, swelling of the face?','','Pre-eclampsia.'],['Itching of the hands and feet?','','Cholestasis.'],['The last scan: head down? placenta? weight? water?','','The plan for the birth.'],['Admissions in this pregnancy? Injections for the lungs?','',''],['What did they tell you about the way of birth?','','Above all after a caesarean.']]}],
Y:[
['Preterm birth','The week. By itself or advised? A stitch? Infection?','The strongest risk for another. The week of the last one predicts the next. Length of the cervix, urine culture, stop smoking.','ptl'],
['Pre-eclampsia or eclampsia','From which week? Fits? How early was the birth?','Aspirin 75–150 mg from 12 weeks, before week 16. Pressure and urine at every visit.','htn'],
['Gestational diabetes','Insulin? Test after the birth?','Test early, and if normal again at 24–28 weeks.','dm'],
['A baby of 4.5 kg or more','Sugar tested? Shoulders stuck? Tear?','Glucose test. Weight on the scan before the birth.','dm'],
['A caesarean','Reason, week, type of cut, problems, vaginal birth before or after','Site of the placenta. Trial of labour, or a planned caesarean. Continuous heart trace in labour. No labour after a classical cut.','prevcs'],
['Placenta praevia','How many caesareans? Hysterectomy discussed?','About 10 times more. Find the placenta early; think of accreta.','aph'],
['Placental abruption','Cause: pressure, trauma, smoking?','4.4% after one, 19–25% after two. The strongest risk is a previous one.','aph'],
['Bleeding after the birth','How much, what was done, placenta by hand?','Correct anaemia now, drip and blood ready, active third stage.','pph'],
['A small baby','Smoking, pressure, tests of the placenta?','Aspirin 150 mg at night from 11–16 weeks, growth scans, Doppler.','fgr'],
['A baby who died in the uterus','Week, cause, tests','About 5 times more. Growth scans and an earlier birth.','iufd'],
['A yellow baby, or an exchange','Blood groups, anti-D given?','Antibodies in her blood now. Each pregnancy is worse and earlier.','rh'],
['Itching with high bile acids','Birth at which week?','Comes back in more than 90%. Liver tests from the first visit.','itch'],
['A clot','In pregnancy, on the pill, or without a cause? Tests?','Heparin, and 6 weeks after the birth.','vte'],
['A weak heart around the birth','Is the last echo normal?','It comes back: cardiologist before the pregnancy continues.','cardiac'],
['A baby ill with group B streptococcus','','Antibiotics in every labour, no test needed.','infx'],
['Two or more losses in a row','Weeks, heartbeat, tests of both','Antiphospholipid antibodies twice, 12 weeks apart. Aspirin and heparin.','miscarriage'],
['An ectopic','Side, tube removed?','Early scan to see where it is.','ectopic'],
['A mole','hCG followed to zero?','Early scan now.','gtd'],
['Depression after the birth','Treatment? Bipolar disorder?','The strongest risk. Ask at each visit, plan the first weeks.','puerp'],
['Passed her date','Induced?','Happens again in about 25%. Fix the date early.','postdate']],
B:{
aph:'Caesareans and their number, praevia or abruption before, curettage, high pressure.',
pph:'Bleeding after an earlier birth, placenta by hand, number of births, caesareans.',
ptl:'Each birth: term or preterm? By itself? Late losses, a stitch, short gaps.',
prom:'Water before labour before? Preterm birth? Surgery on the cervix?',
htn:'Pressure in which pregnancy, from which week, fits, a small baby, the same husband?',
dm:'Large babies, sugar in pregnancy, stillbirth without a cause, anomalies.',
fgr:'Weights of all the babies, a stillbirth, pressure, smoking.',
iufd:'An earlier death, small babies, diabetes, repeated losses.',
prevcs:'For each caesarean: why, which week, which cut, problems. A vaginal birth before or after it?',
postdate:'Passed the date before? A caesarean before? Weights?',
labour:'Number of births and how long each labour was; caesarean; bleeding after.',
abnlab:'Way of each birth, weights, a caesarean for disproportion.',
emerg:'Shoulders stuck, large babies, a scar on the uterus.',
avd:'A vaginal birth before? Instruments before, and why?',
fwb:'A stillbirth, a small baby, bleeding, pressure.',
abdpain:'Caesarean (scar rupture), preterm birth, abruption, ectopic.',
booking:'All of it. The first visit decides if she is high-risk.',
twins:'Twins before, treatment, preterm birth, caesarean.',
rh:'Yellow babies, exchange, hydrops, anti-D after every event.',
vte:'A clot in or after a pregnancy, repeated losses, caesareans.',
itch:'Itching in an earlier pregnancy, itching on the pill, stillbirth.',
cardiac:'Breathlessness around an earlier birth; how she tolerated labour.',
resp:'What asthma did in the earlier pregnancies.',
epi:'Fits in earlier pregnancies, the drug then, anomalies.',
infx:'A baby ill in the first week, herpes, stillbirth, deaf or blind child.',
nvp:'The same vomiting before, twins, a mole.',
uti:'Kidney infection in a pregnancy, preterm birth.',
puerp:'Low mood after an earlier birth, bipolar disorder, wound or uterus infection.',
miscarriage:'Number of losses, in a row, weeks, heartbeat, curettage.',
ectopic:'An ectopic before, tubal surgery, caesarean, how long to conceive.',
gtd:'A mole before, and how it was followed.'},
G:{stem:'Salma is 34, gravida 5 para 3+1, 30 weeks now. She came for a routine visit. The examiner says: "Take her past obstetric history."',
q:[['She says: "The first was in 2017, a normal birth." What else do you ask?',['Weeks: 39. Labour by itself, 14 hours','Boy, 3.2 kg, breastfed for a year, well now','After the birth: heavy bleeding, 2 units of blood','The placenta was removed by hand in theatre','Fever: no. Mood: good']],
['"The second was a caesarean in 2019." What do you ask?',['WHY: very high pressure and headache, magnesium given','Week: 33. She did not go into labour: the doctors delivered her','Cut: low, as the report says. No problems in the operation','Girl, 1.5 kg, 3 weeks in intensive care, well now','Pressure became normal after 6 weeks']],
['"In 2020 I lost one." What do you ask?',['Week: 9. A heartbeat was never seen','Bleeding first, then a curettage','One curettage, no fever, no blood given','Only one loss, so not recurrent','Her group is A positive: anti-D not needed']],
['"The last was in 2022." What do you ask?',['Planned caesarean at 38 weeks because he was breech','Sugar in pregnancy, treated with insulin. She never had the test after the birth','Boy, 4.6 kg, low sugar for one day in intensive care','Sad for 3 months after the birth. Nobody asked, and she took no treatment','Contraception: progestogen pill for a year']],
['Now put them together. What are the risks in this pregnancy?',['Two caesareans, a curettage and a placenta removed by hand: where is the placenta? Think of praevia and accreta','Pre-eclampsia at 33 weeks: did she get aspirin? Pressure and urine today','Diabetes, 4.6 kg, no test after: was she tested early, and again at 24–28 weeks?','Bleeding after the first birth: haemoglobin now, blood ready for the birth','Low mood: ask today, plan the weeks after','Way of birth after two caesareans: a senior decision, early']]],
say:'"Salma is a 34-year-old gravida 5 para 3+1 at 30 weeks. Para 1 was a term vaginal birth in 2017, a boy of 3.2 kg, with a postpartum haemorrhage: manual removal of the placenta and 2 units of blood. Para 2 was an emergency lower segment caesarean at 33 weeks in 2019 for severe pre-eclampsia, a girl of 1.5 kg, three weeks in intensive care, well now. In 2020 she had a miscarriage at 9 weeks with a curettage. Para 3 was a planned caesarean at 38 weeks in 2022 for breech, a boy of 4.6 kg, with gestational diabetes on insulin and low mood for three months. So today I want to know the site of the placenta, her pressure, her sugar and her haemoglobin."'},
V:[['Why must you ask the reason for the caesarean?','A reason that stays (contracted pelvis) means another caesarean. A reason that may not come back (breech, fetal distress) allows a trial of vaginal birth.'],
['Why ask "term or preterm" for every birth?','A preterm birth is the strongest risk for another one, and its week predicts the next.'],
['She delivered at 33 weeks because of pre-eclampsia. Is it a risk for preterm labour?','It was the decision of the doctors, not labour by itself. The risk that you follow is pre-eclampsia. She can deliver early again if it comes back.'],
['Which past history makes you look for the placenta first?','Caesareans (more with each one), praevia before, curettage, fibroid removal, placenta removed by hand.'],
['Which past history needs aspirin?','Pre-eclampsia before, a small baby from the placenta, antiphospholipid syndrome (with heparin).'],
['How do you say it to the examiner?','In order, para 1, para 2, para 3, then each "plus". For each one: year, weeks, way of birth and why, baby, problems. End with what it means today.'],
['Is this part needed in a first pregnancy?','No. Say "primigravida" and go on. In every other woman it is needed.'],
['Where do you put the caesarean: past obstetric or past surgical?','The details in the past obstetric history. Some doctors want it also in the surgical history, in order of time. Say it in both, in one word the second time.']]
};
(function(){
const D=window.PG,TAG={M:'',X:'<span class="pgx" title="Standard practice, not in the slides">extra</span>'};
const all=[...D.S,...D.C],N=a=>a.reduce((n,s)=>n+s.q.length,0);
const st=()=>{S.pq=S.pq||{};return S.pq};
const qh=(s,i,r)=>`<label class="pgq"><input type="checkbox" data-pq="${s.id}-${i}" ${st()[s.id+'-'+i]?'checked':''}><span><b>${esc(r[0])}</b>${r[3]?TAG[r[3]]||'':''}${r[1]?`<span class="pgy"><i>Then</i> ${esc(r[1])}</span>`:''}${r[2]?`<span class="pgw"><i>Why</i> ${esc(r[2])}</span>`:''}</span></label>`;
const sec=(s,o)=>`<details class="card pgs" id="pg-${s.id}" ${o?'open':''}><summary><span><b>${esc(s.t)}</b><small>${s.q.length} questions</small></span></summary>${s.sub?`<div class="sub">${esc(s.sub)}</div>`:''}${s.q.map((r,i)=>qh(s,i,r)).join('')}</details>`;
const TB=[['','Every question'],['now','This pregnancy'],['yes','If she says yes'],['case','By case'],['go','Practise']];
const head=(t)=>`<div class="card"><div class="sub"><a href="#history">← History</a></div><h2>Past pregnancies: every question</h2><p class="sub">Each pregnancy from start to end, by trimester. Then what each answer changes today.</p><div class="pgt">${TB.map(([k,n])=>`<a href="#preg${k?':'+k:''}" class="${t===k?'on':''}">${n}</a>`).join('')}</div></div>`;
const wire=()=>app.querySelectorAll('[data-pq]').forEach(e=>e.onchange=()=>{const p=st();if(e.checked)p[e.dataset.pq]=1;else delete p[e.dataset.pq];save()});
const bar=a=>`<div class="bar noprint"><button class="btn" id="pgo">Open all</button><button class="btn" id="pgc">Clear ticks</button><a class="btn" target="_blank" href="pdf/OBGYN-Past-Pregnancies-Questions.pdf">PDF and form to fill</a></div>`;
const wbar=(ids)=>{const o=$('#pgo');o.onclick=()=>{const d=[...app.querySelectorAll('.pgs')],op=d.some(x=>!x.open);d.forEach(x=>x.open=op);o.textContent=op?'Close all':'Open all'};$('#pgc').onclick=()=>{const p=st();ids.forEach(s=>s.q.forEach((r,i)=>delete p[s.id+'-'+i]));save();app.querySelectorAll('[data-pq]').forEach(e=>e.checked=false)}};
window.pregPage=function(t,a){setNav('history');t=t||'';
 if(t==='now'){app.innerHTML=head(t)+`<div class="card"><p>Ask what happened from the first month until today. Stop at the week where she is now.</p>${bar()}</div>`+D.C.map(s=>sec(s,1)).join('');wire();wbar(D.C);$('#pgo').textContent='Close all'}
 else if(t==='yes')app.innerHTML=head(t)+`<div class="card"><h3>She says yes. What next?</h3><p class="sub">Ask the middle column. The last one is what it changes in this pregnancy.</p>${D.Y.map(r=>`<div class="pgr"><b>${esc(r[0])}</b>${r[1]?`<span class="pgy"><i>Ask</i> ${esc(r[1])}</span>`:''}<span class="pgw"><i>Now</i> ${esc(r[2])}</span>${byId[r[3]]?`<a href="#c:${r[3]}">Case: ${esc(byId[r[3]].t)}</a>`:''}</div>`).join('')}</div>`;
 else if(t==='case')app.innerHTML=head(t)+`<div class="card"><h3>What to bring from the past, for each case</h3><p class="sub">You have few minutes in the oral. These are the questions that matter most for the complaint.</p>${Object.entries(D.B).filter(([k])=>byId[k]).map(([k,v])=>`<div class="pgr"><a href="#c:${k}"><b>${esc(byId[k].t)}</b></a><span>${esc(v)}</span></div>`).join('')}</div>`;
 else if(t==='go'){const G=D.G;app.innerHTML=head(t)+`<div class="card"><h3>A patient with a long story</h3><div class="box open"><b class="h">Examiner</b>${esc(G.stem)}</div><p class="sub">Say your questions aloud. Then reveal what she answers, and tick what you asked for.</p>${G.q.map(q=>`<div class="stage"><div class="q">${esc(q[0])}</div><button class="btn rv">Reveal</button><div class="ans"><div class="chk">${q[1].map(x=>`<label><input type="checkbox">${esc(x)}</label>`).join('')}</div></div></div>`).join('')}
  <div class="stage"><div class="q">Now present her to the examiner.</div><button class="btn rv">Reveal</button><div class="ans"><div class="say">${esc(G.say)}</div></div></div><div class="bar"><button class="btn pri" id="fin">Finish and save score</button><span id="sc" class="sub"></span></div></div>
  <div class="card"><h3>What the examiner asks</h3>${D.V.map(v=>`<details><summary>${esc(v[0])}</summary><div style="margin-top:6px">${esc(v[1])}</div></details>`).join('')}</div>`;
  app.querySelectorAll('.rv').forEach(b=>b.onclick=()=>{b.nextElementSibling.classList.add('show');b.remove()});
  $('#fin').onclick=()=>{const c=[...app.querySelectorAll('.chk input')],sc=Math.round(c.filter(x=>x.checked).length/c.length*100);S.done['pobs']={s:sc,t:Date.now()};save();$('#sc').textContent=`Score ${sc}%, saved.`}}
 else{app.innerHTML=head('')+`<div class="card"><h3>The short version: seven W's for each pregnancy</h3><p class="sub">No time? Ask these seven, for every pregnancy, in the order para 1, para 2, para 3.</p><ol class="pgl">${D.W.map(w=>`<li><b>${esc(w[0])}</b> ${esc(w[1]).replace(/!(.*)$/,'<strong>$1</strong>')}</li>`).join('')}</ol><div class="say"><b>SAY</b> "Now I would like to go through your pregnancies one by one, from the first. Some questions may be about a sad time. Tell me if you want to stop."</div></div>
  <div class="card"><h3>The full version: ${N(D.S)} questions</h3><p class="sub">Open a part. Tick what you asked; the ticks stay on this device.</p>${bar()}<div class="chips">${D.S.map(s=>`<a href="#preg" data-j="${s.id}">${esc(s.t)}</a>`).join('')}</div></div>${D.S.map((s,i)=>sec(s,i===0)).join('')}
  <div class="card"><h3>Sources</h3><p class="sub">The lecture on obstetric history and the lectures on each disease; what the doctors asked for in the teaching sessions; Macleod's Clinical Examination, 15th edition, pages 254–258 (Box 11.9). Questions marked "extra" are standard practice and are not in the slides. The seven W's are our own memory aid.</p></div>`;
  wire();wbar(D.S);const jump=id=>{const e=document.getElementById('pg-'+id);if(e){e.open=true;e.scrollIntoView({block:'start'})}};
  app.querySelectorAll('[data-j]').forEach(x=>x.onclick=e=>{e.preventDefault();jump(x.dataset.j)});if(a&&a.length){scrollTo(0,0);setTimeout(()=>jump(a),60);return}}
 scrollTo(0,0)};
window.pregIndex=()=>[...D.S,...D.C].map(s=>({g:'History',t:'Past pregnancies: '+s.t,tag:'Obstetric',h:D.C.includes(s)?'#preg:now':'#preg:q:'+s.id,a:'pg-'+s.id,x:s.q.map(r=>r.slice(0,3).join(' ')).join(' · ')})).concat(D.Y.map(r=>({g:'History',t:'Before: '+r[0],tag:'What it changes now',h:'#preg:yes',x:r[1]+' · '+r[2]})));
})();
