
import json, csv, re, subprocess, datetime, pathlib
P = pathlib.Path('/Users/cgas/dev/gasgarth-genealogy')
FG='https://www.findagrave.com/memorial/'
FS='https://ancestors.familysearch.org/en/'
WT='https://www.wikitree.com/wiki/'
def fg(x): return ('Find a Grave', FG+x)
people = {}
def add(n, given, last, years, conf, about, nxt, src, full=None, photos=None):
    e = dict(given=given, last=last, conf=conf, about=about, src=src)
    if years: e['years']=years
    if nxt: e['next']=nxt
    if full: e['full']=full
    if photos: e['photos']=photos
    people[n]=e

# Overman and Austin
marker=[['A10-1','Shared marker, Lakeview Memorial Gardens, Avon Park']]
add(10,'Earl Berton','Overman','1913–1998','medium','Born June 18, 1913, in Scottsburg, Indiana. Lived in Thorntown, Indiana, in 1940 and died in Highlands County, Florida. The link to Berle rests on the surname, a 1940 draft card naming Addellyce, and their shared marker.','Berle’s birth record or the 1950 census would confirm that he is Berle’s father.',[('Find a Grave',FG+'74784849/earl_berton-overman')],photos=marker)
add(11,'Addellyce Flora','Austin','1916–2004','high','Born in Brooklyn, New York, in October 1916 and died in July 2004 in Ocala, Florida. A 2004 newspaper notice names Berle as her daughter.','Her 1916 Brooklyn birth certificate would document her parents.',[('Ocala notice, 2004','https://www.ocala.com/story/news/2004/07/26/obituaries/31313857007/'),fg('74784953/addellyce-flora-overman')],photos=marker)
add(20,'Charles H.','Overman','1877–1967','high','Born in Scottsburg, Indiana, and died in Indianapolis. He married Leota Mount on March 1, 1899.','',[fg('61779206/charles_h-overman')])
add(21,'Leota Mary','Mount','1879–1950','high','Born in Scott County, Indiana, and died in Indianapolis. Her place as Earl’s mother is well supported; her own parents are less certain.','Her death certificate or the 1880 census would confirm her parents.',[fg('61779133/leota_mary-overman')])
add(22,'Edward M.','Austin','','medium','Known only by name, from a Social Security index entry for his daughter.','The 1920 census of the household should show his age and birthplace.',[fg('74784953/addellyce-flora-overman')])
add(23,'Addellyce E.','Gouy','','medium','Known only by name, from a Social Security index entry for her daughter.','Her daughter’s birth certificate would confirm the name and give a birthplace.',[fg('74784953/addellyce-flora-overman')])
add(40,'Patrick Henry','Overman','1839–1913','high','Born in Clark County, Indiana. Served in the 59th Indiana Infantry in 1864 and 1865 and worked as a wagon maker. Died in Scottsburg.','His death certificate or pension file would confirm his parents.',[fg('107751809/patrick_henry-overman')])
add(41,'Nancy Jane','Coker','1838–1930','high','Born in Calloway County, Kentucky, and married Patrick on December 31, 1861. Her obituary names her parents and her son Charles.','',[fg('107752067/nancy_jane-overman')])
add(42,'Thomas J. M.','Mount','1850–1934','medium','Thomas Jefferson McClellan Mount, born in Scott County, Indiana, died in Indianapolis.','A marriage record would tie him to Leota.',[fg('58615146/thomas_jefferson_mcclellan-mount')])
add(43,'Mary E. A.','Stark','1857–1942','medium','Mary Elizabeth A. Stark, Leota’s mother according to grave page links. Her parents are not known.','',[fg('58615124/mary_elizabeth_a-mount')])
add(80,'Samuel C.','Overman','1816–1906','medium','Married Mary Ann Campbell. A grave in Camargo, Illinois, is attributed to him, but it may be a different Samuel.','An Illinois death record that names Patrick or Clark County.',[fg('87308320/samuel_c-overman')])
add(81,'Mary Ann','Campbell','1816–1847','medium','Born in Clark County, Indiana. Patrick’s mother.','',[fg('163409393/mary_ann-overman')])
add(82,'Isaac','Coker','1812–1905','high','Reverend Isaac Coker, born in Rowan County, North Carolina, died in Vienna, Indiana.','',[fg('111635324/isaac-coker')])
add(83,'Jane','Furches','1809–1873','high','Born in North Carolina. She is well supported as Nancy’s mother; the surname Furches less so.','',[fg('111635748/jane-coker')])
add(84,'Thomas J.','Mount','1823–1911','medium','Reverend Thomas Jefferson Mount, born and died in Scott County, Indiana.','Scott County marriage and probate records.',[fg('58615182/thomas_jefferson-mount')])
add(85,'Deliah S. E.','Applegate','1830–1912','medium','Deliah Susannah Elizabeth Applegate, born in Scott County, Indiana. Grave page links suggest she and Thomas were first cousins.','Scott County marriage and probate records.',[fg('58615194/deliah_susannah_elizabeth-mount')])
add(162,'Joseph B.','Campbell','1788–1855','medium','Died in Clark County, Indiana.','',[fg('117300304/joseph_b-campbell')])
add(163,'Mary','Campbell','1791–1864','medium','Joseph’s wife. Her surname at birth is not known.','',[fg('117300304/joseph_b-campbell')])
add(168,'John Thomas','Mount','1802–1840','medium','Born in Shelby County, Kentucky. Married Nancy Applegate in Scott County, Indiana, in 1822.','',[fg('13696599/john_thomas-mount')])
add(169,'Nancy','Applegate','1802–1875','medium','Born in Lee County, Virginia, and died in Scott County, Indiana.','',[fg('13696608/nancy-mount')])
add(170,'Thomas J.','Applegate','1797–1858','medium','Born in Lee County, Virginia. Married Sally Lovett there in 1817. Grave pages show him as Nancy’s brother, so their parents appear twice on this chart.','',[fg('142572162/thomas_jefferson-applegate')])
add(171,'Sarah','Lovett','1797–1840','medium','Known as Sally. Born in Lee County, Virginia, and died in Scott County, Indiana.','',[fg('24208557/sarah-applegate')])
add(336,'Matthias','Mount','1767–1848','low','Listed as John’s father on a volunteer grave page.','Probate records.',[fg('13696599/john_thomas-mount')])
add(337,'Elizabeth','Stephenson','1776–1805','low','Listed as John’s mother. The page also gives her a child born when she was about 15, so check this family.','',[fg('13696599/john_thomas-mount')])
for n,child in ((338,'13696608/nancy-mount'),(340,'142572162/thomas_jefferson-applegate')):
    add(n,'Hezekiah','Applegate','1753–1830','low','Reverend Hezekiah Applegate, listed on volunteer grave pages. He appears twice because two of his children are on this chart.','Lee County, Virginia, records.',[fg(child)])
    add(n+1,'Susan','Brittain','1766–1829','low','Also recorded as Sarah Susan Britton. She appears twice on this chart.','',[fg(child)])

