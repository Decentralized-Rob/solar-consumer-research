import json, re, urllib.request, urllib.error
from pathlib import Path

def probe(label, url, headers=None):
    request = urllib.request.Request(url, headers={"User-Agent":"SCR-connectivity-audit/1.0","Cache-Control":"no-cache",**(headers or {})})
    try:
        with urllib.request.urlopen(request, timeout=12) as response:
            status = response.status
            body = response.read(1000000)
            cache = response.headers.get("CF-Cache-Status","n/a")
    except urllib.error.HTTPError as e:
        status, body, cache = e.code, e.read(100000), e.headers.get("CF-Cache-Status","n/a")
    except Exception as e:
        print(f"{label}: connection failed ({type(e).__name__})")
        return
    detail = ""
    try:
        value = json.loads(body)
        data = value.get("data") if isinstance(value,dict) else value
        if isinstance(data,list):
            detail = f"; returned rows={len(data)}"
        elif isinstance(value,dict):
            code = str(value.get("code",""))
            if re.fullmatch(r"[A-Za-z0-9_]{1,40}",code): detail = f"; error code={code}"
    except (ValueError,TypeError):
        pass
    print(f"{label}: HTTP {status}; cache={cache}{detail}")

base = "https://solarcomplaint.com"
for label, path in [
    ("Public search","/search?q=Sunrun"),
    ("Application health","/api/health"),
    ("Database resources","/api/resources?state=MA"),
    ("Database guides","/api/guides?state=MA"),
    ("Database updates","/api/updates?state=MA"),
    ("Database search","/api/search?state=MA&q=solar"),
    ("Legacy profile without authentication","/api/profile"),
    ("Legacy questions without authentication","/api/questions"),
]:
    probe(label,base+path)

config=Path("lib/supabase/config.ts").read_text()
url=re.search(r'NEXT_PUBLIC_SUPABASE_URL\s*\|\|\s*"([^"]+)"',config)
key=re.search(r'NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY\s*\|\|\s*"([^"]+)"',config)
if url and key and url.group(1).endswith(".supabase.co"):
    probe("Direct Supabase published resources",url.group(1)+"/rest/v1/resources?select=id&status=eq.published&limit=1",{"apikey":key.group(1),"Accept":"application/json"})
else:
    print("Direct probe skipped: no recognized public configuration")
print("No private rows queried, no writes or notifications attempted. Public reads do not prove private intake writes work.")
