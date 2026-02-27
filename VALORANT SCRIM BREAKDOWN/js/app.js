const AGENT_IMG='img/agents/';
const AGENT_DATA = {
  Astra:    {color:'hsla(0, 0%, 0%, 0.00)',gradient:'linear-gradient(135deg,#7B4EC2,#4B2882)',role:'Controller',img:AGENT_IMG+'Astra.png'},
  Brimstone:{color:'#00000000',gradient:'linear-gradient(135deg,#D45B21,#8B3A15)',role:'Controller',img:AGENT_IMG+'Brimstone.png'},
  Clove:    {color:'#00000000',gradient:'linear-gradient(135deg,#D946A8,#8B2E6E)',role:'Controller',img:AGENT_IMG+'Clove.png'},
  Harbor:   {color:'#00000000',gradient:'linear-gradient(135deg,#1BA5C4,#0D6E83)',role:'Controller',img:AGENT_IMG+'Harbor.png'},
  Omen:     {color:'#00000000',gradient:'linear-gradient(135deg,#4658AC,#2C3870)',role:'Controller',img:AGENT_IMG+'Omen.png'},
  Viper:    {color:'#00000000',gradient:'linear-gradient(135deg,#2EA44F,#1B6332)',role:'Controller',img:AGENT_IMG+'Viper.png'},
  Jett:     {color:'#00000000',gradient:'linear-gradient(135deg,#58C8E3,#2A7D94)',role:'Duelist',img:AGENT_IMG+'Jett.png'},
  Neon:     {color:'#00000000',gradient:'linear-gradient(135deg,#1E90FF,#0D5BA8)',role:'Duelist',img:AGENT_IMG+'Neon.png'},
  Phoenix:  {color:'#00000000',gradient:'linear-gradient(135deg,#F05A28,#A33B18)',role:'Duelist',img:AGENT_IMG+'Phoenix.png'},
  Raze:     {color:'#00000000',gradient:'linear-gradient(135deg,#D4713B,#8E4A25)',role:'Duelist',img:AGENT_IMG+'Raze.png'},
  Reyna:    {color:'#00000000',gradient:'linear-gradient(135deg,#8E47CC,#5C2D85)',role:'Duelist',img:AGENT_IMG+'Reyna.png'},
  Yoru:     {color:'#00000000',gradient:'linear-gradient(135deg,#3349B5,#1F2D73)',role:'Duelist',img:AGENT_IMG+'Yoru.png'},
  Iso:      {color:'#00000000',gradient:'linear-gradient(135deg,#8B5CF6,#5B3AA0)',role:'Duelist',img:AGENT_IMG+'Iso.png'},
  Waylay:   {color:'#00000000',gradient:'linear-gradient(135deg,#E07B4C,#9B5232)',role:'Duelist',img:AGENT_IMG+'Waylay.png'},
  Breach:   {color:'rgba(0, 0, 0, 0)',gradient:'linear-gradient(135deg,#D4682A,#8E451B)',role:'Initiator',img:AGENT_IMG+'Breach.png'},
  Fade:     {color:'rgba(74, 85, 104, 0)',gradient:'linear-gradient(135deg,#4A5568,#2D3748)',role:'Initiator',img:AGENT_IMG+'Fade.png'},
  Gekko:    {color:'#00000000',gradient:'linear-gradient(135deg,#6EE7B7,#34D399)',role:'Initiator',img:AGENT_IMG+'Gekko.png'},
  KAY_O:    {color:'#00000000',gradient:'linear-gradient(135deg,#718096,#4A5568)',role:'Initiator',img:AGENT_IMG+'KAY_O.png'},
  Skye:     {color:'#00000000',gradient:'linear-gradient(135deg,#68D391,#38A169)',role:'Initiator',img:AGENT_IMG+'Skye.png'},
  Sova:     {color:'#00000000',gradient:'linear-gradient(135deg,#4299E1,#2B6CB0)',role:'Initiator',img:AGENT_IMG+'Sova.png'},
  Tejo:     {color:'#00000000',gradient:'linear-gradient(135deg,#B87333,#8B5A2B)',role:'Initiator',img:AGENT_IMG+'Tejo.png'},
  Chamber:  {color:'#00000000',gradient:'linear-gradient(135deg,#C9A959,#8B7635)',role:'Sentinel',img:AGENT_IMG+'Chamber.png'},
  Cypher:   {color:'#00000000',gradient:'linear-gradient(135deg,#8B8682,#5C5855)',role:'Sentinel',img:AGENT_IMG+'Cypher.png'},
  Deadlock: {color:'#00000000',gradient:'linear-gradient(135deg,#7C8698,#515B66)',role:'Sentinel',img:AGENT_IMG+'Deadlock.png'},
  Killjoy:  {color:'rgba(230, 217, 76, 0)',gradient:'linear-gradient(135deg,#E6D84C,#9E9433)',role:'Sentinel',img:AGENT_IMG+'Killjoy.png'},
  Sage:     {color:'#00000000',gradient:'linear-gradient(135deg,#57E2C2,#2EA88D)',role:'Sentinel',img:AGENT_IMG+'Sage.png'},
  Vyse:     {color:'#00000000',gradient:'linear-gradient(135deg,#C77DBA,#8C5583)',role:'Sentinel',img:AGENT_IMG+'Vyse.png'}
};
const MAPS=['Abyss','Ascent','Bind','Breeze','Fracture','Haven','Icebox','Lotus','Pearl','Split','Sunset'];
const TEAMS={monarchs:{name:'Monarchs',color:'#FFD700'},sovereign:{name:'Sovereign',color:'#7B68EE'},aurelia:{name:'Aurelia',color:'#FF6B6B'}};
const FORMATS={bo1:{label:'Best of 1',maxMaps:1,winsNeeded:1},bo3:{label:'Best of 3',maxMaps:3,winsNeeded:2},bo5:{label:'Best of 5',maxMaps:5,winsNeeded:3},flat2:{label:'2 Games Flat',maxMaps:2,winsNeeded:null},flat3:{label:'3 Games Flat',maxMaps:3,winsNeeded:null}};

const DEFAULT_ROSTERS={
  monarchs:[{id:'p_1',name:'Yami',picture:''},{id:'p_2',name:'Kaitou',picture:''},{id:'p_3',name:'Chaofan',picture:''},{id:'p_4',name:'Alfonso',picture:''},{id:'p_5',name:'Knma',picture:''},{id:'p_6',name:'Asher',picture:''}],
  sovereign:[{id:'p_7',name:'Shikuna',picture:''},{id:'p_8',name:'Kyo',picture:''},{id:'p_9',name:'Scad',picture:''},{id:'p_10',name:'Snow',picture:''},{id:'p_11',name:'Siete',picture:''},{id:'p_12',name:'Czen',picture:''}],
  aurelia:[{id:'p_13',name:'Rhaine',picture:''},{id:'p_14',name:'liv',picture:''},{id:'p_15',name:'mekaroar',picture:''},{id:'p_16',name:'Ranzie',picture:''},{id:'p_17',name:'Jeannetweety',picture:''},{id:'p_18',name:'lei',picture:''},{id:'p_19',name:'LazyMochii',picture:''}]
};

const STRAT_CATEGORIES=['Default','Pistol Round','Eco','Anti-Eco','Force Buy','Full Buy','Post-Plant','Retake','Fake','Rush','Slow Play','Mid Control','Split Push','Lurk','Other'];

const state = {
  scrims:[], rosters:{}, playbook:[], currentTeam:'all', currentPage:'dashboard',
  calendarDate:new Date(), editingScrimId:null, addScrimStep:0,
  newScrim:null, detailId:null, detailMapIdx:0,
  rosterTeam:'monarchs', rosterPlayerProfile:null, profileTab:'overview',
  playbookMap:'all', playbookCategory:'all', playbookSide:'all', playbookSearch:'', editingStratId:null,
  libraryTeamFilter:'all'
};

function loadData(){
  try{state.scrims=JSON.parse(localStorage.getItem('scrimboard_data'))||[]}catch(e){state.scrims=[]}
  try{state.rosters=JSON.parse(localStorage.getItem('scrimboard_rosters'))||{}}catch(e){state.rosters={}}
  try{state.playbook=JSON.parse(localStorage.getItem('coachcorner_playbook'))||[]}catch(e){state.playbook=[]}
  // init rosters from defaults if empty
  Object.keys(DEFAULT_ROSTERS).forEach(t=>{
    if(!state.rosters[t]) state.rosters[t]=JSON.parse(JSON.stringify(DEFAULT_ROSTERS[t]));
    // ensure picture field exists on every player
    state.rosters[t].forEach(p=>{if(p.picture===undefined) p.picture='';});
  });
  // migrate old format scrims
  state.scrims.forEach(s=>{
    if(s.maps&&!Array.isArray(s.maps)){s.maps=[s.maps]}
    if(!s.format)s.format='bo1';
    if(!s.gameMode)s.gameMode='mobile';
    if(s.maps)s.maps.forEach(m=>{if(!m.rounds)m.rounds=[];if(!m.image)m.image=''});
    // migrate old scrim-level screenshot to first map image
    if(s.screenshot&&s.maps&&s.maps.length>0&&!s.maps[0].image){
      s.maps[0].image=s.screenshot;
      delete s.screenshot;
    }
  });
  try{
    const savedColors=JSON.parse(localStorage.getItem('coachcorner_teamcolors'));
    if(savedColors)Object.keys(savedColors).forEach(k=>{if(TEAMS[k])TEAMS[k].color=savedColors[k]});
  }catch(e){}
}
function saveData(){localStorage.setItem('scrimboard_data',JSON.stringify(state.scrims));localStorage.setItem('scrimboard_rosters',JSON.stringify(state.rosters));localStorage.setItem('coachcorner_playbook',JSON.stringify(state.playbook));const tc={};Object.keys(TEAMS).forEach(k=>tc[k]=TEAMS[k].color);localStorage.setItem('coachcorner_teamcolors',JSON.stringify(tc))}

// ── Utilities ───────────────────────────────────────────
function roundsPerHalf(mode){return mode==='pc'?12:7}
function totalRounds(mode){return roundsPerHalf(mode)*2}

function validateRounds(rounds,rph){
  const regMax=rph*2;const toWin=rph+1;
  let t=0,o=0;const valid=[];let done=false;
  // Regulation
  for(let i=0;i<regMax;i++){
    if(done){valid.push('locked');continue}
    const r=(rounds[i]||'');
    if(r==='W'){t++;valid.push('W')}else if(r==='L'){o++;valid.push('L')}else{valid.push('')}
    if(t>=toWin||o>=toWin)done=true;
  }
  // Overtime — if regulation tied
  const tied=!done&&t===rph&&o===rph;
  if(tied){
    for(let i=regMax;i<rounds.length;i++){
      if(done){valid.push('locked');continue}
      const r=(rounds[i]||'');
      if(r==='W'){t++;valid.push('W')}else if(r==='L'){o++;valid.push('L')}else{valid.push('')}
      if((i-regMax)%2===1&&t!==o)done=true;
    }
  }
  return{validated:valid,teamScore:t,opponentScore:o,done,isOT:tied,regMax}
}

function agentIcon(name,size='sm'){
  const a=AGENT_DATA[name];
  if(!a)return `<span class="agent-icon ${size}" style="background:#333">${(name||'?')[0]}</span>`;
  if(a.img)return `<span class="agent-icon ${size}" style="background:transparent"><img src="${a.img}" alt="${name}" onerror="this.style.display='none';this.parentElement.style.background='${a.gradient}';this.parentElement.textContent='${name[0]}'"/></span>`;
  return `<span class="agent-icon ${size}" style="background:${a.gradient}">${name[0]}</span>`;
}

function teamClass(t){return t||''}

function formatDate(d){const dt=new Date(d);return dt.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})}
function sameDay(a,b){return a.getFullYear()===b.getFullYear()&&a.getMonth()===b.getMonth()&&a.getDate()===b.getDate()}
function uid(){return 's_'+Date.now()+'_'+Math.random().toString(36).slice(2,8)}
function pid(){return 'p_'+Date.now()+'_'+Math.random().toString(36).slice(2,6)}

// ── Navigation ──────────────────────────────────────────
function navigate(page,opts={}){
  state.currentPage=page;
  if(opts.team!==undefined)state.currentTeam=opts.team;
  if(opts.detailId!==undefined){state.detailId=opts.detailId;state.detailMapIdx=opts.mapIdx||0}
  if(opts.rosterTeam!==undefined)state.rosterTeam=opts.rosterTeam;
  if(opts.rosterPlayerProfile!==undefined)state.rosterPlayerProfile=opts.rosterPlayerProfile;
  if(opts.profileTab!==undefined)state.profileTab=opts.profileTab;
  if(opts.playbookMap!==undefined)state.playbookMap=opts.playbookMap;
  if(opts.playbookCategory!==undefined)state.playbookCategory=opts.playbookCategory;
  if(opts.playbookSide!==undefined)state.playbookSide=opts.playbookSide;
  render();
}

function render(){
  updateTeamCounts();
  // highlight nav — playerProfile shows roster as active, detail shows matches
  const activePage=state.currentPage==='playerProfile'?'roster':state.currentPage==='detail'?'matches':state.currentPage;
  document.querySelectorAll('.nav-link').forEach(l=>{l.classList.toggle('active',l.dataset.page===activePage)});
  document.querySelectorAll('.team-btn').forEach(b=>{b.classList.toggle('active',b.dataset.team===state.currentTeam)});
  const mc=document.getElementById('mainContent');
  switch(state.currentPage){
    case 'dashboard': mc.innerHTML=renderDashboard();break;
    case 'calendar':  mc.innerHTML=renderCalendar();break;
    case 'matches':   mc.innerHTML=renderMatches();break;
    case 'detail':    mc.innerHTML=renderDetail();break;
    case 'roster':    mc.innerHTML=renderRoster();break;
    case 'playerProfile': mc.innerHTML=renderPlayerProfile();break;
    case 'playbook':  mc.innerHTML=renderPlaybook();break;
    case 'library':   mc.innerHTML=renderLibrary();break;
    default: mc.innerHTML=renderDashboard();
  }
  attachPageEvents();
  document.getElementById('main').scrollTo({top:0,behavior:'smooth'});
}