# Datz and Babul
vlad=('Find a Grave',FG+'112479665')
mary=('Ancestry index','https://www.ancestry.com/genealogy/records/mary-babul-24-3v7z5n')
felix=('Ancestry index','https://www.ancestry.com/genealogy/records/felix-babul-24-6q3tk1')
add(12,'Vladimir','Datz','1910–1985','medium','Vladimir William Melko Datz, born April 4, 1910, died January 11, 1985. His grave page links him to Richard and to Mary.','His birth certificate or Social Security application should name his parents. His gravestone is shared with George and Julia Basalyga; Julia may be his mother, which is only a guess.',[vlad])
add(13,'Mary Josephine','Babul','1916–1997','medium','Born January 5, 1916, died June 23, 1997.','Her birth record should settle her mother’s maiden name.',[mary])
add(26,'Felix','Babul','1886–1935','medium','Born September 26, 1886, in Vilna, and died January 8, 1935, in Manhattan.','His 1935 death certificate, held by the New York City archive, may name his parents.',[felix])
add(27,'Karolina','Wojcik','about 1887–1976','medium','Felix’s wife. Ancestry gives Wojcik as her maiden name, which is less certain than the rest. Another source says Herchel.','Mary’s birth record.',[mary])

# Houston, Pitman, Melson, Simms
rig=('Family tree, FamilySearch',FS+'L2NW-QS7/rigdon-a-houston-1859-1909')
add(28,'Rigdon A.','Houston','1859–1909','medium','Born in Coweta County and died in Corinth, Heard County, Georgia. The step from Leo to Rigdon and Jennie is the weakest on this line, and every older Houston, Pitman, Melson and Simms here depends on it.','The 1900 census of Rigdon’s household or Leo’s death certificate.',[rig,fg('112345947')],photos=[['A28-1','Headstone, Corinth Cemetery']])
add(29,'Jennie I.','Pitman','1862–1934','medium','Born and died in Corinth, Georgia. A 1930 census index places her in Leo’s household in Cobb County.','Her 1934 Georgia death certificate.',[('1930 census index',FS+'21RP-2LG/jennie-i-pitman-1862-1934'),fg('113459408')])
add(56,'Leonidas A.','Houston','1834–1910','medium','A private in the Georgia State Troopers, Confederate Army. Orphaned by 1852. His two stones disagree on whether he died in February or June.','The 1860 or 1870 census of his household.',[fg('97777524')],photos=[['A56-1','Family headstone'],['A56-2','Military marker']])
add(57,'Penelope A.','Melson','about 1837–1921','medium','Married Leonidas in Coweta County in 1855 and died in Corinth. A grandfather’s will and an estate receipt show her descent.','',[fg('97777548')])
add(58,'Isaac Henry','Pitman','1821–1885','medium','Reverend Isaac Henry Pitman of Corinth, Georgia. A newspaper death notice from December 1885 is reprinted on his grave page.','The 1870 census should show Jennie at about age 7.',[fg('112345785'),('Family tree, FamilySearch',FS+'2CBB-H4T/isaac-henry-pitman-1821-1885')])
add(59,'Mary K.','Waites','1816–1892','medium','Died in Corinth. An indexed death record of a son supports her maiden name. Her parents are not known.','',[('Family tree, FamilySearch',FS+'2CBB-HCH/mary-k-waites-1816-1892')])
add(112,'Alexander P.','Houston','1808–1849','medium','Alexander Pleasant Houston. Married Martha Webb in Elbert County, Georgia, in 1829.','Martha’s 1852 estate file and the guardianship papers.',[('Family tree, FamilySearch',FS+'LH8Q-QMC/alexander-pleasant-houston-1808-1849')])
add(113,'Martha','Webb','about 1805–1852','medium','Known as Patsy. Born in Elbert County, Georgia. Married Joseph Deadwyler before Alexander.','Her 1852 estate file, Coweta County.',[('Family tree, FamilySearch',FS+'27DS-H7W/martha-patsy-webb-1805-1852')])
add(114,'Appleton W.','Melson','about 1801–1870s','high','Appleton White Melson, born in Hancock County, Georgia, died in Coweta County.','',[('WikiTree',WT+'Melson-236')])
add(115,'Penelope H.','Simms','1807–1837','high','Born in Hancock County, Georgia. Married Appleton in 1824. Her father’s will names her daughter among the grandchildren.','',[('WikiTree',WT+'Sims-2183')])
add(116,'John','Pitman','1785–1831','low','From user-built family trees only.','Halifax County, North Carolina, and Henry County, Georgia, records.',[('Family tree, FamilySearch',FS+'G8Z1-JWD/john-pitman-1785-1831')])
add(117,'Mary','Dortch','1785–1853','low','Known as Polly. From user-built family trees only.','',[('Family tree, FamilySearch',FS+'G8Z1-JWD/john-pitman-1785-1831')])
add(228,'Daniel','Melson','about 1746–1827','low','From an online tree. No record was found.','',[('WikiTree',WT+'Melson-135')])
add(229,'Mary','Grace','born about 1766–1775','medium','Born in Maryland. She was living in John Simms’s household in 1850.','',[('WikiTree',WT+'Simms-725')])
add(230,'John','Simms','about 1782–1864','high','John Llewellyn Simms, born in North Carolina. His will of December 1863 was recorded in Coweta County in January 1864.','',[('WikiTree',WT+'Simms-725')])
add(231,'Mary','Connell','born 1787','low','Believed to be John’s first wife. No record is cited.','A marriage record.',[('WikiTree',WT+'Simms-725')])
add(460,'Robert','Simms','about 1760–1815','medium','His will, dated January 1815, is in Hancock County, Georgia.','',[('WikiTree',WT+'Simms-725')])
add(461,'Sarah','Dickinson','about 1762–1850','medium','Born in North Carolina. Wife of Robert Simms.','',[('WikiTree',WT+'Simms-725')])

