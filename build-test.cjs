const fs=require('fs'),src=fs.readFileSync('Assets/game.js','utf8');
eval(src.slice(0,src.lastIndexOf('const fresh=!load()'))+';('+test.toString()+')();})();');
function test(){
 const assert=require('assert/strict'),mem=new Map();
 globalThis.localStorage={getItem:k=>mem.get(k),setItem:(k,v)=>mem.set(k,v)};
 globalThis.document={getElementById:()=>({})};globalThis.setTimeout=()=>0;globalThis.confirm=()=>true;
 render=renderActivity=renderStats=toast=playCue=paintBagFired=scheduleBattle=()=>{};
 let modal;showModal=(title,body,actions)=>{modal={title,body,actions}};
 const start=hero=>{newRun(true,hero);state.setupPending=false;return current()};
 function a(id,x,y){return {...makeItem(id),x,y};}
 function setup(sid,ids,g=[]){const r=start(sid);r.items=ids.map(([id,x,y])=>a(id,x,y));r.gifts=g;return r;}
 function skill(r,i=0){return linkedSkill(r.items[i],r.items,r);}
 assert.equal(Object.keys(gifts).length,26);assert.equal(SECTS.length,6);
 for(const h of SECTS){let r=start(h.id);assert.equal(r.items.length,3);assert(talents[h.id]);assert(!('heroPath' in r));openChapterStory(true);assert(!modal.body.includes('Lối đánh'));assert(!modal.actions.some(a=>a.label.includes('lối đánh')));assert(!tactics(r).includes('data-hero-path'));for(const id of h.items)assert(fs.existsSync(itemImage(id)));}
 for(const [k,id] of Object.entries(RELIC_ART))assert(fs.existsSync(itemImage(id)),k);
 // Legacy build path must not alter future skill effectiveness even before migration.
 for(const [sid,ids,path] of [['sword',[['blood_blade',0,0],['qi_pill',1,0]],'iron_rod'],['fire',[['fire_talisman',0,0],['qi_manual',1,0]],'wildfire'],['guard',[['earth_seal',0,0],['wood_armor',1,0]],'stone_wall'],['alchemy',[['bronze_cauldron',0,0],['qi_manual',2,0]],'lotus_healer'],['ice',[['ice_manual',0,0],['frost_gem',1,0]],'river_wave'],['talisman',[['fire_talisman',0,0],['gather_jade',1,0]],'river_trade']]){
  const r=setup(sid,ids),q=skill(r);r.heroPath=path;assert.deepEqual(skill(r),q);const savedItems=JSON.stringify(r.items),gold=r.gold,hp=Math.min(r.hp,stats().hpMax);save();assert(load());assert(!('heroPath' in current()));assert.equal(JSON.stringify(current().items),savedItems);assert.equal(current().gold,gold);assert.equal(current().hp,hp);
 }
 // All seven added relics still work, including economy.
 function gift(k,ids,key,delta,sid='sword'){let r=setup(sid,ids,[k]);let q=skill(r);r.gifts=[];assert(Math.abs((q[key]||0)-(skill(r)[key]||0)-delta)<1e-9,k);}
 gift('village_basket',[['qi_pill',1,0],['blood_blade',0,0]],'heal',5);
 gift('fire_brazier',[['fire_talisman',0,0],['gather_jade',1,0]],'burnDamage',6,'fire');
 gift('mountain_stamp',[['earth_seal',0,0],['blood_blade',1,0]],'shield',4,'guard');
 gift('lotus_pin',[['qi_pill',0,0],['gather_jade',1,0]],'heal',5);
 gift('river_net',[['ice_manual',0,0],['fire_talisman',1,0]],'cost',-1,'ice');
 gift('thuan_thien',[['blood_blade',0,0],['qi_pill',1,0],['gather_jade',1,1]],'pierce',.15);
 let r=setup('talisman',[['fire_talisman',0,0],['gather_jade',1,0]],['merchant_coin']);let gold=r.gold;applyPostBattleHeroTraits(r);assert.equal(r.gold-gold,3);r.items[1].x=4;gold=r.gold;applyPostBattleHeroTraits(r);assert.equal(r.gold,gold);
 // No loot preferences based on legacy path or current items. Same RNG, same hero.
 function seeded(){let seed=55;Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);}
 r=start('fire');r.phase='reward';r.eliteRelicDrop=true;seeded();const base=rollRewards();r.heroPath='wildfire';r.items=[];seeded();assert.deepEqual(rollRewards(),base);
 assert.equal(new Set(base).size,3);assert(base.every(id=>!itemDef(id).sectOnly||itemDef(id).sectOnly==='fire'));
 const offers=offerGifts(r);r.heroPath='dragon_heart';assert.deepEqual(offerGifts(r),offers);r.rewardOptions=base;
 assert.equal(offers.length,3);pickReward(base[0]);assert(!state.pending);takeGift(offers[0]);assert(r.eliteRelicClaimed&&r.gifts.length===1);assert.equal(offerGifts(r).length,0);pickReward(base[0]);assert(state.pending);state.pending=null;state.pendingSource=null;save();assert(load());assert(current().eliteRelicClaimed);assert.equal(current().gifts.length,1);relicBook();assert(modal.body.includes(gifts[offers[0]][0]));
 assert.equal(modalSlice(22,6,0).count,4);assert.equal(modalSlice(22,6,9).page,3);assert.equal(modalSlice(0,3,3).page,0);assert.equal(modalSlice(5,2,-1).page,0);
 console.log('OK no build paths, neutral rewards, 6 default loadouts, 26 relics, legacy save migration and paging bounds');
}
