const fs=require('fs'),assert=require('assert/strict'),src=fs.readFileSync('Assets/game.js','utf8');
eval(src.slice(0,src.lastIndexOf('const fresh=!load()'))+';('+test.toString()+')();})();');
function test(){
 class E{
  constructor(label=''){this.children=[];this.attrs=new Set();this.dataset={paneLabel:label};this.parentElement={};this.classList={contains:x=>false};this.parts={};}
  toggleAttribute(k,v){v?this.attrs.add(k):this.attrs.delete(k)}
  setAttribute(k,v){this[k]=v}
  matches(){return true}
  querySelector(k){return this.parts[k]||(this.parts[k]=new E())}
  before(n){this.beforeNode=n}
  appendChild(n){this.children.push(n)}
 }
 globalThis.document={createElement:()=>new E(),getElementById:()=>({})};
 globalThis.window={innerWidth:1400,innerHeight:900};
 const box=new E();box.children=Array.from({length:22},()=>new E());
 const visible=()=>box.children.filter(n=>!n.attrs.has('data-page-hidden')).length;
 paginateModalList(box,'.relic-collection');assert.equal(visible(),6);const nav=box._pageNav,next=nav.parts['.page-next'],prev=nav.parts['.page-prev'];assert(prev.disabled);next.onclick();assert.equal(box._pageIndex,1);assert(box.children[0].attrs.has('data-page-hidden'));assert(!box.children[6].attrs.has('data-page-hidden'));
 window.innerWidth=390;paginateModalList(box,'.relic-collection');assert.equal(visible(),3);while(!next.disabled)next.onclick();assert.equal(visible(),1);paginateModalList(box,'.relic-collection',true);assert.equal(box._pageIndex,0);assert.equal(visible(),3);
 const group=new E();group.children=[new E('A'),new E('B')];const root={querySelectorAll:()=>[group]};prepareModalPanes(root);assert(group.children[1].attrs.has('data-tab-hidden'));group._tabNav.children[1].onclick();assert(group.children[0].attrs.has('data-tab-hidden'));window.innerWidth=1400;prepareModalPanes(root);assert(group.children.every(x=>!x.attrs.has('data-tab-hidden')));assert(group._tabNav.hidden);
 const db=new Map();globalThis.localStorage={getItem:k=>db.get(k),setItem:(k,v)=>db.set(k,v)};globalThis.setTimeout=()=>0;globalThis.confirm=()=>true;render=renderActivity=renderStats=toast=playCue=scheduleBattle=()=>{};
 newRun(true,'sword');const r=current();r.items=[{...makeItem('feng_sword'),x:0,y:0},{...makeItem('gather_jade'),x:1,y:0}];r.phase='battle';r.combat={fired:[r.items[0].uid],t:1,skills:[]};assert.equal(activeCombatLinks(r).length,1);assert(miniCombatLinks(r,9,6).includes('battle-link'));r.items[1].x=4;assert.equal(activeCombatLinks(r).length,0);
 r.combat.fired=[];assert.equal(miniCombatLinks(r,9,6),'');
 // Same enemy and aspect, long route has a bounded boost only on later bosses.
 r.region=4;r.nodes=makeMap(4);const terrain=createEnemy(r.nodes[10]);r.nodes=r.nodes.slice(0,15);delete r.nodes[0].terrainTrail;const long=createEnemy(r.nodes[10]);assert(terrain.maxHp>long.maxHp&&terrain.atk>long.atk);assert(terrain.maxHp<=Math.ceil(long.maxHp*1.12)+1);assert(terrain.atk<=Math.ceil(long.atk*1.08)+1);r.nodes=r.nodes.slice(0,11);delete r.nodes[0].longTrail;r.nodes[10].depth=10;const old=createEnemy(r.nodes[10]);assert(long.maxHp>old.maxHp&&long.atk>old.atk);assert(long.maxHp<=Math.ceil(old.maxHp*1.19)+1);
 console.log('OK real page controls, mobile tabs, resizing, active combat links and bounded late boss scaling');
}
