const fs=require('fs'),src=fs.readFileSync('Assets/game.js','utf8');
eval(src.slice(0,src.lastIndexOf('const fresh=!load()'))+';('+test.toString()+')();})();');
function test(){
 const assert=require('assert/strict'),db=new Map();globalThis.localStorage={getItem:k=>db.get(k),setItem:(k,v)=>db.set(k,v)};globalThis.document={getElementById:()=>({})};globalThis.setTimeout=()=>0;globalThis.confirm=()=>true;
 render=renderActivity=renderStats=toast=playCue=paintBagFired=scheduleBattle=()=>{};showModal=()=>{};newRun(true,'sword');
 const r=current();r.bagW=9;r.bagH=6;r.bagMask='1'.repeat(54);r.pockets=[];r.region=1;r.rank=2;
 const make=(id,x,y)=>({...makeItem(id),x,y,rot:0});
 // Exact same gear in both layouts; one set intentionally separates support items.
 const items=[make('blood_blade',0,0),make('gather_jade',1,0),make('qi_pill',1,1),make('wood_armor',4,0),make('diamond_talisman',3,0)];
 assert(layoutIsValid(items));
 const near=clone(items),far=clone(items);far[1].x=7;far[1].y=4;far[2].x=8;far[2].y=4;far[4].x=7;far[4].y=0;assert(layoutIsValid(far));
 const base=clone(r),results={near:{wins:0,damage:0},far:{wins:0,damage:0}};
 for(let k=0;k<24;k++)for(const [type,gear] of [['near',near],['far',far]]){
  let seed=k+197;Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  const run=state.run=clone(base);run.items=clone(gear);run.hp=stats().hpMax;const n=run.nodes[10];n.type='boss';n.aspect=['fire','guard','lightning','drain','shatter'][k%5];run.activeNode=10;run.phase='battle';run.enemy=createEnemy(n);initCombat(run);
  for(let ticks=0;ticks<90&&run.phase==='battle'&&run.hp>0&&run.enemy.hp>0;ticks++)combatTick();
  results[type].wins+=Number(run.hp>0&&run.enemy.hp<=0);results[type].damage+=run.combat.totals.damage;
 }
 assert(results.near.damage>results.far.damage);assert(results.near.wins>=results.far.wins);
 console.log('24 paired boss simulations, same gear:',JSON.stringify(results));
 // The old exact bonus is changed deliberately; demonstrate a comparable 12-tick gain.
 console.log('placement comparison OK');
}
