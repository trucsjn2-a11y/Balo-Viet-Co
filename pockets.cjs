const fs=require('fs'),src=fs.readFileSync(process.argv[2]||'Assets/game.js','utf8');
eval(src.slice(0,src.lastIndexOf('const fresh=!load()'))+';('+test.toString()+')();})();');
function test(){
 const assert=require('assert/strict'),db=new Map(),localStorage=globalThis.localStorage={getItem:k=>db.get(k),setItem:(k,v)=>db.set(k,v)};
 globalThis.document={getElementById:()=>({})};globalThis.setTimeout=()=>0;
 let seed=32;Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 render=renderActivity=renderStats=toast=playCue=paintBagFired=scheduleBattle=()=>{};
 showModal=()=>{};newRun(true,'sword');let r=current();r.phase='merchant';r.gold=200;
 const base=clone(r);const freq=Array(12).fill(0);
 for(let n=0;n<1000;n++){
  const stock=rollPockets(r);assert([3,4].includes(stock.length));assert.equal(new Set(stock.map(o=>o.kind)).size,stock.length);
  assert.equal(stock[0].kind,0);for(const o of stock){freq[o.kind]++;assert(frameOptions(board(r).mask,o.shape).length);}
 }
 assert(freq.every(v=>v>0));console.log('1000 shops',freq);
 const ids=['qi_pill','feng_sword','blood_ring','spring_pill','diamond_talisman','fire_talisman','blue_bird','fire_talisman','ice_manual','feng_sword','qi_pill','feng_sword'];
 for(const t of POCKETS){
  r=state.run=clone(base);r.items=[];
  const shape=t.shapes.includes(0)?0:t.shapes[0],o={kind:t.kind,shape,sold:false};
  r.pocketShop=[o,...POCKETS.filter(v=>v.kind!==t.kind).slice(0,2).map(v=>({kind:v.kind,shape:v.shapes[0],sold:false}))];
  const opt=frameOptions(board(r).mask,shape)[0],at=opt.places[0];
  assert(buyPocket(r,0,opt.rot,at));assert(!buyPocket(r,0,opt.rot,at));assert.equal(r.gold,200-pocketPrice(o));
  const it=makeItem(ids[t.kind]);r.items=[it];let ok=false;
  for(let rot=0;rot<4&&!ok;rot++)for(const i of at){Object.assign(it,{rot,x:i%9,y:Math.floor(i/9)});if(canPlace(it,it.x,it.y)&&itemPocket(r,it)){ok=true;break;}}
  assert(ok);const q=linkedSkill(it);assert.equal(!!pocketEffect(r,it),t.kind!==0);
  if(t.kind===1)assert(q.damage>linkedSkill({...it,x:3,y:2},r.items,r).damage);
  if(t.kind===2)assert(energyBudget().natural>1);
  if(t.kind===3)assert.equal(q.heal,38);
  if(t.kind===4)assert(q.shield>ACTIVE[it.id].shield);
  if(t.kind===5)assert.equal(q.cost,1);
  if(t.kind===6)assert.equal(q.cd,2.4);
  if(t.kind===7)assert.equal(q.burnDamage,6);
  if(t.kind===8)assert.equal(q.stun,2);
  if(t.kind===9){const k={};assert.equal(Array.from({length:10},()=>pocketDelay(k,q)).reduce((a,b)=>a+b),18)}
  if(t.kind===10)assert.equal(pocketWinnings(r,15),18);
  if(t.kind===11){assert.equal(stats().qi,3);assert.equal(q.cd,1.8);assert(q.damage>10);}
  save();const snap=JSON.parse(db.get(STORE_KEY));assert(validateSave(snap));assert(load());assert.deepEqual(current().pocketShop,r.pocketShop);
  assert.deepEqual(current().pockets,r.pockets);assert.equal(pocketEffect(current(),current().items[0]),pocketEffect(r,it));
  const original=clone(current().pocketShop);shopService('refresh');assert.deepEqual(current().pocketShop,original);
  snap.run.pockets[0].cells[0]=999;assert(!validateSave(snap));
 }
 r=state.run=clone(base);r.items=[];
 for(const cells of [[0,1,9,10],[18,19,27,28]]){
  r.pocketShop=[{kind:1,shape:0,sold:false},{kind:0,shape:1,sold:false},{kind:2,shape:0,sold:false}];
  assert(buyPocket(r,0,0,cells));
 }
 const blade=makeItem('feng_sword');r.items=[blade];assert(pocketEffect(r,blade));blade.y=1;assert(!itemPocket(r,blade));assert(!pocketEffect(r,blade));blade.y=2;assert(pocketEffect(r,blade));
 // Check actual combat timing and payment against the ordinary pocket.
 function simulate(kind,item){
  const r=state.run=clone(base);r.phase='merchant';r.items=[];
  r.pocketShop=[{kind,shape:0,sold:false},{kind:9,shape:0,sold:false},{kind:3,shape:0,sold:false}];
  assert(buyPocket(r,0,0,[0,1,9,10]));
  const it=makeItem(item);r.items=[it];r.activeNode=1;r.currentNode=1;r.visited=[0,1];
  r.nodes[1].type='battle';r.nodes[1].enemyIndex=0;r.phase='battle';r.enemy=createEnemy(r.nodes[1]);r.enemy.hp=r.enemy.maxHp=9999;
  r.enemy.atk=1;r.hp=stats().hpMax;initCombat(r);r.combat.energy=1;
  for(let i=0;i<3;i++)combatTick();
  const energy=r.combat.energy,damage=r.combat.totals.damage;
  const before=r.gold;r.enemy.hp=0;finishBattle(true);const loot=r.gold-before;
  finishBattle(true);assert.equal(r.gold,before+loot);return {energy,damage,loot};
 }
 assert.equal(simulate(2,'blood_ring').energy,simulate(0,'blood_ring').energy+1);
 assert.equal(simulate(10,'blood_ring').loot,simulate(0,'blood_ring').loot+3);
 const orig=Math.random;Math.random=()=>.7;
 assert.equal(simulate(7,'fire_talisman').damage,simulate(0,'fire_talisman').damage+2);
 Math.random=orig;
 console.log('OK 12 kinds, transactions, save, cooldowns, adjacent identical pockets');
}
