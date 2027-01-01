from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit
ROOT=Path(__file__).resolve().parents[1]
class Page(HTMLParser):
 def __init__(self): super().__init__(); self.ids=[]; self.links=[]; self.h1=0
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if 'id' in a:self.ids.append(a['id'])
  if tag=='h1':self.h1+=1
  for k in ('href','src'):
   if k in a:self.links.append(a[k])
pages={}
for f in ROOT.rglob('*.html'):
 p=Page();p.feed(f.read_text());pages[f]=p
 assert p.h1==1,(f,p.h1)
 assert len(p.ids)==len(set(p.ids)),(f,'duplicate ID')
for f,p in pages.items():
 for link in p.links:
  u=urlsplit(link)
  if u.scheme or u.netloc: continue
  target=ROOT/u.path.lstrip('/') if u.path.startswith('/') else f.parent/u.path if u.path else f
  if target.is_dir():target/= 'index.html'
  assert target.exists(),(f,link)
  if u.fragment and target in pages: assert u.fragment in pages[target].ids,(f,link)
for name in ('index.html','academy/index.html'):
 p=(ROOT/name).read_text()
 for id in ['program','jadwal','konsultasi','pengajar','faq','testimoni','mitra','reqForm','cForm']:assert f'id="{id}"' in p
 for program in ['Public Speaking','MC Class','Duta Training','English Academy','Arabic Academy',"Qur'an Academy",'Personal Branding','Leadership']:assert program in p
 assert p.count('class="pcard"')==16
 for item in ['AI &amp; Automation','Sales &amp; Customer Relationship','Digital Marketing','Content Creation','Web &amp; Apps Development','Data &amp; Spreadsheet','Entrepreneurship &amp; Digital Business','Career &amp; Professional Skills','Self-paced Learning','Live Class (Reguler)','Bootcamp','Private Class','In-house Training']:
  assert item in p,(name,item)
 assert p.count('data-program=')==16
 assert p.count('name="tipe"')==5
 assert '[Isi testimoni peserta]' not in p and '[Logo mitra]' not in p
assert (ROOT/'apps/index.html').read_text().count('data-featured="true"')==5
print(f'PASS: {len(pages)} pages; headings, unique IDs, local links and anchors, 16 programs including 8 legacy programs, 5 featured apps, no fake placeholders')

assert (ROOT/"apps/index.html").read_text().count('class="eco-app concept"')==7
assert "eco-photo" not in (ROOT/"index.html").read_text()
assert "Foto Dzikry" in (ROOT/"index.html").read_text()

for p in [ROOT/"index.html",ROOT/"apps/index.html",ROOT/"store/index.html"]:
 s=p.read_text();assert "OurPathway" in s and "Dayfold" not in s
 assert "https://dayfold.dzikryardhann.workers.dev/" in s
