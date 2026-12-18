const fs=require('fs'),src=fs.readFileSync(process.argv[2]||'Assets/game.js','utf8');
eval(src.slice(0,src.lastIndexOf('const fresh=!load()'))+';('+test.toString()+')();})();');
function test(){
 const assert=require('assert/strict'),db=new Map(),localStorage=globalThis.localStorage={getItem:k=>db.get(k),setItem:(k,v)=>db.set(k,v)};
 globalThis.document={getElementById:()=>({})};globalThis.setTimeout=()=>0;
 let seed=32;Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 render=renderActivity=renderStats=toast=playCue=paintBagFired=scheduleBattle=()=>{};
 const sizes=[[5,4],[5,5],[6,5],[6,6],[7,6],[8,6],[9,6]];
 let combos=0;
 for(const [w,h] of sizes){
  newRun(true,'sword');const r=current();r.phase='merchant';r.gold=500;r.bagW=w;r.bagH=h;
  save();const legacy=JSON.parse(db.get(STORE_KEY));assert(validateSave(legacy));assert(load());assert.equal(capacity(),w*h);
  assert.equal(bagOffer().disabled,w*h===54);
  for(let id=0;id<FRAMES.length;id++){
   for(const opt of frameOptions(board(r).mask,id)){
    for(const at of opt.places){
     const loaded=state.run=clone(legacy.run);
     assert(attachFrame(loaded,id,opt.rot,at));assert(layoutIsValid(loaded.items));
     assert.equal(capacity(),w*h+at.length);assert.equal(loaded.gold,500-FRAMES[id].price);
     const data=JSON.parse(db.get(STORE_KEY));assert(validateSave(data));assert(load());assert.equal(current().bagMask,loaded.bagMask);combos++;
    }
   }
  }
 }
 console.log('OK legacy sizes',sizes.length,'placements',combos);
 for(let k=0;k<50;k++){
  newRun(true,SECTS[k%6].id);const r=current();r.phase='merchant';r.gold=300;
  while(capacity()<54){
   const ids=FRAMES.map((_,i)=>i).filter(i=>frameOptions(board(r).mask,i).length);
   const pick=a=>a[Math.floor(Math.random()*a.length)];
   const id=pick(ids),o=pick(frameOptions(board(r).mask,id));
   assert(attachFrame(r,id,o.rot,pick(o.places)));
   const plan=optimizeBagLayout(r.items,r);assert(plan.complete&&layoutIsValid(plan.items));
   assert.deepEqual(plan.items.map(i=>i.uid),r.items.map(i=>i.uid));
   const j=r.bagMask.indexOf('0');
   if(j>=0){const d=JSON.parse(db.get(STORE_KEY));Object.assign(d.run.items[0],{x:j%9,y:Math.floor(j/9)});assert(!validateSave(d));}
  }
  assert.equal(capacity(),54);assert.equal(r.report.spent,300-r.gold);
 }
 console.log('OK 50 mixed bags to 54 cells');
}
