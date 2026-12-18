const fs=require('fs'),src=fs.readFileSync('Assets/game.js','utf8');
eval(src.slice(0,src.lastIndexOf('const fresh=!load()'))+';('+test.toString()+')();})();');
function test(){
 const assert=require('assert/strict'),db=new Map();globalThis.localStorage={getItem:k=>db.get(k),setItem:(k,v)=>db.set(k,v)};globalThis.document={getElementById:()=>({})};globalThis.setTimeout=()=>0;globalThis.confirm=()=>true;
 render=renderActivity=renderStats=toast=playCue=paintBagFired=scheduleBattle=()=>{};showModal=()=>{};newRun(true,'sword');
 const r=current();r.bagW=9;r.bagH=6;r.bagMask='1'.repeat(54);r.pockets=[];r.region=1;
 const make=(id,x,y,rot=0)=>({...makeItem(id),x,y,rot});
 const n=make('no_go',2,2),j=make('gather_jade',4,2),j2=make('cold_pendant',6,2);
 r.items=[n,j,j2];assert(layoutIsValid(r.items));assert.deepEqual(directionCells(n),[[4,2]]);assert.equal(directionMatches(n,r.items).length,1);
 const hit=linkedSkill(n).damage;n.rot=1;assert(layoutIsValid(r.items));assert.deepEqual(directionCells(n),[[2,4]]);assert.equal(directionMatches(n,r.items).length,0);assert(hit>linkedSkill(n).damage);
 n.rot=2;assert.deepEqual(directionCells(n),[[1,2]]);assert.equal(hit-linkedSkill(n).damage,5,'same footprint and adjacency, only direction changes');n.rot=3;assert.deepEqual(directionCells(n),[[2,1]]);
 // Diagonal bonus is awarded once, and reserve never contributes.
 const tal=make('diamond_talisman',3,3),armor=make('ao_to',2,2),armor2=make('ao_to',4,4);
 r.items=[tal];const base=linkedSkill(tal).shield;r.items=[tal,armor];const one=linkedSkill(tal).shield;assert(one>base);
 r.items=[tal,armor,armor2];assert.equal(linkedSkill(tal).shield,one);
 r.items=[tal];r.reserve=[armor,armor2];assert.equal(linkedSkill(tal).shield,base);
 assert.equal(surgeRow({bossPhase:1,enemyActions:3},6),5);
 assert.equal(surgeRow({bossPhase:2,enemyActions:3},6),0);assert.equal(surgeRow({bossPhase:2,enemyActions:6},6),5);
 assert(enemyNextIntent({tactic:'chan_tinh',name:'Ngư Tinh',atk:20},{enemyActions:3,t:4,nextEnemy:6,bossPhase:1}).desc.includes('hở'));
 assert(enemyNextIntent({tactic:'thuong_luong',name:'Thuồng Luồng',atk:20},{enemyActions:2,t:4,nextEnemy:6,bossPhase:2}).desc.includes('đầu'));
 r.region=1;r.phase='merchant';r.gold=999;
 let seed=16;Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 for(let k=0;k<200;k++){const list=rollShop();assert.equal(list.length,3+metaLv('shop'));assert.equal(new Set(list.map(x=>x.id)).size,list.length);assert.equal(list.filter(o=>o.price<normalShopPrice(o.id)).length,1);assert(list.every(o=>o.price>salePrice(o.id)));assert.equal(itemDef(list[0].id).rarity,'common');}
 r.shop=rollShop();const original=clone(r.shop[0]),gold=r.gold;buyShop(0);assert.equal(r.gold,gold-original.price);cancelPending();assert.deepEqual(r.shop[0],original);assert.equal(r.gold,gold);
 const heal=shopServiceCost('heal');r.region=4;assert(shopServiceCost('heal')>heal);
 save();const old=clone(r);load();assert.equal(current().gold,old.gold);assert.equal(current().shop[0].price,original.price);assert.equal(current().reserve.length,2);
 console.log('OK directional rotation x4, diagonal non-stacking, reserve isolation, boss warning + phase rows, 200 markets, refund and save');
}