// ── Filtered Scrims ─────────────────────────────────────
function filtered(){
  if(state.currentTeam==='all')return state.scrims;
  return state.scrims.filter(s=>s.team===state.currentTeam);
}

// ── Dashboard ───────────────────────────────────────────
function renderDashboard(){
  const sc=filtered();
  let wins=0,losses=0,draws=0;
  sc.forEach(s=>{
    if(!s.maps)return;
    // series result
    let tw=0,tl=0;
    s.maps.forEach(m=>{
      const rph=roundsPerHalf(s.gameMode||'mobile');
      const v=validateRounds(m.rounds||[],rph);
      if(v.teamScore>v.opponentScore)tw++;else if(v.opponentScore>v.teamScore)tl++;
    });
    const fmt=FORMATS[s.format]||FORMATS.bo1;
    if(fmt.winsNeeded){if(tw>=fmt.winsNeeded)wins++;else if(tl>=fmt.winsNeeded)losses++;else draws++}
    else{if(tw>tl)wins++;else if(tl>tw)losses++;else draws++}
  });
  const total=sc.length;
  const wr=total?Math.round(wins/total*100):0;
  // recent 5
  const recent=[...sc].sort((a,b)=>new Date(b.date)-new Date(a.date)).slice(0,5);

  return `
    <div class="page-header"><div><h1 class="page-title">Dashboard</h1><p class="page-subtitle">${state.currentTeam==='all'?'All Teams':TEAMS[state.currentTeam]?.name} — Overview</p></div></div>
    <div class="stats-grid">
      <div class="stat-card"><div class="stat-label">TOTAL SCRIMS</div><div class="stat-value">${total}</div></div>
      <div class="stat-card"><div class="stat-label">WINS</div><div class="stat-value green">${wins}</div></div>
      <div class="stat-card"><div class="stat-label">LOSSES</div><div class="stat-value red">${losses}</div></div>
      <div class="stat-card"><div class="stat-label">WIN RATE</div><div class="stat-value">${wr}%</div></div>
    </div>
    <div class="section-header"><h2>Recent Matches</h2>${total>5?`<span class="view-all" data-goto="matches">View All →</span>`:''}</div>
    <div class="match-list">${recent.length?recent.map(matchCard).join(''):'<div class="empty-state"><div class="empty-icon">📋</div><div class="empty-title">No scrims yet</div><div class="empty-text">Click "NEW SCRIM" to add your first scrim.</div></div>'}</div>
  `;
}

// ── Match Card ──────────────────────────────────────────
function matchCard(s){
  const team=TEAMS[s.team]||{name:s.team,color:'#fff'};
  let tw=0,tl=0;const mapScores=[];
  (s.maps||[]).forEach(m=>{
    const rph=roundsPerHalf(s.gameMode||'mobile');
    const v=validateRounds(m.rounds||[],rph);
    mapScores.push({ts:v.teamScore,os:v.opponentScore,map:m.map});
    if(v.teamScore>v.opponentScore)tw++;else if(v.opponentScore>v.teamScore)tl++;
  });
  const fmt=FORMATS[s.format]||FORMATS.bo1;
  let res='draw';
  if(fmt.winsNeeded){if(tw>=fmt.winsNeeded)res='win';else if(tl>=fmt.winsNeeded)res='loss'}
  else{if(tw>tl)res='win';else if(tl>tw)res='loss'}
  const mapCount=(s.maps||[]).length;
  const subPips=mapScores.map(ms=>`<span class="series-map-pip ${ms.ts>ms.os?'win':ms.os>ms.ts?'loss':''}">${ms.map?ms.map.slice(0,3).toUpperCase():'?'} ${ms.ts}-${ms.os}</span>`).join('');

  return `
    <div class="match-card" data-scrim-id="${s.id}">
      <div class="match-card-left">
        <span class="match-team-tag ${s.team}">${team.name}</span>
        <span class="match-team-name">vs ${s.opponent||'Unknown'}</span>
        <span class="badge badge-format">${fmt.label}</span>
        <span class="badge ${s.gameMode==='pc'?'badge-pc':'badge-mobile'}">${(s.gameMode||'mobile').toUpperCase()}</span>
      </div>
      <div class="match-card-center">
        <div class="match-score ${res}">${mapCount>1?`<span class="score-team">${tw}</span><span class="score-sep">:</span><span class="score-opponent">${tl}</span>`:(mapScores[0]?`<span class="score-team">${mapScores[0].ts}</span><span class="score-sep">:</span><span class="score-opponent">${mapScores[0].os}</span>`:`<span class="score-team">0</span><span class="score-sep">:</span><span class="score-opponent">0</span>`)}</div>
        ${mapCount===1?`<div class="match-map">${mapScores[0]?.map||'TBD'}</div>`:`<div class="series-sub-scores">${subPips}</div>`}
      </div>
      <div class="match-card-right">
        <span class="match-date">${formatDate(s.date)}</span>
        <span class="match-result-badge ${res}">${res.toUpperCase()}</span>
      </div>
    </div>
  `;
}

// ── Calendar ────────────────────────────────────────────
function renderCalendar(){
  const d=state.calendarDate;const m=d.getMonth();const y=d.getFullYear();
  const first=new Date(y,m,1);const last=new Date(y,m+1,0);
  const startDay=first.getDay();const totalDays=last.getDate();
  const today=new Date();
  const monthName=d.toLocaleDateString('en-US',{month:'long',year:'numeric'});
  const sc=filtered();
  const dayMap={};
  sc.forEach(s=>{const dt=new Date(s.date);const key=`${dt.getFullYear()}-${dt.getMonth()}-${dt.getDate()}`;if(!dayMap[key])dayMap[key]=[];dayMap[key].push(s)});

  let cells='';
  // prev month
  const prevLast=new Date(y,m,0).getDate();
  for(let i=startDay-1;i>=0;i--) cells+=`<div class="calendar-day other-month"><span class="day-number">${prevLast-i}</span></div>`;
  // this month
  for(let day=1;day<=totalDays;day++){
    const key=`${y}-${m}-${day}`;const scrims=dayMap[key]||[];
    const isToday=sameDay(new Date(y,m,day),today);
    let dots='';
    scrims.forEach(s=>{
      let tw=0,tl=0;
      (s.maps||[]).forEach(mp=>{const v=validateRounds(mp.rounds||[],roundsPerHalf(s.gameMode||'mobile'));if(v.teamScore>v.opponentScore)tw++;else if(v.opponentScore>v.teamScore)tl++});
      const fmt=FORMATS[s.format]||FORMATS.bo1;let r='draw';
      if(fmt.winsNeeded){if(tw>=fmt.winsNeeded)r='win';else if(tl>=fmt.winsNeeded)r='loss'}else{if(tw>tl)r='win';else if(tl>tw)r='loss'}
      dots+=`<span class="day-dot ${r}"></span>`;
    });
    cells+=`<div class="calendar-day${isToday?' today':''}${scrims.length?' has-scrim':''}" ${scrims.length?`data-cal-date="${y}-${String(m+1).padStart(2,'0')}-${String(day).padStart(2,'0')}"`:''}><span class="day-number">${day}</span>${dots?`<div class="day-dots">${dots}</div>`:''}</div>`;
  }
  // next month
  const totalCells=startDay+totalDays;const rem=7-totalCells%7;
  if(rem<7)for(let i=1;i<=rem;i++)cells+=`<div class="calendar-day other-month"><span class="day-number">${i}</span></div>`;

  return `
    <div class="page-header"><div><h1 class="page-title">Calendar</h1><p class="page-subtitle">Scrim schedule overview</p></div></div>
    <div class="calendar-container">
      <div class="calendar-header">
        <button class="calendar-nav-btn" id="calPrev">‹</button>
        <span class="calendar-month-title">${monthName}</span>
        <button class="calendar-nav-btn" id="calNext">›</button>
      </div>
      <div class="calendar-weekdays">${['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d=>`<div class="calendar-weekday">${d}</div>`).join('')}</div>
      <div class="calendar-grid">${cells}</div>
    </div>
  `;
}

// ── Matches ─────────────────────────────────────────────
function renderMatches(){
  const sc=[...filtered()].sort((a,b)=>new Date(b.date)-new Date(a.date));
  return `
    <div class="page-header"><div><h1 class="page-title">Matches</h1><p class="page-subtitle">${sc.length} scrim${sc.length!==1?'s':''} recorded</p></div></div>
    <div class="match-list">${sc.length?sc.map(matchCard).join(''):'<div class="empty-state"><div class="empty-icon">📋</div><div class="empty-title">No scrims yet</div><div class="empty-text">Click "NEW SCRIM" to add your first scrim.</div></div>'}</div>
  `;
}

// ── Detail ──────────────────────────────────────────────
function renderDetail(){
  const s=state.scrims.find(x=>x.id===state.detailId);
  if(!s) return `<div class="empty-state"><div class="empty-title">Scrim not found</div></div>`;
  const team=TEAMS[s.team]||{name:s.team,color:'#fff'};
  const maps=s.maps||[];
  const mi=state.detailMapIdx<maps.length?state.detailMapIdx:0;
  const cm=maps[mi];
  const rph=roundsPerHalf(s.gameMode||'mobile');
  const tr=totalRounds(s.gameMode||'mobile');
  // per-map scores
  const mapResults=maps.map(m=>{const v=validateRounds(m.rounds||[],rph);return{ts:v.teamScore,os:v.opponentScore,map:m.map}});
  // series score
  let seriesW=0,seriesL=0;mapResults.forEach(r=>{if(r.ts>r.os)seriesW++;else if(r.os>r.ts)seriesL++});
  const fmt=FORMATS[s.format]||FORMATS.bo1;
  let seriesRes='draw';
  if(fmt.winsNeeded){if(seriesW>=fmt.winsNeeded)seriesRes='win';else if(seriesL>=fmt.winsNeeded)seriesRes='loss'}else{if(seriesW>seriesL)seriesRes='win';else if(seriesL>seriesW)seriesRes='loss'}

  // current map
  const cv=cm?validateRounds(cm.rounds||[],rph):{validated:[],teamScore:0,opponentScore:0};
  // rounds html
  let roundsHtml='';
  if(cm){
    const regMax=rph*2;
    for(let i=0;i<regMax;i++){
      if(i===rph) roundsHtml+=`<div class="vlr-round-sep"></div>`;
      const r=cv.validated[i];
      roundsHtml+=`<div class="vlr-round ${r==='W'?'win':r==='L'?'loss':'empty'}">${r==='W'?'W':r==='L'?'L':i+1}</div>`;
    }
    // OT rounds
    if(cm.rounds&&cm.rounds.length>regMax){
      roundsHtml+=`<div class="vlr-round-sep ot-sep"></div><span class="ot-label">OT</span>`;
      for(let i=regMax;i<cv.validated.length;i++){
        if((i-regMax)%2===0&&i>regMax)roundsHtml+=`<div class="vlr-round-sep ot-pair-sep"></div>`;
        const r=cv.validated[i];
        roundsHtml+=`<div class="vlr-round ot ${r==='W'?'win':r==='L'?'loss':'empty'}">${r==='W'?'W':r==='L'?'L':'·'}</div>`;
      }
    }
  }
  // halves
  let h1t=0,h1o=0,h2t=0,h2o=0,ott=0,oto=0;
  cv.validated.forEach((r,i)=>{if(i<rph){if(r==='W')h1t++;if(r==='L')h1o++}else if(i<rph*2){if(r==='W')h2t++;if(r==='L')h2o++}else{if(r==='W')ott++;if(r==='L')oto++}});

  // map tabs
  const mapTabs=maps.map((m,i)=>{
    const mr=mapResults[i];
    return `<button class="map-tab${i===mi?' active':''}" data-map-idx="${i}">${m.map||'Map '+(i+1)} <span class="tab-score ${mr.ts>mr.os?'win':'loss'}">${mr.ts}-${mr.os}</span></button>`;
  }).join('');

  const mapRes=cv.teamScore>cv.opponentScore?'win':cv.opponentScore>cv.teamScore?'loss':'draw';
  // stats table
  const statsHtml=cm?renderStatsTable(cm,s.team,team,mapRes):'';

  return `
    <div class="vlr-match">
      <button class="vlr-back-btn" id="vlrBack">← Back to Matches</button>
      <div class="vlr-actions">
        <button class="vlr-action-btn" data-action="edit">✏️ Edit</button>
        <button class="vlr-action-btn danger" data-action="delete">🗑️ Delete</button>
      </div>
      <div class="vlr-header">
        <div class="vlr-header-top">
          <div class="vlr-team">
            <span class="vlr-team-tag-label" style="background:${team.color}22;color:${team.color}">${team.name}</span>
            <div class="vlr-team-name">${team.name}</div>
          </div>
          <div class="vlr-score-box">
            ${maps.length>1?`<div class="vlr-score-row"><span class="vlr-score-num ${seriesRes==='win'?'win':'loss'}">${seriesW}</span><span class="vlr-score-sep">:</span><span class="vlr-score-num ${seriesRes==='loss'?'loss':'win'}">${seriesL}</span></div><div class="vlr-map-name">${fmt.label}</div>`
            :`<div class="vlr-score-row"><span class="vlr-score-num ${cv.teamScore>cv.opponentScore?'win':'loss'}">${cv.teamScore}</span><span class="vlr-score-sep">:</span><span class="vlr-score-num ${cv.opponentScore>cv.teamScore?'loss':'win'}">${cv.opponentScore}</span></div><div class="vlr-map-name">${cm?.map||'TBD'}</div>`}
          </div>
          <div class="vlr-team right">
            <div class="vlr-team-name">${s.opponent||'Unknown'}</div>
          </div>
        </div>
        <div class="vlr-match-meta">
          <span class="vlr-meta-item">Date: <span>${formatDate(s.date)}</span></span>
          <span class="vlr-meta-item">Format: <span>${fmt.label}</span></span>
          <span class="vlr-meta-item">Mode: <span>${(s.gameMode||'mobile').toUpperCase()}</span></span>
          ${s.notes?`<span class="vlr-meta-item">Notes: <span>${s.notes}</span></span>`:''}
        </div>
        ${maps.length>1?`<div class="map-tabs">${mapTabs}</div>`:''}
      </div>
      ${cm?`
      <div class="vlr-rounds">
        <div class="vlr-rounds-title">ROUND HISTORY${cm?.map?' — '+cm.map:''}</div>
        <div class="vlr-rounds-container">${roundsHtml}</div>
        <div class="vlr-halves">
          <div class="vlr-half"><span class="vlr-half-label">1ST HALF</span><span class="vlr-half-score ${h1t>h1o?'vlr-positive':'vlr-negative'}">${h1t} - ${h1o}</span></div>
          <div class="vlr-half"><span class="vlr-half-label">2ND HALF</span><span class="vlr-half-score ${h2t>h2o?'vlr-positive':'vlr-negative'}">${h2t} - ${h2o}</span></div>
          ${ott||oto?`<div class="vlr-half"><span class="vlr-half-label">OVERTIME</span><span class="vlr-half-score ${ott>oto?'vlr-positive':'vlr-negative'}">${ott} - ${oto}</span></div>`:''}
        </div>
      </div>
      ${statsHtml}
      `:''}
      ${cm&&cm.image?`<div class="vlr-image-section"><img src="${cm.image}" alt="Map ${mi+1} Screenshot" data-map-screenshot="${mi}"/></div>`:s.screenshot?`<div class="vlr-image-section"><img src="${s.screenshot}" alt="Screenshot"/></div>`:''}
      ${s.notes?`<div class="vlr-notes"><h3>Notes</h3><p>${s.notes}</p></div>`:''}
    </div>
  `;
}

