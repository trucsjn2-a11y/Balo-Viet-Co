const fs=require('fs'),src=fs.readFileSync(process.argv[2]||'Assets/game.js','utf8');
eval(src.slice(0,src.lastIndexOf('const fresh=!load()'))+';('+test.toString()+')();})();');
function test(){
 const assert=require('assert/strict'),db=new Map(),localStorage=globalThis.localStorage={getItem:k=>db.get(k),setItem:(k,v)=>db.set(k,v)};
 globalThis.document={getElementById:()=>({})};globalThis.setTimeout=()=>0;
 let seed=32;Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 render=renderActivity=renderStats=toast=playCue=paintBagFired=scheduleBattle=()=>{};
 globalThis.confirm=()=>true;showModal=()=>{};newRun(true,'sword');
 const base=clone(current());
 function setup(x,items=['feng_sword','gather_jade'],gifts=[],hero='sword'){
 Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);const r=state.run=clone(base);r.gifts=gifts;r.sectId=hero;r.sect=sectFor(hero).name;
 r.items=items.map((id,i)=>({...makeItem(id),uid:"item"+i,x:i?x:0,y:0}));
 r.phase='battle';r.activeNode=r.currentNode=1;r.visited=[0,1];r.nodes[1].type='battle';r.nodes[1].enemyIndex=0;r.nodes[1].visited=true;
 r.enemy={...createEnemy(r.nodes[1]),maxHp:999,hp:999,atk:1,art:'wolf',def:0};initCombat(r);
 Math.random=()=>.81;return r;
 }
 function trial(x,gifts=[]){const r=setup(x,undefined,gifts);for(let i=0;i<12;i++)combatTick();return r.combat.totals.damage}
 const near=trial(1),far=trial(4);assert(near>far);console.log({near,far});
 assert(trial(1,['bow'])>near);assert(trial(1,['bamboo'])>near);assert(trial(1,['drum'])>near);
 let r=setup(1,['fire_talisman','fire_talisman'],['betel','lamp'],'fire');
 const q=linkedSkill(r.items[0]);assert.equal(q.cost,1);assert.equal(q.burn,6);
 for(let i=0;i<4;i++)combatTick();assert(r.combat.bonusLog['Rồng thức']>0);
 r=setup(1,undefined,['shell','rice']);assert.equal(r.combat.shield,15);
 for(let i=0;i<3;i++)combatTick();assert(r.combat.bonusLog['Mai Rùa Vàng']>0);
 for(const [a,b,k,v] of [['earth_seal','wood_armor','shield',8],['spring_pill','bronze_cauldron','heal',9],['venom_gem','qi_pill','enemyPoison',3],['fire_talisman','sword_manual','burn',3],['feng_sword','blue_bird','pierce',.25]]){
 const z=setup(1,[a,b]);const skill=linkedSkill(z.items[0]);z.items[1].x=4;assert.equal(skill[k],(linkedSkill(z.items[0])[k]||0)+v,a);
 }
 r=setup(1);r.phase='reward';r.rewardOptions=['qi_pill'];const offered=offerGifts(r);assert.equal(offered.length,3);takeGift(offered[0]);takeGift(offered[1]);assert.equal(r.gifts.length,1);
 save();assert(load());r=current();assert(carries(r,offered[0]));r.phase='reward';assert.equal(offerGifts(r).length,0);r.region++;assert(!offerGifts(r).includes(offered[0]));
 Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);newRun(true,'sword');assert(!current().gifts?.length);
 console.log('OK links, 7 gifts, reward limits, save and reset');
}
