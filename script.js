/* EstateVista — original demo brand. Front-end only: no password is sent, stored or logged. */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const money=n=>'$'+n.toLocaleString('en-US');
const store={get(k,d){try{return JSON.parse(localStorage.getItem('ev_'+k))??d}catch(e){return d}},set(k,v){localStorage.setItem('ev_'+k,JSON.stringify(v))}};

const PROPS=[
{id:1,title:'Maple Court Family House',city:'Austin',area:'Zilker',type:'House',price:685000,beds:4,baths:3,sqft:2480,year:2016,status:'For Sale',hue:145,desc:'Sun-filled two-storey home with a wraparound porch, chef kitchen and a shaded oak garden minutes from Barton Springs.',features:['Chef kitchen','Wraparound porch','2-car garage','Garden studio','Central AC','Walk-in closets']},
{id:2,title:'Skyline Penthouse Residence',city:'Seattle',area:'Downtown',type:'Apartment',price:1295000,beds:3,baths:3,sqft:2210,year:2021,status:'For Sale',hue:210,desc:'Corner penthouse with floor-to-ceiling glass, private terrace and panoramic bay views above the city lights.',features:['Private terrace','Bay view','Concierge','Fitness centre','2 parking bays','Smart home']},
{id:3,title:'Willow Creek Cottage',city:'Portland',area:'Laurelhurst',type:'House',price:459000,beds:3,baths:2,sqft:1560,year:1948,status:'For Sale',hue:95,desc:'Storybook cottage with original hardwoods, a wood-burning fireplace and a mature rose garden on a quiet tree-lined street.',features:['Fireplace','Hardwood floors','Rose garden','Basement','Bike storage']},
{id:4,title:'The Beacon Loft',city:'Chicago',area:'River North',type:'Apartment',price:389000,beds:2,baths:2,sqft:1340,year:2008,status:'For Sale',hue:25,desc:'Industrial loft in a converted printing house: 12-ft ceilings, exposed brick and a wall of factory windows.',features:['12-ft ceilings','Exposed brick','Rooftop deck','Gym','In-unit laundry']},
{id:5,title:'Palm Breeze Villa',city:'Miami',area:'Coral Gables',type:'Villa',price:1875000,beds:5,baths:5,sqft:4300,year:2019,status:'For Sale',hue:175,desc:'Resort-style villa with saltwater pool, summer kitchen and guest casita under swaying royal palms.',features:['Saltwater pool','Guest casita','Summer kitchen','3-car garage','Home theatre']},
{id:6,title:'Harbor View Townhome',city:'Boston',area:'Charlestown',type:'Townhouse',price:925000,beds:3,baths:3,sqft:1985,year:2014,status:'For Sale',hue:200,desc:'Brick townhome over four levels with a roof deck facing the harbor and a private patio garden.',features:['Roof deck','Harbor view','Patio garden','Fireplace','Finished basement']},
{id:7,title:'Juniper Ridge Retreat',city:'Denver',area:'Highland',type:'House',price:742000,beds:4,baths:3,sqft:2690,year:2018,status:'For Rent',hue:160,desc:'Modern farmhouse with mountain-view deck, mudroom and a finished basement media room. Available furnished.',features:['Mountain view','Media room','Furnished option','Fenced yard','EV charger']},
{id:8,title:'Garden District Duplex',city:'New Orleans',area:'Garden District',type:'Townhouse',price:598000,beds:4,baths:3,sqft:2240,year:1925,status:'For Sale',hue:280,desc:'Classic double-gallery duplex — live in one side, rent the other. Ornate millwork and courtyard garden.',features:['Two units','Courtyard','Gallery porches','Rental income','Historic detail']},
{id:9,title:'Lakewood Modern',city:'Dallas',area:'Lakewood',type:'House',price:835000,beds:4,baths:4,sqft:3120,year:2022,status:'For Sale',hue:190,desc:'New-build modern with glass walls, pool and outdoor fireplace, a short stroll from White Rock Lake trails.',features:['Pool','Glass walls','Outdoor fireplace','Office nook','3-car garage']},
{id:10,title:'Canal Street Studio',city:'New Orleans',area:'Warehouse District',type:'Apartment',price:1850,beds:1,baths:1,sqft:720,year:2012,status:'For Rent',hue:35,desc:'Bright studio with balcony over the arts district; utilities and parking included in rent.',features:['Balcony','Utilities included','Parking','Furnished','Pet friendly']},
{id:11,title:'Stonebridge Manor',city:'Nashville',area:'Belle Meade',type:'Villa',price:2450000,beds:6,baths:7,sqft:6800,year:2011,status:'For Sale',hue:45,desc:'Gated estate on two wooded acres: library, wine cellar, guest house and a tennis court.',features:['2 acres','Guest house','Wine cellar','Tennis court','Library','Gated']},
{id:12,title:'Elm Street Starter Home',city:'Columbus',area:'Clintonville',type:'House',price:315000,beds:3,baths:2,sqft:1385,year:1962,status:'For Sale',hue:120,desc:'Move-in-ready ranch with updated kitchen, big backyard and top-rated schools nearby.',features:['Updated kitchen','Big backyard','Near schools','New roof','Basement storage']}
];
const AGENTS=[
{name:'Maya Rahman',role:'Senior Broker',city:'Austin',sales:214,rating:4.9,initials:'MR'},
{name:'Daniel Okafor',role:'Luxury Specialist',city:'Miami',sales:167,rating:4.8,initials:'DO'},
{name:'Sofia Lindqvist',role:'Buyer Agent',city:'Seattle',sales:142,rating:5.0,initials:'SL'},
{name:'James Whitfield',role:'Listing Agent',city:'Chicago',sales:189,rating:4.9,initials:'JW'},
{name:'Priya Nair',role:'Investment Advisor',city:'Dallas',sales:128,rating:4.8,initials:'PN'},
{name:'Lucas Meyer',role:'Relocation Expert',city:'Denver',sales:176,rating:4.9,initials:'LM'}
];

