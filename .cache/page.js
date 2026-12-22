const FG = 'https://www.findagrave.com/memorial/';
const PEOPLE = {
  1:{key:'connor',given:'Connor',last:'Gasgarth',c:'gasgarth',role:'You',about:'This chart holds eleven people across four generations. Your mother’s side goes back to 1895. Your father’s side stops at one missing name: the father of Donald Sr.'},
  2:{key:'donald-jr',given:'Donald',last:'Gasgarth Jr.',c:'gasgarth',role:'Father'},
  3:{key:'valarie',given:'Valarie',last:'Datz',full:'Valarie Datz Gasgarth',c:'datz',role:'Mother'},
  4:{key:'donald-sr',given:'Donald',last:'Gasgarth Sr.',c:'gasgarth',role:'Father’s father',about:'Founder of Gasgarth Ford in Port Charlotte, Florida. The family thinks he came from Ontario, Canada.',next:'His long-form birth certificate may name both parents.',src:[['Daily Sun, 2020','https://www.yoursun.com/charlotte/long-time-gasgarth-ford-dealership-sold-employees-to-remain/article_c1fd9fa4-4952-11eb-814b-3fde952e20d4.html']]},
  5:{key:'berle',given:'Berle',last:'Overman',full:'Berle Overman Diefenderfer',c:'overman',dark:1,role:'Father’s mother',next:'The names of her parents would open the whole Overman line.'},
  6:{key:'richard',face:'A6-1',given:'Richard Ronald',last:'Datz Sr.',years:'1936–2017',c:'datz',role:'Mother’s father',about:'Known as Dick. Born in Brooklyn, New York, on October 29, 1936, and died in Marietta, Georgia, on August 3, 2017. He served in the Marine Corps and is buried in Georgia National Cemetery.',next:'A birth record or the 1940 census would confirm his parents.',photos:[['A6-1','Headstone, Georgia National Cemetery']],src:[['Obituary','https://www.collinsfuneralhome.org/obituaries/richard-datz-sr'],['Find a Grave',FG+'182074902']]},
  7:{key:'joyce',face:'A7-1',given:'Joyce Muriel',last:'Houston',full:'Joyce Muriel Houston Datz',years:'1939–2012',c:'houston',role:'Mother’s mother',about:'Born May 9, 1939, and died December 1, 2012, in Marietta, Georgia. She and Richard share a grave site in Georgia National Cemetery.',next:'The 1940 census should list her with her parents.',photos:[['A7-1','Joyce Houston Datz'],['A7-4','Headstone, Georgia National Cemetery'],['A7-3','Headstone with flowers']],src:[['Obituary','https://www.mayeswarddobbins.com/obituaries/Joyce-Houston-Datz?obId=47928860'],['Find a Grave',FG+'102215684']]},
  8:{key:'unknown',given:'Name',last:'unknown',full:'Donald Sr.’s father',c:'gasgarth',role:'Father’s father’s father',open:1,about:'He left the family, and Donald Sr. knows little about him. No record found so far gives his name.',next:'Two records could name him: Donald Sr.’s birth certificate, or Bette’s first marriage.'},
  9:{key:'bette',given:'Bette L.',last:'Buckley',c:'unknown',dark:1,role:'Father’s father’s mother',about:'Buckley is her name from a later marriage, to William H. Buckley Jr. His 2006 obituary lists Donald Sr. as a son. Her surname at birth is not known, so she has no color of her own yet.',next:'Her first marriage record would give her birth name and her first husband’s name.',src:[['William Buckley’s obituary','https://robersonfh.com/obituary/william-buckley/']]},
  14:{key:'leo',given:'Leo Raymond',last:'Houston',years:'1895–1975',c:'houston',role:'Mother’s mother’s father',about:'Born in Georgia on February 26, 1895, and died in DeKalb County on March 17, 1975. His first wife, Jimmie Susie Crain, died in 1934. He is buried with Mary in Kennesaw Memorial Park, Marietta.',next:'A census or death certificate would confirm his parents.',photos:[['A14-1','Shared marker, Kennesaw Memorial Park']],src:[['Find a Grave',FG+'80259476']]},
  15:{key:'mary',given:'Mary Elizabeth',last:'Rich',full:'Mary Elizabeth Rich Houston',years:'1911–1987',c:'rich',role:'Mother’s mother’s mother',about:'Leo’s second wife. She is buried with him in Kennesaw Memorial Park, Marietta, Georgia.',next:'A census or obituary that names her parents.',photos:[['A14-1','Shared marker, Kennesaw Memorial Park']],src:[['Find a Grave',FG+'80259618']]}
};
const CX=580, CY=600, R=[0,108,238,390,562], NS='http://www.w3.org/2000/svg';
const pt = (r,t) => { const a=t*Math.PI/180; return (CX-r*Math.cos(a)).toFixed(1)+' '+(CY-r*Math.sin(a)).toFixed(1); };
const wedge = (g,a,b) => g===0 ? 'M'+pt(R[1],0)+'A'+R[1]+' '+R[1]+' 0 0 1 '+pt(R[1],180)+'Z'
  : 'M'+pt(R[g],a)+'L'+pt(R[g+1],a)+'A'+R[g+1]+' '+R[g+1]+' 0 0 1 '+pt(R[g+1],b)+'L'+pt(R[g],b)+'A'+R[g]+' '+R[g]+' 0 0 0 '+pt(R[g],a)+'Z';
