const fs=require('fs'),src=fs.readFileSync(process.argv[2]||'Assets/game.js','utf8');
eval(src.slice(0,src.lastIndexOf('const fresh=!load()'))+';('+test.toString()+')();})();');
function test(){
 const assert=require('assert/strict'),db=new Map();globalThis.localStorage={getItem:k=>db.get(k),setItem:(k,v)=>db.set(k,v)};globalThis.document={getElementById:()=>({})};globalThis.setTimeout=()=>0;globalThis.confirm=()=>true;
 let seed=32;Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 render=renderActivity=renderStats=toast=playCue=paintBagFired=scheduleBattle=()=>{};showModal=()=>{};
 const counts={},paths={},oldPaths={};let prev;
 const pathCount=(r,id=0)=>id===10?1:edges(r).filter(([a])=>a===id).reduce((sum,[,b])=>sum+pathCount(r,b),0);
 for(let j=0;j<10000;j++){
  const floor=1+j%10,nodes=makeMap(floor,prev,floor===3),r={nodes,region:floor};
  assert.equal(nodes.length,24);assert(mapShapeOK(r));assert.equal(routeLength(r),7);
  const key=nodes[0].trail;counts[key]=(counts[key]||0)+1;
  if(prev){assert.notEqual(key,prev[0].trail);assert.notEqual(nodes[10].aspect,prev[10].aspect);}
  const link=edges(r),seen=aheadOf(0,r);assert.equal(seen.size,24);assert.equal(link.filter(([a])=>a===0).length,3);
  assert.equal(new Set(link.map(x=>x.join(','))).size,link.length);
  for(const [a,b] of link)assert.equal(stageOf(nodes[b]),stageOf(nodes[a])+1);
  for(const n of nodes){const reachable=aheadOf(n.id,r);assert(reachable.has(10));assert(n.label);assert(mapPos(n.id,r));
   const out=link.filter(([a])=>a===n.id).length;if(n.depth<6)assert(out>=2&&out<=3);if(n.depth===6)assert.equal(out,1);
   if(n.id!==10){const hint=pathHint(n.id,r);reachable.delete(n.id);assert.equal(hint.includes('Còn chợ'),[...reachable].some(i=>nodes[i].type==='merchant'));assert.equal(hint.includes('Còn suối'),[...reachable].some(i=>nodes[i].type==='rest'));}
  }
  assert.equal(nodes.filter(n=>n.type==='merchant').length,2);
  for(const row of [TERRAIN_ROWS[3],TERRAIN_ROWS[5]])assert(row.every(i=>isCombatNode(nodes[i])));
  if(paths[key]===undefined){paths[key]=pathCount(r);const old=makeLegacyMap();old[0].trail=key;oldPaths[key]=pathCount({nodes:old});assert(paths[key]>oldPaths[key]);}
  prev=nodes;
 }
 // Save a genuine path through all seven stages, reject impossible jumps; old graph loads intact and expands only next floor.
 for(const legacy of [0,11,15]){
  newRun(true,'sword');let r=current();
  if(legacy){r.nodes=makeLegacyMap();if(legacy===11){r.nodes=r.nodes.slice(0,11);delete r.nodes[0].longTrail;r.nodes[10].depth=10;}}
  const route=[0];while(route.at(-1)!==10)route.push(edges(r).find(([a])=>a===route.at(-1))[1]);
  r.visited=route.slice(0,-1);r.completed=r.visited.slice();r.currentNode=r.visited.at(-1);r.visited.forEach(i=>{r.nodes[i].visited=true;r.nodes[i].completed=true;});
  save();const data=JSON.parse(db.get(STORE_KEY));assert(validateSave(data));assert(load());assert.equal(current().nodes.length,legacy||24);assert.deepEqual(current().visited,r.visited);
  data.run.visited=[0,10];assert(!validateSave(data));current().phase='victory';advanceInner();assert.equal(current().nodes.length,24);assert.equal(current().region,2);
 }
 console.log('OK 10000 terrain maps, distributions',counts,'route counts',paths,'legacy counts',oldPaths,'11/15/24-node saves, transitions, no invalid jumps');
}
