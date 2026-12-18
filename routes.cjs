const fs=require('fs'),src=fs.readFileSync(process.argv[2]||'Assets/game.js','utf8');
eval(src.slice(0,src.lastIndexOf('const fresh=!load()'))+';('+test.toString()+')();})();');
function test(){
 const assert=require('assert/strict'),db=new Map(),localStorage=globalThis.localStorage={getItem:k=>db.get(k),setItem:(k,v)=>db.set(k,v)};
 globalThis.document={getElementById:()=>({})};globalThis.setTimeout=()=>0;
 let seed=32;Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 render=renderActivity=renderStats=toast=playCue=paintBagFired=scheduleBattle=()=>{};
 const counts=TRAILS.map(()=>0);
 assert.equal(new Set(TRAILS.map(t=>JSON.stringify(t.edges))).size,5);
 let prev;
 for(let j=0;j<10000;j++){
  const floor=1+j%10,checkpoint=floor===3&&j%20===2;
  const nodes=makeMap(floor,prev,checkpoint),r={nodes,region:floor};
  const t=trail(r);counts[nodes[0].trail]++;
  if(prev){
   assert.notEqual(nodes[0].trail,prev[0].trail);
   assert.notEqual(nodes[10].aspect,prev[10].aspect);
   if(floor>1)assert.notEqual(nodes[10].innerBoss,prev[10].innerBoss)
  }
  const reach=i=>{const seen=new Set([i]);for(const k of seen)for(const [a,b] of edges(r))if(k===a)seen.add(b);return seen};
  assert.equal(reach(0).size,15);
  for(const [a,b] of edges(r))assert.equal(stageOf(nodes[b]),stageOf(nodes[a])+1);
  for(const n of nodes){
   const reachable=reach(n.id);assert(reachable.has(10));assert(n.label);
   if(n.id!==10){
    const hint=pathHint(n.id,r);reachable.delete(n.id);
    assert.equal(hint.includes('Còn chợ'),reachable.has(t.shop));assert.equal(hint.includes('Còn suối'),[...reachable].some(i=>nodes[i].type==='rest'));
   }
  }
  for(const i of [1,2])assert(reach(i).has(t.shop));
  for(const i of [6,7])assert(reach(i).has(t.rest));
  if(checkpoint)assert([2,4,t.shop].every(i=>!isCombatNode(nodes[i])));
  assert.equal(nodes[t.shop].type,'merchant');assert.equal(nodes[t.rest].type,'rest');assert.equal(routeLength(r),7);assert.equal(nodes.slice(11,13).filter(n=>n.type==='event').length,1);assert.equal(nodes.slice(13).filter(n=>n.type==='elite').length,1);for(const n of nodes)assert(mapPos(n.id,r));
  prev=nodes;
 }
 for(let i=0;i<5;i++){
  newRun(true,'sword');let r=current();while(r.nodes[0].trail!==i)r.nodes=makeMap();
  r.currentNode=1;r.visited=[0,1];r.nodes[1].visited=true;r.nodes[1].completed=true;r.completed.push(1);
  save();const data=JSON.parse(db.get(STORE_KEY));assert(validateSave(data));assert(load());assert.equal(current().nodes[0].trail,i);assert.deepEqual(current().nodes,r.nodes);
  data.run.visited=[0,8,1];assert(!validateSave(data));
  current().phase='victory';advanceInner();assert.notEqual(current().nodes[0].trail,i);assert.equal(current().region,2);
 }
 newRun(true,'guard');let r=current();const path=[0];while(path.at(-1)!==13&&path.at(-1)!==14){const next=edges(r).find(([a,b])=>a===path.at(-1))[1];path.push(next);}r.visited=path;r.completed=path.slice();r.currentNode=path.at(-1);path.forEach(i=>{r.nodes[i].visited=true;r.nodes[i].completed=true});save();let d=JSON.parse(db.get(STORE_KEY));assert(validateSave(d));assert(load());assert.equal(current().currentNode,path.at(-1));assert.equal(routeLength(current()),7);
 // A pre-v5.6 11-node floor still loads and keeps its routes.
 newRun(true,'sword');r=current();r.nodes=r.nodes.slice(0,11);delete r.nodes[0].longTrail;r.nodes[10].depth=10;save();d=JSON.parse(db.get(STORE_KEY));assert(validateSave(d));assert(load());assert.equal(routeLength(current()),5);assert(edges().some(([a,b])=>a===8&&b===10));current().phase='victory';advanceInner();assert.equal(routeLength(current()),7);
 state.meta.maxFloor=3;newRun(true,'fire',3);assert.equal(current().rank,3);assert.equal(current().gold,71);
 console.log('OK 10000 maps',counts,'; 5 saves, transition and checkpoint OK')
}
