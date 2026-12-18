const fs=require('fs'),src=fs.readFileSync('Assets/game.js','utf8'),html=fs.readFileSync('index.html','utf8');
eval(src.slice(0,src.lastIndexOf('const fresh=!load()'))+';('+test.toString()+')();})();');
function test(){
 const assert=require('assert/strict'),db=new Map(),els=new Map();
 globalThis.localStorage={getItem:k=>db.get(k),setItem:(k,v)=>db.set(k,v)};
 const ids=new Set([...html.matchAll(/id="([^"]+)"/g)].map(x=>x[1]));
 globalThis.document={getElementById:k=>{assert(ids.has(k),'missing '+k);if(!els.has(k))els.set(k,{hidden:true,focus(){}});return els.get(k);},activeElement:{focus(){}}};
 globalThis.setTimeout=()=>0;globalThis.confirm=()=>true;
 render=renderActivity=renderStats=toast=playCue=paintBagFired=scheduleBattle=()=>{};
 let modal;showModal=(t,b,a)=>{modal={t,b,a};};
 let selected=0;chooseSect=()=>{selected++};
 newRun(true,'sword');const r=current(),before={gold:r.gold,hp:r.hp,items:r.items.map(x=>x.id),pos:r.currentNode};
 assert.equal(STORY_FRAMES.length,3);
 newRun(true);assert(storyCinema);assert.equal(selected,0);assert.equal($('story-cinema').hidden,false);assert.equal($('cinema-page').textContent,'1 / 3');assert.equal($('cinema-prev').disabled,true);
 assert.equal($('cinema-caption').textContent,STORY_FRAMES[0].text);
 stepStoryCinema(-1);assert.equal(storyCinema.index,0);
 for(let i=1;i<=2;i++){stepStoryCinema(1);assert.equal($('cinema-caption').textContent,STORY_FRAMES[i].text);assert.equal($('cinema-image').src,'Assets/Story/'+STORY_FRAMES[i].file);}
 assert.equal($('cinema-next').textContent,'Chọn tướng →');
 stepStoryCinema(-1);assert.equal(storyCinema.index,1);stepStoryCinema(1);stepStoryCinema(1);
 assert.equal(storyCinema,null);assert.equal($('story-cinema').hidden,true);assert.equal(state.meta.storyIntroSeen,true);assert.equal(selected,1);
 assert.equal(r.gold,before.gold);assert.equal(r.hp,before.hp);assert.deepEqual(r.items.map(x=>x.id),before.items);assert.equal(r.currentNode,before.pos);
 save();assert(load());assert(state.meta.storyIntroSeen);
 beginHeroSelection(true);assert.equal(storyCinema,null);assert.equal(selected,2);
 for(const hero of SECTS){
  newRun(true,hero.id);startJourneyStory();assert.equal(storyCinema,null);assert(modal.t.includes(hero.name));assert(modal.b.includes(HERO_MOTIVES[hero.id]));assert(modal.b.includes(mcIdentity(hero.art).sprite));assert(fs.existsSync(mcIdentity(hero.art).sprite));assert(!modal.b.includes(STORY_PROLOGUE));
  storyBook();assert(modal.b.includes(mcIdentity(hero.art).sprite));
 }
 state.meta.storyIntroSeen=false;openStoryCinema();stepStoryCinema(1);closeStoryCinema();assert.equal(state.meta.storyIntroSeen,false);assert.equal(selected,2);
 beginHeroSelection(true);closeStoryCinema();assert(state.meta.storyIntroSeen);assert.equal(storyCinema,null);assert.equal(selected,3);
 for(const f of STORY_FRAMES){assert(fs.existsSync('Assets/Story/'+f.file));assert(f.alt.length>10&&f.text.length>20);}
 console.log('OK 3 illustrated frames before hero selection, skip/replay/save/load, all 6 hero cards, no impact to inventory/health/gold');
}
