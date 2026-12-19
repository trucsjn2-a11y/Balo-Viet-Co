(()=>{'use strict';const version=806;if(!/^https?:$/.test(location.protocol))return;
let checking=false,panel=null,offered=0,dismissedUntil=0,last=0;
const fresh=(path)=>{const u=new URL(path,location.href);u.searchParams.set('_',Date.now());return u;};
async function check(){
 if(checking||Date.now()-last<15000||Date.now()<dismissedUntil)return;
 checking=true;last=Date.now();
 try{
  const res=await fetch(fresh('version.json'),{cache:'no-store'});if(!res.ok)return;
  const data=await res.json();if(!Number.isSafeInteger(data.build)||data.build<=version||data.build>999999||data.build===offered)return;
  // Verify that the new HTML is actually available before offering reload.
  const html=await fetch(fresh('index.html'),{cache:'no-store'});if(!html.ok||!(await html.text()).includes('data-dt-build="'+data.build+'"'))return;
  panel?.remove();offered=data.build;panel=document.createElement('aside');panel.className='dt-update';panel.setAttribute('role','status');
  const text=document.createElement('span');text.textContent='Có bản cập nhật Dấu Thiêng v'+String(data.version||data.build);
  const apply=document.createElement('button');apply.className='top-btn';apply.textContent='Cập nhật ngay';
  const later=document.createElement('button');later.className='top-btn';later.textContent='Để sau';
  later.onclick=()=>{panel.remove();panel=null;offered=0;dismissedUntil=Date.now()+600000;};
  apply.onclick=()=>{if(!window.DauThiengBeta?.prepareUpdate?.()){text.textContent='Hãy kết thúc trận hoặc thao tác hiện tại, kiểm tra lưu game rồi thử lại.';return;}
   const next=new URL('index.html',location.href);const old=new URL(location.href);next.search=old.search;next.hash=old.hash;next.searchParams.set('v',String(data.build));next.searchParams.set('_update',String(Date.now()));location.replace(next.href);};
  panel.append(text,apply,later);document.body.append(panel);
 }catch{}finally{checking=false;}
}
check();setInterval(check,300000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)check();});
})();