const fullName = p => p.full || p.given+' '+p.last;
let defs='', body='';
function curved(id,r,a,b,cls,str){
  defs += '<path id="'+id+'" d="M'+pt(r,a)+'A'+r+' '+r+' 0 0 1 '+pt(r,b)+'"/>';
  return '<text class="'+cls+'"><textPath href="#'+id+'" startOffset="50%">'+str+'</textPath></text>';
}
for (let n=1;n<16;n++){
  const g=Math.floor(Math.log2(n)), w=180/2**g, a=(n-2**g)*w, b=a+w, p=PEOPLE[n], d=wedge(g,a,b);
  if(!p){ body += '<g class="empty"><path class="shape" d="'+d+'"/>'+curved('e'+n,(R[g]+R[g+1])/2-5,a,b,'years','Not added yet')+'</g>'; continue; }
  let inner='';
  if(g===0) inner='<text class="name" x="'+CX+'" y="'+(CY-46)+'">Connor</text><text class="name" x="'+CX+'" y="'+(CY-22)+'">Gasgarth</text>';
  else {
    const ph=p.face, lines=[p.given,p.last].concat(p.years||[]);
    let r = ph ? R[g+1]-88 : (R[g]+R[g+1])/2+(lines.length-1)*12-6;
    if(ph){
      const [x,y]=pt(R[g+1]-39,(a+b)/2).split(' ').map(Number);
      defs += '<clipPath id="c'+n+'"><circle cx="'+x+'" cy="'+y+'" r="29"/></clipPath>';
      inner += '<image href="records/'+ph+'.jpg" x="'+(x-29)+'" y="'+(y-29)+'" width="58" height="58" preserveAspectRatio="xMidYMid slice" clip-path="url(#c'+n+')"/>';
    }
    lines.forEach((s,i)=>{ inner += curved('t'+n+'-'+i,r-i*23,a,b,s===p.years?'years':'name',s); });
  }
  body += '<g class="slot'+(p.dark||p.open?' dark':'')+'" data-n="'+n+'" tabindex="0" role="button" aria-label="'+fullName(p)+', '+p.role+'"><path class="shape" d="'+d+'" fill="'+(p.open?'url(#hatch)':'var(--'+p.c+')')+'"/>'+inner+'</g>';
}
const half=R[4]/2+2;
defs += '<pattern id="hatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="9" height="9" fill="#dfe8e3"/><rect width="2" height="9" fill="#23607f" opacity=".55"/></pattern>'
  + '<mask id="reveal" maskUnits="userSpaceOnUse" x="0" y="0" width="1160" height="640"><path class="sweep" pathLength="100" fill="none" stroke="#fff" stroke-width="'+(half*2)+'" d="M'+pt(half,-1)+'A'+half+' '+half+' 0 0 1 '+pt(half,181)+'"/></mask>';