# tree data
tj = json.loads((P/'data/tree.json').read_text())
by = {a['ahnentafel']:a for a in tj['ancestors']}
now = datetime.datetime.utcnow().isoformat(timespec='seconds')+'Z'
allk = set(by)|set(people)
def gen(n): return n.bit_length()
def rel(n):
    g=gen(n)-1; w='father' if n%2==0 else 'mother'
    stem={1:'',2:'grand',3:'great-grand'}.get(g, f'{g-2}x great-grand')
    return ('Maternal ' if (n>>(g-1))&1 else 'Paternal ')+stem+w
for n,e in people.items():
    by[n]=dict(id=f'A-{n}',ahnentafel=n,generation=gen(n),relation=rel(n),title=e.get('full') or e['given']+' '+e['last'],
      status='low_confidence' if e['conf']=='low' else 'partial',confidence=e['conf'],childId=f'A-{n//2}',parentIds=[],
      summary=' '.join(filter(None,[e.get('years'),e['about'],'Sources: '+' '.join(u for _,u in e['src'])])),
      warmingEvidenceNeeded=e.get('next',''),updatedAt=now)
def patch(n, **kw): by[n].update(kw, updatedAt=now)
patch(5, summary='Living. Now Berle Diefenderfer. A 2004 Ocala notice names her as a daughter of Addellyce Overman.', warmingEvidenceNeeded='', confidence='high')
patch(8, summary='Name not known. Family account: he left the family. Connor thinks the family came from Ontario. Searches on 2026-12-21 found no record naming him.')
patch(9, summary=by[9]['summary']+' The obituary also names Gary Gasgarth as a son. Birth surname searches on 2026-12-21 found nothing.')
patch(14, summary=by[14]['summary']+' FamilySearch tree lists his parents as Rigdon Houston and Jennie Pitman (medium).')
patch(15, summary=by[15]['summary']+' Maiden name Rich also appears in Social Security applications of her daughter Jimmie Lou Kelso. Andrew J. Rich and Bessie Reese are an unproven lead (notes/rich.md).', warmingEvidenceNeeded='1920 census of Andrew J. Rich, Social Security application, or 1987 death certificate.')
for n,a in by.items():
    a['parentIds']=[f'A-{k}' for k in (2*n,2*n+1) if k in allk]
