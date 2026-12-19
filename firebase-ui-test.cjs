const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const src=fs.readFileSync('Assets/online.js','utf8').replaceAll('import(sdk+','load(sdk+');
function harness({config=true,protocol='https:',daily=false}={}){
 class E{
 constructor(tag){this.tag=tag;this.children=[];this.textContent='';this.open=false;this.value='';}
 append(...a){this.children.push(...a);}replaceChildren(...a){this.children=a;}setAttribute(){}showModal(){this.open=true;}close(){this.open=false;}addEventListener(k,f){this[k]=f;}
 }
 const d=new E('dialog'),button=new E('button'),docs=new Map(),auth={currentUser:null,authStateReady:async()=>{}},m={};
 const snap=ref=>({exists:()=>docs.has(ref),data:()=>docs.get(ref)});
 let restored=null,popup=0,logout=0,confirmResult=true,changeDuringTx=false;
 Object.assign(m,{initializeApp:()=>({}),getAuth:()=>auth,getFirestore:()=>({}),GoogleAuthProvider:class{setCustomParameters(){}},signInWithPopup:async()=>{popup++;auth.currentUser={uid:'A',displayName:'Tester'}},signOut:async()=>{logout++;auth.currentUser=null},doc:(_, ...p)=>p.join('/'),collection:(_, ...p)=>p.join('/'),orderBy:()=>null,limit:()=>null,query:x=>x,getDocFromServer:async r=>snap(r),getDocsFromServer:async()=>({empty:true,docs:[]}),serverTimestamp:()=>({stamp:1}),runTransaction:async(_,fn)=>{if(changeDuringTx){docs.set('dauThiengSaves/A',{revision:99,payload:'{"valid":true}'});changeDuringTx=false;}await fn({get:async r=>snap(r),set:(r,v)=>docs.set(r,v)});}});
 const date=new Date(Date.now()+7*3600000).toISOString().slice(0,10);
 const game={dailyDate:daily?date:null,saveData:()=>({valid:true}),validate:d=>!!d?.valid,restore:d=>{restored=d;return true;},dailyResult:()=>({date,finished:true,hero:'sword',cleared:4,steps:28})};
 const ctx={window:{DauThiengBeta:game,DAU_THIENG_FIREBASE_CONFIG:config?{apiKey:'key',authDomain:'domain',projectId:'project',appId:'app'}:{}},document:{getElementById:id=>id==='beta-dialog'?d:button,createElement:t=>new E(t)},location:{protocol},TextEncoder,confirm:()=>confirmResult,load:async()=>m};
 vm.runInNewContext(src,ctx);
 const nodes=()=>{const a=[];function rec(x){a.push(x);x.children.forEach(rec)}rec(d);return a;};
 return {button,d,docs,auth,find:label=>nodes().find(x=>x.textContent===label),txt:()=>nodes().map(x=>x.textContent).join(' '),input:()=>nodes().find(x=>x.tag==='input'),restored:()=>restored,popup:()=>popup,logout:()=>logout,cancel:()=>{confirmResult=false},conflict:()=>{changeDuringTx=true}};
}
(async()=>{
 let a=harness({config:false});await a.button.click();assert.match(a.txt(),/chưa được kết nối Firebase/);
 a=harness({protocol:'file:'});await a.button.click();assert.match(a.txt(),/offline/);
 a=harness();await a.button.click();await a.find('Đăng nhập bằng Google').onclick();assert.equal(a.popup(),1);
 await a.find('Lưu lên mây').onclick();assert.equal(a.docs.get('dauThiengSaves/A').revision,1);
 await a.find('Tải bản lưu').onclick();assert.equal(a.restored().valid,true);
 a.conflict();await a.find('Lưu lên mây').onclick();assert.match(a.txt(),/vừa thay đổi/);assert.equal(a.docs.get('dauThiengSaves/A').revision,99);
 a.cancel();await a.find('Lưu lên mây').onclick();assert.equal(a.docs.get('dauThiengSaves/A').revision,99);
 await a.find('Đăng xuất').onclick();assert.equal(a.logout(),1);assert(a.find('Đăng nhập bằng Google'));
 a=harness({daily:true});await a.button.click();await a.find('Đăng nhập bằng Google').onclick();assert(!a.find('Lưu lên mây'));a.input().value='Hero';await a.find('Gửi kết quả').onclick();assert.equal(a.docs.size,1);
 a.input().value='Hero';await a.find('Gửi kết quả').onclick();assert.match(a.txt(),/đã gửi kết quả/);assert.equal(a.docs.size,1);
 console.log('PASS: offline, missing config, mocked Google popup, private save/load, conflict, cancel, logout, daily submission, duplicate');
})().catch(e=>{console.error(e);process.exit(1);});
