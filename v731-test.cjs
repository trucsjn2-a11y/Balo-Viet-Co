const fs=require('fs'),src=fs.readFileSync('Assets/game.js','utf8');
eval(src.slice(0,src.lastIndexOf('const fresh=!load()'))+';('+test.toString()+')();})();');
function test(){
 const assert=require('assert/strict');
 assert.deepEqual(mapCameraTarget(180,500,3100,1000,1800,700,false),[0,150]);
 assert.deepEqual(mapCameraTarget(2900,500,3100,1000,1800,700,false),[1300,150]);
 assert.deepEqual(mapCameraTarget(340,1800,680,1900,390,500,true),[145,1400]);
 assert.deepEqual(mapCameraTarget(50,50,100,100,300,300,false),[0,0]);
 let listeners={},focused=0,centerFn;
 const view={clientWidth:1000,clientHeight:650,scrollWidth:3100,scrollHeight:1000,scrollLeft:0,scrollTop:0,
  getBoundingClientRect:()=>({left:0,top:0}),addEventListener:(k,f)=>listeners[k]=f,setPointerCapture:()=>{},classList:{add(){},remove(){}}};
 const node={getBoundingClientRect:()=>({left:1400-view.scrollLeft,top:330-view.scrollTop,width:100,height:100})};
 const host={querySelector:s=>s==='.chart-scroll'?view:s==='.chart-node.current'?node:{addEventListener:(k,f)=>centerFn=f}};
 globalThis.matchMedia=()=>({matches:false});
 setupMapCamera(host,'1:1:0',null);
 assert.equal(view.scrollLeft,1170);assert.equal(view.scrollTop,71);
 const event=(more={})=>({pointerId:1,pointerType:'mouse',button:0,buttons:1,clientX:100,clientY:100,preventDefault(){},stopImmediatePropagation(){this.stopped=true},...more});
 listeners.pointerdown(event());listeners.pointermove(event({clientX:103}));listeners.pointerup(event());let click=event();listeners.click(click);assert(!click.stopped);
 listeners.pointerdown(event());listeners.pointermove(event({clientX:40,clientY:70}));assert.equal(view.scrollLeft,1230);assert.equal(view.scrollTop,101);listeners.pointerup(event());click=event();listeners.click(click);assert(click.stopped);
 listeners.pointerdown(event());listeners.pointerup(event());click=event();listeners.click(click);assert(!click.stopped);
 setupMapCamera(host,'1:1:0',{left:490,top:100});assert.equal(view.scrollLeft,490);assert.equal(view.scrollTop,100);
 centerFn();assert.equal(view.scrollLeft,1170);
 view.clientWidth=0;setupMapCamera(host,'1:2:0',null);assert(host._mapNeedsFocus);view.clientWidth=1000;assert(focusMapCamera(host));assert(!host._mapNeedsFocus);
 listeners.keydown({target:view,key:'ArrowRight',preventDefault(){}});assert.equal(view.scrollLeft,1370);
 console.log('OK camera bounds, mobile focus, new-region recenter, same-node view preserved, drag threshold, suppression of drag clicks, normal click and keyboard pan');
}