anc=[by[n] for n in sorted(by)]
def count(f):
    d={}
    for a in anc: d[str(a[f])]=d.get(str(a[f]),0)+1
    return d
leaves=[a for a in anc if not a['parentIds']]
tj['ancestors']=anc
tj['stats']=dict(generatedAt=now,totalNodes=len(anc),maxGeneration=max(a['generation'] for a in anc),byStatus=count('status'),byConfidence=count('confidence'),byGeneration=count('generation'),terminalLeafCount=len(leaves),nonColdLeaves=[f"{a['id']} ({a['status']})" for a in leaves if a['status']!='low_confidence'],brokenDeps=[])
(P/'data/tree.json').write_text(json.dumps(tj,indent=2,ensure_ascii=False))
with open(P/'data/ancestors.csv','w',newline='') as f:
    w=csv.writer(f); w.writerow(['ID','Ahnentafel','Generation','Relation','Name / Title','Status','Confidence','Child ID','Parent IDs','Summary','Warming Evidence Needed'])
    for a in anc: w.writerow([a['id'],a['ahnentafel'],a['generation'],a['relation'],a['title'],a['status'],a['confidence'],a['childId'] or '',', '.join(a['parentIds']),a['summary'],a['warmingEvidenceNeeded']])

rec = json.loads((P/'records.json').read_text())
for n,e in people.items():
    for f,c in e.get('photos',[]):
        rec.setdefault(f'A-{n}',[]).append({'src':f'records/{f}.jpg','caption':c})
        subprocess.run(['sips','-s','format','jpeg','-Z','1600',str(P/f'evidence/{f}.jpg'),'--out',str(P/f'site/records/{f}.jpg')],check=True,capture_output=True)
