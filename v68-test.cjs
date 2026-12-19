const fs=require('fs'),src=fs.readFileSync('Assets/game.js','utf8');
eval(src.slice(0,src.lastIndexOf('const fresh=!load()'))+';('+test.toString()+')();})();');
function test(){
 const assert=require('assert/strict'),db=new Map();globalThis.localStorage={getItem:k=>db.get(k),setItem:(k,v)=>db.set(k,v)};globalThis.document={getElementById:()=>({})};globalThis.setTimeout=()=>0;globalThis.confirm=()=>true;
 render=renderActivity=renderStats=toast=playCue=paintBagFired=scheduleBattle=()=>{};showModal=()=>{};
 let seed=97;Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 function start(){newRun(true,'sword');return current();}
 for(const npc of FRIENDLY_NPCS){
  let r=start();r.nodes[1].type='event';r.currentNode=r.activeNode=1;r.visited=[0,1];r.nodes[1].visited=true;r.phase='event';
  const ch=npcTaskChoice(r,npc);assert(ch);r.event={npcId:npc.id,hero:npc.hero,title:npc.name,choices:[ch]};const gold=r.gold;
  chooseEvent(0);assert.equal(r.gold,gold);assert.equal(r.phase,'map');assert.equal(r.npcTasks[npc.id].progress,0);assert.equal(npcTaskChoice(r,npc),null);
  save();assert(load());r=current();const q=NPC_TASKS[npc.id],task=r.npcTasks[npc.id];
  assert.equal(task.progress,0);assert(!task.done);assert(npcTasksMarkup(r,true).includes(npc.name));
  npcTaskCompleteNode(r,r.nodes[1]);assert.equal(task.progress,0);
  for(let j=0;j<q.need;j++){
   const node={id:20+j,type:q.type==='any'?'event':q.type,completed:false};
   if(q.type!=='any'){npcTaskCompleteNode(r,{...node,type:q.type==='rest'?'merchant':'rest'});assert.equal(task.progress,j);}
   npcTaskCompleteNode(r,node);node.completed=true;npcTaskCompleteNode(r,node);
  }
  assert(task.done);assert.equal(r.gold,gold+q.gold);npcTaskCompleteNode(r,{id:99,type:q.type,completed:false});assert.equal(r.gold,gold+q.gold);
  assert(npcTasksMarkup(r,true).includes('Đã nhận thưởng'));
  save();assert(load());assert(current().npcTasks[npc.id].done);assert.equal(current().gold,gold+q.gold);
 }
 // Use actual completeNode to progress a quest once, including duplicate completion protection.
 let r=start();r.npcTasks[2]={region:1,node:1,progress:0,done:false};r.nodes[2].type='merchant';r.currentNode=r.activeNode=2;r.visited=[0,2];r.nodes[2].visited=true;r.phase='merchant';const g=r.gold;
 completeNode();assert(r.npcTasks[2].done);assert.equal(r.gold,g+NPC_TASKS[2].gold);completeNode();assert.equal(r.gold,g+NPC_TASKS[2].gold);
 // Regional events have explicit choices, existing art, no repeated event within the current region pool.
 for(let region=1;region<=4;region++){
  r=start();r.region=region;const a=regionalEvent(r),b=regionalEvent(r);assert(a&&b&&a.id!==b.id);assert(!regionalEvent(r));assert(fs.existsSync('Assets/events/'+String(a.art).padStart(2,'0')+'.webp'));assert(a.choices.every(x=>x.desc&&x.title));
 }
 r=start();r.region=4;r.phase='event';r.currentNode=r.activeNode=1;r.visited=[0,1];r.nodes[1].visited=true;r.nodes[1].type='event';let paid=REGIONAL_EVENTS.find(x=>x.id==='marsh_boat').choices[1];r.event={title:'Thuyền lạc',choices:[paid]};r.gold=10;chooseEvent(0);assert(r.mapForesight);assert.equal(r.gold,3);
 // Verify four route moods, no repeats, no duplicate monster picks, and old route compatibility.
 let previous=null,moods={};for(let j=0;j<1000;j++){const nodes=makeMap(1+j%4,previous),run={nodes};const mood=routeMood(run);assert(mood);moods[mood.id]=(moods[mood.id]||0)+1;if(previous)assert.notEqual(previous[0].routeMood,mood.id);
  for(const row of mapChartRows(run))for(const type of ['battle','elite']){const indices=row.map(i=>nodes[i]).filter(x=>x.type===type).map(x=>x.enemyIndex);assert.equal(indices.length,new Set(indices).size);}
  assert.equal(nodes.filter(n=>n.type==='merchant').length,2);assert(nodes.some(n=>n.type==='rest'));previous=nodes;}
 assert.equal(Object.keys(moods).length,4);
 r=start();delete r.nodes[0].routeMood;delete r.npcTasks;save();assert(load());assert(!routeMood(current()));assert.deepEqual(current().npcTasks,{});
 // Combat visual values sum exactly, priorities select one cue, and no seeded combat state is changed.
 const sample={battleDamageToEnemy:27,battleDamageToHero:7,battleCrit:false,heroFx:'fire',combat:{last:[{value:11,kind:'fire'},{value:6,kind:'heal'},{value:8,kind:'sword'},{value:8,kind:'lightning'},{value:-7,kind:'enemy'}],feedback:{},fired:[]}};
 const html= combatFloatMarkup(sample,true);assert.deepEqual([...html.matchAll(/−(\d+)/g)].map(m=>+m[1]),[11,8,8]);assert(combatFloatMarkup(sample,false).includes('−7'));assert.equal(battleImpactCue(sample,sample.combat,'fire'),'clash');
 sample.combat.feedback.heroBreak=true;assert.equal(battleImpactCue(sample,sample.combat,'fire'),'guard_break');assert.equal(battleImpactCue({},{feedback:{block:2}},'qi'),'guard_block');
 console.log('OK 6 optional tasks, actual completion, no duplicate reward, 8 regional events, paid foresight, 1000 varied routes, old saves, impact/cue logic',moods);
}
