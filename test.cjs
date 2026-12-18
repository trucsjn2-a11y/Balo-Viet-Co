const fs=require('fs'),src=fs.readFileSync(process.argv[2]||'Assets/game.js','utf8');
eval(src.slice(0,src.lastIndexOf('const fresh=!load()'))+';('+test.toString()+')();})();');
function test(){
 const assert=require('assert/strict'),db=new Map(),localStorage=globalThis.localStorage={getItem:k=>db.get(k),setItem:(k,v)=>db.set(k,v)};
 globalThis.document={getElementById:()=>({})};globalThis.setTimeout=()=>0;
 let seed=32;Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 render=renderActivity=renderStats=toast=playCue=paintBagFired=scheduleBattle=()=>{};
 const persist=save;showModal=(t,b,a)=>a[1].onClick();globalThis.confirm=()=>true;
 for(const s of SECTS){
 showModal=(t,b,a)=>a[1].onClick();save=persist;newRun(true,s.id);let r=current();console.log(s.name,fusionLinks().length);
 const start=clone(r);save=()=>{};
 for(const type of ['first','late','rival','boss']){
 let wins=0,hp=0,time=0;
 for(let i=0;i<150;i++){
 r=state.run=clone(start);r.nodes=makeMap();let n=r.nodes[type==='boss'?10:type==='late'?8:1];
 if(type==='first'||type==='late'){n.type='battle';n.enemyIndex=i%BEAST_ENEMIES.length}
 r.activeNode=n.id;r.phase='battle';r.enemy=type==='rival'?rivalEnemy(r.rivals[i%6]):createEnemy(n);initCombat(r);
 while(r.hp>0&&r.enemy.hp>0&&r.combat.t<180)combatTick();
 assert(Number.isFinite(r.hp+r.enemy.hp));wins+=+(r.hp>0&&r.enemy.hp<=0);hp+=Math.max(0,r.hp);time+=r.combat.t
 }
 console.log(type,wins,Math.round(hp/150),Math.round(time/150))
 }
 showModal=(t,b,a)=>a[1].onClick();save=persist;newRun(true,s.id);
 let run=current();assert(validateSave(JSON.parse(db.get(STORE_KEY))));
 assert.equal(run.items.length,3);assert.equal(fusionLinks().length,0);
 for(const item of run.items){state.selected=item.uid;rotateItem();assert(layoutIsValid(run.items));}
 run.phase='merchant';run.shop=rollShop();const before=clone(run.shop),money=run.gold,spent=run.report.spent;
 buyShop(0);buyShop(1);assert(state.pending);assert(load());run=current();
 assert.equal(run.gold,money-before[0].price);cancelPending();cancelPending();assert.equal(run.gold,money);assert.equal(run.report.spent,spent);assert.deepEqual(run.shop,before);
 buyShop(0);placePending(-1,0);assert(state.pending);autoPack();assert.equal(run.items.length,4);assert(load());assert.equal(current().items.length,4);
 db.set(STORE_KEY,'{');assert(load());assert.equal(current().items.length,4);
 run=current();run.gold=10;run.phase="rest";run.activeNode=1;const cost0=run.report.spent;restChoice("stone");assert.equal(run.report.spent,cost0+6);
 assert.equal(bagW()*bagH(),20);assert(layoutIsValid(run.items));
 const origin=clone(run);run.phase='merchant';run.gold=100;
 for(const [id,f] of FRAMES.entries()){
  run=state.run=clone(origin);run.phase='merchant';run.gold=100;
  const base=board(run),opts=frameOptions(base.mask,id);assert(opts.length);
  for(const {rot,places} of opts)for(const at of places){
   run=state.run=clone(origin);run.phase='merchant';run.gold=100;
   const before=clone(run.items),spent0=run.report.spent;
   assert(attachFrame(run,id,rot,at));assert.equal(run.gold,100-f.price);
   assert.equal(run.report.spent,spent0+f.price);assert.equal(capacity(),20+at.length);
   assert.deepEqual(run.items,before.map(i=>({...i,x:i.x+base.dx,y:i.y+base.dy})));
   assert(!attachFrame(run,id,rot,at));assert.equal(run.gold,100-f.price);
   assert(validateSave(JSON.parse(db.get(STORE_KEY))));assert(load());run=current();assert(layoutIsValid(run.items));
   assert.equal(capacity(),20+at.length);
   const voidAt=run.bagMask.indexOf('0');assert(!canPlace(makeItem('qi_pill'),voidAt%9,Math.floor(voidAt/9)));
  }
 }
 run=state.run=clone(origin);run.phase='merchant';run.gold=500;
 assert(!attachFrame(run,5,0,[0]));
 while(capacity()<54){const at=framePlaces(board(run).mask,5,0)[0];assert(at);assert(attachFrame(run,5,0,at));}
 assert.equal(capacity(),54);assert(bagOffer().disabled);assert.equal(run.gold,398);
 for(const level of [1,2]){
 state.meta.skills.bag_start=level;newRun(true,s.id);assert.equal(current().items.length,3);assert.equal(bagW()*bagH(),level===1?25:30);assert.equal(fusionLinks().length,0)
 }
 state.meta.skills.bag_start=0;
 run=state.run=origin;run.items=Array.from({length:20},(_,i)=>({...makeItem('qi_pill'),x:i%5,y:Math.floor(i/5)}));assert(!firstFit(makeItem('qi_pill')));
 run.phase='merchant';run.shop=[{id:'qi_pill',price:3}];buyShop(0);autoPack();assert(state.pending);assert.equal(run.items.length,20);cancelPending();
 const pair=[{...makeItem('ancient_sword'),x:0,y:0},{...makeItem('thunder_talisman'),x:4,y:0}];run.items=clone(pair);
 let choices;showModal=(title,body,actions)=>{choices=actions};autoPack();assert.deepEqual(run.items,pair);assert(choices);choices[1].onClick();assert.equal(fusionLinks().length,1);
 run.items=[];for(const [x,id] of ['ancient_sword','thunder_talisman'].entries()){const a=makeItem(id);Object.assign(a,firstFit(a));run.items.push(a)}
 assert.equal(fusionLinks().length,1);assert.equal(fusionPreview().includes(itemDef('mythic_thunder_sword').name),known(0));state.selected=run.items[0].uid;toggleLockFuse();autoFuseAfterBattle(run);assert.equal(run.items.length,2);toggleLockFuse();autoFuseAfterBattle(run);assert.equal(run.items.length,1);assert(known(0));
 showModal=(t,b,a)=>a[1].onClick();save=()=>{};let won=0,final=0;
 for(let k=0;k<20;k++){
 seed=k+200; state.meta.dao=0;newRun(true,s.id);const r=current();initJourney(r);initRivals(r);state.selected=null;
 for(let step=0;step<60&&!['defeat','victory'].includes(r.phase);step++){
 if(state.pending){const pos=firstFit(state.pending);if(pos)placePending(pos.x,pos.y);else autoPack();if(state.pending){const type=state.pendingSource.type;cancelPending();if(type==="shop")leaveMerchant();if(["treasure","reward"].includes(type))resolveReward();}continue;}
 const n=nodeById(r.activeNode);
 switch(r.phase){
 case 'map':{breakthrough();const opts=r.nodes.filter(availableNode);enterNode((opts.find(v=>v.type==='merchant')||opts[0]).id);break}
 case 'rival':if(n.type==='boss')beginRival(r.rivals.find(a=>a.id===r.rivalChoice),true);else continueLocation(n);break;
 case 'finalboss':final++;
 case 'prepare':launchBattle();break;
 case 'battle':while(r.hp>0&&r.enemy.hp>0&&r.combat.t<180)combatTick();finishBattle(r.hp>0&&r.enemy.hp<=0);break;
 case 'event':chooseEvent(r.event.choices.findIndex(c=>(c.cost||0)<=r.gold&&r.hp+(c.hp||0)>0));break;
 case 'reward':if(r.eliteRelicDrop&&offerGifts(r).length)takeGift(offerGifts(r)[0]);else pickReward(r.rewardOptions[0]);break;
 case 'treasure':pickTreasure(r.rewardOptions[0]);break;
 case 'merchant':{if(capacity(r)===20&&r.gold>=14){
 const slot=pocketStock(r).findIndex(o=>!o.sold&&frameOptions(board(r).mask,o.shape).length&&pocketPrice(o)<=r.gold-8);
 if(slot>=0){const opt=frameOptions(board(r).mask,r.pocketShop[slot].shape)[0];assert(buyPocket(r,slot,opt.rot,opt.places[0]));}
 }const j=r.shop.findIndex(o=>o&&o.price<=r.gold-8);if(j>=0)buyShop(j);else leaveMerchant();break}
 case 'rest':restChoice('heal');break;
 case 'claimed':completeNode();break;
 default:throw Error(r.phase)
 }
 assert(layoutIsValid(r.items)&&r.gold>=0);
 }
 assert(['defeat','victory'].includes(r.phase),r.phase);won+=+(r.phase==='victory')
 }
 console.log('routes',final,won);
}
 save=persist;newRun(true,'sword');
 const rr=current();rr.phase='merchant';rr.items=[];rr.gold=0;
 const option=frameOptions(board(rr).mask,1)[0],where=option.places[0];
 assert(!attachFrame(rr,1,option.rot,where));rr.gold=35;
 assert(attachFrame(rr,1,option.rot,where));
 const f=makeItem('jade_flute'),t=makeItem('turtle_shell');
 f.x=2;f.y=1;rr.items.push(f);
 rr.items.push(t);Object.assign(t,{x:3,y:2});
 if(!layoutIsValid(rr.items)||!adjacent(f,t))Object.assign(t,{x:3,y:1});
 assert(layoutIsValid(rr.items));assert(adjacent(f,t));
 for(let y=0;y<6;y++)for(let x=0;x<9;x++){const filler=makeItem('qi_pill');if(canPlace(filler,x,y))rr.items.push({...filler,x,y,lockFuse:true});}
 assert.equal(occupied(rr.items).size,capacity());assert.equal(fusionLinks().length,1);
 const snapshot=clone(rr.items);autoFuseAfterBattle(rr);assert.deepEqual(rr.items,snapshot);
 assert(!optimizeBagLayout([...rr.items,makeItem('qi_pill')]).complete);
 for(const d of ITEMS){
  const t=makeItem(d.id);
  for(let rot=0;rot<4;rot++){t.rot=rot;assert(canPlace(t,0,0,[],t.uid,5,4,null));}
  assert(Number.isFinite(priceOf(d.id)));assert(Number.isFinite(salePrice(d.id)));
  if(itemImage(d.id))assert(fs.existsSync(itemImage(d.id)),d.id);
  assert(fitLabel(d.id));
 }
 for(const [a,b,out] of RECIPES){
  const r=current();r.items=[];
  const left=makeItem(a),right=makeItem(b);Object.assign(left,{x:2,y:1});r.items.push(left);
  let placed=false;
  for(let y=1;y<=4&&!placed;y++)for(let x=2;x<=6&&!placed;x++){
   Object.assign(right,{x,y});if(canPlace(right,x,y)&&adjacent(left,right))placed=true;
  }
  assert(placed);r.items.push(right);assert.equal(fusionLinks()[0].outId,out);
  autoFuseAfterBattle(r);assert.equal(r.items.length,1);assert.equal(r.items[0].id,out);assert(layoutIsValid(r.items))
 }
 console.log('OK',ITEMS.length,'items',RECIPES.length,'recipes');
}
