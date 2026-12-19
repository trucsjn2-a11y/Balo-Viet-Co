// DOM contract tests for game-generated markup, without browser layout.
const fs=require('fs'),assert=require('assert/strict');
const src=fs.readFileSync('Assets/game.js','utf8');
const html=fs.readFileSync('index.html','utf8');
const ids=new Map(),store=new Map();
let mobile=false;
class Element{
 constructor(){this.value='';this.style={setProperty(){}};this.dataset={};this.classList={add(){},remove(){},toggle(){},contains(){return false}};this.clientHeight=300;this.clientWidth=340;this.parentElement=this;}
 set innerHTML(s){this.markup=s;register(s)}
 get innerHTML(){return this.markup||''}
 querySelector(){return new Element()}
 querySelectorAll(){return []}
 getBoundingClientRect(){return {top:0,left:0,width:30,height:30}}
 addEventListener(){}
 appendChild(el){el.parentNode=this}
 after(el){el.parentNode=this.parentNode}
 setAttribute(){}
 getAttribute(){return null}
 insertAdjacentHTML(_,s){this.markup=(this.markup||"")+s;register(s)}
 scrollIntoView(){}
}
function register(s){for(const a of s.matchAll(/\sid="([\w-]+)"/g))ids.set(a[1],new Element())}
register(html);
const document=new Element();document.baseURI='file:///test/index.html';document.body=new Element();document.createElement=()=>new Element();document.getElementById=id=>ids.get(id)||null;
const matchMedia=()=>({matches:mobile}),window={scrollTo(){},addEventListener(){}},getComputedStyle=()=>new Proxy({},{get:()=> '3px'}),requestAnimationFrame=f=>f(),setTimeout=()=>0,localStorage={setItem:(k,v)=>store.set(k,v),getItem:k=>store.get(k)};
eval(src.slice(0,src.lastIndexOf('const fresh=!load()'))+';('+suite.toString()+')();})();')
function suite(){
 playCue=toast=scheduleBattle=()=>{};
 bind();
 newRun(true,'sword');const player=current();
 assert.equal(SKILL_TREE.length,22);
 assert.equal(SECTS.filter((s,i)=>heroOpen(i)).length,1);
 chooseSect(true);assert.equal(($('modal-body').innerHTML.match(/data-sect=/g)||[]).length,1);hideModal();
 for(const h of SECTS.slice(1)){assert(!heroOpen(SECTS.indexOf(h)));assert(unlockHero(h.id,'test'));assert(heroOpen(SECTS.indexOf(h)));}state.meta.unlockedHeroes=[];
 state.meta.battlesWon=0;
 const old=stats(),offer={shape:Object.keys(FRAMES)[0],kind:Object.keys(POCKETS)[0]},price=pocketPrice(offer);
 Object.assign(state.meta.skills,{wall:1,sight:1,steady:1,needle:1,scrap:1,salve:1,hunt:1,field:1,rested:1});
 assert.equal(stats().def,old.def+1);assert.equal(stats().crit,old.crit+.03);assert.equal(pocketPrice(offer),price-1);
 player.items=['feng_sword','fire_talisman'].map((id,x)=>({...makeItem(id),x,y:0}));
 player.hp=30;player.activeNode=1;player.nodes[1].type='battle';player.phase='battle';player.enemy=createEnemy(player.nodes[1]);
 initCombat(player);assert.equal(player.combat.shield,6);assert.equal(resultName(8),'?');
 finishBattle(true);assert.equal(player.exp,3);assert.equal(player.hp,35);assert.equal(state.meta.battlesWon,1);
 assert(known(8));assert(!known(RECIPES.findIndex(q=>q[0]==='ruby_gem'&&q[1]==='feng_sword')));assert.equal(resultName(8),itemDef('blood_blade').name);
 assert(player.journal.some(x=>x.text.includes('Tận dụng +2')));assert(player.journal.some(x=>x.text.includes('Săn thưởng +2')));
 save();assert(load());assert(known(8)&&heroOpen(3));assert.equal(metaLv('wall'),1);
 const legacy=JSON.parse(store.get(STORE_KEY));delete legacy.meta.battlesWon;delete legacy.meta.knownRecipes;legacy.run.sectId='ice';
 assert(readRun(JSON.stringify(legacy)));assert(heroOpen(4));assert(!known(8));
 state.meta.skills={};syncMeta();
 
 for(mobile of [false,true]){
 newRun(true,'sword');const r=current();
 assert.equal(document.body.dataset.scene,'map');codex();$('pocket-codex').onclick();assert.equal(($('codex-list').innerHTML.match(/pocket-entry/g)||[]).length,12);hideModal();
 assert(!$('map-quick-dock').innerHTML.includes('dock-enter-btn'));assert.equal(r.selectedNode,null);chooseNode(1);
 assert($('map-quick-dock').innerHTML.includes('Còn chợ'));
 assert($('world-map').innerHTML.includes('Dấu Sen'));
 storyBook();
 assert($('modal-title').textContent.includes('Dấu Thiêng'));
 assert($('modal-body').innerHTML.includes('Tiếng trống lặng'));
 assert.equal(($('modal-body').innerHTML.match(/class="story-seal /g)||[]).length,4);hideModal();
 openChapterStory(true);assert($('modal-body').innerHTML.includes('story-chapter'));hideModal();

 assert($('world-map').innerHTML.includes('path-future'));
 chooseNode(2);assert.equal(r.selectedNode,2);assert($('world-map').innerHTML.includes('path-future'));
 $('toggle-bag-btn').onclick();assert.equal(document.body.dataset.scene,'room');
 assert.equal($('bag-size').textContent,'5 × 4');
 r.activeNode=1;r.currentNode=1;const n=r.nodes[1];
 assert(!$("world-map").innerHTML.includes("rival-marker"));r.phase="event";r.event=friendlyEvent(r);render();assert($("activity-panel").innerHTML.includes("MapSprites/"));assert($("activity-panel").innerHTML.includes("data-event"));assert(!$("activity-panel").innerHTML.includes("rival-fight"));assert($("craft-tip").textContent.includes("Giáp Gỗ"));assert($("bag-grid").innerHTML.includes("craft-lines"));r.phase="map";
 for(const type of ['merchant','treasure','rest','event','battle']){
 n.type=type;n.enemyIndex=0;continueLocation(n);render();assert.equal(document.body.dataset.scene,'room');
 assert($('activity-panel').innerHTML.length>50);
 if(type==='rest'){assert($('activity-panel').innerHTML.includes('rest-landscape'));assert($('activity-panel').innerHTML.includes('data-rest="heal"'));assert($('activity-panel').innerHTML.includes('data-rest="upgrade"'));}
 if(type==='merchant'){
  assert($('activity-panel').innerHTML.includes('item-card-head'));
  assert($('activity-panel').innerHTML.includes('item-card-footer'));
  assert($('activity-panel').innerHTML.includes('item-card-desc'));
  assert(!shopCard({id:'shield_hammer',price:25},0).includes('style="flex:1;min-width:0"'));
  const gold=r.gold;assert([3,4].includes(($('activity-panel').innerHTML.match(/data-frame=/g)||[]).length));const offer=r.pocketShop[1],cost=pocketPrice(offer),size=FRAMES[offer.shape].shape.join('').replace(/0/g,'').length;
  expandBag(1);assert.equal(($('frame-board').innerHTML.match(/data-pos=/g)||[]).length,54);
  $('frame-next').onclick();$('frame-turn').onclick();$('frame-cancel').onclick();assert.equal(r.gold,gold);assert.equal(capacity(r),20);
  expandBag(1);$('frame-buy').onclick();assert.equal(r.gold,gold-cost);assert.equal(capacity(r),20+size);assert.equal($('bag-size').textContent,(20+size)+'/54 ô');assert(offer.sold);
 }
 }
 launchBattle();assert.equal(document.body.dataset.scene,'battle');
 const c=r.combat;c.shield=4;c.enemyShield=1;c.rivalBurn=2;c.poison=3;c.enemyPoison=6;
 combatTick();
 assert.match(combatTags(c,false),/Cháy 1/);assert.match(combatTags(c,false),/Độc 2/);assert.match(combatTags(c,true),/Độc 5/);
 assert.match(combatFeedback(c,false),/Chặn 4/);assert.match(combatFeedback(c,true),/Vỡ khiên/);
 assert.match(combatFeedback({feedback:{heal:18}},false),/\+18 HP/);
 assert.match(skillStrip({skills:[{uid:'t',id:'feng_sword',waiting:true,next:0}]}),/Thiếu thể lực/);
 assert($('activity-panel').innerHTML.includes('battle-speed-btn'));
 finishBattle(true);assert.equal(r.phase,'reward');assert($('activity-panel').innerHTML.includes('open-combat-report-btn'));assert.equal(($('activity-panel').innerHTML.match(/data-gift=/g)||[]).length,3);pickReward(r.rewardOptions[0]);assert.equal(document.body.dataset.pending,'yes');cancelPending();assert.equal(document.body.dataset.pending,'no');
 console.log('OK',mobile?'mobile':'desktop','DOM branches');
 }
}
