const fs=require('fs'),src=fs.readFileSync('Assets/game.js','utf8');
globalThis.location={search:'?daily='+new Date(Date.now()+7*3600000).toISOString().slice(0,10)};
eval(src.slice(0,src.lastIndexOf('const fresh=!load()'))+';('+test.toString()+')();})();');
function test(){
 const assert=require('assert/strict'),db=new Map([[NORMAL_STORE_KEY,'unmodified']]);globalThis.localStorage={getItem:k=>db.get(k),setItem:(k,v)=>db.set(k,v)};globalThis.document={getElementById:()=>({})};globalThis.setTimeout=()=>0;globalThis.confirm=()=>true;
 render=renderActivity=renderStats=toast=playCue=paintBagFired=scheduleBattle=()=>{};showModal=()=>{};
 assert(DAILY_DATE);const freshMeta=clone(state.meta);
 function start(){state.meta=clone(freshMeta);state.run=null;dailyRng=dailySeed(DAILY_DATE);dailyInitializing=true;nextDifficulty='normal';nextAscension=0;newRun(true,dailyHero(DAILY_DATE));dailyInitializing=false;return current();}
 let r=start();const map=JSON.stringify(r.nodes),gear=r.items.map(i=>i.id);assert.equal(r.sectId,dailyHero(DAILY_DATE));assert.equal(r.difficulty,'normal');assert.equal(db.get(NORMAL_STORE_KEY),'unmodified');
 r=start();assert.equal(JSON.stringify(r.nodes),map);assert.deepEqual(r.items.map(i=>i.id),gear);save();const sample=gameRandom();assert(load());assert.equal(gameRandom(),sample);
 r=current();newRun(true,'sword');assert.equal(current(),r);state.meta.dao=100;upgrade('atk');assert.equal(metaLv('atk'),0);assert.equal(dailyResult().finished,false);r.phase='defeat';assert(dailyResult().finished);assert.equal(dailyResult().steps,0);assert.equal(db.get(NORMAL_STORE_KEY),'unmodified');
 console.log('OK daily fixed hero/seed, isolated save, RNG resume, no restart or skill unlock, defeat result');
}