(P/'records.json').write_text(json.dumps(rec,indent=1))

# site
s=(P/'site/index.html').read_text()
def sub(old,new,count=1):
    global s
    assert s.count(old)>=1, old[:60]
    s=s.replace(old,new,count)
sub("--unknown:#8b9b95;","--unknown:#8b9b95; --austin:#8a5a1e; --babul:#4a4a8c;")
sub(".empty text { fill:var(--soft); }",".empty text { fill:var(--soft); }\n.lead .shape { fill-opacity:.4; }\n.lead text, .lead.dark text { fill:var(--ink); }\n.more { fill:none; stroke-width:6; pointer-events:none; }\n.home { display:block; margin:14px 0 0; }\n.sure { margin:0 0 20px; color:var(--soft); }\n.climb { display:block; margin:0 0 20px; padding:8px 14px; border:2px solid var(--ink); background:none; color:inherit; font:700 17px \"Alegreya Sans\",sans-serif; cursor:pointer; }")
sub("Each color is a surname at birth. Pick a person to follow their line.</p>","Each color is one family line. Pick a person to follow it. A bar on the outer edge means there are older ancestors.</p><button class=\"go home\" id=\"home\" hidden>Back to Connor</button>")
sub('viewBox="0 34 1160 568"','viewBox="0 24 1160 578"')
sub('aria-label="Four generations, with Connor at the center"','aria-label="Ancestors, five generations at a time"')
sub("This chart holds eleven people across four generations. Your mother’s side goes back to 1895. Your father’s side stops at one missing name: the father of Donald Sr.",f"This chart holds {len(anc)} places across {tj['stats']['maxGeneration']} generations. The Overman and Houston lines reach the 1700s. The Gasgarth line still stops at one missing name: the father of Donald Sr.")
sub("next:'The names of her parents would open the whole Overman line.'","about:'Berle’s parents were Earl Overman and Addellyce Austin.',src:[['Ocala notice, 2004','https://www.ocala.com/story/news/2004/07/26/obituaries/31313857007/']]")
sub("next:'A birth record or the 1940 census would confirm his parents.'","next:'His parents are likely but rest on grave pages and an index. A birth record would confirm them.'")
sub("His 2006 obituary lists Donald Sr. as a son.","His 2006 obituary lists Donald Sr. and Gary as sons.")
sub("next:'A census or death certificate would confirm his parents.'","next:'A family tree names Rigdon and Jennie as his parents. The 1930 census or his death certificate would confirm it.'")
sub("about:'Leo’s second wife. She is buried with him in Kennesaw Memorial Park, Marietta, Georgia.',next:'A census or obituary that names her parents.'","about:'Leo’s second wife. She is buried with him in Kennesaw Memorial Park, Marietta, Georgia.',next:'Her parents are not proven. Andrew Rich and Dollie Reese are a possible couple; the 1920 census or her death certificate could settle it.'")