function scene(hue,label){return `<svg viewBox="0 0 400 220" role="img" aria-label="${label}"><defs><linearGradient id="g${hue}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="hsl(${hue},55%,72%)"/><stop offset="1" stop-color="hsl(${hue},45%,42%)"/></linearGradient></defs><rect width="400" height="220" fill="url(#g${hue})"/><circle cx="330" cy="45" r="26" fill="hsl(45,90%,78%)" opacity=".9"/><path d="M0 175 Q110 140 220 168 T400 160 V220 H0Z" fill="hsl(${hue},40%,30%)"/><g><rect x="140" y="105" width="120" height="72" rx="4" fill="#fff8ec"/><path d="M128 108 L200 62 L272 108Z" fill="hsl(${hue},45%,26%)"/><rect x="188" y="132" width="26" height="45" rx="3" fill="hsl(${hue},45%,30%)"/><rect x="152" y="120" width="24" height="24" rx="3" fill="hsl(45,85%,72%)"/><rect x="226" y="120" width="24" height="24" rx="3" fill="hsl(45,85%,72%)"/></g><g fill="hsl(${hue},42%,24%)"><circle cx="95" cy="140" r="26"/><rect x="91" y="155" width="8" height="26"/><circle cx="305" cy="148" r="20"/><rect x="302" y="160" width="7" height="20"/></g></svg>`}

