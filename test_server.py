import json, tempfile, threading, urllib.request, urllib.error, http.cookiejar
from types import SimpleNamespace
from pathlib import Path
from server import App,today,hero_for
with tempfile.TemporaryDirectory() as tmp:
    app=App(SimpleNamespace(db=str(Path(tmp)/'test.db'),host='127.0.0.1',port=0,origin=None))
    threading.Thread(target=app.serve_forever,daemon=True).start()
    base=f'http://127.0.0.1:{app.server_port}'
    def client():
        return urllib.request.build_opener(urllib.request.HTTPCookieProcessor(http.cookiejar.CookieJar()))
    a,b=client(),client()
    def call(c,path,data=None,status=200,origin=base,headers=None):
        h={'Origin':origin,'Content-Type':'application/json'};h.update(headers or {})
        req=urllib.request.Request(base+path,data=json.dumps(data).encode() if data is not None else None,headers=h)
        try:r=c.open(req)
        except urllib.error.HTTPError as e:r=e
        assert r.code==status,(r.code,status,path)
        raw=r.read()
        return json.loads(raw) if r.headers.get_content_type()=='application/json' else raw
    assert b'Dau' in call(a,'/Assets/online.js') or b'beta' in call(a,'/Assets/online.js')
    call(a,'/Assets/../server.py',status=404)
    call(a,'/api/session',status=403,headers={'Host':'evil.example'})
    for c,name in [(a,'testerA'),(b,'testerB')]:
        call(c,'/api/register',{'name':name,'password':'unique-password'})
        assert call(c,'/api/session')['name']==name
    assert call(a,'/api/save')['revision']==0
    save={'run':{'nodes':[{}]*24,'items':[],'marker':'A'},'meta':{}}
    assert call(a,'/api/save',{'revision':0,'save':save})['revision']==1
    assert call(b,'/api/save')['save'] is None
    call(a,'/api/save',{'revision':0,'save':save},409)
    call(a,'/api/save',{'revision':1,'save':save},403,origin='https://evil.example')
    assert call(a,'/api/save')['save']==save
    result={'date':today(),'hero':hero_for(today()),'cleared':3,'steps':24,'finished':True}
    call(a,'/api/daily',result);call(a,'/api/daily',result,409)
    call(b,'/api/daily',{**result,'cleared':4,'steps':28})
    board=call(b,'/api/leaderboard');assert board['rows'][0]['name']=='testerB' and not board['verified']
    call(a,'/api/logout',{});call(a,'/api/save',status=401)
    call(a,'/api/login',{'name':'testerA','password':'incorrect-password'},401)
    call(a,'/api/login',{'name':'testerA','password':'unique-password'})
    assert call(a,'/api/save')['revision']==1
    app.shutdown();app.server_close()
print('OK HTTP static traversal/Host/Origin checks, two account isolation, revisions, login/logout, daily ranking and duplicate rejection')
