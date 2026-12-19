const fs=require('fs'),src=fs.readFileSync('Assets/game.js','utf8');
eval(src.slice(0,src.lastIndexOf('const fresh=!load()'))+';('+test.toString()+')();})();');
function test(){
 const assert=require('assert/strict'),db=new Map();globalThis.localStorage={getItem:k=>db.get(k),setItem:(k,v)=>db.set(k,v)};globalThis.document={getElementById:()=>({})};globalThis.setTimeout=()=>0;globalThis.confirm=()=>true;
 render=renderActivity=renderStats=toast=playCue=paintBagFired=scheduleBattle=()=>{};showModal=()=>{};
 let seed=80;Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 const seen=new Set(),plans=new Set();let hidden=0;
 for(let i=0;i<500;i++){newRun(true,'sword');let r=current(),plan=r.nodes[0].campaign;assert(validCampaign(plan));plans.add(plan.join('/'));for(let ch=1;ch<=4;ch++){if(ch>1){r.region=ch;r.nodes=makeMap(ch,r.nodes);}assert.deepEqual(r.nodes[0].campaign,plan);seen.add(r.nodes[0].regionId);assert.equal(storyAct(r).name,regionName(r));assert(fs.existsSync(landScene(r)));assert.equal(threatStars(r.nodes[10]),5);for(const n of r.nodes.filter(n=>n.hiddenBoss)){hidden++;assert.equal(threatStars(n),6);assert.equal(n.type,'elite');assert(createEnemy(n).maxHp>createEnemy(r.nodes[10]).maxHp);assert(r.nodes.some(x=>x.depth===n.depth&&x.id!==n.id));}}}
 assert.equal(seen.size,10);assert.equal(plans.size,36);assert(hidden>0);let r;do{newRun(true,'sword');r=current();r.region=2;r.nodes=makeMap(2,r.nodes);}while(!r.nodes.some(n=>n.hiddenBoss));
 const n=r.nodes.find(n=>n.hiddenBoss);r.currentNode=r.activeNode=n.id;const path=[n.id];while(path[0]!==0)path.unshift(edges(r).find(([a,b])=>b===path[0])[0]);r.visited=path;r.completed=path.slice(0,-1);for(const id of path){r.nodes[id].visited=true;r.nodes[id].completed=id!==n.id;}r.phase='battle';r.enemy=createEnemy(n);initCombat(r);r.enemy.hp=0;const g=r.gold;finishBattle(true);assert.equal(r.phase,'reward');assert(r.eliteRelicDrop);assert(r.gold>=g+25);assert.equal(storyRecovered(r).size,0);save();assert(load());assert(current().nodes.some(x=>x.hiddenBoss));assert.equal(current().phase,'reward');
 newRun(true,'sword');r=current();delete r.nodes[0].campaign;delete r.nodes[0].regionId;r.phase='victory';advanceInner();assert.deepEqual(current().nodes[0].campaign,['ho-tay','bien-dong','phong-chau','dam-giao-long']);
 console.log('OK 500 campaigns, 10 regions, 36 plans, '+hidden+' hidden encounters; hidden reward, old-save continuity');
}