function renderStatsTable(mapData,teamKey,team,mapResult){
  const players=mapData.players||[];if(!players.length)return '';
  const teamPlayers=players.filter(p=>p.side==='team');
  const oppPlayers=players.filter(p=>p.side==='opponent');
  let mvpName=null,svpName=null;
  if(mapResult==='win'){
    const tA=[...teamPlayers].filter(p=>p.acs).sort((a,b)=>(Number(b.acs)||0)-(Number(a.acs)||0));
    const oA=[...oppPlayers].filter(p=>p.acs).sort((a,b)=>(Number(b.acs)||0)-(Number(a.acs)||0));
    if(tA.length)mvpName=tA[0].name;if(oA.length)svpName=oA[0].name;
  }else if(mapResult==='loss'){
    const oA=[...oppPlayers].filter(p=>p.acs).sort((a,b)=>(Number(b.acs)||0)-(Number(a.acs)||0));
    const tA=[...teamPlayers].filter(p=>p.acs).sort((a,b)=>(Number(b.acs)||0)-(Number(a.acs)||0));
    if(oA.length)mvpName=oA[0].name;if(tA.length)svpName=tA[0].name;
  }
  const tbl=(list,label,isTeam)=>{
    if(!list.length)return '';
    const rows=list.map(p=>{const isMVP=mvpName&&p.name&&p.name===mvpName;const isSVP=svpName&&p.name&&p.name===svpName;return `
      <tr class="${isMVP?'mvp-row':isSVP?'svp-row':''}">
        <td><div class="vlr-player-cell">${agentIcon(p.agent,'sm')}<span class="vlr-player-name">${p.name||'—'}</span>${isMVP?'<span class="mvp-badge">MVP</span>':''}${isSVP?'<span class="svp-badge">SVP</span>':''}</div></td>
        <td>${p.acs||'—'}</td><td>${p.kills||'—'}</td><td>${p.deaths||'—'}</td><td>${p.assists||'—'}</td>
        <td>${p.kills&&p.deaths?(p.kills/p.deaths).toFixed(2):'—'}</td><td>${p.adr||'—'}</td>
      </tr>
    `;}).join('');
    return `
      <div class="vlr-stats">
        <div class="vlr-stats-header"><span class="vlr-stats-team-name" style="color:${isTeam?team.color:'var(--text-secondary)'}">${label}</span></div>
        <div class="player-table-wrapper"><table class="vlr-stats-table"><thead><tr><th>PLAYER</th><th>ACS</th><th>K</th><th>D</th><th>A</th><th>K/D</th><th>ADR</th></tr></thead><tbody>${rows}</tbody></table></div>
      </div>
    `;
  };
  return tbl(teamPlayers,team.name,true)+tbl(oppPlayers,'Opponent',false);
}

// ── Roster ──────────────────────────────────────────────
function renderRoster(){
  if(state.rosterPlayerProfile) return renderPlayerProfile();
  const t=state.rosterTeam;
  const roster=state.rosters[t]||[];
  const teamInfo=TEAMS[t];

  // roster tabs
  const tabs=Object.keys(TEAMS).map(k=>`<button class="roster-tab ${k} ${k===t?'active':''}" data-roster-team="${k}">${TEAMS[k].name}</button>`).join('');

  // player cards
  const cards=roster.map(p=>{
    const stats=getPlayerStats(p.name,t);
    const agentStats=getPlayerAgentStats(p.name,t);
    // Most played agent
    const topAgent=agentStats.length?agentStats[0]:null;
    // top 3 agents chips
    const agentChips=agentStats.slice(0,3).map(a=>`<span class="agent-chip">${agentIcon(a.agent,'sm')} ${a.agent}</span>`).join('');

    // avatar
    let avatarHtml='';
    if(p.picture){
      avatarHtml=`<img src="${p.picture}" alt="${p.name}"/>`;
    }else{
      avatarHtml=`<span class="player-avatar-placeholder">${p.name[0]}</span>`;
    }

    return `
      <div class="player-card" data-player-id="${p.id}">
        <div class="player-card-inner">
          <div class="player-card-header">
            <div class="player-avatar">${avatarHtml}</div>
            <div class="player-card-info">
              <h3>${p.name}</h3>
              <div class="player-role">${topAgent?agentIcon(topAgent.agent,'sm'):''} ${topAgent?topAgent.agent:'No data'}</div>
            </div>
          </div>
          <div class="player-card-stats">
            <div class="player-mini-stat"><div class="mini-val">${stats.maps}</div><div class="mini-label">Maps</div></div>
            <div class="player-mini-stat"><div class="mini-val green">${stats.avgACS}</div><div class="mini-label">ACS</div></div>
            <div class="player-mini-stat"><div class="mini-val">${stats.kd}</div><div class="mini-label">K/D</div></div>
            <div class="player-mini-stat"><div class="mini-val">${stats.winRate}%</div><div class="mini-label">Win %</div></div>
          </div>
          ${agentChips?`<div class="player-agents-row">${agentChips}</div>`:''}
        </div>
      </div>
    `;
  }).join('');

  return `
    <div class="page-header"><div><h1 class="page-title">Roster</h1><p class="page-subtitle">${teamInfo.name} — ${roster.length} players</p></div>
    <div style="display:flex;gap:8px"><button class="btn btn-secondary btn-sm" id="teamColorBtn" style="display:flex;align-items:center;gap:6px"><span style="width:14px;height:14px;border-radius:50%;background:${teamInfo.color};display:inline-block"></span> Color</button><button class="btn btn-primary btn-sm" id="addPlayerBtn">+ Add Player</button></div></div>
    <div class="roster-tabs mb-2">${tabs}</div>
    <div class="player-grid">${cards.length?cards:'<div class="empty-state"><div class="empty-icon">👥</div><div class="empty-title">No players</div><div class="empty-text">Add players to this roster.</div></div>'}</div>
  `;
}

// ── Player Stats Aggregation ────────────────────────────
function getPlayerStats(playerName,team){
  let kills=0,deaths=0,assists=0,acs=0,adr=0,maps=0,wins=0,losses=0;
  const history=[];
  state.scrims.filter(s=>s.team===team).forEach(s=>{
    (s.maps||[]).forEach(m=>{
      const rph=roundsPerHalf(s.gameMode||'mobile');
      const v=validateRounds(m.rounds||[],rph);
      const pl=(m.players||[]).find(p=>p.name===playerName&&p.side==='team');
      if(!pl)return;
      maps++;
      kills+=Number(pl.kills)||0;deaths+=Number(pl.deaths)||0;assists+=Number(pl.assists)||0;
      acs+=Number(pl.acs)||0;adr+=Number(pl.adr)||0;
      if(v.teamScore>v.opponentScore)wins++;else if(v.opponentScore>v.teamScore)losses++;
      history.push({date:s.date,opponent:s.opponent,map:m.map,agent:pl.agent,acs:pl.acs,kills:pl.kills,deaths:pl.deaths,assists:pl.assists,adr:pl.adr,teamScore:v.teamScore,opponentScore:v.opponentScore});
    });
  });
  return{
    maps,kills,deaths,assists,
    avgACS:maps?Math.round(acs/maps):0,
    avgADR:maps?Math.round(adr/maps):0,
    kd:deaths?(kills/deaths).toFixed(2):'0.00',
    wins,losses,winRate:maps?Math.round(wins/maps*100):0,
    history
  };
}

function getPlayerAgentStats(playerName,team){
  const aMap={};
  state.scrims.filter(s=>s.team===team).forEach(s=>{
    (s.maps||[]).forEach(m=>{
      const rph=roundsPerHalf(s.gameMode||'mobile');
      const v=validateRounds(m.rounds||[],rph);
      const pl=(m.players||[]).find(p=>p.name===playerName&&p.side==='team');
      if(!pl||!pl.agent)return;
      if(!aMap[pl.agent])aMap[pl.agent]={agent:pl.agent,maps:0,kills:0,deaths:0,assists:0,acs:0,adr:0,wins:0,losses:0};
      const a=aMap[pl.agent];
      a.maps++;a.kills+=Number(pl.kills)||0;a.deaths+=Number(pl.deaths)||0;a.assists+=Number(pl.assists)||0;a.acs+=Number(pl.acs)||0;a.adr+=Number(pl.adr)||0;
      if(v.teamScore>v.opponentScore)a.wins++;else if(v.opponentScore>v.teamScore)a.losses++;
    });
  });
  return Object.values(aMap).map(a=>({
    agent:a.agent,
    mapsPlayed:a.maps,
    avgACS:a.maps?Math.round(a.acs/a.maps):0,
    kd:a.deaths?(a.kills/a.deaths).toFixed(2):'0.00',
    avgADR:a.maps?Math.round(a.adr/a.maps):0,
    wins:a.wins,losses:a.losses,
    winRate:a.maps?Math.round(a.wins/a.maps*100):0
  })).sort((a,b)=>b.mapsPlayed-a.mapsPlayed);
}

function getPlayerMapStats(playerName,team){
  const mMap={};
  state.scrims.filter(s=>s.team===team).forEach(s=>{
    (s.maps||[]).forEach(m=>{
      const rph=roundsPerHalf(s.gameMode||'mobile');
      const v=validateRounds(m.rounds||[],rph);
      const pl=(m.players||[]).find(p=>p.name===playerName&&p.side==='team');
      if(!pl)return;
      const mapName=m.map||'Unknown';
      if(!mMap[mapName])mMap[mapName]={map:mapName,maps:0,kills:0,deaths:0,assists:0,acs:0,adr:0,wins:0,losses:0};
      const mm=mMap[mapName];
      mm.maps++;mm.kills+=Number(pl.kills)||0;mm.deaths+=Number(pl.deaths)||0;mm.assists+=Number(pl.assists)||0;mm.acs+=Number(pl.acs)||0;mm.adr+=Number(pl.adr)||0;
      if(v.teamScore>v.opponentScore)mm.wins++;else if(v.opponentScore>v.teamScore)mm.losses++;
    });
  });
  return Object.values(mMap).map(m=>({
    map:m.map,
    mapsPlayed:m.maps,
    avgACS:m.maps?Math.round(m.acs/m.maps):0,
    kd:m.deaths?(m.kills/m.deaths).toFixed(2):'0.00',
    avgADR:m.maps?Math.round(m.adr/m.maps):0,
    wins:m.wins,losses:m.losses,
    winRate:m.maps?Math.round(m.wins/m.maps*100):0
  })).sort((a,b)=>b.mapsPlayed-a.mapsPlayed);
}

// ── Player Profile ──────────────────────────────────────
function renderPlayerProfile(){
  const t=state.rosterTeam;
  const roster=state.rosters[t]||[];
  const player=roster.find(p=>p.id===state.rosterPlayerProfile);
  if(!player) return `<div class="empty-state"><div class="empty-title">Player not found</div></div>`;
  const teamInfo=TEAMS[t];
  const stats=getPlayerStats(player.name,t);
  const agentStats=getPlayerAgentStats(player.name,t);
  const mapStats=getPlayerMapStats(player.name,t);
  const tab=state.profileTab||'overview';

  // avatar
  let avatarHtml='';
  if(player.picture){
    avatarHtml=`<img src="${player.picture}" alt="${player.name}"/>`;
  }else{
    const topAgent=agentStats.length?agentStats[0]:null;
    avatarHtml=topAgent?agentIcon(topAgent.agent,'xxl'):`<span class="player-avatar-placeholder" style="font-size:2.2rem">${player.name[0]}</span>`;
  }

  // tabs
  const profileTabs=`
    <div class="profile-tabs">
      <button class="profile-tab ${tab==='overview'?'active':''}" data-profile-tab="overview">Overview</button>
      <button class="profile-tab ${tab==='agents'?'active':''}" data-profile-tab="agents">By Agent</button>
      <button class="profile-tab ${tab==='maps'?'active':''}" data-profile-tab="maps">By Map</button>
      <button class="profile-tab ${tab==='history'?'active':''}" data-profile-tab="history">Match History</button>
    </div>
  `;

  // tab content
  let tabContent='';
  if(tab==='overview'){
    tabContent=renderProfileOverview(stats);
  }else if(tab==='agents'){
    tabContent=renderProfileAgents(agentStats);
  }else if(tab==='maps'){
    tabContent=renderProfileMaps(mapStats);
  }else if(tab==='history'){
    tabContent=renderProfileHistory(stats);
  }

  return `
    <div class="player-profile">
      <button class="vlr-back-btn" id="profileBack">← Back to Roster</button>
      <div class="profile-header-card">
        <div class="profile-avatar-wrap">
          <div class="profile-avatar">${avatarHtml}</div>
          <label class="profile-avatar-upload" title="Upload picture" for="profilePicUpload">📷</label>
          <input type="file" id="profilePicUpload" accept="image/*" style="display:none" data-player-id="${player.id}"/>
        </div>
        <div class="profile-info">
          <h2>${player.name}</h2>
          <div class="profile-team" style="color:${teamInfo.color}">${teamInfo.name}</div>
        </div>
        <div class="profile-actions">
          <button class="btn btn-secondary btn-sm" data-action="editPlayer" data-pid="${player.id}">✏️ Edit</button>
          <button class="btn btn-danger btn-sm" data-action="removePlayer" data-pid="${player.id}">🗑️ Remove</button>
        </div>
      </div>
      <div class="profile-stats-row">
        <div class="profile-stat"><div class="pstat-val">${stats.maps}</div><div class="pstat-label">Maps Played</div></div>
        <div class="profile-stat"><div class="pstat-val" style="color:var(--accent)">${stats.avgACS}</div><div class="pstat-label">Avg ACS</div></div>
        <div class="profile-stat"><div class="pstat-val">${stats.kd}</div><div class="pstat-label">K/D</div></div>
        <div class="profile-stat"><div class="pstat-val">${stats.avgADR}</div><div class="pstat-label">Avg ADR</div></div>
        <div class="profile-stat"><div class="pstat-val" style="color:var(--win)">${stats.wins}</div><div class="pstat-label">Wins</div></div>
        <div class="profile-stat"><div class="pstat-val" style="color:var(--loss)">${stats.losses}</div><div class="pstat-label">Losses</div></div>
        <div class="profile-stat"><div class="pstat-val">${stats.winRate}%</div><div class="pstat-label">Win Rate</div></div>
      </div>
      ${profileTabs}
      ${tabContent}
    </div>
  `;
}

