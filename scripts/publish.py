"""Publish one Reel, once.
usage: IG_USER_ID=... python3 scripts/publish.py <public video url> reels/<date-slug>/caption.txt [--dry-run]
The access token is added by the environment's network proxy; it is never in this repository."""
import json,os,subprocess,sys,time
B='https://graph.facebook.com/v23.0';U=os.environ['IG_USER_ID'];url=sys.argv[1];cap=open(sys.argv[2]).read().strip()
def api(path,**post):
    a=['curl','-sS','-m','45',f'{B}/{path}']
    for k,v in post.items():a+=['--data-urlencode',f'{k}={v}']
    r=json.loads(subprocess.check_output(a))
    if 'error' in r:sys.exit('INSTAGRAM ERROR: '+json.dumps(r['error'],ensure_ascii=False))
    return r
for m in api(f'{U}/media?fields=id,caption,timestamp&limit=25')['data']:
    if (m.get('caption') or '').strip()==cap:sys.exit(f"ALREADY POSTED: {m['id']} at {m['timestamp']}")
if '--dry-run' in sys.argv:sys.exit(print('dry run OK: connected, caption not posted before'))
c=api(f'{U}/media',media_type='REELS',video_url=url,caption=cap,share_to_feed='true')['id']
for _ in range(60):
    s=api(f'{c}?fields=status_code,status')
    if s['status_code']=='FINISHED':break
    if s['status_code'] in('ERROR','EXPIRED'):sys.exit('NOT POSTED: '+s['status'])
    time.sleep(5)
else:sys.exit('NOT POSTED: Instagram was still processing after 5 minutes')
# Never retried: a failure here may still have posted, so look at the account first.
i=api(f'{U}/media_publish',creation_id=c)['id']
print(json.dumps({'media_id':i,**api(f'{i}?fields=permalink,timestamp')}))