start=s.index('const CX=580'); end=s.index('</script>')
js = r'''const MORE = __DATA__;
const LINE = {8:'gasgarth',9:'unknown',10:'overman',11:'austin',12:'datz',13:'babul',14:'houston',15:'rich'};
const SURE = {high:'Well supported by records.', medium:'Likely. One more record would confirm this link.', low:'Unconfirmed lead. Treat it as a guess until a record backs it.'};
const depth = n => Math.floor(Math.log2(n));
for (const [k,p] of Object.entries(MORE)) {
  const n=Number(k), g=depth(n), word=n%2?'mother':'father';
  p.key='p'+n; p.c=LINE[n>>(g-3)]; p.dark=p.c==='overman'||p.c==='unknown';
  p.role = g===3 ? ((n>>2)&1?'Mother’s ':'Father’s ')+((n>>1)&1?'mother’s ':'father’s ')+word
    : (g-2)+'× great-grand'+word+', '+((n>>(g-1))&1?'mother’s':'father’s')+' side';
  PEOPLE[n]=p;
}
for (const n of [6,7,4]) PEOPLE[n].sure='high';
for (const n of [9,14,15]) PEOPLE[n].sure='medium';
const CX=580, CY=600, R=[0,84,180,318,424,564], NS='http://www.w3.org/2000/svg';
const pt = (r,t) => { const a=t*Math.PI/180; return (CX-r*Math.cos(a)).toFixed(1)+' '+(CY-r*Math.sin(a)).toFixed(1); };
const arc = (r,a,b) => 'M'+pt(r,a)+'A'+r+' '+r+' 0 0 1 '+pt(r,b);
const wedge = (g,a,b) => g===0 ? arc(R[1],0,180)+'Z'
  : 'M'+pt(R[g],a)+'L'+pt(R[g+1],a)+'A'+R[g+1]+' '+R[g+1]+' 0 0 1 '+pt(R[g+1],b)+'L'+pt(R[g],b)+'A'+R[g]+' '+R[g]+' 0 0 0 '+pt(R[g],a)+'Z';
const fullName = p => p.full || p.given+' '+p.last;
const fan=document.getElementById('fan'), panel=document.getElementById('person'), roll=document.getElementById('roll'), big=document.getElementById('big'), home=document.getElementById('home');
let focus=1, selected=1;
const inView = n => { const d=depth(n)-depth(focus); return d>=0 && d<=4 && (n>>d)===focus; };
const hasOlder = n => Boolean(PEOPLE[2*n]||PEOPLE[2*n+1]);
function draw(sweep){
  let defs='', body='';
  const curved=(id,r,a,b,cls,str,room)=>{ defs+='<path id="'+id+'" d="'+arc(r,a,b)+'"/>'; return '<text class="'+cls+'" data-room="'+room+'"><textPath href="#'+id+'" startOffset="50%">'+str+'</textPath></text>'; };
  for (let k=1;k<32;k++){
    const g=depth(k), w=180/2**g, a=(k-2**g)*w, b=a+w, n=focus*2**g+(k-2**g), p=PEOPLE[n], d=wedge(g,a,b);
    const mid=(a+b)/2, turn=mid<=90?mid:mid-180;
    if(!p){
      let label='';
      if(PEOPLE[n>>1] && g<4) label=curved('e'+k,(R[g]+R[g+1])/2-5,a,b,'years','Not found',(R[g]+R[g+1])/2*w*Math.PI/180-12);
      body+='<g class="empty"><path class="shape" d="'+d+'"/>'+label+'</g>'; continue;
    }
    let inner='';
    if(g===0){
      const room=R[1]*2-30, lines=n===1?['Connor','Gasgarth']:[p.given,p.last];
      inner=lines.map((s,i)=>'<text class="name" data-room="'+room+'" x="'+CX+'" y="'+(CY-38+i*23)+'">'+s+'</text>').join('');
    } else if(g===4){
      const [x,y]=pt((R[4]+R[5])/2,mid).split(' ');
      inner='<g transform="translate('+x+' '+y+') rotate('+turn+')"><text class="name small" data-room="'+(R[5]-R[4]-12)+'" y="-3">'+p.given+'</text><text class="name small" data-room="'+(R[5]-R[4]-12)+'" y="16">'+p.last+'</text></g>';
    } else {
      const face=p.face && g===2, lines=[p.given,p.last].concat(p.years&&g<3?[p.years]:[]);
      let r = face ? R[g+1]-72 : (R[g]+R[g+1])/2+(lines.length-1)*11-6;
      if(face){
        const [x,y]=pt(R[g+1]-32,mid).split(' ').map(Number);
        defs+='<clipPath id="c'+k+'"><circle cx="'+x+'" cy="'+y+'" r="25"/></clipPath>';
        inner+='<image href="records/'+p.face+'.jpg" x="'+(x-25)+'" y="'+(y-25)+'" width="50" height="50" preserveAspectRatio="xMidYMid slice" clip-path="url(#c'+k+')"/>';
      }
      lines.forEach((s,i)=>{ const rr=r-i*22; inner+=curved('t'+k+'-'+i,rr,a,b,s===p.years?'years':'name',s,rr*w*Math.PI/180-14); });
    }
    const low=p.conf==='low';
    body+='<g class="slot'+(p.dark||p.open?' dark':'')+(low?' lead':'')+'" data-n="'+n+'" tabindex="0" role="button" aria-label="'+fullName(p)+', '+p.role+'"><path class="shape" d="'+d+'" fill="'+(p.open?'url(#hatch)':'var(--'+p.c+')')+'"/>'+inner+'</g>';
    if(g===4 && hasOlder(n)) body+='<path class="more" stroke="var(--'+p.c+')" d="'+arc(R[5]+7,a+1,b-1)+'"/>';
  }
  const half=R[5]/2+8;
  defs+='<pattern id="hatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="9" height="9" fill="#dfe8e3"/><rect width="2" height="9" fill="#23607f" opacity=".55"/></pattern>';
  if(sweep) defs+='<mask id="reveal" maskUnits="userSpaceOnUse" x="0" y="0" width="1160" height="640"><path class="sweep" pathLength="100" fill="none" stroke="#fff" stroke-width="'+(half*2)+'" d="'+arc(half,-1,181)+'"/></mask>';
  fan.innerHTML='<defs>'+defs+'</defs><g'+(sweep?' mask="url(#reveal)"':'')+'>'+body+'</g>';
  home.hidden=focus===1;
  fit();
}
function fit(){
  fan.querySelectorAll('[data-room]').forEach(t=>{
    t.style.fontSize='';
    const len=t.getComputedTextLength(), room=Number(t.dataset.room);
    if(len>room) t.style.fontSize=(parseFloat(getComputedStyle(t).fontSize)*room/len).toFixed(1)+'px';
  });
}
roll.innerHTML=Object.keys(PEOPLE).map(Number).sort((a,b)=>a-b).map(n=>{ const p=PEOPLE[n]; return '<li><button data-n="'+n+'" style="--c:var(--'+p.c+')"><i></i><b>'+fullName(p)+'</b><span>'+p.role+(p.years?', '+p.years:'')+'</span></button></li>'; }).join('');
const go = n => '<button class="go" data-n="'+n+'">'+fullName(PEOPLE[n])+'</button>';
function mark(){
  const line=new Set(); for(let k=selected;k>=1;k>>=1) line.add(k);
  fan.querySelectorAll('.slot').forEach(s=>{ const k=Number(s.dataset.n); s.classList.toggle('off', selected!==focus && !line.has(k)); s.setAttribute('aria-pressed', String(k===selected)); });
}
function show(n, push=true){
  n=Number(n); const p=PEOPLE[n]; selected=n;
  if(!inView(n)){ focus = depth(n)<=4 ? 1 : n>>2; draw(false); }
  mark();
  const parents=[2*n,2*n+1].filter(k=>PEOPLE[k]).map(go).join(' and ');
  const climb = n!==focus && hasOlder(n) && depth(n)-depth(focus)>=2;
  const sure = SURE[p.sure||p.conf];
  panel.style.setProperty('--c','var(--'+p.c+')');
  panel.scrollTop=0;
  panel.innerHTML='<h2>'+fullName(p)+'</h2><p class="role">'+p.role+(p.years?', '+p.years:'')+'</p>'
    +(p.photos?'<div class="photos">'+p.photos.map(([f,c])=>'<button data-photo="'+f+'" data-cap="'+c+'" aria-label="Enlarge: '+c+'"><img src="records/'+f+'.jpg" alt="'+c+'"></button>').join('')+'</div>':'')
    +(p.about?'<p class="about">'+p.about+'</p>':'')
    +(sure?'<p class="sure">'+sure+'</p>':'')
    +(p.next?'<p class="next">'+p.next+'</p>':'')
    +(climb?'<button class="climb" data-focus="'+n+'">Show older ancestors on the chart</button>':'')
    +'<dl class="links">'+(parents?'<div><dt>Parents: </dt><dd>'+parents+'</dd></div>':'')+(n>1?'<div><dt>Child: </dt><dd>'+go(n>>1)+'</dd></div>':'')
    +(p.src?'<div><dt>Sources: </dt><dd>'+p.src.map(([l,u])=>'<a href="'+u+'" target="_blank" rel="noopener">'+l+'</a>').join(', ')+'</dd></div>':'')+'</dl>';
  if(push) history.replaceState(null,'',n===1?location.pathname:'#'+p.key);
}
function climbTo(n){ focus=n; draw(true); show(n); }
home.addEventListener('click',()=>{ focus=1; draw(true); show(1); });
document.addEventListener('click',e=>{
  const ph=e.target.closest('[data-photo]'), up=e.target.closest('[data-focus]'), t=e.target.closest('[data-n]');
  if(ph){ big.querySelector('img').src='records/'+ph.dataset.photo+'.jpg'; big.querySelector('img').alt=ph.dataset.cap; big.querySelector('p').textContent=ph.dataset.cap; big.showModal(); }
  else if(up) climbTo(Number(up.dataset.focus));
  else if(t){ show(t.dataset.n); if(t.closest('#roll')) panel.scrollIntoView({block:'start'}); }
  else if(e.target===big) big.close();
});
fan.addEventListener('keydown',e=>{ const s=e.target.closest('.slot'); if(s && (e.key==='Enter'||e.key===' ')){ e.preventDefault(); show(s.dataset.n); } });
document.addEventListener('keydown',e=>{ if(e.key==='Escape' && !big.open){ if(focus!==1){ focus=1; draw(false); } show(1); } });
const fromHash=()=>{ const h=location.hash.slice(1), f=Object.entries(PEOPLE).find(([,p])=>p.key===h); show(f?f[0]:1,false); };
addEventListener('hashchange',fromHash); draw(true); fromHash(); document.fonts.ready.then(fit);
'''
s = s[:start]+js.replace('__DATA__',json.dumps(people,ensure_ascii=False).replace('</','<\\/'))+s[end:]
sub(".name { font:700 21px Alegreya,serif; }",".name { font:700 21px Alegreya,serif; }\n.name.small { font-size:17px; }")
(P/'site/index.html').write_text(s)
print(len(people), len(anc), tj['stats']['maxGeneration'], tj['stats']['byConfidence'])