function renderProfileOverview(stats){
  if(!stats.history.length) return `<div class="empty-state"><div class="empty-icon">📊</div><div class="empty-title">No match data</div><div class="empty-text">Stats will appear once this player has played in scrims.</div></div>`;
  const recent=stats.history.slice(-5).reverse();
  const rows=recent.map(h=>`
    <tr>
      <td>${formatDate(h.date)}</td>
      <td>${h.opponent}</td>
      <td>${h.map||'—'}</td>
      <td><div class="vlr-player-cell">${agentIcon(h.agent,'sm')} ${h.agent||'—'}</div></td>
      <td>${h.acs||'—'}</td>
      <td>${h.kills||0}/${h.deaths||0}/${h.assists||0}</td>
      <td><span class="match-result-badge ${h.teamScore>h.opponentScore?'win':'loss'}">${h.teamScore}-${h.opponentScore}</span></td>
    </tr>
  `).join('');
  return `
    <div class="vlr-stats">
      <div class="vlr-stats-header"><span class="vlr-stats-team-name">Recent Matches</span></div>
      <div class="player-table-wrapper"><table class="vlr-stats-table"><thead><tr><th>DATE</th><th>VS</th><th>MAP</th><th>AGENT</th><th>ACS</th><th>K/D/A</th><th>RESULT</th></tr></thead><tbody>${rows}</tbody></table></div>
    </div>
  `;
}

function renderProfileAgents(agentStats){
  if(!agentStats.length) return `<div class="empty-state"><div class="empty-icon">🎮</div><div class="empty-title">No agent data</div><div class="empty-text">Play some scrims to see agent breakdown.</div></div>`;
  const cards=agentStats.map(a=>{
    const agentData=AGENT_DATA[a.agent];
    const agentColor=agentData?agentData.color:'#555';
    return `
      <div class="agent-breakdown-card" style="--agent-color:${agentColor}">
        ${agentIcon(a.agent,'lg')}
        <div class="agent-breakdown-info">
          <div class="agent-breakdown-name">${a.agent}</div>
          <div class="agent-breakdown-sub">${a.mapsPlayed} map${a.mapsPlayed!==1?'s':''} • ${a.winRate}% WR</div>
        </div>
        <div class="agent-breakdown-stats">
          <div class="agent-mini"><div class="a-val" style="color:var(--accent)">${a.avgACS}</div><div class="a-label">ACS</div></div>
          <div class="agent-mini"><div class="a-val">${a.kd}</div><div class="a-label">K/D</div></div>
          <div class="agent-mini"><div class="a-val">${a.avgADR}</div><div class="a-label">ADR</div></div>
        </div>
      </div>
    `;
  }).join('');
  return `<div class="agent-breakdown-grid">${cards}</div>`;
}

function renderProfileMaps(mapStats){
  if(!mapStats.length) return `<div class="empty-state"><div class="empty-icon">🗺️</div><div class="empty-title">No map data</div><div class="empty-text">Play some scrims to see map breakdown.</div></div>`;
  const cards=mapStats.map(m=>{
    return `
      <div class="map-breakdown-card">
        <div class="map-breakdown-header">
          <span class="map-breakdown-name">${m.map}</span>
          <span class="map-breakdown-wr ${m.winRate>=50?'positive':'negative'}">${m.winRate}%</span>
        </div>
        <div class="map-breakdown-bar"><div class="map-breakdown-fill" style="width:${m.winRate}%"></div></div>
        <div class="map-breakdown-stats">
          <div class="map-mini"><div class="m-val">${m.mapsPlayed}</div><div class="m-label">Played</div></div>
          <div class="map-mini"><div class="m-val" style="color:var(--accent)">${m.avgACS}</div><div class="m-label">ACS</div></div>
          <div class="map-mini"><div class="m-val">${m.kd}</div><div class="m-label">K/D</div></div>
          <div class="map-mini"><div class="m-val" style="color:var(--win)">${m.wins}W</div><div class="m-label">Win</div></div>
          <div class="map-mini"><div class="m-val" style="color:var(--loss)">${m.losses}L</div><div class="m-label">Loss</div></div>
        </div>
      </div>
    `;
  }).join('');
  return `<div class="map-breakdown-grid">${cards}</div>`;
}

function renderProfileHistory(stats){
  if(!stats.history.length) return `<div class="empty-state"><div class="empty-icon">📜</div><div class="empty-title">No match history</div></div>`;
  const rows=stats.history.slice().reverse().map(h=>`
    <tr>
      <td>${formatDate(h.date)}</td>
      <td>${h.opponent}</td>
      <td>${h.map||'—'}</td>
      <td><div class="vlr-player-cell">${agentIcon(h.agent,'sm')} ${h.agent||'—'}</div></td>
      <td>${h.acs||'—'}</td>
      <td>${h.kills||0}/${h.deaths||0}/${h.assists||0}</td>
      <td>${h.adr||'—'}</td>
      <td><span class="match-result-badge ${h.teamScore>h.opponentScore?'win':'loss'}">${h.teamScore}-${h.opponentScore}</span></td>
    </tr>
  `).join('');
  return `
    <div class="vlr-stats">
      <div class="vlr-stats-header"><span class="vlr-stats-team-name">Full Match History</span></div>
      <div class="player-table-wrapper"><table class="vlr-stats-table"><thead><tr><th>DATE</th><th>VS</th><th>MAP</th><th>AGENT</th><th>ACS</th><th>K/D/A</th><th>ADR</th><th>RESULT</th></tr></thead><tbody>${rows}</tbody></table></div>
    </div>
  `;
}

// ============================================================
//   MODAL — Add / Edit Scrim
// ============================================================
function getTotalSteps(fmt){return (FORMATS[fmt]||FORMATS.bo1).maxMaps+2} // info + N maps + finish
function openAddModal(editId){
  if(editId){
    const s=state.scrims.find(x=>x.id===editId);
    if(!s)return;
    state.editingScrimId=editId;
    state.newScrim=JSON.parse(JSON.stringify(s));
  }else{
    state.editingScrimId=null;
    state.newScrim={id:uid(),team:state.currentTeam==='all'?'monarchs':state.currentTeam,opponent:'',date:new Date().toISOString().slice(0,10),format:'bo1',gameMode:'mobile',notes:'',screenshot:'',maps:[createEmptyMap('mobile')]};
  }
  state.addScrimStep=0;
  document.getElementById('modalTitle').textContent=editId?'Edit Scrim':'Add New Scrim';
  document.getElementById('modalOverlay').classList.add('show');
  renderModal();
}
function closeModal(){document.getElementById('modalOverlay').classList.remove('show');state.newScrim=null;state.editingScrimId=null}

function createEmptyMap(mode){
  const rph=roundsPerHalf(mode||'mobile');const tr=rph*2;
  return{map:'',rounds:Array(tr).fill(''),players:createDefaultPlayers()};
}
function createMapFromPrevious(mode,prevMap){
  const rph=roundsPerHalf(mode||'mobile');const tr=rph*2;
  const players=prevMap&&prevMap.players&&prevMap.players.length
    ?prevMap.players.map(p=>({name:p.name||'',agent:p.agent||'',side:p.side,kills:'',deaths:'',assists:'',acs:'',adr:''}))
    :createDefaultPlayers();
  return{map:'',rounds:Array(tr).fill(''),players};
}
function createDefaultPlayers(){
  const teamRoster=state.rosters[state.newScrim?.team]||[];
  const teamP=teamRoster.slice(0,5).map(p=>({name:p.name,agent:'',side:'team',kills:'',deaths:'',assists:'',acs:'',adr:''}));
  while(teamP.length<5)teamP.push({name:'',agent:'',side:'team',kills:'',deaths:'',assists:'',acs:'',adr:''});
  const oppP=Array.from({length:5},()=>({name:'',agent:'',side:'opponent',kills:'',deaths:'',assists:'',acs:'',adr:''}));
  return[...teamP,...oppP];
}

function renderModal(){
  const s=state.newScrim;if(!s)return;
  const step=state.addScrimStep;
  const total=getTotalSteps(s.format);
  // steps indicator
  let stepsHtml='';
  for(let i=0;i<total;i++){
    if(i>0)stepsHtml+=`<span class="modal-step-line"></span>`;
    let label=i===0?'Info':i===total-1?'Finish':'Map '+i;
    stepsHtml+=`<span class="modal-step ${i===step?'active':i<step?'completed':''}"><span class="modal-step-num">${i+1}</span><span class="modal-step-label">${label}</span></span>`;
  }
  let bodyHtml=`<div class="modal-steps">${stepsHtml}</div>`;
  if(step===0) bodyHtml+=renderStepInfo(s);
  else if(step===total-1) bodyHtml+=renderStepFinish(s);
  else bodyHtml+=renderStepMap(s,step-1);

  // nav buttons
  bodyHtml+=`<div class="modal-footer">
    ${step>0?`<button class="btn btn-secondary" id="modalPrev">← Back</button>`:'<span></span>'}
    ${step<total-1?`<button class="btn btn-primary" id="modalNext">Next →</button>`:`<button class="btn btn-primary" id="modalSave">💾 ${state.editingScrimId?'Update':'Save'} Scrim</button>`}
  </div>`;
  document.getElementById('modalBody').innerHTML=bodyHtml;
  attachModalEvents();
}

function renderStepInfo(s){
  const teamOpts=Object.keys(TEAMS).map(k=>`<option value="${k}" ${s.team===k?'selected':''}>${TEAMS[k].name}</option>`).join('');
  const fmtOpts=Object.keys(FORMATS).map(k=>`<option value="${k}" ${s.format===k?'selected':''}>${FORMATS[k].label}</option>`).join('');
  return `
    <div class="form-grid">
      <div class="form-group"><label class="form-label">Team</label><select class="form-select" id="fTeam">${teamOpts}</select></div>
      <div class="form-group"><label class="form-label">Opponent</label><input class="form-input" id="fOpponent" value="${s.opponent||''}" placeholder="e.g. Team Liquid"/></div>
      <div class="form-group"><label class="form-label">Date</label><input type="date" class="form-input" id="fDate" value="${s.date}"/></div>
      <div class="form-group"><label class="form-label">Format</label><select class="form-select" id="fFormat">${fmtOpts}</select></div>
      <div class="form-group"><label class="form-label">Game Mode</label>
        <div class="game-mode-toggle"><button class="game-mode-btn ${s.gameMode==='mobile'?'active-mobile':''}" data-mode="mobile">📱 MOBILE</button><button class="game-mode-btn ${s.gameMode==='pc'?'active-pc':''}" data-mode="pc">🖥️ PC</button></div>
      </div>
      <div class="form-group full-width"><label class="form-label">Notes</label><textarea class="form-textarea" id="fNotes" placeholder="Any notes...">${s.notes||''}</textarea></div>
    </div>
  `;
}

