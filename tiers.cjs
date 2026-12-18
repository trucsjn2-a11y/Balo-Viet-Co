const fs=require('fs'),src=fs.readFileSync(process.argv[2]||'Assets/game.js','utf8');
eval(src.slice(0,src.lastIndexOf('const fresh=!load()'))+';('+test.toString()+')();})();');
function test(){
 const assert=require('assert/strict'),db=new Map(),localStorage=globalThis.localStorage={getItem:k=>db.get(k),setItem:(k,v)=>db.set(k,v)};
 globalThis.document={getElementById:()=>({})};globalThis.setTimeout=()=>0;
 let seed=32;Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 render=renderActivity=renderStats=toast=playCue=paintBagFired=scheduleBattle=()=>{};
 showModal=(t,b,a)=>a[1].onClick();globalThis.confirm=()=>true;
 const freshMeta=clone(state.meta),starts=[0,0,0,0,0],vict=[0,0,0,0,0];
 const rounds=Number(process.argv[3]||12);
 for(const s of SECTS){
 save=()=>{};let won=0,final=0;
 for(let k=0;k<rounds;k++){
 seed=k+200; state.meta=clone(freshMeta);newRun(true,s.id);const r=current();if(process.argv[4]==="paths")r.heroPath=HERO_PATHS[s.id][k%2].id;initJourney(r);initRivals(r);state.selected=null;
 for(let floor=1;floor<=4;floor++){ starts[floor]++; for(let step=0;step<60&&!['defeat','victory'].includes(r.phase);step++){
 if(state.pending){const pos=firstFit(state.pending);if(pos)placePending(pos.x,pos.y);else autoPack();if(state.pending){const type=state.pendingSource.type;cancelPending();if(type==="shop")leaveMerchant();if(["treasure","reward"].includes(type))resolveReward();}continue;}
 const n=nodeById(r.activeNode);
 switch(r.phase){
 case 'map':{breakthrough();const opts=r.nodes.filter(availableNode);enterNode((opts.find(v=>v.type==='merchant')||opts[0]).id);break}
 case 'rival':throw Error("Unexpected rival phase");
 case 'finalboss':final++;
 case 'prepare':launchBattle();break;
 case 'battle':while(r.hp>0&&r.enemy.hp>0&&r.combat.t<180)combatTick();finishBattle(r.hp>0&&r.enemy.hp<=0);break;
 case 'event':chooseEvent(r.event.choices.findIndex(c=>(c.cost||0)<=r.gold&&r.hp+(c.hp||0)>0));break;
 case 'reward':if(r.eliteRelicDrop&&offerGifts(r).length)takeGift(offerGifts(r)[0]);else pickReward(r.rewardOptions[0]);break;
 case 'treasure':pickTreasure(r.rewardOptions[0]);break;
 case 'merchant':{if(bagStageTest(r)&&r.gold>=20){
 const slot=pocketStock(r).findIndex(o=>!o.sold&&frameOptions(board(r).mask,o.shape).length&&pocketPrice(o)<=r.gold-8);
 if(slot>=0){const opt=frameOptions(board(r).mask,r.pocketShop[slot].shape)[0];assert(buyPocket(r,slot,opt.rot,opt.places[0]));}
 }const j=r.shop.findIndex(o=>o&&o.price<=r.gold-8);if(j>=0)buyShop(j);else leaveMerchant();break}
 case 'rest':restChoice('heal');break;
 case 'claimed':completeNode();break;
 default:throw Error(r.phase)
 }
 assert(layoutIsValid(r.items)&&r.gold>=0);
 }
 assert(['defeat','victory'].includes(r.phase),r.phase);if(r.phase==='defeat')break;vict[floor]++;if(floor<4){advanceInner();initRivals(r)}}
 }
console.log("Cộng dồn qua",s.name,starts.slice(1),vict.slice(1))
 }
 function bagStageTest(r){return capacity(r)<20+4*r.region}
}
