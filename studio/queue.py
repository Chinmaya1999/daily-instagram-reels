"""The episode queue, kept in queue.json. Dates are Bengaluru time.
  queue.py next               next episode to build, and how many are ready
  queue.py ready <NNN> <mp4>  publish a built video on the "media" branch and mark it ready
  queue.py plan               rewrite schedule.md
  queue.py post               post the lowest ready episode (at most one a day, once each)
  queue.py post --dry-run     every check, without posting
"post" needs IG_USER_ID. The access token is added by the environment's network proxy and is never stored here."""
import datetime as dt,glob,json,os,re,subprocess,sys,time
os.chdir(os.path.dirname(os.path.abspath(__file__))+'/..')
START='2026-12-29';NOW=dt.datetime.now(dt.timezone(dt.timedelta(hours=5,minutes=30)));TODAY=NOW.date().isoformat()
B='https://graph.facebook.com/v23.0';DRY='--dry-run' in sys.argv
Q=json.load(open('queue.json')) if os.path.exists('queue.json') else {}
T={int(a):b for a,b in re.findall(r'^(\d+)\. (.+)$',open('topics.md').read(),re.M)}
def plan():
    # schedule.md: the real date of posted episodes, then one a day for the rest
    used=any(v.get('date')==TODAY for v in Q.values()) or NOW.hour>=20
    d=max(dt.date.fromisoformat(START),NOW.date()+dt.timedelta(days=used));rows=[]
    for n in sorted(T):
        q=Q.get(str(n),{});s=q.get('status','planned')
        if q.get('date'):x=dt.date.fromisoformat(q['date'])
        else:x=d;d+=dt.timedelta(days=1)
        rows.append(f"| {x:%a %d %b %Y} | 7:07 PM | {n} | {T[n]} | {s} |")
    open('schedule.md','w').write('# Posting schedule\n\nBengaluru time. This page updates itself. If a day is missed, the later dates move by one day.\n\n| Date | Time | Episode | Topic | Status |\n|---|---|---|---|---|\n'+'\n'.join(rows)+'\n')
def save():json.dump(dict(sorted(Q.items(),key=lambda x:int(x[0]))),open('queue.json','w'),indent=1,ensure_ascii=False);open('queue.json','a').write('\n');plan()
def git(*a):return subprocess.run(['git',*a],capture_output=True,text=True)
def push(msg):
    git('add','queue.json','schedule.md');c=git('commit','-m',msg)
    if c.returncode:sys.exit('STOPPED: commit failed: '+c.stdout+c.stderr)
    for w in(0,3,8,20):
        time.sleep(w)
        if git('pull','--rebase','origin','main').returncode:git('rebase','--abort');continue
        if git('push','origin','HEAD:main').returncode==0:return True
    return False
def mine(n,c):
    # true only if the shared record on GitHub holds this run's own claim
    if git('fetch','origin','main').returncode:return False
    r=git('show','FETCH_HEAD:queue.json')
    return r.returncode==0 and json.loads(r.stdout).get(str(n),{}).get('claim')==c
def ready():return sorted(int(k) for k,v in Q.items() if v['status']=='ready')
def api(path,**post):
    a=['curl','-sS','-m','45',f'{B}/{path}']
    for k,v in post.items():a+=['--data-urlencode',f'{k}={v}']
    r=subprocess.run(a,capture_output=True,text=True)
    try:j=json.loads(r.stdout)
    except ValueError:raise RuntimeError('no answer from Instagram: '+(r.stderr or r.stdout)[:300])
    if 'error' in j:raise RuntimeError('Instagram: '+j['error'].get('message','error')[:300])
    return j
def out(*a,**k):
    c=subprocess.run(['git',*a],capture_output=True,text=True,**k)
    if c.returncode:sys.exit('STOPPED: git '+a[0]+': '+c.stderr[-400:])
    return c.stdout.strip()
def media(n,f):
    # "media" is one commit that holds only the videos still waiting, so the repository stays small
    old=git('ls-remote','origin','refs/heads/media').stdout.split();keep={}
    if old:
        out('fetch','-q','--depth','1','origin','media')
        for l in out('ls-tree','FETCH_HEAD').splitlines():
            m,name=l.split('\t')
            if int(name[:3]) in ready():keep[name]=l
    keep[f'{n:03d}.mp4']=f"100644 blob {out('hash-object','-w',f)}\t{n:03d}.mp4"
    c=out('commit-tree','-m','Videos waiting to be posted',out('mktree',input='\n'.join(keep.values())+'\n'))
    out('push','-q',f"--force-with-lease=refs/heads/media:{old[0] if old else ''}",'origin',f'{c}:refs/heads/media')
    repo=re.search(r'([\w.-]+/[\w.-]+?)(\.git)?$',out('remote','get-url','origin'))[1]
    return f'https://raw.githubusercontent.com/{repo}/media/{n:03d}.mp4'
