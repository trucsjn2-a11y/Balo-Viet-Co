/* Dấu Thiêng — GitHub Pages + Firebase (client-only; no Python/HTTP server). */
(() => {
'use strict';
const api=window.DauThiengBeta,d=document.getElementById('beta-dialog');
if(!api||!d)return;
const cfg=window.DAU_THIENG_FIREBASE_CONFIG||{};
const configured=()=>['apiKey','authDomain','projectId','appId'].every(k=>typeof cfg[k]==='string'&&cfg[k].trim());
const sdk='https://www.gstatic.com/firebasejs/12.16.0/';
const el=(tag,txt,cls)=>{const o=document.createElement(tag);if(txt!==undefined&&txt!==null)o.textContent=txt;if(cls)o.className=cls;return o;};
const vnDay=()=>new Date(Date.now()+7*3600000).toISOString().slice(0,10);
const bytes=s=>new TextEncoder().encode(s).length;
let body,status,fb,auth,db,loading,epoch=0;
const say=msg=>{if(status)status.textContent=msg;};
function friendly(e){
 const messages={'auth/popup-closed-by-user':'Bạn đã đóng cửa sổ đăng nhập.','auth/popup-blocked':'Trình duyệt chặn popup. Cho phép cửa sổ bật lên rồi thử lại.','auth/unauthorized-domain':'Chưa thêm domain GitHub Pages vào Authorized domains của Firebase.','auth/operation-not-allowed':'Chưa bật phương thức đăng nhập này trong Firebase Authentication.','auth/invalid-credential':'Email hoặc mật khẩu không đúng.','auth/email-already-in-use':'Email đã có tài khoản. Hãy đăng nhập hoặc đặt lại mật khẩu.','auth/weak-password':'Mật khẩu quá yếu.','auth/too-many-requests':'Quá nhiều yêu cầu. Hãy thử lại sau.','auth/network-request-failed':'Không kết nối được Firebase.','permission-denied':'Firestore từ chối quyền truy cập. Kiểm tra Rules và đăng nhập.','unavailable':'Không kết nối được Firestore. Hãy thử lại khi có mạng.'};
 return messages[e?.code]||e?.message||'Không kết nối được Firebase.';
}
async function init(){
 if(fb)return;
 if(!loading)loading=(async()=>{
 const [appLib,authLib,dbLib]=await Promise.all([import(sdk+'firebase-app.js'),import(sdk+'firebase-auth.js'),import(sdk+'firebase-firestore.js')]);
 const app=appLib.initializeApp(cfg,'dau-thieng');
 auth=authLib.getAuth(app);db=dbLib.getFirestore(app);
 await auth.authStateReady();
 fb={...authLib,...dbLib};
 })().catch(e=>{loading=null;throw e;});
 await loading;
}
function btn(label,fn,parent=body){
 const b=el('button',label,'top-btn');b.type='button';parent.append(b);
 b.onclick=async()=>{if(b.disabled)return;b.disabled=true;try{await fn();}catch(e){say(friendly(e));}finally{b.disabled=false;}};
 return b;
}
function reset(){
 d.replaceChildren();
 const head=el('header',null,'beta-header');head.append(el('h2','Tài khoản & thử thách ngày'));
 const close=el('button','Đóng','top-btn');close.onclick=()=>d.close();head.append(close);d.append(head);
 body=el('div',null,'beta-body');status=el('p',null,'beta-status');status.setAttribute('role','status');d.append(body,status);
}
function privateRef(uid){return fb.doc(db,'dauThiengSaves',uid);}
function dailyRef(day,uid){return fb.doc(db,'dauThiengDaily',day,'scores',uid);}
function signedUser(uid){if(auth.currentUser?.uid!==uid)throw Error('Tài khoản đã thay đổi. Hãy thử lại.');}
function readSave(snapshot){
 if(!snapshot.exists())return null;
 const data=snapshot.data();if(!Number.isSafeInteger(data.revision)||typeof data.payload!=='string')throw Error('Bản lưu trên mây không hợp lệ.');
 const save=JSON.parse(data.payload);
 if(!api.validate(save))throw Error('Bản lưu trên mây không tương thích.');
 return {revision:data.revision,save};
}
function loginPanel(){
 const p=el('section',null,'beta-panel');p.append(el('h3','Tài khoản Google'),el('p','Đăng nhập Gmail để lưu hành trình và gửi điểm thử thách. Không cần tạo mật khẩu riêng.'));
 btn('Đăng nhập bằng Google',async()=>{
 const provider=new fb.GoogleAuthProvider();provider.setCustomParameters({prompt:'select_account'});
 await fb.signInWithPopup(auth,provider);await refresh();say('Đã đăng nhập.');
 },p);
 const form=el('section',null,'beta-panel');form.append(el('h3','Tài khoản bằng Gmail'));
 const email=el('input'),password=el('input');email.type='email';email.placeholder='Địa chỉ Gmail';email.autocomplete='email';password.type='password';password.placeholder='Mật khẩu riêng của game (ít nhất 8 ký tự)';password.autocomplete='current-password';email.setAttribute('aria-label','Gmail');password.setAttribute('aria-label','Mật khẩu game');form.append(email,password);
 const address=()=>{const v=email.value.trim().toLowerCase();if(!/^[^\s@]+@gmail\.com$/.test(v))throw Error('Nhập địa chỉ Gmail hợp lệ.');return v;};
 const actions=el('div',null,'beta-actions');form.append(actions);
 btn('Đăng nhập',async()=>{await fb.signInWithEmailAndPassword(auth,address(),password.value);password.value='';await refresh();},actions);
 btn('Đăng ký',async()=>{if(password.value.length<8)throw Error('Mật khẩu cần ít nhất 8 ký tự.');const result=await fb.createUserWithEmailAndPassword(auth,address(),password.value);password.value='';await refresh();await fb.sendEmailVerification(result.user);say('Đã gửi thư xác minh. Kiểm tra Gmail và thư rác.');},actions);
 btn('Quên mật khẩu',async()=>{await fb.sendPasswordResetEmail(auth,address());say('Nếu tài khoản tồn tại, thư đặt lại mật khẩu sẽ được gửi.');},actions);
 form.append(el('p','Không dùng mật khẩu Gmail thật. Hãy tạo mật khẩu riêng cho game.'));
 body.append(p,form);
}
function accountPanel(user){
 const p=el('section',null,'beta-panel');p.append(el('h3','Tài khoản: '+(user.displayName||user.email||'Người chơi')));
 const row=el('div',null,'beta-actions');p.append(row);
 const uid=user.uid;
 if(!api.dailyDate){
 btn('Lưu lên mây',async()=>{
 const save=api.saveData();if(!api.validate(save))throw Error('Bản lưu hiện tại không hợp lệ.');
 const payload=JSON.stringify(save);if(bytes(payload)>800000)throw Error('Bản lưu vượt giới hạn lưu online. Hãy xuất JSON để giữ tiến trình.');
 signedUser(uid);const ref=privateRef(uid),old=await fb.getDocFromServer(ref);
 const revision=old.exists()?old.data().revision:0;
 if(!Number.isSafeInteger(revision)||revision<0)throw Error('Phiên bản bản lưu không hợp lệ.');
 if(old.exists()&&!confirm('Thay bản lưu trên mây bằng tiến trình trên thiết bị này?'))return;
 signedUser(uid);
 await fb.runTransaction(db,async tx=>{
 signedUser(uid);const current=await tx.get(ref),actual=current.exists()?current.data().revision:0;
 if(actual!==revision)throw Error('Bản lưu vừa thay đổi trên thiết bị khác. Hãy tải lại trước khi ghi.');
 tx.set(ref,{revision:revision+1,payload,updatedAt:fb.serverTimestamp()});
 });
 say('Đã lưu lên Firebase.');
 },row);
 btn('Tải bản lưu',async()=>{
 signedUser(uid);const data=readSave(await fb.getDocFromServer(privateRef(uid)));
 if(!data)throw Error('Tài khoản chưa có bản lưu trên mây.');
 if(confirm('Thay tiến trình trên máy này bằng bản lưu trên mây?')){signedUser(uid);if(!api.restore(data.save))throw Error('Không thể nạp bản lưu.');}
 },row);
 p.append(el('p','Lưu/tải thủ công để tránh ghi đè. Đăng xuất không xóa tiến trình trên máy.'));
 }else{
 const r=api.dailyResult();p.append(el('p',r.cleared+'/4 hồi · '+r.steps+'/28 chặng'));
 if(r.finished){
 const name=el('input');name.placeholder='Biệt danh xếp hạng (2–24 ký tự)';name.maxLength=24;name.setAttribute('aria-label','Biệt danh xếp hạng');p.append(name);
 btn('Gửi kết quả',async()=>{
 const nickname=name.value.trim();if(nickname.length<2||nickname.length>24||nickname.includes('@')||/[\x00-\x1f]/.test(nickname))throw Error('Nhập biệt danh hợp lệ, không dùng địa chỉ email.');
 const result=api.dailyResult();if(!result.finished||result.date!==vnDay())throw Error('Thử thách này đã hết ngày hoặc chưa hoàn thành.');
 signedUser(uid);const ref=dailyRef(result.date,uid);
 await fb.runTransaction(db,async tx=>{
 signedUser(uid);const old=await tx.get(ref);if(old.exists())throw Error('Tài khoản đã gửi kết quả ngày này.');
 tx.set(ref,{nickname,hero:result.hero,cleared:result.cleared,steps:result.steps,score:result.cleared*100+result.steps,createdAt:fb.serverTimestamp()});
 });
 await refresh();say('Đã gửi kết quả.');},p);
 }else p.append(el('p','Hoàn thành hoặc thất bại rồi gửi kết quả.'));
 }
 btn('Đăng xuất',async()=>{await fb.signOut(auth);await refresh();say('Đã đăng xuất.');},row);
 body.append(p);
}
async function refresh(){
 const token=++epoch;
 if(!d.open)return;
 body.replaceChildren();say('');
 const user=auth.currentUser;if(!user){loginPanel();return;}
 if(user.emailVerified===false){const p=el('section',null,'beta-panel');p.append(el('h3','Xác minh Gmail'),el('p','Mở thư xác minh trước khi sử dụng lưu online.'));body.append(p);btn('Gửi lại thư xác minh',async()=>{await fb.sendEmailVerification(user);say('Đã gửi thư xác minh.');},p);btn('Tôi đã xác minh',async()=>{await fb.reload(user);await user.getIdToken(true);await refresh();},p);btn('Đăng xuất',async()=>{await fb.signOut(auth);await refresh();},p);return;}
 accountPanel(user);
 const p=el('section',null,'beta-panel');p.append(el('h3','Bảng xếp hạng · '+vnDay()),el('p','Kết quả do game báo cáo; chưa xác minh chống gian lận. Chỉ công khai biệt danh đã nhập, không hiển thị Gmail.'));
 body.append(p);
 try{
 const q=fb.query(fb.collection(db,'dauThiengDaily',vnDay(),'scores'),fb.orderBy('score','desc'),fb.limit(100));
 const snap=await fb.getDocsFromServer(q);
 if(token!==epoch||!d.open)return;
 if(snap.empty)p.append(el('p','Chưa có kết quả.'));
 else {const t=el('table',null,'beta-table');const h=el('tr');for(const v of ['Hạng','Người chơi','Hồi','Chặng'])h.append(el('th',v));t.append(h);
 snap.docs.forEach((doc,i)=>{const r=doc.data(),tr=el('tr');for(const v of [i+1,r.nickname,r.cleared+'/4',r.steps+'/28'])tr.append(el('td',String(v)));t.append(tr);});p.append(t);}
 }catch(e){if(token===epoch&&d.open)p.append(el('p',friendly(e)));}
}
async function open(){
 reset();if(!d.open)d.showModal();
 if(location.protocol==='file:'){body.append(el('p','Bạn đang chơi offline. Đăng nhập Google có trên bản GitHub Pages (HTTPS) sau khi cấu hình Firebase.'));return;}
 if(!configured()){body.append(el('p','Game chưa được kết nối Firebase. Chơi offline vẫn bình thường. Chủ game cần điền Firebase Web Config và bật Google Sign-In.'));return;}
 say('Đang kết nối Firebase…');try{await init();await refresh();}catch(e){say(friendly(e));}
}
document.getElementById('online-btn')?.addEventListener('click',open);
})();
