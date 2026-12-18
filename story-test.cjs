const fs=require('fs'),src=fs.readFileSync('Assets/game.js','utf8');
eval(src.slice(0,src.lastIndexOf('const fresh=!load()'))+';('+test.toString()+')();})();');
function test(){
 const assert=require('assert/strict'),db=new Map();globalThis.localStorage={getItem:k=>db.get(k),setItem:(k,v)=>db.set(k,v)};
 globalThis.document={getElementById:()=>({})};globalThis.setTimeout=()=>0;globalThis.confirm=()=>true;
 render=renderActivity=renderStats=toast=playCue=paintBagFired=scheduleBattle=()=>{};
 let modal;showModal=(t,b,a)=>{modal={t,b,a};};
 newRun(true,'sword');const r=current();assert.equal(storyRecovered(r).size,0);
 assert.equal(STORY_ACTS.length,4);assert.equal(Object.keys(HERO_MOTIVES).length,6);
 openChapterStory(true);assert(modal.b.includes(HERO_MOTIVES.sword));assert(modal.a.some(a=>a.label==='Nhận lời chúc'));assert.equal(r.gold,35);
 for(let i=1;i<=4;i++){
  assert.equal(r.region,i);assert.equal(storyRecovered(r).size,i-1);
  assert(storyProgress(r).includes(STORY_ACTS[i-1].seal));assert(storyChapter(r).includes(STORY_ACTS[i-1].intro));
  assert(!storyChapter(r).includes(STORY_ACTS[i-1].ending));
  const n=r.nodes[10];const e=createEnemy(n);assert(renderBossDialogue(r,e).includes(STORY_ACTS[i-1].seal));
  r.phase='victory';assert.equal(storyRecovered(r).size,i);assert(storyChapter(r,true).includes(STORY_ACTS[i-1].ending));
  save();if(i<4)advanceInner();
 }
 assert.equal(storyRecovered(r).size,4);save();assert(load());assert.equal(storyRecovered(current()).size,4);
 storyBook();assert.equal((modal.b.match(/class="story-seal recovered"/g)||[]).length,4);
 state.meta.maxFloor=3;newRun(true,'guard',3);assert.equal(storyRecovered().size,0);assert.equal((storyProgress().match(/class="story-seal prior"/g)||[]).length,2);
 openChapterStory(true);assert(modal.b.includes('Khởi hành giữa truyện'));assert.equal(current().gold,71);
 assert.equal(storyRecovered(null).size,0);
 console.log('OK story chapters, boss links, start motivation, recovered seals, save/reload and checkpoint starts');
}