function toast(msg,error){let t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';document.body.appendChild(t)}t.className='toast'+(error?' error':'');t.textContent=msg;requestAnimationFrame(()=>t.classList.add('show'));clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),3400)}

function favs(){return store.get('favs',[])}
function isFav(id){return favs().includes(id)}
function toggleFav(id,btn){let f=favs();if(f.includes(id)){f=f.filter(x=>x!==id);toast('Removed from your saved homes')}else{f.push(id);toast('Saved to your homes ♥')}store.set('favs',f);if(btn){btn.classList.toggle('on',f.includes(id));btn.textContent=f.includes(id)?'♥':'♡'}const c=$('#favCount');if(c)c.textContent=f.length}

function propCard(p){const rent=p.status==='For Rent';return `<article class="card"><div class="prop-visual">${scene(p.hue,p.title)}<span class="badge">${p.status}</span><button class="fav ${isFav(p.id)?'on':''}" aria-label="Save home" onclick="toggleFav(${p.id},this)">${isFav(p.id)?'♥':'♡'}</button></div><div class="pad"><div class="price">${money(p.price)}${rent?'<span class="small muted"> /month</span>':''}</div><h3 style="margin:.15rem 0"><a href="property.html?id=${p.id}">${p.title}</a></h3><div class="muted small">📍 ${p.area}, ${p.city} · ${p.type}</div><div class="meta"><span>🛏 ${p.beds} bd</span><span>🛁 ${p.baths} ba</span><span>📐 ${p.sqft.toLocaleString()} sqft</span><span>🏗 ${p.year}</span></div><div style="display:flex;gap:.5rem;margin-top:.6rem"><a class="btn primary small" href="property.html?id=${p.id}">View details</a><button class="btn ghost small" onclick="openTour(${p.id})">Book a tour</button></div></div></article>`}

/* theme + nav */
function initChrome(){
  const saved=store.get('theme','light');document.documentElement.dataset.theme=saved;
  const tb=$('#themeBtn');if(tb){tb.textContent=saved==='dark'?'☀️':'🌙';tb.onclick=()=>{const n=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=n;store.set('theme',n);tb.textContent=n==='dark'?'☀️':'🌙';toast(n==='dark'?'Dark theme on':'Light theme on')}}
  const bg=$('#burger');if(bg)bg.onclick=()=>$('#navLinks').classList.toggle('open');
  const user=store.get('user',null);const slot=$('#authSlot');
  if(slot){slot.innerHTML=user?`<a class="btn brass small" href="dashboard.html">👋 ${user.name.split(' ')[0]}</a>`:`<a class="btn primary small" href="login.html">Log in</a>`}
  const y=$('#year');if(y)y.textContent=new Date().getFullYear();
  $$('.faq-q').forEach(q=>q.onclick=()=>q.closest('.faq-item').classList.toggle('open'));
}

/* tour modal */
function openTour(id){const p=PROPS.find(x=>x.id===id);let m=$('#tourModal');
  if(!m){m=document.createElement('div');m.id='tourModal';m.className='modal-back';document.body.appendChild(m)}
  m.innerHTML=`<div class="modal"><div style="display:flex;justify-content:space-between;align-items:start"><div><span class="eyebrow">Book a tour</span><h3>${p.title}</h3><div class="muted small">${p.area}, ${p.city} · ${money(p.price)}${p.status==='For Rent'?'/month':''}</div></div><button class="icon-btn" onclick="closeModal('tourModal')" aria-label="Close">✕</button></div>
  <form id="tourForm" novalidate style="margin-top:1rem">
   <div class="field"><label>Your name</label><input name="name" placeholder="Full name"><div class="err">Please enter your name.</div></div>
   <div class="field"><label>Email</label><input name="email" type="email" placeholder="you@example.com"><div class="err">Enter a valid email address.</div></div>
   <div class="grid c2"><div class="field"><label>Preferred date</label><input name="date" type="date"><div class="err">Pick a date from today onwards.</div></div>
   <div class="field"><label>Time</label><select name="time"><option>10:00 AM</option><option>12:00 PM</option><option>2:00 PM</option><option>4:00 PM</option><option>6:00 PM</option></select></div></div>
   <div class="field"><label>Tour type</label><select name="kind"><option>In person</option><option>Video call</option></select></div>
   <button class="btn primary" style="width:100%;justify-content:center">Request this tour</button>
   <p class="small muted" style="text-align:center">Demo booking — nothing is sent anywhere; it is saved only in this browser.</p></form></div>`;
  m.classList.add('open');m.onclick=e=>{if(e.target===m)closeModal('tourModal')};
  $('#tourForm').onsubmit=e=>{e.preventDefault();const f=e.target;let ok=true;
    const chk=(name,valid)=>{const inp=f.elements[name];const err=inp.closest('.field').querySelector('.err');if(err)err.classList.toggle('show',!valid);if(!valid)ok=false};
    chk('name',f.elements.name.value.trim().length>=2);
    chk('email',/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.elements.email.value));
    const d=f.elements.date.value;chk('date',!!d&&new Date(d)>=new Date(new Date().toDateString()));
    if(!ok){toast('Please fix the highlighted fields',true);return}
    const tours=store.get('tours',[]);tours.push({propId:p.id,title:p.title,date:d,time:f.elements.time.value,kind:f.elements.kind.value,name:f.elements.name.value.trim()});store.set('tours',tours);
    closeModal('tourModal');toast(`✅ Tour requested: ${p.title} on ${d} at ${f.elements.time.value}`)};
}
function closeModal(id){const m=document.getElementById(id);if(m)m.classList.remove('open')}