cmd=sys.argv[1] if len(sys.argv)>1 else ''
if cmd=='plan':plan();print('schedule.md updated')
elif cmd=='next':
    n=next((k for k in sorted(T) if str(k) not in Q),None)
    print(f'ready: {ready()}\nposted: {sum(v["status"]=="posted" for v in Q.values())}\nnext to build: {n}. {T[n]}' if n else f'ready: {ready()}\nALL EPISODES ARE BUILT')
elif cmd=='ready':
    n=int(sys.argv[2]);f=sys.argv[3]
    if n not in T or Q.get(str(n),{}).get('status') in('posting','posted','unclear'):sys.exit('STOPPED: unknown or already used episode')
    if not glob.glob(f'episodes/{n:03d}-*/caption.txt') or not os.path.getsize(f):sys.exit('STOPPED: no caption or empty video')
    url=media(n,f)
    for w in(2,5,10,20,30):
        time.sleep(w);h=subprocess.run(['curl','-sSIL','-m','30',url],capture_output=True,text=True).stdout.lower()
        if f'content-length: {os.path.getsize(f)}' in h:break
    else:sys.exit('STOPPED: the uploaded video cannot be read back from '+url)
    Q[str(n)]={'status':'ready','topic':T[n],'url':url};save();print('ready:',ready())
elif cmd=='post':
    if TODAY<START and not DRY:sys.exit(f'NOTHING POSTED: posting starts on {START}')
    if any(v.get('date')==TODAY for v in Q.values()) and not DRY:sys.exit('NOTHING POSTED: today already has a post or an attempt')
    U=os.environ['IG_USER_ID'];R=ready()
    if not R:sys.exit('NOTHING POSTED: no episode is ready')
    n=R[0];q=Q[str(n)];cap=open(glob.glob(f'episodes/{n:03d}-*/caption.txt')[0]).read().strip()
    if not cap.upper().startswith(f'EPISODE {n}:'):sys.exit('NOTHING POSTED: caption does not match the episode')
    old=[m for m in api(f'{U}/media?fields=caption,timestamp&limit=50')['data'] if re.search(rf'\bEPISODE {n}\b|\bEP[- ]?{n}\b',(m.get('caption') or '').upper())]
    if old:sys.exit(f"NOTHING POSTED: the account already has episode {n}, from {old[0]['timestamp']}")
    if DRY:print(f'dry run OK: would post episode {n}: {T[n]}');sys.exit()
    c=os.urandom(8).hex();q.update(status='posting',date=TODAY,claim=c);save()
    # a unique claim: if two runs start together, only one can win, and the other posts nothing
    if not push(f'Start posting episode {n}') or not mine(n,c):
        git('reset','--hard','HEAD~1');sys.exit('NOTHING POSTED: could not claim the episode, or another run already has it')
    def back(why):
        q.update(status='ready');q.pop('date');q.pop('claim');save();push(f'Episode {n} was not posted');sys.exit('NOTHING POSTED: '+why)
    try:
        c=api(f'{U}/media',media_type='REELS',video_url=q['url'],caption=cap,share_to_feed='true')['id']
        for _ in range(72):
            s=api(f'{c}?fields=status_code,status')
            if s['status_code']!='IN_PROGRESS':break
            time.sleep(5)
    except RuntimeError as e:back(str(e))
    if s['status_code']!='FINISHED':back(s['status'])
    try:i=api(f'{U}/media_publish',creation_id=c)['id']
    except RuntimeError as e:  # it may have gone out, so never try this episode again by itself
        q.update(status='unclear');save();push(f'Episode {n} needs a look');sys.exit(f'UNCLEAR: episode {n} may or may not be on the account. {e}')
    q.update(status='posted',media_id=i);q.pop('url');q.pop('claim');save();ok=push(f'Posted episode {n}')
    try:link=api(f'{i}?fields=permalink')['permalink']
    except RuntimeError:link='(link not available)'
    print(f'POSTED episode {n}: {T[n]} {link}\nstill ready: {ready()}'+('' if ok else '\nWARNING: the record was not pushed; push queue.json now'))
else:sys.exit(__doc__)