function renderStepMap(s,mapIdx){
  // ensure map exists
  while(s.maps.length<=mapIdx){const prev=s.maps.length>0?s.maps[s.maps.length-1]:null;s.maps.push(createMapFromPrevious(s.gameMode,prev));}
  const m=s.maps[mapIdx];
  const rph=roundsPerHalf(s.gameMode);
  const tr=rph*2;
  // ensure rounds correct length
  while(m.rounds.length<tr)m.rounds.push('');
  // validate
  const v=validateRounds(m.rounds,rph);
  // map select
  const mapOpts=['<option value="">Select Map</option>',...MAPS.map(mp=>`<option value="${mp}" ${m.map===mp?'selected':''}>${mp}</option>`)].join('');
  // round inputs
  let roundsHtml='';
  const regMax=rph*2;
  for(let i=0;i<regMax;i++){
    if(i===rph)roundsHtml+=`<div class="round-sep"></div>`;
    const rv=v.validated[i];
    const locked=rv==='locked';
    roundsHtml+=`<div class="round-input ${rv==='W'?'win':rv==='L'?'loss':''} ${locked?'locked':''}" data-round-idx="${i}">${rv==='W'?'W':rv==='L'?'L':rv==='locked'?'—':i+1}</div>`;
  }
  // OT rounds
  if(m.rounds.length>regMax){
    roundsHtml+=`<div class="round-sep ot-sep"></div><span class="ot-label">OT</span>`;
    for(let i=regMax;i<m.rounds.length;i++){
      if((i-regMax)%2===0&&i>regMax)roundsHtml+=`<div class="round-sep ot-pair-sep"></div>`;
      const rv=v.validated[i];
      const locked=rv==='locked';
      roundsHtml+=`<div class="round-input ot ${rv==='W'?'win':rv==='L'?'loss':''} ${locked?'locked':''}" data-round-idx="${i}">${rv==='W'?'W':rv==='L'?'L':rv==='locked'?'—':'OT'}</div>`;
    }
  }
  // Add OT button if score is tied at regulation end and game not done
  const needsOT=v.teamScore===v.opponentScore&&v.teamScore>=rph&&!v.done;
  const hasEmptyOT=m.rounds.length>regMax&&m.rounds.slice(regMax).some(r=>!r);
  if(needsOT&&!hasEmptyOT){
    roundsHtml+=`<button class="btn btn-secondary btn-sm" id="addOTBtn" style="margin-left:10px">+ OT</button>`;
  }
  // player table
  const playerTable=renderPlayerInputTable(m.players||[],mapIdx);
  // image upload per map
  const mapImg=m.image||'';
  const imgPreview=mapImg?`<img src="${mapImg}" class="image-upload-preview"/>`:
    `<div class="image-upload-icon">📸</div><div class="image-upload-text">Upload Screenshot for Map ${mapIdx+1}</div><div class="image-upload-sub">Click or drag & drop</div>`;

  return `
    <div class="form-grid"><div class="form-group"><label class="form-label">Map ${mapIdx+1}</label><select class="form-select" id="fMap" data-map-idx="${mapIdx}">${mapOpts}</select></div></div>
    <div class="round-tracker">
      <div class="round-tracker-header"><span class="vlr-rounds-title">ROUND TRACKER</span><div class="round-tracker-score"><span style="color:var(--win)">${v.teamScore}</span><span style="color:var(--text-muted)">:</span><span style="color:var(--loss)">${v.opponentScore}</span></div></div>
      <div class="round-tracker-grid">${roundsHtml}</div>
      <div class="round-side-labels"><span>1ST HALF (${rph} rounds)</span><span>2ND HALF (${rph} rounds)</span></div>
      ${v.done?`<div class="round-warning">✓ Match Complete — ${v.teamScore>v.opponentScore?'WIN':'LOSS'} ${v.teamScore}-${v.opponentScore}</div>`:v.isOT&&!v.done?`<div class="round-warning" style="color:var(--draw)">⚡ OVERTIME — ${v.teamScore}-${v.opponentScore}</div>`:''}
    </div>
    <div class="collapsible open" id="teamPlayersCollapse">
      <div class="collapsible-header"><h4>👥 Team Players</h4><span class="collapsible-chevron">▼</span></div>
      <div class="collapsible-body"><div class="player-table-wrapper">${playerTable.team}</div></div>
    </div>
    <div class="collapsible" id="oppPlayersCollapse">
      <div class="collapsible-header"><h4>👥 Opponent Players</h4><span class="collapsible-chevron">▼</span></div>
      <div class="collapsible-body"><div class="player-table-wrapper">${playerTable.opp}</div></div>
    </div>
    <div class="image-upload-area ${mapImg?'has-image':''}" id="imageUploadArea" data-map-idx="${mapIdx}">
      ${imgPreview}
      <input type="file" class="image-upload-input" id="imageUploadInput" accept="image/*"/>
    </div>
  `;
}

function renderPlayerInputTable(players,mapIdx){
  const agentOpts='<option value="">Agent</option>'+Object.keys(AGENT_DATA).sort().map(a=>`<option value="${a}">${a}</option>`).join('');
  // Build roster dropdown for the team side
  const teamKey=state.newScrim?.team||'monarchs';
  const teamRoster=state.rosters[teamKey]||[];
  const rosterNameOpts='<option value="">Select Player</option>'+[...teamRoster].sort((a,b)=>a.name.localeCompare(b.name)).map(p=>`<option value="${p.name}">${p.name}</option>`).join('');

  const makeRows=(list,side)=>list.filter(p=>p.side===side).map((p,i)=>{
    const idx=players.indexOf(p);
    // Team side uses dropdown from registered roster; opponent side uses free text
    const nameCell=side==='team'
      ?`<select class="name-select" data-pidx="${idx}" data-field="name">${rosterNameOpts.replace(`value="${p.name}">`,`value="${p.name}" selected>`)}</select>`
      :`<input class="name-input" value="${p.name||''}" data-pidx="${idx}" data-field="name" placeholder="Player ${i+1}"/>`;
    return `<tr>
      <td>${nameCell}</td>
      <td><select class="agent-select" data-pidx="${idx}" data-field="agent">${agentOpts.replace(`value="${p.agent}"`,`value="${p.agent}" selected`)}</select></td>
      <td><input class="stat-input" type="number" value="${p.acs||''}" data-pidx="${idx}" data-field="acs" placeholder="—"/></td>
      <td><input class="stat-input" type="number" value="${p.kills||''}" data-pidx="${idx}" data-field="kills" placeholder="—"/></td>
      <td><input class="stat-input" type="number" value="${p.deaths||''}" data-pidx="${idx}" data-field="deaths" placeholder="—"/></td>
      <td><input class="stat-input" type="number" value="${p.assists||''}" data-pidx="${idx}" data-field="assists" placeholder="—"/></td>
      <td><input class="stat-input" type="number" value="${p.adr||''}" data-pidx="${idx}" data-field="adr" placeholder="—"/></td>
    </tr>`;
  }).join('');
  const head=`<table class="player-input-table"><thead><tr><th>NAME</th><th>AGENT</th><th>ACS</th><th>K</th><th>D</th><th>A</th><th>ADR</th></tr></thead><tbody>`;
  return{
    team:head+makeRows(players,'team')+'</tbody></table>',
    opp:head+makeRows(players,'opponent')+'</tbody></table>'
  };
}

function renderStepFinish(s){
  const maps=s.maps||[];
  let summary='';
  maps.forEach((m,i)=>{
    const rph=roundsPerHalf(s.gameMode);
    const v=validateRounds(m.rounds||[],rph);
    const mRes=v.teamScore>v.opponentScore?'win':v.opponentScore>v.teamScore?'loss':'draw';
    const tP=(m.players||[]).filter(p=>p.side==='team');
    const oP=(m.players||[]).filter(p=>p.side==='opponent');
    let mvpP=null,svpP=null;
    if(mRes==='win'){
      const tA=[...tP].filter(p=>p.acs).sort((a,b)=>(Number(b.acs)||0)-(Number(a.acs)||0));
      const oA=[...oP].filter(p=>p.acs).sort((a,b)=>(Number(b.acs)||0)-(Number(a.acs)||0));
      if(tA.length)mvpP=tA[0];if(oA.length)svpP=oA[0];
    }else if(mRes==='loss'){
      const oA=[...oP].filter(p=>p.acs).sort((a,b)=>(Number(b.acs)||0)-(Number(a.acs)||0));
      const tA=[...tP].filter(p=>p.acs).sort((a,b)=>(Number(b.acs)||0)-(Number(a.acs)||0));
      if(oA.length)mvpP=oA[0];if(tA.length)svpP=tA[0];
    }
    let mvpSvp='';
    if(mvpP)mvpSvp+=`<div class="summary-mvp"><span class="mvp-badge">MVP</span>${agentIcon(mvpP.agent,'sm')} <strong>${mvpP.name}</strong> <span style="color:var(--text-muted)">${mvpP.acs} ACS</span></div>`;
    if(svpP)mvpSvp+=`<div class="summary-svp"><span class="svp-badge">SVP</span>${agentIcon(svpP.agent,'sm')} <strong>${svpP.name}</strong> <span style="color:var(--text-muted)">${svpP.acs} ACS</span></div>`;
    summary+=`<div class="summary-map-block"><div class="summary-map-header"><strong>Map ${i+1}: ${m.map||'TBD'}</strong> — <span style="color:${v.teamScore>v.opponentScore?'var(--win)':'var(--loss)'}">${v.teamScore} - ${v.opponentScore}</span></div>${mvpSvp}</div>`;
  });
  return `
    <div style="text-align:center;padding:20px 0">
      <h3 style="margin-bottom:24px">Review & Save</h3>
      <div style="background:var(--bg-tertiary);border-radius:var(--radius-lg);padding:20px;text-align:left;margin-bottom:16px">
        <div style="margin-bottom:8px"><strong>${TEAMS[s.team]?.name||s.team}</strong> vs <strong>${s.opponent||'Unknown'}</strong></div>
        <div style="margin-bottom:8px;color:var(--text-muted)">${formatDate(s.date)} • ${(FORMATS[s.format]||FORMATS.bo1).label} • ${(s.gameMode||'mobile').toUpperCase()}</div>
        ${summary}
        ${s.notes?`<div style="margin-top:8px;color:var(--text-muted);font-size:.85rem">📝 ${s.notes}</div>`:''}
      </div>
    </div>
  `;
}

function attachModalEvents(){
  // step info
  const fTeam=document.getElementById('fTeam');
  const fOpp=document.getElementById('fOpponent');
  const fDate=document.getElementById('fDate');
  const fFormat=document.getElementById('fFormat');
  const fNotes=document.getElementById('fNotes');
  if(fTeam)fTeam.onchange=()=>{state.newScrim.team=fTeam.value;renderModal()/*refresh roster dropdowns*/};
  if(fOpp)fOpp.oninput=()=>{state.newScrim.opponent=fOpp.value};
  if(fDate)fDate.onchange=()=>{state.newScrim.date=fDate.value};
  if(fFormat)fFormat.onchange=()=>{
    const old=state.newScrim.format;state.newScrim.format=fFormat.value;
    const newMax=(FORMATS[fFormat.value]||FORMATS.bo1).maxMaps;
    while(state.newScrim.maps.length<newMax){const prev=state.newScrim.maps.length>0?state.newScrim.maps[state.newScrim.maps.length-1]:null;state.newScrim.maps.push(createMapFromPrevious(state.newScrim.gameMode,prev));}
    if(state.newScrim.maps.length>newMax)state.newScrim.maps=state.newScrim.maps.slice(0,newMax);
    renderModal();
  };
  if(fNotes)fNotes.oninput=()=>{state.newScrim.notes=fNotes.value};
  // game mode
  document.querySelectorAll('.game-mode-btn').forEach(b=>b.onclick=()=>{
    const oldMode=state.newScrim.gameMode;
    state.newScrim.gameMode=b.dataset.mode;
    const oldRph=roundsPerHalf(oldMode);const newRph=roundsPerHalf(b.dataset.mode);
    const oldReg=oldRph*2;const newReg=newRph*2;
    state.newScrim.maps.forEach(m=>{
      const otRounds=m.rounds.slice(oldReg);
      let reg=m.rounds.slice(0,Math.min(m.rounds.length,oldReg));
      while(reg.length<newReg)reg.push('');reg=reg.slice(0,newReg);
      m.rounds=reg.concat(otRounds);
    });
    renderModal();
  });
  // OT button
  const addOTBtn=document.getElementById('addOTBtn');
  if(addOTBtn)addOTBtn.onclick=()=>{
    const mapIdx=state.addScrimStep-1;const m=state.newScrim.maps[mapIdx];
    if(m){m.rounds.push('','');renderModal()}
  };
  // map select
  const fMap=document.getElementById('fMap');
  if(fMap)fMap.onchange=()=>{const mi=+fMap.dataset.mapIdx;state.newScrim.maps[mi].map=fMap.value};
  // round inputs
  document.querySelectorAll('.round-input:not(.locked)').forEach(r=>{
    r.onclick=()=>{
      const idx=+r.dataset.roundIdx;const mapIdx=state.addScrimStep-1;
      const m=state.newScrim.maps[mapIdx];
      if(!m)return;
      const cur=m.rounds[idx];
      if(!cur)m.rounds[idx]='W';else if(cur==='W')m.rounds[idx]='L';else m.rounds[idx]='';
      renderModal();
    };
  });
  // player inputs
  document.querySelectorAll('.player-input-table input,.player-input-table select').forEach(el=>{
    const handler=()=>{
      const mapIdx=state.addScrimStep-1;const pidx=+el.dataset.pidx;const field=el.dataset.field;
      if(state.newScrim.maps[mapIdx]&&state.newScrim.maps[mapIdx].players[pidx]){
        state.newScrim.maps[mapIdx].players[pidx][field]=el.value;
      }
    };
    el.oninput=handler;el.onchange=handler;
  });
  // collapsibles
  document.querySelectorAll('.collapsible-header').forEach(h=>{
    h.onclick=()=>{h.parentElement.classList.toggle('open')};
  });
  // image upload (per-map)
  const imgArea=document.getElementById('imageUploadArea');
  const imgInput=document.getElementById('imageUploadInput');
  if(imgArea&&imgInput){
    imgArea.onclick=(e)=>{if(e.target!==imgInput)imgInput.click()};
    imgInput.onchange=(e)=>{
      const f=e.target.files[0];if(!f)return;
      const mapIdx=+imgArea.dataset.mapIdx;
      const reader=new FileReader();
      reader.onload=(ev)=>{
        if(state.newScrim.maps[mapIdx]){
          state.newScrim.maps[mapIdx].image=ev.target.result;
        }
        renderModal();
      };
      reader.readAsDataURL(f);
    };
  }
  // nav
  const prev=document.getElementById('modalPrev');
  const next=document.getElementById('modalNext');
  const save=document.getElementById('modalSave');
  if(prev)prev.onclick=()=>{state.addScrimStep--;renderModal()};
  if(next)next.onclick=()=>{if(validateCurrentStep()){state.addScrimStep++;renderModal()}};
  if(save)save.onclick=saveScrim;
}

function validateCurrentStep(){
  const step=state.addScrimStep;const s=state.newScrim;
  if(step===0){
    if(!s.opponent.trim()){toast('Enter opponent name','error');return false}
    if(!s.date){toast('Pick a date','error');return false}
    return true;
  }
  const mapIdx=step-1;
  if(mapIdx<s.maps.length){
    if(!s.maps[mapIdx].map){toast('Select a map','error');return false}
  }
  return true;
}

function saveScrim(){
  const s=state.newScrim;if(!s)return;
  if(state.editingScrimId){
    const idx=state.scrims.findIndex(x=>x.id===state.editingScrimId);
    if(idx>=0)state.scrims[idx]=s;
  }else{
    state.scrims.push(s);
  }
  saveData();closeModal();
  toast(state.editingScrimId?'Scrim updated!':'Scrim saved!','success');
  navigate('matches');
}