/* generic validated form: data-toast message, optional redirect */
function wireForm(id,opts={}){const f=document.getElementById(id);if(!f)return;
  f.addEventListener('submit',e=>{e.preventDefault();let ok=true;
    f.querySelectorAll('[data-rule]').forEach(inp=>{const r=inp.dataset.rule;let v=true;const val=inp.value.trim();
      if(r==='name')v=val.length>=2; if(r==='email')v=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
      if(r==='password')v=val.length>=8; if(r==='required')v=val.length>0;
      if(r==='phone')v=/^[+\d][\d\s-]{6,}$/.test(val);
      if(r==='match'){const other=f.querySelector('[name='+inp.dataset.match+']');v=other&&val===other.value&&val.length>=8}
      const err=inp.closest('.field')?.querySelector('.err');if(err)err.classList.toggle('show',!v);if(!v)ok=false});
    const agree=f.querySelector('[data-agree]');if(agree&&!agree.checked){ok=false;toast('Please accept the terms to continue',true)}
    if(!ok){if(!agree||agree.checked)toast('Please fix the highlighted fields',true);return}
    if(opts.onOk)opts.onOk(f);
    toast(opts.toast||'✅ Done!');
    if(opts.redirect)setTimeout(()=>location.href=opts.redirect,900);
  })}

