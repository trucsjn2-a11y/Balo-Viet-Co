const fs=require('fs'),src=fs.readFileSync('Assets/game.js','utf8');
eval(src.slice(0,src.lastIndexOf('const fresh=!load()'))+';('+test.toString()+')();})();');
function test(){
 const assert=require('assert/strict'),db=new Map(),els=new Map();
 globalThis.localStorage={getItem:k=>db.get(k),setItem:(k,v)=>db.set(k,v)};
 globalThis.document={getElementById:k=>{if(!els.has(k))els.set(k,{dataset:{},querySelectorAll:()=>[],querySelector:()=>({focus(){}}),hidden:true});return els.get(k);}};
 globalThis.setTimeout=()=>0;globalThis.confirm=()=>true;
 render=renderActivity=renderStats=toast=playCue=paintBagFired=scheduleBattle=()=>{};showModal=()=>{};
 let seed=23;Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 newRun(true,'sword');let r=current();assert.equal(r.selectedNode,null);
 renderMapQuickDock();assert($('map-quick-dock').innerHTML.includes('dock-blessing-btn'));assert(!$('map-quick-dock').innerHTML.includes('dock-enter-btn'));
 const [a,b]=r.nodes.filter(availableNode);
 assert(!activateMapNode(10));assert.equal(r.currentNode,0);
 assert(!activateMapNode(a.id));assert.equal(r.selectedNode,a.id);assert.equal(r.currentNode,0);
 assert($('world-map').innerHTML.includes('✓ Bấm lại để đi'));assert($('map-quick-dock').innerHTML.includes('Bấm lại địa điểm đã chọn để đi'));
 assert(!activateMapNode(b.id));assert.equal(r.selectedNode,b.id);assert.equal(r.currentNode,0);
 clearMapChoice();assert.equal(r.selectedNode,null);assert(!$('world-map').innerHTML.includes('✓ Bấm lại để đi'));
 // Reload must not enter the previously selected node on the first click.
 chooseNode(a.id);save();assert(load());r=current();assert.equal(r.selectedNode,null);
 const target=r.nodes.find(availableNode);target.type='battle';
 assert(!activateMapNode(target.id));assert.equal(r.currentNode,0);assert.equal(r.phase,'map');
 state.pending=makeItem('feng_sword');assert(!activateMapNode(target.id));assert.equal(r.currentNode,0);state.pending=null;
 assert(activateMapNode(target.id));assert.equal(r.currentNode,target.id);assert.equal(r.phase,'prepare');assert.equal(r.selectedNode,null);assert.equal(r.visited.filter(id=>id===target.id).length,1);
 assert(!activateMapNode(target.id));assert.equal(r.visited.filter(id=>id===target.id).length,1);
 assert(load());assert.equal(current().currentNode,target.id);assert.equal(current().phase,'prepare');
 // Changing floor does not preselect any node.
 r=current();r.phase='victory';advanceInner();assert.equal(r.currentNode,0);assert.equal(r.selectedNode,null);
 console.log('OK first-click preview, another choice, cancel, no preselection after reload/floor transition, pending guard, one-time entry, saved destination, contextual blessings');
}
