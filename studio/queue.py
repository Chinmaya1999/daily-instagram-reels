"""The episode queue, kept in queue.json. Dates are Bengaluru time.
  queue.py next               next episode to build, and how many are ready
  queue.py ready <NNN> <url>  mark a built and uploaded episode as ready
  queue.py post               post the lowest ready episode (at most one a day, once each)
  queue.py post --dry-run     every check, without posting
"post" needs IG_USER_ID. The access token is added by the environment's network proxy and is never stored here."""
import datetime as dt,glob,json,os,re,subprocess,sys,time
os.chdir(os.path.dirname(os.path.abspath(__file__))+'/..')
START='2026-12-29';NOW=dt.datetime.now(dt.timezone(dt.timedelta(hours=5,minutes=30)));TODAY=NOW.date().isoformat()
B='https://graph.facebook.com/v23.0';DRY='--dry-run' in sys.argv
Q=json.load(open('queue.json')) if os.path.exists('queue.json') else {}
T={int(a):b for a,b in re.findall(r'^(\d+)\. (.+)$',open('topics.md').read(),re.M)}
def save():json.dump(dict(sorted(Q.items(),key=lambda x:int(x[0]))),open('queue.json','w'),indent=1,ensure_ascii=False);open('queue.json','a').write('\n')
def git(*a):return subprocess.run(['git',*a],capture_output=True,text=True)
def push(msg):
    git('add','queue.json');c=git('commit','-m',msg)
    if c.returncode:sys.exit('STOPPED: commit failed: '+c.stdout+c.stderr)
    for w in(0,3,8,20):
        time.sleep(w);git('pull','--rebase','origin','main')
        if git('push','origin','HEAD:main').returncode==0:return True
    return False
def ready():return sorted(int(k) for k,v in Q.items() if v['status']=='ready')
def api(path,**post):
    a=['curl','-sS','-m','45',f'{B}/{path}']
    for k,v in post.items():a+=['--data-urlencode',f'{k}={v}']
    r=subprocess.run(a,capture_output=True,text=True)
    try:j=json.loads(r.stdout)
    except ValueError:raise RuntimeError('no answer from Instagram: '+(r.stderr or r.stdout)[:300])
    if 'error' in j:raise RuntimeError('Instagram: '+j['error'].get('message','error')[:300])
    return j
cmd=sys.argv[1] if len(sys.argv)>1 else ''
if cmd=='next':
    n=next((k for k in sorted(T) if str(k) not in Q),None)
    print(f'ready: {ready()}\nposted: {sum(v["status"]=="posted" for v in Q.values())}\nnext to build: {n}. {T[n]}' if n else f'ready: {ready()}\nALL EPISODES ARE BUILT')
elif cmd=='ready':
    n=int(sys.argv[2]);url=sys.argv[3]
    if n not in T or Q.get(str(n),{}).get('status') in('posting','posted','unclear'):sys.exit('STOPPED: unknown or already used episode')
    if not glob.glob(f'episodes/{n:03d}-*/caption.txt') or not url.startswith('https://'):sys.exit('STOPPED: no caption or bad url')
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
    q.update(status='posting',date=TODAY);save()
    if not push(f'Start posting episode {n}'):sys.exit('NOTHING POSTED: could not push the claim')
    def back(why):
        q.update(status='ready');q.pop('date');save();push(f'Episode {n} was not posted');sys.exit('NOTHING POSTED: '+why)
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
    q.update(status='posted',media_id=i);q.pop('url');save();ok=push(f'Posted episode {n}')
    try:link=api(f'{i}?fields=permalink')['permalink']
    except RuntimeError:link='(link not available)'
    print(f'POSTED episode {n}: {T[n]} {link}\nstill ready: {ready()}'+('' if ok else '\nWARNING: the record was not pushed; push queue.json now'))
else:sys.exit(__doc__)