document.addEventListener('DOMContentLoaded',()=>{
  initChrome();
  const page=document.body.dataset.page;

  if(page==='home'){
    $('#featured').innerHTML=PROPS.filter(p=>p.status==='For Sale').slice(0,6).map(propCard).join('');
    $('#homeAgents').innerHTML=AGENTS.slice(0,3).map(agentCard).join('');
    const hs=$('#heroSearch');hs.addEventListener('submit',e=>{e.preventDefault();
      const q=$('#heroQ').value.trim(),t=$('#heroType').value;
      location.href='listings.html?'+new URLSearchParams({q,type:t}).toString()});
    wireForm('newsletter',{toast:'✅ Subscribed! New listings will land in your inbox (demo).'});
  }

  if(page==='listings'){
    const params=new URLSearchParams(location.search);
    if(params.get('q'))$('#fQ').value=params.get('q');
    if(params.get('type'))$('#fType').value=params.get('type');
    const cities=[...new Set(PROPS.map(p=>p.city))].sort();
    $('#fCity').innerHTML='<option value="">All cities</option>'+cities.map(c=>`<option>${c}</option>`).join('');
    const render=()=>{
      const q=$('#fQ').value.toLowerCase(),type=$('#fType').value,city=$('#fCity').value,status=$('#fStatus').value,
            beds=+$('#fBeds').value,max=+$('#fMax').value,sort=$('#fSort').value;
      let list=PROPS.filter(p=>(!q||(p.title+' '+p.city+' '+p.area).toLowerCase().includes(q))&&(!type||p.type===type)&&(!city||p.city===city)&&(!status||p.status===status)&&p.beds>=beds&&(!max||p.price<=max||p.status==='For Rent'));
      if(sort==='low')list.sort((a,b)=>a.price-b.price);if(sort==='high')list.sort((a,b)=>b.price-a.price);
      if(sort==='sqft')list.sort((a,b)=>b.sqft-a.sqft);if(sort==='beds')list.sort((a,b)=>b.beds-a.beds);
      $('#results').innerHTML=list.length?list.map(propCard).join(''):`<div class="empty" style="grid-column:1/-1"><h3>No homes match those filters</h3><p>Try widening the price or clearing the search.</p><button class="btn primary" onclick="resetFilters()">Reset filters</button></div>`;
      $('#count').textContent=list.length+' home'+(list.length===1?'':'s')+' found'};
    ['fQ','fType','fCity','fStatus','fBeds','fMax','fSort'].forEach(id=>document.getElementById(id).addEventListener('input',render));
    window.resetFilters=()=>{['fQ'].forEach(i=>document.getElementById(i).value='');['fType','fCity','fStatus'].forEach(i=>document.getElementById(i).value='');$('#fBeds').value=0;$('#fMax').value=0;$('#fSort').value='featured';render();toast('Filters reset')};
    render();
  }

  if(page==='property'){
    const id=+new URLSearchParams(location.search).get('id')||1;
    const p=PROPS.find(x=>x.id===id)||PROPS[0];const rent=p.status==='For Rent';
    document.title=p.title+' · EstateVista';
    $('#propMain').innerHTML=`
    <div class="gallery"><div class="main">${scene(p.hue,p.title)}</div><div class="side"><div>${scene((p.hue+40)%360,'Interior view')}</div><div>${scene((p.hue+90)%360,'Garden view')}</div></div></div>
    <div class="grid" style="grid-template-columns:1.6fr 1fr;margin-top:1.6rem" id="propCols">
     <div><span class="badge" style="position:static">${p.status}</span> <span class="chip">${p.type}</span>
      <h1 style="font-size:2.2rem">${p.title}</h1><div class="muted">📍 ${p.area}, ${p.city}</div>
      <div class="meta" style="font-size:1rem"><span>🛏 ${p.beds} bedrooms</span><span>🛁 ${p.baths} bathrooms</span><span>📐 ${p.sqft.toLocaleString()} sqft</span><span>🏗 Built ${p.year}</span></div>
      <h3>About this home</h3><p>${p.desc}</p><p class="muted">Professionally staged and photographed by the EstateVista team. Full disclosure pack, floor plan and inspection summary are available on request — book a tour or message the listing agent and we will walk you through every detail.</p>
      <h3>Features &amp; amenities</h3><div>${p.features.map(f=>`<span class="chip">✓ ${f}</span>`).join('')}</div>
      <h3 style="margin-top:1.4rem">Price insights</h3>
      <table><tr><th>Metric</th><th>Value</th></tr>
      <tr><td>List price</td><td><b>${money(p.price)}${rent?' /month':''}</b></td></tr>
      <tr><td>Price per sqft</td><td>${rent?money(Math.round(p.price/p.sqft*100)/100)+' /sqft/mo':money(Math.round(p.price/p.sqft))+' /sqft'}</td></tr>
      ${rent?'':`<tr><td>Est. mortgage (20% down, 6.5%, 30 yr)</td><td>${money(Math.round(mortgage(p.price*0.8,6.5,30)))}/month</td></tr>`}
      <tr><td>Days on EstateVista</td><td>${(p.id*3)%21+2} days</td></tr></table></div>
     <aside class="panel" style="align-self:start"><div class="price">${money(p.price)}${rent?'<span class="small muted"> /month</span>':''}</div>
      <p class="muted small">Listed by ${AGENTS[p.id%AGENTS.length].name}, ${AGENTS[p.id%AGENTS.length].role}</p>
      <button class="btn primary" style="width:100%;justify-content:center;margin-bottom:.6rem" onclick="openTour(${p.id})">📅 Book a tour</button>
      <button class="btn ghost" style="width:100%;justify-content:center;margin-bottom:.6rem" onclick="toggleFav(${p.id});this.textContent=isFav(${p.id})?'♥ Saved':'♡ Save this home'">${isFav(p.id)?'♥ Saved':'♡ Save this home'}</button>
      <a class="btn brass" style="width:100%;justify-content:center" href="calculator.html?price=${rent?400000:p.price}">🧮 Mortgage calculator</a>
      <hr style="border:0;border-top:1px solid var(--line);margin:1.1rem 0">
      <form id="agentMsg" novalidate><div class="field"><label>Message the agent</label><textarea name="msg" rows="3" data-rule="required" placeholder="Hi, is this home still available?"></textarea><div class="err">Write a short message first.</div></div>
      <button class="btn ghost" style="width:100%;justify-content:center">Send message</button></form></aside></div>
    <h2 style="margin-top:2.6rem">Similar homes</h2><div class="grid c3">${PROPS.filter(x=>x.id!==p.id&&(x.type===p.type||x.city===p.city)).slice(0,3).map(propCard).join('')||PROPS.slice(0,3).map(propCard).join('')}</div>`;
    if(innerWidth<760)$('#propCols').style.gridTemplateColumns='1fr';
    wireForm('agentMsg',{toast:'✅ Message sent to the agent (demo). Expect a reply within one business day.'});
  }

  if(page==='agents'){
    $('#agentGrid').innerHTML=AGENTS.map(agentCard).join('');
    $('#agentSearch').addEventListener('input',e=>{const q=e.target.value.toLowerCase();
      const list=AGENTS.filter(a=>(a.name+' '+a.city+' '+a.role).toLowerCase().includes(q));
      $('#agentGrid').innerHTML=list.length?list.map(agentCard).join(''):'<div class="empty" style="grid-column:1/-1">No agents match that search.</div>'});
  }

  if(page==='calculator'){
    const priceParam=+new URLSearchParams(location.search).get('price');
    if(priceParam)$('#cPrice').value=priceParam;
    const calc=()=>{const price=+$('#cPrice').value,downPct=+$('#cDown').value,rate=+$('#cRate').value,years=+$('#cYears').value;
      $('#cPriceOut').textContent=money(price);$('#cDownOut').textContent=downPct+'% ('+money(Math.round(price*downPct/100))+')';
      $('#cRateOut').textContent=rate.toFixed(2)+'%';$('#cYearsOut').textContent=years+' years';
      const loan=price*(1-downPct/100),m=mortgage(loan,rate,years);
      $('#cMonthly').textContent=money(Math.round(m));
      $('#cLoan').textContent=money(Math.round(loan));$('#cInterest').textContent=money(Math.round(m*years*12-loan));$('#cTotal').textContent=money(Math.round(m*years*12))};
    ['cPrice','cDown','cRate','cYears'].forEach(id=>document.getElementById(id).addEventListener('input',calc));calc();
    wireForm('prequal',{toast:'✅ Pre-qualification request noted (demo). An advisor would call you within one business day.'});
  }

  if(page==='sell'){
    const est=()=>{const sqft=+$('#vSqft').value,beds=+$('#vBeds').value,cond=+$('#vCond').value,city=$('#vCity').value;
      const base={'Austin':310,'Seattle':520,'Miami':430,'Chicago':285,'Denver':340,'Dallas':295,'Other':260}[city]||260;
      const val=Math.round(sqft*base*(1+(beds-3)*0.04)*cond/1000)*1000;
      $('#vSqftOut').textContent=sqft.toLocaleString()+' sqft';
      $('#vEstimate').textContent=money(val);$('#vRange').textContent=money(Math.round(val*0.94))+' – '+money(Math.round(val*1.06))};
    ['vSqft','vBeds','vCond','vCity'].forEach(id=>document.getElementById(id).addEventListener('input',est));est();
    wireForm('listForm',{toast:'✅ Listing request received (demo). An EstateVista agent would schedule your valuation visit.'});
  }

  if(page==='login')wireForm('loginForm',{toast:'✅ Welcome back to EstateVista (demo login).',redirect:'dashboard.html',
    onOk:f=>{if(!store.get('user'))store.set('user',{name:f.elements.email.value.split('@')[0].replace(/[._-]/g,' '),email:f.elements.email.value})}});
  if(page==='signup')wireForm('signupForm',{toast:'✅ Account created (demo). Welcome to EstateVista!',redirect:'dashboard.html',
    onOk:f=>store.set('user',{name:f.elements.name.value.trim(),email:f.elements.email.value.trim()})});
  if(page==='forgot')wireForm('forgotForm',{toast:'✅ If that email has an account, a reset link is on its way (demo).'});
  if(page==='contact')wireForm('contactForm',{toast:'✅ Message sent (demo). We reply within one business day.'});

  if(page==='dashboard'){
    const user=store.get('user',null);
    if(!user){$('#dashMain').innerHTML=`<div class="empty panel"><h2>You are not logged in</h2><p>Log in (demo) to see your saved homes, tours and alerts.</p><a class="btn primary" href="login.html">Log in</a> <a class="btn ghost" href="signup.html">Create account</a></div>`}
    else{
      $('#dashName').textContent=user.name;$('#dashEmail').textContent=user.email;
      const renderDash=()=>{
        const f=favs(),tours=store.get('tours',[]),alerts=store.get('alerts',[]);
        $('#kpiSaved').textContent=f.length;$('#kpiTours').textContent=tours.length;$('#kpiAlerts').textContent=alerts.length;
        $('#savedGrid').innerHTML=f.length?PROPS.filter(p=>f.includes(p.id)).map(propCard).join(''):'<div class="empty" style="grid-column:1/-1">No saved homes yet. <a href="listings.html" style="color:var(--brand2);font-weight:700">Browse listings →</a></div>';
        $('#tourList').innerHTML=tours.length?`<table><tr><th>Home</th><th>Date</th><th>Time</th><th>Type</th><th></th></tr>${tours.map((t,i)=>`<tr><td><a href="property.html?id=${t.propId}"><b>${t.title}</b></a></td><td>${t.date}</td><td>${t.time}</td><td>${t.kind}</td><td><button class="btn ghost small" onclick="cancelTour(${i})">Cancel</button></td></tr>`).join('')}</table>`:'<p class="muted">No tours booked yet. Open any home and choose “Book a tour”.</p>';
        $('#alertList').innerHTML=alerts.length?alerts.map((a,i)=>`<div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid var(--line);padding:.6rem 0"><span>🔔 <b>${a.city}</b> · ${a.type} · up to ${money(a.max)}</span><button class="btn ghost small" onclick="delAlert(${i})">Delete</button></div>`).join(''):'<p class="muted">No alerts yet. Create one below and we will flag new matches (demo).</p>';
      };
      window.cancelTour=i=>{const t=store.get('tours',[]);t.splice(i,1);store.set('tours',t);renderDash();toast('Tour cancelled')};
      window.delAlert=i=>{const a=store.get('alerts',[]);a.splice(i,1);store.set('alerts',a);renderDash();toast('Alert deleted')};
      $$('.tab').forEach(t=>t.onclick=()=>{$$('.tab').forEach(x=>x.classList.remove('active'));t.classList.add('active');
        ['saved','tours','alerts','settings'].forEach(k=>document.getElementById('pane-'+k).style.display=k===t.dataset.tab?'block':'none')});
      wireForm('alertForm',{toast:'✅ Alert created (demo).',onOk:f=>{const a=store.get('alerts',[]);a.push({city:f.elements.city.value,type:f.elements.type.value,max:+f.elements.max.value});store.set('alerts',a);setTimeout(renderDash,50)}});
      wireForm('profileForm',{toast:'✅ Profile saved (demo).',onOk:f=>{const u=store.get('user');u.name=f.elements.name.value.trim();store.set('user',u);$('#dashName').textContent=u.name;initChrome()}});
      $('#profileName').value=user.name;$('#profileEmail').value=user.email;
      $('#logoutBtn').onclick=()=>{localStorage.removeItem('ev_user');toast('Logged out. See you soon!');setTimeout(()=>location.href='index.html',800)};
      renderDash();
    }
  }
});

function mortgage(principal,annualRate,years){const r=annualRate/100/12,n=years*12;if(r===0)return principal/n;return principal*r/(1-Math.pow(1+r,-n))}
function agentCard(a){return `<article class="card"><div class="pad" style="text-align:center"><div class="avatar" style="margin:0 auto .7rem">${a.initials}</div><h3 style="margin:.1rem 0">${a.name}</h3><div class="muted small">${a.role} · ${a.city}</div><div class="meta" style="justify-content:center"><span>⭐ ${a.rating.toFixed(1)}</span><span>🏠 ${a.sales} homes sold</span></div><div style="display:flex;gap:.5rem;justify-content:center;margin-top:.7rem"><a class="btn primary small" href="listings.html?q=${encodeURIComponent(a.city)}">View listings</a><a class="btn ghost small" href="contact.html">Contact</a></div></div></article>`}
