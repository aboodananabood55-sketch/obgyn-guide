// Gemini explanations through Firebase AI Logic. No Gemini key here: requests are signed by App Check for this domain only.
import{initializeApp}from'https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js';
import{initializeAppCheck,ReCaptchaEnterpriseProvider}from'https://www.gstatic.com/firebasejs/13.5.1/firebase-app-check.js';
import{getAI,getGenerativeModel,GoogleAIBackend}from'https://www.gstatic.com/firebasejs/13.5.1/firebase-ai.js';
const app=initializeApp(window.OGFB,'ai');
initializeAppCheck(app,{provider:new ReCaptchaEnterpriseProvider('6Lfhck4uAAAAAKAnoJklnGIo5MhIVGXQRwddUaqS'),isTokenAutoRefreshEnabled:false});
const ai=getAI(app,{backend:new GoogleAIBackend()});
const M=['gemini-3.5-flash-lite','gemini-3.8-flash'].map(model=>getGenerativeModel(ai,{model,generationConfig:{responseMimeType:'application/json',temperature:.2}}));
export async function define(w,ctx){
 const p=`You explain terms to a fifth-year medical student on an obstetrics and gynaecology rotation.\nTerm: "${w}"\nIt appears in: "${ctx}"\nReply ONLY with JSON: {"definition": one or two short plain sentences saying what it is in this medical context, "usage": one short sentence saying where or when it is used, "example": one short example sentence}. Write abbreviations in full.`;
 let err;for(const m of M){try{const t=(await m.generateContent(p)).response.text().trim().replace(/^```(json)?|```$/g,'');const j=JSON.parse(t);if(j&&j.definition)return j;}catch(e){err=e;}}
 throw err;}