const fan=document.getElementById('fan'), panel=document.getElementById('person'), roll=document.getElementById('roll'), big=document.getElementById('big');
fan.innerHTML='<defs>'+defs+'</defs><g mask="url(#reveal)">'+body+'</g>';
roll.innerHTML=Object.entries(PEOPLE).map(([n,p])=>'<li><button data-n="'+n+'" style="--c:var(--'+p.c+')"><i></i><b>'+fullName(p)+'</b><span>'+p.role+(p.years?', '+p.years:'')+'</span></button></li>').join('');
const go = n => '<button class="go" data-n="'+n+'">'+fullName(PEOPLE[n])+'</button>';
function show(n, push=true){
  n=Number(n); const p=PEOPLE[n], line=new Set(); for(let k=n;k>=1;k>>=1) line.add(k);
  fan.querySelectorAll('.slot').forEach(s=>{ const k=Number(s.dataset.n); s.classList.toggle('off', n!==1 && !line.has(k)); s.setAttribute('aria-pressed', String(k===n && n!==1)); });
  const parents=[2*n,2*n+1].filter(k=>PEOPLE[k]).map(go).join(' and ');
  panel.style.setProperty('--c','var(--'+p.c+')');
  panel.scrollTop=0;
  panel.innerHTML='<h2>'+fullName(p)+'</h2><p class="role">'+p.role+(p.years?', '+p.years:'')+'</p>'
    +(p.photos?'<div class="photos">'+p.photos.map(([f,c])=>'<button data-photo="'+f+'" data-cap="'+c+'" aria-label="Enlarge: '+c+'"><img src="records/'+f+'.jpg" alt="'+c+'"></button>').join('')+'</div>':'')
    +(p.about?'<p class="about">'+p.about+'</p>':'')
    +(p.next?'<p class="next">'+p.next+'</p>':'')
    +'<dl class="links">'+(parents?'<div><dt>Parents: </dt><dd>'+parents+'</dd></div>':'')+(n>1?'<div><dt>Child: </dt><dd>'+go(n>>1)+'</dd></div>':'')
    +(p.src?'<div><dt>Sources: </dt><dd>'+p.src.map(([l,u])=>'<a href="'+u+'" target="_blank" rel="noopener">'+l+'</a>').join(', ')+'</dd></div>':'')+'</dl>';
  if(push) history.replaceState(null,'',n===1?location.pathname:'#'+p.key);
}
document.addEventListener('click',e=>{
  const ph=e.target.closest('[data-photo]'), t=e.target.closest('[data-n]');
  if(ph){ big.querySelector('img').src='records/'+ph.dataset.photo+'.jpg'; big.querySelector('img').alt=ph.dataset.cap; big.querySelector('p').textContent=ph.dataset.cap; big.showModal(); }
  else if(t){ show(t.dataset.n); if(t.closest('#roll')) panel.scrollIntoView({block:'start'}); }
  else if(e.target===big) big.close();
});
fan.addEventListener('keydown',e=>{ const s=e.target.closest('.slot'); if(s && (e.key==='Enter'||e.key===' ')){ e.preventDefault(); show(s.dataset.n); } });
document.addEventListener('keydown',e=>{ if(e.key==='Escape' && !big.open) show(1); });
const fromHash=()=>{ const h=location.hash.slice(1), f=Object.entries(PEOPLE).find(([,p])=>p.key===h); show(f?f[0]:1,false); };
addEventListener('hashchange',fromHash); fromHash();