function renderPlaybook(){
  const maps=['all',...MAPS];
  const cats=['all',...STRAT_CATEGORIES];
  const sides=['all','attack','defense'];
  const sideLabel={all:'All Sides',attack:'ATK',defense:'DEF'};

  let html=`<div class="page-header"><div><h1 class="page-title">Coach Playbook</h1><p class="page-subtitle">Strategy Library &mdash; ${state.playbook.length} strat${state.playbook.length!==1?'s':''}</p></div>
    <button class="btn btn-primary" id="addStratBtn"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg> New Strat</button></div>`;

  html+=`<div class="playbook-filters">`;
  html+=`<div class="playbook-filter-group pb-search-group"><label>Search</label><input class="form-input pb-search-input" id="pbSearch" placeholder="Search strats..." value="${state.playbookSearch||''}"/></div>`;
  html+=`<div class="playbook-filter-group"><label>Map</label><div class="playbook-filter-chips">`;
  maps.forEach(m=>{
    const active=state.playbookMap===m?'active':'';
    html+=`<button class="pb-chip ${active}" data-pb-map="${m}">${m==='all'?'All Maps':m}</button>`;
  });
  html+=`</div></div>`;
  html+=`<div class="playbook-filter-group"><label>Category</label><select class="form-input pb-cat-sel" id="pbCatFilter">`;
  cats.forEach(c=>{
    const sel=state.playbookCategory===c?'selected':'';
    html+=`<option value="${c}" ${sel}>${c==='all'?'All Categories':c}</option>`;
  });
  html+=`</select></div>`;
  html+=`<div class="playbook-filter-group"><label>Side</label><div class="playbook-filter-chips">`;
  sides.forEach(s=>{
    const active=state.playbookSide===s?'active':'';
    html+=`<button class="pb-chip ${active}" data-pb-side="${s}">${sideLabel[s]}</button>`;
  });
  html+=`</div></div>`;
  html+=`</div>`;
  let strats=[...state.playbook];
  if(state.playbookMap!=='all')strats=strats.filter(s=>s.map===state.playbookMap);
  if(state.playbookCategory!=='all')strats=strats.filter(s=>s.category===state.playbookCategory);
  if(state.playbookSide!=='all')strats=strats.filter(s=>s.side===state.playbookSide||s.side==='both');
  if(state.playbookSearch){
    const q=state.playbookSearch.toLowerCase();
    strats=strats.filter(s=>(s.title||'').toLowerCase().includes(q)||(s.content||'').toLowerCase().includes(q)||(s.notes||'').toLowerCase().includes(q));
  }
  strats.sort((a,b)=>(a.map||'').localeCompare(b.map||'')||(a.category||'').localeCompare(b.category||''));

  if(strats.length===0){
    html+=`<div class="empty-state"><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" stroke-width="1.5"><path d="M4 19V5a2 2 0 0 1 2-2h8l6 6v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><polyline points="14 3 14 9 20 9"/></svg>
      <h3>No strats yet</h3><p>Click "New Strat" to add your first strategy.</p></div>`;
  }else{
    const grouped={};
    strats.forEach(s=>{const k=s.map||'Unassigned';if(!grouped[k])grouped[k]=[];grouped[k].push(s)});
    Object.keys(grouped).sort().forEach(mapName=>{
      html+=`<div class="pb-map-group"><h2 class="pb-map-title">${mapName}</h2><div class="pb-strats-grid">`;
      grouped[mapName].forEach(s=>{
        const sideClass=s.side==='attack'?'side-atk':s.side==='defense'?'side-def':'side-both';
        const sideText=s.side==='attack'?'ATK':s.side==='defense'?'DEF':'BOTH';
        const teamBadge=s.team&&TEAMS[s.team]?`<span class="pb-team-badge" style="color:${TEAMS[s.team].color}">${TEAMS[s.team].name}</span>`:'';
        const prioBadge=s.priority?`<span class="pb-badge pb-prio-${s.priority}">${s.priority.toUpperCase()}</span>`:'';
        const bodyContent=s.content?(s.content.trim().startsWith('<')?s.content:`<p>${s.content.replace(/\n/g,'<br>')}</p>`):'<p class="pb-empty">No description.</p>';
        const refImgs=(s.images||[]).length?`<div class="pb-strat-images">${s.images.slice(0,4).map(img=>`<img src="${img}" class="pb-strat-thumb"/>`).join('')}${s.images.length>4?`<span class="pb-more-imgs">+${s.images.length-4}</span>`:''}</div>`:'';
        const refLnks=(s.references||[]).length?`<div class="pb-strat-refs">${s.references.map(r=>`<a href="${r.url||'#'}" target="_blank" class="pb-ref-link" onclick="event.stopPropagation()">${r.title||r.url||'Link'}</a>`).join('')}</div>`:'';
        const quickNotes=s.notes?`<div class="pb-strat-notes"><strong>Notes:</strong> ${s.notes}</div>`:'';
        html+=`<div class="pb-strat-card" data-strat-id="${s.id}">
          <div class="pb-strat-header">
            <div class="pb-strat-title-row">
              <h3 class="pb-strat-name">${s.title||'Untitled'}</h3>
              <div class="pb-strat-actions">
                <button class="pb-action-btn" data-dup-strat="${s.id}" title="Duplicate"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg></button>
                <button class="pb-action-btn" data-edit-strat="${s.id}" title="Edit"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></button>
                <button class="pb-action-btn pb-action-del" data-del-strat="${s.id}" title="Delete"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg></button>
              </div>
            </div>
            <div class="pb-strat-meta">
              <span class="pb-badge ${sideClass}">${sideText}</span>
              <span class="pb-badge pb-cat-badge">${s.category||'Default'}</span>
              ${prioBadge}
              ${teamBadge}
            </div>
          </div>
          <div class="pb-strat-body">${bodyContent}</div>
          ${quickNotes}
          ${refImgs}
          ${refLnks}
        </div>`;
      });
      html+=`</div></div>`;
    });
  }
  return html;
}

function openStratEditor(editId){
  const strat=editId?state.playbook.find(s=>s.id===editId):null;
  const isEdit=!!strat;
  const mapOpts=MAPS.map(m=>`<option value="${m}" ${strat&&strat.map===m?'selected':''}>${m}</option>`).join('');
  const catOpts=STRAT_CATEGORIES.map(c=>`<option value="${c}" ${strat&&strat.category===c?'selected':''}>${c}</option>`).join('');
  const teamOpts=['','monarchs','sovereign','aurelia'].map(t=>{
    const sel=strat&&strat.team===t?'selected':'';
    return `<option value="${t}" ${sel}>${t?TEAMS[t].name:'No Team'}</option>`;
  }).join('');
  const side=strat?strat.side:'attack';
  const priority=strat?strat.priority||'medium':'medium';
  let refImages=strat?[...(strat.images||[])]:[];
  let refLinks=strat?JSON.parse(JSON.stringify(strat.references||[])):[]; 
  const notes=strat?strat.notes||'':'';

  const overlay=document.createElement('div');
  overlay.className='confirm-overlay';
  overlay.innerHTML=`
    <div class="pb-editor-box pb-editor-wide">
      <h3>${isEdit?'Edit':'New'} Strat</h3>
      <div class="pb-editor-form">
        <div class="pb-form-row">
          <label>Title</label>
          <input class="form-input" id="stratTitle" value="${strat?(strat.title||'').replace(/"/g,'&quot;'):''}" placeholder="e.g. A-site Default Execute"/>
        </div>
        <div class="pb-form-row-triple">
          <div><label>Map</label><select class="form-input" id="stratMap">${mapOpts}</select></div>
          <div><label>Category</label><select class="form-input" id="stratCat">${catOpts}</select></div>
          <div><label>Team</label><select class="form-input" id="stratTeam">${teamOpts}</select></div>
        </div>
        <div class="pb-form-row-double">
          <div>
            <label>Side</label>
            <div class="pb-side-toggle">
              <button class="pb-side-btn ${side==='attack'?'active':''}" data-side-val="attack">ATK</button>
              <button class="pb-side-btn ${side==='defense'?'active':''}" data-side-val="defense">DEF</button>
              <button class="pb-side-btn ${side==='both'?'active':''}" data-side-val="both">BOTH</button>
            </div>
          </div>
          <div>
            <label>Priority</label>
            <div class="pb-priority-toggle">
              <button class="pb-prio-btn ${priority==='low'?'active':''}" data-prio-val="low">Low</button>
              <button class="pb-prio-btn ${priority==='medium'?'active':''}" data-prio-val="medium">Med</button>
              <button class="pb-prio-btn ${priority==='high'?'active':''}" data-prio-val="high">High</button>
            </div>
          </div>
        </div>
        <div class="pb-form-row">
          <label>Strategy Description</label>
          <div class="rte-toolbar" id="rteToolbar">
            <button class="rte-btn" data-cmd="bold" title="Bold"><b>B</b></button>
            <button class="rte-btn" data-cmd="italic" title="Italic"><i>I</i></button>
            <button class="rte-btn" data-cmd="underline" title="Underline"><u>U</u></button>
            <button class="rte-btn" data-cmd="strikeThrough" title="Strikethrough"><s>S</s></button>
            <span class="rte-sep"></span>
            <button class="rte-btn" data-cmd="formatBlock" data-val="H3" title="Heading">H</button>
            <button class="rte-btn" data-cmd="insertUnorderedList" title="Bullet List">• ≡</button>
            <button class="rte-btn" data-cmd="insertOrderedList" title="Numbered List">1.</button>
            <span class="rte-sep"></span>
            <button class="rte-btn" data-cmd="createLink" title="Insert Link">🔗</button>
            <button class="rte-btn" id="rteInsertImg" title="Insert Image">🖼️</button>
            <span class="rte-sep"></span>
            <button class="rte-btn" data-cmd="removeFormat" title="Clear Formatting">✕</button>
          </div>
          <div class="rte-editor" id="stratContent" contenteditable="true">${strat?strat.content:''}</div>
        </div>
        <div class="pb-form-row">
          <label>Quick Notes / Callouts</label>
          <textarea class="form-input" id="stratNotes" rows="2" placeholder="e.g. Brim smokes A main + CT, Sova dart back site...">${notes}</textarea>
        </div>
        <div class="pb-form-row">
          <label>Reference Images (Valoplant, screenshots, etc.)</label>
          <div class="pb-ref-images" id="refImages"></div>
          <input type="file" id="refImageInput" accept="image/*" multiple style="display:none"/>
        </div>
        <div class="pb-form-row">
          <label>Reference Links</label>
          <div id="refLinksContainer"></div>
          <button class="btn btn-secondary btn-sm" id="addRefLinkBtn" style="margin-top:6px">+ Add Link</button>
        </div>
        <div class="confirm-actions">
          <button class="btn btn-secondary" id="stratCancel">Cancel</button>
          <button class="btn btn-primary" id="stratSave">${isEdit?'Update':'Save'} Strat</button>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);
  overlay.querySelector('#stratTitle').focus();

  overlay.querySelectorAll('.rte-btn[data-cmd]').forEach(b=>{
    b.onmousedown=(e)=>e.preventDefault();
    b.onclick=()=>{
      const cmd=b.dataset.cmd;
      if(cmd==='createLink'){const url=prompt('Enter URL:');if(url)document.execCommand(cmd,false,url)}
      else if(cmd==='formatBlock'){document.execCommand(cmd,false,b.dataset.val||'H3')}
      else{document.execCommand(cmd,false,null)}
    };
  });
  const rteInsertImg=overlay.querySelector('#rteInsertImg');
  if(rteInsertImg){
    rteInsertImg.onmousedown=(e)=>e.preventDefault();
    rteInsertImg.onclick=()=>{
      const inp=document.createElement('input');inp.type='file';inp.accept='image/*';
      inp.onchange=(e)=>{const f=e.target.files[0];if(!f)return;const rd=new FileReader();rd.onload=(ev)=>{const editor=overlay.querySelector('#stratContent');editor.focus();document.execCommand('insertImage',false,ev.target.result)};rd.readAsDataURL(f)};
      inp.click();
    };
  }
  const editor=overlay.querySelector('#stratContent');
  editor.addEventListener('paste',(e)=>{
    const items=e.clipboardData?.items;if(!items)return;
    for(let item of items){
      if(item.type.startsWith('image/')){
        e.preventDefault();
        const f=item.getAsFile();const rd=new FileReader();
        rd.onload=(ev)=>{editor.focus();document.execCommand('insertImage',false,ev.target.result)};
        rd.readAsDataURL(f);return;
      }
    }
  });

  let selectedSide=side;
  overlay.querySelectorAll('.pb-side-btn').forEach(b=>{
    b.onclick=()=>{selectedSide=b.dataset.sideVal;overlay.querySelectorAll('.pb-side-btn').forEach(x=>x.classList.toggle('active',x.dataset.sideVal===selectedSide))};
  });
  let selectedPriority=priority;
  overlay.querySelectorAll('.pb-prio-btn').forEach(b=>{
    b.onclick=()=>{selectedPriority=b.dataset.prioVal;overlay.querySelectorAll('.pb-prio-btn').forEach(x=>x.classList.toggle('active',x.dataset.prioVal===selectedPriority))};
  });

  function renderRefImgs(){
    const c=overlay.querySelector('#refImages');
    let h=refImages.map((img,i)=>`<div class="pb-ref-thumb"><img src="${img}"/><button class="pb-ref-del" data-dri="${i}">✕</button></div>`).join('');
    h+=`<label class="pb-ref-add" for="refImageInput"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg><span>Add</span></label>`;
    c.innerHTML=h;
    c.querySelectorAll('.pb-ref-del').forEach(b=>{b.onclick=(e)=>{e.stopPropagation();refImages.splice(+b.dataset.dri,1);renderRefImgs()}});
  }
  renderRefImgs();
  const refImgInput=overlay.querySelector('#refImageInput');
  if(refImgInput)refImgInput.onchange=(e)=>{
    Array.from(e.target.files).forEach(f=>{const rd=new FileReader();rd.onload=(ev)=>{refImages.push(ev.target.result);renderRefImgs()};rd.readAsDataURL(f)});
    refImgInput.value='';
  };

  function renderRefLnks(){
    const c=overlay.querySelector('#refLinksContainer');
    c.innerHTML=refLinks.map((r,i)=>`<div class="pb-ref-link-row"><input class="form-input ref-link-title" value="${(r.title||'').replace(/"/g,'&quot;')}" placeholder="Title" data-rli="${i}" data-rlf="title"/><input class="form-input ref-link-url" value="${(r.url||'').replace(/"/g,'&quot;')}" placeholder="https://..." data-rli="${i}" data-rlf="url"/><button class="pb-ref-link-del" data-drl="${i}">✕</button></div>`).join('');
    c.querySelectorAll('.pb-ref-link-del').forEach(b=>{b.onclick=()=>{refLinks.splice(+b.dataset.drl,1);renderRefLnks()}});
    c.querySelectorAll('input[data-rli]').forEach(inp=>{inp.oninput=()=>{refLinks[+inp.dataset.rli][inp.dataset.rlf]=inp.value}});
  }
  renderRefLnks();
  overlay.querySelector('#addRefLinkBtn').onclick=()=>{refLinks.push({title:'',url:''});renderRefLnks()};

  overlay.querySelector('#stratCancel').onclick=()=>overlay.remove();
  overlay.querySelector('#stratSave').onclick=()=>{
    const title=overlay.querySelector('#stratTitle').value.trim();
    if(!title){toast('Strat needs a title','error');return}
    const obj={
      id:isEdit?strat.id:pid(),
      title,
      map:overlay.querySelector('#stratMap').value,
      category:overlay.querySelector('#stratCat').value,
      side:selectedSide,
      team:overlay.querySelector('#stratTeam').value,
      content:overlay.querySelector('#stratContent').innerHTML,
      notes:overlay.querySelector('#stratNotes').value,
      images:refImages,
      references:refLinks.filter(r=>r.url||r.title),
      priority:selectedPriority,
      createdAt:isEdit?strat.createdAt:new Date().toISOString(),
      updatedAt:new Date().toISOString()
    };
    if(isEdit){
      const idx=state.playbook.findIndex(s=>s.id===editId);
      if(idx>=0)state.playbook[idx]=obj;
    }else{
      state.playbook.push(obj);
    }
    saveData();overlay.remove();
    toast(isEdit?'Strat updated!':'Strat saved!','success');
    render();
  };
}

function deleteStrat(id){
  const s=state.playbook.find(x=>x.id===id);
  if(!s)return;
  showConfirm('Delete Strat',`Delete "${s.title}"? This cannot be undone.`,()=>{
    state.playbook=state.playbook.filter(x=>x.id!==id);
    saveData();toast('Strat deleted','success');render();
  });
}

function duplicateStrat(id){
  const s=state.playbook.find(x=>x.id===id);
  if(!s)return;
  const copy=JSON.parse(JSON.stringify(s));
  copy.id=pid();copy.title=s.title+' (copy)';copy.createdAt=new Date().toISOString();copy.updatedAt=new Date().toISOString();
  state.playbook.push(copy);
  saveData();toast('Strat duplicated!','success');render();
}

// ============================================================
//   LIBRARY — Past Scrim Images
// ============================================================
function renderLibrary(){
  const allScrims=[...filtered()].sort((a,b)=>new Date(b.date)-new Date(a.date));
  // Collect all per-map images into flat entries
  const entries=[];
  allScrims.forEach(s=>{
    (s.maps||[]).forEach((m,mi)=>{
      if(m.image){
        entries.push({scrim:s,mapData:m,mapIdx:mi});
      }
    });
    // backward compat: scrim-level screenshot with no per-map images
    if(s.screenshot&&!(s.maps||[]).some(m=>m.image)){
      entries.push({scrim:s,mapData:s.maps?s.maps[0]:null,mapIdx:0,legacyImg:s.screenshot});
    }
  });
  const totalImages=entries.length;

  // Group entries by team
  const activeTeamFilter=state.libraryTeamFilter||'all';
  let displayEntries=entries;
  if(activeTeamFilter!=='all'){
    displayEntries=entries.filter(e=>e.scrim.team===activeTeamFilter);
  }
  const grouped={};
  displayEntries.forEach(e=>{
    const tk=e.scrim.team||'unknown';
    if(!grouped[tk])grouped[tk]=[];
    grouped[tk].push(e);
  });

  // Filter chips
  const teamKeys=['all',...Object.keys(TEAMS)];
  let teamChips=teamKeys.map(k=>{
    const active=activeTeamFilter===k?'active':'';
    const label=k==='all'?'All Teams':TEAMS[k]?.name||k;
    return `<button class="pb-chip ${active}" data-lib-team="${k}">${label}</button>`;
  }).join('');

  let html=`
    <div class="page-header">
      <div>
        <h1 class="page-title">Library</h1>
        <p class="page-subtitle">Past scrim screenshots &mdash; ${totalImages} image${totalImages!==1?'s':''} collected</p>
      </div>
    </div>
    <div class="library-filters">
      <div class="playbook-filter-group">
        <label>Filter by Team</label>
        <div class="playbook-filter-chips">${teamChips}</div>
      </div>
    </div>
  `;

  if(displayEntries.length===0){
    html+=`<div class="empty-state"><div class="empty-icon">🖼️</div><div class="empty-title">No screenshots yet</div><div class="empty-text">Screenshots from your scrims will appear here. Upload an image on each map step when adding scrims.</div></div>`;
    return html;
  }

  // Render grouped by team
  Object.keys(grouped).sort().forEach(teamKey=>{
    const team=TEAMS[teamKey]||{name:teamKey,color:'#fff'};
    const items=grouped[teamKey];
    html+=`
      <div class="library-team-section">
        <div class="library-team-header">
          <span class="library-team-indicator" style="background:${team.color};box-shadow:0 0 10px ${team.color}40"></span>
          <h2 class="library-team-name" style="color:${team.color}">${team.name}</h2>
          <span class="library-team-count">${items.length} image${items.length!==1?'s':''}</span>
        </div>
        <div class="library-grid">
    `;
    items.forEach(e=>{
      const s=e.scrim;
      const m=e.mapData;
      const imgSrc=e.legacyImg||m.image;
      const team=TEAMS[s.team]||{name:s.team,color:'#fff'};
      const fmt=FORMATS[s.format]||FORMATS.bo1;
      // per-map result
      let mapRes='draw',mapScore='0-0',mapName='TBD';
      if(m){
        const rph=roundsPerHalf(s.gameMode||'mobile');
        const v=validateRounds(m.rounds||[],rph);
        mapScore=`${v.teamScore}-${v.opponentScore}`;
        mapName=m.map||'Map '+(e.mapIdx+1);
        if(v.teamScore>v.opponentScore)mapRes='win';else if(v.opponentScore>v.teamScore)mapRes='loss';
      }
      const totalMaps=(s.maps||[]).length;
      const mapLabel=totalMaps>1?`Map ${e.mapIdx+1} — ${mapName}`:mapName;

      html+=`
        <div class="library-card" data-lib-scrim="${s.id}" data-lib-map="${e.mapIdx}">
          <div class="library-card-img">
            <img src="${imgSrc}" alt="${team.name} vs ${s.opponent} — ${mapName}" loading="lazy"/>
            <div class="library-card-overlay">
              <span class="library-overlay-btn">View Details</span>
            </div>
            <span class="library-result-badge ${mapRes}">${mapRes.toUpperCase()}</span>
            ${totalMaps>1?`<span class="library-map-badge">MAP ${e.mapIdx+1}</span>`:''}
          </div>
          <div class="library-card-info">
            <div class="library-card-matchup">
              <span class="library-card-team" style="color:${team.color}">${team.name}</span>
              <span class="library-card-vs">vs</span>
              <span class="library-card-opponent">${s.opponent||'Unknown'}</span>
            </div>
            <div class="library-card-meta">
              <span class="library-card-map">${mapLabel}</span>
              <span class="library-card-score">${mapScore}</span>
              <span class="library-card-date">${formatDate(s.date)}</span>
            </div>
          </div>
        </div>
      `;
    });
    html+=`</div></div>`;
  });

  return html;
}

function openStratViewer(id){
  const s=state.playbook.find(x=>x.id===id);
  if(!s)return;
  const sideClass=s.side==='attack'?'side-atk':s.side==='defense'?'side-def':'side-both';
  const sideText=s.side==='attack'?'ATTACK':s.side==='defense'?'DEFENSE':'BOTH SIDES';
  const teamBadge=s.team&&TEAMS[s.team]?`<span class="sv-team" style="color:${TEAMS[s.team].color}">${TEAMS[s.team].name}</span>`:'';
  const prioBadge=s.priority?`<span class="pb-badge pb-prio-${s.priority}">${s.priority.toUpperCase()}</span>`:'';
  const bodyContent=s.content?(s.content.trim().startsWith('<')?s.content:`<p>${s.content.replace(/\n/g,'<br>')}</p>`):'<p class="pb-empty">No description.</p>';
  const refImgs=(s.images||[]).map((img,i)=>`<div class="sv-img-wrap" data-sv-img="${i}"><img src="${img}"/></div>`).join('');
  const refLnks=(s.references||[]).map(r=>`<a href="${r.url||'#'}" target="_blank" class="sv-link"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>${r.title||r.url||'Link'}</a>`).join('');
  const notes=s.notes?`<div class="sv-notes"><div class="sv-notes-label">NOTES</div><p>${s.notes}</p></div>`:'';
  const dateStr=s.updatedAt?new Date(s.updatedAt).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}):'';

  const overlay=document.createElement('div');
  overlay.className='confirm-overlay sv-overlay';
  overlay.innerHTML=`
    <div class="sv-modal">
      <div class="sv-header">
        <div class="sv-header-top">
          <div class="sv-map-badge">${s.map||'No Map'}</div>
          <div class="sv-header-actions">
            <button class="sv-action-btn" data-sv-edit="${s.id}" title="Edit"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></button>
            <button class="sv-action-btn sv-close-btn" id="svClose" title="Close"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
          </div>
        </div>
        <h1 class="sv-title">${s.title||'Untitled'}</h1>
        <div class="sv-meta">
          <span class="pb-badge ${sideClass}">${sideText}</span>
          <span class="pb-badge pb-cat-badge">${s.category||'Default'}</span>
          ${prioBadge}${teamBadge}
          ${dateStr?`<span class="sv-date">${dateStr}</span>`:''}
        </div>
      </div>
      <div class="sv-body">
        <div class="sv-content">${bodyContent}</div>
        ${notes}
        ${refImgs?`<div class="sv-section"><div class="sv-section-label">REFERENCE IMAGES</div><div class="sv-images">${refImgs}</div></div>`:''}
        ${refLnks?`<div class="sv-section"><div class="sv-section-label">LINKS</div><div class="sv-links">${refLnks}</div></div>`:''}
      </div>
    </div>
  `;
  document.body.appendChild(overlay);
  requestAnimationFrame(()=>overlay.classList.add('sv-active'));

  overlay.querySelector('#svClose').onclick=()=>{overlay.classList.remove('sv-active');setTimeout(()=>overlay.remove(),250)};
  overlay.onclick=(e)=>{if(e.target===overlay){overlay.classList.remove('sv-active');setTimeout(()=>overlay.remove(),250)}};
  const editBtn=overlay.querySelector('[data-sv-edit]');
  if(editBtn)editBtn.onclick=()=>{overlay.remove();openStratEditor(s.id)};
  overlay.querySelectorAll('[data-sv-img]').forEach(w=>{
    w.onclick=()=>openImageLightbox(s.images,+w.dataset.svImg);
  });
}

function openImageLightbox(images,startIdx){
  let idx=startIdx||0;
  const overlay=document.createElement('div');
  overlay.className='confirm-overlay lb-overlay';

  function renderLB(){
    overlay.innerHTML=`
      <div class="lb-container">
        <button class="lb-close" id="lbClose"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
        ${images.length>1?`<button class="lb-nav lb-prev" id="lbPrev"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"/></svg></button>`:''}
        <div class="lb-img-wrap"><img src="${images[idx]}" class="lb-img"/></div>
        ${images.length>1?`<button class="lb-nav lb-next" id="lbNext"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg></button>`:''}
        ${images.length>1?`<div class="lb-counter">${idx+1} / ${images.length}</div>`:''}
      </div>
    `;
    overlay.querySelector('#lbClose').onclick=()=>overlay.remove();
    overlay.onclick=(e)=>{if(e.target===overlay)overlay.remove()};
    const prev=overlay.querySelector('#lbPrev');
    const next=overlay.querySelector('#lbNext');
    if(prev)prev.onclick=(e)=>{e.stopPropagation();idx=(idx-1+images.length)%images.length;renderLB()};
    if(next)next.onclick=(e)=>{e.stopPropagation();idx=(idx+1)%images.length;renderLB()};
  }

  document.body.appendChild(overlay);
  renderLB();
  document.addEventListener('keydown',function handler(e){
    if(!document.body.contains(overlay)){document.removeEventListener('keydown',handler);return}
    if(e.key==='Escape'){overlay.remove();document.removeEventListener('keydown',handler)}
    if(e.key==='ArrowLeft'&&images.length>1){idx=(idx-1+images.length)%images.length;renderLB()}
    if(e.key==='ArrowRight'&&images.length>1){idx=(idx+1)%images.length;renderLB()}
  });
}

function openTeamColorPicker(teamKey){
  const team=TEAMS[teamKey];
  if(!team)return;
  const overlay=document.createElement('div');
  overlay.className='confirm-overlay';
  overlay.innerHTML=`
    <div class="confirm-box" style="max-width:340px">
      <h3>Edit ${team.name} Color</h3>
      <div style="display:flex;flex-direction:column;gap:14px;align-items:center;margin:16px 0">
        <div class="tc-preview" id="tcPreview" style="width:64px;height:64px;border-radius:50%;background:${team.color};border:3px solid var(--border-light)"></div>
        <div style="display:flex;gap:8px;align-items:center;width:100%">
          <input type="color" id="tcPicker" value="${team.color}" style="width:44px;height:36px;border:none;cursor:pointer;background:transparent;padding:0"/>
          <input class="form-input" id="tcHex" value="${team.color}" placeholder="#FFD700" maxlength="7" style="flex:1;text-align:center;font-family:monospace;font-weight:700;letter-spacing:1px"/>
        </div>
      </div>
      <div class="confirm-actions">
        <button class="btn btn-secondary" id="tcCancel">Cancel</button>
        <button class="btn btn-primary" id="tcSave">Save</button>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);
  const picker=overlay.querySelector('#tcPicker');
  const hex=overlay.querySelector('#tcHex');
  const preview=overlay.querySelector('#tcPreview');
  picker.oninput=()=>{hex.value=picker.value.toUpperCase();preview.style.background=picker.value};
  hex.oninput=()=>{let v=hex.value;if(!v.startsWith('#'))v='#'+v;if(/^#[0-9A-Fa-f]{6}$/.test(v)){picker.value=v;preview.style.background=v}};
  overlay.querySelector('#tcCancel').onclick=()=>overlay.remove();
  overlay.querySelector('#tcSave').onclick=()=>{
    let v=hex.value.trim();if(!v.startsWith('#'))v='#'+v;
    if(!/^#[0-9A-Fa-f]{6}$/.test(v)){toast('Invalid hex code','error');return}
    TEAMS[teamKey].color=v;
    const css=document.documentElement.style;
    css.setProperty('--'+teamKey,v);
    const sidebarBtn=document.querySelector(`.team-btn[data-team="${teamKey}"] .team-indicator`);
    if(sidebarBtn)sidebarBtn.style.setProperty('--team-color',v);
    saveData();overlay.remove();toast('Team color updated!','success');render();
  };
}

// ── Page Events ─────────────────────────────────────────
function attachPageEvents(){
  // match card clicks
  document.querySelectorAll('.match-card').forEach(c=>{
    c.onclick=()=>navigate('detail',{detailId:c.dataset.scrimId,mapIdx:0});
  });
  // view all
  document.querySelectorAll('.view-all').forEach(el=>{
    el.onclick=()=>navigate(el.dataset.goto||'matches');
  });
  // calendar nav
  const cp=document.getElementById('calPrev');
  const cn=document.getElementById('calNext');
  if(cp)cp.onclick=()=>{state.calendarDate=new Date(state.calendarDate.getFullYear(),state.calendarDate.getMonth()-1,1);render()};
  if(cn)cn.onclick=()=>{state.calendarDate=new Date(state.calendarDate.getFullYear(),state.calendarDate.getMonth()+1,1);render()};
  // calendar day click
  document.querySelectorAll('.calendar-day.has-scrim').forEach(d=>{
    d.onclick=()=>{
      const dt=d.dataset.calDate;
      const sc=filtered().filter(s=>s.date===dt);
      if(sc.length===1)navigate('detail',{detailId:sc[0].id,mapIdx:0});
      else if(sc.length>1)navigate('matches');
    };
  });
  // detail
  const vlrBack=document.getElementById('vlrBack');
  if(vlrBack)vlrBack.onclick=()=>navigate('matches');
  // detail map tabs
  document.querySelectorAll('.map-tab').forEach(t=>{
    t.onclick=()=>{state.detailMapIdx=+t.dataset.mapIdx;render()};
  });
  // detail actions
  document.querySelectorAll('.vlr-action-btn').forEach(b=>{
    if(b.dataset.action==='edit'){b.onclick=()=>{closeModal();openAddModal(state.detailId)}}
    if(b.dataset.action==='delete'){b.onclick=()=>{
      showConfirm('Delete Scrim','Are you sure you want to delete this scrim? This cannot be undone.',()=>{
        state.scrims=state.scrims.filter(s=>s.id!==state.detailId);saveData();toast('Scrim deleted','success');navigate('matches');
      });
    }}
  });
  // roster tabs
  document.querySelectorAll('.roster-tab').forEach(t=>{
    t.onclick=()=>navigate('roster',{rosterTeam:t.dataset.rosterTeam,rosterPlayerProfile:null});
  });
  // detail page screenshot lightbox
  document.querySelectorAll('.vlr-image-section img').forEach(img=>{
    img.style.cursor='pointer';
    img.onclick=()=>{
      // Collect all map images for the current scrim for lightbox
      const s=state.scrims.find(x=>x.id===state.detailId);
      if(!s)return;
      const imgs=[];
      (s.maps||[]).forEach(m=>{if(m.image)imgs.push(m.image)});
      if(s.screenshot&&!imgs.length)imgs.push(s.screenshot);
      const startIdx=imgs.indexOf(img.src);
      openImageLightbox(imgs,startIdx>=0?startIdx:0);
    };
  });
  // player cards
  document.querySelectorAll('.player-card').forEach(c=>{
    c.onclick=()=>navigate('playerProfile',{rosterPlayerProfile:c.dataset.playerId,profileTab:'overview'});
  });
  // add player
  const addPlayerBtn=document.getElementById('addPlayerBtn');
  if(addPlayerBtn)addPlayerBtn.onclick=()=>promptAddPlayer();
  // profile back
  const profBack=document.getElementById('profileBack');
  if(profBack)profBack.onclick=()=>navigate('roster',{rosterPlayerProfile:null});
  // profile tabs
  document.querySelectorAll('.profile-tab').forEach(t=>{
    t.onclick=()=>{state.profileTab=t.dataset.profileTab;render()};
  });
  // profile actions
  document.querySelectorAll('[data-action="editPlayer"]').forEach(b=>{
    b.onclick=(e)=>{e.stopPropagation();promptEditPlayer(b.dataset.pid)};
  });
  document.querySelectorAll('[data-action="removePlayer"]').forEach(b=>{
    b.onclick=(e)=>{e.stopPropagation();confirmRemovePlayer(b.dataset.pid)};
  });
  // profile pic upload
  const picUpload=document.getElementById('profilePicUpload');
  if(picUpload){
    picUpload.onchange=(e)=>{
      const f=e.target.files[0];if(!f)return;
      const reader=new FileReader();
      reader.onload=(ev)=>{
        const t=state.rosterTeam;
        const roster=state.rosters[t]||[];
        const p=roster.find(x=>x.id===picUpload.dataset.playerId);
        if(p){p.picture=ev.target.result;saveData();render()}
      };
      reader.readAsDataURL(f);
    };
  }
  const addStratBtn=document.getElementById('addStratBtn');
  if(addStratBtn)addStratBtn.onclick=()=>openStratEditor();
  document.querySelectorAll('[data-pb-map]').forEach(b=>{
    b.onclick=()=>{state.playbookMap=b.dataset.pbMap;render()};
  });
  document.querySelectorAll('[data-pb-side]').forEach(b=>{
    b.onclick=()=>{state.playbookSide=b.dataset.pbSide;render()};
  });
  const pbCat=document.getElementById('pbCatFilter');
  if(pbCat)pbCat.onchange=()=>{state.playbookCategory=pbCat.value;render()};
  document.querySelectorAll('[data-edit-strat]').forEach(b=>{
    b.onclick=(e)=>{e.stopPropagation();openStratEditor(b.dataset.editStrat)};
  });
  document.querySelectorAll('[data-del-strat]').forEach(b=>{
    b.onclick=(e)=>{e.stopPropagation();deleteStrat(b.dataset.delStrat)};
  });
  document.querySelectorAll('[data-dup-strat]').forEach(b=>{
    b.onclick=(e)=>{e.stopPropagation();duplicateStrat(b.dataset.dupStrat)};
  });
  const pbSearch=document.getElementById('pbSearch');
  if(pbSearch){
    pbSearch.oninput=()=>{state.playbookSearch=pbSearch.value;render();setTimeout(()=>{const el=document.getElementById('pbSearch');if(el){el.focus();el.selectionStart=el.selectionEnd=el.value.length}},0)};
  }
  document.querySelectorAll('.name-select').forEach(sel=>{
    sel.onchange=()=>{
      const idx=+sel.dataset.pidx;
      const mapIdx=state.newScrim.currentStep-2;
      if(state.newScrim.maps[mapIdx]&&state.newScrim.maps[mapIdx].players[idx]){
        state.newScrim.maps[mapIdx].players[idx].name=sel.value;
      }
    };
  });
  document.querySelectorAll('.pb-strat-card[data-strat-id]').forEach(c=>{
    c.onclick=(e)=>{
      if(e.target.closest('.pb-strat-actions'))return;
      openStratViewer(c.dataset.stratId);
    };
  });
  document.querySelectorAll('.pb-strat-thumb').forEach(img=>{
    img.onclick=(e)=>{
      e.stopPropagation();
      const card=img.closest('.pb-strat-card');
      if(!card)return;
      const s=state.playbook.find(x=>x.id===card.dataset.stratId);
      if(s&&s.images){const imgs=card.querySelectorAll('.pb-strat-thumb');const idx=Array.from(imgs).indexOf(img);openImageLightbox(s.images,idx>=0?idx:0)}
    };
  });
  // Library page events
  document.querySelectorAll('[data-lib-team]').forEach(b=>{
    b.onclick=()=>{state.libraryTeamFilter=b.dataset.libTeam;render()};
  });
  document.querySelectorAll('[data-lib-scrim]').forEach(c=>{
    c.onclick=()=>navigate('detail',{detailId:c.dataset.libScrim,mapIdx:+(c.dataset.libMap||0)});
  });
  document.querySelectorAll('.library-card-img img').forEach(img=>{
    img.onclick=(e)=>{
      e.stopPropagation();
      openImageLightbox([img.src],0);
    };
  });
  const teamColorBtn=document.getElementById('teamColorBtn');
  if(teamColorBtn)teamColorBtn.onclick=()=>openTeamColorPicker(state.rosterTeam);
}

// ── Player Management ───────────────────────────────────
function promptAddPlayer(){
  showPromptModal('Add Player','',name=>{
    if(!name.trim())return;
    const t=state.rosterTeam;
    if(!state.rosters[t])state.rosters[t]=[];
    state.rosters[t].push({id:pid(),name:name.trim(),picture:''});
    saveData();toast('Player added','success');render();
  });
}
function promptEditPlayer(playerId){
  const t=state.rosterTeam;const roster=state.rosters[t]||[];
  const p=roster.find(x=>x.id===playerId);if(!p)return;
  showPromptModal('Edit Player Name',p.name,name=>{
    if(!name.trim())return;
    p.name=name.trim();saveData();toast('Player updated','success');render();
  });
}
function confirmRemovePlayer(playerId){
  const t=state.rosterTeam;const roster=state.rosters[t]||[];
  const p=roster.find(x=>x.id===playerId);if(!p)return;
  showConfirm('Remove Player',`Remove ${p.name} from the roster?`,()=>{
    state.rosters[t]=roster.filter(x=>x.id!==playerId);
    saveData();toast('Player removed','success');
    navigate('roster',{rosterPlayerProfile:null});
  });
}

// ── Prompt & Confirm Modals ─────────────────────────────
function showPromptModal(title,defaultVal,callback){
  const overlay=document.createElement('div');
  overlay.className='confirm-overlay';
  overlay.innerHTML=`
    <div class="confirm-box">
      <h3>${title}</h3>
      <div style="margin-bottom:20px"><input class="form-input" id="promptInput" value="${defaultVal||''}" placeholder="Enter name..." style="text-align:center"/></div>
      <div class="confirm-actions">
        <button class="btn btn-secondary" id="promptCancel">Cancel</button>
        <button class="btn btn-primary" id="promptOk">OK</button>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);
  const inp=overlay.querySelector('#promptInput');
  inp.focus();inp.select();
  overlay.querySelector('#promptCancel').onclick=()=>overlay.remove();
  overlay.querySelector('#promptOk').onclick=()=>{callback(inp.value);overlay.remove()};
  inp.onkeydown=(e)=>{if(e.key==='Enter'){callback(inp.value);overlay.remove()}};
}
function showConfirm(title,msg,onYes){
  const overlay=document.createElement('div');
  overlay.className='confirm-overlay';
  overlay.innerHTML=`
    <div class="confirm-box">
      <h3>${title}</h3>
      <p>${msg}</p>
      <div class="confirm-actions">
        <button class="btn btn-secondary" id="confirmNo">Cancel</button>
        <button class="btn btn-danger" id="confirmYes">Confirm</button>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);
  overlay.querySelector('#confirmNo').onclick=()=>overlay.remove();
  overlay.querySelector('#confirmYes').onclick=()=>{onYes();overlay.remove()};
}

// ── Toast ───────────────────────────────────────────────
function toast(msg,type='success'){
  const t=document.createElement('div');
  t.className=`toast ${type}`;
  t.innerHTML=`<span>${type==='success'?'✓':'✕'}</span><span>${msg}</span>`;
  document.getElementById('toastContainer').appendChild(t);
  setTimeout(()=>{t.style.opacity='0';t.style.transform='translateX(50px)';t.style.transition='all .3s ease';setTimeout(()=>t.remove(),300)},3000);
}

// ── Team Counts ─────────────────────────────────────────
function updateTeamCounts(){
  document.getElementById('countAll').textContent=state.scrims.length;
  ['monarchs','sovereign','aurelia'].forEach(t=>{
    const el=document.getElementById('count'+t.charAt(0).toUpperCase()+t.slice(1));
    if(el)el.textContent=state.scrims.filter(s=>s.team===t).length;
  });
}

// ── Init ────────────────────────────────────────────────
function init(){
  loadData();

  // sidebar team buttons
  document.querySelectorAll('.team-btn').forEach(b=>{
    b.onclick=()=>navigate(state.currentPage,{team:b.dataset.team});
  });
  // nav links
  document.querySelectorAll('.nav-link').forEach(l=>{
    l.onclick=(e)=>{e.preventDefault();navigate(l.dataset.page,{rosterPlayerProfile:null})};
  });
  // add scrim buttons
  document.getElementById('btnAddScrim').onclick=()=>openAddModal();
  const mobileAdd=document.getElementById('mobileAddBtn');if(mobileAdd)mobileAdd.onclick=()=>openAddModal();
  // modal close
  document.getElementById('modalClose').onclick=closeModal;
  document.getElementById('modalOverlay').onclick=(e)=>{if(e.target===document.getElementById('modalOverlay'))closeModal()};
  // mobile menu
  const mobileMenuBtn=document.getElementById('mobileMenuBtn');
  const sidebar=document.getElementById('sidebar');
  const sidebarOverlay=document.getElementById('sidebarOverlay');
  if(mobileMenuBtn){
    mobileMenuBtn.onclick=()=>{sidebar.classList.toggle('open');sidebarOverlay.classList.toggle('show')};
    sidebarOverlay.onclick=()=>{sidebar.classList.remove('open');sidebarOverlay.classList.remove('show')};
  }
  render();
}

document.addEventListener('DOMContentLoaded',init);
