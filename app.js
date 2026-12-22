if(window.CDM_BLOQUE)throw new Error('Affichage dans un cadre refusé');
{
const PAL={1:'#9DC3E6',2:'#FF8B8B',3:'#FFC000',4:'#DDEBF7',5:'#A9D08E',6:'#F4B6E6',7:'#C9B8E8',8:'#C6EFCE',9:'#F8CBAD',10:'#FFFF66'};
const GRP={E:['#dccfee','Entretiens'],C:['#c3ebd9','Collectif'],P:['#fcd3d5','Accueil / permanences'],I:['#d9ecf8','Interne'],A:['#d0d0d0','Absences']};
const MOIS=['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'];
const MC=['janv','févr','mars','avr','mai','juin','juil','août','sept','oct','nov','déc'];
const JOURS=['dim.','lun.','mar.','mer.','jeu.','ven.','sam.'];
const ROUTES=[['majournee','Ma journée'],['aujourdhui',"Aujourd'hui"],['equipe',"Agenda de l'équipe"],['agenda','Agenda par agent'],['accueil','Accueil · dispatch'],['tableau','Tableau de bord'],['bilan','Bilan'],['demandes','Mes demandes'],['encoder','Encoder le planning'],['remplacements','Remplacements'],['historique','Historique'],['validation','Demandes à valider'],['atraiter','À traiter'],['planif','Planification assistée'],['parametres','Paramètres'],['aide','Aide']];
const narrow=()=>matchMedia('(max-width:820px)').matches;
const ICO={atraiter:'<path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9"/>',demandes:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4M12 13v5M9.5 15.5h5"/>',validation:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4M8.5 15l2.5 2.5 4.5-5"/>',remplacements:'<circle cx="9" cy="7" r="4"/><path d="M3 21v-1a6 6 0 0 1 9-5.2M16 11l5 5M21 11l-5 5"/>',planif:'<path d="M15 4V2M15 16v-2M8 9h2M20 9h2M17.8 11.8l1.4 1.4M17.8 6.2l1.4-1.4M12.2 6.2l-1.4-1.4M3 21l9-9"/>',historique:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/>',majournee:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>',accueil:'<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/><path d="M19 20a4 4 0 0 1-4 3h-2"/>',equipe:'<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c.6-3.3 3-5 6-5s5.4 1.7 6 5M14.5 14.5c.8-.4 1.6-.5 2.5-.5 2.3 0 4 1.4 4.5 4"/>',agenda:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4"/><circle cx="12" cy="14.5" r="2"/><path d="M8.5 19.5c.8-1.6 2-2.3 3.5-2.3s2.7.7 3.5 2.3"/>',aujourdhui:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',semaine:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4M7 14h10"/>',mois:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4M7 13h1M11 13h1M15 13h1M7 17h1M11 17h1M15 17h1"/>',encoder:'<path d="M4 20h4L19 9l-4-4L4 16v4z"/><path d="M13 7l4 4"/>',tableau:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',bilan:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/>',parametres:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',aide:'<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>'};
const DJP={M:'<path d="M17 18a5 5 0 0 0-10 0"/><path d="M12 9V2M4.2 10.2l1.4 1.4M1 18h2M21 18h2M18.4 11.6l1.4-1.4M23 22H1M8 5l4-3 4 3"/>',A:'<path d="M17 18a5 5 0 0 0-10 0"/><path d="M12 2v7M4.2 10.2l1.4 1.4M1 18h2M21 18h2M18.4 11.6l1.4-1.4M23 22H1M16 6l-4 3-4-3"/>'};
const dji=(dj,w=15)=>`<svg class="dji dji-${dj}" viewBox="0 0 24 24" width="${w}" height="${w}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${DJP[dj]}</svg>`;
const svg=(d,w=20)=>`<svg viewBox="0 0 24 24" width="${w}" height="${w}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
/* icône de lieu : maison pour le télétravail (TAD), bureau pour la Cité des Métiers (CDM) */
const LICO={tad:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/>',cdm:'<rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M8 7h2M14 7h2M8 11h2M14 11h2M8 15h2M14 15h2M10 21v-3h4v3"/>'};
const lieuIco=n=>{const k=String(n||'').trim().toLowerCase();const d=k==='tad'?LICO.tad:k==='cdm'?LICO.cdm:'';return d?`<svg class="lico" viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`:''};

const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const pd=s=>new Date(+s.slice(0,4),+s.slice(5,7)-1,+s.slice(8,10));
const addD=(s,n)=>{const d=pd(s);d.setDate(d.getDate()+n);return iso(d)};
const fmt=(s,o={weekday:'long',day:'numeric',month:'long'})=>pd(s).toLocaleDateString('fr-BE',o);
const nf=n=>(Math.round(n*10)/10).toLocaleString('fr-BE');
const TODAY=iso(new Date());

let db=null,user=null,canW=true,canA=false,ready=false,cfgLoaded=false;
let cfg=null,CODE={},ABS={},AG={},FER={},LIEU={},plan=new Map(),ENT=[],unsubPlan=null,planYear=null;
const ui={q:[]};

/* ---------- index ---------- */
function indexCfg(){
  CODE={};ABS={};AG={};FER={};LIEU={};
  const fg={};(cfg.familles||[]).forEach(f=>fg[f.nom]=f.grp);
  (cfg.codes||[]).forEach(c=>CODE[c.code]={...c,grp:fg[c.fam]||'I'});
  (cfg.absences||[]).forEach(a=>ABS[a.nom]=a);
  (cfg.agents||[]).forEach(a=>AG[a.id]=a);
  (cfg.feries||[]).forEach(f=>FER[f.date]=f.lib);
  (cfg.lieux||[]).forEach(l=>LIEU[l.nom]=l);
  CB=[...ACT().map(c=>({v:c.code,l:c.lib,f:c.fam||'Autres'})),...(cfg.absences||[]).map(a=>({v:a.nom,l:'Absence',f:'Absences'}))];
}
const info=c=>CODE[c]?{...CODE[c],abs:false}:ABS[c]?{code:c,lib:c,fam:'Absences',grp:'A',abs:true,coul:ABS[c].coul}:null;
const bg=c=>{const i=info(c);if(!i)return '#e5e5e5';return i.abs?(PAL[i.coul]||'#ccc'):GRP[i.grp]?.[0]||'#eee'};
const lieuBg=l=>PAL[LIEU[l]?.coul]||'#eee';
/* activités attribuées : agent.no = codes NON attribués (les absences restent toujours possibles) */
const isOff=c=>CODE[c]?.actif===false;
const ACT=()=>(cfg.codes||[]).filter(c=>c.actif!==false);
const canDo=(ag,c)=>{const i=info(c);if(!i||i.abs)return true;return !isOff(c)&&!(AG[ag]?.no||[]).includes(c)};
const isWork=s=>{const w=pd(s).getDay();return w>0&&w<6&&!FER[s]};
let YAG=null;/* année passée : agents ayant du planning cette année-là (actifs ou non) */
const agents=(all)=>(cfg?.agents||[]).filter(a=>all||(YAG&&cfg&&+cfg.annee!==+(cfg.anneeBase||cfg.annee)?YAG.has(a.id):a.actif!==false));
const shown=()=>agents().filter(a=>!ui.q.length||ui.q.includes(a.id));
const docId=(ag,ym)=>ym+'~'+ag;
let PUBH=null;/* lecteurs : planning visible jusqu'à cette date */
const getCell=(ag,s,dj)=>PUBH&&s>PUBH?null:plan.get(docId(ag,s.slice(0,7)))?.cells?.[s.slice(8)+dj]||null;
const acts=c=>(c?.a||[]).map((x,i)=>({code:x?.[0]||'',info:x?.[1]||'',r:i+1})).filter(x=>x.code);

/* horaire type : agent.hor = [{du:'AAAA-MM-JJ', h:{'1M':'TAD','3A':'I',…}}] (jour 1=lundi … 5=vendredi ; 'I' = inactivité) */
const INACT=()=>(cfg.absences||[]).find(x=>String(x.nom).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'')==='inactivite')?.nom||'Inactivité';
const isInact=c=>c===INACT();
const horWk=(p,s)=>Math.round((pd(monday(s))-pd(monday(p.du)))/6048e5);/* semaines depuis le début de la période */
const horB=(p,s)=>!!p?.alt&&Math.abs(horWk(p,s))%2===1;
function horOf(a,s){let r=null;for(const h of (a?.hor||[]))if(h.du&&h.du<=s&&(!r||h.du>=r.du))r=h;return r?(horB(r,s)?(r.h2||{}):r.h):null}
const pat=(a,s,dj)=>{const h=horOf(a,s);return h?h[pd(s).getDay()+dj]||'':''};
function eff(agId,s,dj){
  const a=AG[agId],c=getCell(agId,s,dj),x=acts(c),p=a&&isWork(s)?pat(a,s,dj):'',ign=!!c?.x;
  const pI=!ign&&p==='I'&&!x.length,pL=!ign&&p&&p!=='I'?p:'';
  const ab=x[0]?!!info(x[0].code)?.abs:pI;
  return {a,c,x,p,ign,pI,pL,lieu:ab?'':(c?.l||pL||a?.lieu||''),lieuV:!ab&&!c?.l&&!!pL,ab};
}
function build(){
  PUBH=!canW&&cfg.publie?cfg.publie:null;ENT=[];YAG=new Set();for(const doc of plan.values())if(String(doc.mois).startsWith(String(cfg.annee))&&doc.cells&&Object.keys(doc.cells).length)YAG.add(doc.agent);
  for(const doc of plan.values()){
    const ag=AG[doc.agent];if(!ag||!String(doc.mois).startsWith(String(cfg.annee)))continue;
    for(const k in doc.cells||{}){
      const c=doc.cells[k];if(!c)continue;
      const d=doc.mois+'-'+k.slice(0,2),dj=k[2];if(PUBH&&d>PUBH)continue;
      const p=isWork(d)&&!c.x?pat(ag,d,dj):'',pl=p&&p!=='I'?p:'';
      for(const x of acts(c)){
        const i=info(x.code);
        ENT.push({d,m:+doc.mois.slice(5),ag:doc.agent,dj,code:x.code,r:x.r,info:x.info,abs:!!i?.abs,fam:i?i.fam:'(code inconnu)',lieu:i?.abs?'':(c.l||pl||ag.lieu)});
      }
    }
  }
  // inactivités issues de l'horaire type, sur les demi-journées sans encodage
  const y=cfg.annee,IN=INACT();
  for(const ag of cfg.agents||[]){
    if(!(ag.hor||[]).length)continue;
    for(let s=y+'-01-01';s.startsWith(String(y));s=addD(s,1)){
      if(!isWork(s))continue;
      for(const dj of ['M','A']){
        if(pat(ag,s,dj)!=='I')continue;
        const c=getCell(ag.id,s,dj);if(c?.x||acts(c).length)continue;
        ENT.push({d:s,m:+s.slice(5,7),ag:ag.id,dj,code:IN,r:1,info:'',abs:true,fam:'Absences',lieu:'',virt:true});
      }
    }
  }
}
/* ---------- plusieurs années ---------- */
const YK='cdm-annee';
const yrBase=()=>cfg?.anneeBase||cfg?.annee;
const yrList=()=>{const b=+yrBase();const L=[b-1,b];if(cfg?.nextOpen)L.push(b+1);(cfg?.anneesData||[]).forEach(y=>{if(!L.includes(+y))L.push(+y)});return L.sort()};
const cfgW=o=>{const x={...(o||cfg)};x.annee=+(x.anneeBase||x.annee);delete x.anneeBase;return x};
const quotaOf=a=>{const q=a?.quotas?.[cfg.annee];return +(q??a?.quota)||0};
const objOf=f=>{const o=f?.objs?.[cfg.annee];return o??f?.obj};
function yrSet(y){try{if(+y===+yrBase())localStorage.removeItem(YK);else localStorage.setItem(YK,String(y))}catch{}location.reload()}
function defDay(){
  const y=cfg?.annee||new Date().getFullYear();let s=TODAY;
  if(+s.slice(0,4)<y)s=y+'-01-01';
  if(+s.slice(0,4)>y)s=y+'-12-31';
  let g=0;while(!isWork(s)&&g++<10){const n=addD(s,1);if(+n.slice(0,4)!==y)break;s=n}
  return s;
}
const monday=s=>{const w=pd(s).getDay()||7;return addD(s,1-w)};


/* ---------- anniversaires (jour et mois seulement, jamais l'année) ---------- */
function bdDay(a,y){const m=a?.annivOk!==false&&/^\d\d-\d\d$/.test(a?.anniv||'')?a.anniv:'';if(!m)return '';let d=y+'-'+m;if(m==='02-29'&&!(y%4===0&&(y%100||y%400===0)))d=y+'-02-28';
  let g=0;while(!isWork(d)&&g++<6)d=addD(d,-1);return d}   /* fêté le jour ouvré précédent si week-end ou férié */
const bdOn=(a,s)=>!!a&&bdDay(a,+s.slice(0,4))===s;
function cake(a,days){const L=[].concat(days);const s=L.find(x=>bdOn(a,x));if(!s)return '';const real=(s.slice(0,4))+'-'+a.anniv;
  return ` <span class="bday" title="${esc(`Anniversaire de ${a.nom} : ${fmt(real,{weekday:'long',day:'numeric',month:'long'})}${real!==s?` (fêté le ${fmt(s,{weekday:'long',day:'numeric'})})`:''}`)}" aria-label="Anniversaire">🎂</span>`}
/* ---------- rendering helpers ---------- */
function grpX(x){const m=[];for(const a of x){const g=m.find(z=>z.code===a.code);if(g){g.n++;if(a.info)g.infos.push(a.info)}else m.push({code:a.code,n:1,infos:a.info?[a.info]:[]})}return m}
const chipG=(g,cls='chip',extra='')=>`<span class="${cls}" data-code="${esc(g.code)}" style="background:${bg(g.code)}" title="${esc(g.code+' — '+(info(g.code)?.lib||'Code inconnu')+(g.n>1?' ×'+g.n:'')+(g.infos.length?' — '+g.infos.join(' · '):''))}"${extra}>${cls==='c1'&&g.n>1?`<b class="xn">${g.n}×</b>`:''}${esc(g.code)}${cls!=='c1'&&g.n>1?`<b class="xn">×${g.n}</b>`:''}</span>`;
function chips(e,noL){
  let h=grpX(e.x).map(g=>chipG(g)).join('');
  if(e.pI)h+=`<span class="chip virt" style="background:${bg(INACT())}" title="Horaire type : temps partiel">${esc(INACT())}</span>`;
  if(!noL&&e.lieu&&e.lieu!==e.a.lieu)h+=` <span class="lieu${e.lieuV?' virt':''}" style="background:${lieuBg(e.lieu)}" title="${e.lieuV?'Horaire type':'Lieu encodé'}">${lieuIco(e.lieu)}${esc(e.lieu)}</span>`;
  const inf=e.x.filter(x=>x.info).map(x=>x.info).join(' · ');
  if(inf)h+=`<span class="inf">${esc(inf)}</span>`;
  return h;
}
function legend(){
  const B=(k,v,sw,t,ic='')=>`<button type="button" class="lg${ui.it&&ui.it.k===k&&ui.it.v===v?' on':''}" data-it="${k}|${esc(v)}" title="Filtrer sur « ${esc(t)} »"><span class="sw" style="background:${sw}"></span> ${ic}${esc(t)}</button>`;
  return `<div class="legend">${Object.entries(GRP).filter(([k])=>k!=='A').map(([g,v])=>B('grp',g,v[0],v[1])).join('')}
  <span>· Absences :</span>${(cfg.absences||[]).map(a=>B('code',a.nom,PAL[a.coul],a.nom)).join('')}
  <span>· Lieux :</span>${(cfg.lieux||[]).map(l=>B('lieu',l.nom,PAL[l.coul],l.nom,lieuIco(l.nom))).join('')}</div>`;
}
/* ---------- filtre par élément (code, famille, lieu…) ---------- */
ui.it=null;
function itMatch(e){const it=ui.it;if(!it)return true;const v=it.v;
  if(it.k==='lieu')return !e.ab&&e.lieu===v;
  if(it.k==='code')return e.x.some(x=>x.code===v)||(e.pI&&v===INACT());
  if(it.k==='absany')return e.ab&&!e.pI&&!(e.x[0]&&isInact(e.x[0].code));
  if(it.k==='fam')return e.x.some(x=>info(x.code)?.fam===v)||(v==='Absences'&&e.ab);
  if(it.k==='grp')return e.x.some(x=>info(x.code)?.grp===v)||(v==='A'&&e.ab);
  return true}
function itChip(){const it=ui.it,v=it.v;
  if(it.k==='lieu')return `<span class="lieu" style="background:${lieuBg(v)}">${lieuIco(v)}${esc(v)}</span>`;
  if(it.k==='code')return `<span class="chip" style="background:${bg(v)}">${esc(v)}</span> <span class="muted">${esc(info(v)?.lib&&info(v).lib!==v?info(v).lib:'')}</span>`;
  if(it.k==='absany')return '<b>Toutes les absences</b>';
  if(it.k==='grp')return `<span class="sw" style="background:${GRP[v]?.[0]}"></span> <b>${esc(GRP[v]?.[1]||v)}</b>`;
  return `<span class="sw" style="background:${GRP[(cfg.familles||[]).find(f=>f.nom===v)?.grp]?.[0]||'#ddd'}"></span> <b>${esc(v)}</b>`}
function setIt(it){ui.it=ui.it&&it&&ui.it.k===it.k&&ui.it.v===it.v?null:it;$('#chipPop')?.remove();body()}
function itApply(){
  const b=$('#body');if(!b||!['aujourdhui','equipe','agenda','bilan'].includes(route))return;
  b.querySelectorAll('.chip:not([data-it]),.c1,.lieu').forEach(c=>c.classList.add('clk'));
  if(!ui.it)return;
  let n=0,unit='agent(s)';
  if(route==='bilan'){
    const it=ui.it;b.querySelectorAll('#tBi tbody tr:not(.tot)').forEach(tr=>{const code=tr.cells[0].textContent.trim(),i=info(code);
      const ok=it.k==='code'?code===it.v:it.k==='fam'?i?.fam===it.v:it.k==='grp'?i?.grp===it.v:it.k==='absany'?(i?.abs&&!isInact(code)):true;tr.hidden=!ok;if(ok)n++});unit='code(s)';
  }else{
    b.querySelectorAll('[data-ag][data-d][data-dj]').forEach(td=>{const ok=itMatch(eff(td.dataset.ag,td.dataset.d,td.dataset.dj));td.classList.toggle('hit',ok);td.classList.toggle('dim',!ok)});
    b.querySelectorAll('[data-agc]').forEach(h=>{const [a,s2,dj]=h.dataset.agc.split('|');const ok=itMatch(eff(a,s2,dj));h.classList.toggle('hit',ok);h.classList.toggle('dim',!ok);if(ok)n++});
    b.querySelectorAll('[data-agd]').forEach(td=>{const ok=['M','A'].some(dj=>itMatch(eff(ui.ag.id,td.dataset.agd,dj)));td.classList.toggle('hit',ok);td.classList.toggle('dim',!ok);if(ok)n++});
    if(route==='agenda')unit=ui.ag.mode==='w'?'demi-journée(s)':'jour(s)';
    else b.querySelectorAll('tbody tr').forEach(tr=>{if(!tr.querySelector('[data-ag][data-d]'))return;const ok=!!tr.querySelector('.hit');tr.hidden=!ok;if(ok)n++});
  }
  const bar=document.createElement('div');bar.className='itbar';
  bar.innerHTML=`<span>Filtre :</span> ${itChip()} <span class="muted">· ${n} ${unit}</span><button type="button" class="btn" data-itclr>Effacer le filtre</button>`;
  b.prepend(bar);
}
/* sélection de plusieurs agents */
const MP={q:{get:()=>ui.q,set:v=>{ui.q=v;body()},all:'Tous les agents'},fa:{get:()=>F.ags,set:v=>{F.ags=v;fDone=false;fPreview()},all:"Toute l'équipe (agents actifs)"},tb:{get:()=>ui.tb.ags,set:v=>{ui.tb.ags=v;body()},all:'Tous'}};
const mpLabel=k=>{const v=MP[k].get();return !v.length?MP[k].all:v.length<=2?v.map(id=>AG[id]?.nom||'?').join(', '):`${v.length} agents`};
const agPick=(k,cap='Agents',w=200)=>`<div class="mp" data-mp="${k}"><span class="mpc">${cap}</span><button type="button" class="mpb" aria-haspopup="true" aria-expanded="false" style="min-width:${w}px"><span class="mpl">${esc(mpLabel(k))}</span>${svg('<path d="M6 9l6 6 6-6"/>',16)}</button>
 <div class="mpp" hidden role="group" aria-label="${cap}"><label class="mpall"><input type="checkbox" data-mpall ${(()=>{const v=MP[k].get();return !v.length||v.length===agents().length?'checked':''})()}> Tous</label>
 <div class="mpl2">${agents().map(a=>`<label><input type="checkbox" value="${esc(a.id)}" ${!MP[k].get().length||MP[k].get().includes(a.id)?'checked':''}> ${esc(a.nom)}</label>`).join('')}</div><button type="button" class="btn pri mpok" data-mpok>Valider</button></div></div>`;
const search=()=>agPick('q','Agents');
function mpAll(box){const n=box.querySelectorAll('.mpl2 input').length,c=box.querySelectorAll('.mpl2 input:checked').length,t=box.querySelector('[data-mpall]');if(t){t.checked=c===n&&n>0;t.indeterminate=c>0&&c<n}}
function mpSync(box){mpAll(box);const k=box.dataset.mp,v=[...box.querySelectorAll('.mpl2 input:checked')].map(i=>i.value);MP[k].set(v.length===box.querySelectorAll('.mpl2 input').length&&k!=='fa'?[]:v);box.querySelector('.mpl').textContent=mpLabel(k)}
document.addEventListener('click',e=>{
  const b=e.target.closest('.mpb');
  if(b){const box=b.closest('.mp'),p=box.querySelector('.mpp'),open=p.hidden;document.querySelectorAll('.mpp').forEach(x=>{x.hidden=true;x.previousElementSibling?.setAttribute('aria-expanded','false')});p.hidden=!open;if(open)mpAll(box);b.setAttribute('aria-expanded',String(open));return}
  const ok=e.target.closest('[data-mpok]');
  if(ok){const p=ok.closest('.mpp');p.hidden=true;p.previousElementSibling?.setAttribute('aria-expanded','false');p.previousElementSibling?.focus();return}
  if(!e.target.closest('.mpp'))document.querySelectorAll('.mpp').forEach(x=>{if(!x.hidden){x.hidden=true;x.previousElementSibling?.setAttribute('aria-expanded','false')}});
});
document.addEventListener('change',e=>{const i=e.target;if(i.matches?.('[data-mpall]')){const box=i.closest('.mp');box.querySelectorAll('.mpl2 input').forEach(x=>x.checked=i.checked);mpSync(box);return}if(i.matches?.('.mpl2 input'))mpSync(i.closest('.mp'))});
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('.mpp').forEach(x=>x.hidden=true)});
const emptyNote=()=>ready&&!plan.size?`<div class="note">Aucun planning encodé pour ${cfg.annee}. Pour reprendre ton fichier Excel, va dans <a href="#parametres">Paramètres</a> → « Importer depuis Excel ». Sinon, clique sur une case pour encoder.</div>`:'';
const roNote=()=>canW?'':`<div class="note">Tu consultes le planning (consultation seule). L'encodage est réservé aux personnes désignées.</div>`;

document.addEventListener('mouseover',e=>{const c=e.target.closest?.('#tBi td,#tBi th');const t=$('#tBi');if(!t)return;t.querySelectorAll('.hc').forEach(x=>x.classList.remove('hc'));if(!c||c.cellIndex<2)return;const i=c.cellIndex;t.querySelectorAll('tr').forEach(r=>r.cells[i]?.classList.add('hc'))});

/* Ma journée : avec qui je travaille, et ce qui arrive */
function mjBd(a,s){const L=agents().filter(o=>o.id!==a.id&&bdOn(o,s)).map(o=>esc(o.nom));const me=bdOn(a,s);const RP=rpDue(s);
  const nx=[];for(let i=1;i<=7;i++){const d=addD(s,i);agents().forEach(o=>{if(o.id!==a.id&&bdOn(o,d))nx.push(`${esc(o.nom)} <span class="muted">(${esc(fmt(d,{weekday:'short',day:'numeric'}))})</span>`)})}
  if(!L.length&&!me&&!nx.length&&!RP.length)return '';
  return `<div class="mjbd">${me?`<p><b>🎉 Joyeux anniversaire, ${esc(String(a.nom).split(/\s+/)[0])} !</b></p>`:''}${L.length?`<p>🎂 Anniversaire ${s===TODAY?'aujourd\'hui':'ce jour-là'} : <b>${L.join(', ')}</b></p>`:''}${RP.map(x=>`<p>${esc(rpTxt(x))}</p>`).join('')}${nx.length?`<p class="muted">Bientôt : ${nx.join(', ')}</p>`:''}</div>`}

/* rappels hors planning (responsable, partenaires, événements) */
function rpDay(r,y){if(r.type==='event')return r.date&&r.date.startsWith(String(y))?r.date:'';if(!/^\d\d-\d\d$/.test(r.md||''))return '';let d=y+'-'+r.md;if(r.md==='02-29'&&!(y%4===0&&(y%100||y%400===0)))d=y+'-02-28';return d}
function rpEff(r,d){const we=r.we||'avant';if(we==='jour'||isWork(d))return d;let x=d,g=0;const k=we==='apres'?1:-1;while(!isWork(x)&&g++<10)x=addD(x,k);return x}
function rpFrom(e,n){let x=e,k=0,g=0;while(k<n&&g++<30){x=addD(x,-1);if(isWork(x))k++}return x}
function rpDue(s){const y=+s.slice(0,4),out=[];for(const r of (cfg?.rappels||[])){for(const yy of [y,y+1]){const d=rpDay(r,yy);if(!d)continue;const e=rpEff(r,d),from=rpFrom(e,+r.avant||0);if(s>=from&&s<=e)out.push({r,d,e,days:Math.round((pd(d)-pd(s))/864e5)})}}return out.sort((a,b)=>a.d<b.d?-1:1)}
function rpTxt(x){const r=x.r,ic=r.type==='event'?'📌':'🎂',when=x.days===0?'aujourd\'hui':x.days===1?'demain':x.days===-1?'hier':x.days<0?`${fmt(x.d,{weekday:'long',day:'numeric',month:'long'})} (il y a ${-x.days} jours)`:`${fmt(x.d,{weekday:'long',day:'numeric',month:'long'})} (dans ${x.days} jours)`;
  return r.type==='event'?`${ic} ${r.qui} : ${when}${r.note?' — '+r.note:''}`:`${ic} Anniversaire de ${r.qui} ${when}${r.note?' — '+r.note:''}`}

function rpIco(s){const L=(cfg?.rappels||[]).filter(r=>{const d=rpDay(r,+s.slice(0,4));return d&&(d===s||rpEff(r,d)===s)});return L.length?` <span class="bday" title="${esc(L.map(r=>(r.type==='event'?'📌 ':'🎂 Anniversaire de ')+r.qui+(rpEff(r,rpDay(r,+s.slice(0,4)))!==rpDay(r,+s.slice(0,4))?` (le ${fmt(rpDay(r,+s.slice(0,4)),{weekday:'long',day:'numeric'})})`:'')+(r.note?' — '+r.note:'')).join(' · '))}">${L.some(r=>r.type!=='event')?'🎂':'📌'}</span>`:''}
/* message d'anniversaire à la connexion (une fois par jour) */
function helloGreet(){try{if(sessionStorage.getItem('cdm-hello'))return;sessionStorage.setItem('cdm-hello','1')}catch{}
  acct.wave=true;acct()}
function bdGreet(){if(!cfg||!ready)return;const k='cdm-bd-'+TODAY;let seen={};try{seen=JSON.parse(localStorage.getItem(k)||'{}')}catch{}
  const me=myAgent();
  if(me&&bdOn(me,TODAY)&&!seen.me){seen.me=1;bdParty(me)}
  const L=agents().filter(o=>o.id!==me?.id&&bdOn(o,TODAY));
  if(L.length&&!seen.team){seen.team=1;alertShow('bd',`🎂 Aujourd'hui, c'est l'anniversaire de ${L.map(o=>o.nom).join(', ').replace(/, ([^,]*)$/,' et $1')} : pense à le lui souhaiter !`,{kind:'ok',auto:15000})}
  const RP=rpDue(TODAY);if(RP.length&&!seen.rp){seen.rp=1;alertShow('rp',RP.map(rpTxt).join('  ·  ')+(RP.some(x=>x.e===TODAY&&x.r.type!=='event')?(RP.some(x=>x.e===TODAY&&x.days!==0&&x.r.type!=='event')?' : c\'est aujourd\'hui qu\'on le lui souhaite !':' : pense à le lui souhaiter !'):''),{kind:'ok',auto:20000})}
  try{localStorage.setItem(k,JSON.stringify(seen))}catch{}}
function bdParty(a){let d=$('#bdDlg');if(!d){d=document.createElement('dialog');d.id='bdDlg';d.className='bddlg';document.body.append(d)}
  const real=TODAY.slice(0,4)+'-'+a.anniv,pren=String(a.nom).split(/\s+/)[0];
  d.innerHTML=`<div class="bdconf" aria-hidden="true">${Array.from({length:36},(_,i)=>`<i style="--x:${(i*37)%100}%;--d:${(i%7)*0.25}s;--c:${['#e30613','#f39200','#68c8f1','#5fb883','#c9b8e8','#ffd23f'][i%6]};--r:${(i*53)%360}deg"></i>`).join('')}</div>
   <div class="bdin"><div class="bdcake" aria-hidden="true">🎂</div><h2>Joyeux anniversaire, ${esc(pren)} !</h2>
   <p>Toute l'équipe de la Cité des Métiers te souhaite une très belle journée${real!==TODAY?` (et un joyeux anniversaire pour ${esc(fmt(real,{weekday:'long'}))})`:''}.</p>
   <button type="button" class="btn pri" data-bdok>Merci ! 🎉</button></div>`;
  d.querySelector('[data-bdok]').onclick=()=>d.close();d.onclick=e=>{if(e.target===d)d.close()};d.showModal()}

function mjWith(a,s){
  if(!isWork(s))return `<section class="mjc"><h4>Avec moi</h4><p class="muted" style="margin:0">${esc(FER[s]||'Jour non ouvré')}.</p></section>`;
  const O=agents().filter(o=>o.id!==a.id);
  const part=dj=>{const e=eff(a.id,s,dj),lbl=dj==='M'?'Matin':'Après-midi';
    if(e.ab||e.pI||!e.x.length)return `<div class="mjw"><p class="mjwh">${dji(dj,14)} ${lbl}</p><p class="muted mjwl">${e.ab||e.pI?'Tu n\'es pas en activité.':'Rien d\'encodé pour toi.'}</p></div>`;
    const mine=new Set(e.x.map(x=>x.code)),same=[],here=[];
    O.forEach(o=>{const f=eff(o.id,s,dj);if(f.ab||f.pI||!f.x.length)return;const c=f.x.map(x=>x.code).filter(c=>mine.has(c));if(c.length)same.push(`<b>${esc(o.nom)}</b> <span class="muted">(${esc(c.join(', '))})</span>`);else if(f.lieu===e.lieu)here.push(esc(o.nom))});
    return `<div class="mjw"><p class="mjwh">${dji(dj,14)} ${lbl} · <span class="lieu" style="background:${lieuBg(e.lieu)}">${lieuIco(e.lieu)}${esc(e.lieu)}</span></p>
      ${same.length?`<p class="mjwl">Même activité : ${same.join(', ')}</p>`:'<p class="mjwl muted">Personne d\'autre sur ton activité.</p>'}
      ${here.length?`<details class="mjwd"><summary>Aussi ${e.lieu==='TAD'?'en TAD':'sur place ('+esc(e.lieu)+')'} : ${here.length} collègue${here.length>1?'s':''}</summary><p class="mjwl">${here.join(', ')}</p></details>`:''}</div>`};
  const abs=O.filter(o=>['M','A'].some(dj=>{const f=eff(o.id,s,dj);return f.ab&&!f.pI&&!isInact(f.x[0]?.code||'')})).map(o=>esc(o.nom));
  return `<section class="mjc"><h4>Avec moi <span class="muted">${s===TODAY?'aujourd\'hui':esc(fmt(s,{weekday:'long',day:'numeric'}))}</span></h4>${part('M')}${part('A')}
    ${mjBd(a,s)}<p class="mjwl mjab">${abs.length?`Absent${abs.length>1?'s':''} (au moins une demi-journée) : ${abs.join(', ')}`:'Aucun collègue absent.'}</p></section>`;
}
function mjNext(a,s){
  const end=addD(s,42),FG={};(cfg.familles||[]).forEach(f=>FG[f.nom]=f.grp);
  const L=ENT.filter(e=>e.ag===a.id&&e.d>s&&e.d<=end&&!e.virt&&(e.abs&&!isInact(e.code)||FG[e.fam]==='C')).sort((x,y)=>x.d<y.d?-1:x.d>y.d?1:x.dj<y.dj?1:-1);
  const g=[];L.forEach(e=>{const last=g[g.length-1];if(last&&last.code===e.code&&last.d===e.d){last.dj='J';return}g.push({...e})});
  // regrouper les absences sur des jours consécutifs
  const G=[];g.forEach(e=>{const p=G[G.length-1];if(p&&e.abs&&p.abs&&p.code===e.code&&p.dj==='J'&&e.dj==='J'&&nextWork(p.to||p.d,1)===e.d){p.to=e.d;return}G.push(e)});
  const items=G.slice(0,7).map(e=>{const when=e.to?`du ${esc(fmt(e.d,{day:'numeric',month:'short'}))} au ${esc(fmt(e.to,{day:'numeric',month:'short'}))}`:`${esc(fmt(e.d,{weekday:'short',day:'numeric',month:'short'}))} · ${e.dj==='J'?'journée':e.dj==='M'?'matin':'après-midi'}`;
    return `<li><button type="button" class="mjn" data-mjd="${e.d}"><span class="chip" style="background:${bg(e.code)}">${esc(e.code)}</span><span><b>${when}</b><small>${esc(e.abs?'Absence':(info(e.code)?.lib||''))}</small></span></button></li>`}).join('');
  return `<section class="mjc"><h4>À venir <span class="muted">· 6 prochaines semaines</span></h4>${items?`<ul class="mjnl">${items}</ul>${G.length>7?`<p class="muted" style="font-size:12px;margin:6px 0 0">… et ${G.length-7} autre(s). <a href="#agenda" data-mjag="${esc(a.id)}">Voir mon agenda</a></p>`:''}`:'<p class="muted" style="margin:0">Pas d\'atelier, d\'événement ni d\'absence prévus.</p>'}<p class="muted" style="font-size:12px;margin:8px 0 0">Ateliers, séances, événements et absences. Touche une ligne pour afficher ce jour.</p></section>`;
}
/* ---------- orthographe uniforme des libellés (« Événements ») ---------- */
let cfgFixed=false;
const orthoTxt=t=>typeof t!=='string'?t:t.replace(/\b(?:E|É|Ê)v[eèé]nement/g,'Événement').replace(/\bEV[EÈÉ]NEMENT/g,'ÉVÉNEMENT').replace(/(^|[^\p{L}])[eé]v[eè]nement/gu,'$1événement');
function cfgOrtho(c){let ch=false;const fx=(o,k)=>{if(o&&typeof o[k]==='string'){const v=orthoTxt(o[k]);if(v!==o[k]){o[k]=v;ch=true}}};
  (c.familles||[]).forEach(f=>fx(f,'nom'));(c.codes||[]).forEach(x=>{fx(x,'lib');fx(x,'fam')});(c.modeles||[]).forEach(x=>fx(x,'nom'));(c.besoins||[]).forEach(x=>{fx(x,'nom');fx(x,'note')});return ch}
/* ---------- panneau latéral droit (chiffres, résumé, légende) ---------- */
const SIDE_OFF={equipe:true};/* écrans où le panneau est replié par défaut */
const sideKey=()=>route;
function sideOn(){const m=PREF.sideMap||{},k=sideKey();return k in m?!m[k]:!SIDE_OFF[k]}
function sideL(main,aside,lbl){if(!aside)return main;const off=!sideOn();
  return `<div class="sdl${off?' sdoff':''}"><div class="sdm">${main}</div><aside class="sdk" aria-label="${esc(lbl||'Repères')}"><button type="button" class="sdt" data-sdt aria-expanded="${!off}" title="${off?'Afficher le panneau':'Masquer le panneau pour élargir le planning'}">${svg(off?'<path d="M15 6l-6 6 6 6"/>':'<path d="M9 6l6 6-6 6"/>',16)}<span>${off?esc(lbl||'Repères'):'Masquer'}</span></button><div class="sdc">${aside}</div></aside></div>`}
function sda(k,t,h,def,n){if(!h)return '';const o=(PREF.sda||{})[k];return `<details class="sda" data-sda="${k}" ${(o??def)?'open':''}><summary>${svg('<path d="M9 6l6 6-6 6"/>',14)}<b>${t}</b>${n!=null?`<span class="dcn">${n}</span>`:''}</summary><div class="sdb">${h}</div></details>`}
document.addEventListener('toggle',e=>{const d=e.target;if(d.matches?.('details[data-sda]')){PREF.sda={...(PREF.sda||{}),[d.dataset.sda]:d.open};savePref()}},true);
function sumSide(h){if(!h)return '';const m=h.match(/^<div class="sum"><b>(.*?)<\/b>([\s\S]*)<\/div>$/);return m?sda('sum',m[1],`<div class="sum">${m[2]}</div>`,true):h}
function legendSide(){
  const B=(k,v,sw,t,ic='')=>`<button type="button" class="lg${ui.it&&ui.it.k===k&&ui.it.v===v?' on':''}" data-it="${k}|${esc(v)}" title="Filtrer sur « ${esc(t)} »"><span class="sw" style="background:${sw}"></span> ${ic}${esc(t)}</button>`;
  const g=Object.entries(GRP).filter(([k])=>k!=='A'),ab=cfg.absences||[],li=cfg.lieux||[];
  return `<p class="sdlt">Légende · touche pour filtrer</p>`+sda('lga','Activités',`<div class="legend">${g.map(([k,v])=>B('grp',k,v[0],v[1])).join('')}</div>`,true,g.length)
   +sda('lgb','Absences',`<div class="legend">${ab.map(a=>B('code',a.nom,PAL[a.coul],a.nom)).join('')}</div>`,false,ab.length)
   +sda('lgl','Lieux',`<div class="legend">${li.map(l=>B('lieu',l.nom,PAL[l.coul],l.nom,lieuIco(l.nom))).join('')}</div>`,false,li.length)}
document.addEventListener('click',e=>{if(!e.target.closest('[data-sdt]'))return;PREF.sideMap={...(PREF.sideMap||{}),[sideKey()]:sideOn()};delete PREF.sideOff;savePref();body()});
/* ---------- views ---------- */
const V={};
/* ---------- Ma journée ---------- */
ui.mj=null;
function homeRoute(){if(PREF.home==='last'&&PREF.last&&V[PREF.last]&&visR(PREF.last)&&PREF.last!=='parametres')return PREF.last;return cfg&&myAgent()?'majournee':'aujourdhui'}
const nextWork=(s,n)=>{let d=s,g=0;do{d=addD(d,n)}while(!isWork(d)&&g++<15);return d};
function mjHalf(a,s,dj,big){
  const e=eff(a.id,s,dj);
  if(!isWork(s))return `<div class="mjh off">${FER[s]?esc(FER[s]):'Week-end'}</div>`;
  const head=`<div class="mjt">${dji(dj,big?20:15)}<b>${dj==='M'?'Matin':'Après-midi'}</b>${e.ab?'':`<span class="lieu${e.lieuV?' virt':''}" style="background:${lieuBg(e.lieu)}" title="Lieu${e.lieuV?' (horaire type)':''}">${lieuIco(e.lieu||'—')}${esc(e.lieu||'—')}</span>`}</div>`;
  let bodyH;
  if(e.pI||e.ab){const c=e.pI?INACT():e.x[0].code;bodyH=`<div class="mja"><span class="chip" style="background:${bg(c)}">${esc(c)}</span>${e.pI?'<span class="muted">jour non presté (horaire type)</span>':''}</div>`}
  else if(!e.x.length)bodyH=`<p class="muted mje">Rien d'encodé${e.lieu&&e.lieu!==a.lieu?'':' : présence au '+esc(e.lieu||'lieu habituel')}.</p>`;
  else bodyH=`<ul class="mjl">${grpX(e.x).map(g=>{
      const i=info(g.code);
      const w=big?agents().filter(o=>o.id!==a.id&&eff(o.id,s,dj).x.some(x=>x.code===g.code)).map(o=>o.nom):[];
      return `<li><span class="chip" data-code="${esc(g.code)}" style="background:${bg(g.code)}">${g.n>1?`<b class="xn">${g.n}×</b>`:''}${esc(g.code)}</span><span><b>${esc(i?.lib&&i.lib!==g.code?i.lib:g.code)}</b>${g.infos.length?`<br><span class="muted">${esc(g.infos.join(' · '))}</span>`:''}${w.length?`<br><small class="mjw">Avec ${esc(w.slice(0,4).join(', '))}${w.length>4?' +'+(w.length-4):''}</small>`:''}</span></li>`}).join('')}</ul>`;
  return `<div class="mjh${big?' big':''}">${head}${bodyH}</div>`;
}
function mjCong(a){const c=congOf(a.id),q=quotaOf(a),tot=c.cp+c.cf,rest=q-tot,rc=c.rp+c.rf;
  return `<section class="mjc mjcg"><h4>${svg('<path d="M3 12h4l3-8 4 16 3-8h4"/>',16)} Mes congés ${cfg.annee}</h4><p><b>${nf(c.cp)}</b> pris · <b>${nf(c.cf)}</b> planifié(s) · <b class="${rest<0?'neg':''}">${nf(rest)}</b> restant(s) <span class="muted">sur ${q} jours</span>${rc?` <span class="muted">· ${esc(RECUP())} : ${nf(rc)} j</span>`:''}</p><div class="bar cgb"><i style="width:${q?Math.min(100,Math.round(100*tot/q)):0}%"></i></div></section>`}
V.majournee=()=>{
  const a=myAgent();
  if(!a)return `<div class="empty">Ton compte n'est relié à aucun agent du planning. ${canA?'Indique ton e-mail dans <a href="#parametres">Paramètres → Agents → « E-mail du compte »</a>.':'Demande à l\'administrateur de relier ton compte.'}<br><br><a class="btn" href="#aujourdhui">Voir le planning du jour</a></div>`;
  const s=ui.mj||defDay(),nx=nextWork(s,1),wk=monday(s);
  const today=s===TODAY;
  const prenom=String(a.nom).split(/\s+/)[0];
  const h=new Date().getHours();
  const week=[0,1,2,3,4].map(i=>{const d=addD(wk,i);return `<button type="button" class="mjd${d===s?' on':''}${d===TODAY?' td':''}" data-mjd="${d}" ${isWork(d)?'':'disabled'}><span class="mjdn">${esc(fmt(d,{weekday:'short',day:'numeric'}))}</span>${['M','A'].map(dj=>{const e=eff(a.id,d,dj);const c=!isWork(d)?'':e.pI?INACT():e.x[0]?.code||'';return `<span class="mjdh" style="background:${c?bg(c):e.lieu&&e.lieu!==a.lieu&&isWork(d)?lieuBg(e.lieu):'var(--soft)'}" title="${dj==='M'?'Matin':'Après-midi'} : ${esc(c||(isWork(d)?e.lieu:'')||'—')}">${esc(c||(isWork(d)&&e.lieu!==a.lieu?e.lieu:'')||'')}</span>`}).join('')}</button>`}).join('');
  return `<div class="mj">${newsBox(a)}
  <div class="mjhello"><div><p class="mjk">${today?(h<12?'Bonjour':h<18?'Bon après-midi':'Bonsoir'):'Planning de'} ${esc(prenom)}</p><h3>${esc(fmt(s,{weekday:'long',day:'numeric',month:'long'}))}${today?' <span class="mjtag">aujourd\'hui</span>':''}</h3></div>
   <div class="mjacts"><a class="btn" href="#agenda" data-mjag="${esc(a.id)}">${svg(ICO.agenda,16)} Mon agenda</a><button type="button" class="btn" data-ics="${esc(a.id)}">${svg('<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4"/>',16)} Outlook</button></div></div>
  <div class="mjgrid">${mjHalf(a,s,'M',1)}${mjHalf(a,s,'A',1)}</div>
  ${mjChanges(a)}
  <div class="mjrow">
   <section class="mjc"><h4>${esc(fmt(nx,{weekday:'long',day:'numeric',month:'long'}))}</h4><div class="mjgrid sm">${mjHalf(a,nx,'M')}${mjHalf(a,nx,'A')}</div></section>
   <section class="mjc"><h4>Ma semaine <span class="muted">du ${esc(fmt(wk,{day:'numeric',month:'long'}))}</span></h4><div class="mjwk">${week}</div><p class="muted" style="font-size:12px;margin:6px 0 0">Touche un jour pour l'afficher ci-dessus.</p></section>
  </div>
  <div class="mjrow">${mjWith(a,s)}${mjNext(a,s)}</div>${mjCong(a)}</div>`;
};
V.majournee.ctl=()=>`<h2>Ma journée</h2><div class="grp"><button class="btn" data-mjn="-1" aria-label="Jour précédent">‹</button>${dnb('mj')}<button class="btn" data-mjn="1" aria-label="Jour suivant">›</button></div>`;
document.addEventListener('click',e=>{
  const n=e.target.closest('[data-mjn]');if(n){const k=+n.dataset.mjn;ui.mj=k?nextWork(ui.mj||defDay(),k):null;return render(true)}
  const d=e.target.closest('[data-mjd]');if(d){ui.mj=d.dataset.mjd;return render(true)}
  const g=e.target.closest('[data-mjag]');if(g){ui.ag.id=g.dataset.mjag}
});
document.addEventListener('change',e=>{if(e.target.id==='mjDay'){ui.mj=e.target.value||null;render(true)}});

V.aujourdhui=()=>{
  const s=ui.day;const ags=shown();
  const n={pm:0,pa:0,ab:0,in:0,tad:0,ne:0};let tm=0,ta=0;const st={};
  ags.forEach(a=>{const m=eff(a.id,s,'M'),p=eff(a.id,s,'A');
    const isI=e=>e.pI||(e.x[0]&&isInact(e.x[0].code)),isA=e=>e.ab&&!isI(e),isP=e=>e.x[0]&&!e.ab;
    const isT=e=>!e.ab&&!e.pI&&e.lieu==='TAD';if(isT(m))tm++;if(isT(p))ta++;
    const k={pm:!!isP(m),pa:!!isP(p),ab:isA(m)||isA(p),in:isI(m)||isI(p),tad:isT(m)||isT(p),ne:!m.x.length&&!p.x.length&&!m.pI&&!p.pI};st[a.id]=k;
    for(const z in k)if(k[z])n[z]++;});
  const AF={pm:'présents le matin',pa:"présents l'après-midi",ab:'absents',in:'en inactivité (temps partiel)',tad:'en TAD',ne:'sans encodage'};
  const L=e=>e.ab?'—':lieuIco(e.lieu)+esc(e.lieu)+(e.lieuV?' <span class="muted">(horaire type)</span>':'');
  const rows=ags.filter(a=>!ui.af||st[a.id][ui.af]).map(a=>{
    const m=eff(a.id,s,'M'),p=eff(a.id,s,'A');
    return `<tr><td class="ag">${esc(a.nom)}${cake(a,s)}</td>${[['M',m],['A',p]].map(([dj,e])=>`<td class="cell" data-ag="${a.id}" data-d="${s}" data-dj="${dj}"><span class="muted" style="font-size:12px">${L(e)}</span><br>${chips(e,1)||'<span class="muted">—</span>'}</td>`).join('')}</tr>`;
  }).join('');
  const K=(k,t)=>`<button type="button" class="kpi kb${ui.af===k?' on':''}" data-af="${k}" aria-pressed="${ui.af===k}"><b>${n[k]}</b><span>${t}</span></button>`;
  return emptyNote()+sideL(`
  ${ui.af?`<div class="fbar">Affichés : <b>${AF[ui.af]}</b> (${n[ui.af]}) <button type="button" class="btn" data-af="">Tout afficher</button></div>`:''}
  ${FER[s]?`<div class="note">Jour férié : ${esc(FER[s])}</div>`:''}
  <div class="wrap"><table class="g wk" style="width:100%"><thead><tr><th class="ag">Agent</th><th style="width:45%">${dji('M')} Matin</th><th style="width:45%">${dji('A')} Après-midi</th></tr></thead><tbody>${rows||`<tr><td colspan="3" class="muted">Aucun agent dans ce cas.</td></tr>`}</tbody></table></div>`,`<div class="kpis kv">${K('pm','présents le matin')}${K('pa',"présents l'après-midi")}${K('tad',`${lieuIco('TAD')}en TAD <small>(${dji('M',11)} ${tm} · ${dji('A',11)} ${ta})</small>`)}${K('ab','absents (au moins une demi-journée)')}${K('in','inactivité (temps partiel)')}${K('ne','sans encodage')}</div><p class="muted ajh">${ui.af?'Touche à nouveau le chiffre ou « Tout afficher » pour revoir tout le monde.':'Touche un chiffre pour n\'afficher que ces agents.'}</p>`,'Chiffres du jour');
};
V.aujourdhui.ctl=()=>`<h2>${esc(fmt(ui.day,{weekday:'long',day:'numeric',month:'long',year:'numeric'}))}</h2>
  <div class="grp"><button class="btn" data-go="day:-1" aria-label="Jour précédent">‹</button>${dnb('day')}<button class="btn" data-go="day:1" aria-label="Jour suivant">›</button></div>
  ${search()}${canW?`<button type="button" class="btn rmb" data-rem="">${svg('<circle cx="9" cy="7" r="4"/><path d="M3 21v-1a6 6 0 0 1 9-5.2M16 11l5 5M21 11l-5 5"/>',16)} Remplacements</button>`:''}`;

V.semaine=()=>{
  const days=[0,1,2,3,4].map(i=>addD(ui.week,i));
  if(narrow()){
    if(ui.wday==null){const i=days.indexOf(ui.day);ui.wday=i>=0?i:0}
    const s=days[ui.wday];
    const pick=`<div class="daypick" role="tablist">${days.map((d,i)=>`<button class="btn${i===ui.wday?' on':''}" data-go="wday:${i}" role="tab" aria-selected="${i===ui.wday}">${esc(fmt(d,{weekday:'short',day:'numeric'}))}</button>`).join('')}</div>`;
    if(!isWork(s))return emptyNote()+pick+`<div class="empty">${esc(fmt(s))} : ${esc(FER[s]||'jour non ouvré')}.</div>`;
    const rows=shown().map(a=>`<tr><td class="ag">${esc(a.nom)}${cake(a,s)}</td>${['M','A'].map(dj=>`<td class="cell" data-ag="${a.id}" data-d="${s}" data-dj="${dj}">${chips(eff(a.id,s,dj))||'<span class="muted">—</span>'}</td>`).join('')}</tr>`).join('');
    return emptyNote()+pick+legend()+`<div class="wrap"><table class="g wk" style="width:100%"><thead><tr><th class="ag">Agent</th><th style="width:45%">${dji('M')} Matin</th><th style="width:45%">${dji('A')} Après-midi</th></tr></thead><tbody>${rows}</tbody></table></div>`;
  }
  const head=days.map(s=>`<th colspan="2" class="${isWork(s)?'':'off'}">${esc(fmt(s,{weekday:'short',day:'numeric',month:'short'}))}${FER[s]?' · '+esc(FER[s]):''}${rpIco(s)}</th>`).join('');
  const head2=days.map(s=>`<th class="${isWork(s)?'':'off'}">${dji('M',13)} Matin</th><th class="${isWork(s)?'':'off'}">${dji('A',13)} Après-midi</th>`).join('');
  const rows=shown().map(a=>`<tr><td class="ag">${esc(a.nom)}${cake(a,days)}</td>${days.map(s=>['M','A'].map(dj=>isWork(s)?`<td class="cell" data-ag="${a.id}" data-d="${s}" data-dj="${dj}">${chips(eff(a.id,s,dj))}</td>`:`<td class="off"></td>`).join('')).join('')}</tr>`).join('');
  return emptyNote()+legend()+`<div class="wrap"><table class="g wk"><thead><tr><th class="ag">Agent</th>${head}</tr><tr><th class="ag"></th>${head2}</tr></thead><tbody>${rows}</tbody></table></div>`;
};
V.semaine.ctl=()=>`<h2>Semaine du ${esc(fmt(ui.week,{day:'numeric',month:'long'}))} au ${esc(fmt(addD(ui.week,4),{day:'numeric',month:'long',year:'numeric'}))}</h2>
  <div class="grp"><button class="btn" data-go="week:-7" aria-label="Semaine précédente">‹</button>${dnb('week')}<button class="btn" data-go="week:7" aria-label="Semaine suivante">›</button></div>${search()}`;

V.mois=()=>{
  const y=cfg.annee,m=ui.month,n=new Date(y,m,0).getDate();
  const ds=[...Array(n)].map((_,i)=>y+'-'+pad(m)+'-'+pad(i+1));
  const head=ds.map(s=>isWork(s)?`<th colspan="2" class="thk" data-eqweek="${s}" title="Voir cette semaine">${JOURS[pd(s).getDay()]} ${+s.slice(8)}</th>`:`<th class="off n" rowspan="2" title="${esc(FER[s]||'Week-end')}">${+s.slice(8)}</th>`).join('');
  const head2=ds.filter(isWork).map(()=>`<th title="Matin">${dji('M',13)}</th><th title="Après-midi">${dji('A',13)}</th>`).join('');
  const rows=shown().map(a=>`<tr><td class="ag">${esc(a.nom)}${cake(a,ds)}</td>${ds.map(s=>isWork(s)?['M','A'].map(dj=>{
      const e=eff(a.id,s,dj),x=e.x,unus=e.lieu&&e.lieu!==a.lieu;if(!x.length&&!e.pI&&!unus)return `<td class="cell" data-ag="${a.id}" data-d="${s}" data-dj="${dj}"></td>`;
      const tip=x.map(z=>z.code+' — '+(info(z.code)?.lib||'?')+(z.info?' ('+z.info+')':'')).join('\n')+(e.pI?INACT()+' (horaire type)':'')+(unus?'\nLieu : '+e.lieu+(e.lieuV?' (horaire type)':''):'');
      const lb=unus?`<span class="lb${e.lieuV?' virt':''}" style="background:${lieuBg(e.lieu)}"></span>`:'';
      const c1=x[0]?grpX(x).map(g=>chipG(g,'c1')).join(''):e.pI?`<span class="c1 virt" style="background:${bg(INACT())}">${esc(INACT())}</span>`:'';
      const inf=x.filter(z=>z.info).map(z=>z.info);
      return `<td class="cell" data-ag="${a.id}" data-d="${s}" data-dj="${dj}" title="${esc(tip)}">${lb}${c1}${inf.length?`<span class="mi">${esc(inf.join(' · '))}</span>`:''}</td>`;
    }).join(''):`<td class="off n"></td>`).join('')}</tr>`).join('');
  return emptyNote()+legend()+`<div class="wrap"><table class="g mo"><thead><tr><th class="ag" rowspan="2">Agent</th>${head}</tr><tr>${head2}</tr></thead><tbody>${rows}</tbody></table></div><p class="muted" style="font-size:13px">Barre de couleur au-dessus d'une case = lieu inhabituel. Pastille ou barre en pointillé = issue de l'horaire type de l'agent. Touche une date en haut pour ouvrir sa semaine. Survole une case pour le détail, clique pour modifier.</p>`;
};
V.mois.ctl=()=>`<h2>${MOIS[ui.month-1]} ${cfg.annee}</h2>
  <div class="grp"><button class="btn" data-go="month:-1" aria-label="Mois précédent">‹</button>${dnb('month')}<button class="btn" data-go="month:1" aria-label="Mois suivant">›</button></div>${search()}`;

document.addEventListener('click',e=>{
  if(e.target.closest('#chipPop'))return;
  const l=e.target.closest('[data-it]');if(l){const [k,...r]=l.dataset.it.split('|');setIt({k,v:r.join('|')});return}
  if(e.target.closest('[data-itclr]')){ui.it=null;body();return}
  const ch=e.target.closest('.chip,.c1,.lieu');const host=ch&&ch.closest('[data-ag][data-d],.agh,[data-agweek]');
  $('#chipPop')?.remove();
  if(!ch||!host)return;
  e.stopPropagation();e.preventDefault();
  const val=ch.dataset.code||ch.textContent.trim(),isL=ch.classList.contains('lieu'),it=isL?{k:'lieu',v:val}:{k:'code',v:val};
  const pop=document.createElement('div');pop.id='chipPop';pop.setAttribute('role','menu');
  const act=host.matches('[data-agweek]')?'Voir cette semaine':canW?'Ouvrir la demi-journée':'Voir le détail';
  pop.innerHTML=`<button type="button" class="ait" data-pf>${svg('<path d="M3 5h18l-7 8v6l-4 2v-8z"/>',18)}<span>Filtrer sur ${isL?`<span class="lieu" style="background:${lieuBg(val)}">${lieuIco(val)}${esc(val)}</span>`:`<span class="chip" style="background:${bg(val)}">${esc(val)}</span>`}</span></button>
   ${ui.it&&ui.it.k===it.k&&ui.it.v===it.v?`<button type="button" class="ait" data-pc>${svg('<path d="M6 6l12 12M18 6L6 18"/>',18)}Enlever ce filtre</button>`:''}
   <button type="button" class="ait" data-po>${svg('<path d="M4 20h4L19 9l-4-4L4 16v4z"/>',18)}${act}</button>`;
  (host.closest('dialog')||document.body).appendChild(pop);
  const x=Math.min(e.clientX,innerWidth-260),y=Math.min(e.clientY+8,innerHeight-160);pop.style.left=Math.max(8,x)+'px';pop.style.top=y+'px';
  pop.querySelector('[data-pf]').onclick=()=>setIt(it);
  pop.querySelector('[data-pc]')?.addEventListener('click',()=>{ui.it=null;pop.remove();body()});
  pop.querySelector('[data-po]').onclick=()=>{pop.remove();host.click()};
  pop.querySelector('button').focus();
},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape')$('#chipPop')?.remove()});
document.addEventListener('scroll',()=>$('#chipPop')?.remove(),true);

/* ---------- accueil · dispatch (vue du jour) ---------- */
const isTel=c=>String(c).toUpperCase().split(/[\s\-./]+/).includes('TEL');
const isMiti=c=>/^MITI\b/i.test(String(c));
const DCAT=[
 {k:'tel',t:'Permanence téléphonique',sub:'à qui passer les appels',ico:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',m:c=>isTel(c)},
 {k:'miti',t:'MITI',sub:'accueil, conseil, courrier, réserve',ico:'<circle cx="12" cy="8" r="3.5"/><path d="M5 21c.8-4 3.6-6 7-6s6.2 2 7 6"/><path d="M17 4l2-2M19 7h2"/>',m:c=>isMiti(c)},
 {k:'bo',t:'Back-office',sub:'disponibles pour les e-mails',ico:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',m:c=>info(c)?.fam==='Back-office & divers'},
 {k:'acc',t:'Accueil et permanences sur place',sub:'',ico:'<path d="M3 21h18M5 21V8l7-5 7 5v13"/><path d="M10 21v-6h4v6"/>',m:c=>info(c)?.fam==='Accueil & permanences'&&!isTel(c)&&!isMiti(c)},
 {k:'occ',t:'Occupés (entretiens, ateliers, réunions…)',sub:'à ne pas déranger',ico:'<circle cx="12" cy="12" r="9"/><path d="M8 12h8"/>',m:c=>!info(c)?.abs&&!isTel(c)&&!isMiti(c)&&!['Back-office & divers','Accueil & permanences'].includes(info(c)?.fam)}];
function dHalf(s,dj){
  const ags=shown(),pres={cdm:[],tad:[],aut:[],abs:[],ne:[]},cats={};DCAT.forEach(c=>cats[c.k]=[]);
  for(const a of ags){const e=eff(a.id,s,dj);
    if(e.ab||e.pI){pres.abs.push({a,e});continue}
    if(!e.x.length){pres.ne.push({a,e});continue}
    const L=e.lieu||a.lieu;(L==='TAD'?pres.tad:L===a.lieu||L==='CDM'?pres.cdm:pres.aut).push({a,e});
    for(const c of DCAT){const xs=e.x.filter(x=>c.m(x.code));if(xs.length)cats[c.k].push({a,e,xs})}}
  const ord=o=>{const L=o.e.lieu||o.a.lieu;return L==='TAD'?1:L===o.a.lieu||L==='CDM'?0:2};
  const lieuB=(o)=>{const L=o.e.lieu||o.a.lieu;return `<span class="lieu${o.e.lieuV?' virt':''}" style="background:${lieuBg(L)}">${lieuIco(L)}${esc(L)}</span>`};
  const nm=o=>`<button type="button" class="dn2" data-dag="${o.a.id}" title="Voir l'agenda de ${esc(o.a.nom)}">${esc(o.a.nom)}</button>`;
  const pill=(k,t,L,cls)=>`<div class="dp ${cls}"><div class="dpn"><b>${L.length}</b> ${t}</div><div class="dpl">${L.map(o=>nm(o)+(k==='aut'?` <small>${esc(o.e.lieu)}</small>`:k==='abs'?` <small>${esc(o.e.pI?'temps partiel':o.e.x[0]?.code||'')}</small>`:'')).join('<span class="sep">·</span>')||'<span class="muted">—</span>'}</div></div>`;
  const now=s===TODAY&&((new Date().getHours()<13)===(dj==='M'));
  return `<section class="dh${now?' now':''}"><h3>${dji(dj,22)} ${dj==='M'?'Matin':'Après-midi'}${now?' <span class="nowb">en ce moment</span>':''}</h3>
   ${covCodes(s,dj)}<div class="dps">${pill('cdm',lieuIco('CDM')+'au CDM',pres.cdm,'cdm')}${pill('tad',lieuIco('TAD')+'en TAD',pres.tad,'tad')}${pill('aut','ailleurs',pres.aut,'aut')}${pill('abs','absents',pres.abs,'abs')}</div>
   ${DCAT.map(c=>{const L=cats[c.k].sort((x,y)=>ord(x)-ord(y)||x.a.nom.localeCompare(y.a.nom,'fr'));
     const key=c.k+'|'+dj,op=L.length&&ui.dOpen[key];
     const prev=L.length?L.map(o=>`${esc(o.a.nom)}${(o.e.lieu||o.a.lieu)==='TAD'?' <i>(TAD)</i>':''}`).join(' · '):'Personne';
     return `<details class="dc dc-${c.k}${L.length?'':' dvide'}" data-dk="${key}" ${op?'open':''}><summary class="dct" ${L.length?'':'tabindex="-1"'}>${svg(c.ico,18)}<b>${c.t}</b>${covBadge(c.k,s,dj)}<span class="dcn">${L.length}</span>${L.length?`<span class="chev">${svg('<path d="M6 9l6 6 6-6"/>',18)}</span>`:''}<span class="dprev">${prev}</span></summary>
     ${L.length?`<div class="dcl">${c.sub?`<p class="dsub">${c.sub}</p>`:''}${L.map(o=>`<div class="dag">${nm(o)}${lieuB(o)}<span class="dcodes">${grpX(o.xs).map(g=>chipG(g)).join('')}</span>${o.xs.some(x=>x.info)?`<small class="muted">${esc(o.xs.filter(x=>x.info).map(x=>x.info).join(' · '))}</small>`:''}</div>`).join('')}</div>`:''}</details>`}).join('')}
   ${pres.ne.length?`<p class="muted" style="font-size:12px;margin:6px 0 0">Sans encodage : ${pres.ne.map(o=>esc(o.a.nom)).join(', ')}</p>`:''}</section>`;
}

/* ---------- couverture des besoins (par jour et demi-journée, avec périodes d'exception) ---------- */
const COV=[['tel','Téléphone'],['miti','MITI'],['acc','Accueil sur place'],['bo','Back-office']];
const COVL=Object.fromEntries(COV);
const CJ=['1M','1A','2M','2A','3M','3A','4M','4A','5M','5A'],CJT=['Lun','Mar','Mer','Jeu','Ven'];
function covRules(src){const c=src||cfg;if(Array.isArray(c.couvJ))return c.couvJ;
  const m={tel:1,miti:0,acc:0,bo:0,...(c.couv||{})};return COV.filter(([k])=>m[k]>0).map(([k])=>({cible:'cat:'+k,v:Object.fromEntries(CJ.map(x=>[x,m[k]]))}))}
const covLab=k=>{k=typeof k==='string'?k:k.cible;return k.startsWith('cat:')?COVL[k.slice(4)]||k:k.slice(5)};
const covKeys=()=>[...new Set(covRules().map(r=>r.cible).filter(Boolean))];
const covMatchK=k=>{if(k.startsWith('cat:')){const c=DCAT.find(z=>z.k===k.slice(4));return c?c.m:()=>false}const x=k.slice(5);return c=>c===x};
function covRuleAt(k,s){const R=covRules();let r=null;for(const x of R)if(x.cible===k&&x.du&&x.au&&s>=x.du&&s<=x.au)r=x;return r||R.find(x=>x.cible===k&&!x.du)||null}
const covNeed=(k,s,dj)=>{const r=covRuleAt(k,s);return r?+(r.v||{})[pd(s).getDay()+dj]||0:0};
function covCount(s,dj){const K=covKeys(),n={},M={};K.forEach(k=>{n[k]=0;M[k]=covMatchK(k)});
  for(const a of agents()){const e=eff(a.id,s,dj);if(e.ab||e.pI)continue;for(const k of K)if(e.x.some(x=>M[k](x.code)))n[k]++}return n}
const covSt=(n,m)=>!m?'':n>=m?'ok':n===0?'ko':'mid';
const COVT={ok:'assez de monde',mid:'en dessous du minimum',ko:'personne'};
function covBadge(c,s,dj){const k='cat:'+c,m=covNeed(k,s,dj);if(!m)return '';const n=covCount(s,dj)[k]||0,st=covSt(n,m);
  return `<span class="cv cv-${st}" title="${esc(covLab(k))} : ${n} personne(s), minimum souhaité ${m} — ${COVT[st]}">${n}/${m}</span>`}
function covCodes(s,dj){const L=covKeys().filter(k=>k.startsWith('code:')).map(k=>({k,m:covNeed(k,s,dj)})).filter(x=>x.m);if(!L.length)return '';const n=covCount(s,dj);
  return `<p class="cvcodes"><span class="muted">Besoins :</span> ${L.map(x=>{const st=covSt(n[x.k],x.m);return `<span class="cv cv-${st}" title="${esc(covLab(x.k))} : ${n[x.k]} personne(s), minimum ${x.m} — ${COVT[st]}">${esc(covLab(x.k))} ${n[x.k]}/${x.m}</span>`}).join(' ')}</p>`}
function covIssues(days){const L=[],K=covKeys();
  for(const s of days){if(!isWork(s))continue;for(const dj of ['M','A']){if(!K.some(k=>covNeed(k,s,dj)))continue;const n=covCount(s,dj);
    for(const k of K){const m=covNeed(k,s,dj),st=covSt(n[k],m);if(st&&st!=='ok')L.push({s,dj,k,t:covLab(k),n:n[k],m,st})}}}return L}
function covStrip(days){const wd=days.filter(isWork);if(!wd.length)return '';
  const K=covKeys().filter(k=>wd.some(s=>covNeed(k,s,'M')||covNeed(k,s,'A')));if(!K.length)return '';
  const NC={};const cnt=(s,dj)=>NC[s+dj]||(NC[s+dj]=covCount(s,dj));
  const cell=(s,dj,k)=>{const m=covNeed(k,s,dj);if(!m)return '<span class="cvd cv-na" title="pas de besoin"></span>';const n=cnt(s,dj)[k],st=covSt(n,m);return `<button type="button" class="cvd cv-${st}" data-day="${s}" data-dsp="1" title="${esc(fmt(s,{weekday:'long',day:'numeric',month:'long'}))} · ${dj==='M'?'matin':'après-midi'} — ${esc(covLab(k))} ${n}/${m} (${COVT[st]}). Ouvrir le dispatch."><span class="sr">${n}</span></button>`};
  return `<details class="cvs" ${ui.cvOpen?'open':''}><summary><b>Couverture des besoins</b> <span class="cvleg"><span class="cvd cv-ok"></span>assez <span class="cvd cv-mid"></span>en dessous <span class="cvd cv-ko"></span>personne</span>${(()=>{const I=covIssues(wd);return I.length?`<span class="cvn">${I.filter(x=>x.st==='ko').length} trou(s) · ${I.filter(x=>x.st==='mid').length} juste(s)</span>`:'<span class="cvn ok">tout est couvert</span>'})()}</summary>
  <div class="wrap"><table class="cvt"><thead><tr><th></th>${wd.map(d=>`<th colspan="2">${esc(fmt(d,days.length>7?{day:'numeric'}:{weekday:'short',day:'numeric'}))}</th>`).join('')}</tr><tr><th></th>${wd.map(()=>`<th>${dji('M',11)}</th><th>${dji('A',11)}</th>`).join('')}</tr></thead>
  <tbody>${K.map(k=>`<tr><th>${esc(covLab(k))}</th>${wd.map(d=>`<td>${cell(d,'M',k)}</td><td>${cell(d,'A',k)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></details>`}
document.addEventListener('toggle',e=>{if(e.target.matches?.('details.cvs'))ui.cvOpen=e.target.open},true);
document.addEventListener('click',e=>{const b=e.target.closest('[data-dsp]');if(b){e.stopPropagation();ui.day=b.dataset.day;location.hash='accueil';render(true)}},true);
/* ---------- règle de télétravail ---------- */
const tadRule=()=>({w:+cfg.tadW||0,m:+cfg.tadM||0});
function tadHalf(a,s,dj){const v=eff(a.id,s,dj);return !v.ab&&v.lieu==='TAD'&&(v.x.length||v.c?.l||v.pL)?.5:0}
function tadWeek(a,mon){let n=0;for(let i=0;i<5;i++){const s=addD(mon,i);if(isWork(s))n+=tadHalf(a,s,'M')+tadHalf(a,s,'A')}return n}
function tadMonth(a,y,m){let n=0;const p=String(m).padStart(2,'0'),N=new Date(y,m,0).getDate();for(let d=1;d<=N;d++){const s=`${y}-${p}-${String(d).padStart(2,'0')}`;if(isWork(s))n+=tadHalf(a,s,'M')+tadHalf(a,s,'A')}return n}
/* ---------- alertes de cohérence (encodage) ---------- */
const isOnSite=c=>{const f=info(c)?.fam;return f==='Accueil & permanences'&&!isTel(c)};
function pzAlerts(){
  const days=pzDays().filter(isWork),ags=shown(),L=[];
  for(const s of days)for(const a of ags)for(const dj of ['M','A']){const e=eff(a.id,s,dj);if(e.ab)continue;
    const p=isWork(s)?pat(a,s,dj):'';
    if(p==='I'&&!e.ign&&e.x.length)L.push({t:'inact',s,dj,a,msg:`activité encodée sur une demi-journée non prestée (temps partiel)`});
    if(e.lieu==='TAD'){const x=e.x.filter(z=>isOnSite(z.code));if(x.length)L.push({t:'tad',s,dj,a,msg:`en TAD mais ${x.map(z=>z.code).join(', ')} est une permanence sur place`})}
    if(e.x.length>4)L.push({t:'max',s,dj,a,msg:`plus de 4 activités`});
    const nx=e.x.filter(z=>!canDo(a.id,z.code));if(nx.length)L.push({t:'na',s,dj,a,msg:`${[...new Set(nx.map(z=>z.code))].join(', ')} ne lui est pas attribué`})}
  const R=tadRule();
  if(R.w&&days.length){const W=[...new Set(days.map(monday))];for(const a of ags)for(const w of W){const n=tadWeek(a,w);if(n>R.w)L.push({t:'tadw',s:w,a,msg:`${nf(n)} j en TAD la semaine du ${fmt(w,{day:'numeric',month:'short'})} (maximum ${nf(R.w)})`})}}
  if(R.m&&days.length){const M=[...new Set(days.map(s=>s.slice(0,7)))];for(const a of ags)for(const ym of M){const n=tadMonth(a,+ym.slice(0,4),+ym.slice(5));if(n>R.m)L.push({t:'tadm',s:ym+'-01',a,msg:`${nf(n)} j en TAD en ${MOIS[+ym.slice(5)-1].toLowerCase()} (maximum ${nf(R.m)})`})}}
  const C=covIssues(days);
  return {L,C};
}
function pzAlertsHtml(){const {L,C}=pzAlerts(),n=L.length+C.length;
  if(!n)return `<div class="pzal ok">${svg('<path d="M20 6L9 17l-5-5"/>',16)} Rien à signaler sur cette période.</div>`;
  const d=(s,dj)=>`${esc(fmt(s,{weekday:'short',day:'numeric',month:'short'}))} ${dji(dj,12)}`;
  return `<details class="pzal" ${PZ.alOpen===true?'open':''}><summary>${svg('<path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>',16)} <b>À vérifier</b> <span class="dcn">${n}</span></summary><ul>
  ${C.slice(0,30).map(x=>`<li><span class="cv cv-${x.st}">${x.n}/${x.m}</span> ${d(x.s,x.dj)} · <b>${esc(x.t)}</b> : ${x.n?'en dessous du minimum':'personne n\'est prévu'}</li>`).join('')}
  ${L.slice(0,30).map(x=>`<li><span class="cv cv-mid">!</span> ${x.t==='tadw'||x.t==='tadm'?'🏠':d(x.s,x.dj)+' ·'} <b>${esc(x.a.nom)}</b> : ${esc(x.msg)}</li>`).join('')}
  ${n>60?`<li class="muted">… et d'autres. Réduis la période ou les agents affichés.</li>`:''}</ul></details>`}
document.addEventListener('toggle',e=>{if(e.target.matches?.('details.pzal'))PZ.alOpen=e.target.open},true);
ui.dOpen={};
document.addEventListener('toggle',e=>{const d=e.target;if(d.matches?.('details[data-dk]'))ui.dOpen[d.dataset.dk]=d.open},true);
document.addEventListener('click',e=>{const b=e.target.closest('[data-dall]');if(!b)return;const o=b.dataset.dall==='1';document.querySelectorAll('details[data-dk]:not(.dvide)').forEach(d=>{d.open=o;ui.dOpen[d.dataset.dk]=o})});
document.addEventListener('click',e=>{const s=e.target.closest('details.dvide>summary');if(s)e.preventDefault()});
V.accueil=()=>{const s=ui.day;
  if(!isWork(s))return `<div class="empty">${esc(fmt(s))} : ${esc(FER[s]||'jour non ouvré')}.</div>`;
  return emptyNote()+`<div class="dtools"><button type="button" class="btn" data-dall="1">Tout déplier</button><button type="button" class="btn" data-dall="0">Tout replier</button><span class="muted">Touche un intitulé pour voir le détail.</span></div><div class="dgrid">${dHalf(s,'M')}${dHalf(s,'A')}</div>`};
V.accueil.ctl=()=>`<h2>${esc(fmt(ui.day,{weekday:'long',day:'numeric',month:'long',year:'numeric'}))}</h2>
  <div class="grp"><button class="btn" data-go="day:-1" aria-label="Jour précédent">‹</button>${dnb('day')}<button class="btn" data-go="day:1" aria-label="Jour suivant">›</button></div>
  ${search()}${canW?`<button type="button" class="btn rmb" data-rem="">${svg('<circle cx="9" cy="7" r="4"/><path d="M3 21v-1a6 6 0 0 1 9-5.2M16 11l5 5M21 11l-5 5"/>',16)} Remplacements</button>`:''}`;
document.addEventListener('click',e=>{const b=e.target.closest('[data-dag]');if(!b)return;ui.ag.id=b.dataset.dag;ui.ag.mode='w';ui.ag.week=monday(ui.day);location.hash='agenda'});

/* ---------- agenda de l'équipe (semaine / mois) ---------- */
ui.eq='w';
V.equipe=()=>{
  let days;
  if(ui.eq==='w')days=[0,1,2,3,4].map(i=>addD(ui.week,i));
  else{const y=cfg.annee,n=new Date(y,ui.month,0).getDate();days=[...Array(n)].map((_,i)=>y+'-'+pad(ui.month)+'-'+pad(i+1))}
  const sum=agSummary(shown().map(a=>a.id),days);
  const body=ui.eq==='w'?V.semaine():V.mois();
  const cv=covStrip(days),lg=legend();
  if(!body.includes(lg)){const i=body.indexOf('<div class="legend">');return i>=0?body.slice(0,i)+sum+cv+body.slice(i):sum+cv+body}
  return sideL(cv+body.replace(lg,''),agSummary(shown().map(a=>a.id),days,true)+legendSide(),'Résumé et légende');
};
V.equipe.ctl=()=>{
  const t=ui.eq==='w'?`Semaine du ${esc(fmt(ui.week,{day:'numeric',month:'long'}))} au ${esc(fmt(addD(ui.week,4),{day:'numeric',month:'long',year:'numeric'}))}`:`${MOIS[ui.month-1]} ${cfg.annee}`;
  const nav=ui.eq==='w'?`<button class="btn" data-go="week:-7" aria-label="Semaine précédente">‹</button>${dnb('week')}<button class="btn" data-go="week:7" aria-label="Semaine suivante">›</button>`
    :`<button class="btn" data-go="month:-1" aria-label="Mois précédent">‹</button>${dnb('month')}<button class="btn" data-go="month:1" aria-label="Mois suivant">›</button>`;
  return `<h2>${t}</h2><div class="grp"><button class="btn${ui.eq==='w'?' pri':''}" data-eqmode="w">Semaine</button><button class="btn${ui.eq==='m'?' pri':''}" data-eqmode="m">Mois</button></div><div class="grp">${nav}</div>${search()}`;
};
document.addEventListener('click',e=>{
  const t=e.target.closest('[data-eqmode],[data-eqweek]');if(!t)return;
  if(t.dataset.eqmode){ui.eq=t.dataset.eqmode;if(ui.eq==='m')ui.month=+addD(ui.week,2).slice(5,7);else if(+addD(ui.week,2).slice(5,7)!==ui.month){let d=cfg.annee+'-'+pad(ui.month)+'-01';while(!isWork(d)&&d.slice(5,7)===pad(ui.month))d=addD(d,1);ui.week=monday(d)}ui.wday=null;return render(true)}
  if(t.dataset.eqweek){ui.week=monday(t.dataset.eqweek);ui.wday=null;ui.eq='w';return render(true)}
});

/* ---------- agenda d'un agent ---------- */
ui.ag={id:null,mode:'w',week:null,month:null};
function agState(){const g=ui.ag;if(!g.id||!AG[g.id])g.id=(myAgent()||agents()[0]||{}).id;if(!g.week)g.week=monday(ui.day||defDay());if(!g.month)g.month=+(ui.day||defDay()).slice(5,7);return g}
const pin=svg('<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',14);
function agSummary(ids,days,side){
  if(!Array.isArray(ids))ids=[ids];const team=ids.length>1;
  if(!canA){const mi=myAgent()?.id;if(!(ids.length===1&&ids[0]===mi)&&ids.length<agents().length)return ''}
  const fam={},lieux={};let ab=0,ina=0,cong=0,tot=0;
  for(const id of ids)for(const s of days){if(!isWork(s))continue;for(const dj of ['M','A']){const e=eff(id,s,dj);
    if(e.pI||(e.x[0]&&isInact(e.x[0].code))){ina+=.5;continue}
    if(e.x[0]&&e.ab){ab+=.5;if(e.x[0].code==='Congé')cong+=.5;continue}
    if(e.lieu&&e.lieu!==e.a.lieu)lieux[e.lieu]=(lieux[e.lieu]||0)+.5;
    for(const x of e.x){const f=info(x.code)?.fam||'Autres';fam[f]=(fam[f]||0)+1;tot++}}}
  const fc=f=>GRP[(cfg.familles||[]).find(z=>z.nom===f)?.grp]?.[0]||'#eee';
  const on=(k,v)=>ui.it&&ui.it.k===k&&ui.it.v===v?' on':'';
  const items=[...Object.entries(lieux).map(([l,n])=>`<button type="button" class="sumi lg${on('lieu',l)}" data-it="lieu|${esc(l)}"><span class="lieu" style="background:${lieuBg(l)}">${lieuIco(l)}${esc(l)}</span> ${nf(n)} j</button>`),
    ...Object.entries(fam).sort((a,b)=>b[1]-a[1]).map(([f,n])=>`<button type="button" class="sumi lg${on('fam',f)}" data-it="fam|${esc(f)}"><span class="sw" style="background:${fc(f)}"></span> ${esc(f)} <b>${n}</b></button>`),
    ab?`<button type="button" class="sumi lg${on('absany','')}" data-it="absany|"><span class="sw" style="background:${bg('Maladie')}"></span> Absences <b>${nf(ab)} j</b>${cong?` (dont congés ${nf(cong)} j)`:''}</button>`:'',
    ina?`<button type="button" class="sumi lg${on('code',INACT())}" data-it="code|${esc(INACT())}"><span class="sw" style="background:${bg(INACT())}"></span> Inactivité <b>${nf(ina)} j</b></button>`:''].filter(Boolean);
  if(side){
    const row=(k,v,lead,t,n)=>`<button type="button" class="sumi lg sdrow${on(k,v)}" data-it="${k}|${esc(v)}">${lead}<span class="t">${t}</span><b>${n}</b></button>`;
    const L=Object.entries(lieux).map(([l,n])=>row('lieu',l,`<span class="lieu" style="background:${lieuBg(l)}">${lieuIco(l)}${esc(l)}</span>`,'',nf(n)+' j'));
    const F=Object.entries(fam).sort((a,b)=>b[1]-a[1]).map(([f,n])=>row('fam',f,`<span class="sw" style="background:${fc(f)}"></span>`,esc(f),n));
    const A=[ab?row('absany','',`<span class="sw" style="background:${bg('Maladie')}"></span>`,'Absences'+(cong?` <small class="muted">dont congés ${nf(cong)} j</small>`:''),nf(ab)+' j'):'',ina?row('code',INACT(),`<span class="sw" style="background:${bg(INACT())}"></span>`,'Inactivité',nf(ina)+' j'):''].filter(Boolean);
    if(!L.length&&!F.length&&!A.length)return `<p class="sdlt">En résumé</p><p class="muted" style="font-size:12px;margin:0 2px 8px">Rien d'encodé sur cette période.</p>`;
    return `<p class="sdlt">En résumé${team?` · ${ids.length} agents <span style="font-weight:400">(jours cumulés)</span>`:''}</p>`
      +sda('sml','Lieux hors habitude',L.length?`<div class="sum">${L.join('')}</div>`:'',true,L.length||null)
      +sda('smf','Activités',F.length?`<div class="sum">${F.join('')}</div><p class="muted sdtot">${tot} activité(s) au total</p>`:'',true,tot||null)
      +sda('sma','Absences et inactivité',A.length?`<div class="sum">${A.join('')}</div>`:'',true,A.length||null);
  }
  return `<div class="sum"><b>En résumé${team?` · ${ids.length} agents (jours cumulés)`:''}</b>${items.join('')||'<span class="muted">Rien d\'encodé sur cette période.</span>'}${tot?`<span class="sumi muted">${tot} activité(s) au total</span>`:''}</div>`;
}
function agHalf(id,s,dj){
  const e=eff(id,s,dj),lab=dj==='M'?'Matin':'Après-midi';
  let h;
  if(e.x[0]&&e.ab)h=`<div class="aga big"><span class="chip" style="background:${bg(e.x[0].code)}">${esc(e.x[0].code)}</span></div>`;
  else if(e.pI)h=`<div class="aga big"><span class="chip virt" style="background:${bg(INACT())}">${esc(INACT())}</span><span class="muted"> temps partiel</span></div>`;
  else h=(e.lieu?`<div class="agl${e.lieu!==e.a.lieu?' un':''}">${pin}<span class="${e.lieuV?'lieu virt':e.lieu!==e.a.lieu?'lieu':''}" ${e.lieu!==e.a.lieu?`style="background:${lieuBg(e.lieu)}"`:''}>${esc(e.lieu)}</span></div>`:'')+
    (e.x.length?grpX(e.x).map(g=>`<div class="aga">${chipG(g)}<span class="agt">${esc(info(g.code)?.lib||'')}${g.infos.length?`<small>${esc(g.infos.join(' · '))}</small>`:''}</span></div>`).join(''):'<div class="muted aga">Rien d\'encodé</div>');
  return `<div class="agh" data-agc="${id}|${s}|${dj}" tabindex="0" role="button" aria-label="${esc(lab+' — '+fmt(s))}"><div class="agk">${dji(dj,13)} ${lab}</div>${h}</div>`;
}
V.agenda=()=>{
  const g=agState(),id=g.id;if(!id)return '<div class="empty">Aucun agent.</div>';
  if(g.mode==='w'){
    const days=[0,1,2,3,4].map(i=>addD(g.week,i));
    return emptyNote()+sideL(`<div class="agw">${days.map(s=>`<section class="agd${s===TODAY?' today':''}${isWork(s)?'':' off'}"><h4>${esc(fmt(s,{weekday:'long',day:'numeric',month:'long'}))}${cake(AG[id],s)}</h4>${isWork(s)?agHalf(id,s,'M')+agHalf(id,s,'A'):`<div class="muted aga" style="padding:12px">${esc(FER[s]||'Jour non ouvré')}</div>`}</section>`).join('')}</div>`,agSummary(id,days,true),'Résumé');
  }
  const y=cfg.annee,m=g.month,first=y+'-'+pad(m)+'-01',last=y+'-'+pad(m)+'-'+pad(new Date(y,m,0).getDate());
  const weeks=[];for(let w=monday(first);w<=last;w=addD(w,7))weeks.push(w);
  const all=[];weeks.forEach(w=>[0,1,2,3,4].forEach(i=>{const s=addD(w,i);if(s.slice(0,7)===first.slice(0,7))all.push(s)}));
  const mini=(s,dj)=>{const e=eff(id,s,dj);const c=e.x[0]?grpX(e.x).map(g=>chipG(g)).join(''):e.pI?`<span class="chip virt" style="background:${bg(INACT())}">${esc(INACT())}</span>`:'<span class="muted">·</span>';
    const l=!e.ab&&e.lieu&&e.lieu!==e.a.lieu?`<span class="lieu${e.lieuV?' virt':''}" style="background:${lieuBg(e.lieu)}">${lieuIco(e.lieu)}${esc(e.lieu)}</span>`:'';const inf=e.x.filter(z=>z.info).map(z=>z.info);return `<div class="mm"><span class="mk" title="${dj==='M'?'Matin':'Après-midi'}">${dji(dj,12)}</span>${c}${l}${inf.length?`<span class="mi">${esc(inf.join(' · '))}</span>`:''}</div>`};
  return emptyNote()+sideL(`<div class="wrap"><table class="agm"><thead><tr>${['Lundi','Mardi','Mercredi','Jeudi','Vendredi'].map(d=>`<th>${d}</th>`).join('')}</tr></thead><tbody>${weeks.map(w=>`<tr>${[0,1,2,3,4].map(i=>{const s=addD(w,i),inm=s.slice(0,7)===first.slice(0,7);
    return `<td class="${inm?'':'out'}${s===TODAY?' today':''}${isWork(s)?'':' fer'}" ${inm?`data-agweek="${w}" data-agd="${s}" tabindex="0" title="Voir la semaine"`:''}><div class="dn">${+s.slice(8)}${inm?cake(AG[id],s):''}${FER[s]&&inm?` <small>${esc(FER[s])}</small>`:''}</div>${inm&&isWork(s)?mini(s,'M')+mini(s,'A'):''}</td>`}).join('')}</tr>`).join('')}</tbody></table></div><p class="muted hint" style="margin-top:8px">Touche un jour pour voir sa semaine en détail.</p>`,agSummary(id,all,true),'Résumé');
};
V.agenda.ctl=()=>{const g=agState(),a=AG[g.id];
  const title=g.mode==='w'?`Semaine du ${fmt(g.week,{day:'numeric',month:'long'})} au ${fmt(addD(g.week,4),{day:'numeric',month:'long'})}`:`${MOIS[g.month-1]} ${cfg.annee}`;
  return `<h2>${esc(a?.nom||'')} <span class="muted" style="font-weight:600;font-size:.75em">· ${esc(title)}</span></h2>
  <div class="grp"><button class="btn${g.mode==='w'?' pri':''}" data-agmode="w">Semaine</button><button class="btn${g.mode==='m'?' pri':''}" data-agmode="m">Mois</button></div>
  <div class="grp"><button class="btn" data-agnav="-1" aria-label="Précédent">‹</button>${dnb('ag')}<button class="btn" data-agnav="1" aria-label="Suivant">›</button></div>
  <label>Agent<select id="agSel">${agents().map(x=>`<option value="${esc(x.id)}" ${x.id===g.id?'selected':''}>${esc(x.nom)}</option>`).join('')}</select></label>
  <button class="btn" id="agPrint" type="button">Imprimer</button>${canW?`<button type="button" class="btn rmb" data-rem="${esc(g.id)}">${svg('<circle cx="9" cy="7" r="4"/><path d="M3 21v-1a6 6 0 0 1 9-5.2M16 11l5 5M21 11l-5 5"/>',16)} Remplacements</button>`:''}
  <button class="btn" type="button" data-ics="${esc(g.id||'')}" title="Télécharger ce planning pour Outlook">${svg('<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4"/>',16)} Outlook</button>`};
document.addEventListener('click',e=>{
  const t=e.target.closest('[data-agmode],[data-agnav],[data-agweek],[data-agc],#agPrint');if(!t)return;const g=ui.ag;
  if(t.dataset.agmode){g.mode=t.dataset.agmode;if(g.mode==='m')g.month=+addD(g.week,2).slice(5,7);return render(true)}
  if(t.dataset.agnav!==undefined){const n=+t.dataset.agnav;if(g.mode==='w')g.week=n?addD(g.week,7*n):monday(defDay());else g.month=n?Math.min(12,Math.max(1,g.month+n)):+defDay().slice(5,7);return render(true)}
  if(t.dataset.agweek){g.week=t.dataset.agweek;g.mode='w';return render(true)}
  if(t.dataset.agc){const [a,s,dj]=t.dataset.agc.split('|');return openEd(a,s,dj)}
  if(t.id==='agPrint'){try{window.print()}catch{}}
});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches?.('[data-agc],[data-agweek]')){e.preventDefault();e.target.click()}});
document.addEventListener('change',e=>{if(e.target.id==='agSel'){ui.ag.id=e.target.value;render(true)}});

/* ---------- encoder une période ---------- */
const F=ui.f={ags:[],du:'',au:'',mom:'J',rep:'0',line:'1',code:'',info:'',lieu:'',mode:'keep'};
function targets(){
  const r=[];if(!F.du||!F.au||F.au<F.du)return r;
  const ags=F.ags.length?F.ags.map(id=>AG[id]).filter(Boolean):agents(false);
  const djs=F.mom==='J'?['M','A']:[F.mom];
  for(let s=F.du,g=0;s<=F.au&&g<400;s=addD(s,1),g++){
    if(!isWork(s)||+s.slice(0,4)!==cfg.annee)continue;
    if(F.rep!=='0'&&pd(s).getDay()!==+F.rep)continue;
    for(const a of ags)for(const dj of djs)r.push({a,s,dj});
  }
  return r;
}
function nextCell(c,a,erase){
  if(F.line==='T')return erase?null:c;
  const cur={l:c?.l||'',a:(c?.a||[]).map(x=>[x?.[0]||'',x?.[1]||''])};
  if(F.line==='L'){
    if(!erase&&F.mode==='keep'&&cur.l)return undefined;
    cur.l=erase?'':(F.lieu===a.lieu?'':F.lieu);
  }else{
    const i=+F.line-1;while(cur.a.length<=i)cur.a.push(['','']);
    if(!erase&&F.mode==='keep'&&cur.a[i][0])return undefined;
    cur.a[i]=erase?['','']:[F.code,F.info];
    while(cur.a.length&&!cur.a[cur.a.length-1][0])cur.a.pop();
  }
  return (!cur.l&&!cur.a.length)?null:cur;
}
function encForm(){
  const ab=info(F.code)?.abs;
  return `${roNote()}<div class="form" id="fForm">
  ${agPick('fa','Agent(s)',260)}
  <div class="row"><label>Du<input type="date" data-f="du" data-rng="s" value="${F.du}"></label><label>Au<input type="date" data-f="au" data-rng="e" value="${F.au}"><small>Le même jour pour une seule journée</small></label></div>
  <div class="row"><label>Moment<select data-f="mom">${[['J','Journée (matin et après-midi)'],['M','Matin'],['A','Après-midi']].map(([v,t])=>`<option value="${v}" ${F.mom===v?'selected':''}>${t}</option>`).join('')}</select></label>
  <label>Répétition<select data-f="rep">${[['0','Tous les jours ouvrés'],['1','Chaque lundi'],['2','Chaque mardi'],['3','Chaque mercredi'],['4','Chaque jeudi'],['5','Chaque vendredi']].map(([v,t])=>`<option value="${v}" ${F.rep===v?'selected':''}>${t}</option>`).join('')}</select></label></div>
  <div class="row"><label>Ligne<select data-f="line">${[['1','Activité 1'],['2','Activité 2'],['3','Activité 3'],['4','Activité 4'],['L','Lieu'],['T','Tout (pour effacer)']].map(([v,t])=>`<option value="${v}" ${F.line===v?'selected':''}>${t}</option>`).join('')}</select><small>Une absence va toujours sur Activité 1</small></label>
  <label>Si la case est déjà remplie<select data-f="mode"><option value="keep" ${F.mode==='keep'?'selected':''}>Ne pas toucher</option><option value="repl" ${F.mode==='repl'?'selected':''}>Remplacer</option></select></label></div>
  ${F.line==='L'?`<label>Lieu<select data-f="lieu"><option value="">—</option>${(cfg.lieux||[]).map(l=>`<option ${F.lieu===l.nom?'selected':''}>${esc(l.nom)}</option>`).join('')}</select></label>`:F.line==='T'?'':`<div class="row"><label>Code (activité ou absence)<input data-f="code" class="cb" role="combobox" aria-autocomplete="list" value="${esc(F.code)}" placeholder="ex. ACC, Congé…" autocomplete="off"><small>${F.code?esc(info(F.code)?.lib||'Code inconnu'):'&nbsp;'}${ab?' · absence':''}</small></label><label>Info<input data-f="info" value="${esc(F.info)}" placeholder="facultatif"></label></div>`}
  <div id="fRes" aria-live="polite"></div>
  <div class="dact"><button class="btn" id="fErase" ${canW?'':'disabled'}>Effacer cette ligne sur la période</button><button class="btn pri" id="fGo" ${canW?'':'disabled'}>Encoder</button></div>
  <div class="prog" id="fProg" hidden><i></i></div></div>`;
};
/* ---------- écran d'encodage au pinceau ---------- */
const PZ=ui.pz={scope:'w',brush:null,mode:'add',info:'',q:'',undo:[],busy:false,msg:''};
let RECENT=[];try{RECENT=JSON.parse(localStorage.getItem('cdm-recent')||'[]')}catch{}
function pzDays(){
  if(PZ.scope==='d')return [ui.day];
  if(PZ.scope==='w')return [0,1,2,3,4].map(i=>addD(ui.week,i));
  const y=cfg.annee,n=new Date(y,ui.month,0).getDate();return [...Array(n)].map((_,i)=>y+'-'+pad(ui.month)+'-'+pad(i+1)).filter(s=>{const w=pd(s).getDay();return w>0&&w<6});
}
function brushHtml(){const b=PZ.brush;
  if(!b)return '<span class="muted">Choisis un code, un lieu ou la gomme dans la palette.</span>';
  if(b.t==='erase')return `<span class="bz er">${svg('<path d="M20 20H8l-5-5 10-10 8 8-5 5"/><path d="M6 11l7 7"/>',18)} Gomme</span><span class="muted">vide les demi-journées</span>`;
  if(b.t==='lieu')return `<span class="lieu bz" style="background:${lieuBg(b.v)}">${lieuIco(b.v)}${esc(b.v)}</span><span class="muted">lieu de la demi-journée</span>`;
  const i=info(b.code);return `<span class="chip bz" style="background:${bg(b.code)}">${esc(b.code)}</span><span class="bl">${esc(i?.lib||'')}${i?.abs?' <span class="muted">(absence)</span>':''}</span>`}
/* favoris : liste de l'équipe (Paramètres, administrateur) + favoris personnels (étoile dans la palette, sur cet appareil) */
const SUIVI_DEF=["PERM", "TEL", "EI-ORI1-HPE", "ACC", "BACK-OFF", "ACC TEL", "EI-SCOL1", "INFO & CONSEIL-P", "Réunion CDM", "EI-ORI2-HPE", "DIVERS", "ANI.SCOL.", "EI-CREA2", "EI-CREA1", "AT-ORI SANTE", "RE PAR", "GT Doc/Veille", "PERM-CREA", "FORM", "EVENTS", "TEL-CREA", "Réunion OP", "MITI CONSEIL", "SI-METIERS", "ATELIER ORI", "Réunion ANI.SCOL.", "ORI LIGHT", "MITI AC", "EI-AT SANTE", "EI-ORI1", "EI-AT-ORI", "SI-PRES ODS-P", "Teambuilding", "EI-CREA3", "ANI.SCOL.ADM", "EI-ORI2", "OBS ATE", "Réunion travail", "Armée", "VISITE", "VEILLE", "PREPA COLL", "WEB", "EI-ORI-D1-HPE", "FMP", "Service Citoyen", "OBS INF", "SI-CESS", "DUO FOR JOB", "SI-CREA", "PERM-RES", "RDV MED", "MITI COURRIER", "ATELIER ORI-SUIVI", "SI-INFO COLL CREA", "ATELIER PRI", "ATELIER PRI-SUIVI", "Entret. Fonction.", "OBS ENT", "EI-CREA à distance", "EI-FORM1", "EI-FORM2", "TEL-RES", "EI-ORI-D1", "INFO & CONSEIL-D", "SI-EDUCAM", "SI-IESCA", "SI-SCLI", "SI-MIREC", "ATELIER CAPOR", "PREPA ANI.SCOL.", "ORI COUVIN", "WEB PL", "PREPA WEB", "DEFI TAL", "WEB ENS", "Constructiv", "EI-ORI-D2-HPE", "Réunion ADM", "SI-TRAVI", "OBS ANI.SCOL.", "EI-ORI-D2", "SI-Armée", "SI-INFO CREA", "RESERVE", "SI-FormTS", "EI-FORM3", "EI-FORM4", "WEB CREA"]; // codes utilisés dans le planning 2026
const suivis=src=>Array.isArray((src||cfg).suivis)?(src||cfg).suivis:SUIVI_DEF;
const isSuivi=(c,src)=>!!info(c)?.abs||suivis(src).includes(c);
const FAV_DEF=['PERM','TEL','EI-ORI1-HPE','ACC','ACC TEL','BACK-OFF','INFO & CONSEIL-P','EI-SCOL1','Réunion CDM','EI-ORI2-HPE','DIVERS','ANI.SCOL.']; // les plus utilisées dans le planning 2026
const favOk=c=>(CODE[c]&&!isOff(c))||ABS[c];
const favTeam=()=>(Array.isArray(cfg.favoris)?cfg.favoris:FAV_DEF).filter(favOk);
const MYFK=()=>'cdm-myfav:'+(me.email||'');
let MYFAV=null;const myFav=()=>{if(!MYFAV){try{MYFAV=JSON.parse(localStorage.getItem(MYFK())||'[]')}catch{MYFAV=[]}}return MYFAV};
function myFavToggle(c){const L=myFav(),i=L.indexOf(c);if(i>=0)L.splice(i,1);else L.push(c);try{localStorage.setItem(MYFK(),JSON.stringify(L))}catch{}return i<0}
const favMine=()=>{const T=new Set(favTeam());return myFav().filter(c=>favOk(c)&&!T.has(c))};
const favCodes=()=>[...favTeam(),...favMine()];
const isFav=c=>favTeam().includes(c)||myFav().includes(c);
const starSvg=on=>svg('<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"'+(on?' fill="currentColor"':'')+'/>',15);
function favBlock(){const T=favTeam(),M=favMine(),n=T.length;
  const b=(c,i)=>`<button type="button" class="pk${PZ.brush?.t==='code'&&PZ.brush.code===c?' on':''}${i>=n?' pmine':''}" data-pb="code|${esc(c)}" title="${esc(info(c)?.lib||'')}${i>=n?' · mon favori':''}${i<9?' · touche '+(i+1):''}"><span class="chip" style="background:${bg(c)};margin:0">${esc(c)}</span>${i<9?`<kbd class="kh">${i+1}</kbd>`:''}</button>`;
  return `<div class="pt pfh"><span>${starSvg(1)} Favoris</span>${canA?'<a href="#parametres" data-favgo="1" class="pfm">Modifier</a>':''}</div><div class="ptools"><button type="button" class="pk${PZ.brush?.t==='erase'?' on':''}" data-pb="erase|">${svg('<path d="M20 20H8l-5-5 10-10 8 8-5 5"/><path d="M6 11l7 7"/>',16)} Gomme</button>${T.map(b).join('')}</div>${M.length?`<div class="pt pfh2">Mes favoris</div><div class="ptools">${M.map((c,j)=>b(c,n+j)).join('')}</div>`:`<p class="pfhint">Touche l'étoile ${starSvg(0)} à côté d'une activité pour l'ajouter à tes favoris.</p>`}`}
function palList(){
  const q=norm(PZ.q).trim(),qw=q.split(/\s+/).filter(Boolean),m=c=>{if(!qw.length)return true;const W=norm(c.code+' '+c.lib+' '+(c.fam||'')).split(/[^a-z0-9]+/).filter(Boolean);return qw.every(x=>W.some(y=>y.startsWith(x)))};
  const on=(t,v)=>PZ.brush&&PZ.brush.t===t&&(PZ.brush.code===v||PZ.brush.v===v)?' on':'';
  const one=ui.q.length===1?ui.q[0]:null;
  const pc=c=>{const t=favTeam().includes(c.code),f=t||myFav().includes(c.code);return `<div class="pkw"><button type="button" class="pk${on('code',c.code)}${one&&!canDo(one,c.code)?' na':''}" data-pb="code|${esc(c.code)}" title="${esc(c.lib)}"><span class="chip" style="background:${bg(c.code)}">${esc(c.code)}</span><span class="pl">${esc(c.lib)}</span></button><button type="button" class="pkst${f?' on':''}" ${t?'disabled':''} data-myfav="${esc(c.code)}" aria-pressed="${f}" aria-label="${t?esc(c.code)+' : favori de l\'équipe':(f?'Retirer '+esc(c.code)+' de mes favoris':'Ajouter '+esc(c.code)+' à mes favoris')}" title="${t?'Favori de l\'équipe (modifiable par un administrateur dans les Paramètres)':f?'Retirer de mes favoris':'Ajouter à mes favoris'}">${starSvg(f)}</button></div>`};
  let h='';PZ.open=PZ.open||{rec:true,lieu:true};
  const LX=(cfg.lieux||[]).filter(l=>!qw.length||qw.every(x=>norm(l.nom+' lieu').split(/[^a-z0-9]+/).some(y=>y.startsWith(x))));
  if(LX.length)h+=`<details class="pgd plieu" data-pgk="lieu" ${q||PZ.open.lieu?'open':''}><summary class="ps">${svg('<path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',16)} Lieu<span class="preq">à préciser</span><span class="pgn">${LX.length}</span><span class="pgc">${svg('<path d="M6 9l6 6 6-6"/>',16)}</span></summary><p class="plh">Indique où se trouve l'agent s'il n'est pas à son lieu habituel. Le pinceau « lieu » change seulement le lieu de la demi-journée, sans toucher aux activités.</p><div class="ptools plx">${LX.map(l=>`<button type="button" class="pk${on('lieu',l.nom)}" data-pb="lieu|${esc(l.nom)}"><span class="lieu" style="background:${lieuBg(l.nom)}">${lieuIco(l.nom)}${esc(l.nom)}</span></button>`).join('')}</div></details>`;
  const grp=(k,title,L)=>{const op=q||PZ.open[k];return `<details class="pgd" data-pgk="${esc(k)}" ${op?'open':''}><summary class="ps">${title}<span class="pgn">${L.length}</span><span class="pgc">${svg('<path d="M6 9l6 6 6-6"/>',16)}</span></summary><div class="pg">${L.map(pc).join('')}</div></details>`};
  const rec=RECENT.filter(c=>info(c)&&!isOff(c)).map(c=>({code:c,lib:info(c).lib,fam:info(c).fam})).filter(m);
  if(rec.length&&!q)h+=grp('rec','Récents',rec);
  const ab=(cfg.absences||[]).map(a=>({code:a.nom,lib:'Absence',fam:'Absences'})).filter(m);
  if(ab.length)h+=grp('abs','Absences',ab);
  for(const f of (cfg.familles||[]).filter(f=>f.grp!=='A')){const L=ACT().filter(c=>c.fam===f.nom).filter(m);if(L.length)h+=grp('f:'+f.nom,`<span class="sw" style="background:${GRP[f.grp]?.[0]}"></span> ${esc(f.nom)}`,L)}
  const orph=ACT().filter(c=>!(cfg.familles||[]).some(f=>f.nom===c.fam)).filter(m);if(orph.length)h+=grp('autres','Autres',orph);
  if(h&&!q)h=`<div class="pgtools"><button type="button" data-pgall="1">Tout déplier</button><button type="button" data-pgall="0">Tout replier</button></div>`+h;
  return h||'<p class="muted" style="padding:8px">Aucun code ne correspond.</p>';
}
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-myfav]');if(!b||b.disabled)return;e.preventDefault();const c=b.dataset.myfav,added=myFavToggle(c);
  const sc=$('#palList')?.scrollTop;const pl=$('#palList');if(pl){pl.innerHTML=palList();pl.scrollTop=sc}const pf=$('#pzFav');if(pf)pf.innerHTML=favBlock();
  document.querySelector(`[data-myfav="${CSS.escape(c)}"]`)?.focus();pzMsg?.(added?`« ${c} » ajouté à tes favoris.`:`« ${c} » retiré de tes favoris.`)});
document.addEventListener('click',e=>{const a=e.target.closest?.('[data-favgo]');if(!a)return;e.preventDefault();ui.psOpen=ui.psOpen||{};ui.psOpen.activites=true;ui.favFocus=true;location.hash='parametres'});
document.addEventListener('toggle',e=>{const d=e.target;if(d.matches?.('details.pgd')&&!norm(PZ.q||'').trim()){PZ.open=PZ.open||{};PZ.open[d.dataset.pgk]=d.open}},true);
document.addEventListener('click',e=>{const b=e.target.closest('[data-pgall]');if(!b)return;const o=b.dataset.pgall==='1';PZ.open=PZ.open||{};document.querySelectorAll('details.pgd').forEach(d=>{d.open=o;PZ.open[d.dataset.pgk]=o})});
function pzGrid(){
  const days=pzDays(),ags=shown();
  const head=days.map(s=>`<th colspan="2" class="pdh${isWork(s)?'':' off'}" ${isWork(s)?`data-pday="${s}" title="Appliquer à toute l'équipe ce jour-là"`:''}>${esc(fmt(s,PZ.scope==='m'?{weekday:'short',day:'numeric'}:{weekday:'long',day:'numeric',month:'short'}))}${FER[s]?' · '+esc(FER[s]):''}</th>`).join('');
  const head2=days.map(s=>['M','A'].map(dj=>`<th class="pdh2${isWork(s)?'':' off'}" ${isWork(s)?`data-pcol="${s}|${dj}" title="Appliquer à toute l'équipe ce ${dj==='M'?'matin':'après-midi'}"`:''}>${dji(dj,13)} ${PZ.scope==='m'?'':dj==='M'?'Matin':'Ap.-midi'}</th>`).join('')).join('');
  const rows=ags.map(a=>`<tr><th class="ag prow" data-prow="${a.id}" title="Appliquer à ${esc(a.nom)} sur toute la période">${esc(a.nom)}</th>${days.map(s=>['M','A'].map(dj=>{
    if(!isWork(s))return '<td class="pc off"></td>';
    const e=eff(a.id,s,dj);return `<td class="pc${PZ.brush?.t==='code'&&!canDo(a.id,PZ.brush.code)?' na':''}" data-ag="${a.id}" data-d="${s}" data-dj="${dj}">${grpX(e.x).map(g=>chipG(g)).join('')}${e.pI?`<span class="chip virt" style="background:${bg(INACT())}">${esc(INACT())}</span>`:''}${!e.ab&&e.lieu&&e.lieu!==a.lieu?`<span class="lieu${e.lieuV?' virt':''}" style="background:${lieuBg(e.lieu)}">${lieuIco(e.lieu)}${esc(e.lieu)}</span>`:''}</td>`}).join('')).join('')}</tr>`).join('');
  return `<table class="g pzg ${PZ.scope}"><thead><tr><th class="ag">Agent</th>${head}</tr><tr><th class="ag"></th>${head2}</tr></thead><tbody>${rows}</tbody></table>`;
}
function pzTitle(){return PZ.scope==='d'?fmt(ui.day,{weekday:'long',day:'numeric',month:'long',year:'numeric'}):PZ.scope==='w'?`Semaine du ${fmt(ui.week,{day:'numeric',month:'long'})} au ${fmt(addD(ui.week,4),{day:'numeric',month:'long'})}`:`${MOIS[ui.month-1]} ${cfg.annee}`}
V.encoder=()=>{
  if(!canW)return roNote()+'<div class="empty">L\'encodage est réservé aux contributeurs et aux administrateurs.</div>';
  const seg=(k,t)=>`<button type="button" class="btn${PZ.scope===k?' pri':''}" data-pzs="${k}">${t}</button>`;
  return `<div class="pz">
  <aside class="pal" aria-label="Palette">
    <div class="psrch"><label for="palQ" class="pt" style="display:block;margin-bottom:4px">Rechercher une activité</label><input id="palQ" type="search" placeholder="Tape : entretien, atelier, tel, congé…" value="${esc(PZ.q)}" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="palSug" aria-autocomplete="list"><div id="palSug" class="psug" role="listbox" hidden></div></div>
    <div class="pbrush"><div class="pbh"><span class="pt">Pinceau</span><div id="pzBrush" class="pbv">${brushHtml()}</div></div>
     <input id="pzInfo" class="pinf2" value="${esc(PZ.info)}" placeholder="Info facultative : salle, partenaire…" aria-label="Info ajoutée (facultatif)" autocomplete="off">
     <div class="seg2" role="group" aria-label="Mode"><button type="button" data-pzm="add" class="${PZ.mode==='add'?'on':''}" title="Ajoute l'activité à ce qui est déjà dans la case">Ajouter</button><button type="button" data-pzm="rep" class="${PZ.mode==='rep'?'on':''}" title="Remplace tout le contenu de la case">Remplacer</button></div></div>
    <div class="pfav" id="pzFav">${favBlock()}</div>
    <div id="palList" class="plist">${palList()}</div>
  </aside>
  <section class="pmain">
    <div class="ptop"><div class="grp">${seg('d','Jour')}${seg('w','Semaine')}${seg('m','Mois')}</div>
     <div class="grp"><button class="btn" data-pzn="-1" aria-label="Précédent">‹</button>${dnb('pz')}<button class="btn" data-pzn="1" aria-label="Suivant">›</button></div>
     <b class="ptt">${esc(pzTitle())}</b>${agPick('q','Agents')}
     ${canW?`<button type="button" class="btn rmb" data-rem="">${svg('<circle cx="9" cy="7" r="4"/><path d="M3 21v-1a6 6 0 0 1 9-5.2M16 11l5 5M21 11l-5 5"/>',16)} Remplacements</button>`:''}<button type="button" class="btn" id="pzUndo" ${PZ.undo.length?'':'disabled'}>${svg('<path d="M9 14L4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>',16)} Annuler</button></div>
    <div id="pzMsg" class="pmsg" aria-live="polite">${esc(PZ.msg)||'Touche une case pour appliquer le pinceau · glisse avec la souris pour en peindre plusieurs · touche un jour, « Matin »/« Ap.-midi » ou un nom pour toute la ligne ou la colonne.'}</div>
    <div id="pzAl">${pzAlertsHtml()}</div>
    <div class="wrap pwrap" id="pgrid" style="--bc:${PZ.brush?.t==='code'?bg(PZ.brush.code):PZ.brush?.t==='lieu'?lieuBg(PZ.brush.v):'#f39008'}">${pzGrid()}</div>
  </section></div>
  <details class="rep" id="cwBox" ${CW.open?'open':''}><summary>${svg('<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',18)}&nbsp;Copier une semaine vers d'autres semaines</summary>${cwForm()}</details>
  <details class="rep"><summary>Encodage répétitif : une période, « chaque mardi »…</summary>${encForm()}</details>`;
};
V.encoder.ctl=()=>`<h2>Encoder le planning</h2><span class="muted" style="font-size:14px;max-width:560px">Choisis un code dans la palette, puis touche les demi-journées. Tout est enregistré aussitôt et visible par l'équipe.</span>`;
function pzSetBrush(b){PZ.brush=b;$('#pzBrush').innerHTML=brushHtml();$('#palList').innerHTML=palList();document.querySelectorAll('.ptools .pk').forEach(x=>x.classList.toggle('on',x.dataset.pb===(b.t==='erase'?'erase|':b.t==='lieu'?'lieu|'+b.v:'code|'+b.code)));
  pzRefresh();$('#pgrid').style.setProperty('--bc',b.t==='code'?bg(b.code):b.t==='lieu'?lieuBg(b.v):'#f39008')}
function pzNext(c,a){ // nouvelle valeur d'une demi-journée selon le pinceau ; undefined = inchangé
  const b=PZ.brush,cur={l:c?.l||'',a:(c?.a||[]).map(x=>[x?.[0]||'',x?.[1]||'']).filter(x=>x[0]),x:c?.x?1:0};
  if(b.t==='erase')return c?null:undefined;
  if(b.t==='lieu'){cur.l=b.v;return cur}
  const i=info(b.code),it=[b.code,PZ.info.trim()];
  if(i?.abs||PZ.mode==='rep'||(cur.a[0]&&info(cur.a[0][0])?.abs)){cur.a=[it];if(i?.abs)cur.l='';return cur}
  if(cur.a.length>=4)return undefined;
  cur.a.push(it);return cur;
}
async function pzApply(cells){
  if(!PZ.brush){pzMsg('Choisis d\'abord un code, un lieu ou la gomme dans la palette.',true);return}
  if(PZ.busy)return;
  const groups=new Map(),undo=[],na=new Set();let n=0,skip=0;
  for(const {ag,s,dj} of cells){
    if(!isWork(s)||!AG[ag])continue;
    if(PZ.brush.t==='code'&&!canDo(ag,PZ.brush.code)){na.add(AG[ag].nom);continue}
    const c=getCell(ag,s,dj),nc=pzNext(c,AG[ag]);if(nc===undefined){skip++;continue}
    const ym=s.slice(0,7),id=docId(ag,ym),k=s.slice(8)+dj;
    if(!groups.has(id))groups.set(id,{ag,ym,p:{}});
    groups.get(id).p[k]=nc;undo.push({ag,ym,k,prev:c?{l:c.l||'',a:c.a||[],x:c.x?1:0}:null});n++;
  }
  const naT=na.size?` ${PZ.brush.code} n'est pas attribué à : ${[...na].join(', ')}.`:'';
  if(!n){pzMsg(na.size?'Rien d\'encodé.'+naT:skip?'Rien à changer : ces cases sont pleines (4 activités au maximum).':'Aucune demi-journée ouvrée sélectionnée.',!!na.size);return}
  PZ.busy=true;pzMsg(`Enregistrement de ${n} demi-journée(s)…`);
  try{for(const g of groups.values())await saveCells(g.ag,g.ym,g.p);
    PZ.undo.push(undo);if(PZ.undo.length>30)PZ.undo.shift();$('#pzUndo').disabled=false;
    if(PZ.brush.t==='code'){RECENT=[PZ.brush.code,...RECENT.filter(x=>x!==PZ.brush.code)].slice(0,10);try{localStorage.setItem('cdm-recent',JSON.stringify(RECENT))}catch{}}
    pzMsg(`✓ ${n} demi-journée(s) enregistrée(s)${skip?` · ${skip} déjà pleine(s) (4 activités)`:''}.${naT}`);
  }catch{pzMsg('Une partie n\'a pas pu être enregistrée. Réessaie.',true)}
  PZ.busy=false;
}
async function pzUndo(){
  const u=PZ.undo.pop();if(!u)return;const groups=new Map();
  for(const {ag,ym,k,prev} of u){const id=docId(ag,ym);if(!groups.has(id))groups.set(id,{ag,ym,p:{}});groups.get(id).p[k]=prev}
  PZ.busy=true;pzMsg('Annulation…');try{for(const g of groups.values())await saveCells(g.ag,g.ym,g.p);pzMsg(`↶ Dernière action annulée (${u.length} demi-journée(s)).`)}catch{pzMsg('Annulation impossible.',true)}
  PZ.busy=false;$('#pzUndo').disabled=!PZ.undo.length;
}
function pzMsg(t,bad){PZ.msg=t;const m=$('#pzMsg');if(m){m.textContent=t;m.classList.toggle('bad',!!bad)}}
function pzRefresh(){const al=$('#pzAl');if(al)al.innerHTML=pzAlertsHtml();const g=$('#pgrid');if(g){const sl=g.scrollLeft,st=g.scrollTop;g.innerHTML=pzGrid();g.scrollLeft=sl;g.scrollTop=st}}




/* ---------- intitulés de colonnes figés ---------- */
function stickHead(){document.querySelectorAll('#body .wrap table thead').forEach(th=>{let top=0;[...th.rows].forEach(r=>{[...r.cells].forEach(c=>c.style.top=top+'px');top+=r.getBoundingClientRect().height})})}
let shT=0;const stickSoon=()=>{cancelAnimationFrame(shT);shT=requestAnimationFrame(stickHead)};
addEventListener('resize',stickSoon);
new MutationObserver(stickSoon).observe(document.getElementById('body')||document.body,{childList:true,subtree:true});
/* ---------- préférences mémorisées ---------- */
const PREF=(()=>{try{return JSON.parse(localStorage.getItem('cdm-pref')||'{}')}catch{return {}}})();
const savePref=()=>{try{localStorage.setItem('cdm-pref',JSON.stringify(PREF))}catch{}};
const navGrp=k=>k==='planif'||k==='parametres'||k==='validation'||k==='atraiter'?'a':k==='encoder'||k==='remplacements'||k==='historique'?'c':k==='aide'?'h':'l';
const visR=k=>k==='atraiter'?!!(cfg&&canA):k==='demandes'?!!(cfg&&myAgent()):k==='validation'?!!(cfg&&isVal()):k==='parametres'||k==='planif'?canA:k==='encoder'||k==='historique'||k==='remplacements'?canW:true;
let prefDone=false;
function prefLoad(){if(prefDone||!cfg)return;prefDone=true;
  if(PREF.eq)ui.eq=PREF.eq;if(PREF.agMode)ui.ag.mode=PREF.agMode;if(PREF.agId&&AG[PREF.agId])ui.ag.id=PREF.agId;
  if(Array.isArray(PREF.q))ui.q=PREF.q.filter(id=>AG[id]);if(PREF.pzScope)PZ.scope=PREF.pzScope;
  if(PREF.dOpen)ui.dOpen=PREF.dOpen;if(PREF.psOpen)ui.psOpen=PREF.psOpen;if(PREF.palOpen)PZ.open=PREF.palOpen;}
function prefSave(){if(!prefDone)return;Object.assign(PREF,{psOpen:ui.psOpen,last:route,eq:ui.eq,agMode:ui.ag.mode,agId:ui.ag.id,q:ui.q,pzScope:PZ.scope,dOpen:ui.dOpen,palOpen:PZ.open});savePref()}
function applyDisp(){const r=document.documentElement;r.dataset.dens=PREF.dens||'comf';r.style.setProperty('--zm',PREF.zm||1)}
applyDisp();
/* ---------- recherche rapide ---------- */
const MOISN=['janvier','fevrier','mars','avril','mai','juin','juillet','aout','septembre','octobre','novembre','decembre'];
const JOURSN=['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi'];
function qsDate(q){const t=norm(q).trim(),y=cfg.annee;let m;
  if(/^(aujourd|auj)/.test(t))return TODAY;if(/^demain/.test(t))return addD(TODAY,1);if(/^hier/.test(t))return addD(TODAY,-1);
  if((m=t.match(/^(\d{1,2})[\/.\-](\d{1,2})(?:[\/.\-](\d{2,4}))?$/))){const yy=m[3]?(m[3].length===2?'20'+m[3]:m[3]):y;return `${yy}-${pad(+m[2])}-${pad(+m[1])}`}
  if((m=t.match(/^(\d{1,2})\s+([a-z]{3,})/))){const i=MOISN.findIndex(x=>x.startsWith(m[2]));if(i>=0)return `${y}-${pad(i+1)}-${pad(+m[1])}`}
  const j=JOURSN.findIndex(x=>t.length>=3&&x.startsWith(t));if(j>=0){let d=TODAY;for(let k=0;k<7;k++){if(pd(d).getDay()===j)return d;d=addD(d,1)}}
  return null}
function qsItems(q){const w=norm(q).split(/[^a-z0-9]+/).filter(Boolean),R=[];
  const hit=t=>w.length&&w.every(x=>norm(t).split(/[^a-z0-9]+/).some(y=>y.startsWith(x)));
  const d=qsDate(q);if(d&&!isNaN(pd(d))){R.push({ico:ICO.aujourdhui,t:fmt(d,{weekday:'long',day:'numeric',month:'long',year:'numeric'}),s:'Voir le planning de ce jour',go:()=>{ui.day=d;ui.af='';location.hash='aujourdhui';render(true)}});
    R.push({ico:ICO.accueil,t:'Dispatch du '+fmt(d,{day:'numeric',month:'long'}),s:'Accueil · dispatch',go:()=>{ui.day=d;location.hash='accueil';render(true)}})}
  if(!w.length)return R;
  for(const a of agents())if(hit(a.nom))R.push({ico:ICO.agenda,t:a.nom,s:'Agenda de l\'agent',go:()=>{ui.ag.id=a.id;location.hash='agenda';render(true)}});
  for(const [k,t] of ROUTES)if(visR(k)&&hit(t))R.push({ico:ICO[k],t,s:'Aller à la page',go:()=>{location.hash=k}});
  for(const c of [...(cfg.codes||[]).map(c=>({v:c.code,l:c.lib})),...(cfg.absences||[]).map(a=>({v:a.nom,l:'Absence'}))])if(hit(c.v+' '+c.l))R.push({chip:c.v,t:c.l,s:'Où dans l\'équipe cette semaine',go:()=>{ui.it={k:'code',v:c.v};location.hash='equipe';render(true)}});
  for(const l of cfg.lieux||[])if(hit(l.nom+' lieu'))R.push({lieu:l.nom,t:'Lieu '+l.nom,s:'Qui y est cette semaine',go:()=>{ui.it={k:'lieu',v:l.nom};location.hash='equipe';render(true)}});
  return R.slice(0,14)}
let QS=[],qsI=0;
function qsRender(){const q=$('#qsIn').value;QS=qsItems(q);qsI=Math.min(qsI,Math.max(0,QS.length-1));
  $('#qsRes').innerHTML=QS.length?QS.map((r,i)=>`<button type="button" class="qso${i===qsI?' on':''}" role="option" aria-selected="${i===qsI}" data-qs="${i}">${r.chip?`<span class="chip" style="background:${bg(r.chip)}">${esc(r.chip)}</span>`:r.lieu?`<span class="lieu" style="background:${lieuBg(r.lieu)}">${lieuIco(r.lieu)}${esc(r.lieu)}</span>`:svg(r.ico,18)}<span class="qst"><b>${esc(r.t)}</b><small>${esc(r.s)}</small></span></button>`).join(''):`<p class="muted" style="padding:12px;margin:0">${q.trim()?'Aucun résultat.':'Tape un nom, un code, un lieu ou une date.'}</p>`}
function qsOpen(){if(!cfg||!loggedIn)return;const d=$('#qsDlg');if(d.open)return;$('#qsIn').value='';qsI=0;qsRender();d.showModal();$('#qsIn').focus()}
function qsGo(i){const r=QS[i];if(!r)return;$('#qsDlg').close();r.go()}
$('#qsBtn').addEventListener('click',qsOpen);
$('#qsIn').addEventListener('input',()=>{qsI=0;qsRender()});
$('#qsIn').addEventListener('keydown',e=>{if(e.key==='ArrowDown'){e.preventDefault();qsI=Math.min(QS.length-1,qsI+1);qsRender()}else if(e.key==='ArrowUp'){e.preventDefault();qsI=Math.max(0,qsI-1);qsRender()}else if(e.key==='Enter'){e.preventDefault();qsGo(qsI)}else if(e.key==='Escape'){e.preventDefault();$('#qsDlg').close()}});
$('#qsRes').addEventListener('click',e=>{const b=e.target.closest('[data-qs]');if(b)qsGo(+b.dataset.qs)});
$('#qsDlg').addEventListener('click',e=>{if(e.target.id==='qsDlg')$('#qsDlg').close()});
/* ---------- sélecteur de date (le même partout) ---------- */
const DP={o:null,P:[]};
const DPWD=['Lun','Mar','Mer','Jeu','Ven','Sam','Dim'];
const ICAL='<rect x="3" y="4.5" width="18" height="16.5" rx="2.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/>';
const dpEnd=s=>{const d=pd(s);return iso(new Date(d.getFullYear(),d.getMonth()+1,0))};
const dpM=(s,n)=>{const d=pd(s);return iso(new Date(d.getFullYear(),d.getMonth()+n,1))};
function dpPres(o){
  const T=TODAY,ok=s=>(!o.min||s>=o.min)&&(!o.max||s<=o.max),mon=monday(T),m1=T.slice(0,8)+'01';
  let P=[];
  if(o.mode==='d')P=[{t:"Aujourd'hui",a:T},{t:'Demain',a:addD(T,1)},{t:'Lundi prochain',a:addD(mon,7)},{t:'Dans 2 semaines',a:addD(T,14)}];
  if(o.mode==='r')P=[{t:"Aujourd'hui",a:T,b:T},{t:'Cette semaine',a:mon,b:addD(mon,4)},{t:'Semaine prochaine',a:addD(mon,7),b:addD(mon,11)},{t:'Semaine précédente',a:addD(mon,-7),b:addD(mon,-3)},{t:'Ce mois-ci',a:m1,b:dpEnd(m1)},{t:'Mois prochain',a:dpM(T,1),b:dpEnd(dpM(T,1))},{t:'14 prochains jours',a:T,b:addD(T,13)}];
  if(o.mode==='w')P=[{t:'Cette semaine',a:mon},{t:'Semaine prochaine',a:addD(mon,7)},{t:'Semaine précédente',a:addD(mon,-7)}];
  if(o.mode==='m')P=[{t:'Ce mois-ci',a:m1},{t:'Mois prochain',a:dpM(T,1)},{t:'Mois précédent',a:dpM(T,-1)}];
  P=P.filter(p=>o.mode==='w'?ok(addD(p.a,4)):o.mode==='m'?ok(dpEnd(p.a)):ok(p.a)&&(!p.b||ok(p.b)));
  const y=(o.min||o.max||'').slice(0,4),nw=(s,k)=>{let g=0;while(o.work&&!isWork(s)&&g++<15)s=addD(s,k);return s};
  if(o.min&&T<o.min&&y){const a=nw(o.min,1);P.unshift(o.mode==='m'?{t:'Janvier '+y,a:o.min}:o.mode==='w'?{t:'1re semaine de '+y,a:monday(a)}:o.mode==='r'?{t:'1re semaine de '+y,a:o.min,b:addD(monday(a),4)}:{t:'Début '+y,a})}
  if(o.max&&T>o.max&&y){const a=nw(o.max,-1);P.unshift(o.mode==='m'?{t:'Décembre '+y,a:o.max.slice(0,8)+'01'}:o.mode==='w'?{t:'Dernière semaine de '+y,a:monday(a)}:o.mode==='r'?{t:'Dernière semaine de '+y,a:monday(a),b:o.max}:{t:'Fin '+y,a})}
  const seen=new Set();return P.filter(p=>{const k=p.a+'|'+(p.b||'');if(seen.has(k))return false;seen.add(k);return true});
}
const dpWk=s=>{try{return isWork(s)}catch{const g=pd(s).getDay();return g>0&&g<6}};
function dpDays(){
  const o=DP.o,y=o.vy,m=o.vm,first=`${y}-${pad(m)}-01`,last=dpEnd(first),lead=(pd(first).getDay()+6)%7;
  const A=o.a,B=o.mode==='w'&&A?addD(A,4):o.mode==='r'?o.b:'',rng=A&&B&&A!==B;
  const pm=dpEnd(dpM(first,-1)),nm=dpM(first,1);
  const nv=(k,n,dis,l)=>`<button type="button" data-dpn="${k}:${n}" aria-label="${l}" ${dis?'disabled':''}>${n<0?'‹':'›'}</button>`;
  let h=`<div class="dph"><div class="nv">${nv('m',-1,o.min&&pm<o.min,'Mois précédent')}<b>${MOIS[m-1]}</b>${nv('m',1,o.max&&nm>o.max,'Mois suivant')}</div><div class="nv">${nv('y',-1,o.min&&`${y-1}-12-31`<o.min,'Année précédente')}<b>${y}</b>${nv('y',1,o.max&&`${y+1}-01-01`>o.max,'Année suivante')}</div></div><div class="dpg" role="grid">${DPWD.map(w=>`<div class="wd">${w}</div>`).join('')}${'<div></div>'.repeat(lead)}`;
  for(let s=first;s<=last;s=addD(s,1)){
    const wk=dpWk(s),dis=(o.min&&s<o.min)||(o.max&&s>o.max)||(o.work&&!wk);
    let c=[];if(!wk)c.push('we');if(FER[s])c.push('fe');if(s===TODAY)c.push('tod');
    let sel=false;
    if(rng){if(s===A){c.push('s');sel=true}else if(s===B){c.push('e');sel=true}else if(s>A&&s<B)c.push('in')}
    else if(A&&s===A){c.push('one');sel=true}
    const tt=fmt(s,{weekday:'long',day:'numeric',month:'long',year:'numeric'})+(FER[s]?' — '+FER[s]:'')+(s===TODAY?' (aujourd\'hui)':'');
    h+=`<button type="button" data-dpd="${s}" class="${c.join(' ')}" title="${esc(tt)}" aria-label="${esc(tt)}" aria-pressed="${sel}" ${dis?'disabled':''}><span>${+s.slice(8)}</span></button>`;
  }
  return h+'</div>';
}
function dpMonths(){
  const o=DP.o,y=o.vy;
  const nv=(n,dis,l)=>`<button type="button" data-dpn="y:${n}" aria-label="${l}" ${dis?'disabled':''}>${n<0?'‹':'›'}</button>`;
  let h=`<div class="dph"><span></span><div class="nv">${nv(-1,o.min&&`${y-1}-12-31`<o.min,'Année précédente')}<b>${y}</b>${nv(1,o.max&&`${y+1}-01-01`>o.max,'Année suivante')}</div><span></span></div><div class="dpg dpm">`;
  for(let i=1;i<=12;i++){const s=`${y}-${pad(i)}-01`,dis=(o.min&&dpEnd(s)<o.min)||(o.max&&s>o.max),on=o.a&&o.a.slice(0,7)===s.slice(0,7);
    h+=`<button type="button" data-dpd="${s}" class="${on?'one':''}${TODAY.slice(0,7)===s.slice(0,7)?' tod':''}" aria-pressed="${!!on}" ${dis?'disabled':''}>${MOIS[i-1]}</button>`}
  return h+'</div>';
}
function dpSum(){const o=DP.o;if(!o.a)return 'Aucune sélection';return o.mode==='w'?`Semaine du ${fmt(o.a,{day:'numeric',month:'long'})} au ${fmt(addD(o.a,4),{day:'numeric',month:'long',year:'numeric'})}`:`${MOIS[+o.a.slice(5,7)-1]} ${o.a.slice(0,4)}`}
function dpDraw(){
  const o=DP.o,d=$('#dpDlg'),P=DP.P=dpPres(o);
  const pp=P.map((p,i)=>`<button type="button" data-dpp="${i}" class="${p.a===o.a&&(p.b||'')===(o.mode==='r'?o.b:'')?'on':''}">${esc(p.t)}</button>`).join('');
  const cal=o.mode==='m'?dpMonths():dpDays();
  const inner=d.querySelector('.dpi');
  if(inner&&inner.dataset.mode===o.mode){
    d.querySelector('.dpp').innerHTML=pp;d.querySelector('.dpcal').innerHTML=cal;
    const sm=d.querySelector('.dpsum');if(sm)sm.textContent=dpSum();
    d.querySelectorAll('[data-dpi]').forEach(i=>{if(i!==document.activeElement)i.value=o[i.dataset.dpi]||''});
    d.querySelector('.dpok').disabled=!o.a;return}
  const mm=`${o.min?`min="${o.min}"`:''} ${o.max?`max="${o.max}"`:''}`;
  const fld=o.mode==='r'?`<div class="dpf"><label>Du<input type="date" data-nodp data-dpi="a" value="${o.a}" ${mm}></label><label>Au<input type="date" data-nodp data-dpi="b" value="${o.b}" ${mm}></label></div>`
    :o.mode==='d'?`<div class="dpf one"><label>Date<input type="date" data-nodp data-dpi="a" value="${o.a}" ${mm}></label></div>`
    :`<div class="dpsum">${esc(dpSum())}</div>`;
  const T={d:'Choisir une date',r:'Choisir une période',w:'Choisir une semaine',m:'Choisir un mois'}[o.mode];
  d.innerHTML=`<div class="dpi" data-mode="${o.mode}"><h3>${esc(o.title||T)}</h3><div class="dpp">${pp}</div>${fld}<div class="dpcal">${cal}</div><div class="dpft"><button type="button" class="btn dpno" data-dpx="0">Annuler</button><button type="button" class="btn dpok" data-dpx="1" ${o.a?'':'disabled'}>${o.mode==='r'?'Appliquer la période':o.mode==='w'?'Appliquer la semaine':o.mode==='m'?'Appliquer le mois':'Appliquer la date'}</button></div></div>`;
}
function dpView(s){if(s){DP.o.vy=+s.slice(0,4);DP.o.vm=+s.slice(5,7)}}
function dpPlace(){
  const d=$('#dpDlg'),o=DP.o;if(!d||!d.open)return;
  const W=innerWidth,H=innerHeight,w=d.offsetWidth,h=d.offsetHeight,r=o.anchor?.isConnected?o.anchor.getBoundingClientRect():null;let x,y;
  if(!r||W<560){x=(W-w)/2;y=Math.max(8,(H-h)/2)}
  else{x=Math.min(Math.max(8,r.left),W-w-8);y=r.bottom+6;if(y+h>H-8)y=r.top-h-6>=8?r.top-h-6:Math.max(8,H-h-8)}
  d.style.left=Math.round(x)+'px';d.style.top=Math.round(y)+'px';
}
function dpFocus(sel){const d=$('#dpDlg');(sel&&d.querySelector(sel))?.focus()}
function dpWire(d){
  d.addEventListener('click',e=>{
    const o=DP.o;if(e.target===d){d.close();return}
    const t=e.target.closest('button');if(!t||t.disabled)return;
    if(t.dataset.dpx!==undefined){
      if(t.dataset.dpx==='1'&&o.a){let a=o.a,b=o.b;if(o.mode==='r'){if(!b)b=a;if(b<a)[a,b]=[b,a]}d.close();o.apply(a,b)}else d.close();return}
    if(t.dataset.dpn){const [k,n]=t.dataset.dpn.split(':');if(k==='y')o.vy+=+n;else{o.vm+=+n;if(o.vm<1){o.vm=12;o.vy--}if(o.vm>12){o.vm=1;o.vy++}}
      dpDraw();const b=d.querySelector(`[data-dpn="${t.dataset.dpn}"]`);(b&&!b.disabled?b:d.querySelector('.dpg button:not(:disabled)'))?.focus();return}
    if(t.dataset.dpp!==undefined){const p=DP.P[+t.dataset.dpp];if(!p)return;o.a=p.a;o.b=p.b||'';dpView(p.a);dpDraw();dpFocus('.dpok');return}
    if(t.dataset.dpd){const s=t.dataset.dpd;
      if(o.mode==='r'){if(!o.a||o.b){o.a=s;o.b=''}else if(s<o.a){o.b=o.a;o.a=s}else o.b=s}
      else if(o.mode==='w')o.a=monday(s);else o.a=s;
      dpDraw();dpFocus(`[data-dpd="${s}"]`)}
  });
  d.addEventListener('dblclick',e=>{if(DP.o.mode!=='r'&&e.target.closest('[data-dpd]'))d.querySelector('.dpok:not(:disabled)')?.click()});
  d.addEventListener('change',e=>{const i=e.target.closest('[data-dpi]');if(!i)return;const o=DP.o,v=i.value;
    if(v&&((o.min&&v<o.min)||(o.max&&v>o.max))){flash('Date hors de la période possible.',true);i.value=o[i.dataset.dpi]||'';return}
    o[i.dataset.dpi]=v;if(v)dpView(v);dpDraw()});
  d.addEventListener('keydown',e=>{
    if(e.key==='Enter'&&e.target.closest('[data-dpi]')){e.preventDefault();e.target.dispatchEvent(new Event('change',{bubbles:true}));d.querySelector('.dpok:not(:disabled)')?.click();return}
    const t=e.target.closest?.('[data-dpd]');if(!t)return;const o=DP.o;
    const k=o.mode==='m'?{ArrowLeft:-1,ArrowRight:1,ArrowUp:-3,ArrowDown:3}[e.key]:{ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}[e.key];
    if(!k)return;e.preventDefault();
    const s=o.mode==='m'?dpM(t.dataset.dpd,k):addD(t.dataset.dpd,k);
    if((o.min&&(o.mode==='m'?dpEnd(s):s)<o.min)||(o.max&&s>o.max))return;
    dpView(s);dpDraw();const b=d.querySelector(`[data-dpd="${s}"]`);if(b&&!b.disabled)b.focus();else d.querySelector('.dpg button:not(:disabled)')?.focus()
  });
  addEventListener('resize',()=>dpPlace());
}
function dpOpen(o){
  DP.o=o;o.a=o.a||'';o.b=o.b||'';if(o.mode==='w'&&o.a)o.a=monday(o.a);if(o.mode==='m'&&o.a)o.a=o.a.slice(0,8)+'01';
  dpView(o.a||o.b||(o.min&&TODAY<o.min?o.min:o.max&&TODAY>o.max?o.max:TODAY));
  let d=$('#dpDlg');if(!d){d=document.createElement('dialog');d.id='dpDlg';d.setAttribute('aria-label','Choisir une date');document.body.append(d);dpWire(d)}
  d.innerHTML='';dpDraw();
  if(!d.open)d.showModal();
  dpPlace();
  const f=d.querySelector('.dpg button.one:not(:disabled),.dpg button.s:not(:disabled),.dpg button.tod:not(:disabled)')||d.querySelector('.dpg button:not(:disabled)');f?.focus();
}
/* champs de date : ouvrent le sélecteur commun */
const DPS='input[type=date]:not([data-nodp])';
function dpSelOf(i){if(i.id)return '#'+CSS.escape(i.id);return 'input[type=date]'+Object.entries(i.dataset).map(([k,v])=>`[data-${k.replace(/[A-Z]/g,c=>'-'+c.toLowerCase())}="${CSS.escape(v)}"]`).join('')}
function dpPut(i,sel,v){if(!i.isConnected)i=document.querySelector(sel);if(!i||i.value===v)return;i.value=v;i.dispatchEvent(new Event('input',{bubbles:true}));i.dispatchEvent(new Event('change',{bubbles:true}))}
function dpMate(x,want){for(let p=x.parentElement;p&&p!==document.body;p=p.parentElement){const m=[...p.querySelectorAll(`input[type=date][data-rng="${want}"]`)].find(y=>y!==x);if(m)return m}return null}
function dpInput(i){
  if(i.disabled||i.readOnly)return;
  let s=null,e=null;if(i.dataset.rng==='s'){s=i;e=dpMate(i,'e')}else if(i.dataset.rng==='e'){e=i;s=dpMate(i,'s')}
  if(s&&e){const ss=dpSelOf(s),se=dpSelOf(e);
    dpOpen({mode:'r',a:s.value,b:e.value,min:s.min||e.min||'',max:e.max||s.max||'',anchor:i,title:i.dataset.dpt,apply:(a,b)=>{dpPut(s,ss,a);dpPut(e,se,b)}});
    if(i===e&&s.value&&!e.value){/* rien */}return}
  const sel=dpSelOf(i);
  dpOpen({mode:i.dataset.dpm==='w'?'w':'d',a:i.value,min:i.min||'',max:i.max||'',anchor:i,title:i.dataset.dpt,apply:a=>dpPut(i,sel,a)});
}
document.addEventListener('mousedown',e=>{const i=e.target.closest?.(DPS);if(i&&!i.disabled&&!i.readOnly)e.preventDefault()},true);
document.addEventListener('click',e=>{const i=e.target.closest?.(DPS);if(!i||i.disabled||i.readOnly)return;e.preventDefault();dpInput(i)},true);
document.addEventListener('keydown',e=>{const i=e.target;if(!i.matches?.(DPS))return;if(e.key===' '||e.key==='Enter'||e.key==='F4'||(e.altKey&&e.key==='ArrowDown')){e.preventDefault();e.stopPropagation();dpInput(i)}},true);
/* boutons de navigation ‹ [date] › */
function dnCfg(k){
  const y=cfg?.annee,g=ui.ag,M=n=>y+'-'+pad(n)+'-01';if(!y)return null;
  switch(k){
    case 'mj':return{mode:'d',a:ui.mj||defDay(),set:a=>{ui.mj=a;render(true)}};
    case 'day':return{mode:'d',a:ui.day,set:a=>{ui.day=a;render(true)}};
    case 'week':return{mode:'w',a:ui.week,set:a=>{ui.week=monday(a);ui.wday=null;render(true)}};
    case 'month':return{mode:'m',a:M(ui.month),set:a=>{ui.month=+a.slice(5,7);render(true)}};
    case 'ag':return g.mode==='w'?{mode:'w',a:g.week,set:a=>{g.week=monday(a);render(true)}}:{mode:'m',a:M(g.month),set:a=>{g.month=+a.slice(5,7);render(true)}};
    case 'pz':return PZ.scope==='d'?{mode:'d',a:ui.day,set:a=>{ui.day=a;ui.week=monday(a);body()}}:PZ.scope==='w'?{mode:'w',a:ui.week,set:a=>{ui.week=monday(a);body()}}:{mode:'m',a:M(ui.month),set:a=>{ui.month=+a.slice(5,7);body()}};
  }return null}
function dnb(k){
  const c=dnCfg(k);if(!c)return '';const a=c.mode==='w'?monday(c.a):c.a;
  const l=c.mode==='d'?fmt(a,{weekday:'short',day:'numeric',month:'short',year:'numeric'}):c.mode==='w'?(a.slice(5,7)===addD(a,4).slice(5,7)?`Sem. du ${+a.slice(8)} au ${fmt(addD(a,4),{day:'numeric',month:'short'})}`:`Sem. du ${fmt(a,{day:'numeric',month:'short'})} au ${fmt(addD(a,4),{day:'numeric',month:'short'})}`):`${MOIS[+a.slice(5,7)-1]} ${a.slice(0,4)}`;
  return `<button type="button" class="btn dnb" data-dnb="${k}" aria-haspopup="dialog" title="${c.mode==='w'?'Choisir une semaine':c.mode==='m'?'Choisir un mois':'Choisir une date'}">${svg(ICAL,16)}<span>${esc(l)}</span>${svg('<path d="M6 9l6 6 6-6"/>',14)}</button>`;
}
/* bouton « Aujourd'hui » à côté de chaque navigation ‹ [date] › */
function dnTodayHTML(k){
  const c=dnCfg(k);if(!c)return '';const y=String(cfg.annee),inY=TODAY.slice(0,4)===y,td=defDay();
  if(!inY){const t=`Nous sommes le ${fmt(TODAY,{weekday:'long',day:'numeric',month:'long',year:'numeric'})}. Ce planning est celui de ${y} : il commence le ${fmt(td,{weekday:'long',day:'numeric',month:'long'})}.`;
    return `<span class="dntd dnout" title="${esc(t)}">${svg(ICAL,14)} Aujourd'hui : ${esc(fmt(TODAY,{day:'numeric',month:'short',year:'numeric'}))} <small>· planning ${esc(y)}</small></span>`}
  const cur=c.mode==='w'?monday(c.a):c.mode==='m'?c.a.slice(0,7):c.a,want=c.mode==='w'?monday(td):c.mode==='m'?td.slice(0,7):td;
  if(cur===want)return `<span class="dntd dnon">${svg('<path d="M5 12l5 5 9-10"/>',14)} Aujourd'hui</span>`;
  return `<button type="button" class="btn dntd dngo" data-dntd="${k}" title="Revenir à aujourd'hui (${esc(fmt(td,{weekday:'long',day:'numeric',month:'long'}))}) · touche T">${svg(ICAL,15)} Aujourd'hui</button>`}
function dnTodayMount(){document.querySelectorAll('#view .grp').forEach(g=>{const b=g.querySelector(':scope>[data-dnb]');if(!b)return;const html=dnTodayHTML(b.dataset.dnb),n=g.nextElementSibling,old=n?.classList.contains('dntd')?n:null;if(old&&old.dataset.sig===html)return;old?.remove();if(!html)return;const t=document.createElement('template');t.innerHTML=html;const el=t.content.firstElementChild;el.dataset.sig=html;g.after(el)})}
new MutationObserver(()=>{cancelAnimationFrame(dnTodayMount.r);dnTodayMount.r=requestAnimationFrame(dnTodayMount)}).observe(document.getElementById('view')||document.body,{childList:true,subtree:true});
document.addEventListener('click',e=>{const b=e.target.closest('[data-dntd]');if(!b)return;const c=dnCfg(b.dataset.dntd);if(!c)return;const td=defDay();c.set(c.mode==='m'?td.slice(0,8)+'01':td)});
document.addEventListener('click',e=>{const b=e.target.closest('[data-dnb]');if(!b)return;const c=dnCfg(b.dataset.dnb);if(!c)return;const y=cfg.annee;
  dpOpen({mode:c.mode,a:c.a,min:y+'-01-01',max:y+'-12-31',work:c.mode==='d',anchor:b,apply:a=>c.set(a)})});
/* ---------- raccourcis clavier ---------- */
function navStep(n){const v=$('#view');if(!v)return false;const b=v.querySelector(n<0?'[aria-label*="récédent" i]':'[aria-label*="uivant" i]');if(b&&!b.disabled){b.click();return true}return false}
function navToday(){const b=$('#view')?.querySelector('[data-dnb]');if(!b)return false;const c=dnCfg(b.dataset.dnb);if(!c)return false;c.set(c.mode==='m'?defDay().slice(0,8)+'01':defDay());return true}
document.addEventListener('keydown',e=>{
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();qsOpen();return}
  const t=e.target;if(t.closest?.('input,textarea,select,[contenteditable]')||document.querySelector('dialog[open]')||!loggedIn||!cfg)return;
  if(!$('#tour').hidden)return;
  if(e.key==='/'){e.preventDefault();qsOpen();return}
  if(e.key==='?'){$('#kbDlg').showModal();return}
  if(route==='encoder'&&canW){
    if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();pzUndo();return}
    if(e.ctrlKey||e.metaKey||e.altKey)return;
    if(/^[1-9]$/.test(e.key)){const c=favCodes()[+e.key-1];if(c){pzSetBrush({t:'code',code:c});pzMsg(`Pinceau : ${c}`)}return}
    if(e.key==='0'||e.key.toLowerCase()==='g'){pzSetBrush({t:'erase'});pzMsg('Pinceau : gomme');return}
    if(e.key.toLowerCase()==='a'||e.key.toLowerCase()==='r'){$(`[data-pzm="${e.key.toLowerCase()==='a'?'add':'rep'}"]`)?.click();return}}
  if(e.ctrlKey||e.metaKey||e.altKey)return;
  if(e.key==='ArrowLeft'&&navStep(-1))e.preventDefault();
  else if(e.key==='ArrowRight'&&navStep(1))e.preventDefault();
  else if(e.key.toLowerCase()==='t')navToday();
});
document.addEventListener('click',e=>{if(e.target.id==='kbClose')$('#kbDlg').close();if(e.target.closest('#aKb')){$('#kbDlg').showModal()}});
/* ---------- glisser du doigt (téléphone) ---------- */
let sw=null;
document.addEventListener('touchstart',e=>{if(!['majournee','aujourdhui','accueil','agenda'].includes(route)||e.touches.length!==1||e.target.closest('.wrap,input,select,dialog,#side'))return sw=null;sw={x:e.touches[0].clientX,y:e.touches[0].clientY,t:Date.now()}},{passive:true});
document.addEventListener('touchend',e=>{if(!sw)return;const dx=e.changedTouches[0].clientX-sw.x,dy=e.changedTouches[0].clientY-sw.y,dt=Date.now()-sw.t;sw=null;if(Math.abs(dx)>70&&Math.abs(dy)<50&&dt<700)navStep(dx<0?1:-1)},{passive:true});
/* ---------- barre du bas (téléphone) ---------- */
function bnav(rt){const it=[['majournee','Ma journée'],['aujourdhui',"Aujourd'hui"],['equipe','Équipe'],['accueil','Dispatch']].filter(([k])=>k!=='majournee'||myAgent());
  $('#bnav').innerHTML=it.map(([k,t])=>`<a href="#${k}" ${k===rt?'aria-current="page"':''}>${svg(ICO[k],22)}<span>${t}</span></a>`).join('')+`<button type="button" data-bmenu>${svg('<path d="M4 7h16M4 12h16M4 17h16"/>',22)}<span>Menu</span></button>`}
document.addEventListener('click',e=>{if(e.target.closest('[data-bmenu]'))$('#burger').click()});
/* ---------- visite guidée ---------- */
function tourSteps(){const S=[
  {sel:'#nav a[href="#majournee"],#bnav a[href="#majournee"]',t:'Ma journée',x:'Ta page d\'accueil : où tu es et ce que tu fais aujourd\'hui, demain et cette semaine. Les changements faits par tes collègues y apparaissent aussi.'},
  {sel:'#nav,#bnav',t:'Le menu',x:'Toutes les vues de l\'équipe : la journée, l\'agenda de l\'équipe, l\'agenda d\'un agent, le dispatch de l\'accueil, le tableau de bord et le bilan. Les chiffres, codes et lieux sont cliquables pour filtrer.'},
  {sel:'#qsBtn',t:'Recherche rapide',x:'Tape un nom, un code (TEL, EI-ORI1…), un lieu ou une date (« 12 mars », « demain ») pour y aller directement. Raccourci : Ctrl + K.'},
  {sel:'#thSw',t:'Clair ou sombre',x:'Le soleil pour le thème clair, la lune pour le thème sombre.'},
  {sel:'#aChip',t:'Ton compte',x:'Ton horaire type, ton planning dans Outlook, la taille de l\'affichage, la page d\'accueil, les raccourcis clavier et l\'aide.'}];
  if(canW)S.push({sel:'#nav a[href="#remplacements"]',t:'Remplacements',x:'Un collègue est indisponible ? Indique qui et quand : l\'app retrouve ses activités et propose qui peut les reprendre.'});
  if(canW)S.push({sel:'#nav a[href="#encoder"]',t:'Encoder le planning',x:'Choisis un code (pinceau), puis touche ou glisse sur les demi-journées. Copie une semaine entière, et surveille les alertes « À vérifier ».'},
    {sel:'#nav a[href="#historique"]',t:'Historique',x:'Qui a changé quoi et quand, avec « Rétablir » pour revenir en arrière.'});
  if(canA)S.push({sel:'#nav a[href="#parametres"]',t:'Paramètres',x:'Agents, horaires types, codes, couverture minimale des permanences, accès et sauvegarde.'});
  S.push({sel:'#nav a[href="#aide"],#bnav [data-bmenu]',t:'Besoin d\'aide ?',x:'Le mode d\'emploi complet est dans « Aide ». Tu peux revoir cette visite depuis le menu de ton compte.'});
  return S}
let TS=[],ti=0;
const tVis=el=>{if(!el)return false;const r=el.getBoundingClientRect();return r.width>0&&r.height>0&&r.right>0&&r.left<innerWidth&&r.bottom>0&&r.top<innerHeight&&getComputedStyle(el).visibility!=='hidden'};
function tourOpen(){document.querySelectorAll('dialog[open]').forEach(d=>d.close());$('#aMenu')&&($('#aMenu').hidden=true);TS=tourSteps().map(x=>({...x,el:[...document.querySelectorAll(x.sel)].find(tVis)})).filter(x=>x.el);if(!TS.length)return;ti=0;$('#tour').hidden=false;tourShow()}
function tourShow(){const x=TS[ti],r=x.el.getBoundingClientRect(),T=$('#tour'),sp=T.querySelector('.tspot'),bu=T.querySelector('.tbub');
  const pad2=6;Object.assign(sp.style,{left:r.left-pad2+'px',top:r.top-pad2+'px',width:r.width+pad2*2+'px',height:Math.min(r.height,innerHeight-r.top-12)+pad2*2+'px'});
  T.querySelector('.tstep').textContent=`${ti+1} / ${TS.length}`;T.querySelector('h4').textContent=x.t;T.querySelector('.ttxt').textContent=x.x;
  $('#tPrev').disabled=!ti;$('#tNext').textContent=ti===TS.length-1?'Terminer':'Suivant';
  const bw=Math.min(340,innerWidth-24);bu.style.width=bw+'px';
  const bh=bu.offsetHeight,W=innerWidth,H=innerHeight,G=14,M=10,cx=(r.left+r.right)/2,cy=(r.top+Math.min(r.bottom,H))/2;
  const obs=[...document.querySelectorAll('h1,h2,#view h3')].filter(h=>!h.closest('#tour')&&!x.el.contains(h)&&tVis(h)).map(h=>h.getBoundingClientRect());
  const ov=(L,T)=>obs.reduce((n,o)=>n+Math.max(0,Math.min(L+bw,o.right)-Math.max(L,o.left))*Math.max(0,Math.min(T+bh,o.bottom)-Math.max(T,o.top)),0);
  const cl=(v,a,b)=>Math.max(a,Math.min(v,b));
  const C=[];
  const vert=(L,side)=>{if(L<M||L+bw>W-M)return;for(let T=cl(cy-bh+24,M,H-bh-M);T<=cl(cy-24,M,H-bh-M);T+=8)C.push({L,T,side})};
  const horz=(T,side)=>{if(T<M||T+bh>H-M)return;for(let L=cl(cx-bw+24,M,W-bw-M);L<=cl(cx-24,M,W-bw-M);L+=8)C.push({L,T,side})};
  vert(r.right+G,'r');horz(r.bottom+G,'b');horz(r.top-G-bh,'t');vert(r.left-G-bw,'l');
  const ord={r:0,b:1,t:2,l:3};
  let best=C.map(c=>({...c,o:ov(c.L,c.T)})).sort((p,q)=>p.o-q.o||ord[p.side]-ord[q.side]||(p.side==='r'||p.side==='l'?Math.abs(p.T+bh/2-cy)-Math.abs(q.T+bh/2-cy):Math.abs(p.L+bw/2-cx)-Math.abs(q.L+bw/2-cx)))[0];
  if(!best)best={L:cl(cx-bw/2,M,W-bw-M),T:cl(r.bottom+G,M,H-bh-M),side:''};
  Object.assign(bu.style,{left:best.L+'px',top:best.T+'px'});
  if(best.side){bu.dataset.side=best.side;bu.style.setProperty('--ax',cl(cx-best.L,18,bw-18)+'px');bu.style.setProperty('--ay',cl(cy-best.T,18,bh-18)+'px')}
  $('#tNext').focus()}
function tourEnd(){$('#tour').hidden=true;PREF.tour=PREF.tour||{};PREF.tour[me.role]=1;savePref()}
document.addEventListener('click',e=>{const id=e.target.id;
  if(id==='tNext'){if(ti<TS.length-1){ti++;tourShow()}else tourEnd()}
  if(id==='tPrev'&&ti>0){ti--;tourShow()}
  if(id==='tSkip')tourEnd();
  if(e.target.closest('#aTour,[data-tour]')){e.preventDefault();setTimeout(tourOpen,50)}});
document.addEventListener('keydown',e=>{if($('#tour').hidden)return;if(e.key==='Escape')tourEnd();if(e.key==='ArrowRight')$('#tNext').click();if(e.key==='ArrowLeft')$('#tPrev').click()});
addEventListener('resize',()=>{if(!$('#tour').hidden)tourShow()});
function tourMaybe(){if(PREF.tour?.[me.role]||!cfg)return;setTimeout(()=>{if($('#tour').hidden&&!document.querySelector('dialog[open]'))tourOpen()},900)}
/* ---------- réglages d'affichage (menu du compte) ---------- */
document.addEventListener('click',e=>{const b=e.target.closest('[data-dens],[data-zm],[data-home]');if(!b)return;
  if(b.dataset.dens)PREF.dens=b.dataset.dens;
  if(b.dataset.zm){const z=Math.round(Math.min(1.3,Math.max(.8,(PREF.zm||1)+(+b.dataset.zm||0)))*10)/10;PREF.zm=b.dataset.zm==='0'?1:z}
  if(b.dataset.home)PREF.home=b.dataset.home;
  savePref();applyDisp();dispSync()});
function dispSync(){document.querySelectorAll('[data-dens]').forEach(x=>x.classList.toggle('on',(PREF.dens||'comf')===x.dataset.dens));
  document.querySelectorAll('[data-home]').forEach(x=>x.classList.toggle('on',(PREF.home||'mj')===x.dataset.home));
  const z=$('#zmV');if(z)z.textContent=Math.round((PREF.zm||1)*100)+' %'}
/* ---------- journal des modifications ---------- */
const JR={ok:null,rows:[],days:30,loading:false,err:''};
let SEEN=(()=>{try{return localStorage.getItem('cdm-seen')||''}catch{return ''}})();
const whoName=em=>{if(!em)return 'inconnu';if(em===me.email)return 'toi';const a=(cfg?.agents||[]).find(x=>x.email&&x.email.trim().toLowerCase()===em);if(a)return a.nom;const p=em.split('@')[0].split(/[._-]+/)[0]||em;return p.charAt(0).toUpperCase()+p.slice(1)};
const cellTxt=c=>{if(!c)return '';const x=acts(c);return (x.map(z=>z.code).join(' + ')||'')+(c.l?(x.length?' · ':'')+c.l:'')};
const cellChips=c=>{if(!c||(!acts(c).length&&!c.l))return '<span class="muted">vide</span>';return grpX(acts(c)).map(g=>chipG(g)).join('')+(c.l?` <span class="lieu" style="background:${lieuBg(c.l)}">${lieuIco(c.l)}${esc(c.l)}</span>`:'')};
async function jrLoad(){if(!sb||JR.loading)return;JR.loading=true;
  const since=new Date(Date.now()-JR.days*864e5).toISOString();
  if(DEMO){JR.ok=true;JR.err='';JR.rows=[];JR.loading=false;return}
  try{const {data,error}=await sb.from('journal').select('*').gte('at',since).order('at',{ascending:false}).limit(3000);
    if(error)throw error;JR.ok=true;JR.err='';JR.rows=(data||[]).sort((a,b)=>a.at<b.at?1:-1)}
  catch(e){JR.ok=false;JR.err=e?.message||String(e)}
  JR.loading=false;chgIndex();if(['historique','majournee'].includes(route))body();else chgApply()}
let jrT=0;const jrSoon=()=>{clearTimeout(jrT);jrT=setTimeout(jrLoad,2500)};
/* changements depuis la dernière visite */
let CHG=new Map();
function chgIndex(){CHG=new Map();if(!JR.ok)return;const since=SEEN||new Date(Date.now()-7*864e5).toISOString();
  for(const r of JR.rows){if(r.at<=since||r.email===me.email)continue;
    for(const k in r.changes||{}){const s=r.mois+'-'+k.slice(0,2),dj=k[2],key=r.agent+'|'+s+'|'+dj;if(!CHG.has(key))CHG.set(key,{at:r.at,email:r.email,...r.changes[k],ag:r.agent,s,dj})}}}
function chgSeen(){SEEN=new Date().toISOString();try{localStorage.setItem('cdm-seen',SEEN)}catch{}chgIndex();if(route==='majournee')body();else{document.querySelectorAll('.chg').forEach(x=>x.classList.remove('chg'));$('#chgBar')?.remove()}}
function chgApply(){const b=$('#body');if(!b||!CHG.size||!['aujourdhui','equipe','agenda'].includes(route))return;
  let n=0;b.querySelectorAll('[data-ag][data-d][data-dj]').forEach(td=>{const c=CHG.get(td.dataset.ag+'|'+td.dataset.d+'|'+td.dataset.dj);if(c){td.classList.add('chg');td.title=`Modifié par ${whoName(c.email)} le ${new Date(c.at).toLocaleString('fr-BE',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})} (avant : ${cellTxt(c.o)||'vide'})`;n++}});
  b.querySelectorAll('[data-agc]').forEach(h=>{const c=CHG.get(h.dataset.agc);if(c){h.classList.add('chg');n++}});
  if(n&&!$('#chgBar')){const d=document.createElement('div');d.id='chgBar';d.className='chgbar';d.innerHTML=`<span class="chgdot"></span><b>${n}</b> demi-journée(s) modifiée(s) par des collègues depuis ta dernière visite (point orange).${canW?' <a href="#historique">Voir l\'historique</a>':''}<button type="button" class="btn" data-chgseen>J'ai vu</button>`;b.prepend(d)}}
document.addEventListener('click',e=>{if(e.target.closest('[data-chgseen]'))chgSeen()});
function mjChanges(a){if(!JR.ok)return '';const L=[...CHG.values()].filter(c=>c.ag===a.id).sort((x,y)=>x.s<y.s?-1:x.s>y.s?1:x.dj<y.dj?1:-1);
  const others=[...CHG.values()].filter(c=>c.ag!==a.id).length;
  if(!L.length&&!others)return '';
  return `<section class="mjchg"><h4><span class="chgdot"></span> Depuis ta dernière visite</h4>
   ${L.length?`<ul>${L.slice(0,12).map(c=>`<li><button type="button" class="lnk" data-mjd="${c.s}">${esc(fmt(c.s,{weekday:'short',day:'numeric',month:'short'}))} ${dji(c.dj,12)}</button> <span class="chgo">${cellChips(c.o)}</span> → ${cellChips(c.n)} <small class="muted">par ${esc(whoName(c.email))}</small></li>`).join('')}</ul>`:'<p class="muted" style="margin:0">Rien n\'a changé dans ton planning.</p>'}
   <div class="mjchgf">${others?`<span class="muted">${others} autre(s) changement(s) dans l'équipe${canW?' · <a href="#historique">historique</a>':''}.</span>`:''}<button type="button" class="btn" data-chgseen>J'ai vu</button></div></section>`}
/* vue Historique */
ui.hi={ag:'',who:''};
V.historique=()=>{if(DEMO)return '<div class="empty">L\'historique n\'est pas tenu dans l\'espace DEMO : tes essais ne sont notés nulle part. Pour annuler un essai, utilise « Annuler » dans l\'écran Encoder, ou « Recommencer la démo » en haut.</div>';
  if(JR.ok===null){jrLoad();return '<div class="empty">Chargement de l\'historique…</div>'}
  if(JR.ok===false)return `<div class="note"><b>L'historique n'est pas encore activé.</b><br>${canA?'Dans Supabase → SQL Editor, exécute une fois le fichier <b>journal-setup.sql</b> (fourni avec l\'app), puis recharge la page.':'Demande à l\'administrateur de l\'activer.'}<br><small class="muted">${esc(JR.err)}</small></div>`;
  const F=ui.hi,rows=JR.rows.filter(r=>(!F.ag||r.agent===F.ag)&&(!F.who||r.email===F.who));
  if(!rows.length)return `<div class="empty">Aucune modification ${F.ag||F.who?'pour ce filtre ':''}sur les ${JR.days} derniers jours.</div>`;
  let h='',day='';
  for(const r of rows.slice(0,300)){const d=r.at.slice(0,10);if(d!==day){day=d;h+=`<h4 class="hid">${esc(new Date(r.at).toLocaleDateString('fr-BE',{weekday:'long',day:'numeric',month:'long'}))}${canW?` <button type="button" class="hsday" data-hsday="${d}">Sélectionner ce jour</button>`:''}</h4>`}
    const K=Object.keys(r.changes||{}).sort();const a=AG[r.agent];
    h+=`<div class="hie${HS.has(String(r.id))?' hsel':''}"><div class="hih">${canW?`<input type="checkbox" class="hsc" data-hsel="${r.id}" data-hday="${d}" ${HS.has(String(r.id))?'checked':''} aria-label="Sélectionner cette modification">`:''}<span class="hit2">${esc(new Date(r.at).toLocaleTimeString('fr-BE',{hour:'2-digit',minute:'2-digit'}))}</span>${r.email===me.email?'<b>Tu</b> as modifié':`<b>${esc(whoName(r.email))}</b> a modifié`} le planning de <b>${esc(a?.nom||r.agent)}</b> <span class="muted">(${K.length} demi-journée${K.length>1?'s':''})</span>${canW?`<button type="button" class="btn sm" data-hrest="${r.id}" title="Remettre ces demi-journées comme avant ce changement">↶ Rétablir</button>`:''}</div>
    <ul>${K.slice(0,8).map(k=>{const c=r.changes[k],s=r.mois+'-'+k.slice(0,2);return `<li><span class="hidt">${esc(fmt(s,{weekday:'short',day:'numeric',month:'short'}))} ${dji(k[2],12)}</span><span class="chgo">${cellChips(c.o)}</span><span class="muted">→</span>${cellChips(c.n)}</li>`}).join('')}${K.length>8?`<li class="muted">… et ${K.length-8} autre(s)</li>`:''}</ul></div>`}
  const shown=rows.slice(0,300).map(r=>String(r.id)),nSel=shown.filter(i=>HS.has(i)).length;
  return `<p class="muted hint">Chaque enregistrement du planning est noté ici : qui, quand, avant → après. « Rétablir » remet les demi-journées comme avant, si personne ne les a modifiées depuis.${canW?' Pour annuler plusieurs modifications d\'un coup (des essais, par exemple), coche-les puis « Rétablir la sélection ».':''}</p>
  ${canW?`<div class="hsbar${nSel?' on':''}"><span>${nSel?`<b>${nSel}</b> modification${nSel>1?'s':''} sélectionnée${nSel>1?'s':''}`:'Aucune modification sélectionnée'}</span><button type="button" class="btn sm" data-hsall>Tout sélectionner (${shown.length})</button>${nSel?`<button type="button" class="btn sm" data-hsnone>Tout désélectionner</button><button type="button" class="btn sm pri" data-hsgo>↶ Rétablir la sélection</button>`:''}</div>`:''}${h}${rows.length>300?'<p class="muted">Seules les 300 dernières modifications sont affichées : filtre par agent ou par personne.</p>':''}`;
};
V.historique.ctl=()=>{const who=[...new Set(JR.rows.map(r=>r.email))].filter(Boolean);
  return `<h2>Historique des modifications</h2><label>Agent<select id="hiAg"><option value="">Tous</option>${agents(true).map(a=>`<option value="${esc(a.id)}" ${ui.hi.ag===a.id?'selected':''}>${esc(a.nom)}</option>`).join('')}</select></label>
  <label>Modifié par<select id="hiWho"><option value="">Tout le monde</option>${who.map(w=>`<option value="${esc(w)}" ${ui.hi.who===w?'selected':''}>${esc(whoName(w))}</option>`).join('')}</select></label>
  <label>Période<select id="hiDays">${[7,30,90,365].map(d=>`<option value="${d}" ${JR.days===d?'selected':''}>${d===365?'1 an':d+' jours'}</option>`).join('')}</select></label><button type="button" class="btn" data-hirel>Actualiser</button>`};
document.addEventListener('change',e=>{const t=e.target;if(t.id==='hiAg'){ui.hi.ag=t.value;body()}if(t.id==='hiWho'){ui.hi.who=t.value;body()}if(t.id==='hiDays'){JR.days=+t.value;JR.ok=null;body();jrLoad()}});
document.addEventListener('click',async e=>{
  if(e.target.closest('[data-hirel]')){JR.ok=null;body();jrLoad();return}
  const b=e.target.closest('[data-hrest]');if(!b||!canW)return;
  const r=JR.rows.find(x=>String(x.id)===b.dataset.hrest);if(!r)return;
  const patch={},conf=[];for(const k in r.changes){const cur=plan.get(docId(r.agent,r.mois))?.cells?.[k]||null,c=r.changes[k];
    if(JSON.stringify(cellTxt(cur))!==JSON.stringify(cellTxt(c.n)))conf.push(k);else patch[k]=c.o||null}
  if(!Object.keys(patch).length){flash('Rien à rétablir : ces demi-journées ont été modifiées depuis.',true);return}
  const pick=await hrConfirm(r,patch,conf);if(!pick)return;
  for(const k of Object.keys(patch))if(!pick.includes(k))delete patch[k];
  b.disabled=true;
  try{await saveCells(r.agent,r.mois,patch);flash(`${Object.keys(patch).length} demi-journée(s) rétablie(s)${conf.length?` · ${conf.length} ignorée(s) car modifiée(s) depuis`:''}.`);jrSoon()}catch{b.disabled=false}
});

/* Historique : sélection multiple et rétablissement groupé */
const HS=new Set();
function hsRows(){const F=ui.hi;return JR.rows.filter(r=>(!F.ag||r.agent===F.ag)&&(!F.who||r.email===F.who)).slice(0,300)}
document.addEventListener('change',e=>{const c=e.target.closest?.('[data-hsel]');if(!c)return;c.checked?HS.add(c.dataset.hsel):HS.delete(c.dataset.hsel);hsKeep()});
function hsKeep(){const y=scrollY;body();scrollTo(0,y)}
document.addEventListener('click',async e=>{
  if(route!=='historique')return;
  const dy=e.target.closest('[data-hsday]');if(dy){const L=hsRows().filter(r=>r.at.slice(0,10)===dy.dataset.hsday).map(r=>String(r.id));const all=L.every(i=>HS.has(i));L.forEach(i=>all?HS.delete(i):HS.add(i));return hsKeep()}
  if(e.target.closest('[data-hsall]')){hsRows().forEach(r=>HS.add(String(r.id)));return hsKeep()}
  if(e.target.closest('[data-hsnone]')){HS.clear();return hsKeep()}
  if(!e.target.closest('[data-hsgo]')||!canW)return;
  const sel=JR.rows.filter(r=>HS.has(String(r.id))).sort((x,y)=>x.at<y.at?1:x.at>y.at?-1:(+y.id)-(+x.id));
  // du plus récent au plus ancien : chaque demi-journée revient à son état d'avant la plus ancienne modification choisie
  const sim=new Map(),G=new Map();let conf=0,tot=0;
  for(const r of sel)for(const k in r.changes||{}){const id=r.agent+'|'+r.mois+'|'+k,c=r.changes[k];
    const cur=sim.has(id)?sim.get(id):(plan.get(docId(r.agent,r.mois))?.cells?.[k]||null);
    if(JSON.stringify(cellTxt(cur))!==JSON.stringify(cellTxt(c.n))){conf++;continue}
    sim.set(id,c.o||null);const g=r.agent+'|'+r.mois;if(!G.has(g))G.set(g,{ag:r.agent,ym:r.mois,p:{}});G.get(g).p[k]=c.o||null}
  G.forEach(g=>tot+=Object.keys(g.p).length);
  if(!tot){flash('Rien à rétablir : ces demi-journées ont été modifiées depuis.',true);return}
  const byAg={};G.forEach(g=>byAg[g.ag]=(byAg[g.ag]||0)+Object.keys(g.p).length);
  if(!await hsConfirm(sel.length,tot,conf,byAg))return;
  const b=e.target.closest('[data-hsgo]');b.disabled=true;b.textContent='Rétablissement…';
  let ok=0;try{for(const g of G.values()){await saveCells(g.ag,g.ym,g.p);ok+=Object.keys(g.p).length}
    HS.clear();flash(`${ok} demi-journée(s) rétablie(s)${conf?` · ${conf} ignorée(s) car modifiée(s) depuis`:''}.`);jrSoon()}
  catch{flash(`Rétablissement interrompu après ${ok} demi-journée(s). Réessaie.`,true);b.disabled=false}
});
function hsConfirm(n,tot,conf,byAg){return new Promise(ok=>{
  let d=$('#hrDlg');if(!d){d=document.createElement('dialog');d.id='hrDlg';d.className='hrdlg';document.body.append(d)}
  const L=Object.entries(byAg).sort((a,b)=>b[1]-a[1]);
  d.innerHTML=`<h3>Rétablir ${n} modification${n>1?'s':''} ?</h3>
   <p><b>${tot}</b> demi-journée${tot>1?'s':''} reviendront à leur état d'avant ces modifications :</p>
   <ul class="hrl">${L.map(([ag,k])=>`<li><b>${esc(AG[ag]?.nom||ag)}</b><span class="muted">${k} demi-journée${k>1?'s':''}</span></li>`).join('')}</ul>
   ${conf?`<p class="note">${conf} demi-journée(s) ont été modifiée(s) depuis par une autre modification non sélectionnée : elles ne seront pas touchées.</p>`:''}
   <p class="muted" style="font-size:13px">Ce rétablissement sera lui-même noté dans l'Historique.</p>
   <div class="hrb"><button type="button" class="btn" value="0">Annuler</button><button type="button" class="btn pri" value="1">↶ Rétablir ${tot} demi-journée${tot>1?'s':''}</button></div>`;
  const done=v=>{d.close();ok(v)};
  d.querySelectorAll('.hrb button').forEach(x=>x.onclick=()=>done(x.value==='1'));
  d.oncancel=e=>{e.preventDefault();done(false)};d.onclick=e=>{if(e.target===d)done(false)};
  d.showModal();d.querySelector('.hrb button').focus()})}

/* confirmation avant « Rétablir » */
function hrConfirm(r,patch,conf){return new Promise(ok=>{
  let d=$('#hrDlg');if(!d){d=document.createElement('dialog');d.id='hrDlg';d.className='hrdlg';document.body.append(d)}
  const K=Object.keys(patch).sort((x,y)=>x.slice(0,2)!==y.slice(0,2)?(x<y?-1:1):(x[2]==='M'?-1:1)),a=AG[r.agent],cur=k=>plan.get(docId(r.agent,r.mois))?.cells?.[k]||null;
  d.innerHTML=`<h3>Rétablir ce changement ?</h3>
   <p>Le planning de <b>${esc(a?.nom||r.agent)}</b> va revenir à son état d'avant la modification faite par <b>${esc(whoName(r.email))}</b> le ${esc(new Date(r.at).toLocaleString('fr-BE',{weekday:'long',day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'}))}.</p>
   ${K.length>1?`<label class="hrall"><input type="checkbox" data-hrall checked> Tout (${K.length})</label>`:''}
   <ul class="hrl">${K.map(k=>{const s=r.mois+'-'+k.slice(0,2);return `<li><label><input type="checkbox" data-hrk="${esc(k)}" checked><span class="hidt">${esc(fmt(s,{weekday:'short',day:'numeric',month:'short'}))} ${dji(k[2],12)} ${k[2]==='M'?'matin':'après-midi'}</span><span class="hrn">${cellChips(cur(k))||'<span class="muted">vide</span>'}</span><span class="muted">deviendra</span><span>${cellChips(patch[k])||'<span class="muted">vide</span>'}</span></label></li>`}).join('')}</ul>
   ${K.length>1?'<p class="muted" style="font-size:13px;margin:0">Décoche les demi-journées à laisser telles quelles.</p>':''}
   ${conf.length?`<p class="note">${conf.length} demi-journée(s) ont été modifiée(s) depuis : elles ne seront pas touchées.</p>`:''}
   <p class="muted" style="font-size:13px">Tu pourras annuler ce rétablissement depuis l'Historique (il y sera noté comme un nouveau changement).</p>
   <div class="hrb"><button type="button" class="btn" value="0">Annuler</button><button type="button" class="btn pri" value="1"></button></div>`;
  const go=d.querySelector('.hrb button[value="1"]'),boxes=[...d.querySelectorAll('[data-hrk]')],all=d.querySelector('[data-hrall]');
  const sync=()=>{const n=boxes.filter(x=>x.checked).length;go.disabled=!n;go.textContent=n?`↶ Rétablir ${n} demi-journée${n>1?'s':''}`:'Rien de coché';if(all){all.checked=n===boxes.length;all.indeterminate=n>0&&n<boxes.length}
    boxes.forEach(x=>x.closest('li').classList.toggle('off',!x.checked))};
  boxes.forEach(x=>x.onchange=sync);if(all)all.onchange=()=>{boxes.forEach(x=>x.checked=all.checked);sync()};sync();
  const done=v=>{d.close();ok(v)};
  d.querySelector('.hrb button[value="0"]').onclick=()=>done(null);
  go.onclick=()=>done(boxes.filter(x=>x.checked).map(x=>x.dataset.hrk));
  d.oncancel=e=>{e.preventDefault();done(null)};
  d.onclick=e=>{if(e.target===d)done(null)};
  d.showModal();d.querySelector('.hrb button').focus();
})}

/* ---------- absence imprévue : réattribution des activités ---------- */
const REM={ag:null,d1:null,m1:'M',d2:null,m2:'A',mot:'',rows:[],sel:{},done:null,undo:null,txt:''};
const isBO=c=>info(c)?.fam==='Back-office & divers';
const noRepl=c=>['Back-office & divers','Réunions','Formation & observation'].includes(info(c)?.fam);
function remHalves(){const L=[];if(!REM.d1||!REM.d2)return L;
  for(let s=REM.d1;s<=REM.d2;s=addD(s,1)){if(!isWork(s))continue;for(const dj of ['M','A']){
    if(s===REM.d1&&REM.m1==='A'&&dj==='M')continue;if(s===REM.d2&&REM.m2==='M'&&dj==='A')continue;L.push({s,dj})}}return L}
let HAB=null;function habit(code,ag){if(!HAB){HAB={};for(const e of ENT){if(e.abs)continue;(HAB[e.code]=HAB[e.code]||{})[e.ag]=(HAB[e.code][e.ag]||0)+1}}return HAB[code]?.[ag]||0}
function remCands(s,dj,code,load,cnt={}){const L=[];
  for(const a of agents()){if(a.id===REM.ag||!canDo(a.id,code))continue;const e=eff(a.id,s,dj);if(e.ab||e.pI)continue;
    const n=load[a.id+s+dj]||0,bo=e.x.length&&e.x.every(x=>isBO(x.code));
    const st=n?'pris':!e.x.length?'libre':bo?'bo':'occ';
    L.push({a,e,st,h:habit(code,a.id),k:cnt[a.id]||0,tadW:e.lieu==='TAD'&&isOnSite(code)})}
  const rk={libre:0,bo:1,pris:2,occ:3};
  return L.sort((x,y)=>rk[x.st]-rk[y.st]||x.tadW-y.tadW||(y.h>0)-(x.h>0)||x.k-y.k||y.h-x.h||x.a.nom.localeCompare(y.a.nom,'fr'))}
function remBuild(){HAB=null;REM.rows=[];REM.sel={};const load={},cnt={};
  if(!REM.ag||!REM.d1||!REM.d2||REM.d2<REM.d1)return;
  for(const {s,dj} of remHalves()){const e=eff(REM.ag,s,dj);if(e.ab)continue;
    e.x.forEach((x,i)=>{const id=`${s}|${dj}|${i}`,c=remCands(s,dj,x.code,load,cnt),best=c.find(z=>(z.st==='libre'||z.st==='bo')&&!z.tadW);
      REM.rows.push({id,s,dj,x,lieu:e.lieu,cands:c});
      if(best&&!noRepl(x.code)){REM.sel[id]=best.a.id;load[best.a.id+s+dj]=1;cnt[best.a.id]=(cnt[best.a.id]||0)+1}else REM.sel[id]=''})}}
function remLabel(z){const t={libre:'libre',bo:'back-office (sera remplacé)',pris:'déjà un remplacement proposé',occ:'occupé·e : '+grpX(z.e.x).map(g=>g.code).join(', ')}[z.st];
  return `${z.a.nom} — ${t} · ${z.e.lieu||z.a.lieu}${z.tadW?' ⚠ en TAD':''}${z.h?` · ★ ${z.h}× cette année`:''}`}
function remRender(){const B=$('#remBody');
  if(!REM.ag||!REM.d1||!REM.d2){B.innerHTML='';return remSum()}
  if(REM.d2<REM.d1){B.innerHTML='<p class="muted">La date de fin est avant la date de début.</p>';return remSum()}
  const H=remHalves();
  if(!H.length){B.innerHTML='<p class="muted">Aucune demi-journée ouvrée sur cette période.</p>';return remSum()}
  if(!REM.rows.length){B.innerHTML=`<div class="pzal ok">${svg('<path d="M20 6L9 17l-5-5"/>',16)} Aucune activité prévue pendant cette absence : il suffit d'enregistrer l'absence (${H.length} demi-journée${H.length>1?'s':''}).</div>`;return remSum()}
  let h='<p class="muted" style="margin:0 0 10px;font-size:13px">Les propositions sont classées : d\'abord les agents <b>libres</b>, puis ceux en <b>back-office</b>, en privilégiant ceux qui font souvent cette activité (★). Change librement chaque choix.</p>',k='';
  for(const r of REM.rows){const kk=r.s+r.dj;if(kk!==k){if(k)h+='</div>';k=kk;h+=`<div class="remg"><h4>${esc(fmt(r.s,{weekday:'long',day:'numeric',month:'long'}))} · ${dji(r.dj,14)} ${r.dj==='M'?'matin':'après-midi'} <span class="muted">(${esc(r.lieu||'')})</span></h4>`}
    const i=info(r.x.code);
    h+=`<div class="remr"><span class="remc"><span class="chip" style="background:${bg(r.x.code)}">${esc(r.x.code)}</span><span><b>${esc(i?.lib&&i.lib!==r.x.code?i.lib:r.x.code)}</b>${r.x.info?`<br><small class="muted">${esc(r.x.info)}</small>`:''}${noRepl(r.x.code)?'<br><small class="muted">réunion, formation ou back-office : pas proposé par défaut</small>':''}</span></span>
     <label class="remsel"><span class="sr">Confier à</span><select data-remsel="${r.id}"><option value="">${noRepl(r.x.code)?'— Pas de remplacement':'— Ne pas réattribuer (à reprogrammer)'}</option>${r.cands.map(z=>`<option value="${esc(z.a.id)}" ${REM.sel[r.id]===z.a.id?'selected':''}>${esc(remLabel(z))}</option>`).join('')}</select></label></div>`}
  B.innerHTML=h+'</div>';remSum()}
function remSum(){const H=remHalves(),n=REM.rows.filter(r=>REM.sel[r.id]||!noRepl(r.x.code)).length,a=REM.rows.filter(r=>REM.sel[r.id]).length,ok=H.length&&REM.ag&&REM.d2>=REM.d1;
  $('#remSum').innerHTML=REM.done?REM.done:ok?`<b>${H.length}</b> demi-journée(s) d'absence · <b>${a}</b> activité(s) confiée(s)${n-a?` · <b>${n-a}</b> à reprogrammer`:''}`:'<span class="muted">Choisis l\'agent et la période.</span>';
  $('#remGo').disabled=!!REM.done||!(ok&&REM.mot);$('#remGo').textContent=REM.done?'Appliqué':'Appliquer'}
function remOpen(ag){if(!canW)return;
  const d=route==='aujourdhui'||route==='accueil'?ui.day:route==='majournee'?(ui.mj||defDay()):isWork(TODAY)&&TODAY.startsWith(String(cfg.annee))?TODAY:defDay();
  REM.pend={ag:ag&&AG[ag]?ag:(route!=='remplacements'&&ui.q.length===1?ui.q[0]:''),d};
  if(route==='remplacements')remInit();else location.hash='remplacements'}
function remInit(fresh){if(!$('#remAg'))return;
  const P=REM.pend;REM.pend=null;
  if(P||!REM.init||fresh&&REM.done){const d=P?.d||(isWork(TODAY)&&TODAY.startsWith(String(cfg.annee))?TODAY:defDay());REM.done=null;REM.undo=null;REM.ag=P?.ag||'';REM.d1=REM.d2=d;REM.m1='M';REM.m2='A';REM.mot='';REM.init=true}
  const abs=(cfg.absences||[]).filter(a=>!isInact(a.nom));if(!abs.some(a=>a.nom===REM.mot))REM.mot=abs.find(a=>/maladie/i.test(a.nom))?.nom||abs[0]?.nom||'';
  $('#remAg').innerHTML='<option value="">Choisir…</option>'+agents().map(a=>`<option value="${esc(a.id)}">${esc(a.nom)}</option>`).join('');$('#remAg').value=REM.ag;
  $('#remMot').innerHTML=abs.map(a=>`<option>${esc(a.nom)}</option>`).join('');$('#remMot').value=REM.mot;
  const y=cfg.annee;['remD1','remD2'].forEach(i=>{$('#'+i).min=y+'-01-01';$('#'+i).max=y+'-12-31'});
  $('#remD1').value=REM.d1;$('#remD2').value=REM.d2;$('#remM1').value=REM.m1;$('#remM2').value=REM.m2;
  const keep=REM.done;remBuild();remRender();if(keep){REM.done=keep;remSum()}}
V.remplacements=()=>`${demRemBlock()}<div class="rempg"><div class="remw">
<div class="remh"><h3 id="remT">${svg(ICO.remplacements,20)} Remplacer un collègue indisponible</h3></div>
<p class="muted rems">Indique qui est indisponible et quand : l'app retrouve ses activités prévues pendant cette période et propose qui peut les reprendre.</p>
<div class="remf">
 <label>Agent indisponible<select id="remAg"></select></label>
 <label>Du<span class="remdt"><input type="date" id="remD1" data-rng="s"><select id="remM1"><option value="M">matin</option><option value="A">après-midi</option></select></span></label>
 <label>Au<span class="remdt"><input type="date" id="remD2" data-rng="e"><select id="remM2"><option value="M">matin</option><option value="A" selected>après-midi</option></select></span></label>
 <label>Motif<select id="remMot"></select></label>
</div>
<div id="remBody" class="remb"></div>
<div class="remft"><div id="remSum" class="icprev"></div><label class="icc"><input type="checkbox" id="remKeep" checked> Noter les activités prévues dans l'info de l'absence</label><button type="button" class="btn pri" id="remGo">Appliquer</button></div>
</div></div>`;
V.remplacements.ctl=()=>'';
async function remApply(){const H=remHalves();if(!H.length||!REM.ag)return;
  const W=new Map(),undo=[];
  const get=(ag,s,dj)=>{const k=ag+'|'+s+'|'+dj;if(!W.has(k)){const c=getCell(ag,s,dj);W.set(k,{ag,s,dj,bo:false,prev:c?{l:c.l||'',a:c.a||[],x:c.x?1:0}:null,c:c?{l:c.l||'',a:(c.a||[]).filter(x=>x?.[0]).map(x=>[x[0],x[1]||'']),x:c.x?1:0}:{l:'',a:[],x:0}})}return W.get(k)};
  const nom=AG[REM.ag].nom,rec=[];
  for(const r of REM.rows){const to=REM.sel[r.id];const when=`${fmt(r.s,{weekday:'short',day:'numeric',month:'short'})} ${r.dj==='M'?'matin':'après-midi'}`;
    if(!to){rec.push(`- ${when} : ${r.x.code}${r.x.info?' ('+r.x.info+')':''} → ${noRepl(r.x.code)?'pas de remplacement':'à reprogrammer'}`);continue}
    const w=get(to,r.s,r.dj),e=eff(to,r.s,r.dj);
    if(!w.bo&&e.x.length&&e.x.every(x=>isBO(x.code))){w.c.a=w.c.a.filter(x=>!isBO(x[0]));w.bo=true}
    w.c.a.push([r.x.code,(r.x.info?r.x.info+' · ':'')+'remplace '+nom]);
    rec.push(`- ${when} : ${r.x.code}${r.x.info?' ('+r.x.info+')':''} → ${AG[to].nom}`)}
  for(const {s,dj} of H){const e=eff(REM.ag,s,dj),w=get(REM.ag,s,dj);
    const planned=e.ab?'':grpX(e.x).map(g=>g.code+(g.n>1?' ×'+g.n:'')).join(', ');
    w.c.a=[[REM.mot,$('#remKeep').checked&&planned?'Prévu : '+planned:'']];w.c.l=''}
  const groups=new Map();
  for(const w of W.values()){const ym=w.s.slice(0,7),id=docId(w.ag,ym),k=w.s.slice(8)+w.dj;if(!groups.has(id))groups.set(id,{ag:w.ag,ym,p:{}});groups.get(id).p[k]=w.c;undo.push({ag:w.ag,ym,k,prev:w.prev})}
  const b=$('#remGo');b.disabled=true;b.textContent='Enregistrement…';
  try{for(const g of groups.values())await saveCells(g.ag,g.ym,g.p);
    PZ.undo.push(undo);$('#pzUndo')&&($('#pzUndo').disabled=false);REM.undo=undo;
    const per=REM.d1===REM.d2?`le ${fmt(REM.d1,{weekday:'long',day:'numeric',month:'long'})}${REM.m1===REM.m2?(REM.m1==='M'?' (matin)':' (après-midi)'):''}`:`du ${fmt(REM.d1,{weekday:'long',day:'numeric',month:'long'})}${REM.m1==='A'?' après-midi':''} au ${fmt(REM.d2,{weekday:'long',day:'numeric',month:'long'})}${REM.m2==='M'?' matin':''}`;
    REM.txt=`Absence de ${nom} (${REM.mot}) ${per}.`+(rec.length?`\nActivités prévues :\n${rec.join('\n')}`:'\nAucune activité n\'était prévue.');
    REM.done=`<b style="color:var(--ink)">✓ Enregistré.</b> <button type="button" class="btn sm" id="remCopy">Copier le récapitulatif</button> <button type="button" class="btn sm" id="remUndo">↶ Annuler</button>`;
    $('#remBody').innerHTML=`<pre class="remtxt">${esc(REM.txt)}</pre><p class="muted" style="font-size:13px">Colle ce récapitulatif dans un e-mail ou Teams pour prévenir les collègues concernés. Les activités confiées portent la mention « remplace ${esc(nom)} » dans leur info.</p>`;
  }catch{REM.done=null;flash('Une partie n\'a pas pu être enregistrée. Réessaie.',true)}
  remSum()}
document.addEventListener('click',async e=>{
  const o=e.target.closest('[data-rem]');if(o){e.preventDefault();remOpen(o.dataset.rem);return}
  if(!e.target.closest('.rempg'))return;
  if(e.target.id==='remGo')return remApply();
  if(e.target.id==='remCopy'){navigator.clipboard.writeText(REM.txt).then(()=>flash('Récapitulatif copié.'),()=>flash('Copie refusée par le navigateur.',true));return}
  if(e.target.id==='remUndo'&&REM.undo){const u=REM.undo,groups=new Map();for(const {ag,ym,k,prev} of u){const id=docId(ag,ym);if(!groups.has(id))groups.set(id,{ag,ym,p:{}});groups.get(id).p[k]=prev}
    try{for(const g of groups.values())await saveCells(g.ag,g.ym,g.p);REM.undo=null;PZ.undo=PZ.undo.filter(x=>x!==u);REM.done='<b style="color:var(--ink)">↶ Annulé : le planning est revenu comme avant.</b>';remSum()}catch{}}
});
document.addEventListener('change',e=>{const t=e.target;if(!t.closest?.('.rempg'))return;
  if(t.dataset.remsel!==undefined){REM.sel[t.dataset.remsel]=t.value;return remSum()}
  if(t.id==='remKeep')return;
  REM.done=null;REM.undo=null;
  REM.ag=$('#remAg').value;REM.d1=$('#remD1').value;REM.d2=$('#remD2').value;REM.m1=$('#remM1').value;REM.m2=$('#remM2').value;REM.mot=$('#remMot').value;
  if(t.id==='remD1'&&REM.d2<REM.d1){REM.d2=REM.d1;$('#remD2').value=REM.d1}
  remBuild();remRender()});

/* ---------- planification assistée ---------- */
const PL={bs:null,dirty:false,props:null,undo:null,msg:''};
/* dispatching : « eq » = équilibré (tirage au sort, les moins chargés d'abord), « hab » = habitués d'abord */
try{PL.mode=localStorage.getItem('cdm-plmode')||'eq'}catch{PL.mode='eq'}
let PRE={};
function plPre(from,to){PRE={};for(const a of agents()){let av=0,ba=0;for(let s=from;s<=to;s=addD(s,1)){if(!isWork(s))continue;for(const dj of ['M','A']){const e=eff(a.id,s,dj);if(e.ab||e.pI)continue;av++;if(e.x.some(x=>!isBO(x.code)))ba++}}PRE[a.id]={av,ba}}}
const plRatio=(ag,load)=>{const p=PRE[ag]||{av:0,ba:0};return (p.ba+(load[ag]||0))/Math.max(p.av,1)};
const plB=()=>{if(!PL.bs)PL.bs=JSON.parse(JSON.stringify(cfg.besoins||[]));return PL.bs};
let plT=0;
function plSave(){clearTimeout(plT);PL.dirty=true;plStat('Enregistrement…');plT=setTimeout(async()=>{try{const B=JSON.parse(JSON.stringify(plB()));await db.doc('config/main').set({...cfgW(),besoins:B});PL.dirty=false;plStat('✓ Besoins enregistrés')}catch(e){plStat('Échec de l\'enregistrement : '+(e?.message||'erreur'))}},700)}
const plStat=t=>{const el=$('#plStat');if(el)el.textContent=t};
const plNew=()=>{const d=TODAY.slice(0,4)===String(cfg.annee)?TODAY:cfg.annee+'-01-01',w=monday(d);return {id:'b'+Date.now().toString(36),code:'',du:w,au:addD(w,27),nb:1,par:'w',dj:'',jours:[1,2,3,4,5],info:''}};
const plWeeks=b=>{const L=[];for(let w=monday(b.du);w<=b.au;w=addD(w,7))L.push(w);return L};
function plDone(b,from,to){let n=0;for(const e of ENT){if(e.virt||e.code!==b.code||e.d<from||e.d>to)continue;if(b.dj&&e.dj!==b.dj)continue;n++}return n}
function plTargets(b){const T=[];if(!b.code||!b.du||!b.au||b.au<b.du)return T;
  if(b.par==='w')for(const w of plWeeks(b)){const f=w<b.du?b.du:w,t=addD(w,4)>b.au?b.au:addD(w,4);T.push({from:f,to:t,need:+b.nb||0,done:plDone(b,f,t)})}
  else T.push({from:b.du,to:b.au,need:+b.nb||0,done:plDone(b,b.du,b.au)});
  return T}

/* ---- besoins « atelier en plusieurs séances » ---- */
const gp=(o,p)=>p.split('.').reduce((x,k)=>x?.[k],o);
const sp=(o,p,v)=>{const k=p.split('.');let x=o;for(let i=0;i<k.length-1;i++)x=x[k[i]]=x[k[i]]||{};x[k[k.length-1]]=v};
const PLNUM=['nb','nbAg','nbSe','suivi.nb','suivi.dmin','suivi.dmax'];
const plNewS=()=>{const b=plNew();return {id:b.id,type:'ses',code:'',nbAg:2,nbSe:3,fixed:false,dates:[],du:b.du,au:b.au,jours:[1,2,3,4,5],consec:true,dj:'M',same:true,suivi:{on:false,code:'',nb:1,dj:'',dmin:1,dmax:14,same:true},info:'',plan:null}};
const yn=(i,path,v,a='Oui',b='Non')=>`<div class="aseg plyn"><button type="button" class="${v?'on':''}" data-plt="${i}|${path}|1">${a}</button><button type="button" class="${v?'':'on'}" data-plt="${i}|${path}|0">${b}</button></div>`;
const djSel=(i,path,v,ind=true)=>`<select data-plk="${path}" data-pli="${i}">${ind?`<option value="" ${!v?'selected':''}>Indifférent</option>`:''}<option value="M" ${v==='M'?'selected':''}>Matin</option><option value="A" ${v==='A'?'selected':''}>Après-midi</option></select>`;
const dShort=s=>fmt(s,{weekday:'short',day:'numeric',month:'short'});
function sesCard(b,i){const S=b.suivi||{};const ag=b.code?agents().filter(a=>canDo(a.id,b.code)&&(!S.on||!S.code||!S.same||!b.same||canDo(a.id,S.code))).length:0;
  const Q=(n,t,x)=>`<div class="plqq"><span class="plqn">${n}</span><div class="plqb"><b>${t}</b>${x}</div></div>`;
  const st=b.plan?`<div class="plplan">✓ <b>Planifié</b> : ${b.plan.slots.map(x=>esc(dShort(x.s))+' '+(x.dj==='M'?'matin':'ap.-midi')).join(', ')}${b.plan.team?.length?` · ${b.plan.team.map(a=>esc(AG[a]?.nom||a)).join(' + ')}`:''}${b.plan.suivi?.length?` · suivi ${b.plan.suivi.map(x=>esc(dShort(x.s))).join(', ')}`:''} <button type="button" class="btn sm" data-plreset="${i}">Replanifier</button></div>`:`<div class="plplan todo">À planifier</div>`;
  return `<div class="plc ses" style="--pc:${b.code?bg(b.code):'var(--line)'}">
   <div class="plc1"><div class="plkind">${svg('<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4M7 13h3M7 17h3M14 13h3"/>',16)} Atelier en plusieurs séances</div>${st}<button type="button" class="btn sm" data-pldel="${i}" aria-label="Supprimer ce besoin" title="Supprimer ce besoin">✕</button></div>
   ${Q(1,'Quelle activité ?',`<span class="plfa2">${plCode(b,i)}</span>${b.code?`<small class="muted">${ag} agent(s) peuvent la faire</small>`:''}`)}
   ${Q(2,'Combien de personnes et de demi-journées ?',`<span class="plin"><input type="number" min="1" max="10" data-plk="nbAg" data-pli="${i}" aria-label="Nombre de personnes" value="${b.nbAg||1}"> personne(s) · <input type="number" min="1" max="20" data-plk="nbSe" data-pli="${i}" aria-label="Nombre de demi-journées" value="${b.nbSe||1}"> demi-journée(s)</span>`)}
   ${Q(3,'Le matin ou l\'après-midi ?',djSel(i,'dj',b.dj,!b.fixed))}
   ${Q(4,'Les dates sont-elles déjà fixées ?',yn(i,'fixed',b.fixed)+(b.fixed?`<div class="pldates">${(b.dates||[]).slice().sort().map(d=>`<span class="icday">${esc(dShort(d))}<button type="button" data-plrmd="${i}|${d}" aria-label="Retirer">×</button></span>`).join('')}<label class="plin">Ajouter une date <input type="date" data-pladd="${i}" min="${cfg.annee}-01-01" max="${cfg.annee}-12-31"></label></div>${(b.dates||[]).length&&(b.dates||[]).length!==+b.nbSe?`<small class="plmiss">${(b.dates||[]).length} date(s) pour ${b.nbSe} demi-journée(s) prévue(s)</small>`:''}`
     :`<div class="plin">Entre le <input type="date" data-plk="du" data-rng="s" data-pli="${i}" aria-label="Période : à partir du" value="${b.du||''}"> et le <input type="date" data-plk="au" data-rng="e" data-pli="${i}" aria-label="Période : jusqu'au" value="${b.au||''}"></div>
       <div class="plin">Jours possibles <span class="icwd pljd">${['Lun','Mar','Mer','Jeu','Ven'].map((d,k)=>`<button type="button" class="${(b.jours||[]).includes(k+1)?'on':''}" data-plj="${i}:${k+1}">${d}</button>`).join('')}</span></div>
       <div class="plin">Des jours qui se suivent ? ${yn(i,'consec',b.consec)}</div>`))}
   ${Q(5,'Toujours la ou les mêmes personnes pour chaque séance ?',yn(i,'same',b.same))}
   ${Q(6,'Une 2<sup>e</sup> activité à prévoir (ex. entretien de suivi) ?',yn(i,'suivi.on',S.on)+(S.on?`<div class="plsub">
      <div class="plin">Activité <span class="plfa2">${plCode(b,i,'suivi.code')}</span></div>
      <div class="plin"><input type="number" min="1" max="10" data-plk="suivi.nb" data-pli="${i}" value="${S.nb||1}"> demi-journée(s), ${djSel(i,'suivi.dj',S.dj)}</div>
      <div class="plin">Un autre jour, entre <input type="number" min="0" max="60" data-plk="suivi.dmin" data-pli="${i}" value="${S.dmin??1}"> et <input type="number" min="1" max="90" data-plk="suivi.dmax" data-pli="${i}" value="${S.dmax??14}"> jours après la dernière séance</div>
      <div class="plin">Par les mêmes personnes ? ${yn(i,'suivi.same',S.same!==false)}</div></div>`:''))}
   ${Q(7,'Une info à noter ? (facultatif)',`<input class="plinfo" data-plk="info" data-pli="${i}" value="${esc(b.info||'')}" placeholder="Salle, groupe, partenaire…">`)}
  </div>`}
function plAv(ag,s,dj,code,occ){if(!canDo(ag,code)||occ[ag+'|'+s+'|'+dj])return null;const e=eff(ag,s,dj);if(e.ab||e.pI)return null;if(isOnSite(code)&&e.lieu==='TAD')return null;if(!e.x.length)return 'libre';return e.x.every(x=>isBO(x.code))?'bo':null}
function plTeam(slots,codes,k,occ,load,excl=[]){const L=[];
  for(const a of agents()){if(excl.includes(a.id)||!codes.every(c=>canDo(a.id,c)))continue;let sc=0,ok=true;
    for(const x of slots){const v=plAv(a.id,x.s,x.dj,x.code||codes[0],occ);if(!v){ok=false;break}sc+=v==='libre'?1:.6}
    if(!ok)continue;if(PL.mode==='eq')sc+=-plRatio(a.id,load)*12+Math.random()*.9;else sc+=Math.min(habit(codes[0],a.id),20)/10+(codes[1]?Math.min(habit(codes[1],a.id),20)/20:0)-(load[a.id]||0)*.3;L.push({ag:a.id,sc})}
  L.sort((x,y)=>y.sc-x.sc);return L.length>=k?L.slice(0,k).map(x=>x.ag):null}
function plTeamAlts(slots,codes,occ,team){return agents().filter(a=>!team.includes(a.id)&&codes.every(c=>canDo(a.id,c))&&slots.every(x=>plAv(a.id,x.s,x.dj,x.code||codes[0],occ))).map(a=>a.id)}
function sesPropose(b,occ,load,start){
  const S=b.suivi||{},k=Math.max(1,+b.nbAg||1),n=Math.max(1,+b.nbSe||1),withS=S.on&&S.code;
  const codesT=[b.code,...(withS&&S.same!==false&&b.same?[S.code]:[])];
  const djs=b.dj?[b.dj]:['M','A'];let sets=[];
  if(b.fixed){const d=(b.dates||[]).slice().sort();if(!d.length)return {fail:'aucune date indiquée'};sets=[d.map(s=>({s,dj:b.dj||'M'}))]}
  else{const days=[];for(let s=b.du<start?start:b.du;s<=b.au;s=addD(s,1))if(isWork(s)&&(b.jours||[1,2,3,4,5]).includes(pd(s).getDay()))days.push(s);
    if(b.consec){for(const dj of djs)for(let i=0;i+n<=days.length;i++){const q=days.slice(i,i+n);if(q.every((x,j)=>!j||nextWork(q[j-1],1)===x))sets.push(q.map(s=>({s,dj})))}
      sets.sort((x,y)=>x[0].s<y[0].s?-1:x[0].s>y[0].s?1:0)}
    else if(b.same){for(const dj of djs){const sl=days.map(s=>({s,dj}));
        const cand=agents().filter(a=>codesT.every(c=>canDo(a.id,c))).map(a=>({ag:a.id,av:sl.filter(x=>plAv(a.id,x.s,x.dj,b.code,occ))}));
        cand.sort((x,y)=>y.av.length-x.av.length||habit(b.code,y.ag)-habit(b.code,x.ag));
        for(const c0 of cand.slice(0,8)){let team=[c0],inter=c0.av;
          while(team.length<k){let best=null;for(const c of cand){if(team.includes(c))continue;const it=inter.filter(x=>c.av.includes(x));if(!best||it.length>best.it.length)best={c,it}}if(!best||best.it.length<n)break;team.push(best.c);inter=best.it}
          if(team.length===k&&inter.length>=n)sets.push(inter.slice(0,n).map(x=>({s:x.s,dj:x.dj})))}}
      sets.sort((x,y)=>x[0].s<y[0].s?-1:1)}
    else{for(const dj of djs){const q=days.map(s=>({s,dj})).filter(x=>agents().filter(a=>plAv(a.id,x.s,x.dj,b.code,occ)).length>=k).slice(0,n);if(q.length===n)sets.push(q)}}}
  for(const set of sets){let res=null;
    if(b.same){const team=plTeam(set,codesT,k,occ,load);if(!team)continue;res={slots:set.map(x=>({...x,team})),team}}
    else{const tmp={...occ},sl=[];let ok=true;for(const x of set){const t=plTeam([x],[b.code],k,tmp,load);if(!t){ok=false;break}t.forEach(a=>tmp[a+'|'+x.s+'|'+x.dj]=1);sl.push({...x,team:t})}if(!ok)continue;res={slots:sl,team:null}}
    const tmp={...occ};res.slots.forEach(x=>x.team.forEach(a=>tmp[a+'|'+x.s+'|'+x.dj]=1));
    let su=[];
    if(withS){const last=res.slots.map(x=>x.s).sort().pop(),used=new Set(res.slots.map(x=>x.s)),end=cfg.annee+'-12-31',nS=Math.max(1,+S.nb||1);
      for(let s=addD(last,Math.max(0,+S.dmin||0));s<=addD(last,Math.max(1,+S.dmax||14))&&s<=end&&su.length<nS;s=addD(s,1)){if(!isWork(s)||used.has(s))continue;
        for(const dj of S.dj?[S.dj]:['M','A']){if(su.length>=nS)break;
          let t;if(S.same!==false&&res.team){t=res.team.every(a=>plAv(a,s,dj,S.code,tmp))?res.team:null}else{t=plTeam([{s,dj}],[S.code],k,tmp,load)}
          if(t){t.forEach(a=>tmp[a+'|'+s+'|'+dj]=1);su.push({s,dj,team:t})}}}
      if(su.length<nS){if(b.fixed)res.short=`2e activité : pas de créneau commun trouvé entre ${S.dmin} et ${S.dmax} jours après la dernière séance`;else continue}}
    res.suivi=su;
    Object.assign(occ,tmp);(res.team||[]).forEach(a=>load[a]=(load[a]||0)+n+su.length);
    if(res.team)res.alts=plTeamAlts([...res.slots.map(x=>({s:x.s,dj:x.dj,code:b.code})),...su.map(x=>({s:x.s,dj:x.dj,code:S.code}))],codesT,occ,res.team);
    return res}
  return {fail:b.fixed?`l'équipe de ${k} personne(s) n'est pas disponible à ces dates`:`aucune équipe de ${k} personne(s) disponible sur ${n} demi-journée(s)${b.consec?' qui se suivent':''}${withS?' avec la 2e activité':''} entre le ${fmt(b.du,{day:'numeric',month:'short'})} et le ${fmt(b.au,{day:'numeric',month:'short'})}`}}
function sesHtml(R){if(!R.S?.length)return '';
  return R.S.map((x,j)=>{const b=plB().find(y=>y.id===x.bid),S=b?.suivi||{};
    const head=`<h4><span class="chip" style="background:${bg(x.code)}">${esc(x.code)}</span> ${esc(info(x.code)?.lib||'')} <span class="muted">· atelier en plusieurs séances</span></h4>`;
    if(x.fail)return `<div class="plg">${head}<div class="pzal"><b>Pas de proposition possible</b> : ${esc(x.fail)}. Essaie d'élargir la période, d'autoriser d'autres jours${b?.consec?', de répondre « Non » à « des jours qui se suivent »':''} ou de vérifier les activités attribuées.</div></div>`;
    const team=x.team?`<div class="plin"><b>Équipe</b> ${x.team.map((a,p)=>`<select data-plsm="${j}|${p}" aria-label="Personne ${p+1}"><option value="${a}" selected>${esc(AG[a].nom)}</option>${x.alts.map(o=>`<option value="${o}">${esc(AG[o].nom)}</option>`).join('')}</select>`).join(' + ')}</div>`:'';
    return `<div class="plg">${head}<div class="plr2${x.on?'':' off'}"><label class="plchk"><input type="checkbox" data-pson="${j}" ${x.on?'checked':''}><span>Accepter cet atelier</span></label>
      <div class="plses"><div><b>Séances</b> ${x.slots.map(s=>`<span class="plsl">${esc(dShort(s.s))} ${dji(s.dj,12)}${x.team?'':` <small>${s.team.map(a=>esc(AG[a].nom)).join(', ')}</small>`}</span>`).join('')}</div>${team}
      ${x.suivi?.length?`<div><b>${esc(S.code)}</b> ${x.suivi.map(s=>`<span class="plsl">${esc(dShort(s.s))} ${dji(s.dj,12)} <small>${s.team.map(a=>esc(AG[a].nom)).join(', ')}</small></span>`).join('')}</div>`:''}${x.short?`<small class="plmiss">${esc(x.short)}</small>`:''}</div>
      <button type="button" class="btn sm" data-psno="${j}">${x.on?'Refuser':'Reprendre'}</button></div></div>`}).join('')}
const sesItems=()=>{const L=[];for(const x of PL.props?.S||[]){if(!x.on||x.fail)continue;const b=plB().find(y=>y.id===x.bid);
  for(const s of x.slots)for(const a of (x.team||s.team))L.push({ag:a,s:s.s,dj:s.dj,code:x.code,info:b?.info||''});
  for(const s of x.suivi||[])for(const a of s.team)L.push({ag:a,s:s.s,dj:s.dj,code:b.suivi.code,info:(b?.info?b.info+' · ':'')+'suivi '+x.code})}return L};
function plCode(b,i,path='code'){const fams=(cfg.familles||[]).filter(f=>f.grp!=='A'),cv=gp(b,path);
  return `<select data-plk="${path}" data-pli="${i}" aria-label="Activité"><option value="">Choisir une activité…</option>${fams.map(f=>{const L=ACT().filter(c=>c.fam===f.nom);return L.length?`<optgroup label="${esc(f.nom)}">${L.map(c=>`<option value="${esc(c.code)}" ${c.code===cv?'selected':''}>${esc(c.code)} — ${esc(c.lib||'')}</option>`).join('')}</optgroup>`:''}).join('')}</select>`}
function plRows(){const B=plB();
  if(!B.length)return `<div class="empty" style="padding:22px">Aucun besoin pour l'instant. « <b>+ Activité répétée</b> » : par exemple EI-ORI1, 10 par semaine, du 1er au 31 mars. « <b>+ Atelier en plusieurs séances</b> » : par exemple l'atelier ORI santé, 3 matinées avec 2 agents (les mêmes) puis un entretien de suivi.</div>`;
  return `<div class="plcards">${B.map((b,i)=>{if(b.type==='ses')return sesCard(b,i);
    const T=plTargets(b),need=T.reduce((s,t)=>s+t.need,0),done=T.reduce((s,t)=>s+Math.min(t.done,t.need),0),miss=T.reduce((s,t)=>s+Math.max(0,t.need-t.done),0);
    const ag=b.code?agents().filter(a=>canDo(a.id,b.code)).length:0;
    return `<div class="plc" style="--pc:${b.code?bg(b.code):'var(--line)'}">
     <div class="plc1"><label class="plf plfa"><span>Activité</span>${plCode(b,i)}${b.code?`<small class="muted">${ag} agent(s) peuvent la faire</small>`:''}</label>
      <div class="plst">${b.code&&need?`<div class="plprog" title="${done} sur ${need}"><small>Déjà planifié</small><div class="bar"><i style="width:${Math.round(100*done/need)}%"></i></div><span><b>${done}/${need}</b>${miss?` · <b class="plmiss">${miss} à planifier</b>`:' · complet ✓'}</span></div>`:''}
      <button type="button" class="btn sm" data-pldel="${i}" aria-label="Supprimer ce besoin" title="Supprimer ce besoin">✕</button></div></div>
     <div class="plc2">
      <label class="plf"><span>Du</span><input type="date" data-plk="du" data-rng="s" data-pli="${i}" value="${b.du||''}"></label>
      <label class="plf"><span>Au</span><input type="date" data-plk="au" data-rng="e" data-pli="${i}" value="${b.au||''}"></label>
      <label class="plf"><span>Quantité</span><span class="plq"><input type="number" min="1" max="200" data-plk="nb" data-pli="${i}" value="${b.nb||1}"><select data-plk="par" data-pli="${i}"><option value="w" ${b.par==='w'?'selected':''}>par semaine</option><option value="t" ${b.par==='t'?'selected':''}>au total</option></select></span></label>
      <label class="plf"><span>Moment</span><select data-plk="dj" data-pli="${i}"><option value="">Indifférent</option><option value="M" ${b.dj==='M'?'selected':''}>Matin</option><option value="A" ${b.dj==='A'?'selected':''}>Après-midi</option></select></label>
      <div class="plf"><span>Jours possibles</span><div class="icwd pljd">${['Lun','Mar','Mer','Jeu','Ven'].map((d,k)=>`<button type="button" class="${(b.jours||[]).includes(k+1)?'on':''}" data-plj="${i}:${k+1}" aria-pressed="${(b.jours||[]).includes(k+1)}">${d}</button>`).join('')}</div></div>
      <label class="plf plfi"><span>Info (facultatif)</span><input data-plk="info" data-pli="${i}" value="${esc(b.info||'')}" placeholder="Salle, groupe…"></label>
     </div></div>`}).join('')}</div>`}
/* moteur de propositions */
function plPropose(){const B=plB().filter(b=>b.type!=='ses'&&b.code&&b.du&&b.au&&b.au>=b.du&&+b.nb>0);const P=[],occ={},load={},start=TODAY.slice(0,4)===String(cfg.annee)?TODAY:cfg.annee+'-01-01';let short=[];
  const BB=plB().filter(b=>b.code&&b.du&&b.au&&b.au>=b.du);let rf=BB.map(b=>b.du).sort()[0],rt=BB.map(b=>b.au).sort().pop();
  plB().filter(b=>b.type==='ses'&&b.fixed).forEach(b=>(b.dates||[]).forEach(d=>{if(!rf||d<rf)rf=d;if(!rt||d>rt)rt=d}));
  if(rf&&rf<start)rf=start;if(rf&&rt&&rt>=rf)plPre(rf,rt);else PRE={};
  // respect des besoins de couverture : ne pas vider un besoin (ex. back-office minimum), favoriser les demi-journées où le code planifié manque
  const CK=covKeys(),MK=Object.fromEntries(CK.map(k=>[k,covMatchK(k)])),cntC={},remC={},addC={},cc=(s,dj)=>cntC[s+dj]||(cntC[s+dj]=covCount(s,dj));
  const covBlock=(e,s,dj)=>CK.some(k=>{const m=covNeed(k,s,dj);return m&&e.x.some(x=>MK[k](x.code))&&cc(s,dj)[k]-(remC[s+dj+k]||0)-1<m});
  const covBonus=(code,s,dj)=>CK.reduce((v,k)=>{const m=covNeed(k,s,dj);return v+(m&&MK[k](code)&&cc(s,dj)[k]+(addC[s+dj+k]||0)<m?1.5:0)},0);
  for(const b of B){
    for(const t of plTargets(b)){let miss=t.need-t.done;if(miss<=0)continue;
      const slots=[];for(let s=t.from<start?start:t.from;s<=t.to;s=addD(s,1)){if(!isWork(s)||!(b.jours||[1,2,3,4,5]).includes(pd(s).getDay()))continue;for(const dj of b.dj?[b.dj]:['M','A'])slots.push({s,dj})}
      const use={};
      while(miss>0){let best=null;
        for(const sl of slots){const su=use[sl.s+sl.dj]||0;
          for(const a of agents()){if(!canDo(a.id,b.code))continue;const k=a.id+'|'+sl.s+'|'+sl.dj;if(occ[k])continue;
            const e=eff(a.id,sl.s,sl.dj);if(e.ab||e.pI)continue;if(isOnSite(b.code)&&e.lieu==='TAD')continue;
            const bo=e.x.length&&e.x.every(x=>isBO(x.code));if(e.x.length&&!bo)continue;if(bo&&covBlock(e,sl.s,sl.dj))continue;
            const h=habit(b.code,a.id),sc=covBonus(b.code,sl.s,sl.dj)+(PL.mode==='eq'?(bo?-.4:0)-plRatio(a.id,load)*12-su*.8+Math.random()*.9:(bo?2:3)+Math.min(h,20)/20-(load[a.id]||0)*.35-su*.8+(sl.dj==='M'?.01:0));
            if(!best||sc>best.sc)best={sc,a,sl,st:bo?'bo':'libre',h,e}}}
        if(!best){short.push({b,t,miss});break}
        const k=best.a.id+'|'+best.sl.s+'|'+best.sl.dj;occ[k]=1;{const sd=best.sl.s+best.sl.dj;for(const ck of CK){if(best.st==='bo'&&best.e.x.some(x=>MK[ck](x.code)))remC[sd+ck]=(remC[sd+ck]||0)+1;if(MK[ck](b.code))addC[sd+ck]=(addC[sd+ck]||0)+1}}load[best.a.id]=(load[best.a.id]||0)+1;use[best.sl.s+best.sl.dj]=(use[best.sl.s+best.sl.dj]||0)+1;
        P.push({id:P.length,bid:b.id,code:b.code,info:b.info||'',s:best.sl.s,dj:best.sl.dj,ag:best.a.id,st:best.st,h:best.h,on:true});miss--}}}
  for(const p of P)p.alts=plAlts(p,occ);
  const SS=[];for(const b of plB()){if(b.type!=='ses'||b.plan||!b.code)continue;const r=sesPropose(b,occ,load,start);SS.push({bid:b.id,code:b.code,on:!r.fail,...r})}
  PL.props={P,S:SS,short,at:new Date(),rf,rt,mode:PL.mode};HAB=null}
function plAlts(p,occ){const L=[];for(const a of agents()){if(a.id!==p.ag&&(!canDo(a.id,p.code)||occ[a.id+'|'+p.s+'|'+p.dj]))continue;const e=eff(a.id,p.s,p.dj);if(e.ab||e.pI)continue;if(isOnSite(p.code)&&e.lieu==='TAD')continue;const bo=e.x.length&&e.x.every(x=>isBO(x.code));if(e.x.length&&!bo&&a.id!==p.ag)continue;L.push({ag:a.id,st:a.id===p.ag?p.st:bo?'bo':'libre',h:habit(p.code,a.id)})}
  return L.sort((x,y)=>(x.ag===p.ag?-1:y.ag===p.ag?1:0)||(x.st==='libre'?0:1)-(y.st==='libre'?0:1)||y.h-x.h||AG[x.ag].nom.localeCompare(AG[y.ag].nom,'fr'))}
function plBalHtml(R){if(!R.rf||!R.rt||!Object.keys(PRE).length)return '';
  const codes=new Set(plB().flatMap(b=>[b.code,b.suivi?.on?b.suivi.code:null]).filter(Boolean));
  const pr={};for(const p of R.P)if(p.on)pr[p.ag]=(pr[p.ag]||0)+1;for(const x of sesItems())pr[x.ag]=(pr[x.ag]||0)+1;
  const L=agents().filter(a=>PRE[a.id]&&([...codes].some(c=>canDo(a.id,c))||pr[a.id])).map(a=>{const p=PRE[a.id],n=pr[a.id]||0;return {a,av:p.av,ba:p.ba,n,r:p.av?(p.ba+n)/p.av:0}}).sort((x,y)=>y.r-x.r||x.a.nom.localeCompare(y.a.nom,'fr'));
  if(!L.length)return '';const act=L.filter(x=>x.av),mx=Math.max(...act.map(x=>x.r),.01),mn=Math.min(...act.map(x=>x.r)),avg=act.reduce((t,x)=>t+x.r,0)/(act.length||1);
  const pc=v=>Math.round(v*100)+' %';
  return `<details class="plbal" id="plBal" ${PL.balOpen!==false?'open':''}><summary><b>Équilibre de la charge</b> <span class="muted">du ${esc(fmt(R.rf,{day:'numeric',month:'short'}))} au ${esc(fmt(R.rt,{day:'numeric',month:'short'}))} · écart entre le plus et le moins chargé : <b>${Math.round((mx-mn)*100)} points</b></span></summary>
   <p class="muted hint">Charge = demi-journées occupées par une activité (hors back-office), déjà prévues et proposées, divisées par les demi-journées de présence (absences, congés et jours non prestés retirés). Le trait vertical marque la moyenne de l'équipe (${pc(avg)}).</p>
   <div class="wrap"><table class="t plbt"><thead><tr><th>Agent</th><th class="num">Présent</th><th class="num">Déjà prévu</th><th class="num">Proposé</th><th>Charge</th></tr></thead><tbody>${L.map(x=>`<tr><th scope="row">${esc(x.a.nom)}</th><td class="num">${x.av}</td><td class="num">${x.ba}</td><td class="num">${x.n?'+'+x.n:'—'}</td><td><div class="plbb" title="${pc(x.r)}"><i style="width:${Math.min(100,x.r/Math.max(mx,1)*100)}%"></i><b style="left:${Math.min(100,avg/Math.max(mx,1)*100)}%"></b></div><span class="plbv">${x.av?pc(x.r):'absent'}</span></td></tr>`).join('')}</tbody></table></div></details>`}
function plPropsHtml(){const R=PL.props;if(!R)return `<p class="muted">Remplis tes besoins, puis clique sur « Proposer un planning ». Rien n'est enregistré dans le planning avant que tu acceptes.</p>`;
  const P=R.P,SO=(R.S||[]).filter(x=>x.on&&!x.fail),on=P.filter(p=>p.on).length+sesItems().length,tot=P.length+(R.S||[]).filter(x=>!x.fail).length;
  let h='';
  if(R.short.length)h+=`<div class="pzal" style="margin:8px 0"><b>Pas assez de disponibilités</b><ul>${R.short.map(x=>`<li><b>${esc(x.b.code)}</b> · ${x.t.from===x.t.to?esc(fmt(x.t.from,{day:'numeric',month:'short'})):`semaine du ${esc(fmt(x.t.from,{day:'numeric',month:'short'}))}`} : ${x.miss} manquant(e)(s) — aucun agent libre ou en back-office à qui l'activité est attribuée.</li>`).join('')}</ul></div>`;
  h+=plBalHtml(R);
  h+=sesHtml(R);
  if(!P.length)return h+(R.short.length||(R.S||[]).length?'':`<div class="pzal ok">${svg('<path d="M20 6L9 17l-5-5"/>',16)} Tout est déjà planifié : rien à proposer.</div>`);
  let k='';
  for(const p of P){const kk=p.bid;if(kk!==k){if(k)h+='</div>';k=kk;const b=plB().find(x=>x.id===p.bid);h+=`<div class="plg"><h4><span class="chip" style="background:${bg(p.code)}">${esc(p.code)}</span> ${esc(info(p.code)?.lib||'')} <span class="muted">· ${P.filter(x=>x.bid===kk).length} proposition(s)</span></h4>`}
    h+=`<div class="plr${p.on?'':' off'}"><label class="plchk"><input type="checkbox" data-plon="${p.id}" ${p.on?'checked':''}><span>${esc(fmt(p.s,{weekday:'short',day:'numeric',month:'short'}))} ${dji(p.dj,13)} ${p.dj==='M'?'matin':'après-midi'}</span></label>
     <select data-plag="${p.id}" aria-label="Agent">${p.alts.map(a=>`<option value="${a.ag}" ${a.ag===p.ag?'selected':''}>${esc(AG[a.ag].nom)} — ${a.st==='libre'?'libre':'back-office (sera remplacé)'}${a.h?` · ★ ${a.h}×`:''}</option>`).join('')}</select>
     <button type="button" class="btn sm" data-plno="${p.id}">${p.on?'Refuser':'Reprendre'}</button></div>`}
  return h+'</div>'}
function plSideHtml(){const R=PL.props,W=svg('<path d="M15 4V2M15 16v-2M8 9h2M20 9h2M17.8 11.8l1.4 1.4M17.8 6.2l1.4-1.4M12.2 6.2l-1.4-1.4M3 21l9-9"/>',16);
  const nB=plB().length;let h=`<p class="sdlt">Aller à</p><nav class="psnav psv plnav" aria-label="Parties de la planification"><button type="button" data-plgo="plSecB" style="--pc:#3fa9dc"><span class="psdot"></span><span class="psvt">1. Mes besoins<small>${nB} besoin(s)</small></span></button><button type="button" data-plgo="plSecP" style="--pc:#f39008"><span class="psdot"></span><span class="psvt">2. Propositions<small>${R?`${R.P.length+(R.S||[]).filter(x=>!x.fail).length} proposition(s)`:'pas encore lancées'}</small></span></button>${R&&R.rf?`<button type="button" data-plgo="plBal" style="--pc:#3fae84"><span class="psdot"></span><span class="psvt">Équilibre de la charge<small>${esc(plGap(R))}</small></span></button>`:''}</nav>`;
  h+=`<p class="sdlt">Ajouter un besoin</p><div class="plsb"><button type="button" class="btn" id="plAdd">+ Activité répétée</button><button type="button" class="btn" id="plAddS">+ Atelier en plusieurs séances</button></div>`;
  h+=`<p class="sdlt">Répartition</p><div class="plsb" role="radiogroup" aria-label="Mode de répartition">${[['eq','Dispatching équilibré','tirage au sort, les moins chargés d\'abord'],['hab','Habitués d\'abord','ceux qui font souvent l\'activité']].map(([k,t,d])=>`<button type="button" role="radio" aria-checked="${PL.mode===k}" data-plmode="${k}" class="plmo${PL.mode===k?' on':''}"><span class="plrd" aria-hidden="true"></span><span><b>${t}</b><small>${d}</small></span></button>`).join('')}<button type="button" class="btn pri" id="plRun">${W} ${R?'Nouveau tirage':'Proposer un planning'}</button></div>`;
  if(R){const on=R.P.filter(p=>p.on).length+sesItems().length,tot=R.P.length+(R.S||[]).filter(x=>!x.fail).length;
    h+=`<p class="sdlt">Propositions</p><div class="plsb plsum2"><div class="plkpi"><b>${tot}</b><span>proposition(s)${(R.S||[]).length?` dont ${(R.S||[]).filter(x=>!x.fail).length} atelier(s)`:''}</span></div>${R.short.length?`<div class="plkpi warn"><b>${R.short.reduce((t,x)=>t+x.miss,0)}</b><span>manquant(s), faute de disponibilités</span></div>`:''}<div class="plrow2"><button type="button" class="btn sm" data-plall="1">Tout accepter</button><button type="button" class="btn sm" data-plall="0">Tout refuser</button></div><button type="button" class="btn pri" id="plGo" ${on?'':'disabled'}>Inscrire ${on} activité(s)</button><small class="muted">Rien n'est écrit dans le planning avant ce bouton.</small></div>`}
  return h}
function plGap(R){const k=Object.keys(PRE);if(!k.length)return '';const pr={};for(const p of R.P)if(p.on)pr[p.ag]=(pr[p.ag]||0)+1;for(const x of sesItems())pr[x.ag]=(pr[x.ag]||0)+1;
  const r=k.filter(a=>PRE[a].av).map(a=>(PRE[a].ba+(pr[a]||0))/PRE[a].av);return r.length?`écart ${Math.round((Math.max(...r)-Math.min(...r))*100)} points`:''}
V.planif=()=>{if(!canA)return '<div class="empty">La planification assistée est réservée aux administrateurs.</div>';
  return sideL(`<div class="plw"><section class="plsec" id="plSecB"><div class="sec" style="margin-top:0"><h3>1. Mes besoins</h3><span id="plStat" class="muted" style="font-size:13px"></span></div>
   <p class="muted hint">Indique ce qu'il faut planifier : l'activité, la période, combien (par semaine ou au total), le moment et les jours possibles. L'app compte ce qui est déjà encodé et ne propose que ce qui manque. Les besoins sont gardés pour la prochaine fois. Pour en ajouter un : « + Activité répétée » ou « + Atelier en plusieurs séances », à droite.</p>
   <div id="plRows">${plRows()}</div></section>
   <section class="plsec" id="plSecP"><div class="sec"><h3>2. Propositions</h3></div>
   <p class="muted hint" id="plHint">${plHint()}</p>
   <div id="plProps">${plPropsHtml()}</div>${PL.msg?`<div class="icprev" style="margin-top:10px">${PL.msg}</div>`:''}</section></div>`,`<div id="plSide">${plSideHtml()}</div>`,'Actions')};
const plHint=()=>`L'app choisit parmi les agents à qui l'activité est <b>attribuée</b>, qui sont <b>présents</b> (ni absents, ni en jour non presté) et <b>libres</b> ou en <b>back-office</b>. Une permanence sur place n'est pas proposée à un agent en TAD. ${PL.mode==='eq'?`<b>Dispatching équilibré</b> : tirage au sort, en donnant la priorité aux agents les moins chargés par rapport à leur temps de présence (activités déjà prévues et absences comprises). Chaque « Nouveau tirage » donne une autre répartition.`:`<b>Habitués d'abord</b> : priorité à ceux qui font souvent l'activité (★), puis répartition de la charge.`} Choisis le mode et lance la proposition dans la colonne de droite.`;
V.planif.ctl=()=>`<h2>Planification assistée</h2>`;
document.addEventListener('toggle',e=>{if(e.target.matches?.('details.plbal'))PL.balOpen=e.target.open},true);
let plRT=0;const plRefresh=()=>{clearTimeout(plRT);plRT=setTimeout(()=>{const f=document.activeElement,fk=f?.dataset?.plk?f.dataset.plk+'|'+f.dataset.pli:null;const r=$('#plRows');if(r)r.innerHTML=plRows();const p=$('#plProps');if(p)p.innerHTML=plPropsHtml();const sd=$('#plSide');if(sd)sd.innerHTML=plSideHtml();const hi=$('#plHint');if(hi)hi.innerHTML=plHint();if(fk){const [k,i]=fk.split('|');document.querySelector(`[data-plk="${k}"][data-pli="${i}"]`)?.focus()}},0)};
document.addEventListener('change',e=>{const t=e.target;if(route!=='planif')return;
  if(t.dataset.plk){const b=plB()[+t.dataset.pli];if(!b)return;const k=t.dataset.plk;sp(b,k,PLNUM.includes(k)?Math.max(k.endsWith('dmin')?0:1,+t.value||0):t.value);if(k==='du'&&b.au<b.du)b.au=b.du;PL.props=null;plSave();plRefresh();return}
  if(t.dataset.pladd!==undefined&&t.value){const b=plB()[+t.dataset.pladd];b.dates=[...new Set([...(b.dates||[]),t.value])].sort();PL.props=null;plSave();plRefresh();return}
  if(t.dataset.pson!==undefined){PL.props.S[+t.dataset.pson].on=t.checked;plRefresh();return}
  if(t.dataset.plsm!==undefined){const [j,pos]=t.dataset.plsm.split('|').map(Number),x=PL.props.S[j],old=x.team[pos];x.team[pos]=t.value;x.alts=x.alts.filter(a=>a!==t.value).concat(old);x.slots.forEach(s=>s.team=x.team);(x.suivi||[]).forEach(s=>{if(s.team.includes(old))s.team=s.team.map(a=>a===old?t.value:a)});plRefresh();return}
  if(t.dataset.plon!==undefined){const p=PL.props.P[+t.dataset.plon];p.on=t.checked;plRefresh();return}
  if(t.dataset.plag!==undefined){const p=PL.props.P[+t.dataset.plag],a=p.alts.find(x=>x.ag===t.value);p.ag=t.value;p.st=a?.st||'libre';p.h=a?.h||0;
    const clash=PL.props.P.find(q=>q!==p&&q.on&&q.ag===p.ag&&q.s===p.s&&q.dj===p.dj);if(clash){clash.on=false;flash(`${AG[p.ag].nom} avait déjà une proposition ce ${p.dj==='M'?'matin':'après-midi'} : l'autre a été mise de côté.`)}plRefresh()}});
document.addEventListener('click',async e=>{if(route!=='planif')return;const t=e.target;
  const go=t.closest('[data-plgo]');if(go){const el=document.getElementById(go.dataset.plgo);if(el){if(el.tagName==='DETAILS')el.open=true;el.scrollIntoView({behavior:'smooth',block:'start'})}return}
  if(t.closest('#plAdd')){plB().push(plNew());PL.props=null;plSave();plRefresh();return}
  if(t.closest('#plAddS')){plB().push(plNewS());PL.props=null;plSave();plRefresh();return}
  const tg=t.closest('[data-plt]');if(tg){const [i,path,v]=tg.dataset.plt.split('|');const b=plB()[+i];sp(b,path,v==='1');if(path==='fixed'&&b.fixed&&!b.dj)b.dj='M';PL.props=null;plSave();plRefresh();return}
  const rd=t.closest('[data-plrmd]');if(rd){const [i,d]=rd.dataset.plrmd.split('|');const b=plB()[+i];b.dates=(b.dates||[]).filter(x=>x!==d);PL.props=null;plSave();plRefresh();return}
  const rs=t.closest('[data-plreset]');if(rs){plB()[+rs.dataset.plreset].plan=null;PL.props=null;plSave();plRefresh();return}
  const sn=t.closest('[data-psno]');if(sn){const x=PL.props.S[+sn.dataset.psno];x.on=!x.on;plRefresh();return}
  const d=t.closest('[data-pldel]');if(d){plB().splice(+d.dataset.pldel,1);PL.props=null;plSave();plRefresh();return}
  const j=t.closest('[data-plj]');if(j){const [i,k]=j.dataset.plj.split(':').map(Number),b=plB()[i];b.jours=b.jours||[];b.jours=b.jours.includes(k)?b.jours.filter(x=>x!==k):[...b.jours,k].sort();if(!b.jours.length)b.jours=[k];PL.props=null;plSave();plRefresh();return}
  const pm=t.closest('[data-plmode]');if(pm){PL.mode=pm.dataset.plmode;try{localStorage.setItem('cdm-plmode',PL.mode)}catch{}if(PL.props){plPropose();flash(PL.mode==='eq'?'Nouveau tirage : dispatching équilibré.':'Nouvelle proposition : habitués d\'abord.')}plRefresh();return}
  if(t.closest('#plRun')){PL.msg='';const bad=plB().find(b=>!b.code||(b.type==='ses'&&b.suivi?.on&&!b.suivi.code));if(bad){flash('Choisis l\'activité de chaque besoin (et la 2e activité si tu en as prévu une).',true);return}plPropose();plRefresh();$('#plSecP')?.scrollIntoView({behavior:'smooth',block:'start'});return}
  const a=t.closest('[data-plall]');if(a){PL.props.P.forEach(p=>p.on=a.dataset.plall==='1');(PL.props.S||[]).forEach(x=>{if(!x.fail)x.on=a.dataset.plall==='1'});plRefresh();return}
  const n=t.closest('[data-plno]');if(n){const p=PL.props.P[+n.dataset.plno];p.on=!p.on;plRefresh();return}
  if(t.closest('#plGo'))return plApply();
  if(t.closest('#plUndo')&&PL.undo){const u=PL.undo,groups=new Map();for(const {ag,ym,k,prev} of u){const id=docId(ag,ym);if(!groups.has(id))groups.set(id,{ag,ym,p:{}});groups.get(id).p[k]=prev}
    try{for(const g of groups.values())await saveCells(g.ag,g.ym,g.p);PL.undo=null;(PL.undoPlans||[]).forEach(id=>{const bb=plB().find(y=>y.id===id);if(bb)bb.plan=null});if((PL.undoPlans||[]).length)plSave();PL.undoPlans=[];PL.msg='↶ Annulé : le planning est revenu comme avant.';body()}catch{}}});
async function plApply(){const SI=sesItems(),SB=(PL.props?.S||[]).filter(x=>x.on&&!x.fail);const P=[...(PL.props?.P.filter(p=>p.on)||[]),...SI.map(x=>({...x,st:'?'}))];if(!P.length)return;
  const W=new Map(),undo=[];
  for(const p of P){const k=p.ag+'|'+p.s+'|'+p.dj;if(!W.has(k)){const c=getCell(p.ag,p.s,p.dj);W.set(k,{p,prev:c?{l:c.l||'',a:c.a||[],x:c.x?1:0}:null,c:c?{l:c.l||'',a:(c.a||[]).filter(x=>x?.[0]).map(x=>[x[0],x[1]||'']),x:c.x?1:0}:{l:'',a:[],x:0},bo:false})}
    const w=W.get(k);if(p.st==='?'){const e=eff(p.ag,p.s,p.dj);p.st=e.x.length&&e.x.every(x=>isBO(x.code))?'bo':'libre'}if(p.st==='bo'&&!w.bo){w.c.a=w.c.a.filter(x=>!isBO(x[0]));w.bo=true}w.c.a.push([p.code,p.info])}
  const groups=new Map();for(const w of W.values()){const ym=w.p.s.slice(0,7),id=docId(w.p.ag,ym),k=w.p.s.slice(8)+w.p.dj;if(!groups.has(id))groups.set(id,{ag:w.p.ag,ym,p:{}});groups.get(id).p[k]=w.c;undo.push({ag:w.p.ag,ym,k,prev:w.prev})}
  const b=$('#plGo');b.disabled=true;b.textContent='Inscription…';
  try{for(const g of groups.values())await saveCells(g.ag,g.ym,g.p);PL.undo=undo;PZ.undo.push(undo);
    PL.undoPlans=SB.map(x=>x.bid);for(const x of SB){const bb=plB().find(y=>y.id===x.bid);if(bb){bb.plan={at:TODAY,slots:x.slots.map(s=>({s:s.s,dj:s.dj})),team:x.team||[],suivi:(x.suivi||[]).map(s=>({s:s.s,dj:s.dj}))}}}if(SB.length)plSave();
    const per={};P.forEach(p=>per[p.ag]=(per[p.ag]||0)+1);
    PL.msg=`<b style="color:var(--ink)">✓ ${P.length} activité(s) inscrite(s) dans le planning</b> (${Object.entries(per).map(([a,n])=>`${esc(AG[a].nom)} ${n}`).join(', ')}). <button type="button" class="btn sm" id="plUndo">↶ Annuler</button>`;
    PL.props=null;body()}
  catch{flash('Une partie n\'a pas pu être inscrite. Réessaie.',true);b.disabled=false}}
/* ---------- copier une semaine ---------- */
const CW={open:false,src:null,from:null,to:null,step:1,mode:'fill',abs:false,ags:[]};
MP.cw={get:()=>CW.ags,set:v=>{CW.ags=v;cwPreview()},all:'Tous les agents'};
function cwInit(){if(!CW.src)CW.src=ui.week||monday(defDay());if(!CW.from||CW.from<=CW.src)CW.from=addD(CW.src,7);if(!CW.to||CW.to<CW.from)CW.to=addD(CW.from,21)}
function cwForm(){cwInit();const y=cfg.annee,mn=y+'-01-01',mx=y+'-12-31';
  return `<div class="cw">
  <p class="muted" style="margin:6px 0 12px;font-size:13.5px">Reprend le contenu d'une semaine (activités, lieux, infos) et le recopie sur les semaines choisies. Pratique pour un planning qui se répète.</p>
  <div class="cwg">
   <label>Semaine à copier<input type="date" id="cwSrc" min="${mn}" max="${mx}" value="${CW.src}"><small>du ${esc(fmt(CW.src,{day:'numeric',month:'short'}))} au ${esc(fmt(addD(CW.src,4),{day:'numeric',month:'short'}))}</small></label>
   <label>Coller à partir de la semaine du<input type="date" id="cwFrom" data-rng="s" min="${mn}" max="${mx}" value="${CW.from}"></label>
   <label>Jusqu'à la semaine du<input type="date" id="cwTo" data-rng="e" min="${mn}" max="${mx}" value="${CW.to}"></label>
   <label>Fréquence<select id="cwStep"><option value="1" ${CW.step==1?'selected':''}>Chaque semaine</option><option value="2" ${CW.step==2?'selected':''}>Une semaine sur deux</option><option value="4" ${CW.step==4?'selected':''}>Toutes les 4 semaines</option></select></label>
  </div>
  <div class="cwg2">${agPick('cw','Agents concernés',220)}
   <fieldset class="cwm"><legend>Sur les semaines visées</legend>
    <label><input type="radio" name="cwMode" value="fill" ${CW.mode==='fill'?'checked':''}> Compléter seulement les demi-journées vides</label>
    <label><input type="radio" name="cwMode" value="rep" ${CW.mode==='rep'?'checked':''}> Remplacer tout (les demi-journées vides de la semaine copiée effacent aussi)</label></fieldset>
   <label class="icc"><input type="checkbox" id="cwAbs" ${CW.abs?'checked':''}> Copier aussi les absences (congé, maladie…)</label></div>
  <div class="cwbar"><div id="cwPrev" class="icprev"></div><button type="button" class="btn pri" id="cwGo">Copier</button></div></div>`}
function cwPlan(){cwInit();
  const ags=(CW.ags.length?CW.ags:agents().map(a=>a.id)).filter(id=>AG[id]);
  const weeks=[];for(let w=monday(CW.from),i=0;w<=CW.to&&weeks.length<60;w=addD(w,7),i++)if(i%CW.step===0&&w!==CW.src)weeks.push(w);
  const ops=[];let skipF=0,skipO=0;
  for(const ag of ags)for(let k=0;k<5;k++){const sd=addD(CW.src,k);if(!isWork(sd))continue;
    for(const dj of ['M','A']){
      let c=getCell(ag,sd,dj);const isAb=c&&acts(c)[0]&&info(acts(c)[0].code)?.abs;if(isAb&&!CW.abs)c=null;
      const src=c&&(acts(c).length||c.l)?{l:c.l||'',a:(c.a||[]).filter(x=>x?.[0]),x:c.x?1:0}:null;
      for(const w of weeks){const td=addD(w,k);if(td.slice(0,4)!==String(cfg.annee))continue;if(!isWork(td)){skipF++;continue}
        const cur=getCell(ag,td,dj),curFull=cur&&(acts(cur).length||cur.l);
        if(CW.mode==='fill'){if(!src||curFull){if(src&&curFull)skipO++;continue}}
        else if(!src&&!curFull)continue;
        if(!CW.abs&&cur&&acts(cur)[0]&&info(acts(cur)[0].code)?.abs){skipO++;continue}
        if(JSON.stringify(src)===JSON.stringify(cur?{l:cur.l||'',a:(cur.a||[]).filter(x=>x?.[0]),x:cur.x?1:0}:null))continue;
        ops.push({ag,s:td,dj,nc:src,prev:cur?{l:cur.l||'',a:cur.a||[],x:cur.x?1:0}:null})}}}
  return {ops,weeks,ags,skipF,skipO};
}
function cwPreview(){const el=$('#cwPrev');if(!el)return;const P=cwPlan();
  el.innerHTML=!P.weeks.length?'<span class="muted">Choisis des semaines après la semaine copiée.</span>':`<b>${P.ops.length}</b> demi-journée(s) à écrire · ${P.weeks.length} semaine(s) · ${P.ags.length} agent(s)${P.skipO?` <span class="muted">· ${P.skipO} gardée(s) (déjà remplie(s) ou absence)</span>`:''}${P.skipF?` <span class="muted">· fériés ignorés</span>`:''}`;
  $('#cwGo').disabled=!P.ops.length}
async function cwGo(){const P=cwPlan();if(!P.ops.length)return;
  const groups=new Map(),undo=[];
  for(const o of P.ops){const ym=o.s.slice(0,7),id=docId(o.ag,ym),k=o.s.slice(8)+o.dj;if(!groups.has(id))groups.set(id,{ag:o.ag,ym,p:{}});groups.get(id).p[k]=o.nc;undo.push({ag:o.ag,ym,k,prev:o.prev})}
  const b=$('#cwGo');b.disabled=true;$('#cwPrev').textContent=`Copie de ${P.ops.length} demi-journée(s)…`;
  try{for(const g of groups.values())await saveCells(g.ag,g.ym,g.p);PZ.undo.push(undo);$('#pzUndo')&&($('#pzUndo').disabled=false);
    $('#cwPrev').innerHTML=`<b style="color:var(--ink)">✓ ${P.ops.length} demi-journée(s) copiée(s).</b> <span class="muted">« Annuler » en haut de la grille défait la copie.</span>`}
  catch{$('#cwPrev').textContent='Une partie n\'a pas pu être copiée. Réessaie.'}
  b.disabled=false}
document.addEventListener('toggle',e=>{if(e.target.id==='cwBox'){CW.open=e.target.open;if(CW.open)cwPreview()}},true);
document.addEventListener('change',e=>{const t=e.target;if(!t.closest?.('#cwBox'))return;
  if(t.id==='cwSrc'&&t.value){CW.src=monday(t.value);if(CW.from<=CW.src)CW.from=addD(CW.src,7);if(CW.to<CW.from)CW.to=addD(CW.from,21);body();return}
  if(t.id==='cwFrom'&&t.value){CW.from=monday(t.value);if(CW.to<CW.from)CW.to=CW.from;t.value=CW.from}
  if(t.id==='cwTo'&&t.value){CW.to=monday(t.value);t.value=CW.to}
  if(t.id==='cwStep')CW.step=+t.value;if(t.name==='cwMode')CW.mode=t.value;if(t.id==='cwAbs')CW.abs=t.checked;
  cwPreview()});
document.addEventListener('click',e=>{if(e.target.closest('#cwGo'))cwGo()});
/* interactions */
let pzDrag=null;
document.addEventListener('pointerdown',e=>{const td=e.target.closest('#pgrid td.pc[data-ag]');if(!td||e.button>0)return;
  pzDrag={mouse:e.pointerType==='mouse',set:new Map([[td.dataset.ag+td.dataset.d+td.dataset.dj,td]])};td.classList.add('sel');if(pzDrag.mouse)e.preventDefault()});
document.addEventListener('pointermove',e=>{if(!pzDrag||!pzDrag.mouse)return;const td=document.elementFromPoint(e.clientX,e.clientY)?.closest('#pgrid td.pc[data-ag]');if(td){const k=td.dataset.ag+td.dataset.d+td.dataset.dj;if(!pzDrag.set.has(k)){pzDrag.set.set(k,td);td.classList.add('sel')}}});
document.addEventListener('pointerup',()=>{if(!pzDrag)return;const L=[...pzDrag.set.values()].map(td=>({ag:td.dataset.ag,s:td.dataset.d,dj:td.dataset.dj}));pzDrag=null;pzApply(L)});
document.addEventListener('pointercancel',()=>{if(pzDrag){pzDrag.set.forEach(td=>td.classList.remove('sel'));pzDrag=null}});
document.addEventListener('click',e=>{
  const t=e.target.closest('[data-pb],[data-pzm],[data-pzs],[data-pzn],[data-pday],[data-pcol],[data-prow],#pzUndo');if(!t||route!=='encoder')return;
  if(t.dataset.pb!==undefined){const [k,...r]=t.dataset.pb.split('|'),v=r.join('|');pzSetBrush(k==='erase'?{t:'erase'}:k==='lieu'?{t:'lieu',v}:{t:'code',code:v});return}
  if(t.dataset.pzm){PZ.mode=t.dataset.pzm;document.querySelectorAll('[data-pzm]').forEach(b=>b.classList.toggle('on',b===t));return}
  if(t.dataset.pzs){PZ.scope=t.dataset.pzs;if(PZ.scope==='m')ui.month=+(addD(ui.week,2)).slice(5,7);return body()}
  if(t.dataset.pzn!==undefined){const n=+t.dataset.pzn;
    if(PZ.scope==='d'){if(!n)ui.day=defDay();else{let s=ui.day;do{s=addD(s,n)}while(!isWork(s)&&+s.slice(0,4)===cfg.annee);ui.day=s}ui.week=monday(ui.day)}
    else if(PZ.scope==='w')ui.week=n?addD(ui.week,7*n):monday(defDay());
    else ui.month=n?Math.min(12,Math.max(1,ui.month+n)):+defDay().slice(5,7);return body()}
  if(t.id==='pzUndo')return pzUndo();
  const days=pzDays().filter(isWork),ags=shown(),L=[];
  if(t.dataset.pday)ags.forEach(a=>['M','A'].forEach(dj=>L.push({ag:a.id,s:t.dataset.pday,dj})));
  if(t.dataset.pcol){const [s,dj]=t.dataset.pcol.split('|');ags.forEach(a=>L.push({ag:a.id,s,dj}))}
  if(t.dataset.prow)days.forEach(s=>['M','A'].forEach(dj=>L.push({ag:t.dataset.prow,s,dj})));
  if(L.length)pzApply(L);
});
let sugL=[],sugI=0;
function sugBuild(){
  const q=norm(PZ.q).trim(),box=$('#palSug'),inp=$('#palQ');if(!box)return;
  if(!q){box.hidden=true;inp.setAttribute('aria-expanded','false');return}
  const w=q.split(/\s+/);
  const all=[...ACT().map(c=>({t:'code',v:c.code,lib:c.lib,fam:c.fam})),...(cfg.absences||[]).map(a=>({t:'code',v:a.nom,lib:'Absence',fam:'Absences'})),...(cfg.lieux||[]).map(l=>({t:'lieu',v:l.nom,lib:'Lieu',fam:'Lieux'}))];
  const wd=o=>norm(o.v+' '+o.lib+' '+o.fam).split(/[^a-z0-9]+/).filter(Boolean);
  sugL=all.filter(o=>{const W=wd(o);return w.every(x=>W.some(y=>y.startsWith(x)))}).map(o=>{const c=norm(o.v),l=norm(o.lib);return {...o,sc:c.startsWith(q)?0:c.includes(q)?1:l.startsWith(q)?2:l.includes(q)?3:4}}).sort((a,b)=>a.sc-b.sc||a.v.localeCompare(b.v,'fr')).slice(0,10);
  sugI=0;
  box.innerHTML=sugL.length?sugL.map((o,i)=>`<div class="so${i===sugI?' on':''}" role="option" data-si="${i}">${o.t==='lieu'?`<span class="lieu" style="background:${lieuBg(o.v)}">${lieuIco(o.v)}${esc(o.v)}</span>`:`<span class="chip" style="background:${bg(o.v)}">${esc(o.v)}</span>`}<span class="sl">${esc(o.lib)}<small>${esc(o.fam)}</small></span></div>`).join(''):'<div class="none muted" style="padding:10px">Aucune activité ne correspond.</div>';
  box.hidden=false;inp.setAttribute('aria-expanded','true');
}
function sugPick(i){const o=sugL[i];if(!o)return;pzSetBrush(o.t==='lieu'?{t:'lieu',v:o.v}:{t:'code',code:o.v});PZ.q='';const inp=$('#palQ');inp.value='';$('#palSug').hidden=true;inp.setAttribute('aria-expanded','false');$('#palList').innerHTML=palList();pzMsg(`Pinceau prêt : ${o.v}. Touche les demi-journées à remplir.`)}
document.addEventListener('input',e=>{if(e.target.id==='palQ'){PZ.q=e.target.value;$('#palList').innerHTML=palList();sugBuild()}if(e.target.id==='pzInfo')PZ.info=e.target.value});
document.addEventListener('keydown',e=>{if(e.target.id!=='palQ'||$('#palSug').hidden)return;
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(!sugL.length)return;sugI=(sugI+(e.key==='ArrowDown'?1:-1)+sugL.length)%sugL.length;document.querySelectorAll('#palSug .so').forEach((x,i)=>x.classList.toggle('on',i===sugI));$('#palSug .so.on')?.scrollIntoView({block:'nearest'})}
  else if(e.key==='Enter'){e.preventDefault();sugPick(sugI)}else if(e.key==='Escape'){$('#palSug').hidden=true}});
document.addEventListener('mousedown',e=>{const o=e.target.closest('#palSug .so');if(o){e.preventDefault();sugPick(+o.dataset.si)}else if(!e.target.closest('.psrch')&&$('#palSug'))$('#palSug').hidden=true});
document.addEventListener('focusin',e=>{if(e.target.id==='palQ'&&PZ.q)sugBuild()});
let fDone=false;
function fPreview(){
  const el=$('#fRes');if(!el||fDone)return;
  const t=targets();
  if(!F.du||!F.au){el.textContent='Choisis une date de début et de fin.';return}
  if(F.au<F.du){el.textContent='La date de fin est avant la date de début.';return}
  const full=t.filter(x=>nextCell(getCell(x.a.id,x.s,x.dj),x.a,false)===undefined).length;
  el.textContent=`${t.length} demi-journée(s) concernée(s)`+(full&&F.mode==='keep'?`, dont ${full} déjà remplie(s) qui resteront telles quelles.`:'.');
}
async function fApply(erase){
  const el=$('#fRes');
  if(!erase&&F.line!=='L'&&F.line!=='T'){
    if(!info(F.code)){el.textContent='Code inconnu : choisis-le dans la liste.';return}
    if(info(F.code).abs&&F.line!=='1'){el.textContent='Une absence va toujours sur Activité 1.';return}
  }
  if(!erase&&F.line==='L'&&!F.lieu){el.textContent='Choisis un lieu.';return}
  if(!erase&&F.line==='T'){el.textContent='« Tout » sert seulement à effacer.';return}
  const groups=new Map();let n=0,skip=0;
  const naA=new Set();
  for(const x of targets()){
    if(!erase&&F.line!=='L'&&!canDo(x.a.id,F.code)){naA.add(x.a.nom);continue}
    const nc=nextCell(getCell(x.a.id,x.s,x.dj),x.a,erase);
    if(nc===undefined){skip++;continue}
    const id=docId(x.a.id,x.s.slice(0,7));
    if(!groups.has(id))groups.set(id,{ag:x.a.id,ym:x.s.slice(0,7),p:{}});
    groups.get(id).p[x.s.slice(8)+x.dj]=nc;n++;
  }
  if(!groups.size){el.textContent='Rien à modifier.'+(naA.size?` ${F.code} n'est pas attribué à : ${[...naA].join(', ')}.`:'');return}
  const pr=$('#fProg');pr.hidden=false;let i=0;
  for(const g of groups.values()){await saveCells(g.ag,g.ym,g.p);i++;pr.firstChild.style.width=(100*i/groups.size)+'%'}
  pr.hidden=true;fDone=true;
  el.textContent=`${erase?'Effacé':'Encodé'} : ${n} demi-journée(s).`+(skip?` ${skip} déjà remplie(s) laissée(s) telles quelles.`:'')+(naA.size?` Ignoré pour ${[...naA].join(', ')} (activité non attribuée).`:'');
}

/* ---------- tableau de bord ---------- */
ui.tb={ags:[],per:0,fam:'',f:'',v:'fam'};ui.af='';
function filt(sel,per){const S=Array.isArray(sel)&&sel.length?new Set(sel):null;return ENT.filter(e=>(!S||S.has(e.ag))&&(!per||e.m===per)&&AG[e.ag])}
V.tableau=()=>{
  if(!canA){const mi=myAgent()?.id;ui.tb.ags=mi&&ui.tb.ags.length===1&&ui.tb.ags[0]===mi?[mi]:[]}
  const {ags:sel,per}=ui.tb;const ag=sel.length===1?sel[0]:'*',team=!sel.length,LIST=team?agents(false):sel.map(id=>AG[id]).filter(Boolean);const E=filt(sel,per);
  const act=E.filter(e=>!e.abs),abs=E.filter(e=>e.abs&&e.r===1&&!isInact(e.code)),ina=E.filter(e=>e.abs&&e.r===1&&isInact(e.code)).length/2;
  const dja=act.filter(e=>e.r===1).length,jab=abs.length/2,cong=abs.filter(e=>e.code==='Congé').length/2;
  const quota=LIST.reduce((s,a)=>s+quotaOf(a),0);
  const tx=dja+abs.length?dja/(dja+abs.length):0;
  const fams=(cfg.familles||[]).filter(f=>f.grp!=='A');
  const prorata=per?1/12:1;
  // rythme : part des jours ouvrés de la période déjà écoulés
  const y=cfg.annee,P1=per?`${y}-${String(per).padStart(2,'0')}-01`:`${y}-01-01`,P2=per?`${y}-${String(per).padStart(2,'0')}-${new Date(y,per,0).getDate()}`:`${y}-12-31`;
  let WD=0,WE=0;for(let s=P1;s<=P2;s=addD(s,1))if(isWork(s)){WD++;if(s<=TODAY)WE++}const frac=WD?WE/WD:0;
  const pace=(done,ob)=>{if(!ob)return null;if(!frac)return {st:'wait',att:0,proj:null};const att=ob*frac,r=att?done/att:0,proj=Math.round(done/frac);return {st:r>=1.05?'up':r>=.95?'ok':r>=.8?'low':'late',att:Math.round(att),proj,d:Math.round(done-att)}};
  const PT={up:'en avance',ok:'dans les temps',low:'un peu en retard',late:'en retard',wait:'pas encore commencé'};
  const famPace=fams.map(f=>{const p=act.filter(e=>e.fam===f.nom);const done=p.filter(e=>e.d<=TODAY).length;const ob=team&&objOf(f)?Math.round(objOf(f)*prorata):null;return {f,p,done,ob,pc:ob?p.length/ob:null,k:pace(done,ob)}});
  const famRows=famPace.map(({f,p,done,ob,pc,k})=>{
    return `<tr class="rk${f.nom===ui.tb.fam?' sel':''}" data-fam="${esc(f.nom)}" tabindex="0"><td><span class="sw" style="background:${GRP[f.grp]?.[0]}"></span> ${esc(f.nom)}</td><td class="n">${p.length}</td><td class="n">${done}</td><td class="n">${ob??'—'}</td><td class="n">${k&&k.st!=='wait'?k.att:'—'}</td><td>${k?`<span class="pace p-${k.st}" title="${k.st==='wait'?'La période n\'a pas encore commencé':`Réalisé ${done} pour ${k.att} attendu(s) à ce jour`}">${PT[k.st]}${k.st!=='wait'?` <small>(${k.d>0?'+':''}${k.d})</small>`:''}</span>`:'—'}</td><td class="n">${k&&k.proj!=null?`${k.proj} <small class="muted">(${Math.round(100*k.proj/ob)} %)</small>`:'—'}</td><td>${pc!=null?`<div style="display:flex;gap:8px;align-items:center"><div class="bar" style="flex:1"><i style="width:${Math.min(100,pc*100)}%"></i></div><span class="n" style="width:48px">${Math.round(pc*100)} %</span></div>`:''}</td></tr>`}).join('');
  const agRows=LIST.map(a=>{const e=E.filter(x=>x.ag===a.id);const ea=e.filter(x=>x.abs&&x.r===1&&!isInact(x.code));
    return `<tr class="rk${sel.includes(a.id)?' sel':''}" data-tag="${a.id}" tabindex="0"><td>${esc(a.nom)}</td><td class="n">${nf(ea.length/2)}</td><td class="n">${nf(ea.filter(x=>x.code==='Congé').length/2)}</td><td class="n">${e.filter(x=>!x.abs&&x.r===1).length}</td>${fams.map(f=>`<td class="n">${e.filter(x=>x.fam===f.nom).length}</td>`).join('')}</tr>`}).join('');
  const fam=ui.tb.fam||fams[0]?.nom;
  const EY=filt(sel,0);
  const codeRows=(cfg.codes||[]).filter(c=>c.fam===fam&&(ui.tb.allc||isSuivi(c.code))).map(c=>{const m=[...Array(12)].map((_,i)=>EY.filter(e=>e.code===c.code&&e.m===i+1).length);const t=m.reduce((a,b)=>a+b,0);
    return `<tr><td>${esc(c.code)}</td><td>${esc(c.lib)}</td>${m.map(v=>`<td class="n">${v||'<span class="muted">0</span>'}</td>`).join('')}<td class="n"><b>${t}</b></td><td class="n">${objOf(c)||'—'}</td><td class="n">${objOf(c)?Math.round(100*t/objOf(c))+' %':'—'}</td></tr>`}).join('');
  const K=(k,v,t)=>`<button type="button" class="kpi kb${ui.tb.f===k?' on':''}" data-tf="${k}" aria-pressed="${ui.tb.f===k}"><b>${v}</b><span>${t}</span></button>`;
  const tbAside=`<div class="kpis kv">${K('act',dja,"demi-journées d'activité")}${K('units',act.length,'activités encodées (unités)')}${K('abs',nf(jab),"jours d'absence")}${K('cong',`${nf(cong)} <small class="muted" style="font-size:16px">/ ${quota}</small>`,'congés pris / quota')}${K('inact',nf(ina),'jours d\'inactivité (temps partiel)')}${K('tx',Math.round(tx*100)+' %','taux de présence')}</div>${!canA?`<p class="muted ajh">${team?'Chiffres de toute l\'équipe.':'Tes chiffres personnels.'} Le détail par agent est réservé aux administrateurs.</p>`:'<p class="muted ajh">Touche un chiffre pour voir son détail. Touche une famille ou un agent dans les tableaux pour filtrer.</p>'}`;
  const v=ui.tb.v=(ui.tb.v==='ag'&&!canA)?'fam':(ui.tb.v||'fam');
  // données pour les vignettes
  const famObj=fams.filter(f=>team&&objOf(f)),pTot=famObj.reduce((s,f)=>s+act.filter(e=>e.fam===f.nom).length,0),oTot=famObj.reduce((s,f)=>s+Math.round(objOf(f)*prorata),0);
  const MU=[...Array(12)].map((_,i)=>EY.filter(e=>!e.abs&&e.m===i+1).length),MA=[...Array(12)].map((_,i)=>EY.filter(e=>e.abs&&e.r===1&&!isInact(e.code)&&e.m===i+1).length/2),mxU=Math.max(1,...MU),mxA=Math.max(1,...MA);
  const agD=LIST.map(a=>({a,n:E.filter(x=>x.ag===a.id&&!x.abs&&x.r===1).length})).sort((x,y)=>y.n-x.n),mxG=Math.max(1,...agD.map(x=>x.n));
  const nCode=(cfg.codes||[]).filter(c=>c.fam===fam&&!isOff(c.code)&&isSuivi(c.code)).length;
  const spark=(arr,mx,cl)=>`<span class="tbsp">${arr.map((x,i)=>`<i class="${cl||''}${per===i+1?' on':''}" style="height:${Math.max(4,Math.round(100*x/mx))}%"></i>`).join('')}</span>`;
  const tile=(k,ico,t,d,mini)=>`<button type="button" class="tbt${!ui.tb.f&&v===k?' on':''}" data-tbv="${k}" aria-pressed="${!ui.tb.f&&v===k}"><span class="tbti">${svg(ico,18)}</span><span class="tbtt"><b>${t}</b><small>${d}</small></span><span class="tbtm">${mini}</span></button>`;
  const tiles=`<div class="tbts">${tile('fam','<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>','Objectifs par famille',oTot?(frac?(()=>{const K=famPace.filter(x=>x.k);const late=K.filter(x=>x.k.st==='late'||x.k.st==='low').length;return late?`${late} famille(s) en retard sur ${K.length}`:`${K.length} familles dans les temps`})():`${famObj.length} familles avec objectif`):`${fams.length} familles`,oTot?`<span class="tbbig">${Math.round(100*pTot/oTot)} %</span><span class="tbpg"><i style="width:${Math.min(100,100*pTot/oTot)}%"></i></span>`:`<span class="tbbig">${act.length}</span><small class="muted">activités</small>`)}
    ${tile('mois','<rect x="3" y="4.5" width="18" height="16.5" rx="2.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/>','Mois par mois','Activités et absences sur l\'année',spark(MU,mxU))}
    ${canA?tile('ag','<circle cx="9" cy="7" r="4"/><path d="M2 21v-1a6 6 0 0 1 12 0v1M16 3.5a4 4 0 0 1 0 7M22 21v-1a6 6 0 0 0-4-5.6"/>','Comparer les agents',`${LIST.length} agent(s) · unités par famille`,`<span class="tbsp h">${agD.slice(0,8).map(x=>`<i style="height:${Math.max(4,Math.round(100*x.n/mxG))}%"></i>`).join('')}</span>`):''}
    ${tile('code','<path d="M4 6h16M4 12h16M4 18h10"/>','Détail par code',esc(fam||''),`<span class="tbbig">${nCode}</span><small class="muted">codes</small>`)}</div>`;
  const pl=per?MOIS[per-1]+' '+cfg.annee:'année '+cfg.annee;
  let panel;
  if(ui.tb.f)panel=tbFocus(E,ag,per,LIST,team);
  else if(v==='fam'){const doneT=act.filter(e=>e.d<=TODAY).length,fut=act.length&&!doneT,first=act.reduce((m,e)=>!m||e.d<m?e.d:m,'');
    panel=`<div class="sec"><h3>Objectifs par famille · ${pl}</h3><span class="muted" style="font-size:12.5px">Objectifs au prorata de la période (« Tous »). Touche une famille pour son détail par code.</span></div>
  <div class="note tbnote">${svg('<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',16)}<span><b>« dont réalisé »</b> ne compte que les activités dont la date est déjà passée (jusqu'à aujourd'hui, ${esc(fmt(TODAY,{day:'numeric',month:'long',year:'numeric'}))}). <b>Rythme</b> : réalisé comparé à l'« attendu à ce jour » (objectif × part des jours ouvrés déjà écoulés : ${WD?Math.round(100*frac):0} %). <b>Projection</b> : ce que donnerait le rythme actuel en fin de période. ${fut?`La période affichée commence le ${esc(fmt(first,{day:'numeric',month:'long',year:'numeric'}))} : rien n'est encore réalisé, d'où les <b>0</b>. Ce n'est pas une erreur ; la colonne se remplira au fil des jours.`:'Les activités planifiées plus tard ne sont comptées que dans « Planifié ».'}</span></div>
  <div class="wrap"><table class="t"><thead><tr><th>Famille</th><th class="n">Planifié</th><th class="n" title="Activités dont la date est passée (jusqu'à aujourd'hui)">dont réalisé ⓘ</th><th class="n">Objectif équipe</th><th class="n" title="Part de l'objectif qui devrait être réalisée aujourd'hui, au prorata des jours ouvrés écoulés">Attendu à ce jour ⓘ</th><th>Rythme</th><th class="n" title="Si le rythme actuel continue jusqu'à la fin de la période">Projection ⓘ</th><th>Planifié / objectif</th></tr></thead><tbody>${famRows}</tbody></table></div>`;}
  else if(v==='mois')panel=`<div class="sec"><h3>Mois par mois · ${cfg.annee}</h3><span class="muted" style="font-size:12.5px">Touche un mois pour filtrer tout le tableau de bord sur ce mois${per?' · touche-le à nouveau pour revenir à l\'année':''}.</span></div>
  <div class="tbm">${MOIS.map((m,i)=>`<button type="button" class="tbmc${per===i+1?' on':''}" data-tbm="${i+1}" title="${m} : ${MU[i]} activité(s), ${nf(MA[i])} j d'absence"><span class="tbmb"><i class="u" style="height:${Math.round(100*MU[i]/mxU)}%"><em>${MU[i]||''}</em></i><i class="a" style="height:${Math.round(100*MA[i]/mxA)}%"><em>${MA[i]?nf(MA[i]):''}</em></i></span><span class="tbml">${MC[i]}</span></button>`).join('')}</div>
  <p class="tbleg"><span><i class="u"></i> activités encodées (unités)</span><span><i class="a"></i> jours d'absence</span></p>`;
  else if(v==='ag')panel=`<div class="sec"><h3>Comparer les agents · ${pl}</h3><span class="muted" style="font-size:12.5px">Touche un agent pour filtrer le tableau de bord sur lui.</span><button class="btn" data-copy="tAg">Copier pour Excel</button></div>
  <div class="wrap"><table class="t" id="tAg"><thead><tr><th>Agent</th><th class="n">Jours d'absence</th><th class="n">dont congés</th><th class="n">Demi-j. activité</th>${fams.map(f=>`<th class="n">${esc(f.nom)}</th>`).join('')}</tr></thead><tbody>${agRows}</tbody></table></div>`;
  else panel=`<div class="sec"><h3>Détail par code · année ${cfg.annee}</h3><button class="btn" data-copy="tCode">Copier pour Excel</button></div>
  <div class="tbfc">${fams.map(f=>`<button type="button" class="tbfb${f.nom===fam?' on':''}" data-fam="${esc(f.nom)}"><span class="sw" style="background:${GRP[f.grp]?.[0]}"></span>${esc(f.nom)}</button>`).join('')}</div>
  <p class="muted" style="font-size:12.5px;margin:4px 0 8px">${ui.tb.allc?'Tous les codes de la famille.':'Codes suivis uniquement (réglage dans Paramètres → Activités).'} <button type="button" class="lnk" data-tballc>${ui.tb.allc?'N\'afficher que les codes suivis':'Afficher aussi les codes non suivis'}</button></p><div class="wrap"><table class="t" id="tCode"><thead><tr><th>Code</th><th>Libellé</th>${MC.map(m=>`<th class="n">${m}</th>`).join('')}<th class="n">Total</th><th class="n">Objectif</th><th class="n">%</th></tr></thead><tbody>${codeRows}</tbody></table></div>`;
  return sideL(tiles+`<div class="tbpan">${panel}</div>`,tbAside,'Chiffres');
};
function tbFocus(E,ag,per,LIST,team){
  const agg=!canA&&team;const ags=agg?[{id:'*',nom:'Équipe (total)',quota:LIST.reduce((s,a)=>s+quotaOf(a),0)}]:LIST;const pl=per?MOIS[per-1]:'année '+cfg.annee;
  const T={act:"Demi-journées d'activité",units:'Activités encodées',abs:"Jours d'absence",cong:'Congés',inact:'Inactivité (temps partiel)',tx:'Taux de présence'}[ui.tb.f];
  const bar=(v,mx)=>`<div class="bar" style="flex:1"><i style="width:${mx?Math.min(100,100*v/mx):0}%"></i></div>`;
  const head=`<div class="sec" id="tbF"><h3>${T} · ${agg?'toute l\'équipe':team?'par agent':ag!=='*'?esc(AG[ag]?.nom):LIST.length+' agents sélectionnés'} · ${pl}</h3>${!team&&canA?'<button class="btn" data-tag="*">Toute l\'équipe</button>':''}<button class="btn" data-tf="">Fermer le détail</button></div>`;
  const by=a=>a.id==='*'?E:E.filter(e=>e.ag===a.id);
  if(ag!=='*'&&(ui.tb.f==='abs'||ui.tb.f==='cong'||ui.tb.f==='inact')){
    const L=by(ags[0]).filter(e=>e.abs&&e.r===1&&(ui.tb.f==='abs'?!isInact(e.code):ui.tb.f==='inact'?isInact(e.code):e.code==='Congé')).sort((x,y)=>x.d<y.d?-1:x.d>y.d?1:x.dj<y.dj?1:-1);
    const g=[];L.forEach(e=>{const last=g[g.length-1];if(last&&last.d===e.d&&last.code===e.code)last.dj='J';else g.push({...e})});
    return head+`<div class="wrap" style="max-height:420px"><table class="t"><thead><tr><th>Date</th><th>Moment</th><th>Motif</th><th class="n">Jours</th></tr></thead><tbody>${g.map(e=>`<tr class="rk" data-day="${e.d}" tabindex="0" title="Voir ce jour"><td>${esc(fmt(e.d,{weekday:'short',day:'numeric',month:'long'}))}</td><td>${e.dj==='J'?dji('M',13)+dji('A',13)+' Journée':e.dj==='M'?dji('M',13)+' Matin':dji('A',13)+' Après-midi'}</td><td>${ch(e.code)}</td><td class="n">${nf(e.dj==='J'?1:0.5)}</td></tr>`).join('')||'<tr><td colspan="4" class="muted">Aucune absence sur la période.</td></tr>'}</tbody></table></div>`;
  }
  let rows=ags.map(a=>{const e=by(a),act=e.filter(x=>!x.abs),abs=e.filter(x=>x.abs&&x.r===1&&!isInact(x.code)),dja=act.filter(x=>x.r===1).length,ina=e.filter(x=>x.abs&&x.r===1&&isInact(x.code));
    return {a,dja,u:act.length,ina:ina.length/2,inaV:ina.filter(x=>x.virt).length/2,jab:abs.length/2,cong:abs.filter(x=>x.code==='Congé').length/2,q:a.id==='*'?a.quota:quotaOf(a),tx:dja+abs.length?dja/(dja+abs.length):null,abs}});
  const f=ui.tb.f;let cols,cell,sort;
  if(f==='act'){const mx=Math.max(1,...rows.map(r=>r.dja));cols=['Demi-journées'];sort=(x,y)=>y.dja-x.dja;cell=r=>`<td class="n">${r.dja}</td><td>${bar(r.dja,mx)}</td>`}
  if(f==='units'){const mx=Math.max(1,...rows.map(r=>r.u));cols=['Unités'];sort=(x,y)=>y.u-x.u;cell=r=>`<td class="n">${r.u}</td><td>${bar(r.u,mx)}</td>`}
  if(f==='inact'){cols=['Jours','dont horaire type','dont encodés'];sort=(x,y)=>y.ina-x.ina;cell=r=>`<td class="n"><b>${nf(r.ina)}</b></td><td class="n">${nf(r.inaV)}</td><td class="n">${nf(r.ina-r.inaV)}</td>`}
  if(f==='abs'){const types=(cfg.absences||[]).map(x=>x.nom).filter(n=>!isInact(n));cols=['Total (jours)',...types];sort=(x,y)=>y.jab-x.jab;cell=r=>`<td class="n"><b>${nf(r.jab)}</b></td>${types.map(t=>`<td class="n">${nf(r.abs.filter(x=>x.code===t).length/2)||''}</td>`).join('')}`}
  if(f==='cong'){cols=['Pris','Quota','Reste'];sort=(x,y)=>y.cong-x.cong;cell=r=>`<td class="n">${nf(r.cong)}</td><td class="n">${r.q}</td><td class="n">${nf(r.q-r.cong)}</td><td>${bar(r.cong,r.q)}</td>`;cols.push('')}
  if(f==='tx'){cols=['Activité (demi-j.)','Absence (demi-j.)','Taux'];sort=(x,y)=>(x.tx??2)-(y.tx??2);cell=r=>`<td class="n">${r.dja}</td><td class="n">${r.jab*2}</td><td class="n"><b>${r.tx==null?'—':Math.round(r.tx*100)+' %'}</b></td><td>${bar(r.tx||0,1)}</td>`;cols.push('')}
  if(f==='act'||f==='units')cols.push('');
  rows.sort(sort);
  return head+`<div class="wrap" style="max-height:420px"><table class="t" id="tF"><thead><tr><th>Agent</th>${cols.map(c=>`<th class="n">${esc(c)}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr class="rk" data-tag="${r.a.id}" tabindex="0" title="Filtrer sur cet agent"><td>${esc(r.a.nom)}</td>${cell(r)}</tr>`).join('')}</tbody></table></div>${ag==='*'?'<p class="muted hint">Touche un agent pour filtrer tout le tableau de bord sur lui.</p>':''}`;
}
const perSel=(id,v)=>`<label>Période<select id="${id}"><option value="0">Année ${cfg.annee}</option>${MOIS.map((m,i)=>`<option value="${i+1}" ${v===i+1?'selected':''}>${m}</option>`).join('')}</select></label>`;
V.tableau.ctl=()=>{const mi=myAgent();if(canA)return `<h2>Tableau de bord ${cfg.annee}</h2>${agPick('tb','Agents')}${perSel('tbPer',ui.tb.per)}<button class="btn pri" id="tbPdf" title="Synthèse de l'année pour l'équipe : objectifs, rythme, congés, TAD">Rapport PDF</button>`;
  const me1=mi&&ui.tb.ags[0]===mi.id;
  return `<h2>Tableau de bord ${cfg.annee}</h2><div class="grp" role="group" aria-label="Chiffres de"><button type="button" class="btn${me1?'':' pri'}" data-tbme="0">Équipe</button>${mi?`<button type="button" class="btn${me1?' pri':''}" data-tbme="1">Mes chiffres</button>`:''}</div>${perSel('tbPer',ui.tb.per)}`};
document.addEventListener('click',e=>{const b=e.target.closest('[data-tbv],[data-tbm]');if(!b||route!=='tableau')return;if(b.dataset.tbv){ui.tb.v=b.dataset.tbv;ui.tb.f='';body()}else{const m=+b.dataset.tbm;ui.tb.per=ui.tb.per===m?0:m;render(true)}});
document.addEventListener('click',e=>{if(e.target.closest('[data-tballc]')){ui.tb.allc=!ui.tb.allc;body()}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-tbme]');if(!b)return;const mi=myAgent();ui.tb.ags=b.dataset.tbme==='1'&&mi?[mi.id]:[];render(true)});

/* ---------- bilan à la carte ---------- */
ui.bi={pq:'y',d1:'',d2:'',what:'__suivi',codes:[],ags:[],lay:'ca',zero:true,open:[]};
MP.bi={get:()=>ui.bi.ags,set:v=>{ui.bi.ags=v;body()},all:'Tous'};
const BIQ=[['y','Année'],['t1','1er trimestre'],['t2','2e trimestre'],['t3','3e trimestre'],['t4','4e trimestre'],['s1','1er semestre'],['s2','2e semestre'],...MOIS.map((m,i)=>['m'+(i+1),m]),['r','Du … au …']];
function biRange(){const y=cfg.annee,q=ui.bi.pq,p=n=>String(n).padStart(2,'0'),end=m=>`${y}-${p(m)}-${p(new Date(y,m,0).getDate())}`;
  if(q==='r'){const a=ui.bi.d1||`${y}-01-01`,b=ui.bi.d2||`${y}-12-31`;return a<=b?[a,b]:[b,a]}
  let m1=1,m2=12;if(q[0]==='t'){m1=(+q[1]-1)*3+1;m2=m1+2}else if(q[0]==='s'){m1=q[1]==='1'?1:7;m2=m1+5}else if(q[0]==='m'){m1=m2=+q.slice(1)}
  return [`${y}-${p(m1)}-01`,end(m2)]}
const biFams=()=>(cfg.familles||[]).filter(f=>f.grp!=='A');
function biBase(){const w=ui.bi.what;
  const C=(cfg.codes||[]).map(c=>({k:c.code,t:'c',lib:c.lib||'',fam:c.fam})),A=(cfg.absences||[]).map(a=>({k:a.nom,t:'a',lib:'Absence',fam:'Absences'})),L=(cfg.lieux||[]).map(l=>({k:l.nom,t:'l',lib:'Lieu',fam:'Lieux'}));
  if(w==='')return [...C,...A];if(w==='__suivi')return C.filter(c=>isSuivi(c.k));if(w==='Absences')return A;if(w==='Lieux')return L;return C.filter(c=>c.fam===w)}
function biItems(){const B=biBase();if(!ui.bi.codes.length)return B;const S=new Set(ui.bi.codes);return B.filter(x=>S.has(x.t+'|'+x.k))}
const RECUP=()=>(cfg.absences||[]).find(x=>norm(String(x.nom))==='recup')?.nom||'Récup';
function congOf(agId){const r={cp:0,cf:0,rp:0,rf:0,m:{}};const C='Congé',RC=RECUP();
  for(const e of ENT){if(e.ag!==agId||!e.abs||e.r!==1||(e.code!==C&&e.code!==RC))continue;const k=(e.code===C?'c':'r')+(e.d<=TODAY?'p':'f');r[k]+=.5;const mm=r.m[e.m]||(r.m[e.m]={cp:0,cf:0,rp:0,rf:0});mm[k]+=.5}
  return r}
function biConges(cols){const OPEN=new Set(ui.bi.open),late=TODAY>=cfg.annee+'-10-01'&&TODAY.startsWith(String(cfg.annee));let T={q:0,cp:0,cf:0,rp:0,rf:0};
  const rows=cols.map(a=>{const c=congOf(a.id),q=quotaOf(a),tot=c.cp+c.cf,rest=q-tot;Object.assign(T,{q:T.q+q,cp:T.cp+c.cp,cf:T.cf+c.cf,rp:T.rp+c.rp,rf:T.rf+c.rf});
    const al=rest<0?'neg':late&&rest>10?'late':'',pc=q?Math.min(100,Math.round(100*tot/q)):0,id='cong|'+a.id,op=OPEN.has(id);
    const main=`<tr class="bir${op?' op':''}" data-biop="${esc(id)}" tabindex="0" aria-expanded="${op}" title="Voir le détail par mois"><td class="ag"><span class="bich" aria-hidden="true">${svg('<path d="M9 6l6 6-6 6"/>',14)}</span> ${esc(a.nom)}</td><td class="n">${q}</td><td class="n">${nf(c.cp)}</td><td class="n">${nf(c.cf)}</td><td class="n">${nf(tot)}</td><td class="n cgr ${al}"><b>${nf(rest)}</b>${al==='neg'?' <span class="cgt">dépassé</span>':al==='late'?' <span class="cgt">à planifier</span>':''}</td><td><div class="bar cgb"><i style="width:${pc}%"></i></div></td><td class="n">${nf(c.rp)}</td><td class="n">${nf(c.rf)}</td></tr>`;
    const sub=op?MOIS.map((mn,i)=>{const x=c.m[i+1];if(!x)return '';return `<tr class="bis"><td class="ag">${mn}</td><td></td><td class="n">${x.cp?nf(x.cp):''}</td><td class="n">${x.cf?nf(x.cf):''}</td><td class="n">${nf(x.cp+x.cf)||''}</td><td></td><td></td><td class="n">${x.rp?nf(x.rp):''}</td><td class="n">${x.rf?nf(x.rf):''}</td></tr>`}).join('')||'<tr class="bis"><td class="ag" colspan="9">Aucun congé ni récup encodé.</td></tr>':'';
    return main+sub}).join('');
  const RC=esc(RECUP());
  return `<p class="binfo">${svg('<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',16)}<span><b>Congés ${cfg.annee}</b>, en jours (1 demi-journée = 0,5). <b>Pris</b> : jusqu'à aujourd'hui inclus ; <b>planifiés</b> : encodés après aujourd'hui. Restant = quota − (pris + planifiés). ${RC} : suivie à part (sans quota). Touche une ligne pour le détail par mois.</span></p>
  <div class="wrap"><table class="t g" id="tBi" style="width:auto"><thead><tr><th class="ag">Agent</th><th class="n">Quota</th><th class="n">Pris</th><th class="n">Planifiés</th><th class="n">Total</th><th class="n">Restant</th><th>Utilisé</th><th class="n">${RC} prise</th><th class="n">${RC} planifiée</th></tr></thead><tbody>${rows}</tbody>
  ${cols.length>1?`<tfoot><tr><th class="ag">Total équipe</th><th class="n">${T.q}</th><th class="n">${nf(T.cp)}</th><th class="n">${nf(T.cf)}</th><th class="n">${nf(T.cp+T.cf)}</th><th class="n">${nf(T.q-T.cp-T.cf)}</th><th></th><th class="n">${nf(T.rp)}</th><th class="n">${nf(T.rf)}</th></tr></tfoot>`:''}</table></div>`}
V.bilan=()=>{
  const [d1,d2]=biRange(),mi=myAgent(),ALL=agents(false);
  const cols=canA?(ui.bi.ags.length?ui.bi.ags.map(id=>AG[id]).filter(Boolean):ALL):mi?[mi]:[];
  if(ui.bi.what==='__cong')return cols.length?biConges(cols):'<div class="empty">Ton compte n\'est relié à aucun agent.</div>';
  const E=ENT.filter(e=>e.d>=d1&&e.d<=d2&&AG[e.ag]);
  const items=biItems(),m1=+d1.slice(5,7),m2=+d2.slice(5,7),months=[];for(let m=m1;m<=m2;m++)months.push(m);
  // compteurs : clé = type|code|agent|mois
  const cnt=new Map(),add=(k,v)=>cnt.set(k,(cnt.get(k)||0)+v);
  for(const e of E){if(e.abs){if(e.r===1)add('a|'+e.code+'|'+e.ag+'|'+e.m,.5)}else add('c|'+e.code+'|'+e.ag+'|'+e.m,1)}
  // lieux : comme dans l'agenda (lieu encodé, sinon horaire type, sinon lieu habituel), hors absences et jours fériés
  if(items.some(x=>x.t==='l')){const L=new Set(items.filter(x=>x.t==='l').map(x=>x.k));
    for(let s=d1;s<=d2;s=addD(s,1)){if(!isWork(s))continue;const m=+s.slice(5,7);
      for(const a of ALL)for(const dj of ['M','A']){const v=eff(a.id,s,dj);if(!v.ab&&!v.pI&&v.lieu&&L.has(v.lieu))add('l|'+v.lieu+'|'+a.id+'|'+m,.5)}}}
  const val=(it,ag,m)=>{let s=0;for(const mm of (m?[m]:months))s+=cnt.get(it.t+'|'+it.k+'|'+ag+'|'+mm)||0;return s};
  const team=(it,m)=>ALL.reduce((s,a)=>s+val(it,a.id,m),0),sel=(it,m)=>cols.reduce((s,a)=>s+val(it,a.id,m),0);
  const picked=ui.bi.codes.length>0;const rowsD=items.map(it=>({it,v:cols.map(a=>val(it,a.id)),t:canA?sel(it):team(it)})).filter(r=>picked||!ui.bi.zero||r.t||r.v.some(x=>x));
  const u=it=>it.t==='c'?'':' j';const f=(x,it)=>x?nf(x):'';
  const OPEN=new Set(ui.bi.open);const unit=it=>it.t==='c'?'nombre':'jours';
  const tot=t=>{const R=rowsD.filter(r=>r.it.t===t);return R.length?{n:R.length,v:cols.map((_,i)=>R.reduce((s,r)=>s+r.v[i],0)),t:R.reduce((s,r)=>s+r.t,0)}:null};
  const TL={c:'Total activités (nombre)',a:'Total absences (jours)',l:'Total lieux (jours)'};
  const pl=BIQ.find(x=>x[0]===ui.bi.pq)?.[1]||'';const per=ui.bi.pq==='r'?`du ${fmt(d1,{day:'numeric',month:'short'})} au ${fmt(d2,{day:'numeric',month:'short',year:'numeric'})}`:`${pl} ${cfg.annee}`;
  const tH=canA?'Total':'Total équipe';
  let html;
  if(ui.bi.lay==='ac'&&canA){
    html=`<table class="t g" id="tBi" style="width:auto"><thead><tr><th class="ag">Agent</th>${rowsD.map(r=>`<th class="n" title="${esc(r.it.lib)}">${esc(r.it.k)}${r.it.t!=='c'?' <small>(j)</small>':''}</th>`).join('')}</tr></thead><tbody>
    ${cols.map((a,i)=>`<tr><td class="ag">${esc(a.nom)}</td>${rowsD.map(r=>`<td class="n">${f(r.v[i])}</td>`).join('')}</tr>`).join('')}</tbody>
    <tfoot><tr><th class="ag">${tH}</th>${rowsD.map(r=>`<th class="n">${nf(r.t)}</th>`).join('')}</tr></tfoot></table>`;
  }else{
    const body=rowsD.map(r=>{const id=r.it.t+'|'+r.it.k,op=OPEN.has(id)&&months.length>1;
      const main=`<tr class="bir${op?' op':''}" ${months.length>1?`data-biop="${esc(id)}" tabindex="0" aria-expanded="${op}" title="Voir le détail par mois"`:''}><td class="ag">${months.length>1?`<span class="bich" aria-hidden="true">${svg('<path d="M9 6l6 6-6 6"/>',14)}</span>`:''}<span class="sw" style="background:${r.it.t==='l'?lieuBg(r.it.k):bg(r.it.k)}"></span> ${esc(r.it.k)}${r.it.t!=='c'?' <small class="muted">(jours)</small>':''}<small class="bilib">${esc(r.it.lib)}</small></td><td class="n bt"><b>${nf(r.t)}</b></td>${r.v.map(x=>`<td class="n">${f(x)}</td>`).join('')}</tr>`;
      const sub=op?months.map(m=>{const vv=cols.map(a=>val(r.it,a.id,m)),tt=canA?sel(r.it,m):team(r.it,m);return `<tr class="bis"><td class="ag">${MOIS[m-1]}</td><td class="n bt">${tt?nf(tt):''}</td>${vv.map(x=>`<td class="n">${f(x)}</td>`).join('')}</tr>`}).join(''):'';
      return main+sub}).join('');
    let ft=['c','a','l'].map(t=>{const T=tot(t);return T?`<tr><th class="ag">${TL[t]}</th><th class="n bt">${nf(T.t)}</th>${T.v.map(x=>`<th class="n">${x?nf(x):''}</th>`).join('')}</tr>`:''}).join('');
    const TR=tadRule();if(items.some(x=>x.t==='l'&&x.k==='TAD')&&(TR.w||TR.m)){
      const W=[];for(let s=monday(d1);s<=d2;s=addD(s,7))W.push(s);
      if(TR.w){const v=cols.map(a=>W.filter(w=>tadWeek(a,w)>TR.w).length);ft+=`<tr class="tadx"><th class="ag">🏠 Semaines au-dessus de ${nf(TR.w)} j de TAD</th><th class="n bt">${v.reduce((s,x)=>s+x,0)}</th>${v.map(x=>`<th class="n${x?' over':''}">${x||''}</th>`).join('')}</tr>`}
      if(TR.m){const v=cols.map(a=>months.filter(m=>tadMonth(a,cfg.annee,m)>TR.m).length);ft+=`<tr class="tadx"><th class="ag">🏠 Mois au-dessus de ${nf(TR.m)} j de TAD</th><th class="n bt">${v.reduce((s,x)=>s+x,0)}</th>${v.map(x=>`<th class="n${x?' over':''}">${x||''}</th>`).join('')}</tr>`}}
    html=`<table class="t g" id="tBi" style="width:auto"><thead><tr><th class="ag">Code</th><th class="n bt">${tH}</th>${cols.map(a=>`<th class="n">${canA?esc(a.nom):'Moi ('+esc(a.nom)+')'}</th>`).join('')}</tr></thead><tbody>${body}</tbody><tfoot>${ft}</tfoot></table>`;
  }
  const what=(ui.bi.what===''?'toutes les activités et absences':ui.bi.what==='__suivi'?'codes suivis':ui.bi.what)+(picked?` · ${items.map(x=>x.k).join(', ')}`:'');
  return `<p class="binfo">${svg('<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',16)}<span><b>${per}</b> · ${esc(what)}${canA&&ui.bi.ags.length?` · ${cols.length} agent(s)`:''}. Activités comptées <b>en nombre</b> ; absences et lieux <b>en jours</b> (1 demi-journée = 0,5).${items.some(x=>x.t==='l')?' Lieux : chaque demi-journée de travail compte au lieu affiché dans l\'agenda (lieu encodé, sinon horaire type, sinon lieu habituel — CDM par défaut), hors absences, temps partiel et jours fériés.':''}${months.length>1&&ui.bi.lay!=='ac'?' Touche une ligne pour voir le détail mois par mois.':''}</span></p>
  ${rowsD.length?`<div class="wrap">${html}</div>`:'<div class="empty">Rien à afficher pour ces filtres.</div>'}`;
};
function biCodePick(){const S=new Set(ui.bi.codes),w=ui.bi.what;
  const fg=f=>[f.nom,(cfg.codes||[]).filter(c=>c.fam===f.nom).map(c=>['c|'+c.code,c.code,c.lib||''])],AB=['Absences',(cfg.absences||[]).map(a=>['a|'+a.nom,a.nom,''])],LI=['Lieux',(cfg.lieux||[]).map(l=>['l|'+l.nom,l.nom,''])];
  const G=(w==='__suivi'?biFams().map(f=>[f.nom,fg(f)[1].filter(x=>isSuivi(x[1]))]):w===''?[...biFams().map(fg),AB]:w==='Absences'?[AB]:w==='Lieux'?[LI]:biFams().filter(f=>f.nom===w).map(fg)).filter(g=>g[1].length);
  const sel=ui.bi.codes.map(x=>x.split('|').slice(1).join('|')),lab=!sel.length?'Tous':sel.length<=2?sel.join(', '):`${sel.slice(0,2).join(', ')} +${sel.length-2}`;
  return `<div class="mp bcp"><span class="mpc">Codes${sel.length?` (${sel.length})`:''}</span><button type="button" class="mpb" aria-haspopup="true" aria-expanded="false" style="min-width:200px" title="${esc(sel.join(', ')||'Tous les codes')}"><span class="mpl">${esc(lab)}</span>${svg('<path d="M6 9l6 6 6-6"/>',16)}</button>
  <div class="mpp bcpp" hidden role="group" aria-label="Codes"><p class="muted bcn">Laisse tout décoché pour garder tous les codes${w&&w!=='Absences'&&w!=='Lieux'?' de la famille':''}.</p><input type="search" id="biCq" placeholder="Chercher un code…" aria-label="Chercher un code" autocomplete="off">
  <div class="bcl">${G.map(([fam,L])=>`<div class="bcg">${G.length>1?`<label class="bcf"><input type="checkbox" data-bcfam ${L.every(x=>S.has(x[0]))?'checked':''}> <b>${esc(fam)}</b></label>`:''}${L.map(x=>`<label class="bci" data-q="${esc(norm(x[1]+' '+x[2]))}"><input type="checkbox" data-bc="${esc(x[0])}" ${S.has(x[0])?'checked':''}> ${esc(x[1])} <small class="muted">${esc(x[2])}</small></label>`).join('')}</div>`).join('')}</div>
  <div class="bcft"><button type="button" class="btn" data-bcnone>Tout décocher</button><button type="button" class="btn pri" data-bcok>Valider</button></div></div></div>`}
V.bilan.ctl=()=>{const cg=ui.bi.what==='__cong';return `<h2>${canA?'Bilan à la carte':'Bilan · équipe et moi'}</h2>
  ${cg?'':`<label>Période<select id="biPq">${BIQ.map(([k,t])=>`<option value="${k}" ${ui.bi.pq===k?'selected':''}>${t}</option>`).join('')}</select></label>`}
  ${!cg&&ui.bi.pq==='r'?`<label>Du<input type="date" id="biD1" value="${ui.bi.d1||cfg.annee+'-01-01'}" min="${cfg.annee}-01-01" max="${cfg.annee}-12-31"></label><label>Au<input type="date" id="biD2" value="${ui.bi.d2||cfg.annee+'-12-31'}" min="${cfg.annee}-01-01" max="${cfg.annee}-12-31"></label>`:''}
  <label>Quoi<select id="biWhat"><option value="__suivi" ${ui.bi.what==='__suivi'?'selected':''}>Codes suivis</option><option value="" ${ui.bi.what===''?'selected':''}>Toutes les activités</option>${biFams().map(f=>`<option ${ui.bi.what===f.nom?'selected':''}>${esc(f.nom)}</option>`).join('')}<option ${ui.bi.what==='Absences'?'selected':''}>Absences</option><option ${ui.bi.what==='Lieux'?'selected':''}>Lieux</option><option value="__cong" ${ui.bi.what==='__cong'?'selected':''}>Congés (solde)</option></select></label>
  ${ui.bi.what==='__cong'?'':biCodePick()}
  ${canA?agPick('bi','Agents',160)+(cg?'':`<label>Affichage<select id="biLay"><option value="ca" ${ui.bi.lay==='ca'?'selected':''}>Codes × agents</option><option value="ac" ${ui.bi.lay==='ac'?'selected':''}>Agents × codes</option></select></label>`):''}
  ${cg?'':`<label style="display:flex;gap:6px;align-items:center;flex-direction:row;min-height:40px"><input type="checkbox" id="biZero" ${ui.bi.zero?'checked':''} style="min-height:auto"> Masquer les lignes à zéro</label>`}<button class="btn" data-copy="tBi">Copier pour Excel</button><button class="btn" id="biPr" title="Imprimer ou enregistrer en PDF le tableau affiché">PDF / Imprimer</button>${canA?'<button class="btn pri" id="biXl" title="Fichier Excel avec Bilan, Mensuel, tableau croisé dynamique et graphiques, pour la période choisie">Rapport Excel (TCD)</button>':''}`};
document.addEventListener('click',e=>{if(route!=='bilan')return;
  const r=e.target.closest('[data-biop]');if(r){const id=r.dataset.biop,S=new Set(ui.bi.open);S.has(id)?S.delete(id):S.add(id);ui.bi.open=[...S];body();return}
  if(e.target.closest('[data-bcok]')){const p=e.target.closest('.mpp');ui.bi.codes=[...p.querySelectorAll('[data-bc]:checked')].map(i=>i.dataset.bc);p.hidden=true;render(true);return}
  if(e.target.closest('[data-bcnone]')){e.target.closest('.mpp').querySelectorAll('input[type=checkbox]').forEach(i=>i.checked=false);return}});
document.addEventListener('keydown',e=>{const r=e.target.closest?.('[data-biop]');if(r&&(e.key==='Enter'||e.key===' ')){e.preventDefault();r.click()}});
/* code d'une nouvelle activité renommé : « suivi » suit le code */
document.addEventListener('change',e=>{const c=e.target;if(!draft||c.dataset?.t!=='codes'||c.dataset.k!=='code')return;const r=(draft.codes||[])[+c.dataset.i];if(!r)return;const o=r.code||'',n=c.value.trim();const L=[...suivis(draft)],j=L.indexOf(o);
  if(o&&j>=0){if(n)L[j]=n;else L.splice(j,1);draft.suivis=L}else if(!o&&n&&r._sv){if(!L.includes(n))L.push(n);draft.suivis=L;delete r._sv}
  const ck=c.closest('tr')?.querySelector('[data-svi]');if(ck)ck.dataset.suivi=n},true);
document.addEventListener('change',e=>{const c=e.target;if(c.dataset?.suivi===undefined||!draft)return;const row=(draft.codes||[])[+c.dataset.svi];if(row&&!row.code){row._sv=c.checked;pDirtySoon();return}const L=[...suivis(draft)],k=row?row.code:c.dataset.suivi,i=L.indexOf(k);if(c.checked&&i<0)L.push(k);if(!c.checked&&i>=0)L.splice(i,1);draft.suivis=L;pDirtySoon()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-svall]');if(!b||!draft||!canA)return;const m=b.dataset.svall;draft.suivis=m==='all'?(draft.codes||[]).map(c=>c.code).filter(Boolean):m==='none'?[]:[...SUIVI_DEF];pDirtySoon();body()});
document.addEventListener('change',e=>{const s=e.target;if(s.dataset?.cvc!==undefined&&draft){const L=draft.couvJ,i=+s.dataset.cvc,old=L[i].cible,v=s.value.trim(),cat=COV.find(([k,tt])=>v===tt+' (catégorie)'||norm(v)===norm(tt));const nv=cat?'cat:'+cat[0]:CODE[v]?'code:'+v:null;if(!nv){if(v)flash(`« ${v} » n'est pas une activité connue : choisis-la dans la liste.`,true);s.value=old?covLab(old)+(old.startsWith('cat:')?' (catégorie)':''):'';return}L[i].cible=nv;for(let j=i+1;L[j]&&L[j].du!==undefined&&L[j].cible===old;j++)L[j].cible=s.value;pDirtySoon();body()}});
document.addEventListener('change',e=>{const i=e.target;if(i.matches?.('[data-bcfam]')){i.closest('.bcg').querySelectorAll('[data-bc]').forEach(x=>{if(!x.closest('.bci').hidden)x.checked=i.checked})}});
document.addEventListener('input',e=>{if(e.target.id!=='biCq')return;const q=norm(e.target.value.trim());document.querySelectorAll('.bci').forEach(l=>l.hidden=!!q&&!l.dataset.q.includes(q));document.querySelectorAll('.bcg').forEach(g=>g.hidden=![...g.querySelectorAll('.bci')].some(l=>!l.hidden))});

/* ---------- paramètres ---------- */
let draft=null;
const TB={
  agents:{t:'Agents',add:()=>({id:'a'+Date.now().toString(36),nom:'',lieu:'CDM',quota:38,actif:true}),cols:[['nom','Prénom'],['email','E-mail du compte'],['lieu','Lieu habituel','lieu'],['hor','Horaire type (TAD, temps partiel)','hor'],['no','Activités attribuées','acts'],['quota','Quota congés','num'],['actif','Actif','bool']],help:'E-mail du compte : relie l\'agent à son compte de connexion (son horaire type s\'affiche alors dans son menu). Horaire type : le jour de TAD et les demi-journées d\'inactivité d\'un temps partiel, appliqués automatiquement à chaque semaine. Ne jamais supprimer un agent : passe « Actif » à non. Il reste dans les bilans.'},
  codes:{t:'Activités',add:()=>({code:'',lib:'',fam:'',obj:null,actif:true,_new:true}),cols:[['code','Code','code'],['lib','Libellé'],['fam','Famille','fam'],['obj','Objectif annuel','num'],['actif','Active','bool'],['suivi','Suivi (bilans)','suivi']],help:"Le code d'une activité déjà utilisée ne se modifie pas (le planning y fait référence). <b>Active = Non</b> : l'activité reste dans le planning et les bilans, mais disparaît des listes d'encodage (palette, raccourcis, recherche d'activité)."},
  lieux:{t:'Lieux',add:()=>({nom:'',coul:1}),cols:[['nom','Lieu','code'],['coul','Couleur','coul']]},
  absences:{t:'Absences',add:()=>({nom:'',coul:1}),cols:[['nom','Absence','code'],['coul','Couleur','coul']]},
  familles:{t:'Familles et objectifs',add:()=>({nom:'',grp:'I',obj:null}),cols:[['nom','Famille','code'],['grp','Groupe','grp'],['obj','Objectif annuel équipe','num']],help:'Groupe : E = entretiens (violet), C = collectif (vert), P = accueil / permanences (rose), I = interne (beige), A = absences.'},
  feries:{t:'Jours fériés et fermetures',add:()=>({date:'',lib:''}),cols:[['date','Date','date'],['lib','Libellé']]},
  rappels:{t:'Rappels',add:()=>({type:'anniv',qui:'',md:'',date:'',we:'avant',avant:0,note:''}),cols:[['type','Type','rtype'],['qui','Pour qui / quoi'],['md','Date','rdate'],['we','Si week-end ou férié','rwe'],['avant','Rappel','ravant'],['note','Message (facultatif)']]}
};
function field(t,i,[k,,type],v,row){
  const a=`data-t="${t}" data-i="${i}" data-k="${k}" ${canA?'':'disabled'}`;
  if(type==='acts'){const n=(row.no||[]).filter(c=>(draft.codes||[]).some(x=>x.code===c)).length,T=(draft.codes||[]).length;const md=modOf(row);return `<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><span style="font-size:13px">${md&&md.d===0?`<b>${esc(md.m.nom)}</b>`:md&&md.d<=10?`${esc(md.m.nom)} <span class="muted">(${md.plus?'+'+md.plus:''}${md.plus&&md.minus?' / ':''}${md.minus?'−'+md.minus:''})</span>`:n?`${T-n} sur ${T}`:'Toutes'}</span><button type="button" class="btn" data-acts="${i}" ${canA?'':'disabled'}>Choisir</button></div>`}
  if(type==='hor')return `<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><span style="font-size:13px">${esc(horSum(row))}</span><button type="button" class="btn" data-hor="${i}" ${canA?'':'disabled'}>${(row.hor||[]).length?'Modifier':'Définir'}</button></div>`;
  if(type==='rtype')return `<select ${a} data-rre="1"><option value="anniv" ${v!=='event'?'selected':''}>🎂 Anniversaire</option><option value="event" ${v==='event'?'selected':''}>📌 Événement</option></select>`;
  if(type==='rdate'){if(row.type==='event')return `<input type="date" data-t="${t}" data-i="${i}" data-k="date" value="${esc(row.date||'')}" ${canA?'':'disabled'} aria-label="Date de l'événement">`;
    const md=row.md||'';return `<span class="rdmd"><select data-rmd="${i}|d" ${canA?'':'disabled'} aria-label="Jour"><option value="">jour</option>${Array.from({length:31},(_,k)=>`<option ${md&&+md.slice(3)===k+1?'selected':''}>${k+1}</option>`).join('')}</select><select data-rmd="${i}|m" ${canA?'':'disabled'} aria-label="Mois"><option value="">mois</option>${MOIS.map((m,k)=>`<option value="${k+1}" ${md&&+md.slice(0,2)===k+1?'selected':''}>${m}</option>`).join('')}</select></span>`}
  if(type==='rwe')return `<select ${a}>${[['avant','rappeler le jour ouvré d\'avant'],['apres','rappeler le jour ouvré d\'après'],['jour','rappeler quand même ce jour-là']].map(([k,l])=>`<option value="${k}" ${(v||'avant')===k?'selected':''}>${l}</option>`).join('')}</select>`;
  if(type==='ravant')return `<select ${a}>${[[0,'le jour même'],[1,'1 jour ouvré avant'],[3,'3 jours ouvrés avant'],[5,'1 semaine avant']].map(([n,l])=>`<option value="${n}" ${+v===n?'selected':''}>${l}</option>`).join('')}</select>`;
  if(type==='suivi')return `<label class="svck"><input type="checkbox" data-suivi="${esc(row.code||'')}" data-svi="${i}" ${row.code&&suivis(draft).includes(row.code)||!row.code&&row._sv?'checked':''} ${canA?'':'disabled'}> suivi</label>`;
  if(type==='bool')return `<select ${a}><option value="1" ${v!==false?'selected':''}>Oui</option><option value="0" ${v===false?'selected':''}>Non</option></select>`;
  if(type==='lieu')return `<select ${a}>${(draft.lieux||[]).map(l=>`<option ${l.nom===v?'selected':''}>${esc(l.nom)}</option>`).join('')}</select>`;
  if(type==='fam')return `<select ${a}><option value=""></option>${(draft.familles||[]).filter(f=>f.grp!=='A').map(f=>`<option ${f.nom===v?'selected':''}>${esc(f.nom)}</option>`).join('')}</select>`;
  if(type==='grp')return `<select ${a}>${'ECPIA'.split('').map(g=>`<option ${g===v?'selected':''}>${g}</option>`).join('')}</select>`;
  if(type==='coul')return `<div style="display:flex;gap:6px;align-items:center"><span class="sw" style="background:${PAL[v]}"></span><select ${a}>${Object.keys(PAL).map(n=>`<option ${+n===+v?'selected':''}>${n}</option>`).join('')}</select></div>`;
  if(type==='code'&&!row._new&&t==='codes')return `<b>${esc(v)}</b>`;
  return `<input ${a} type="${type==='num'?'number':type==='date'?'date':'text'}" value="${esc(v??'')}">`;
}
const JL=['','Lundi','Mardi','Mercredi','Jeudi','Vendredi'],JC=['','lun','mar','mer','jeu','ven'];
function horSum(a){
  const L=(a.hor||[]).slice().sort((x,y)=>x.du<y.du?-1:1);if(!L.length)return 'Aucun';
  const cur=L.filter(h=>h.du<=TODAY).pop()||L[0],h=cur.h||{},g={};
  for(let d=1;d<=5;d++){const m=h[d+'M']||'',p=h[d+'A']||'';if(m&&m===p)(g[m]=g[m]||[]).push(JC[d]);else{if(m)(g[m]=g[m]||[]).push(JC[d]+' mat.');if(p)(g[p]=g[p]||[]).push(JC[d]+' ap.-m.')}}
  const t=Object.entries(g).map(([k,v])=>(k==='I'?'Inactivité':k)+' : '+v.join(', ')).join(' · ')||'Aucune particularité';
  return t+(cur.alt?' · semaine B différente (1 sem. sur 2)':'')+(L.length>1?` (${L.length} périodes)`:'');
}
let horI=null;
function horRender(){
  const a=draft.agents[horI];$('#horT').textContent='Horaire type de '+(a.nom||'cet agent');
  const L=(a.hor=a.hor||[]);L.sort((x,y)=>(x.du||'')<(y.du||'')?-1:1);
  const opts=v=>`<option value="" ${!v?'selected':''}>Normal</option><option value="I" ${v==='I'?'selected':''}>Inactivité (temps partiel)</option>${(draft.lieux||[]).filter(l=>l.nom!==a.lieu).map(l=>`<option ${v===l.nom?'selected':''}>${esc(l.nom)}</option>`).join('')}`;
  $('#horB').innerHTML=L.length?L.map((p,pi)=>`<div style="border:1px solid var(--line);border-radius:10px;padding:12px;margin-bottom:10px">
   <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:8px"><label class="muted" style="font-size:13px;display:flex;gap:8px;align-items:center">Valable à partir du <input type="date" data-hdu="${pi}" value="${esc(p.du||'')}"></label>${L.length>1?`<button type="button" class="btn" data-hdel="${pi}" style="margin-left:auto">Supprimer cette période</button>`:''}</div>
   <label class="halt"><input type="checkbox" data-halt="${pi}" ${p.alt?'checked':''}> Horaire différent <b>une semaine sur deux</b></label>
   ${(p.alt?[['h','Semaine A',p.du?`semaine du ${fmt(monday(p.du),{day:'numeric',month:'short'})}, puis une semaine sur deux`:''],['h2','Semaine B',p.du?`semaine du ${fmt(addD(monday(p.du),7),{day:'numeric',month:'short'})}, puis une semaine sur deux`:'']]:[['h','','']]).map(([hk,ti,sub])=>`${ti?`<h5 class="hwk">${ti} <small class="muted">${esc(sub)}</small></h5>`:''}<div class="scroll"><table class="t pt"><thead><tr><th></th>${[1,2,3,4,5].map(d=>`<th>${JL[d]}</th>`).join('')}</tr></thead><tbody>${['M','A'].map(dj=>`<tr><th>${dji(dj)} ${dj==='M'?'Matin':'Après-midi'}</th>${[1,2,3,4,5].map(d=>`<td><select data-hp="${pi}" data-hw="${hk}" data-hk="${d}${dj}" aria-label="${ti} ${JL[d]} ${dj==='M'?'matin':'après-midi'}">${opts(p[hk]?.[d+dj])}</select></td>`).join('')}</tr>`).join('')}</tbody></table></div>`).join('')}</div>`).join('')
   :`<div class="empty" style="padding:20px">Aucun horaire type pour cet agent.</div>`;
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-hor],#horAdd,#horOk,[data-hdel]');if(!b)return;
  if(b.dataset.hor!==undefined){horI=+b.dataset.hor;horRender();$('#horDlg').showModal();return}
  const a=draft.agents[horI];
  if(b.id==='horAdd'){const L=a.hor=a.hor||[];const last=L[L.length-1];L.push({du:L.length?TODAY:cfg.annee+'-01-01',h:JSON.parse(JSON.stringify(last?.h||{}))});horRender();return}
  if(b.dataset.hdel!==undefined){a.hor.splice(+b.dataset.hdel,1);horRender();return}
  if(b.id==='horOk'){$('#horDlg').close();body()}
});
document.addEventListener('change',e=>{const t=e.target;if(horI==null||!t.closest('#horDlg'))return;const a=draft.agents[horI];
  if(t.dataset.hdu!==undefined){a.hor[+t.dataset.hdu].du=t.value}
  if(t.dataset.halt!==undefined){const p=a.hor[+t.dataset.halt];p.alt=t.checked;if(t.checked&&!p.h2)p.h2=JSON.parse(JSON.stringify(p.h||{}));if(!t.checked){delete p.alt;delete p.h2}horRender()}
  if(t.dataset.hdu!==undefined&&a.hor[+t.dataset.hdu]?.alt)horRender();
  if(t.dataset.hp!==undefined){const P=a.hor[+t.dataset.hp],w=t.dataset.hw||'h';const h=P[w]=P[w]||{};if(t.value)h[t.dataset.hk]=t.value;else delete h[t.dataset.hk]}});
$('#horDlg').addEventListener('close',()=>{if(route==='parametres')body()});

/* ---------- activités attribuées par agent (paramètres) ---------- */
let actI=null;
function actRender(){const a=draft.agents[actI],no=new Set(a.no||[]),C=draft.codes||[];
  $('#actN').textContent=`${C.filter(c=>!no.has(c.code)).length} sur ${C.length} attribuée(s)`;
  const fams=[...(draft.familles||[]).filter(f=>f.grp!=='A').map(f=>f.nom),...new Set(C.map(c=>c.fam).filter(f=>!(draft.familles||[]).some(x=>x.nom===f)))];
  const qw=norm(AQ).split(/\s+/).filter(Boolean),hit=c=>!qw.length||qw.every(w=>norm(c.code+' '+(c.lib||'')+' '+c.fam).includes(w));
  $('#actB').innerHTML=fams.map(f=>{const L0=C.filter(c=>c.fam===f&&c.actif!==false),L=L0.filter(hit);if(!L.length)return '';const k=L0.filter(c=>!no.has(c.code)).length;
    return `<details class="actf" ${qw.length||(k&&k<L0.length)||ui.actOpen?.[f]?'open':''} data-actf="${esc(f)}"><summary><input type="checkbox" data-actfam="${esc(f)}" ${k===L.length?'checked':''} aria-label="Toute la famille ${esc(f)}"><b>${esc(f)}</b><span class="pgn">${k}/${L0.length}</span>${k===L0.length?'<span class="acttag ok">toutes</span>':k?'<span class="acttag">en partie</span>':'<span class="acttag no">aucune</span>'}</summary>
    <div class="actl">${L.map(c=>`<label><input type="checkbox" data-actcode="${esc(c.code)}" ${no.has(c.code)?'':'checked'}><span class="chip" style="background:${GRP[(draft.familles||[]).find(x=>x.nom===c.fam)?.grp]?.[0]||'#eee'}">${esc(c.code)}</span><span class="muted">${esc(c.lib||'')}</span></label>`).join('')}</div></details>`}).join('');
  if(!$('#actB').innerHTML)$('#actB').innerHTML='<p class="muted" style="padding:8px">Aucune activité ne correspond.</p>';
  document.querySelectorAll('[data-actfam]').forEach(x=>{const L=C.filter(c=>c.fam===x.dataset.actfam),k=L.filter(c=>!no.has(c.code)).length;x.indeterminate=k>0&&k<L.length});
  $('#actCopy').innerHTML='<option value="">—</option>'+draft.agents.map((o,j)=>j===actI?'':`<option value="${j}">${esc(o.nom)}</option>`).join('');
  modSync();
}


/* ---------- fiche agent (paramètres) ---------- */
let AQ='';ui.agSel=ui.agSel??0;ui.agF=ui.agF||'actifs';ui.agQ=ui.agQ||'';ui.actOpen=ui.actOpen||{};
const ACT_INNER=()=>`<div class="actmod"><span class="actml">Modèle</span><select id="actMod" aria-label="Modèle d'activités"></select><button type="button" class="btn sm pri" id="actModApply">Appliquer le modèle</button><span class="actsp"></span><button type="button" class="btn sm" id="actModSave">Enregistrer ces choix comme modèle…</button><button type="button" class="btn sm" id="actModDel" hidden>Supprimer le modèle</button>
 <div id="actModForm" class="actmf" hidden><input id="actModName" placeholder="Nom du modèle (ex. Classique)" aria-label="Nom du modèle"><label class="icc" style="font-size:13px"><input type="checkbox" id="actModDef"> Modèle des nouveaux agents</label><button type="button" class="btn sm pri" id="actModOk">Enregistrer</button><button type="button" class="btn sm" id="actModCancel">Annuler</button></div>
 <p id="actModMsg" class="muted" style="margin:0;width:100%;font-size:12.5px"></p></div>
<div class="actbar"><label class="psf actq">${svg('<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',15)}<input type="search" id="actQ" placeholder="Tape : atelier, EI-ORI, santé…" aria-label="Chercher une activité" autocomplete="off" value="${esc(AQ)}"></label><button type="button" class="btn sm" data-actall="1">Tout cocher</button><button type="button" class="btn sm" data-actall="0">Tout décocher</button><label class="muted" style="font-size:13px;display:flex;gap:6px;align-items:center">Reprendre les choix de<select id="actCopy"></select></label><span id="actN" class="muted" style="margin-left:auto;font-size:13px"></span></div>
<div id="actB" class="actb"></div>
`;
function agBadges(a){const n=(a.no||[]).filter(c=>(draft.codes||[]).some(x=>x.code===c&&x.actif!==false)).length,T=(draft.codes||[]).filter(x=>x.actif!==false).length,md=modOf(a);
  const hs=horSum(a);
  return `${hs!=='Aucun'?`<span class="fa-agb hor" title="Horaire type">${esc(hs)}</span>`:''}<span class="fa-agb" title="Activités attribuées">${md&&md.d===0?esc(md.m.nom):n?`${T-n}/${T} activités`:'Toutes activités'}</span>${!a.email?'<span class="fa-agb warn" title="Pas d\'e-mail de compte">sans compte</span>':''}`}
function agList(){const L=(draft.agents||[]).map((a,i)=>({a,i})).filter(({a})=>(ui.agF==='tous'||(ui.agF==='actifs')===(a.actif!==false))&&(!ui.agQ||norm(a.nom+' '+(a.email||'')).includes(norm(ui.agQ))));
  return L.length?L.map(({a,i})=>`<button type="button" class="fa-agi${i===ui.agSel?' on':''}${a.actif===false?' off':''}" data-agsel="${i}"><span class="fa-agav" style="background:${lieuBg(a.lieu)}">${esc((a.nom||'?').slice(0,2).toUpperCase())}</span><span class="fa-agt"><b>${esc(a.nom||'Nouvel agent')}</b><span class="fa-agbs">${agBadges(a)}</span></span></button>`).join(''):'<p class="muted" style="padding:10px">Aucun agent.</p>'}
function agPanel(){const i=Math.min(ui.agSel,(draft.agents||[]).length-1);ui.agSel=i;const a=draft.agents[i];if(!a)return '<div class="empty">Aucun agent. Clique sur « + Ajouter un agent ».</div>';actI=i;
  const dis=canA?'':'disabled',L=(a.hor||[]).slice().sort((x,y)=>x.du<y.du?-1:1),cur=L.filter(h=>h.du<=TODAY).pop()||L[0];
  const half=(k)=>{const v=cur?.h?.[k];return `<span class="hh ${v==='I'?'hi':v?'hl':'hn'}" ${v&&v!=='I'?`style="background:${lieuBg(v)}"`:''}>${dji(k.slice(-1),11)}<em>${v==='I'?'—':v?esc(v):esc(a.lieu||'')}</em></span>`};
  return `<div class="fa-agph"><span class="fa-agav big" style="background:${lieuBg(a.lieu)}">${esc((a.nom||'?').slice(0,2).toUpperCase())}</span><div><h4>${esc(a.nom||'Nouvel agent')}</h4><span class="muted">${a.actif===false?'Inactif · reste dans les bilans':'Actif'}${a.email?' · '+esc(a.email):''}</span></div></div>
  <div class="fa-agcard"><h5>${svg('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>',16)} Identité</h5><div class="fa-agg">
   <label class="plf"><span>Prénom (tel qu'il apparaît dans le planning)</span><input data-t="agents" data-i="${i}" data-k="nom" value="${esc(a.nom||'')}" ${dis}></label>
   <label class="plf"><span>Nom complet (affiché sur son compte)</span><input data-t="agents" data-i="${i}" data-k="nc" value="${esc(a.nc||'')}" placeholder="ex. Nadina D'Arcangelo" maxlength="60" ${dis}></label>
   <label class="plf"><span>E-mail du compte (relie l'agent à son compte)</span><input type="email" data-t="agents" data-i="${i}" data-k="email" value="${esc(a.email||'')}" placeholder="prenom.nom@cdmetiers.be" ${dis}></label>
   <div class="plf"><span>Statut</span><label class="fa-sw2"><input type="checkbox" data-agact="${i}" ${a.actif!==false?'checked':''} ${dis}><i></i><b>${a.actif!==false?'Actif':'Inactif'}</b></label></div>
   <div class="plf"><span>Quota de congés (jours)</span><span class="fa-stp"><button type="button" class="btn sm" data-agq="${i}|-1" aria-label="Moins" ${dis}>−</button><input type="number" data-t="agents" data-i="${i}" data-k="quota" value="${a.quota??''}" ${dis}><button type="button" class="btn sm" data-agq="${i}|1" aria-label="Plus" ${dis}>+</button></span></div></div></div>
  <div class="fa-agcard"><h5><span aria-hidden="true">🎂</span> Anniversaire <small class="muted">jour et mois seulement</small></h5>
   <div class="fa-bd"><label class="plf"><span>Jour</span><select data-agbd="${i}|d" ${dis}><option value="">—</option>${Array.from({length:31},(_,k)=>`<option ${a.anniv&&+a.anniv.slice(3)===k+1?'selected':''}>${k+1}</option>`).join('')}</select></label>
   <label class="plf"><span>Mois</span><select data-agbd="${i}|m" ${dis}><option value="">—</option>${MOIS.map((m,k)=>`<option value="${k+1}" ${a.anniv&&+a.anniv.slice(0,2)===k+1?'selected':''}>${m}</option>`).join('')}</select></label>
   <label class="fa-bdok"><input type="checkbox" data-agbdok="${i}" ${a.annivOk!==false?'checked':''} ${dis}> Afficher à l'équipe <small class="muted">(avec l'accord de l'agent)</small></label></div>
   <p class="muted" style="font-size:12.5px;margin:6px 0 0">Un 🎂 apparaît dans le planning ce jour-là (ou le vendredi avant s'il tombe un week-end) et l'agent est accueilli par un petit message à sa connexion.</p></div>
  <div class="fa-agcard"><h5>${svg('<path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',16)} Lieu habituel</h5>
   <div class="fa-agrad" role="radiogroup" aria-label="Lieu habituel">${(draft.lieux||[]).map(l=>`<label class="fa-agr"><input type="radio" name="agLieu${i}" data-t="agents" data-i="${i}" data-k="lieu" value="${esc(l.nom)}" ${l.nom===a.lieu?'checked':''} ${dis}><span style="--lc:${lieuBg(l.nom)}">${esc(l.nom)}</span></label>`).join('')}</div></div>
  <div class="fa-agcard"><h5>${svg('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/>',16)} Horaire type <small class="muted">TAD, temps partiel</small><button type="button" class="btn sm" data-hor="${i}" ${dis} style="margin-left:auto">${L.length?'Modifier':'Définir'}</button></h5>
   ${cur?`<div class="hstrip fa-agstrip">${[1,2,3,4,5].map(d=>`<div class="hday"><b>${JL[d].slice(0,3)}</b>${half(d+'M')}${half(d+'A')}</div>`).join('')}</div><p class="muted" style="font-size:12.5px;margin:6px 0 0">Depuis le ${esc(fmt(cur.du,{day:'numeric',month:'long',year:'numeric'}))}${L.length>1?` · ${L.length} périodes`:''}</p>`:'<p class="muted" style="margin:0">Aucun horaire type : toutes les demi-journées au lieu habituel.</p>'}</div>
  <div class="fa-agcard" id="actBox"><h5>${svg('<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',16)} Activités attribuées</h5>
   <p class="muted" style="margin:0 0 8px;font-size:13px">Cochées = l'agent peut les recevoir (pinceau, case, remplacements, planification). Les absences restent toujours possibles.</p>${ACT_INNER()}</div>`}
function agEditor(){return `<div class="fa-age"><aside class="fa-agl"><div class="fa-agtools"><label class="psf">${svg('<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',15)}<input type="search" id="agQ" placeholder="Chercher un agent" value="${esc(ui.agQ)}"></label>
   <div class="aseg">${[['actifs','Actifs'],['inactifs','Inactifs'],['tous','Tous']].map(([k,t])=>`<button type="button" data-agf="${k}" class="${ui.agF===k?'on':''}">${t}</button>`).join('')}</div></div>
   <div class="fa-agls" id="agLs">${agList()}</div>${canA?'<button type="button" class="btn" id="agAdd">+ Ajouter un agent</button>':''}</aside>
  <section class="fa-agp" id="agP">${agPanel()}</section></div>`}
function agMount(){if(!$('#agP'))return;if(draft.agents?.[ui.agSel]){$('#actModForm')&&($('#actModForm').hidden=true);actRender()}}
const agRefreshList=()=>{const l=$('#agLs');if(l)l.innerHTML=agList()};
const agRepaint=()=>{const pnl=$('#agP');if(!pnl)return;const y=pnl.scrollTop,op=[...document.querySelectorAll('#actB details')].map(d=>d.open);pnl.innerHTML=agPanel();agMount();document.querySelectorAll('#actB details').forEach((d,i)=>{if(op[i]!==undefined)d.open=op[i]});agRefreshList()};
document.addEventListener('click',e=>{if(route!=='parametres')return;const t=e.target;
  const s2=t.closest('[data-agsel]');if(s2){ui.agSel=+s2.dataset.agsel;AQ='';agRepaint();$('#agP')?.scrollIntoView({block:'nearest'});return}
  const f=t.closest('[data-agf]');if(f){ui.agF=f.dataset.agf;document.querySelectorAll('[data-agf]').forEach(x=>x.classList.toggle('on',x===f));agRefreshList();return}
  const q=t.closest('[data-agq]');if(q){const [i,d]=q.dataset.agq.split('|').map(Number);const a=draft.agents[i];a.quota=Math.max(0,(+a.quota||0)+d);const inp=document.querySelector(`[data-t="agents"][data-i="${i}"][data-k="quota"]`);if(inp)inp.value=a.quota;return}
  if(t.closest('#agAdd')){const row=TB.agents.add();const m=(draft.modeles||[]).find(x=>x.def);if(m){const ok=new Set(m.ok);row.no=(draft.codes||[]).map(c=>c.code).filter(c=>!ok.has(c))}draft.agents.push(row);ui.agSel=draft.agents.length-1;ui.agF='tous';body();setTimeout(()=>document.querySelector(`[data-i="${ui.agSel}"][data-k="nom"]`)?.focus(),50);return}});
document.addEventListener('change',e=>{const t=e.target;if(route!=='parametres')return;
  if(t.dataset.agact!==undefined){draft.agents[+t.dataset.agact].actif=t.checked;agRepaint();return}
  if(t.dataset.rre){setTimeout(body,0);return}
  if(t.dataset.rmd){const i=+t.dataset.rmd.split('|')[0],r=draft.rappels[i],d=document.querySelector(`[data-rmd="${i}|d"]`).value,m=document.querySelector(`[data-rmd="${i}|m"]`).value;
    if(d&&m){const max=[31,29,31,30,31,30,31,31,30,31,30,31][m-1];if(+d>max){flash(`${MOIS[m-1]} n'a que ${max} jours.`,true);t.value='';r.md='';return}r.md=pad(m)+'-'+pad(d)}else r.md='';pDirtySoon();return}
  if(t.dataset.agbdok!==undefined){const a=draft.agents[+t.dataset.agbdok];if(t.checked)delete a.annivOk;else a.annivOk=false;pDirtySoon();return}
  if(t.dataset.agbd){const i=+t.dataset.agbd.split('|')[0],a=draft.agents[i],d=document.querySelector(`[data-agbd="${i}|d"]`).value,m=document.querySelector(`[data-agbd="${i}|m"]`).value;
    if(d&&m){const max=[31,29,31,30,31,30,31,31,30,31,30,31][m-1];if(+d>max){flash(`${MOIS[m-1]} n'a que ${max} jours.`,true);t.value='';delete a.anniv;return}a.anniv=pad(m)+'-'+pad(d)}else delete a.anniv;pDirtySoon();return}
  if(t.closest?.('#agP')&&t.dataset.t==='agents')setTimeout(()=>{if(t.dataset.k==='lieu'||t.dataset.k==='nom')agRepaint();else agRefreshList()},0);
  if(t.closest?.('#actBox'))setTimeout(agRefreshList,0)});
document.addEventListener('input',e=>{const t=e.target;if(t.id==='agQ'){ui.agQ=t.value;agRefreshList()}if(t.id==='actQ'){AQ=t.value;actRender();const q=$('#actQ');if(q&&document.activeElement!==q){q.focus();q.setSelectionRange(q.value.length,q.value.length)}}});
document.addEventListener('toggle',e=>{if(e.target.matches?.('details.actf')&&!AQ){ui.actOpen[e.target.dataset.actf]=e.target.open}},true);
$('#horDlg').addEventListener('close',()=>{if(route==='parametres')setTimeout(agRepaint,0)});
/* modèles d'activités : draft.modeles = [{nom, ok:[codes attribués], def:bool}] */
const okOf=a=>{const no=new Set(a.no||[]);return (draft.codes||[]).map(c=>c.code).filter(c=>!no.has(c))};
const sameSet=(x,y)=>x.length===y.length&&x.every(v=>y.includes(v));
function modOf(a){const ok=okOf(a);if(ok.length===(draft.codes||[]).length&&!(draft.modeles||[]).some(m=>sameSet(m.ok,ok)))return null;
  let best=null;for(const m of draft.modeles||[]){const M=new Set(m.ok);const plus=ok.filter(c=>!M.has(c)).length,minus=m.ok.filter(c=>!ok.includes(c)&&(draft.codes||[]).some(x=>x.code===c)).length;const d=plus+minus;if(!best||d<best.d)best={m,d,plus,minus}}return best}
function modSync(){const L=draft.modeles||[],sel=$('#actMod'),cur=sel.value;
  sel.innerHTML=L.length?L.map((m,j)=>`<option value="${j}">${esc(m.nom)}${m.def?' (nouveaux agents)':''} · ${m.ok.length} activités</option>`).join(''):'<option value="">Aucun modèle pour l\'instant</option>';
  if(cur&&L[+cur])sel.value=cur;else{const b=modOf(draft.agents[actI]);if(b&&b.d===0)sel.value=String(L.indexOf(b.m))}
  $('#actModApply').disabled=!L.length;$('#actModDel').hidden=!L.length;
  const b=modOf(draft.agents[actI]);$('#actModMsg').textContent=b?(b.d===0?`Correspond exactement au modèle « ${b.m.nom} ».`:`Proche du modèle « ${b.m.nom} » (${b.plus?'+'+b.plus:''}${b.plus&&b.minus?' / ':''}${b.minus?'−'+b.minus:''}).`):(L.length?'':'Astuce : règle les activités d\'un agent type, puis « Enregistrer ces choix comme modèle » pour l\'appliquer en un clic aux autres.')}
document.addEventListener('click',e=>{const t=e.target;if(!t.closest?.('#actBox'))return;
  if(t.id==='actModApply'){const m=(draft.modeles||[])[+$('#actMod').value];if(!m)return;const ok=new Set(m.ok);draft.agents[actI].no=(draft.codes||[]).map(c=>c.code).filter(c=>!ok.has(c));actRender();$('#actModMsg').textContent=`Modèle « ${m.nom} » appliqué. Ajoute ou retire ensuite ce qui convient.`;return}
  if(t.id==='actModSave'){$('#actModForm').hidden=false;const m=(draft.modeles||[])[+$('#actMod').value];$('#actModName').value=m?m.nom:((draft.modeles||[]).length?'':'Classique');$('#actModDef').checked=!!m?.def||!(draft.modeles||[]).length;$('#actModName').focus();return}
  if(t.id==='actModCancel'){$('#actModForm').hidden=true;return}
  if(t.id==='actModOk'){const n=$('#actModName').value.trim();if(!n){$('#actModName').focus();return}
    const L=draft.modeles=draft.modeles||[];let m=L.find(x=>x.nom.toLowerCase()===n.toLowerCase());if(!m){m={nom:n};L.push(m)}m.ok=okOf(draft.agents[actI]);
    if($('#actModDef').checked)L.forEach(x=>x.def=x===m);else m.def=false;
    $('#actModForm').hidden=true;$('#actMod').value=String(L.indexOf(m));modSync();$('#actModMsg').textContent=`Modèle « ${m.nom} » enregistré (${m.ok.length} activités). Pense à « Enregistrer les paramètres ».`;return}
  if(t.id==='actModDel'){const L=draft.modeles||[],j=+$('#actMod').value;if(!L[j])return;const n=L[j].nom;L.splice(j,1);$('#actMod').value='';modSync();$('#actModMsg').textContent=`Modèle « ${n} » supprimé (les agents gardent leurs choix).`;return}
});
document.addEventListener('keydown',e=>{if(e.target.id==='actModName'&&e.key==='Enter'){e.preventDefault();$('#actModOk').click()}});
const actSet=(code,on)=>{const a=draft.agents[actI],no=new Set(a.no||[]);if(on)no.delete(code);else no.add(code);a.no=[...no]};
document.addEventListener('click',e=>{
  if(!e.target.closest('#actBox'))return;
  const al=e.target.closest('[data-actall]');if(al){draft.agents[actI].no=al.dataset.actall==='1'?[]:(draft.codes||[]).map(c=>c.code);actRender();return}
});
document.addEventListener('change',e=>{const t=e.target;if(!t.closest?.('#actBox'))return;
  if(t.dataset.actcode!==undefined){actSet(t.dataset.actcode,t.checked);const op=[...document.querySelectorAll('#actB details')].map(d=>d.open);actRender();document.querySelectorAll('#actB details').forEach((d,i)=>d.open=op[i]);return}
  if(t.id==='actCopy'&&t.value!==''){draft.agents[actI].no=[...(draft.agents[+t.value].no||[])];actRender()}});
document.addEventListener('click',e=>{const x=e.target.closest?.('#actB [data-actfam]');if(!x)return;e.preventDefault();e.stopPropagation();
  const f=x.dataset.actfam,L=(draft.codes||[]).filter(c=>c.fam===f),no=new Set(draft.agents[actI].no||[]),all=L.every(c=>!no.has(c.code));
  L.forEach(c=>actSet(c.code,!all));const op=[...document.querySelectorAll('#actB details')].map(d=>d.open);actRender();document.querySelectorAll('#actB details').forEach((d,i)=>d.open=op[i])},true);
/* favoris de l'équipe (Paramètres) */
const fvList=()=>Array.isArray(draft.favoris)?draft.favoris:[...FAV_DEF];
const fvKnown=c=>(draft.codes||[]).some(x=>x.code===c)||(draft.absences||[]).some(a=>a.nom===c);
function favEdInner(){const L=fvList(),dis=canA?'':'disabled';
  return `<ol class="fvl">${L.map((c,i)=>{const k=fvKnown(c),o=(draft.codes||[]).find(x=>x.code===c);return `<li class="fvi${k&&o?.actif!==false?'':' fvbad'}"><span class="fvn">${i+1}</span><span class="chip" style="background:${bg(c)}">${esc(c)}</span><span class="pl">${esc(o?.lib||(k?'Absence':'code inconnu'))}${o?.actif===false?' · inactive':''}</span><span class="fvb"><button type="button" class="btn sm" data-fvmv="${i}|-1" ${i&&canA?'':'disabled'} aria-label="Monter ${esc(c)}">↑</button><button type="button" class="btn sm" data-fvmv="${i}|1" ${i<L.length-1&&canA?'':'disabled'} aria-label="Descendre ${esc(c)}">↓</button><button type="button" class="btn sm" data-fvdel="${i}" ${dis} aria-label="Retirer ${esc(c)} des favoris">✕</button></span></li>`}).join('')||'<li class="muted">Aucun favori : le bloc « Favoris » de la palette ne montrera que la gomme et les favoris personnels.</li>'}</ol>
  <div class="fvadd"><input class="cb" id="fvIn" data-nofav="1" role="combobox" aria-autocomplete="list" placeholder="Ajouter une activité : tape quelques lettres…" aria-label="Activité à ajouter aux favoris de l'équipe" autocomplete="off" ${dis}><button type="button" class="btn sm" id="fvAddGo" ${dis}>+ Ajouter</button><button type="button" class="btn sm" id="fvDef" ${dis} title="${esc(FAV_DEF.join(', '))}">Revenir à la liste conseillée</button></div>`}
function favEditor(){return `<p class="muted psh">Ces activités sont en tête de la palette d'encodage (touches 1 à 9 pour les neuf premières) et en tête des listes de codes, pour tous les contributeurs et administrateurs. La liste conseillée reprend les 12 activités les plus encodées en 2026. Chacun peut aussi ajouter ses propres favoris avec l'étoile, dans la palette.</p><div id="fvEd">${favEdInner()}</div>`}
function favFocusGo(){if(!ui.favFocus)return;ui.favFocus=false;const go=()=>{const el=$('#fvSec');if(!el)return;el.scrollIntoView({block:'start'});const h=el.querySelector('.pssub');if(h){h.tabIndex=-1;h.focus({preventScroll:true})}};requestAnimationFrame(go);setTimeout(go,250)}
function fvSet(L){draft.favoris=L;const el=$('#fvEd');if(el)el.innerHTML=favEdInner();pDirtySoon()}
document.addEventListener('click',e=>{if(route!=='parametres'||!canA)return;const t=e.target.closest?.('[data-fvmv],[data-fvdel],#fvAddGo,#fvDef');if(!t)return;const L=[...fvList()];
  if(t.dataset.fvmv){const [i,d]=t.dataset.fvmv.split('|').map(Number);[L[i],L[i+d]]=[L[i+d],L[i]];fvSet(L);document.querySelector(`[data-fvmv="${i+d}|${d}"]`)?.focus();return}
  if(t.dataset.fvdel){L.splice(+t.dataset.fvdel,1);fvSet(L);return}
  if(t.id==='fvDef'){fvSet([...FAV_DEF]);return}
  const inp=$('#fvIn'),c=inp.value.trim(),r=$('#pRes');if(!c)return inp.focus();
  if(!fvKnown(c)){if(r)r.textContent=`Favoris : « ${c} » n'est pas une activité connue. Choisis-la dans la liste.`;return}
  if(L.includes(c)){if(r)r.textContent=`« ${c} » est déjà dans les favoris.`;return}
  L.push(c);fvSet(L);if(r)r.textContent='';setTimeout(()=>$('#fvIn')?.focus(),0)});
document.addEventListener('keydown',e=>{if(e.target.id==='fvIn'&&e.key==='Enter'&&!$('#cbPop')){e.preventDefault();$('#fvAddGo')?.click()}});
V.parametres=()=>{
  if(!draft){draft=JSON.parse(JSON.stringify(cfgW()))}
  const tbl=(t,o={})=>{const d=TB[t],list=draft[t]||[];
    return `<div class="psbar">${d.help&&!o.nohelp?`<p class="muted psh">${d.help}</p>`:'<span></span>'}<div class="psact">${t==='codes'?`<select data-pfa="codes" aria-label="Afficher"><option value="">Toutes</option><option value="1">Actives seulement</option><option value="0">Inactives seulement</option></select>`:''}${o.filter?`<label class="psf">${svg('<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',15)}<input type="search" data-pf="${t}" placeholder="${o.filter}" aria-label="${o.filter}"></label>`:''}${canA?`<button class="btn sm" data-add="${t}">+ Ajouter</button>`:''}</div></div>
    <div class="wrap pswrap"><table class="t pt" data-ptab="${t}"><thead><tr>${d.cols.map(c=>`<th>${c[1]}</th>`).join('')}${(t==='feries'||t==='codes'||t==='rappels')&&canA?'<th></th>':''}</tr></thead><tbody>${list.map((r,i)=>`<tr${r.actif===false?' class="roff"':''}>${d.cols.map(c=>`<td>${field(t,i,c,r[c[0]],r)}</td>`).join('')}${(t==='feries'||t==='rappels'||t==='codes'&&r._new)&&canA?`<td><button class="btn" data-del="${t}:${i}" aria-label="Supprimer">✕</button></td>`:t==='codes'&&canA?'<td></td>':''}</tr>`).join('')}</tbody></table></div>`};
  const sub=(t,x)=>`<h4 class="pssub">${t}</h4>${x}`;
  const nA=(draft.agents||[]).filter(a=>a.actif!==false).length;
  const S=[
   {k:'agents',t:'Agents',c:'#3fa9dc',i:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-3.5 3-6 7-6s7 2.5 7 6"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14c3 0 5 2 5 5"/>',d:'Prénom, compte, lieu habituel, horaire type, activités attribuées, congés',n:`${nA} actif(s)`,x:agEditor()},
   {k:'activites',t:'Activités et familles',c:'#a58cc4',i:'<path d="M4 6h16M4 12h10M4 18h7"/><circle cx="18" cy="16" r="3"/>',d:'Codes, libellés, familles, objectifs annuels, favoris de l\'équipe',n:`${(draft.codes||[]).filter(c=>c.actif!==false).length} actives${(draft.codes||[]).some(c=>c.actif===false)?` · ${(draft.codes||[]).filter(c=>c.actif===false).length} inactive(s)`:''}`,x:sub('Activités',`<div class="svbar"><span><b>Suivi (bilans)</b> : ${suivis(draft).filter(c=>(draft.codes||[]).some(x=>x.code===c)).length} code(s) suivi(s) sur ${(draft.codes||[]).length}. Les codes suivis sont ceux mis en avant dans le Bilan et le Tableau de bord ; tous restent disponibles pour l'encodage.</span>${canA?'<span class="svbtn"><button type="button" class="btn sm" data-svall="2026">Comme en 2026</button><button type="button" class="btn sm" data-svall="all">Tout cocher</button><button type="button" class="btn sm" data-svall="none">Tout décocher</button></span>':''}</div>`+tbl('codes',{filter:'Filtrer : code, libellé, famille'}))+sub('Familles et objectifs',tbl('familles'))+`<div id="fvSec">${sub('Favoris de l\'équipe',favEditor())}</div>`},
   {k:'lieux',t:'Lieux et absences',c:'#5fc59e',i:'<path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',d:'Lieux de travail, motifs d\'absence et leurs couleurs',n:`${(draft.lieux||[]).length} lieux · ${(draft.absences||[]).length} absences`,x:`<div class="ps2">${sub('Lieux',tbl('lieux'))}<div>${sub('Absences',tbl('absences'))}</div></div>`+sub('Règle de télétravail (TAD)',`<div class="pstad"><label>Maximum par semaine<span><input type="number" min="0" max="5" step="0.5" data-tad="tadW" value="${draft.tadW??''}" style="width:90px" ${canA?'':'disabled'}> jours</span></label><label>Maximum par mois<span><input type="number" min="0" max="23" step="0.5" data-tad="tadM" value="${draft.tadM??''}" style="width:90px" ${canA?'':'disabled'}> jours</span></label><p class="muted">Laisse vide s'il n'y a pas de limite. Une demi-journée en TAD compte 0,5 jour ; le TAD prévu par l'horaire type est compté. Au-delà, « À vérifier » (écran Encoder) et le Bilan (Lieux) le signalent.</p></div>`)},
   {k:'cal',t:'Année et jours fériés',c:'#f39008',i:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4"/>',d:'Année du planning, jours fériés et fermetures',n:`${draft.annee} · ${(draft.feries||[]).length} jours`,x:`<div class="psyr"><label>Année du planning <input type="number" data-t="annee" value="${draft.annee}" style="width:110px" ${canA?'':'disabled'}></label><span class="muted">Année en cours pour toute l'équipe. Les années précédentes restent consultables (sélecteur d'année dans le menu).</span></div>
  <div class="psyr2"><label class="svck"><input type="checkbox" data-nxo ${draft.nextOpen?'checked':''} ${canA?'':'disabled'}> Ouvrir <b>${+draft.annee+1}</b> à l'avance (consultation et encodage), sans changer l'année en cours</label>${canA?`<button type="button" class="btn" data-nya>Passer à ${+draft.annee+1}…</button>`:''}</div>`+sub('Jours fériés et fermetures',tbl('feries',{nohelp:1}))},
   {k:'rappels',t:'Rappels de l\'équipe',c:'#d4508b',i:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',d:'Anniversaires et dates à ne pas oublier pour des personnes hors planning (responsable, partenaires…)',n:`${(draft.rappels||[]).length} rappel(s)`,x:tbl('rappels',{nohelp:1})+`<p class="muted psh" style="margin-top:8px">Le jour venu (ou quelques jours avant, selon le choix), un bandeau le rappelle à tous à la connexion, et le rappel apparaît dans « Ma journée ». Pour un anniversaire, seuls le jour et le mois sont gardés. Pour les agents du planning, l'anniversaire se met plutôt dans leur fiche (Agents).</p>`},
   {k:'regles',t:'Règles des demandes',c:'#f39008',i:'<path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z"/><path d="M9 12l2 2 4-4"/>',d:'Maximum d\'absents, délai de prévenance et périodes bloquées pour les demandes d\'absence',n:(()=>{const g=draft.regles||{},n=[g.maxAbs&&'max '+g.maxAbs+' absent(s)',g.delai&&g.delai+' j de prévenance',(g.blocs||[]).length&&(g.blocs||[]).length+' période(s) bloquée(s)'].filter(Boolean);return n.join(' · ')||'aucune règle'})(),x:regEditor()},
   {k:'couv',t:'Couverture des besoins',c:'#e5484d',i:'<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1v-6h3zM3 19a2 2 0 0 0 2 2h1v-6H3z"/>',d:'Minimum de personnes par activité, jour par jour (matin / après-midi)',n:`${covRules(draft).length} besoin(s)`,x:covEditor()},
   {k:'acces',t:'Accès à l\'application',c:'#14233a',i:'<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',d:'Qui peut se connecter, et avec quel rôle',n:'',x:`<p class="muted psh"><b>Lecteur</b> : consulte. <b>Contributeur</b> : encode aussi. <b>Administrateur</b> : encode, règle les paramètres et les accès. Le compte (e-mail + mot de passe provisoire) se crée d'abord dans Supabase → Authentication → Add user. Les changements d'accès sont enregistrés tout de suite.</p><div id="acc" class="muted">Chargement…</div>`},
   {k:'sauv',t:'Sauvegarde et import Excel',c:'#55627a',i:'<path d="M12 3v12M7 10l5 5 5-5"/><path d="M5 21h14"/>',d:'Télécharger une sauvegarde, restaurer depuis Excel',n:'',x:`<div class="ps2"><div class="pscard"><b>Sauvegarde</b><p class="muted">Tout le planning ${cfg.annee}, tous les paramètres et les demandes d'absence dans un fichier Excel, réimportable tel quel. Les accès et l'Historique n'y sont pas. Conseil : une sauvegarde par semaine, rangée sur le serveur de l'équipe, à un endroit réservé aux administrateurs (le fichier contient des données personnelles).</p><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><button class="btn pri" id="bkGo" ${canA?'':'disabled'}>Télécharger une sauvegarde (.xlsx)</button><span id="bkRes" style="font-size:14px" aria-live="polite"></span></div></div>
     <div class="pscard wpcard"><b>Effacer les encodages${DEMO?' (espace DEMO)':''}</b><p class="muted">Vide toutes les demi-journées encodées sur une période, par exemple après des essais. Les paramètres et les horaires types restent. Une sauvegarde et une confirmation sont demandées avant.</p><div class="wprow"><label>Du <input type="date" id="wpDu" value="${cfg.annee}-01-01" min="${cfg.annee}-01-01" max="${cfg.annee}-12-31" ${canA?'':'disabled'}></label><label>Au <input type="date" id="wpAu" value="${cfg.annee}-12-31" min="${cfg.annee}-01-01" max="${cfg.annee}-12-31" ${canA?'':'disabled'}></label><button class="btn danger" id="wpOpen" ${canA?'':'disabled'}>Effacer…</button></div><div id="wpRes" style="font-size:14px;margin-top:6px" aria-live="polite"></div></div>
     <div class="pscard"><b>Importer depuis Excel</b><p class="muted">Fichier « Sauvegarde_planning_… » ou « Planning_${cfg.annee}… .xlsx » : ses paramètres et tout le planning de son année <b>remplacent</b> ce qui est enregistré ici. Ce que le fichier ne contient pas est conservé.</p><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><input type="file" id="xFile" accept=".xlsx,.xlsm" ${canA?'':'disabled'}><button class="btn pri" id="xGo" disabled>Importer</button></div><div id="xRes" style="font-size:14px;margin-top:6px" aria-live="polite"></div><div class="prog" id="xProg" hidden><i></i></div></div>
     <div class="pscard"><b>Importer un ancien planning Excel (feuille « Prévisions »)</b><p class="muted">Fichier « Planning_2026… » ou « Planning 2027… .xlsm » de l'ancien format. Année passée : son planning est ajouté à son année. Année de travail : il <b>complète</b> le planning de l'app sans écraser ce qui y est déjà (sauf si tu le demandes). Les paramètres ne sont pas modifiés.</p><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><input type="file" id="oFile" accept=".xlsx,.xlsm" ${canA?'':'disabled'}><button class="btn pri" id="oGo" disabled>Importer</button></div><div id="oRes" style="font-size:14px;margin-top:6px" aria-live="polite"></div><div class="prog" id="oProg" hidden><i></i></div></div>
     <div class="pscard"><b>Importer les demandes d'absence (fichier « Absences_… .xlsx »)</b><p class="muted">Le tableau mensuel des absences (C, R, D, M, F, T, I). Ce qui est déjà dans le planning est marqué accepté ; le reste arrive chez le valideur comme demandes à valider. Le TAD et l'inactivité habituels (horaire type) ne sont pas repris.</p><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><input type="file" id="aFile" accept=".xlsx,.xlsm" ${canA?'':'disabled'}><button class="btn pri" id="aGo" disabled>Importer</button></div><div id="aRes" style="font-size:14px;margin-top:6px" aria-live="polite"></div></div></div>`}
  ];
  ui.psOpen=ui.psOpen||{};
  const chev=svg('<path d="M6 9l6 6 6-6"/>',18);
  return `${canA?'':'<div class="note">Seuls les administrateurs peuvent modifier les paramètres. Tu les vois en lecture seule.</div>'}
  ${sideL(`${S.map(x=>`<details class="pset" data-ps="${x.k}" style="--pc:${x.c}" ${ui.psOpen[x.k]?'open':''}><summary><span class="psi">${svg(x.i,22)}</span><span class="pst"><b>${x.t}</b><small>${x.d}</small></span><span class="psmod" title="Modifié, pas encore enregistré">modifié</span>${x.n?`<span class="psn">${esc(x.n)}</span>`:''}<span class="pgc">${chev}</span></summary><div class="psb">${x.x}</div></details>`).join('')}
  <div class="psave">
   <button class="btn pri" id="pSave" ${canA?'':'disabled'}>Enregistrer les paramètres</button><button class="btn" id="pReset" ${canA?'':'disabled'}>Annuler les changements</button><span id="pDirty" class="pdirty" hidden>● Modifications non enregistrées</span><span id="pRes" class="muted" aria-live="polite"></span></div>`,`<p class="sdlt">Aller à la section</p><nav class="psnav psv" aria-label="Sections des paramètres">${S.map(x=>`<button type="button" data-psgo="${x.k}" style="--pc:${x.c}"><span class="psdot"></span><span class="psvt">${x.t}${x.n?`<small>${esc(x.n)}</small>`:''}</span></button>`).join('')}</nav><div class="psvall"><button type="button" class="btn sm" data-psall="1">Tout déplier</button><button type="button" class="btn sm" data-psall="0">Tout replier</button></div>`,'Sections')}`;
};
/* aide à la navigation dans les paramètres */
const PSK={regles:['regles'],acces:['valideur','valideurs'],agents:['agents','modeles'],activites:['codes','familles','favoris','suivis'],lieux:['lieux','absences','tadW','tadM'],cal:['annee','feries','nextOpen'],rappels:['rappels'],couv:['couv','couvJ']};
function pDirtyUpd(){if(route!=='parametres'||!draft||!cfg)return;let any=false;
  for(const [k,keys] of Object.entries(PSK)){const d=keys.some(x=>x==='annee'?+draft.annee!==+yrBase():x==='couvJ'?JSON.stringify(covRules(draft))!==JSON.stringify(covRules(cfg)):x==='couv'?false:JSON.stringify(draft[x]??null)!==JSON.stringify(cfg[x]??null));any=any||d;document.querySelector(`details.pset[data-ps="${k}"]`)?.classList.toggle('dirty',d)}
  const el=$('#pDirty');if(el)el.hidden=!any}
let pdT=0;const pDirtySoon=()=>{clearTimeout(pdT);pdT=setTimeout(pDirtyUpd,60)};
['input','change','click'].forEach(ev=>document.addEventListener(ev,()=>{if(route==='parametres')pDirtySoon()},true));
document.addEventListener('toggle',e=>{if(e.target.matches?.('details.pset')){ui.psOpen=ui.psOpen||{};ui.psOpen[e.target.dataset.ps]=e.target.open;prefSave()}},true);
document.addEventListener('click',e=>{
  const g=e.target.closest('[data-psgo]');if(g){const d=document.querySelector(`details.pset[data-ps="${g.dataset.psgo}"]`);if(d){d.open=true;d.scrollIntoView({behavior:'smooth',block:'start'})}document.querySelectorAll('[data-psgo]').forEach(b=>b.classList.toggle('on',b===g));return}
  const a=e.target.closest('[data-psall]');if(a){document.querySelectorAll('details.pset').forEach(d=>d.open=a.dataset.psall==='1')}});
function pfApply(t){const f=document.querySelector(`[data-pf="${t}"]`),a=document.querySelector(`[data-pfa="${t}"]`)?.value||'',q=norm(f?.value||'').trim(),T=document.querySelector(`[data-ptab="${t}"]`);if(!T)return;
  T.querySelectorAll('tbody tr').forEach(tr=>{const txt=norm([...tr.querySelectorAll('input,select')].map(x=>x.tagName==='SELECT'?x.selectedOptions[0]?.textContent:x.value).join(' ')+' '+[...tr.querySelectorAll('td>b,td>span,td>div>span')].map(x=>x.textContent).join(' '));const off=tr.classList.contains('roff');tr.hidden=(!!q&&!q.split(/\s+/).every(w=>txt.includes(w)))||(a==='1'&&off)||(a==='0'&&!off)})}
document.addEventListener('change',e=>{const a=e.target.closest?.('[data-pfa]');if(a)pfApply(a.dataset.pfa)});
document.addEventListener('input',e=>{const f=e.target.closest?.('[data-pf]');if(f)pfApply(f.dataset.pf)});
V.parametres.ctl=()=>`<h2>Paramètres</h2>`;
const COVO=new WeakSet();
function covRowC(r,i){const ex=r.du!==undefined,dis=canA?'':'disabled';
  return `<tr class="cvcl ${ex?'cvx':''}" data-cvo="${i}" tabindex="0" aria-expanded="false" title="Déplier pour modifier"><td><span class="cvtl">${svg('<path d="M9 6l6 6-6 6"/>',14)} ${ex?`↳ <b>${esc(r.nom||'Exception')}</b> <small class="muted">${r.du?esc(fmt(r.du,{day:'numeric',month:'short'})):'?'} → ${r.au?esc(fmt(r.au,{day:'numeric',month:'short'})):'?'}</small>`:`<b>${esc(r.cible?covLab(r.cible)+(r.cible.startsWith('cat:')?' (catégorie)':''):'Nouvelle activité…')}</b>`}</span></td>${CJ.map(k=>`<td class="cvv">${r.v?.[k]??''}</td>`).join('')}<td>${canA?`<button type="button" class="btn sm" data-cvd="${i}" aria-label="Supprimer ce besoin">✕</button>`:''}</td></tr>`}
function covEditor(){if(!Array.isArray(draft.couvJ))draft.couvJ=JSON.parse(JSON.stringify(covRules(draft)));const L=draft.couvJ,dis=canA?'':'disabled';
  const FV=favCodes().filter(c=>info(c)&&!info(c).abs);const opts=cur=>`<option value="">Choisir…</option>${FV.length?`<optgroup label="★ Favoris (comme dans l'encodage)">${FV.map(c=>`<option value="code:${esc(c)}" ${cur==='code:'+c?'selected':''}>★ ${esc(c)}${info(c)?.lib?' – '+esc(info(c).lib):''}</option>`).join('')}</optgroup>`:''}<optgroup label="Catégories (plusieurs codes)">${COV.map(([k,tt])=>`<option value="cat:${k}" ${cur==='cat:'+k?'selected':''}>${tt}</option>`).join('')}</optgroup>${(cfg.familles||[]).filter(f=>f.grp!=='A').map(f=>{const C=(cfg.codes||[]).filter(c=>c.fam===f.nom&&c.actif!==false);return C.length?`<optgroup label="${esc(f.nom)}">${C.map(c=>`<option value="code:${esc(c.code)}" ${cur==='code:'+c.code&&!FV.includes(c.code)?'selected':''}>${esc(c.code)}${c.lib?' – '+esc(c.lib):''}</option>`).join('')}</optgroup>`:''}).join('')}`;
  return `<p class="muted psh">Pour chaque activité, indique le <b>minimum de personnes</b> souhaité chaque demi-journée. Case vide = pas de besoin ce jour-là. En dessous du minimum, une pastille orange (rouge s'il n'y a personne) apparaît dans le dispatch, l'Agenda de l'équipe et l'écran Encoder.</p>
  <div class="wrap cvjw"><table class="t cvj"><thead><tr><th rowspan="2">Activité</th>${CJT.map(d=>`<th colspan="2">${d}</th>`).join('')}<th rowspan="2"></th></tr><tr>${CJT.map(()=>`<th>${dji('M',12)}</th><th>${dji('A',12)}</th>`).join('')}</tr></thead><tbody>
  ${L.map((r,i)=>!COVO.has(r)?covRowC(r,i):`<tr class="cvop ${r.du!==undefined?'cvx':''}"><td><button type="button" class="cvtg" data-cvo="${i}" aria-expanded="true" title="Replier">${svg('<path d="M6 9l6 6 6-6"/>',16)} Replier</button>${r.du!==undefined?`<div class="cvxh">↳ Exception <input data-cvn="${i}" value="${esc(r.nom||'')}" placeholder="ex. Vacances d'été" aria-label="Nom de la période" ${dis}></div><div class="cvxd"><label>du <input type="date" data-cvdu="${i}" value="${r.du||''}" ${dis}></label><label>au <input type="date" data-cvau="${i}" value="${r.au||''}" ${dis}></label></div><small class="muted">${esc(covLab(r.cible||'code:?'))} : remplace le besoin habituel pendant cette période</small>`:`<input class="cb cvin" role="combobox" aria-autocomplete="list" data-cov="1" data-cvc="${i}" value="${esc(r.cible?covLab(r.cible)+(r.cible.startsWith('cat:')?' (catégorie)':''):'')}" placeholder="Tape une activité…" aria-label="Activité" autocomplete="off" ${dis}>`}<div class="cvq">${canA?`<button type="button" class="lnk" data-cvf="${i}" title="Mettre partout le chiffre du lundi matin">= partout</button><button type="button" class="lnk" data-cvl="${i}" title="Copier le lundi sur les autres jours">Lundi → semaine</button><button type="button" class="lnk" data-cvm="${i}" title="Après-midi = matin, chaque jour">AM = matin</button>${r.du===undefined&&r.cible?`<button type="button" class="lnk" data-cvx="${i}" title="Des besoins différents pendant une période (vacances, été…)">+ Exception (période)</button>`:''}`:''}</div></td>
   ${CJ.map(k=>`<td><input type="number" min="0" max="30" inputmode="numeric" data-cvr="${i}" data-cvk="${k}" value="${r.v?.[k]??''}" aria-label="${covLab(r)} ${CJT[+k[0]-1]} ${k[1]==='M'?'matin':'après-midi'}" ${dis}></td>`).join('')}
   <td>${canA?`<button type="button" class="btn sm" data-cvd="${i}" aria-label="Supprimer ce besoin">✕</button>`:''}</td></tr>`).join('')}
  </tbody></table></div>${canA?'<button type="button" class="btn" data-cvadd>+ Ajouter un besoin</button>':''}`}
document.addEventListener('click',e=>{const o=e.target.closest('[data-cvo]');if(!o||!draft||e.target.closest('[data-cvd]'))return;const r=draft.couvJ[+o.dataset.cvo];if(!r)return;COVO.has(r)?COVO.delete(r):COVO.add(r);body()});
document.addEventListener('keydown',e=>{const o=e.target.closest?.('tr[data-cvo]');if(o&&(e.key==='Enter'||e.key===' ')){e.preventDefault();o.click()}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-cvadd],[data-cvd],[data-cvf],[data-cvl],[data-cvm],[data-cvx]');if(!b||!draft||!canA)return;const L=draft.couvJ;
  if(b.dataset.cvadd!==undefined){const r={cible:'',v:{}};L.push(r);COVO.add(r)}
  else if(b.dataset.cvx!==undefined){const r=L[+b.dataset.cvx];let j=+b.dataset.cvx+1;while(L[j]&&L[j].cible===r.cible&&L[j].du!==undefined)j++;const nr={cible:r.cible,du:'',au:'',nom:'',v:{...(r.v||{})}};L.splice(j,0,nr);COVO.add(nr)}
  else if(b.dataset.cvd!==undefined){const i=+b.dataset.cvd;let n=1;if(L[i].du===undefined)while(L[i+n]&&L[i+n].du!==undefined&&L[i+n].cible===L[i].cible)n++;L.splice(i,n)}
  else{const r=L[+(b.dataset.cvf??b.dataset.cvl??b.dataset.cvm)];r.v=r.v||{};
    const set=(k,x)=>{if(x===undefined||x===null)delete r.v[k];else r.v[k]=x};
    if(b.dataset.cvf!==undefined){const x=r.v['1M'];CJ.forEach(k=>set(k,x))}
    if(b.dataset.cvl!==undefined)CJ.forEach(k=>set(k,r.v['1'+k[1]]));
    if(b.dataset.cvm!==undefined)['1','2','3','4','5'].forEach(d=>set(d+'A',r.v[d+'M']))}
  pDirtySoon();body()});
async function nyOpen(){if(!canA)return;const b=+yrBase(),n=b+1,fn=(cfg.feries||[]).filter(f=>String(f.date).startsWith(n)).length;
  let d=document.getElementById('nyDlg');if(!d){d=document.createElement('dialog');d.id='nyDlg';d.className='nydlg';document.body.append(d)}
  d.innerHTML=`<form method="dialog"><h3>Passer à l'année ${n}</h3><p class="muted">Tout le monde verra ${n} par défaut. Le planning ${b} reste enregistré et consultable.</p>
  <ol class="nyl"><li><b>Sauvegarde</b> : télécharge le fichier Excel de ${b}. <button type="button" class="btn sm" id="nyBk">Télécharger la sauvegarde</button> <span id="nyBkOk" class="muted"></span></li>
  <li><b>Jours fériés ${n}</b> : ${fn?`${fn} jour(s) déjà enregistré(s).`:'<span class="nyw">aucun pour l\'instant</span> — ajoute-les dans « Année et jours fériés » (tu peux aussi le faire après).'}</li>
  <li><b>Quotas de congés et objectifs</b> : ceux de ${b} sont <b>mémorisés pour ${b}</b> (les bilans de ${b} ne changeront pas) et <b>repris pour ${n}</b> ; tu pourras les modifier ensuite.</li>
  <li><b>Horaire type, agents, codes</b> : repris tels quels. Pense à ajouter les nouveaux agents et à retirer ceux qui partent.</li></ol>
  <label class="svck"><input type="checkbox" id="nyOk"> J'ai vérifié, je passe à ${n}</label>
  <p id="nyErr" class="err"></p><div class="ft"><button class="btn" value="x">Annuler</button><button type="button" class="btn pri" id="nyGo" disabled>Passer à ${n}</button></div></form>`;
  d.showModal()}
document.addEventListener('click',async e=>{if(e.target.closest('[data-nya]'))return nyOpen();
  if(e.target.id==='nyBk'){const ok=await backup(),s=document.getElementById('nyBkOk');if(s)s.textContent=ok?'✓ téléchargée':'La sauvegarde a échoué.';return}
  if(e.target.id!=='nyGo')return;const b=+yrBase(),n=b+1,x=cfgW();
  (x.agents||[]).forEach(a=>{a.quotas={...(a.quotas||{}),[b]:+a.quota||0}});(x.familles||[]).forEach(f=>{if(f.obj!=null)f.objs={...(f.objs||{}),[b]:f.obj}});(x.codes||[]).forEach(c=>{if(c.obj!=null)c.objs={...(c.objs||{}),[b]:c.obj}});
  x.annee=n;x.nextOpen=false;x.anneesData=[...new Set([...(x.anneesData||[]),b])];
  try{await db.doc('config/main').set(x);try{localStorage.removeItem(YK)}catch{}draft=null;document.getElementById('nyDlg').close();flash(`Bienvenue en ${n} !`);setTimeout(()=>location.reload(),600)}catch(er){document.getElementById('nyErr').textContent='Échec : '+(er?.message||er)}});
document.addEventListener('change',e=>{if(e.target.id==='nyOk')document.getElementById('nyGo').disabled=!e.target.checked});
async function pSave(){
  const r=$('#pRes'),d=draft;
  const dup=(l,k)=>{const s=new Set();for(const x of l){const v=(x[k]||'').trim();if(!v)return 'vide';if(s.has(v))return v;s.add(v)}return null};
  for(const [t,k] of [['agents','nom'],['codes','code'],['lieux','nom'],['absences','nom'],['familles','nom']]){const e=dup(d[t],k);if(e){r.textContent=`${TB[t].t} : ${e==='vide'?'une ligne est vide':'« '+e+' » existe deux fois'}.`;return}}
  if(d.feries.some(f=>!f.date)){r.textContent='Un jour férié n\'a pas de date.';return}
  const rb=(d.rappels||[]).find(x=>!String(x.qui||'').trim()||(x.type==='event'?!x.date:!x.md));if(rb){r.textContent=`Rappel${rb.qui?' « '+rb.qui+' »':''} : indique ${!String(rb.qui||'').trim()?'pour qui ou quoi':'la date'}.`;return}
  const nd=d.agents.find(a=>(a.hor||[]).some(h=>!h.du));if(nd){r.textContent=`Horaire type de ${nd.nom} : une période n'a pas de date de début.`;return}
  if(Array.isArray(d.couvJ)){const bx=d.couvJ.find(r=>r.du!==undefined&&(!r.du||!r.au||r.au<r.du));if(bx){r.textContent=`Couverture : l'exception${bx.nom?' « '+bx.nom+' »':''} (${covLab(bx.cible||'code:?')}) a besoin d'une date de début et de fin.`;return}
    const dup=new Set();for(const x of d.couvJ){if(!x.cible){x._x=1;continue}const key=x.cible+'|'+(x.du||'')+'|'+(x.au||'');if(dup.has(key)){x._x=1;continue}dup.add(key)}d.couvJ=d.couvJ.filter(x=>!x._x)}
  const out=JSON.parse(JSON.stringify(d));out.codes.forEach(c=>{delete c._new;delete c._sv});out.codes.sort((a,b)=>String(a.code).localeCompare(String(b.code),'fr',{sensitivity:'base'}));if(cfg.besoins)out.besoins=cfg.besoins;out.annee=+out.annee;
  out.agents.sort((a,b)=>a.nom.localeCompare(b.nom,'fr'));out.feries.sort((a,b)=>a.date<b.date?-1:1);
  r.textContent='Enregistrement…';
  try{await db.doc('config/main').set(out);draft=null;body();flash('Paramètres enregistrés.')}catch(e){r.textContent='Échec de l\'enregistrement : '+(e?.message||e?.code||'erreur')}
}

/* ---------- import Excel ---------- */
let xData=null;
function loadXLSX(){return window.XLSX?Promise.resolve():new Promise((ok,ko)=>{const s=document.createElement('script');s.src='vendor/xlsx-0.18.5.full.min.js';s.integrity='sha384-vtjasyidUo0kW94K5MXDXntzOJpQgBKXmE7e2Ga4LG0skTTLeBi97eFAXsqewJjw';s.crossOrigin='anonymous';s.onload=ok;s.onerror=()=>ko(new Error('Lecture Excel indisponible'));document.head.appendChild(s)})}
const ser=v=>{if(typeof v!=='number')return null;const d=new Date(Math.round((v-25569)*864e5));return d.getUTCFullYear()+'-'+pad(d.getUTCMonth()+1)+'-'+pad(d.getUTCDate())};
/* copie exacte de la sauvegarde (onglet « Copie exacte ») : configuration, planning et demandes, en JSON encodé base64,
   découpée car une cellule Excel est limitée à 32 767 caractères */
const XB='Copie exacte',XBN='Ne modifie pas cet onglet : l\'app s\'en sert pour tout restaurer. Il contient aussi des données personnelles (e-mails, anniversaires, demandes d\'absence) : ne diffuse pas ce fichier.';
function xPack(o){const u=new TextEncoder().encode(JSON.stringify(o));let b='';for(let i=0;i<u.length;i+=8192)b+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(b).match(/.{1,30000}/g)}
function xUnpack(L){const b=atob(L.join('')),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return JSON.parse(new TextDecoder().decode(u))}
/* lieu écrit dans l'onglet « Données » pour la 1re activité d'une demi-journée */
function xLieu(a,s,dj,c){const x=acts(c).find(r=>r.r===1);if(!x||info(x.code)?.abs)return '';const p=isWork(s)&&!c.x?pat(a,s,dj):'';return c.l||(p&&p!=='I'?p:'')||a?.lieu||''}
const xDocs=(L,y)=>{const o={};for(const [id,d] of L){if(!String(d.mois).startsWith(String(y)))continue;const cells={};for(const k in d.cells||{})if(d.cells[k])cells[k]=d.cells[k];if(Object.keys(cells).length)o[id]={agent:d.agent,mois:d.mois,cells}}return o};
const xLx=docs=>{const o={};for(const id in docs){const d=docs[id];for(const k in d.cells){const l=xLieu(AG[d.agent],d.mois+'-'+k.slice(0,2),k[2],d.cells[k]);if(l)(o[id]=o[id]||{})[k]=l}}return o};
async function xDem(){let L=[];for(let i=0;;i+=1000){const r=await sb.from('demandes').select('*').order('id').range(i,i+999);if(r.error)throw r.error;L=L.concat(r.data||[]);if((r.data||[]).length<1000)return L}}
async function xRead(file){
  const r=$('#xRes');r.textContent='Lecture du fichier…';$('#xGo').disabled=true;xData=null;
  try{
    await loadXLSX();
    const wb=XLSX.read(await file.arrayBuffer(),{type:'array'});
    const P=XLSX.utils.sheet_to_json(wb.Sheets['Paramètres'],{header:1,raw:true,defval:null});
    const D=XLSX.utils.sheet_to_json(wb.Sheets['Données'],{header:1,raw:true,defval:null});
    let full=null;if(wb.Sheets[XB]){try{full=xUnpack(XLSX.utils.sheet_to_json(wb.Sheets[XB],{header:1,raw:true,defval:null}).slice(1).map(x=>x[0]).filter(Boolean))}catch{}if(!full?.cfg||!full.docs)throw new Error('l\'onglet « '+XB+' » de cette sauvegarde est abîmé. Utilise le fichier d\'origine, tel qu\'il a été téléchargé')}
    if(!P.length||!D.length)throw new Error('onglets « Paramètres » ou « Données » introuvables');
    let annee=cfg.annee;P.slice(0,4).forEach(row=>{const i=(row||[]).indexOf('Année');if(i>=0){const v=row.slice(i+1).find(x=>x!=null);if(typeof v==='number')annee=v}});
    const hi=P.findIndex(row=>row&&row.includes('Code')&&row.includes('Nom'));if(hi<0)throw new Error('tableaux de l\'onglet Paramètres introuvables');
    const H=P[hi],body=P.slice(hi+1);
    const col=(c,n)=>body.filter(row=>row[c]!=null&&row[c]!=='').map(row=>[...Array(n)].map((_,k)=>row[c+k]));
    const c0=H.indexOf('Libellés'),cl=H.indexOf('Lieu'),ca=H.indexOf('Absence'),cn=H.indexOf('Nom'),cf=H.indexOf('Objectif annuel équipe')-2,cd=H.indexOf('Date');
    /* on part des réglages de la copie exacte (à défaut, de ceux de l'app) et on n'y change que ce qui diffère dans les tableaux du fichier */
    const base=JSON.parse(JSON.stringify(full?full.cfg:cfgW()));
    const mrg=(list,key,rows,flds)=>{const m=new Map();(list||[]).forEach(o=>{const k=String(o[key]);m.has(k)?m.get(k).push(o):m.set(k,[o])});
      return rows.map(v=>{const o=m.get(String(v[key]))?.shift();if(!o)return v;const r={...o};
        for(const f in flds)if(flds[f](o[f])!==v[f]){r[f]=v[f];const yk=f==='quota'?'quotas':f==='obj'?'objs':'';if(yk&&o[yk]?.[annee]!=null){r[yk]={...o[yk]};if(v[f]==null)delete r[yk][annee];else r[yk][annee]=v[f]}}
        return r})};
    const str=v=>v==null?'':String(v),nob=v=>typeof v==='number'?v:null,coul=v=>+v||1;
    const cRows=body.filter(row=>[0,1].some(k=>row[c0+k]!=null&&row[c0+k]!=='')).map(row=>[0,1,2,3].map(k=>row[c0+k]));
    const out={...base,annee,
      codes:mrg(base.codes,'code',cRows.filter(x=>x[1]).map(x=>({code:String(x[1]),lib:str(x[0]),fam:x[2]||'',obj:nob(x[3])})),{lib:str,fam:v=>v||'',obj:nob}),
      lieux:mrg(base.lieux,'nom',col(cl,2).map(x=>({nom:String(x[0]),coul:coul(x[1])})),{coul}),
      absences:mrg(base.absences,'nom',col(ca,2).map(x=>({nom:String(x[0]),coul:coul(x[1])})),{coul}),
      agents:mrg(base.agents,'nom',col(cn,4).map(x=>({nom:String(x[0]),lieu:x[1]||'CDM',quota:+x[2]||0,actif:x[3]!=='Non'})),{lieu:v=>v||'CDM',quota:v=>+v||0,actif:v=>v!==false}),
      familles:cf>=0?mrg(base.familles,'nom',col(cf,3).map(x=>({nom:String(x[0]),grp:x[1]||'I',obj:nob(x[2])})),{grp:v=>v||'I',obj:nob}):base.familles,
      feries:cd>=0?mrg(base.feries,'date',col(cd,2).map(x=>({date:ser(x[0]),lib:str(x[1])})).filter(f=>f.date),{lib:str}):base.feries||[]};
    /* un fichier d'une seule année ne supprime pas les jours fériés des autres années */
    if(!full){const ys=new Set(out.feries.map(f=>f.date.slice(0,4)));(base.feries||[]).forEach(f=>{if(!ys.has(String(f.date).slice(0,4)))out.feries.push(f)});out.feries.sort((a,b)=>a.date<b.date?-1:1)}
    /* année de travail : celle de la copie exacte ; une année passée ne redevient jamais l'année de travail à cause d'un ancien fichier */
    const yNow=+yrBase();out.annee=full?+full.cfg.annee:Math.max(annee,yNow);
    {const Y=new Set((out.anneesData||[]).map(Number));[...(cfg.anneesData||[]).map(Number),yNow,annee].forEach(y=>{if(y&&y!==out.annee&&y!==out.annee-1)Y.add(y)});if(Y.size)out.anneesData=[...Y].sort()}
    out.agents.forEach((a,i)=>{if(!a.id)a.id='a'+pad(i+1)+Date.now().toString(36).slice(-3)});
    const HS=wb.Sheets['Horaires'];
    if(HS){const rows=XLSX.utils.sheet_to_json(HS,{header:1,raw:true,defval:null}).slice(1);const m={};
      for(const [nom,du,jour,mom,val] of rows){const d=ser(du),j=JL.indexOf(jour);if(!nom||!d||j<1||!val)continue;
        const k=nom+'|'+d;(m[k]=m[k]||{nom,du:d,h:{}}).h[j+(mom==='Matin'?'M':'A')]=norm(val)==='inactivite'?'I':String(val)}
      /* les périodes sans aucun jour particulier (retour à l'horaire normal) ne figurent pas dans l'onglet : on les garde */
      out.agents.forEach(a=>{const old=a.hor||[],L=Object.values(m).filter(x=>x.nom===a.nom).map(x=>({...(old.find(o=>o.du===x.du)||{}),du:x.du,h:x.h}));
        old.forEach(o=>{if(!Object.values(o.h||{}).some(Boolean)&&!L.some(x=>x.du===o.du))L.push(o)});L.sort((x,y)=>x.du<y.du?-1:1);if(L.length||a.hor)a.hor=L})}
    const NS=wb.Sheets['Non attribuées'];
    if(NS){const rows=XLSX.utils.sheet_to_json(NS,{header:1,raw:true,defval:null}).slice(1);out.agents.forEach(a=>{const L=rows.filter(r=>r[0]===a.nom&&r[1]).map(r=>String(r[1]));if(L.length||a.no)a.no=L})}
    const byName={},byId={};out.agents.forEach(a=>{byName[a.nom]=a;byId[a.id]=a});
    const h=D[0].map(x=>String(x||''));const ix=n=>h.indexOf(n);
    const [iD,iA,iJ,iL,iC,iR,iI,iF]=['Date','Agent','Demi-journée','Lieu','Code','Rang','Info','Réf. agent'].map(ix);
    const docs=new Map(),L1={};let n=0;
    for(const row of D.slice(1)){
      const ds=ser(row[iD]),ra=iF>=0?byId[row[iF]]:null,a=ra&&ra.nom===row[iA]?ra:byName[row[iA]],code=row[iC];if(!ds||!a||!code)continue;
      const ym=ds.slice(0,7),id=docId(a.id,ym),k=ds.slice(8)+(row[iJ]==='Matin'?'M':'A');
      if(!docs.has(id))docs.set(id,{agent:a.id,mois:ym,cells:{}});
      const c=docs.get(id).cells[k]||(docs.get(id).cells[k]={l:'',a:[]});
      const rk=(+row[iR]||1)-1;while(c.a.length<=rk)c.a.push(['','']);c.a[rk]=[String(code),row[iI]==null?'':String(row[iI])];
      if(rk===0&&row[iL])(L1[id]=L1[id]||{})[k]=String(row[iL]);n++;
    }
    /* ce que l'onglet « Données » ne montre pas (demi-journée avec un lieu seul, « ignorer l'horaire type ») vient de la copie exacte, à défaut du planning actuel */
    let ref=full?.docs,lx=full?.lx||{};
    if(!full){const cur=await db.collection('planning').where('mois','>=',annee+'-01').where('mois','<=',annee+'-12').get();ref=xDocs(cur.docs.map(d=>[d.id,d.data()]),annee);lx=xLx(ref)}
    const fer=new Set(out.feries.map(f=>f.date)),known=new Set((base.agents||[]).map(a=>a.id)),sig=c=>JSON.stringify(acts(c));let kept=0;
    for(const [id,d] of docs){const a=byId[d.agent];for(const k in d.cells){const c=d.cells[k],o=ref[id]?.cells[k],l1=L1[id]?.[k]||'';
      if(o&&sig(o)===sig(c)&&l1===(lx[id]?.[k]||'')){d.cells[k]=o;continue}
      const s=d.mois+'-'+k.slice(0,2),w=pd(s).getDay(),p=w>0&&w<6&&!fer.has(s)?horOf(a,s)?.[w+k[2]]||'':'';
      if(l1&&(l1!==a.lieu||p&&p!=='I'&&p!==l1&&!o?.x))c.l=l1;if(o?.x)c.x=true}}
    for(const id in ref){const o=ref[id];if(known.has(o.agent)&&!byId[o.agent])continue;
      for(const k in o.cells){if(acts(o.cells[k]).length&&known.has(o.agent))continue;if(!docs.has(id))docs.set(id,{agent:o.agent,mois:o.mois,cells:{}});const c=docs.get(id).cells;if(!c[k]){c[k]=o.cells[k];kept++}}}
    let dem=[];if(full&&!DEMO&&!full.demo&&(full.demandes||[]).length){const have=new Set((await xDem()).map(x=>x.id));dem=full.demandes.filter(x=>!have.has(x.id))}
    xData={cfg:out,docs,annee,dem};
    r.innerHTML=`${full?.demo&&!DEMO?'<b style="color:#b4232a">Attention : ce fichier vient de l\'espace DEMO.</b> L\'importer remplacerait le vrai planning par des exemples.<br>':''}<b>${full?'Sauvegarde complète':'Fichier sans copie exacte'}</b>${full?.fait?' du '+esc(new Date(full.fait).toLocaleString('fr-BE',{dateStyle:'long',timeStyle:'short'})):''} · planning ${annee} · ${out.agents.length} agents · ${out.codes.length} activités · ${n} activités et absences encodées${kept?` · ${kept} demi-journée(s) sans activité (lieu seul ou exception)`:''}.
      <br>${full?'Tous les réglages reviennent à leur état au moment de la sauvegarde.':'Les réglages que ce fichier ne contient pas (e-mails, anniversaires, règles, couverture, valideurs…) et les demi-journées sans activité restent comme ils sont dans l\'app.'}${out.annee!==yNow?`<br><b>L'année de travail passera de ${yNow} à ${out.annee}.</b>`:''}
      ${dem.length?`<br><label class="svck"><input type="checkbox" id="xDemCk"> Remettre aussi ${dem.length} demande(s) d'absence présente(s) dans la sauvegarde mais plus dans l'app</label> <span class="muted">(coche si elles ont été perdues ; laisse vide si elles ont été annulées)</span>`:''}
      <br>Clique sur « Importer » pour remplacer les données.`;
    $('#xGo').disabled=false;
  }catch(e){r.textContent='Import impossible : '+(e?.message||e)}
}
/* ---------- rapport Excel (TCD + graphiques), écrit à la main en Office Open XML ---------- */
function xbBuild(M,CFB){
  /* M = {titre, periode, edite, agents:[noms], recs:[{d,ag,dj,t,k,lib,fam,v,info}], bilan:{...}, cong:[...] } */
  const X=s=>String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,'');
  const col=n=>{let s='';n++;while(n){const m=(n-1)%26;s=String.fromCharCode(65+m)+s;n=(n-m-1)/26}return s};
  const MC=['Janv.','Févr.','Mars','Avril','Mai','Juin','Juil.','Août','Sept.','Oct.','Nov.','Déc.'];const MOIS=['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'];
  const JOURS=['Dimanche','Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi'];
  const TYP={c:'Activité',a:'Absence',l:'Lieu'},UNI={c:'nombre',a:'jours',l:'jours'};
  /* styles : 0 normal,1 gras,2 en-tête,3 titre,4 cellule,5 total,6 date,7 section,8 note,9 nombre,10 total nombre,11 sous-titre */
  const styles=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><numFmts count="2"><numFmt numFmtId="164" formatCode="dd/mm/yyyy"/><numFmt numFmtId="165" formatCode="#,##0.##;-#,##0.##;&quot;&quot;"/></numFmts>
<fonts count="6"><font><sz val="11"/><name val="Calibri"/><family val="2"/></font><font><b/><sz val="11"/><name val="Calibri"/><family val="2"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/><family val="2"/></font><font><b/><sz val="16"/><color rgb="FF14233A"/><name val="Calibri"/><family val="2"/></font><font><i/><sz val="10"/><color rgb="FF555555"/><name val="Calibri"/><family val="2"/></font><font><b/><sz val="12"/><color rgb="FF14233A"/><name val="Calibri"/><family val="2"/></font></fonts>
<fills count="5"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF14233A"/><bgColor indexed="64"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFE8F4FB"/><bgColor indexed="64"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFFDEBD3"/><bgColor indexed="64"/></patternFill></fill></fills>
<borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border><border><left style="thin"><color rgb="FFC8D3DE"/></left><right style="thin"><color rgb="FFC8D3DE"/></right><top style="thin"><color rgb="FFC8D3DE"/></top><bottom style="thin"><color rgb="FFC8D3DE"/></bottom><diagonal/></border></borders>
<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
<cellXfs count="13"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/><xf numFmtId="0" fontId="2" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment wrapText="1" vertical="center"/></xf><xf numFmtId="0" fontId="3" fillId="0" borderId="0" xfId="0" applyFont="1"/><xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1"/><xf numFmtId="0" fontId="1" fillId="3" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="164" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/><xf numFmtId="0" fontId="1" fillId="4" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="4" fillId="0" borderId="0" xfId="0" applyFont="1"/><xf numFmtId="165" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1"/><xf numFmtId="165" fontId="1" fillId="3" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="5" fillId="0" borderId="0" xfId="0" applyFont="1"/><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0" applyAlignment="1"><alignment wrapText="1" vertical="top"/></xf></cellXfs>
<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`;
  /* écriture d'une feuille à partir d'une grille [[valeur|{v,s}]] */
  function sheet(rows,o={}){let x='';rows.forEach((r,ri)=>{if(!r)return;let cs='';r.forEach((c,ci)=>{if(c==null||c==='')return;const o2=typeof c==='object'&&!(c instanceof Date)?c:{v:c};const ref=col(ci)+(ri+1),s=o2.s?` s="${o2.s}"`:'';const v=o2.v;
      if(v==null||v===''){if(o2.s)cs+=`<c r="${ref}"${s}/>`;return}
      if(typeof v==='number')cs+=`<c r="${ref}"${s}><v>${v}</v></c>`;else if(o2.date)cs+=`<c r="${ref}"${s}><v>${v}</v></c>`;else cs+=`<c r="${ref}"${s} t="inlineStr"><is><t xml:space="preserve">${X(v)}</t></is></c>`});
    x+=`<row r="${ri+1}"${o.hh&&o.hh[ri]?` ht="${o.hh[ri]}" customHeight="1"`:''}>${cs}</row>`});
    const pane=o.fr?`<pane${o.fr[0]?` xSplit="${o.fr[0]}"`:''}${o.fr[1]?` ySplit="${o.fr[1]}"`:''} topLeftCell="${col(o.fr[0])}${o.fr[1]+1}" activePane="${o.fr[0]&&o.fr[1]?'bottomRight':o.fr[1]?'bottomLeft':'topRight'}" state="frozen"/>`:'';
    const cols=o.w?`<cols>${o.w.map((w,i)=>`<col min="${i+1}" max="${i+1}" width="${w}" customWidth="1"/>`).join('')}</cols>`:'';
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheetViews><sheetView workbookViewId="0"${o.tab?' tabSelected="1"':''} zoomScale="100">${pane}</sheetView></sheetViews><sheetFormatPr defaultRowHeight="15"/>${cols}<sheetData>${x}</sheetData>${o.af?`<autoFilter ref="${o.af}"/>`:''}${o.mg||''}<pageMargins left="0.5" right="0.5" top="0.6" bottom="0.6" header="0.3" footer="0.3"/><pageSetup paperSize="9" orientation="landscape" fitToHeight="0"/>${o.drawing?'<drawing r:id="rId1"/>':''}${o.table?'<tableParts count="1"><tablePart r:id="rId1"/></tableParts>':''}</worksheet>`}
  const ags=M.agents,AN=ags.length,recs=M.recs;
  const mLab=d=>{const m=+d.slice(5,7);return String(m).padStart(2,'0')+' - '+MOIS[m-1]};
  const xdate=d=>Math.round((Date.UTC(+d.slice(0,4),+d.slice(5,7)-1,+d.slice(8,10))-Date.UTC(1899,11,30))/864e5);
  const wk=d=>{const t=new Date(Date.UTC(+d.slice(0,4),+d.slice(5,7)-1,+d.slice(8,10)));const n=(t.getUTCDay()+6)%7;t.setUTCDate(t.getUTCDate()-n+3);const f=new Date(Date.UTC(t.getUTCFullYear(),0,4));return 1+Math.round(((t-f)/864e5-3+((f.getUTCDay()+6)%7))/7)};
  /* ----- 1. Lisez-moi ----- */
  const lis=[[{v:M.titre,s:3}],[{v:'Période : '+M.periode,s:11}],[{v:'Édité le '+M.edite+' depuis l\'app Planning d\'équipe',s:8}],[],
    [{v:'Comment les chiffres sont calculés',s:7},{v:'',s:7}],
    [{v:'Activités',s:1},'En nombre : chaque activité encodée compte 1 (deux activités dans la même demi-journée comptent 2).'],
    [{v:'Absences',s:1},'En jours : une demi-journée d\'absence = 0,5 jour ; une journée entière = 1 jour.'],
    [{v:'Lieux',s:1},'En jours : chaque demi-journée travaillée compte 0,5 jour dans son lieu (lieu encodé, sinon horaire type, sinon lieu habituel de l\'agent, CDM par défaut). Jours fériés, week-ends et absences non comptés.'],
    [{v:'Congés',s:1},'Quota de l\'année, congés pris (jusqu\'à aujourd\'hui), congés planifiés (après aujourd\'hui) et solde restant, en jours.'],[],
    [{v:'Les feuilles',s:7},{v:'',s:7}],
    [{v:'Bilan',s:1},'L\'année (ou la période) en un tableau : codes en lignes, agents en colonnes, total à droite. Trois blocs : activités, absences, lieux ; congés en bas.'],
    [{v:'Mensuel',s:1},'Le même détail mois par mois (filtres en tête de colonnes).'],
    [{v:'STATS (TCD)',s:1},'Tableau croisé dynamique : code puis mois en lignes, agents en colonnes. Filtres en haut : Type (Activité, Absence, Lieu) et Famille. Il se met à jour à l\'ouverture ; sinon clic droit → Actualiser. Ne mélange pas les types : les activités sont en nombre, absences et lieux en jours.'],
    [{v:'Graphiques',s:1},'Activités par famille et par mois, et répartition des lieux par mois, avec leurs graphiques.'],
    [{v:'Données',s:1},'Une ligne par activité, absence ou demi-journée de lieu : la source du TCD. Tu peux y construire tes propres TCD (Insertion → Tableau croisé dynamique, source « tDonnees »).']];
  lis.forEach(r=>{if(r&&typeof r[1]==='string')r[1]={v:r[1],s:12}});const sLis=sheet(lis,{w:[20,110],tab:true});
  /* ----- agrégats ----- */
  const key=(t,k)=>t+'|'+k,agi=new Map(ags.map((n,i)=>[n,i]));
  const items=new Map();/* clé → {t,k,lib,fam,v:[par agent],m:[12][AN]} */
  for(const r of recs){const K=key(r.t,r.k);let it=items.get(K);if(!it)items.set(K,it={t:r.t,k:r.k,lib:r.lib,fam:r.fam,v:Array(AN).fill(0),m:Array.from({length:12},()=>Array(AN).fill(0))});const i=agi.get(r.ag);if(i==null)continue;it.v[i]+=r.v;it.m[+r.d.slice(5,7)-1][i]+=r.v}
  const ord=t=>[...items.values()].filter(x=>x.t===t).sort((a,b)=>t==='c'?String(a.fam).localeCompare(b.fam,'fr')||String(a.k).localeCompare(b.k,'fr'):String(a.k).localeCompare(b.k,'fr'));
  const sum=a=>Math.round(a.reduce((s,x)=>s+x,0)*100)/100,R2=x=>Math.round(x*100)/100;
  /* ----- 2. Bilan ----- */
  const B=[[{v:'Bilan · '+M.periode,s:3}],[{v:'Activités en nombre ; absences, lieux et congés en jours (1 demi-journée = 0,5).',s:8}],[]];
  const hdr=[{v:'Code',s:2},{v:'Libellé',s:2},{v:'Famille',s:2},...ags.map(n=>({v:n,s:2})),{v:'Total',s:2}];
  const blk=(t,titre)=>{const L=ord(t);if(!L.length)return;B.push([{v:titre,s:7},...Array(AN+3).fill({v:'',s:7})]);B.push(hdr);
    for(const it of L)B.push([{v:it.k,s:4},{v:it.lib,s:4},{v:it.fam,s:4},...it.v.map(x=>({v:R2(x),s:9})),{v:sum(it.v),s:10}]);
    const T=ags.map((_,i)=>R2(L.reduce((s,it)=>s+it.v[i],0)));B.push([{v:'Total '+titre.toLowerCase(),s:5},{v:'',s:5},{v:'',s:5},...T.map(x=>({v:x,s:10})),{v:sum(T),s:10}]);B.push([])};
  blk('c','Activités (nombre)');blk('a','Absences (jours)');blk('l','Lieux (jours)');
  if(M.cong){B.push([{v:'Congés (jours)',s:7},...Array(AN+3).fill({v:'',s:7})]);B.push(hdr);
    const row=(lab,f)=>{const v=M.cong.map(f);B.push([{v:lab,s:4},{v:'',s:4},{v:'',s:4},...v.map(x=>({v:R2(x),s:9})),{v:sum(v),s:10}])};
    row('Quota congés',c=>c.q);row('Congés pris',c=>c.cp);row('Congés planifiés',c=>c.cf);row('Congés restants',c=>c.q-c.cp-c.cf)}
  const sBil=sheet(B,{w:[18,38,24,...ags.map(()=>11),10],fr:[3,4]});
  /* ----- 3. Mensuel ----- */
  const Mn=[[{v:'Mensuel · '+M.periode,s:3}],[{v:'Activités en nombre ; absences et lieux en jours. Utilise les filtres de la ligne 4.',s:8}],[],[{v:'Mois',s:2},{v:'Type',s:2},{v:'Code',s:2},{v:'Libellé',s:2},{v:'Famille',s:2},...ags.map(n=>({v:n,s:2})),{v:'Total',s:2}]];
  for(const t of ['c','a','l'])for(const it of ord(t))for(let m=0;m<12;m++){const v=it.m[m];if(!v.some(x=>x))continue;Mn.push([{v:String(m+1).padStart(2,'0')+' - '+MOIS[m],s:4},{v:TYP[t],s:4},{v:it.k,s:4},{v:it.lib,s:4},{v:it.fam,s:4},...v.map(x=>({v:R2(x),s:9})),{v:sum(v),s:10}])}
  const sMen=sheet(Mn,{w:[15,10,18,36,24,...ags.map(()=>11),10],fr:[5,4],af:`A4:${col(5+AN)}${Math.max(Mn.length,5)}`});
  /* ----- 4. Données (table) ----- */
  const DH=['Date','Mois','Semaine','Jour','Moment','Agent','Type','Famille','Code','Libellé','Valeur','Unité','Info'];
  const D=[DH.map(h=>({v:h,s:0}))];
  for(const r of recs)D.push([{v:xdate(r.d),s:6,date:1},mLab(r.d),wk(r.d),JOURS[new Date(r.d+'T12:00:00').getDay()],r.dj==='M'?'Matin':'Après-midi',r.ag,TYP[r.t],r.fam||'',r.k,r.lib||'',R2(r.v),UNI[r.t],r.info||'']);
  const DN=Math.max(D.length,2);if(D.length<2)D.push([]);
  const dRef=`A1:${col(DH.length-1)}${DN}`;
  const sDon=sheet(D,{w:[11,15,9,10,11,16,10,24,18,36,8,8,24],fr:[0,1],table:1});
  const table=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<table xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" id="1" name="tDonnees" displayName="tDonnees" ref="${dRef}" totalsRowShown="0"><autoFilter ref="${dRef}"/><tableColumns count="${DH.length}">${DH.map((h,i)=>`<tableColumn id="${i+1}" name="${X(h)}"/>`).join('')}</tableColumns><tableStyleInfo name="TableStyleMedium2" showFirstColumn="0" showLastColumn="0" showRowStripes="1" showColumnStripes="0"/></table>`;
  /* ----- 5. Cache + TCD ----- */
  const uniq=f=>[...new Set(recs.map(f))].sort((a,b)=>String(a).localeCompare(String(b),'fr'));
  const U={1:uniq(r=>mLab(r.d)),5:uniq(r=>r.ag),6:uniq(r=>TYP[r.t]),7:uniq(r=>r.fam||''),8:uniq(r=>r.k)};
  const dmin=recs.length?recs.reduce((a,r)=>r.d<a?r.d:a,recs[0].d):'2026-01-01',dmax=recs.length?recs.reduce((a,r)=>r.d>a?r.d:a,recs[0].d):'2026-01-01';
  const vmax=recs.reduce((a,r)=>Math.max(a,r.v),0)||1;
  const cf=DH.map((h,i)=>{if(U[i])return `<cacheField name="${X(h)}" numFmtId="0"><sharedItems count="${U[i].length}">${U[i].map(s=>`<s v="${X(s)}"/>`).join('')}</sharedItems></cacheField>`;
    if(i===0)return `<cacheField name="Date" numFmtId="164"><sharedItems containsSemiMixedTypes="0" containsNonDate="0" containsDate="1" containsString="0" minDate="${dmin}T00:00:00" maxDate="${dmax}T00:00:00"/></cacheField>`;
    if(i===2)return `<cacheField name="Semaine" numFmtId="0"><sharedItems containsSemiMixedTypes="0" containsString="0" containsNumber="1" containsInteger="1" minValue="1" maxValue="53"/></cacheField>`;
    if(i===10)return `<cacheField name="Valeur" numFmtId="0"><sharedItems containsSemiMixedTypes="0" containsString="0" containsNumber="1" minValue="0" maxValue="${vmax}"/></cacheField>`;
    return `<cacheField name="${X(h)}" numFmtId="0"><sharedItems containsBlank="1"/></cacheField>`}).join('');
  const cacheDef=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<pivotCacheDefinition xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" saveData="0" refreshOnLoad="1" createdVersion="6" refreshedVersion="6" minRefreshableVersion="3" recordCount="0"><cacheSource type="worksheet"><worksheetSource name="tDonnees"/></cacheSource><cacheFields count="${DH.length}">${cf}</cacheFields></pivotCacheDefinition>`;
  const typAct=U[6].indexOf('Activité');
  const pf=DH.map((h,i)=>{const it=U[i]?`<items count="${U[i].length+1}">${U[i].map((_,j)=>`<item x="${j}"/>`).join('')}<item t="default"/></items>`:'';
    if(i===8||i===1)return `<pivotField axis="axisRow" showAll="0">${it}</pivotField>`;
    if(i===5)return `<pivotField axis="axisCol" showAll="0">${it}</pivotField>`;
    if(i===6||i===7)return `<pivotField axis="axisPage" showAll="0" multipleItemSelectionAllowed="0">${it}</pivotField>`;
    if(i===10)return `<pivotField dataField="1" showAll="0"/>`;
    return `<pivotField showAll="0"/>`}).join('');
  const pt=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<pivotTableDefinition xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" name="TCD_Stats" cacheId="1" applyNumberFormats="0" applyBorderFormats="0" applyFontFormats="0" applyPatternFormats="0" applyAlignmentFormats="0" applyWidthHeightFormats="1" dataCaption="Valeurs" updatedVersion="6" minRefreshableVersion="3" useAutoFormatting="1" itemPrintTitles="1" createdVersion="6" indent="0" outline="1" outlineData="1" multipleFieldFilters="0" rowHeaderCaption="Code / mois" colHeaderCaption="Agent"><location ref="A6:B7" firstHeaderRow="1" firstDataRow="2" firstDataCol="1" rowPageCount="2" colPageCount="1"/><pivotFields count="${DH.length}">${pf}</pivotFields><rowFields count="2"><field x="8"/><field x="1"/></rowFields><colFields count="1"><field x="5"/></colFields><pageFields count="2"><pageField fld="6"${typAct>=0?` item="${typAct}"`:''} hier="-1"/><pageField fld="7" hier="-1"/></pageFields><dataFields count="1"><dataField name="Total" fld="10" baseField="0" baseItem="0" numFmtId="165"/></dataFields><pivotTableStyleInfo name="PivotStyleMedium2" showRowHeaders="1" showColHeaders="1" showRowStripes="0" showColStripes="0" showLastColumn="1"/></pivotTableDefinition>`;
  const sSta=sheet([[{v:'STATS · tableau croisé dynamique',s:3}],[{v:'Filtre « Type » : Activité (en nombre), Absence ou Lieu (en jours). Clic droit → Actualiser si le tableau est vide.',s:8}]],{w:[30,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12]});
  /* ----- 6. Graphiques ----- */
  const fams=[...new Set(ord('c').map(x=>x.fam||'(sans famille)'))],lie=ord('l');
  const fm=fams.map(f=>Array.from({length:12},(_,m)=>R2([...items.values()].filter(x=>x.t==='c'&&(x.fam||'(sans famille)')===f).reduce((s,x)=>s+sum(x.m[m]),0))));
  const lm=lie.map(it=>Array.from({length:12},(_,m)=>sum(it.m[m])));
  const G=[[{v:'Graphiques · '+M.periode,s:3}],[],[{v:'Activités par famille et par mois (nombre)',s:11}],[{v:'Famille',s:2},...MC.map(m=>({v:m,s:2})),{v:'Total',s:2}]];
  const g1=G.length+1;fams.forEach((f,i)=>G.push([{v:f,s:4},...fm[i].map(x=>({v:x,s:9})),{v:sum(fm[i]),s:10}]));const g1e=G.length;
  for(let i=0;i<21;i++)G.push([]);
  G.push([{v:'Lieux par mois (jours)',s:11}]);G.push([{v:'Lieu',s:2},...MC.map(m=>({v:m,s:2})),{v:'Total',s:2}]);
  const g2=G.length+1;lie.forEach((it,i)=>G.push([{v:it.k,s:4},...lm[i].map(x=>({v:x,s:9})),{v:sum(lm[i]),s:10}]));const g2e=G.length;
  const sGra=sheet(G,{w:[30,...MOIS.map(()=>8),9],drawing:1});
  const PAL=['14233A','68C8F1','5FC59E','F39008','A58CC4','E5474B','F4C542','3B7EA1','8BC34A','D17BA7','6D6E71','00A3A1'];
  const ser=(nm,r,i,c0)=>`<c:ser><c:idx val="${i}"/><c:order val="${i}"/><c:tx><c:strRef><c:f>Graphiques!$A$${r}</c:f></c:strRef></c:tx><c:spPr><a:solidFill><a:srgbClr val="${PAL[i%PAL.length]}"/></a:solidFill></c:spPr><c:invertIfNegative val="0"/><c:cat><c:strRef><c:f>Graphiques!$B$${c0}:$M$${c0}</c:f></c:strRef></c:cat><c:val><c:numRef><c:f>Graphiques!$B$${r}:$M$${r}</c:f></c:numRef></c:val></c:ser>`;
  const chart=(title,r1,r2,hr,stack)=>`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<c:chartSpace xmlns:c="http://schemas.openxmlformats.org/drawingml/2006/chart" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><c:roundedCorners val="0"/><c:chart><c:title><c:tx><c:rich><a:bodyPr/><a:p><a:pPr><a:defRPr sz="1300" b="1"/></a:pPr><a:r><a:rPr lang="fr-BE" sz="1300" b="1"/><a:t>${X(title)}</a:t></a:r></a:p></c:rich></c:tx><c:overlay val="0"/></c:title><c:autoTitleDeleted val="0"/><c:plotArea><c:layout/><c:barChart><c:barDir val="col"/><c:grouping val="${stack?'stacked':'clustered'}"/><c:varyColors val="0"/>${Array.from({length:r2-r1+1},(_,i)=>ser('',r1+i,i,hr)).join('')}<c:gapWidth val="60"/>${stack?'<c:overlap val="100"/>':''}<c:axId val="111"/><c:axId val="222"/></c:barChart><c:catAx><c:axId val="111"/><c:scaling><c:orientation val="minMax"/></c:scaling><c:delete val="0"/><c:axPos val="b"/><c:numFmt formatCode="General" sourceLinked="0"/><c:tickLblPos val="nextTo"/><c:crossAx val="222"/><c:crosses val="autoZero"/><c:auto val="1"/><c:lblAlgn val="ctr"/><c:lblOffset val="100"/></c:catAx><c:valAx><c:axId val="222"/><c:scaling><c:orientation val="minMax"/></c:scaling><c:delete val="0"/><c:axPos val="l"/><c:majorGridlines><c:spPr><a:ln><a:solidFill><a:srgbClr val="E3E8EE"/></a:solidFill></a:ln></c:spPr></c:majorGridlines><c:numFmt formatCode="General" sourceLinked="0"/><c:tickLblPos val="nextTo"/><c:crossAx val="111"/><c:crosses val="autoZero"/><c:crossBetween val="between"/></c:valAx></c:plotArea><c:legend><c:legendPos val="r"/><c:overlay val="0"/></c:legend><c:plotVisOnly val="1"/><c:dispBlanksAs val="gap"/></c:chart></c:chartSpace>`;
  const anchor=(id,r0,r1)=>`<xdr:twoCellAnchor><xdr:from><xdr:col>0</xdr:col><xdr:colOff>0</xdr:colOff><xdr:row>${r0}</xdr:row><xdr:rowOff>0</xdr:rowOff></xdr:from><xdr:to><xdr:col>14</xdr:col><xdr:colOff>0</xdr:colOff><xdr:row>${r1}</xdr:row><xdr:rowOff>0</xdr:rowOff></xdr:to><xdr:graphicFrame macro=""><xdr:nvGraphicFramePr><xdr:cNvPr id="${id+1}" name="Graphique ${id}"/><xdr:cNvGraphicFramePr/></xdr:nvGraphicFramePr><xdr:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/></xdr:xfrm><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/chart"><c:chart xmlns:c="http://schemas.openxmlformats.org/drawingml/2006/chart" r:id="rId${id}"/></a:graphicData></a:graphic></xdr:graphicFrame><xdr:clientData/></xdr:twoCellAnchor>`;
  const charts=[];if(fams.length)charts.push([chart('Activités par famille et par mois',g1,g1e,4,true),g1e,g1e+18]);if(lie.length)charts.push([chart('Lieux par mois (jours)',g2,g2e,g2-1,true),g2e,g2e+18]);
  const drawing=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<xdr:wsDr xmlns:xdr="http://schemas.openxmlformats.org/drawingml/2006/spreadsheetDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">${charts.map((c,i)=>anchor(i+1,c[1]+1,c[2]+1)).join('')}</xdr:wsDr>`;
  /* ----- assemblage ----- */
  const SH=[['Lisez-moi',sLis],['Bilan',sBil],['Mensuel',sMen],['STATS',sSta],['Graphiques',sGra],['Données',sDon]];
  const F={};const R='http://schemas.openxmlformats.org/officeDocument/2006/relationships';const rel=(L)=>`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${L.map(([id,t,tg])=>`<Relationship Id="${id}" Type="${R}/${t}" Target="${tg}"/>`).join('')}</Relationships>`;
  F['[Content_Types].xml']=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${SH.map((_,i)=>`<Override PartName="/xl/worksheets/sheet${i+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('')}<Override PartName="/xl/tables/table1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.table+xml"/><Override PartName="/xl/pivotCache/pivotCacheDefinition1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.pivotCacheDefinition+xml"/><Override PartName="/xl/pivotTables/pivotTable1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.pivotTable+xml"/><Override PartName="/xl/drawings/drawing1.xml" ContentType="application/vnd.openxmlformats-officedocument.drawing+xml"/>${charts.map((_,i)=>`<Override PartName="/xl/charts/chart${i+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.drawingml.chart+xml"/>`).join('')}<Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/><Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/></Types>`;
  F['_rels/.rels']=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${R}/officeDocument" Target="xl/workbook.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/><Relationship Id="rId3" Type="${R}/extended-properties" Target="docProps/app.xml"/></Relationships>`;
  F['docProps/core.xml']=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:title>${X(M.titre)}</dc:title><dc:creator>Cité des Métiers de Charleroi</dc:creator></cp:coreProperties>`;
  F['docProps/app.xml']=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties"><Application>Microsoft Excel</Application></Properties>`;
  F['xl/workbook.xml']=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="${R}"><bookViews><workbookView activeTab="0"/></bookViews><sheets>${SH.map(([n],i)=>`<sheet name="${X(n)}" sheetId="${i+1}" r:id="rId${i+1}"/>`).join('')}</sheets><definedNames><definedName name="_xlnm._FilterDatabase" localSheetId="2" hidden="1">Mensuel!$A$4:$${col(5+AN)}$${Math.max(Mn.length,5)}</definedName></definedNames><calcPr calcId="191029"/><pivotCaches><pivotCache cacheId="1" r:id="rId${SH.length+2}"/></pivotCaches></workbook>`;
  F['xl/_rels/workbook.xml.rels']=rel([...SH.map((_,i)=>['rId'+(i+1),'worksheet',`worksheets/sheet${i+1}.xml`]),['rId'+(SH.length+1),'styles','styles.xml'],['rId'+(SH.length+2),'pivotCacheDefinition','pivotCache/pivotCacheDefinition1.xml']]);
  F['xl/styles.xml']=styles;
  SH.forEach(([,x],i)=>F[`xl/worksheets/sheet${i+1}.xml`]=x);
  F['xl/worksheets/_rels/sheet4.xml.rels']=rel([['rId1','pivotTable','../pivotTables/pivotTable1.xml']]);
  F['xl/worksheets/_rels/sheet5.xml.rels']=rel([['rId1','drawing','../drawings/drawing1.xml']]);
  F['xl/worksheets/_rels/sheet6.xml.rels']=rel([['rId1','table','../tables/table1.xml']]);
  F['xl/tables/table1.xml']=table;
  F['xl/pivotCache/pivotCacheDefinition1.xml']=cacheDef;
  F['xl/pivotTables/pivotTable1.xml']=pt;
  F['xl/pivotTables/_rels/pivotTable1.xml.rels']=rel([['rId1','pivotCacheDefinition','../pivotCache/pivotCacheDefinition1.xml']]);
  F['xl/drawings/drawing1.xml']=drawing;
  F['xl/drawings/_rels/drawing1.xml.rels']=rel(charts.map((_,i)=>['rId'+(i+1),'chart',`../charts/chart${i+1}.xml`]));
  charts.forEach((c,i)=>F[`xl/charts/chart${i+1}.xml`]=c[0]);
  const z=CFB.utils.cfb_new(),enc=new TextEncoder();
  for(const p in F)CFB.utils.cfb_add(z,p,enc.encode(F[p]));
  try{CFB.utils.cfb_del(z,'/Sh33tJ5')}catch(e){}
  return CFB.write(z,{type:'array',fileType:'zip',compression:true});
}



/* ---------- Tableau de bord : rapport PDF de synthèse (équipe, année) ---------- */
function tbReport(){const y=cfg.annee,L=agents(false).slice().sort((a,b)=>a.nom.localeCompare(b.nom,'fr')),E=filt([],0),act=E.filter(e=>!e.abs);
  let WD=0,WE=0;for(let s=y+'-01-01';s<=y+'-12-31';s=addD(s,1))if(isWork(s)){WD++;if(s<=TODAY)WE++}const frac=WD?WE/WD:0;
  const PT={up:'en avance',ok:'dans les temps',low:'un peu en retard',late:'en retard',wait:'pas commencé'};
  const pace=(done,ob)=>{if(!ob)return null;if(!frac)return {st:'wait'};const att=ob*frac,r=att?done/att:0;return {st:r>=1.05?'up':r>=.95?'ok':r>=.8?'low':'late',att:Math.round(att),proj:Math.round(done/frac)}};
  const fams=(cfg.familles||[]).filter(f=>f.grp!=='A');
  const FR=fams.map(f=>{const p=act.filter(e=>e.fam===f.nom),done=p.filter(e=>e.d<=TODAY).length,ob=objOf(f)||null,k=pace(done,ob);return `<tr><td>${esc(f.nom)}</td><td class="n">${done}</td><td class="n">${p.length-done}</td><td class="n">${ob??'—'}</td><td class="n">${k&&k.att!=null?k.att:'—'}</td><td>${k?`<span class="pace p-${k.st}">${PT[k.st]}</span>`:'—'}</td><td class="n">${k&&k.proj!=null?k.proj:'—'}</td><td class="n">${ob&&k?.proj!=null?Math.round(100*k.proj/ob)+' %':'—'}</td></tr>`}).join('');
  const CR=L.map(a=>{const c=congOf(a.id),q=quotaOf(a)||0,rest=q-c.cp-c.cf;return `<tr><td>${esc(a.nom)}</td><td class="n">${nf(q)}</td><td class="n">${nf(c.cp)}</td><td class="n">${nf(c.cf)}</td><td class="n"><b>${nf(rest)}</b></td><td>${rest<0?'<span class="pace p-late">dépassé</span>':q&&rest>10&&TODAY>y+'-10-01'?'<span class="pace p-low">à planifier</span>':''}</td></tr>`}).join('');
  const R=tadRule(),mons=[];for(let s=monday(y+'-01-04');s<=y+'-12-31';s=addD(s,7))mons.push(s);
  const TR=L.map(a=>{let tot=0,past=0;for(let s=y+'-01-01';s<=y+'-12-31';s=addD(s,1))if(isWork(s))for(const dj of ['M','A']){const v=tadHalf(a,s,dj);tot+=v;if(s<=TODAY)past+=v}
    const over=R.w?mons.filter(m=>tadWeek(a,m)>R.w).length:0,overM=R.m?[...Array(12)].filter((_,i)=>tadMonth(a,+y,i+1)>R.m).length:0;
    return `<tr><td>${esc(a.nom)}</td><td class="n">${nf(past)}</td><td class="n">${nf(tot-past)}</td><td class="n">${nf(tot)}</td>${R.w?`<td class="n">${over||''}</td>`:''}${R.m?`<td class="n">${overM||''}</td>`:''}</tr>`}).join('');
  const logo=document.querySelector('.sbrand img')?.src||'';
  let el=document.getElementById('prRep');if(!el){el=document.createElement('div');el.id='prRep';document.body.append(el)}
  el.innerHTML=`<header class="rph">${logo?`<img src="${logo}" alt="">`:''}<div><div class="rpt1">Planning d'équipe · synthèse ${y}</div><p>Cité des Métiers de Charleroi · édité le ${fmt(TODAY,{day:'numeric',month:'long',year:'numeric'})} · ${L.length} agents</p></div></header>
  <h2>Objectifs par famille</h2><p class="rpn">Activités en nombre. « Attendu à ce jour » = objectif × part des jours ouvrés déjà écoulés (${Math.round(frac*100)} %). Projection = rythme actuel prolongé jusqu'au 31 décembre.${fams.some(f=>objOf(f))?'':' Aucun objectif encodé.'}</p>
  <table class="rpt"><thead><tr><th>Famille</th><th>Réalisé</th><th>Encore prévu</th><th>Objectif</th><th>Attendu à ce jour</th><th>Rythme</th><th>Projection</th><th>% objectif</th></tr></thead><tbody>${FR}</tbody></table>
  ${(()=>{const MC=['janv','févr','mars','avr','mai','juin','juil','août','sept','oct','nov','déc'];let h='';for(const f of fams){const C=(cfg.codes||[]).filter(c=>c.fam===f.nom&&isSuivi(c.code));const rows=C.map(c=>{const m=[...Array(12)].map((_,i)=>E.filter(e=>e.code===c.code&&e.m===i+1).length),tt=m.reduce((x,z)=>x+z,0);return {c,m,tt}}).filter(x=>x.tt);if(!rows.length)continue;const sm=[...Array(12)].map((_,i)=>rows.reduce((s,x)=>s+x.m[i],0)),st=sm.reduce((x,z)=>x+z,0);
    h+=`<h3>${esc(f.nom)}</h3><table class="rpt rpa"><thead><tr><th>Code</th><th>Libellé</th>${MC.map(x=>`<th class="n">${x}</th>`).join('')}<th class="n">Total</th><th class="n">Objectif</th><th class="n">%</th></tr></thead><tbody>${rows.map(({c,m,tt})=>`<tr><td><b>${esc(c.code)}</b></td><td>${esc(c.lib||'')}</td>${m.map(v=>`<td class="n">${v||'<span class="z">0</span>'}</td>`).join('')}<td class="n"><b>${tt}</b></td><td class="n">${objOf(c)||'—'}</td><td class="n">${objOf(c)?Math.round(100*tt/objOf(c))+' %':'—'}</td></tr>`).join('')}<tr class="tot"><td colspan="2"><b>Total ${esc(f.nom)}</b></td>${sm.map(v=>`<td class="n"><b>${v}</b></td>`).join('')}<td class="n"><b>${st}</b></td><td class="n">${objOf(f)||'—'}</td><td class="n">${objOf(f)?Math.round(100*st/objOf(f))+' %':'—'}</td></tr></tbody></table>`}
    return h?`<section class="rpact"><h2>Résultats par activité</h2><p class="rpn">Nombre d'activités encodées par mois (codes suivis, réalisés et prévus), regroupées par famille.</p>${h}</section>`:''})()}
  <h2>Congés</h2><p class="rpn">En jours (1 demi-journée = 0,5). Pris = jusqu'à aujourd'hui ; planifiés = après aujourd'hui.</p>
  <table class="rpt"><thead><tr><th>Agent</th><th>Quota</th><th>Pris</th><th>Planifiés</th><th>Restant</th><th></th></tr></thead><tbody>${CR}</tbody></table>
  <h2>Télétravail (TAD)</h2><p class="rpn">En jours, d'après le planning et les horaires types.${R.w||R.m?` Règle : ${R.w?`max ${R.w} j par semaine`:''}${R.w&&R.m?', ':''}${R.m?`max ${R.m} j par mois`:''} ; les colonnes « dépassements » comptent les semaines ou mois au-delà.`:''}</p>
  <table class="rpt"><thead><tr><th>Agent</th><th>Déjà faits</th><th>Encore prévus</th><th>Total année</th>${R.w?'<th>Semaines en dépassement</th>':''}${R.m?'<th>Mois en dépassement</th>':''}</tr></thead><tbody>${TR}</tbody></table>`;
  document.body.classList.add('pr-rep');const done=()=>{document.body.classList.remove('pr-rep');window.removeEventListener('afterprint',done)};window.addEventListener('afterprint',done);setTimeout(()=>window.print(),80)}
document.addEventListener('click',e=>{if(e.target.closest('#tbPdf'))tbReport()});
/* Bilan : impression / PDF du tableau affiché */
function biPrint(){const tb=document.getElementById('tBi');if(!tb){flash('Rien à imprimer pour ce choix.',true);return}
  const [d1,d2]=biRange(),pl=BIQ.find(x=>x[0]===ui.bi.pq)?.[1]||'';const per=ui.bi.pq==='r'?`du ${fmt(d1,{day:'numeric',month:'long'})} au ${fmt(d2,{day:'numeric',month:'long',year:'numeric'})}`:`${pl} ${cfg.annee}`;
  const q=document.querySelector('#biWhat,[data-bi="what"]');const quoi=q?.selectedOptions?.[0]?.textContent||'';
  let h=document.getElementById('prHead');if(!h){h=document.createElement('div');h.id='prHead';document.getElementById('view').prepend(h)}
  const logo=document.querySelector('.sbrand img')?.src||'';
  h.innerHTML=`${logo?`<img src="${logo}" alt="">`:''}<div><b>Bilan · ${esc(per)}</b><span>Cité des Métiers de Charleroi${quoi?' · '+esc(quoi):''} · édité le ${fmt(TODAY,{day:'numeric',month:'long',year:'numeric'})}</span><small>Activités comptées en nombre ; absences, lieux et congés en jours (1 demi-journée = 0,5).</small></div>`;
  document.body.classList.add('pr-bi');const done=()=>{document.body.classList.remove('pr-bi');h.remove();window.removeEventListener('afterprint',done)};window.addEventListener('afterprint',done);setTimeout(()=>window.print(),50)}
document.addEventListener('click',e=>{if(e.target.closest('#biPr'))biPrint()});
/* rapport Excel : une ligne par activité, absence (0,5 j) ou demi-journée de lieu (0,5 j) */
function repRecs(d1,d2,cols){const R=[],ids=new Set(cols.map(a=>a.id));
  for(const e of ENT){if(e.d<d1||e.d>d2||!ids.has(e.ag))continue;const nm=AG[e.ag]?.nom||'';
    if(e.abs){if(e.r===1)R.push({d:e.d,ag:nm,dj:e.dj,t:'a',k:e.code,lib:'Absence',fam:'Absences',v:.5,info:e.info||''})}
    else{const i=info(e.code);R.push({d:e.d,ag:nm,dj:e.dj,t:'c',k:e.code,lib:i?.lib||'',fam:i?i.fam:'(code inconnu)',v:1,info:e.info||''})}}
  for(let s=d1;s<=d2;s=addD(s,1)){if(!isWork(s))continue;for(const a of cols)for(const dj of ['M','A']){const v=eff(a.id,s,dj);if(!v.ab&&!v.pI&&v.lieu)R.push({d:s,ag:a.nom,dj,t:'l',k:v.lieu,lib:'Lieu',fam:'Lieux',v:.5,info:''})}}
  return R.sort((x,y)=>x.d<y.d?-1:x.d>y.d?1:x.ag.localeCompare(y.ag,'fr')||(x.dj<y.dj?1:-1))}
async function repXl(){const b=$('#biXl');if(!b)return;b.disabled=true;const old=b.textContent;b.textContent='Préparation…';
  try{await loadXLSX();const [d1,d2]=biRange();const cols=(ui.bi.ags.length?ui.bi.ags.map(id=>AG[id]).filter(Boolean):agents(false)).slice().sort((x,y)=>x.nom.localeCompare(y.nom,'fr'));
    const pl=BIQ.find(x=>x[0]===ui.bi.pq)?.[1]||'';const per=ui.bi.pq==='r'?`du ${fmt(d1,{day:'numeric',month:'long'})} au ${fmt(d2,{day:'numeric',month:'long',year:'numeric'})}`:`${pl} ${cfg.annee}`;
    const full=d1.slice(5)==='01-01'&&d2.slice(5)==='12-31';
    const cong=cols.map(a=>{const c=congOf(a.id);return {q:+quotaOf(a)||0,cp:c.cp,cf:c.cf}});
    const out=xbBuild({titre:`Reporting planning ${cfg.annee} · Cité des Métiers de Charleroi`,periode:per+(ui.bi.ags.length?` · ${cols.length} agent(s)`:''),edite:fmt(TODAY,{day:'numeric',month:'long',year:'numeric'}),agents:cols.map(a=>a.nom),recs:repRecs(d1,d2,cols),cong:full?cong:null},XLSX.CFB);
    const blob=new Blob([out],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}),u=URL.createObjectURL(blob),l=document.createElement('a');
    l.href=u;l.download=`Reporting_planning_${cfg.annee}_${d1.slice(5).replace('-','')}-${d2.slice(5).replace('-','')}.xlsx`;document.body.append(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);flash('Rapport Excel téléchargé.')}
  catch(e){flash('Rapport impossible : '+(e?.message||e),true)}b.disabled=false;b.textContent=old}
document.addEventListener('click',e=>{if(e.target.closest('#biXl'))repXl()});


/* ---------- règles des demandes d'absence ---------- */
const REG=()=>cfg?.regles||{};
function regEditor(){const g=draft.regles=draft.regles||{},B=g.blocs=g.blocs||[],dis=canA?'':'disabled';
  return `<div class="regw"><label>Maximum d'absents <b>en même temps</b> (par demi-journée) <input type="number" min="0" max="50" data-rg="maxAbs" value="${g.maxAbs||''}" placeholder="aucun" ${dis}><small class="muted">Congés, récups, dispenses, maladies… (le temps partiel habituel n'est pas compté). Vide = pas de limite.</small></label>
  <label>Délai de prévenance : demander au moins <input type="number" min="0" max="90" data-rg="delai" value="${g.delai||''}" placeholder="0" ${dis}> jour(s) à l'avance <small class="muted">Pour les congés, récups et dispenses. Vide = pas de délai.</small></label>
  <div><b>Périodes bloquées</b> <small class="muted">(pas de congés, récups ou dispenses, sauf accord exceptionnel du valideur)</small>
  ${B.map((b,i)=>`<div class="regb"><input data-rgb="${i}" data-k="nom" value="${esc(b.nom||'')}" placeholder="Motif (ex. Salon SIEP)" ${dis}><label>du <input type="date" data-rgb="${i}" data-k="du" value="${b.du||''}" ${dis}></label><label>au <input type="date" data-rgb="${i}" data-k="au" value="${b.au||''}" ${dis}></label><button class="btn sm" data-rgdel="${i}" ${dis} aria-label="Supprimer">✕</button></div>`).join('')||'<p class="muted">Aucune période bloquée.</p>'}
  <button class="btn sm" data-rgadd ${dis}>+ Ajouter une période bloquée</button></div>
  <p class="muted psh">L'agent est prévenu dès sa demande (elle reste possible), et le valideur voit l'alerte sur la carte de la demande.</p></div>`}
document.addEventListener('change',e=>{const x=e.target;if(!draft)return;const g=draft.regles=draft.regles||{};
  if(x.dataset.rg){const v=+x.value;if(v>0)g[x.dataset.rg]=v;else delete g[x.dataset.rg];pDirtySoon()}
  if(x.dataset.rgb!==undefined){(g.blocs=g.blocs||[])[+x.dataset.rgb][x.dataset.k]=x.value;pDirtySoon()}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-rgadd],[data-rgdel]');if(!b||!draft)return;const g=draft.regles=draft.regles||{};g.blocs=g.blocs||[];
  if(b.dataset.rgdel!==undefined)g.blocs.splice(+b.dataset.rgdel,1);else g.blocs.push({nom:'',du:'',au:''});pDirtySoon();body()});
/* alertes d'une demande selon les règles */
function regWarn(r,forAgent){const g=REG(),W=[],T=DT[r.type];if(!T||T.k!=='a'&&T.k!=='inact')return W;const H=demHalf(r);
  if(T.k==='a'&&g.delai){const cr=(r.cree||new Date().toISOString()).slice(0,10);const lim2=addD(cr,g.delai);if(r.d1<lim2)W.push(`demandée moins de ${g.delai} jour(s) à l'avance (délai de prévenance)`)}
  if(T.k==='a')for(const b of (g.blocs||[]))if(b.du&&b.au&&r.d1<=b.au&&r.d2>=b.du)W.push(`tombe dans une période bloquée${b.nom?` : ${b.nom}`:''} (${fmt(b.du,{day:'numeric',month:'short'})} → ${fmt(b.au,{day:'numeric',month:'short'})})`);
  if(g.maxAbs){const over=[];for(const [s,dj] of H){let n=0;for(const a of agents(false)){if(a.id===r.agent)continue;const v=eff(a.id,s,dj);if(v.ab&&!v.pI&&!isInact(v.x[0]?.code))n++}
      if(n+1>g.maxAbs)over.push([s,dj,n])}
    if(over.length)W.push(`${over.length} demi-journée(s) au-delà du maximum de ${g.maxAbs} absent(s) en même temps (ex. ${fmt(over[0][0],{weekday:'short',day:'numeric',month:'short'})} ${djT(over[0][1])} : déjà ${over[0][2]} absent(s))`)}
  return W}
/* ================= QUOI DE NEUF POUR TOI ================= */
const NW={list:null,loading:false,for:''};const seenK=()=>'cdm-vu-'+String(me.email||'').toLowerCase();
const seenGet=()=>{try{return localStorage.getItem(seenK())||''}catch{return ''}};
async function newsLoad(a){if(NW.loading||NW.for===a.id&&NW.list)return;NW.loading=true;NW.for=a.id;const since=seenGet()||new Date(Date.now()-14*864e5).toISOString(),L=[];
  if(!DEMok)await demLoad();for(const r of DEM)if(r.agent===a.id&&r.statut!=='attente'&&(r.maj||'')>=since&&String(r.par||'').toLowerCase()!==String(me.email||'').toLowerCase()&&r.decision?.mode!=='deja')
    L.push({at:r.maj,s:r.d1,html:`${r.statut==='acceptee'?'✅':'❌'} Ta demande <b>${esc(DT[r.type]?.t.replace(/ \(.*$/,'').replace(/ en plus ou changée?$/,'')||r.type)}</b> (${esc(dPer(r))}) est <b>${r.statut==='acceptee'?'acceptée':'refusée'}</b>${r.motif?` : ${esc(r.motif)}`:''}`});
  NW.list=L.sort((x,y)=>(y.at||'')<(x.at||'')?-1:1);NW.loading=false;if(route==='majournee')render(true);newsDot()}
const whoNm=e=>{e=String(e||'').toLowerCase();const a=(cfg?.agents||[]).find(x=>String(x.email||'').toLowerCase()===e);return a?a.nom:e.split('@')[0]||'?'};
function newsBox(a){if(!NW.list||NW.for!==a.id){newsLoad(a);return ''}if(!NW.list.length)return '';
  return `<section class="nwbox" aria-live="polite"><div class="nwh"><b>🔔 Tes demandes</b><span class="muted">${NW.list.length} réponse(s) depuis ta dernière visite</span><button class="btn sm" id="nwOk">C'est vu</button></div><ul>${NW.list.slice(0,12).map(x=>`<li>${x.html}</li>`).join('')}</ul>${NW.list.length>12?`<p class="muted">… et ${NW.list.length-12} autre(s) : voir « Mes demandes ».</p>`:''}</section>`}
function newsDot(){const a=document.querySelector('#nav a[href="#majournee"]');if(!a)return;a.querySelector('.dbadge')?.remove();const n=NW.list?.length||0;if(n){const b=document.createElement('span');b.className='dbadge nwdot';b.textContent=n;b.title=n+' nouveauté(s)';a.append(b)}}
document.addEventListener('click',e=>{if(e.target.id!=='nwOk')return;try{localStorage.setItem(seenK(),new Date().toISOString())}catch{}NW.list=[];newsDot();render(true)});
/* ================= À TRAITER (manager) ================= */
V.atraiter=()=>{if(!canA)return '<div class="empty">Réservé aux administrateurs.</div>';if(!DEMok){demLoad().then(()=>render(true));return '<div class="empty">Chargement…</div>'}
  const y=cfg.annee,days=[];for(let s=TODAY<y+'-01-01'?y+'-01-01':TODAY,g=0;days.length<15&&g<40;s=addD(s,1),g++)if(isWork(s))days.push(s);
  const P=DEM.filter(r=>r.statut==='attente'),TD=DEM.reduce((s,r)=>s+(r.decision?.todo||[]).length,0);
  let CI=[];try{CI=covIssues(days)}catch{}
  const L=agents(false),R=tadRule(),c5=days.slice(0,5);
  const sans=[];for(const s of c5)for(const dj of ['M','A'])for(const a of L){const v=eff(a.id,s,dj);if(!v.ab&&!v.pI&&!v.x.length)sans.push({s,dj,a})}
  const cong=L.map(a=>{const c=congOf(a.id),q=quotaOf(a)||0,rest=q-c.cp-c.cf;return {a,rest,st:rest<0?'dépassé':q&&rest>10&&TODAY>y+'-10-01'?'à planifier':''}}).filter(x=>x.st);
  const tad=[];if(R.w)for(const a of L){const seen=new Set();for(const s of days){const m=monday(s);if(seen.has(m))continue;seen.add(m);const n=tadWeek(a,m);if(n>R.w)tad.push({a,m,n})}}
  const blk=(ico,ti,n,body,link,lk)=>`<section class="atb${n?' has':''}"><div class="ath"><span class="ati">${ico}</span><b>${ti}</b><span class="atn">${n}</span>${link?`<a class="btn sm" href="${link}">${lk}</a>`:''}</div>${n?body:'<p class="muted">Rien à signaler. ✓</p>'}</section>`;
  const dd=(s,dj)=>`${esc(fmt(s,{weekday:'short',day:'numeric',month:'short'}))} ${djT(dj)}`;
  return `<div class="atw"><div class="atmain"><h3 class="atsec">À surveiller</h3><p class="muted">Tout ce qui demande ton attention, sur les 15 prochains jours ouvrés (à partir du ${esc(fmt(days[0]||TODAY,{day:'numeric',month:'long'}))}).</p><div class="atg">
  ${isVal()?blk('⏳','Demandes en attente',P.length,`<ul>${P.slice(0,6).map(r=>`<li><b>${esc(AG[r.agent]?.nom||'?')}</b> · ${esc(DT[r.type]?.t.replace(/ \(.*$/,'').replace(/ en plus ou changée?$/,'')||r.type)} · ${esc(dPer(r))}</li>`).join('')}${P.length>6?`<li class="muted">… et ${P.length-6} autre(s)</li>`:''}</ul>`,'#validation','Traiter'):''}
  ${blk('🔁','Activités à replacer',TD,'<p>Des activités libérées par des demandes acceptées attendent un remplaçant, un autre jour ou une suppression.</p>','#remplacements','Ouvrir')}
  ${blk('🚨','Besoins non couverts',CI.length,`<ul>${CI.slice(0,8).map(i=>`<li><b>${esc(i.t)}</b> · ${dd(i.s,i.dj)} : ${i.n}/${i.m}</li>`).join('')}${CI.length>8?`<li class="muted">… et ${CI.length-8} autre(s)</li>`:''}</ul>`,'#accueil','Voir le dispatch')}
  ${blk('📝','Sans activité (5 jours)',sans.length,`<ul>${[...new Set(sans.map(x=>x.a.nom))].slice(0,10).map(n=>`<li><b>${esc(n)}</b> : ${sans.filter(x=>x.a.nom===n).slice(0,4).map(x=>dd(x.s,x.dj)).join(', ')}${sans.filter(x=>x.a.nom===n).length>4?'…':''}</li>`).join('')}</ul>`,'#encoder','Encoder')}
  ${blk('🏖️','Congés à surveiller',cong.length,`<ul>${cong.map(x=>`<li><b>${esc(x.a.nom)}</b> : ${x.st==='dépassé'?`<span class="pace p-late">dépassé (${nf(x.rest)} j)</span>`:`<span class="pace p-low">${nf(x.rest)} j à planifier</span>`}</li>`).join('')}</ul>`,'#bilan','Bilan')}
  ${R.w?blk('🏠','TAD au-delà du maximum',tad.length,`<ul>${tad.map(x=>`<li><b>${esc(x.a.nom)}</b> · semaine du ${esc(fmt(x.m,{day:'numeric',month:'short'}))} : ${nf(x.n)} j (max ${R.w})</li>`).join('')}</ul>`,'',''):''}
  </div></div><aside class="atside"><h3 class="atsec">Outils <small class="muted">(touche un titre pour l'ouvrir)</small></h3>${pubBox()}${eqBox()}${cpBox()}</aside></div>`};
V.atraiter.ctl=()=>'';
/* --- planning publié jusqu'au… --- */
const ATO=new Set(),ATC=new Set();document.addEventListener('toggle',e=>{const d=e.target,k=d.dataset?.atk;if(k){if(d.open){ATO.add(k);ATC.delete(k)}else{ATO.delete(k);ATC.add(k)}}},true);
function pubBox(){const p=cfg.publie,eom=x=>{const d=new Date(+x.slice(0,4),+x.slice(5,7),0);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`},nx=eom(addD(eom(TODAY),1));
  return `<details class="atfull" data-atk="pub" ${ATO.has('pub')?'open':''}><summary><h3>📢 Publication du planning</h3><span class="muted atsum">${p?'lecteurs : jusqu\'au '+esc(fmt(p,{day:'numeric',month:'short'})):'tout est visible'}</span></summary><p class="muted">Les <b>lecteurs</b> ne voient le planning que jusqu'à la date publiée : tu peux préparer la suite tranquillement. Les contributeurs et administrateurs voient tout. Vide = tout est visible.</p>
  <div class="atrow"><label>Publié jusqu'au <input type="date" id="pubD" value="${p||''}"></label><button class="btn pri" id="pubGo">Enregistrer</button><button class="btn" data-pubq="${nx}">Publier jusqu'au ${esc(fmt(nx,{day:'numeric',month:'long'}))}</button>${p?'<button class="btn" data-pubq="">Tout rendre visible</button>':''}</div>
  ${p?`<p class="pubst">Actuellement : les lecteurs voient le planning jusqu'au <b>${esc(fmt(p,{weekday:'long',day:'numeric',month:'long',year:'numeric'}))}</b>.</p>`:'<p class="pubst">Actuellement : <b>tout le planning est visible</b> par tous.</p>'}</details>`}
async function pubSet(v){try{const x=cfgW();if(v)x.publie=v;else delete x.publie;await db.doc('config/main').set(x);flash(v?`Planning publié jusqu'au ${fmt(v,{day:'numeric',month:'long'})}.`:'Tout le planning est visible.')}catch(e){flash('Enregistrement impossible : '+(e?.message||e),true)}}
document.addEventListener('click',e=>{const b=e.target.closest('#pubGo,[data-pubq]');if(!b)return;pubSet(b.id==='pubGo'?$('#pubD').value:b.dataset.pubq)});
/* --- équité de répartition --- */
const EQ={per:'t',codes:null};
function eqBox(){const y=+cfg.annee,q=Math.floor(((TODAY.startsWith(String(y))?+TODAY.slice(5,7):1)-1)/3);const R0=EQ.per==='t'?[`${y}-${String(q*3+1).padStart(2,'0')}-01`,addD(`${y}-${String(q*3+4).padStart(2,'0')}-01`.replace(`${y}-13`,`${y+1}-01`),-1)]:[y+'-01-01',y+'-12-31'];
  let K=EQ.codes;if(!K){K=[...new Set(covRules().map(r=>r.cible).filter(c=>c.startsWith('code:')).map(c=>c.slice(5)))];if(!K.length)K=['TEL','PERM','ACC'].filter(c=>info(c));EQ.codes=K}
  const L=agents(false),E=ENT.filter(e=>e.d>=R0[0]&&e.d<=R0[1]&&K.includes(e.code)),M=L.map(a=>({a,v:K.map(k=>E.filter(e=>e.ag===a.id&&e.code===k).length)})).map(x=>({...x,t:x.v.reduce((s,z)=>s+z,0)}));
  const act=M.filter(x=>x.t>0),avg=act.length?act.reduce((s,x)=>s+x.t,0)/act.length:0;
  return `<details class="atfull" data-atk="eq" ${ATO.has('eq')?'open':''}><summary><h3>⚖️ Répartition des tâches</h3><span class="muted atsum">${esc(K.join(', '))} · ${EQ.per==='t'?'trimestre':'année'}</span></summary><p class="muted">Qui fait combien de chaque tâche, pour répartir équitablement les plus contraignantes. Moyenne : <b>${nf(Math.round(avg*10)/10)}</b> par agent concerné. <span class="eqhi">Orange</span> = 30 % de plus que la moyenne, <span class="eqlo">bleu</span> = 30 % de moins.</p>
  <div class="atrow"><select id="eqPer"><option value="t" ${EQ.per==='t'?'selected':''}>Trimestre en cours</option><option value="y" ${EQ.per==='y'?'selected':''}>Année ${y}</option></select><label>Tâches suivies <input id="eqK" value="${esc(K.join(', '))}" placeholder="TEL, PERM, ACC"></label><span class="muted">(${esc(fmt(R0[0],{day:'numeric',month:'short'}))} → ${esc(fmt(R0[1],{day:'numeric',month:'short'}))})</span></div>
  <div class="wrap"><table class="t eqt"><thead><tr><th>Agent</th>${K.map(k=>`<th class="n">${esc(k)}</th>`).join('')}<th class="n">Total</th></tr></thead><tbody>${M.sort((x,y)=>y.t-x.t).map(x=>`<tr><td>${esc(x.a.nom)}</td>${x.v.map(v=>`<td class="n">${v||'<span class="muted">0</span>'}</td>`).join('')}<td class="n ${avg&&x.t>avg*1.3?'eqhi':avg&&x.t>0&&x.t<avg*.7?'eqlo':''}"><b>${x.t}</b></td></tr>`).join('')}</tbody></table></div></details>`}
document.addEventListener('change',e=>{if(e.target.id==='eqPer'){EQ.per=e.target.value;render(true)}if(e.target.id==='eqK'){EQ.codes=e.target.value.split(/[,;]/).map(x=>x.trim()).filter(Boolean);render(true)}});
/* --- copier une semaine --- */
function cpBox(){const m0=monday(TODAY<cfg.annee+'-01-01'?cfg.annee+'-01-04':TODAY);
  return `<details class="atfull" data-atk="cp" ${ATO.has('cp')?'open':''}><summary><h3>📋 Copier une semaine</h3><span class="muted atsum">recopier une semaine modèle</span></summary><p class="muted">Recopie les activités d'une semaine modèle sur les semaines suivantes. Les absences ne sont pas recopiées, et rien n'est mis sur un jour férié, une absence ou une demi-journée d'inactivité.</p>
  <div class="atrow"><label>Semaine modèle (un jour de la semaine) <input type="date" id="cpSrc" value="${addD(m0,-7)}"></label><label>Recopier à partir de la semaine du <input type="date" id="cpDst" value="${m0}"></label><label>Nombre de semaines <input type="number" id="cpN" value="1" min="1" max="26" style="width:80px"></label>
  <label>Agents <select id="cpAg"><option value="">Toute l'équipe</option>${agents(false).map(a=>`<option value="${esc(a.id)}">${esc(a.nom)}</option>`).join('')}</select></label>
  <label>Si la demi-journée est déjà remplie <select id="cpMode"><option value="vide">ne rien changer (remplir seulement les vides)</option><option value="rempl">remplacer par la semaine modèle</option></select></label></div>
  <div class="atrow"><button class="btn" id="cpPrev">Aperçu</button><button class="btn pri" id="cpGo" disabled>Copier</button><span id="cpRes" class="muted" aria-live="polite"></span></div></details>`}
let CP=null;
function cpPlan(){const src=monday($('#cpSrc').value||TODAY),dst=monday($('#cpDst').value||TODAY),n=Math.max(1,Math.min(26,+$('#cpN').value||1)),ag=$('#cpAg').value,mode=$('#cpMode').value,L=ag?[AG[ag]]:agents(false),W=[];let skip=0,same=0;
  for(let w=0;w<n;w++)for(let i=0;i<5;i++){const s=addD(src,i),d=addD(dst,7*w+i);if(!isWork(d))continue;for(const a of L)for(const dj of ['M','A']){const c=getCell(a.id,s,dj);const A=(c?.a||[]).filter(x=>x[0]&&!info(x[0])?.abs);if(!A.length&&!c?.l)continue;
    const v=eff(a.id,d,dj);if(v.ab||v.pI){skip++;continue}const cur=getCell(a.id,d,dj);const full=(cur?.a||[]).length||cur?.l;if(full&&mode==='vide'){skip++;continue}
    const cell={l:c?.l||'',a:A.map(x=>[x[0],x[1]||''])};if(JSON.stringify(cur||{})===JSON.stringify(cell)){same++;continue}W.push({ag:a.id,s:d,dj,cell})}}
  return {W,skip,same,src,dst,n}}
document.addEventListener('click',async e=>{const b=e.target.closest('#cpPrev,#cpGo');if(!b)return;
  if(b.id==='cpPrev'){if(monday($('#cpSrc').value)===monday($('#cpDst').value)){$('#cpRes').textContent='Choisis une semaine de destination différente.';return}CP=cpPlan();$('#cpRes').innerHTML=`<b>${CP.W.length}</b> demi-journée(s) à recopier sur ${CP.n} semaine(s) · ${CP.skip} laissée(s) telle(s) quelle(s) (déjà remplie, absence, inactivité) · ${CP.same} déjà identique(s).`;$('#cpGo').disabled=!CP.W.length;return}
  if(!CP||!CP.W.length)return;if(!await askOk('Copier la semaine ?',`${CP.W.length} demi-journée(s) vont être écrites. Tu pourras revenir en arrière depuis l'Historique.`,'Copier'))return;b.disabled=true;try{await demWrite(CP.W);flash(CP.W.length+' demi-journée(s) recopiée(s).');CP=null;$('#cpRes').textContent='Copie terminée.'}catch(x){flash('Copie interrompue : '+(x?.message||x),true);b.disabled=false}});
function atBadge(){const a=document.querySelector('#nav a[href="#atraiter"]');if(!a||!cfg||!canA)return;a.querySelector('.dbadge')?.remove();let n=DEM.filter(r=>r.statut==='attente').length*(isVal()?1:0)+DEM.reduce((s,r)=>s+(r.decision?.todo||[]).length,0);
  try{const d=[];for(let s=TODAY,g=0;d.length<15&&g<40;s=addD(s,1),g++)if(isWork(s))d.push(s);n+=covIssues(d).length}catch{}if(n){const b=document.createElement('span');b.className='dbadge';b.textContent=n>99?'99+':n;a.append(b)}}
/* ================= DEMANDES D'ABSENCE ET DE CHANGEMENT ================= */
let DEM=[],DEMok=false,DEMerr='';const DQ={open:null,todoOpen:null,mois:null,view:'cal',day:null};
const absN=(re,d)=>(cfg.absences||[]).find(a=>re.test(norm(String(a.nom))))?.nom||d;
const DT={conge:{t:'Congé',k:'a',v:()=>absN(/^conge/,'Congé'),l:'C'},recup:{t:'Récup',k:'a',v:()=>RECUP(),l:'R'},dispense:{t:'Dispense',k:'a',v:()=>absN(/dispense/,'Dispense'),l:'D'},
  formation:{t:'Formation',k:'c',v:()=>'FORM',l:'F'},medical:{t:'Rendez-vous médical',k:'c',v:()=>'RDV MED',l:'M'},
  tad:{t:'Télétravail (TAD) en plus ou changé',k:'tad',l:'T'},echange:{t:'Échange d\'activité avec un collègue',k:'ech',l:'E'},inact:{t:'Inactivité (temps partiel) en plus ou changée',k:'inact',l:'I'}};
const DST={attente:'En attente',acceptee:'Acceptée',refusee:'Refusée'};
const valList=c=>(Array.isArray(c?.valideurs)?c.valideurs:c?.valideur?[c.valideur]:[]).map(x=>String(x).toLowerCase()).filter(Boolean);
const isVal=()=>{const L=valList(cfg);return canA&&(!L.length||L.includes(String(me.email||'').toLowerCase()))};
const djT=dj=>dj==='M'?'matin':dj==='A'?'après-midi':'journée';
const dPer=r=>r.d1===r.d2?`${fmt(r.d1,{weekday:'short',day:'numeric',month:'short',year:'numeric'})}${r.dj!=='J'?' · '+djT(r.dj):''}`:`du ${fmt(r.d1,{day:'numeric',month:'short'})} au ${fmt(r.d2,{day:'numeric',month:'short',year:'numeric'})}${r.dj!=='J'?' · '+djT(r.dj)+'s':''}`;
async function demLoad(){if(!sb||DEMO){DEMok=true;return}try{const r=await sb.from('demandes').select('*').order('d1');if(r.error)throw r.error;DEM=r.data||[];DEMok=true;DEMerr=''}catch(e){DEMok=true;DEMerr=/relation|does not exist|schema cache/i.test(e?.message||'')?'nosql':(e?.message||'erreur')}demBadge()}
function demBadge(){try{atBadge()}catch{}const a=document.querySelector('#nav a[href="#validation"]');if(!a)return;a.querySelector('.dbadge')?.remove();const n=DEM.filter(r=>r.statut==='attente').length+DEM.reduce((s,r)=>s+((r.decision?.todo||[]).length),0);if(n){const b=document.createElement('span');b.className='dbadge';b.textContent=n;b.title=n+' à traiter';a.append(b)}}
/* demi-journées ouvrées d'une demande */
function demHalf(r){if(r.type==='echange')return [[r.d1,r.dj]];const L=[];for(let s=r.d1;s<=r.d2;s=addD(s,1)){if(!isWork(s))continue;for(const dj of ['M','A'])if(r.dj==='J'||r.dj===dj)L.push([s,dj])}return L}
/* déjà dans le planning ? */
function demDone(r){const T=DT[r.type];if(!T||T.k==='ech')return false;const H=demHalf(r);if(!H.length)return false;
  return H.every(([s,dj])=>{const v=eff(r.agent,s,dj);if(T.k==='a')return v.x[0]?.code===T.v();if(T.k==='c')return v.x.some(x=>x.code===T.v());if(T.k==='tad')return !v.ab&&v.lieu==='TAD';return v.pI||isInact(v.x[0]?.code)})}
/* ce qui est déjà prévu et serait remplacé */
function demConf(r){const T=DT[r.type];if(!T||T.k==='tad'||T.k==='ech')return [];const own=T.k==='inact'?INACT():T.v(),L=[];for(const [s,dj] of demHalf(r)){const v=eff(r.agent,s,dj);for(const x of v.x)if(!info(x.code)?.abs&&x.code!==own)L.push({s,dj,code:x.code,info:x.info||''})}return L}
/* jour habituel (TAD / inactivité) de la même semaine, pour un échange */
function demHab(r){const a=AG[r.agent];if(!a)return [];const want=DT[r.type].k==='tad'?'TAD':'I',S=new Set(demHalf(r).map(x=>x[0])),L=[];
  for(const s0 of new Set(demHalf(r).map(x=>monday(x[0])))){for(let i=0;i<5;i++){const s=addD(s0,i);if(!isWork(s)||S.has(s))continue;for(const dj of ['M','A'])if(pat(a,s,dj)===want&&(r.dj==='J'||r.dj===dj))L.push([s,dj])}}return L}
function demWarn(r){const W=[...regWarn(r)],a=AG[r.agent],T=DT[r.type];if(!a||!T)return W;if(T.k==='ech')return echWarn(r);
  if(T.k==='tad'){const R=tadRule(),H=demHalf(r);const wk=new Set(H.map(x=>monday(x[0])));for(const m of wk){const add=H.filter(x=>monday(x[0])===m).length*.5;if(R.w&&tadWeek(a,m)+add>R.w)W.push(`dépasse le maximum de ${R.w} j de TAD la semaine du ${fmt(m,{day:'numeric',month:'short'})} (en cas d'ajout)`)}
    const ms=new Set(H.map(x=>x[0].slice(0,7)));for(const ym of ms){const add=H.filter(x=>x[0].startsWith(ym)).length*.5;if(R.m&&tadMonth(a,+ym.slice(0,4),+ym.slice(5))+add>R.m)W.push(`dépasse le maximum de ${R.m} j de TAD en ${fmt(ym+'-01',{month:'long'})} (en cas d'ajout)`)}}
  if(T.k!=='tad'){try{const K=covKeys();for(const [s,dj] of demHalf(r)){const v=eff(r.agent,s,dj);if(!K.some(k=>covNeed(k,s,dj)))continue;const n=covCount(s,dj);
      for(const k of K){const m=covNeed(k,s,dj);if(!m)continue;const M=covMatchK(k);if(v.x.some(x=>{try{return M(x.code)}catch{return false}})&&n[k]-1<m)W.push(`Besoin « ${covLab(k)} » ${fmt(s,{weekday:'long',day:'numeric',month:'short'})} ${djT(dj)} : il ne resterait que ${n[k]-1} personne(s) sur ${m} nécessaire(s)`)}}}catch{}}
  if(r.type==='conge'){const c=congOf(r.agent),q=quotaOf(a),add=demHalf(r).length*.5,rest=q-c.cp-c.cf;if(q&&add>rest)W.push(`solde de congés insuffisant : ${nf(rest)} j restant(s) pour ${nf(add)} j demandé(s)`)}
  return W}
/* écrit une liste de cellules {ag,s,dj,cell} dans le planning */
async function demWrite(L){const G=new Map();for(const x of L){const k=x.ag+'|'+x.s.slice(0,7);if(!G.has(k))G.set(k,{});G.get(k)[x.s.slice(8)+x.dj]=x.cell}
  for(const [k,p] of G){const [ag,ym]=k.split('|');await saveCells(ag,ym,p)}}
const cellOf=(ag,s,dj)=>JSON.parse(JSON.stringify(getCell(ag,s,dj)||{l:'',a:[]}));
async function demAccept(r,o){const T=DT[r.type],W=[],todo=[];if(T.k==='ech'){await echApply(r);await demUpd(r,{statut:'acceptee',decision:{...(r.decision||{}),par:me.email,at:new Date().toISOString(),mode:'echange-coll',todo:[]}});return []}
  for(const [s,dj] of demHalf(r)){const c=cellOf(r.agent,s,dj);c.a=c.a||[];
    if(T.k==='a'||T.k==='inact'){for(const x of c.a)if(x[0]&&!info(x[0])?.abs)todo.push({ag:r.agent,s,dj,code:x[0],info:x[1]||''});W.push({ag:r.agent,s,dj,cell:{l:'',a:[[T.k==='a'?T.v():INACT(),r.note||'']]}})}
    else if(T.k==='c'){if(o.keep){if(!c.a.some(x=>x[0]===T.v()))c.a=[...c.a.filter(x=>!info(x[0])?.abs),[T.v(),r.note||'']].slice(-4);W.push({ag:r.agent,s,dj,cell:c})}
      else{for(const x of c.a)if(x[0]&&!info(x[0])?.abs&&x[0]!==T.v())todo.push({ag:r.agent,s,dj,code:x[0],info:x[1]||''});W.push({ag:r.agent,s,dj,cell:{l:c.l||'',a:[[T.v(),r.note||'']]}})}}
    else{c.a=c.a.filter(x=>!info(x[0])?.abs);W.push({ag:r.agent,s,dj,cell:{...c,l:'TAD'}})}}
  if(o.swap&&(T.k==='tad'||T.k==='inact'))for(const [s,dj] of o.swap){const c=cellOf(r.agent,s,dj);
    if(T.k==='tad')W.push({ag:r.agent,s,dj,cell:{...c,l:AG[r.agent]?.lieu&&AG[r.agent].lieu!=='TAD'?AG[r.agent].lieu:'CDM'}});else W.push({ag:r.agent,s,dj,cell:{...c,x:true}})}
  await demWrite(W);
  const dec={par:me.email,at:new Date().toISOString(),mode:o.swap?'echange':o.keep?'garder':'remplacer',swap:o.swap||null,todo};
  await demUpd(r,{statut:'acceptee',decision:dec});return todo}
const demRuns=D=>{const L=[];for(const s of D.slice().sort()){const l=L[L.length-1];if(l){let g=addD(l[1],1);while(g<s&&!isWork(g))g=addD(g,1);if(g===s){l[1]=s;continue}}L.push([s,s])}return L};
const newId=()=>crypto.randomUUID?crypto.randomUUID():'d'+Date.now()+Math.random().toString(36).slice(2);
async function demSplit(r,S){const D=[...new Set(demHalf(r).map(x=>x[0]))],U=D.filter(s=>!S.includes(s)),RU=demRuns(U),RS=demRuns(S);
  const base={agent:r.agent,email:r.email,type:r.type,dj:r.dj,note:r.note||'',source:r.source||'app',cree:r.cree};
  const ins=[...RU.slice(1).map(([a,b])=>({...base,id:newId(),d1:a,d2:b,statut:'attente'})),...RS.map(([a,b])=>({...base,id:newId(),d1:a,d2:b,statut:'attente'}))];
  if(ins.length){const x=await sb.from('demandes').insert(ins);if(x.error)throw x.error;DEM.push(...ins)}
  await demUpd(r,{d1:RU[0][0],d2:RU[0][1]});return ins.slice(RU.length-1)}
async function demUpd(r,p){p.maj=new Date().toISOString();p.par=me.email;const x=await sb.from('demandes').update(p).eq('id',r.id);if(x.error)throw x.error;Object.assign(r,p);demBadge()}
/* ---------- écran agent ---------- */
V.demandes=()=>{const a=myAgent();if(!a)return '<div class="empty">Ton compte n\'est relié à aucun agent : demande à un administrateur de mettre ton e-mail sur ta fiche agent.</div>';
  if(!DEMok){demLoad().then(()=>render(true));return '<div class="empty">Chargement…</div>'}
  if(DEMerr==='nosql')return '<div class="note">Les demandes ne sont pas encore activées : un administrateur doit d\'abord installer la table « demandes » dans Supabase.</div>';
  const M=DEM.filter(r=>r.agent===a.id).sort((x,y)=>x.d1<y.d1?1:-1),c=congOf(a.id),q=quotaOf(a),pend=M.filter(r=>r.statut==='attente'&&r.type==='conge').reduce((s,r)=>s+demHalf(r).length*.5,0);
  const y=cfg.annee,mn=TODAY>y+'-01-01'&&TODAY.startsWith(String(y))?TODAY:y+'-01-01';
  const acc=(k,ti,sum,body,def)=>`<details class="atfull" data-atk="${k}" ${ATO.has(k)||def&&!ATC.has(k)?'open':''}><summary><h3>${ti}</h3><span class="muted atsum">${sum}</span></summary>${body}</details>`;
  const nP=M.filter(r=>r.statut==='attente').length;
  return `<div class="atw dvw"><div class="atmain"><div class="sec"><h3>${svg(ICO.demandes,20)} Nouvelle demande</h3></div>
  <p class="dnote"><b>Ton TAD et ton temps partiel habituels sont déjà prévus</b> par ton horaire type : ne demande que les <b>changements</b> ou les <b>jours en plus</b>. Ta demande entre dans le planning quand elle est acceptée.</p>
  <div class="dform"><label>Je demande<select id="dqT">${Object.entries(DT).map(([k,t])=>`<option value="${k}">${esc(t.t)}</option>`).join('')}</select></label>
   <label>Du<input type="date" id="dqD1" value="${mn}" min="${y}-01-01" max="${+y+1}-12-31"></label><label>Au<input type="date" id="dqD2" value="${mn}" min="${y}-01-01" max="${+y+1}-12-31"></label>
   <label>Moment<select id="dqJ"><option value="J">Journée entière</option><option value="M">Matin</option><option value="A">Après-midi</option></select></label>
   <div id="dqEch" class="dfull dech2" hidden></div>
   <label class="dfull">Commentaire (facultatif)<input id="dqN" maxlength="160" placeholder="ex. à la place de mercredi, formation X, …"></label>
   <button class="btn pri" id="dqGo">Envoyer la demande</button></div><div id="dqRes" aria-live="polite"></div></div>
  <aside class="atside"><h3 class="atsec">Mon suivi</h3>
  ${q?acc('msold','🏖️ Mes congés '+y,nf(q-c.cp-c.cf-pend)+' j restant(s)',`<ul class="msl"><li>Quota <b>${nf(q)}</b></li><li>Pris <b>${nf(c.cp)}</b></li><li>Planifiés <b>${nf(c.cf)}</b></li>${pend?`<li>Demandés (en attente) <b>${nf(pend)}</b></li>`:''}<li class="mslr">Restant <b class="${q-c.cp-c.cf-pend<0?'neg':''}">${nf(q-c.cp-c.cf-pend)}</b></li></ul>`,true):''}
  ${acc('mlist','📋 Mes demandes',M.length?`${M.length} · ${nP} en attente`:'aucune',M.length?`<ul class="mdl">${M.map(r=>`<li class="dk-${esc(r.type)}"><div><b>${esc((DT[r.type]?.t||r.type).replace(/ \(.*$/,'').replace(/ en plus ou changée?$/,''))}</b> <span class="dst ds-${r.statut}">${DST[r.statut]||r.statut}</span></div><div class="muted">${esc(dPer(r))}</div>${r.note?`<div class="muted"><i>${esc(r.note)}</i></div>`:''}${r.statut==='refusee'&&r.motif?`<div>Motif : ${esc(r.motif)}</div>`:''}${r.statut==='attente'?`<button class="btn sm" data-dqdel="${esc(r.id)}">Annuler</button>`:''}</li>`).join('')}</ul>`:'<p class="muted">Aucune demande pour l\'instant.</p>',true)}
  </aside></div>`};
document.addEventListener('click',async e=>{const b=e.target.closest('#dqGo,[data-dqdel]');if(!b)return;const a=myAgent();if(!a)return;
  if(b.dataset.dqdel){if(!await askOk('Annuler la demande ?','La demande sera retirée.','Annuler la demande',true))return;const x=await sb.from('demandes').delete().eq('id',b.dataset.dqdel);if(x.error){flash('Annulation refusée : '+x.error.message,true);return}DEM=DEM.filter(r=>r.id!==b.dataset.dqdel);render(true);return}
  const r={id:(crypto.randomUUID?crypto.randomUUID():'d'+Date.now()+Math.random().toString(36).slice(2)),agent:a.id,email:String(me.email||'').toLowerCase(),type:$('#dqT').value,d1:$('#dqD1').value,d2:$('#dqD2').value||$('#dqD1').value,dj:$('#dqJ').value,note:$('#dqN').value.trim(),statut:'attente',source:'app',cree:new Date().toISOString()};
  if(r.type==='echange'){r.d2=r.d1;if(r.dj==='J')r.dj='M';const c1=$('#eqC1')?.value,ag2=$('#eqAg')?.value;if(!c1||!ag2){$('#dqRes').textContent='Choisis l\'activité que tu donnes et le collègue.';return}
    r.decision={ech:{ag2,c1,c2:$('#eqC2')?.value||'',s2:$('#eqD2')?.value||r.d1,dj2:$('#eqJ2')?.value||'M',ok:!!$('#eqOk')?.checked}};if(!r.decision.ech.ok&&!await askOk('Accord du collègue','Tu n\'as pas coché « J\'ai l\'accord de ce collègue ». Parle-lui-en d\'abord : c\'est plus simple pour tout le monde.','Envoyer quand même'))return}
  const res=$('#dqRes');if(!r.d1||r.d2<r.d1){res.textContent='Choisis des dates valides (du … au …).';return}if(!demHalf(r).length){res.textContent='Aucun jour ouvré dans cette période (week-end ou jour férié).';return}
  if(DEM.some(x=>x.agent===r.agent&&x.statut!=='refusee'&&x.type===r.type&&x.d1===r.d1&&x.d2===r.d2&&x.dj===r.dj)){res.textContent='Tu as déjà fait cette demande.';return}
  const RW=regWarn(r,true);if(RW.length&&!await askOk('Ta demande ne respecte pas une règle de l\'équipe',RW.map(w=>'• '+esc(w.charAt(0).toUpperCase()+w.slice(1))).join('<br>')+'<br><br>Tu peux l\'envoyer quand même : le valideur décidera.','Envoyer quand même'))return;
  b.disabled=true;const x=await sb.from('demandes').insert(r);b.disabled=false;if(x.error){res.textContent='Envoi refusé : '+x.error.message;return}DEM.push(r);flash('Demande envoyée.');render(true)});

/* ---------- échange d'activité entre collègues ---------- */
const echOf=r=>r.decision?.ech||{};
function echTxt(r){const e=echOf(r),A=AG[r.agent]?.nom||'?',B=AG[e.ag2]?.nom||'?',d=(s,dj)=>`${esc(fmt(s,{weekday:'short',day:'numeric',month:'short'}))} ${djT(dj)}`;
  return `🔄 <b>${esc(A)}</b> donne <b>${esc(e.c1||'?')}</b> (${d(r.d1,r.dj)}) à <b>${esc(B)}</b>${e.c2?` ⇄ et reprend <b>${esc(e.c2)}</b> (${d(e.s2,e.dj2)}) de ${esc(B)}`:' (sans contrepartie)'}${e.ok?' · <span class="muted">accord du collègue indiqué</span>':''}`}
function echWarn(r){const e=echOf(r),W=[];const va=eff(r.agent,r.d1,r.dj),vb=eff(e.ag2,r.d1,r.dj);
  if(!va.x.some(x=>x.code===e.c1))W.push(`${e.c1} n'est plus au planning de ${AG[r.agent]?.nom} ce jour-là`);
  if(vb.ab||vb.pI)W.push(`${AG[e.ag2]?.nom} est absent(e) ou en inactivité le ${fmt(r.d1,{day:'numeric',month:'short'})} ${djT(r.dj)}`);else if(vb.x.length)W.push(`${AG[e.ag2]?.nom} a déjà ${vb.x.map(x=>x.code).join(' + ')} ce ${djT(r.dj)}-là (l'activité s'y ajoutera)`);
  if(e.c2){const vb2=eff(e.ag2,e.s2,e.dj2),va2=eff(r.agent,e.s2,e.dj2);if(!vb2.x.some(x=>x.code===e.c2))W.push(`${e.c2} n'est plus au planning de ${AG[e.ag2]?.nom} le ${fmt(e.s2,{day:'numeric',month:'short'})}`);
    if(va2.ab||va2.pI)W.push(`${AG[r.agent]?.nom} est absent(e) ou en inactivité le ${fmt(e.s2,{day:'numeric',month:'short'})} ${djT(e.dj2)}`);else if(va2.x.length)W.push(`${AG[r.agent]?.nom} a déjà ${va2.x.map(x=>x.code).join(' + ')} le ${fmt(e.s2,{day:'numeric',month:'short'})} ${djT(e.dj2)}`)}
  if(!e.ok)W.push('l\'accord du collègue n\'a pas été indiqué');return W}
async function echApply(r){const e=echOf(r),W=[];const mv=(from,to,s,dj,code)=>{const cf=cellOf(from,s,dj),ct=cellOf(to,s,dj);const i=(cf.a||[]).findIndex(x=>x[0]===code);if(i<0)throw new Error(code+' introuvable au planning');const it=cf.a.splice(i,1)[0];ct.a=(ct.a||[]).filter(x=>!info(x[0])?.abs);if(ct.a.length>=4)throw new Error('trop d\'activités sur cette demi-journée');ct.a.push(it);W.push({ag:from,s,dj,cell:cf},{ag:to,s,dj,cell:ct})};
  mv(r.agent,e.ag2,r.d1,r.dj,e.c1);if(e.c2)mv(e.ag2,r.agent,e.s2,e.dj2,e.c2);await demWrite(W)}
function echForm(){const a=myAgent();if(!a)return '';const s=$('#dqD1')?.value||TODAY,dj=$('#dqJ')?.value==='A'?'A':'M',mine=eff(a.id,s,dj).x.filter(x=>!info(x.code)?.abs);
  const ag2=$('#eqAg')?.value||'',s2=$('#eqD2')?.value||s,dj2=$('#eqJ2')?.value||'M',theirs=ag2?eff(ag2,s2,dj2).x.filter(x=>!info(x.code)?.abs):[];
  return `<label>Ce que je donne <select id="eqC1">${mine.length?mine.map(x=>`<option>${esc(x.code)}</option>`).join(''):'<option value="">(rien au planning ce jour-là)</option>'}</select></label>
   <label>À qui <select id="eqAg"><option value="">Choisir…</option>${agents(false).filter(x=>x.id!==a.id).map(x=>`<option value="${esc(x.id)}" ${x.id===ag2?'selected':''}>${esc(x.nom)}</option>`).join('')}</select></label>
   <label>En échange, je reprends son… <span class="eqrow"><input type="date" id="eqD2" value="${s2}"><select id="eqJ2"><option value="M" ${dj2==='M'?'selected':''}>matin</option><option value="A" ${dj2==='A'?'selected':''}>après-midi</option></select></span></label>
   <label>Activité reprise <select id="eqC2"><option value="">rien (je donne seulement)</option>${theirs.map(x=>`<option>${esc(x.code)}</option>`).join('')}</select></label>
   <label class="eqok"><input type="checkbox" id="eqOk"> J'ai l'accord de ce collègue</label>`}
function echRefresh(){const b=$('#dqEch');if(!b)return;const on=$('#dqT')?.value==='echange';b.hidden=!on;const d2=$('#dqD2')?.closest('label'),jJ=$('#dqJ option[value="J"]');if(d2)d2.hidden=on;if(jJ){jJ.hidden=on;if(on&&$('#dqJ').value==='J')$('#dqJ').value='M'}if(on){const keep={c1:$('#eqC1')?.value,c2:$('#eqC2')?.value,ok:$('#eqOk')?.checked};b.innerHTML=echForm();if(keep.c1&&[...$('#eqC1').options].some(o=>o.value===keep.c1))$('#eqC1').value=keep.c1;if(keep.c2&&[...$('#eqC2').options].some(o=>o.value===keep.c2))$('#eqC2').value=keep.c2;if(keep.ok)$('#eqOk').checked=true}}
document.addEventListener('change',e=>{if(['dqT','dqD1','dqJ','eqAg','eqD2','eqJ2'].includes(e.target.id))echRefresh()});
/* ---------- écran du valideur ---------- */
function demTodoHtml(r,i,t){const ag=AG[t.ag]?.nom||'';const L=[];
  for(const a of agents())if(a.id!==t.ag){const v=eff(a.id,t.s,t.dj);if(v.ab||v.pI||v.x.some(x=>x.code===t.code))continue;L.push([a,v.x.length])}L.sort((x,y)=>x[1]-y[1]||x[0].nom.localeCompare(y[0].nom,'fr'));
  const S=[];for(let s=addD(t.s,1),g=0;s<=cfg.annee+'-12-31'&&S.length<3&&g<40;s=addD(s,1),g++){if(!isWork(s))continue;for(const dj of ['M','A']){const v=eff(t.ag,s,dj);if(!v.ab&&!v.pI&&!v.x.length&&S.length<3)S.push([s,dj])}}
  const k=`${r.id}|${i}`,op=DQ.todoOpen===k;
  return `<li class="dtodo"><div><b>${esc(t.code)}</b> <span class="muted">${esc(info(t.code)?.lib||'')}</span> · ${esc(ag)} · ${esc(fmt(t.s,{weekday:'short',day:'numeric',month:'short'}))} ${djT(t.dj)}</div>
  <div class="dta"><select data-tdrep="${esc(k)}" aria-label="Remplaçant"><option value="">Remplaçant…</option>${L.slice(0,25).map(([a,n])=>`<option value="${esc(a.id)}">${esc(a.nom)}${n?` (${n} act.)`:' (libre)'}</option>`).join('')}</select>
   <button class="btn sm" data-tdmv="${esc(k)}" aria-expanded="${op}">Déplacer</button><button class="btn sm danger" data-tddel="${esc(k)}">Supprimer</button></div>
  ${op?`<div class="dmv">${S.length?'Prochaines demi-journées libres de '+esc(ag)+' : '+S.map(([s,dj])=>`<button class="btn sm" data-tdgo="${esc(k)}|${s}|${dj}">${esc(fmt(s,{weekday:'short',day:'numeric',month:'short'}))} ${djT(dj)}</button>`).join(' '):'<span class="muted">Pas de demi-journée libre dans les 40 prochains jours.</span>'}
   <span class="dmvc">ou <input type="date" data-tdd="${esc(k)}" min="${cfg.annee}-01-01" max="${cfg.annee}-12-31"><select data-tdj="${esc(k)}"><option value="M">matin</option><option value="A">après-midi</option></select><button class="btn sm" data-tdgo2="${esc(k)}">Déplacer ici</button></span></div>`:''}</li>`}
function demTodos(only){const L=[];for(const r of DEM)(r.decision?.todo||[]).forEach((t,i)=>{if(!only||only===r.id)L.push(demTodoHtml(r,i,t))});return L}
async function demTodoDone(k,f){const [id,i]=k.split('|');const r=DEM.find(x=>x.id===id);if(!r)return;const t=r.decision.todo[+i];try{await f(t);const dec={...r.decision,todo:r.decision.todo.filter((_,j)=>j!==+i)};await demUpd(r,{decision:dec});DQ.todoOpen=null;render(true)}catch(e){flash('Action impossible : '+(e?.message||e),true)}}
async function demAddAct(ag,s,dj,code,inf){const c=cellOf(ag,s,dj);c.a=(c.a||[]).filter(x=>!info(x[0])?.abs);if(c.a.length>=4)throw new Error('cette demi-journée a déjà 4 activités');c.a.push([code,inf||'']);await demWrite([{ag,s,dj,cell:c}])}
document.addEventListener('change',e=>{const s=e.target;if(s.dataset?.tdrep&&s.value){const ag=s.value;demTodoDone(s.dataset.tdrep,t=>demAddAct(ag,t.s,t.dj,t.code,t.info).then(()=>flash(`${t.code} confié à ${AG[ag]?.nom}.`)))}});
document.addEventListener('click',async e=>{const b=e.target.closest('[data-tdmv],[data-tddel],[data-tdgo],[data-tdgo2],[data-dqok],[data-dqno],[data-dqfold],[data-dqm]');if(!b)return;
  if(b.dataset.tdmv){DQ.todoOpen=DQ.todoOpen===b.dataset.tdmv?null:b.dataset.tdmv;render(true);return}
  if(b.dataset.tddel){if(!await askOk('Supprimer cette activité ?','Elle n\'aura pas lieu. Tu peux la rétablir depuis l\'Historique.','Supprimer',true))return;demTodoDone(b.dataset.tddel,async()=>{});return}
  if(b.dataset.tdgo){const p=b.dataset.tdgo.split('|');demTodoDone(p[0]+'|'+p[1],t=>demAddAct(t.ag,p[2],p[3],t.code,t.info).then(()=>flash(`${t.code} déplacé au ${fmt(p[2],{day:'numeric',month:'short'})}.`)));return}
  if(b.dataset.tdgo2){const k=b.dataset.tdgo2,d=document.querySelector(`[data-tdd="${CSS.escape(k)}"]`)?.value,j=document.querySelector(`[data-tdj="${CSS.escape(k)}"]`)?.value;if(!d||!isWork(d)){flash('Choisis un jour ouvré.',true);return}demTodoDone(k,t=>demAddAct(t.ag,d,j,t.code,t.info));return}
  if(b.dataset.dqm){DQ.mois=b.dataset.dqm;render(true);return}
  const r=DEM.find(x=>x.id===(b.dataset.dqok||b.dataset.dqno));if(!r)return;const card=b.closest('.dcard');
  if(b.dataset.dqno){const rf=card.querySelector('.dref');if(rf.hidden){rf.hidden=false;rf.querySelector('input').focus();return}const m=rf.querySelector('[data-dqmot]').value.trim();if(!m){rf.querySelector('input').focus();flash('Indique le motif du refus.',true);return}b.disabled=true;try{await demUpd(r,{statut:'refusee',motif:m,decision:{par:me.email,at:new Date().toISOString()}});flash('Demande refusée.');render(true)}catch(x){flash('Refus impossible : '+(x?.message||x),true);b.disabled=false}return}
  const T=DT[r.type],o={};if(T.k==='tad'||T.k==='inact'){const v=card.querySelector('[data-dqx]')?.value;if(v&&v!=='add')o.swap=JSON.parse(v)}
  else if(T.k==='c'&&card.querySelector('[data-dqk]')?.value==='keep')o.keep=true;
  const J=[...card.querySelectorAll('[data-dqj]')];if(J.length&&J.some(x=>!x.checked)){const S=J.filter(x=>x.checked).map(x=>x.dataset.dqj);if(!S.length){flash('Coche au moins un jour à accepter.',true);return}
    b.disabled=true;try{const parts=await demSplit(r,S);let todo=[];for(const q of parts)todo=todo.concat(await demAccept(q,o));flash(`${S.length} jour(s) accepté(s) ; le reste est toujours en attente.${todo.length?' Activités à replacer ci-dessous.':''}`);render(true)}catch(x){flash('Acceptation impossible : '+(x?.message||x),true);b.disabled=false}return}
  b.disabled=true;try{const todo=await demAccept(r,o);flash(todo.length?`Demande acceptée · ${todo.length} activité(s) à replacer ci-dessous.`:'Demande acceptée et inscrite dans le planning.');DQ.open=todo.length?r.id:null;render(true)}catch(x){flash('Acceptation impossible : '+(x?.message||x),true);b.disabled=false}});
function demCard(r){const a=AG[r.agent],T=DT[r.type]||{t:r.type,k:''},C=demConf(r),W=demWarn(r),H=T.k==='tad'||T.k==='inact'?demHab(r):[];
  const habG=[];if(H.length){const by=new Map();H.forEach(([s,dj])=>{if(!by.has(s))by.set(s,[]);by.get(s).push([s,dj])});for(const [s,l] of by)habG.push([s,l])}
  const per=r.d1===r.d2?fmt(r.d1,{weekday:'short',day:'numeric',month:'short'}):`${fmt(r.d1,{day:'numeric',month:'short'})} → ${fmt(r.d2,{day:'numeric',month:'short'})}`;
  const opt=T.k==='tad'||T.k==='inact'?`<label class="dsel">Inscrire comme <select data-dqx><option value="add">ajout (en plus du jour habituel)</option>${habG.map(([s,l])=>`<option value='${esc(JSON.stringify(l))}'>échange avec ${esc(fmt(s,{weekday:'long',day:'numeric'}))}</option>`).join('')}</select></label>`
    :T.k==='c'&&C.length?`<label class="dsel">Activités prévues <select data-dqk><option value="rep">les remplacer</option><option value="keep">garder les deux</option></select></label>`:'';
  return `<article class="dcard dk-${esc(r.type)}"><div class="dmain">
   <div class="dhd"><span class="dwho">${esc(a?.nom||'?')}</span><span class="dty">${esc(T.k==='ech'?'Échange':T.t.replace(/ \(.*$/,'').replace(' en plus ou changée','').replace(' en plus ou changé',''))}</span><b class="ddt">${esc(per)}</b><span class="dmo">${r.dj==='J'?(r.d1===r.d2?'journée entière':'journées entières'):r.dj==='M'?'matin seulement':'après-midi seulement'}</span>${r.source==='import'?'<span class="dsrc">Excel</span>':''}<span class="dwhen">demandé le ${esc(r.cree?new Date(r.cree).toLocaleDateString('fr-BE',{day:'numeric',month:'short',year:'numeric'}):'?')}${r.source==='import'?' (import)':''}</span></div>
   ${T.k==='ech'?`<div class="dech">${echTxt(r)}</div>`:''}${r.note?`<div class="dnt">« ${esc(r.note)} »</div>`:''}
   ${C.length?(()=>{const G=new Map();for(const c of C){const k=c.s+c.dj;if(!G.has(k))G.set(k,{s:c.s,dj:c.dj,L:[]});G.get(k).L.push(c.code)}return `<div class="dwarn">📋 <b>Au planning ce jour-là :</b> ${[...G.values()].slice(0,6).map(g=>`${r.d1!==r.d2?esc(fmt(g.s,{weekday:'short',day:'numeric'}))+' ':''}${djT(g.dj)} → <b>${g.L.map(esc).join(' + ')}</b>`).join(' · ')}${G.size>6?'…':''}${T.k!=='c'?'<br><span class="muted">Si tu acceptes, ces activités sont retirées et tu choisis ensuite pour chacune : remplaçant, autre jour ou suppression.</span>':''}</div>`})():''}
   ${W.map(w=>`<div class="dwarn">⚠️ ${esc(w)}</div>`).join('')}${opt}
   ${(()=>{const D=[...new Set(demHalf(r).map(x=>x[0]))];return D.length>1?`<details class="djours"><summary>Accepter seulement certains jours…</summary><div>${D.map(s=>`<label><input type="checkbox" data-dqj="${s}" checked> ${esc(fmt(s,{weekday:'short',day:'numeric',month:'short'}))}</label>`).join('')}</div><small class="muted">Décoche les jours à ne pas accepter maintenant : ils restent en attente comme une demande à part, que tu pourras refuser ensuite.</small></details>`:''})()}</div>
   <div class="dbtn"><button class="btn dok" data-dqok="${esc(r.id)}">✓ Accepter</button><button class="btn dno" data-dqno="${esc(r.id)}">✕ Refuser</button></div>
   <div class="dref" hidden><input data-dqmot placeholder="Motif du refus (obligatoire)" maxlength="160"><button class="btn danger" data-dqno="${esc(r.id)}">Confirmer le refus</button></div></article>`}
function demCal(){const y=cfg.annee,m=DQ.mois||(TODAY.startsWith(String(y))?TODAY.slice(0,7):y+'-01');const N=new Date(+m.slice(0,4),+m.slice(5),0).getDate(),D=[];for(let i=1;i<=N;i++){const s=m+'-'+String(i).padStart(2,'0');if(pd(s).getDay()%6)D.push(s)}
  const P=DEM.filter(r=>r.statut==='attente');const pv=(ag,s,dj)=>P.find(r=>r.agent===ag&&r.d1<=s&&r.d2>=s&&(r.dj==='J'||r.dj===dj));
  const lt=(a,s,dj)=>{if(!isWork(s))return['fer',''];const p=pv(a.id,s,dj);if(p)return['pen',DT[p.type]?.l||'?'];const v=eff(a.id,s,dj);if(v.pI||isInact(v.x[0]?.code))return['in','I'];if(v.ab){const n=norm(v.x[0]?.code||'');return['ab',n.startsWith('conge')?'C':n.startsWith('recup')?'R':n.startsWith('dispense')?'D':n.startsWith('maladie')?'M':(v.x[0]?.code||'?')[0]]}
    if(v.x.some(x=>x.code==='FORM'))return['fo','F'];if(v.x.some(x=>x.code==='RDV MED'))return['fo','M'];if(v.lieu==='TAD')return['td','T'];return['','']};
  const prv=addD(m+'-01',-1).slice(0,7),nxt=addD(m+'-28',7).slice(0,7);
  return `<div class="sec"><h3>Calendrier des absences · ${esc(fmt(m+'-01',{month:'long',year:'numeric'}))}</h3><span><button class="btn sm" data-dqm="${prv}" aria-label="Mois précédent">‹</button> <button class="btn sm" data-dqm="${nxt}" aria-label="Mois suivant">›</button></span></div>
  <p class="muted dleg"><span class="qc qc-ab">C</span> congé · <span class="qc qc-ab">R</span> récup · <span class="qc qc-ab">D</span> dispense · <span class="qc qc-ab">M</span> maladie / médical · <span class="qc qc-fo">F</span> formation · <span class="qc qc-td">T</span> télétravail · <span class="qc qc-in">I</span> inactivité · <span class="qc qc-pen">C</span> demande en attente · ligne du haut = matin, du bas = après-midi</p>
  <div class="wrap dcalw"><table class="dcal"><thead><tr><th class="ag">Agent</th>${D.map(s=>`<th class="${isWork(s)?'':'fer'}">${esc(fmt(s,{weekday:'narrow'}))}<br>${+s.slice(8)}</th>`).join('')}</tr></thead><tbody>${agents().map(a=>`<tr><th class="ag">${esc(a.nom)}</th>${D.map(s=>{const [c1,l1]=lt(a,s,'M'),[c2,l2]=lt(a,s,'A');return `<td><span class="qc qc-${c1||'no'}">${l1}</span><span class="qc qc-${c2||'no'}">${l2}</span></td>`}).join('')}</tr>`).join('')}</tbody></table></div>`}
function demMonth(P){const y=cfg.annee;let m=DQ.mois;if(!m){const f=P.map(r=>r.d1).sort()[0];m=(TODAY.startsWith(String(y))?TODAY:f&&f.startsWith(String(y))?f:y+'-01-01').slice(0,7);DQ.mois=m}
  const first=m+'-01',N=new Date(+m.slice(0,4),+m.slice(5),0).getDate(),last=m+'-'+String(N).padStart(2,'0');const cov=s=>P.filter(r=>r.d1<=s&&r.d2>=s&&isWork(s));
  const cells=[];let s=monday(first);while(s<=last){for(let i=0;i<5;i++){const d=addD(s,i);cells.push(d)}s=addD(s,7)}
  const prv=addD(first,-1).slice(0,7),nxt=addD(last,1).slice(0,7),mc=x=>P.filter(r=>r.d1<=x+'-31'&&r.d2>=x+'-01').length;
  return `<div class="qmh"><button class="btn sm" data-dqm="${prv}" aria-label="Mois précédent">‹ ${esc(fmt(prv+'-01',{month:'short'}))}${mc(prv)?` ⏳${mc(prv)}`:''}</button><h4>${esc(fmt(first,{month:'long',year:'numeric'}))}</h4><button class="btn sm" data-dqm="${nxt}" aria-label="Mois suivant">${esc(fmt(nxt+'-01',{month:'short'}))}${mc(nxt)?` ⏳${mc(nxt)}`:''} ›</button></div>
  <div class="qmg">${['Lun','Mar','Mer','Jeu','Ven'].map(x=>`<div class="qmw">${x}</div>`).join('')}${cells.map(d=>{const L=cov(d),out=!d.startsWith(m),fer=!isWork(d);const nm=[...new Set(L.map(r=>AG[r.agent]?.nom).filter(Boolean))];
    return `<button type="button" class="qmd${out?' out':''}${fer?' fer':''}${L.length?' has':''}${DQ.day===d?' on':''}" data-dqday="${d}" ${fer||!L.length?'disabled':''} aria-label="${esc(fmt(d,{weekday:'long',day:'numeric',month:'long'}))}${L.length?' : '+L.length+' demande(s) en attente':''}"><span class="qmn">${+d.slice(8)}</span>${L.length?`<span class="qmb">⏳ ${L.length}</span><span class="qmp">${esc(nm.slice(0,3).join(', '))}${nm.length>3?'…':''}</span>`:''}</button>`}).join('')}</div>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-dqday],[data-dqv]');if(!b)return;if(b.dataset.dqv){DQ.view=b.dataset.dqv;render(true);return}DQ.day=DQ.day===b.dataset.dqday?null:b.dataset.dqday;DQ.view='cal';render(true);setTimeout(()=>document.getElementById('qmSel')?.scrollIntoView({behavior:'smooth',block:'start'}),60)});
V.validation=()=>{if(!isVal())return '<div class="empty">Cet écran est réservé au valideur des demandes.</div>';
  if(!DEMok){demLoad().then(()=>render(true));return '<div class="empty">Chargement…</div>'}
  if(DEMerr==='nosql')return '<div class="note">La table « demandes » n\'existe pas encore dans Supabase : exécute le script SQL fourni (Supabase → SQL Editor), puis recharge la page.</div>';
  const PA=DEM.filter(r=>r.statut==='attente').sort((x,y)=>x.d1<y.d1?-1:1),done0=PA.filter(demDone),P=DQ.ag?PA.filter(r=>r.agent===DQ.ag):PA,easy=P.filter(r=>{const k=DT[r.type]?.k;return (k==='a'||k==='c')&&!demConf(r).length&&!demWarn(r).length}),done=DEM.filter(r=>r.statut!=='attente').sort((x,y)=>(y.maj||'')<(x.maj||'')?-1:1).slice(0,60),T=demTodos();
  const acc=(k,ti,sum,body,def)=>`<details class="atfull" data-atk="${k}" ${ATO.has(k)||def&&!ATC.has(k)?'open':''}><summary><h3>${ti}</h3><span class="muted atsum">${sum}</span></summary>${body}</details>`;
  const agSel=`<select id="dqAg" aria-label="Filtrer par agent"><option value="">Tous les agents</option>${[...new Set(PA.map(r=>r.agent))].map(id=>AG[id]).filter(Boolean).sort((x,y)=>x.nom.localeCompare(y.nom,'fr')).map(a=>`<option value="${esc(a.id)}" ${DQ.ag===a.id?'selected':''}>${esc(a.nom)} (${PA.filter(r=>r.agent===a.id).length})</option>`).join('')}</select>`;
  const dayL=DQ.day?P.filter(r=>r.d1<=DQ.day&&r.d2>=DQ.day):[];
  return `<div class="atw dvw"><div class="atmain">${!valList(cfg).length?'<p class="note">Aucun valideur désigné : tous les administrateurs voient cet écran. Désigne-le dans Paramètres → Accès à l\'application.</p>':''}
  <div class="sec"><h3>${svg(ICO.validation,20)} Demandes en attente <span class="dcount">${PA.length}</span></h3><div class="qvt" role="group" aria-label="Affichage"><button class="btn sm ${DQ.view==='cal'?'pri':''}" data-dqv="cal" aria-pressed="${DQ.view==='cal'}">📅 Par jour</button><button class="btn sm ${DQ.view==='list'?'pri':''}" data-dqv="list" aria-pressed="${DQ.view==='list'}">☰ Toutes</button></div></div>
  ${done0.length?`<p class="note">${done0.length} demande(s) en attente sont <b>déjà dans le planning</b> (par exemple après l'import du planning de Gaëtan) :</p><ul class="ddl">${done0.slice(0,30).map(r=>`<li><b>${esc(AG[r.agent]?.nom||'?')}</b> · <span class="dtyl dk-${esc(r.type)}">${esc((DT[r.type]?.t||r.type).replace(/ \(.*$/,'').replace(/ en plus ou changée?$/,''))}</span> · ${esc(dPer(r))}</li>`).join('')}${done0.length>30?`<li>… et ${done0.length-30} autre(s)</li>`:''}</ul><p class="ddlb"><button class="btn sm pri" id="dqDone">Les marquer acceptées</button> <span class="muted">Rien ne change dans le planning : elles y sont déjà.</span></p>`:''}
  ${DQ.view==='cal'?(DQ.day?`<div id="qmSel"><h4 class="pssub">⏳ ${esc(fmt(DQ.day,{weekday:'long',day:'numeric',month:'long'}))} · ${dayL.length} demande(s)</h4>${dayL.map(demCard).join('')||'<p class="muted">Plus rien en attente ce jour-là.</p>'}</div>`:`<p class="dhint">👉 Touche un jour marqué ⏳ dans le <b>calendrier à droite</b> pour voir qui a demandé quoi, puis accepter ou refuser.${P.length?'':' <br>Aucune demande en attente. 🎉'}</p>`)
  :P.length?P.slice(0,40).map(demCard).join('')+(P.length>40?`<p class="muted">… et ${P.length-40} autre(s) : traite celles-ci d'abord, ou filtre par agent.</p>`:''):'<p class="muted">Aucune demande en attente. 🎉</p>'}
  ${T.length?`<div class="sec"><h3>Activités à replacer <span class="dcount">${T.length}</span></h3></div><p class="muted dsm">Pour chaque activité libérée : choisis un <b>remplaçant</b> (même jour), <b>déplace</b>-la à un autre jour pour le même agent, ou <b>supprime</b>-la. Tu peux aussi le faire plus tard depuis l'écran Remplacements.</p><ul class="dtodos">${T.join('')}</ul>`:''}
  ${acc('vabs','🗓️ Calendrier des absences','qui est absent, mois par mois',demCal(),false)}
  ${acc('vdone','✅ Demandes traitées',done.length+' dernière(s)',`<div class="wrap"><table class="t dlist"><thead><tr><th>Agent</th><th>Demande</th><th>Quand</th><th>Décision</th></tr></thead><tbody>${done.map(r=>`<tr><td>${esc(AG[r.agent]?.nom||'?')}</td><td>${esc(DT[r.type]?.t||r.type)}</td><td>${esc(dPer(r))}</td><td><span class="dst ds-${r.statut}">${DST[r.statut]}</span>${r.decision?.mode==='echange'?' (échange)':''}${r.motif?` · ${esc(r.motif)}`:''}</td></tr>`).join('')}</tbody></table></div>`,false)}
  </div><aside class="atside"><h3 class="atsec">Outils <small class="muted">(touche un titre pour l'ouvrir)</small></h3>
  ${acc('vcal','📅 Calendrier ⏳',P.length+' en attente',demMonth(P),true)}
  ${acc('vflt','🔎 Filtrer et accélérer',DQ.ag?esc(AG[DQ.ag]?.nom||''):'tous les agents',`<div class="atrow"><label>Agent ${agSel}</label>${easy.length?`<button class="btn" id="dqAll" title="Congés, récups, dispenses, formations et RDV sans conflit ni alerte">✓ Accepter les ${easy.length} demandes sans conflit</button>`:'<p class="muted">Aucune demande sans conflit à accepter d\'un coup.</p>'}</div>`,true)}
  </aside></div>`};
V.demandes.ctl=()=>'';V.validation.ctl=()=>'';
/* ---------- import du fichier Absences (Excel) ---------- */
const AXC={C:'conge',R:'recup',D:'dispense',M:'medical',F:'formation',T:'tad',I:'inact'};
let aData=null;
async function aRead(file){const r=$('#aRes');r.textContent='Lecture du fichier…';aData=null;$('#aGo').disabled=true;
  try{await loadXLSX();if(!DEMok||DEMerr)await demLoad();if(DEMerr==='nosql'){r.textContent='Installe d\'abord la table « demandes » dans Supabase (script SQL).';return}
    const wb=XLSX.read(await file.arrayBuffer(),{type:'array'}),N=s=>norm(String(s||'').trim()),agBy={};agents(true).forEach(a=>{const k=N(a.nom);if(!agBy[k]||agBy[k].actif===false)agBy[k]=a});
    const ser=v=>typeof v==='number'?new Date(Date.UTC(1899,11,30)+Math.round(v)*864e5).toISOString().slice(0,10):'';const H=[],skip=new Set();
    for(const sn of wb.SheetNames){const ws=wb.Sheets[sn];if(!ws['!ref'])continue;const rg=XLSX.utils.decode_range(ws['!ref']);rg.s.c=0;rg.s.r=0;const rows=XLSX.utils.sheet_to_json(ws,{header:1,raw:true,defval:null,range:rg});
      let hr=-1;for(let i=0;i<Math.min(rows.length,8);i++)if((rows[i]||[]).filter(v=>typeof v==='number'&&v>40000&&v<60000).length>=20){hr=i;break}if(hr<0)continue;
      const DR=rows[hr+1]||[],dc=rows[hr].map((v,j)=>typeof v==='number'&&v>40000&&typeof DR[j]==='string'?ser(v):'');let cur=null,half=0,nc=-1;
      for(let i=hr+2;i<rows.length&&nc<0;i++)(rows[i]||[]).forEach((v,j)=>{if(nc<0&&typeof v==='string'&&v.trim().length>2&&!dc[j])nc=j});if(nc<0)continue;
      for(let i=hr+2;i<rows.length;i++){const R0=rows[i]||[],nm=String(R0[nc]??'').trim();if(nm){cur=agBy[N(nm)]||null;if(!cur)skip.add(nm);half=0}else if(cur)half++;else continue;if(!cur||half>1)continue;const dj=half?'A':'M';
        dc.forEach((s,j)=>{if(!s||!isWork(s))return;const v=String(R0[j]??'').trim().toUpperCase();const t=AXC[v];if(!t)return;if(t==='tad'&&pat(cur,s,dj)==='TAD')return;if(t==='inact'&&pat(cur,s,dj)==='I')return;H.push({ag:cur.id,s,dj,t})})}}
    /* regroupement : journées entières consécutives, sinon demi-journées */
    const by=new Map();for(const h of H){const k=h.ag+'|'+h.t;if(!by.has(k))by.set(k,new Map());const m=by.get(k);m.set(h.s,(m.get(h.s)||'')+h.dj)}
    const out=[];for(const [k,m] of by){const [ag,t]=k.split('|');const days=[...m.keys()].sort();let run=null;const flush=()=>{if(run){out.push(run);run=null}};
      for(const s of days){const v=m.get(s),full=v.includes('M')&&v.includes('A');
        if(full){if(run&&run.dj==='J'){let g=addD(run.d2,1);while(g<s&&!isWork(g))g=addD(g,1);if(g===s){run.d2=s;continue}}flush();run={agent:ag,type:t,d1:s,d2:s,dj:'J'}}
        else{flush();out.push({agent:ag,type:t,d1:s,d2:s,dj:v})}}flush()}
    const key=r=>[r.agent,r.type,r.d1,r.d2,r.dj].join('|'),ex=new Set(DEM.map(key));
    const rows=out.filter(r=>!ex.has(key(r))).map(r=>({...r,id:crypto.randomUUID?crypto.randomUUID():'d'+Date.now()+Math.random().toString(36).slice(2),email:(AG[r.agent]?.email||'').toLowerCase(),note:'',source:'import',cree:new Date().toISOString(),statut:demDone(r)?'acceptee':'attente'}));
    aData=rows;const acc=rows.filter(r=>r.statut==='acceptee').length;
    r.innerHTML=`${rows.length} demande(s) trouvée(s) : <b>${acc}</b> déjà dans le planning (marquées acceptées), <b>${rows.length-acc}</b> à valider par le valideur.${out.length>rows.length?` ${out.length-rows.length} déjà présente(s), ignorée(s).`:''}${skip.size?`<br>Noms non reconnus (ignorés) : ${esc([...skip].join(', '))}.`:''}<br>Le TAD et l'inactivité habituels (horaire type) ne sont pas repris.`;
    $('#aGo').disabled=!rows.length}catch(e){r.textContent='Lecture impossible : '+(e?.message||e)}}
async function aGo(){if(!aData)return;const r=$('#aRes');$('#aGo').disabled=true;try{for(let i=0;i<aData.length;i+=200){const x=await sb.from('demandes').insert(aData.slice(i,i+200));if(x.error)throw x.error;r.textContent=`Import : ${Math.min(i+200,aData.length)} / ${aData.length}…`}
  DEM.push(...aData);r.textContent=`Import terminé : ${aData.length} demande(s). Le valideur les retrouve dans « Demandes à valider ».`;aData=null;demBadge()}catch(e){r.textContent='Import interrompu : '+(e?.message||e);$('#aGo').disabled=false}}
document.addEventListener('change',e=>{if(e.target.id==='dqAg'){DQ.ag=e.target.value;render(true)}});
document.addEventListener('click',async e=>{if(e.target.id!=='dqDone')return;const L=DEM.filter(r=>r.statut==='attente'&&demDone(r));e.target.disabled=true;let n=0;try{for(const r of L){await demUpd(r,{statut:'acceptee',decision:{par:me.email,at:new Date().toISOString(),mode:'deja'}});n++}flash(n+' demande(s) marquée(s) acceptée(s).')}catch(x){flash('Arrêt : '+(x?.message||x),true)}render(true)});
document.addEventListener('click',async e=>{if(e.target.id!=='dqAll')return;const P=DEM.filter(r=>r.statut==='attente'&&(!DQ.ag||r.agent===DQ.ag)).filter(r=>{const k=DT[r.type]?.k;return (k==='a'||k==='c')&&!demConf(r).length&&!demWarn(r).length});
  if(!await askOk(`Accepter ${P.length} demande(s) ?`,'Elles sont inscrites dans le planning. Aucune activité déjà prévue n\'est touchée (seules les demandes sans conflit sont concernées).','Tout accepter'))return;
  e.target.disabled=true;let n=0;try{for(const r of P){await demAccept(r,{});n++}flash(n+' demande(s) acceptée(s).')}catch(x){flash(`Arrêt après ${n} : `+(x?.message||x),true)}render(true)});
document.addEventListener('change',e=>{if(e.target.id==='aFile'&&e.target.files[0])aRead(e.target.files[0])});
document.addEventListener('click',e=>{if(e.target.id==='aGo')aGo()});
document.addEventListener('change',e=>{const c=e.target;if(c.dataset?.valck===undefined||!draft)return;const L=new Set(valList(draft)),m=c.dataset.valck.toLowerCase();c.checked?L.add(m):L.delete(m);draft.valideurs=[...L];delete draft.valideur;pDirtySoon()});
/* Remplacements : rappel des activités à replacer */
function demRemBlock(){if(!isVal()||!DEM.length)return '';const T=demTodos();return T.length?`<div class="dremb"><h4>Activités libérées par des demandes acceptées (${T.length})</h4><ul class="dtodos">${T.join('')}</ul></div>`:''}

/* ---------- import d'une année précédente (ancien format « Prévisions ») ---------- */
let oData=null;
const OLDC={'SI-Armée':'Armée','SI-INFO CREA':'SI-CREA','SI-INFO COLL CREA':'SI-CREA'};/* anciens codes → codes actuels */
async function oRead(file){const r=$('#oRes');r.textContent='Lecture du fichier…';oData=null;$('#oGo').disabled=true;
  try{await loadXLSX();const wb=XLSX.read(await file.arrayBuffer(),{type:'array',cellDates:false});const ws=wb.Sheets['Prévisions'];if(!ws){r.textContent='Feuille « Prévisions » introuvable : ce n\'est pas l\'ancien format.';return}
    const rg=XLSX.utils.decode_range(ws['!ref']);rg.s.c=0;rg.s.r=0;const rows=XLSX.utils.sheet_to_json(ws,{header:1,raw:true,defval:null,range:rg});let h0=3;for(let i=0;i<10;i++)if(typeof rows[i+1]?.[5]==='number'&&(rows[i]||[]).slice(6).some(v=>typeof v==='string'&&v.trim())){h0=i;break}const H=rows[h0]||[];
    const N=s=>norm(String(s||'').trim());const agBy={};agents(true).forEach(a=>{const k=N(a.nom);if(!agBy[k]||agBy[k].actif===false)agBy[k]=a});
    const blocks=[],skip=[],guess=[],miss=[];for(let c=6;c<H.length;c++){const v=H[c];if(!v||!String(v).trim())continue;const st=6+Math.floor((c-6)/4)*4;const a=agBy[N(v)];if(a)blocks.push({st,a});else miss.push([st,String(v).trim()])}
    for(const [st,v] of miss){const used=new Set(blocks.map(b=>b.a.id)),C=Object.values(agBy).filter(a=>!used.has(a.id)&&N(a.nom).startsWith(N(v)));if(C.length===1){blocks.push({st,a:C[0]});guess.push(v+' → '+C[0].nom)}else skip.push(v)}
    const ser=v=>typeof v==='number'?new Date(Date.UTC(1899,11,30)+Math.round(v)*864e5).toISOString().slice(0,10):'';
    const docs=new Map(),unk=new Map(),years=new Map();let n=0;
    const LI=new Set((cfg.lieux||[]).map(l=>l.nom));
    for(let i=h0+1;i<rows.length;i++){const R0=rows[i];const d=ser(R0?.[5]);if(!d)continue;
      for(const {st,a} of blocks)for(const [k,dj] of [[0,'M'],[2,'A']]){const l=String(R0[st+k]??'').trim(),codes=String(R0[st+k+1]??'').split(/\r?\n/).map(x=>x.trim()).filter(Boolean).map(x=>OLDC[x]||x);
        if(!l&&!codes.length)continue;codes.forEach(c=>{if(!info(c))unk.set(c,(unk.get(c)||0)+1)});
        const ab=codes.length&&info(codes[0])?.abs;const cell={l:ab?'':(LI.has(l)?l:''),a:codes.slice(0,4).map(c=>[c,''])};
        const ym=d.slice(0,7),id=docId(a.id,ym);if(!docs.has(id))docs.set(id,{agent:a.id,mois:ym,cells:{}});docs.get(id).cells[d.slice(8)+dj]=cell;n++;years.set(d.slice(0,4),(years.get(d.slice(0,4))||0)+1)}}
    const Y=[...years.entries()].sort((x,y)=>y[1]-x[1]);const yr=Y[0]?.[0];
    if(!yr){r.textContent='Aucune date lisible dans la feuille « Prévisions ».';return}
    for(const [id,d] of docs)if(!d.mois.startsWith(yr))docs.delete(id);
    const base=+yr===+yrBase();let nN=0,nS=0,nD=0;if(base)for(const [id,d] of docs){const old=plan.get(id)?.cells||{};for(const k in d.cells){const o=old[k];if(!o||!(o.a||[]).length&&!o.l)nN++;else if(JSON.stringify(o)===JSON.stringify(d.cells[k]))nS++;else nD++}}
    oData={yr,docs,base};const U=[...unk.entries()].sort((x,y)=>y[1]-x[1]);
    r.innerHTML=`<b>${yr}</b> : ${n} demi-journées pour ${blocks.length} agent(s), ${docs.size} fiches agent-mois.${skip.length?`<br>Agents absents de la liste actuelle (ignorés) : ${esc(skip.join(', '))}.`:''}${guess.length?`<br>Noms rapprochés : ${esc(guess.join(', '))} (vérifie que c'est la bonne personne).`:''}${U.length?`<br>${U.length} code(s) qui n'existent plus aujourd'hui (importés tels quels, comptés « code inconnu ») : ${esc(U.slice(0,12).map(([c,k])=>c+' ('+k+')').join(', '))}${U.length>12?'…':''}.`:''}${base?`<br><b>Année de travail :</b> ${nN} demi-journée(s) vide(s) dans l'app seront remplies, ${nS} identique(s). ${nD} demi-journée(s) déjà remplie(s) autrement dans l'app : <b>gardées telles quelles</b>, sauf si tu coches ci-dessous.<br><label class="svck"><input type="checkbox" id="oRep"> Remplacer aussi ces ${nD} demi-journée(s) par le contenu du fichier</label>`:`<br>Les fiches ${yr} déjà présentes pour ces agents seront <b>remplacées</b>.`}`;
    $('#oGo').disabled=false}catch(e){r.textContent='Lecture impossible : '+(e?.message||e)}}
async function oGo(){if(!oData)return;const r=$('#oRes'),pr=$('#oProg');$('#oGo').disabled=true;pr.hidden=false;
  try{let i=0;const rep=!!$('#oRep')?.checked;const all=[...oData.docs.entries()];for(const [id,d0] of all){let doc=d0;if(oData.base){const old=plan.get(id)?.cells||{},c={...old};for(const k in d0.cells){const o=old[k];if(rep||!o||!(o.a||[]).length&&!o.l)c[k]=d0.cells[k]}doc={...d0,cells:c}}await retry(()=>db.collection('planning').doc(id).set(doc));i++;pr.firstChild.style.width=(100*i/all.length)+'%';r.textContent=`Import ${oData.yr} : ${i} / ${all.length} fiches…`}
    if(!oData.base){const x=cfgW();x.anneesData=[...new Set([...(x.anneesData||[]),+oData.yr])];await db.doc('config/main').set(x)}
    r.textContent=oData.base?`Import terminé : ${all.length} fiches ${oData.yr} complétées.`:`Import terminé : ${all.length} fiches ${oData.yr}. Choisis ${oData.yr} dans le sélecteur d'année en haut pour le consulter.`;flash(`Planning ${oData.yr} importé.`);oData=null}
  catch(e){r.textContent='Import interrompu : '+(e?.message||e?.code||'erreur')+'. Tu peux relancer.';$('#oGo').disabled=false}pr.hidden=true}
document.addEventListener('change',e=>{if(e.target.id==='oFile'&&e.target.files[0])oRead(e.target.files[0])});
document.addEventListener('click',e=>{if(e.target.id==='oGo')oGo()});
async function xGo(){
  if(!xData)return;const r=$('#xRes'),pr=$('#xProg');$('#xGo').disabled=true;pr.hidden=false;
  try{
    await db.doc('config/main').set(xData.cfg);
    const y=String(xData.annee),dem=$('#xDemCk')?.checked?xData.dem:[];
    const prev=await db.collection('planning').where('mois','>=',y+'-01').where('mois','<=',y+'-12').get();
    const all=[...xData.docs.entries()];prev.docs.forEach(d=>{if(!xData.docs.has(d.id))all.push([d.id,null])});
    let i=0;
    for(const [id,doc] of all){
      await retry(()=>doc?db.collection('planning').doc(id).set(doc):db.collection('planning').doc(id).delete());
      i++;pr.firstChild.style.width=(100*i/all.length)+'%';r.textContent=`Import : ${i} / ${all.length} fiches agent-mois…`;
    }
    for(let j=0;j<dem.length;j+=200){const x=await sb.from('demandes').insert(dem.slice(j,j+200));if(x.error)throw x.error}
    if(dem.length)await demLoad();
    const msg='Import terminé : '+all.length+' fiches agent-mois enregistrées'+(dem.length?' et '+dem.length+' demande(s) remise(s)':'')+'.';draft=null;xData=null;render(true);flash(msg);const xr=$('#xRes');if(xr)xr.textContent=msg;return;
  }catch(e){r.textContent='Import interrompu : '+(e?.message||e?.code||'erreur')+'. Tu peux relancer.';$('#xGo').disabled=false}
  pr.hidden=true;
}
async function backup(){
  const r=$('#bkRes');r.textContent='Préparation…';
  try{
    await loadXLSX();
    const y=cfg.annee,serial=s=>(Date.UTC(+s.slice(0,4),+s.slice(5,7)-1,+s.slice(8,10))-Date.UTC(1899,11,30))/864e5;
    const P=[['PARAMÈTRES','Année',y],['Sauvegarde du planning d\'équipe – Cité des Métiers de Charleroi – '+new Date().toLocaleString('fr-BE')],[],[],
      ['Libellés','Code','Famille','Objectif annuel',null,'Lieu','Couleur',null,'Absence','Couleur',null,'Nom','Lieu habituel','Quota congés','Actif',null,'Famille','Couleur','Objectif annuel équipe',null,'Date','Libellé']];
    const cols=[(cfg.codes||[]).map(c=>[c.lib,c.code,c.fam,c.obj??null]),(cfg.lieux||[]).map(l=>[l.nom,l.coul]),(cfg.absences||[]).map(a=>[a.nom,a.coul]),
      (cfg.agents||[]).map(a=>[a.nom,a.lieu,a.quota,a.actif===false?'Non':'Oui']),(cfg.familles||[]).map(f=>[f.nom,f.grp,f.obj??null]),(cfg.feries||[]).map(f=>[serial(f.date),f.lib])];
    const start=[0,5,8,11,16,20],n=Math.max(...cols.map(c=>c.length));
    for(let i=0;i<n;i++){const row=Array(22).fill(null);cols.forEach((c,k)=>(c[i]||[]).forEach((v,j)=>row[start[k]+j]=v));P.push(row)}
    const D=[['Date','Mois','Semaine','Agent','Demi-journée','Lieu','Code','Libellé','Famille','Type','Rang','Unités','Jours','Info','Réf. agent']];
    const wk=s=>{const d=new Date(Date.UTC(+s.slice(0,4),+s.slice(5,7)-1,+s.slice(8,10)));const day=d.getUTCDay()||7;d.setUTCDate(d.getUTCDate()+4-day);const y0=new Date(Date.UTC(d.getUTCFullYear(),0,1));return Math.ceil(((d-y0)/864e5+1)/7)};
    ENT.filter(e=>!e.virt).sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:(AG[a.ag]?.nom||'').localeCompare(AG[b.ag]?.nom||'','fr')||a.dj.localeCompare(b.dj)*-1||a.r-b.r)
      .forEach(e=>D.push([serial(e.d),e.m,wk(e.d),AG[e.ag]?.nom||e.ag,e.dj==='M'?'Matin':'Après-midi',e.abs?null:e.lieu,e.code,info(e.code)?.lib||'',e.fam,e.abs?'Absence':'Activité',e.r,1,e.r===1?0.5:0,e.info||null,e.ag]));
    const wb=XLSX.utils.book_new();
    const wd=XLSX.utils.aoa_to_sheet(D);for(let i=2;i<=D.length;i++){const c=wd['A'+i];if(c)c.z='dd/mm/yyyy'}wd['!cols']=[{wch:11},{wch:5},{wch:7},{wch:14},{wch:11},{wch:12},{wch:18},{wch:40},{wch:26},{wch:9},{wch:5},{wch:6},{wch:6},{wch:24},{wch:9}];
    const wp=XLSX.utils.aoa_to_sheet(P);for(let i=6;i<=P.length;i++){const c=wp['U'+i];if(c&&typeof c.v==='number')c.z='dd/mm/yyyy'}
    const H=[['Agent','Valable du','Jour','Moment','Valeur']];
    for(const a of cfg.agents||[])for(const h of a.hor||[])for(const k of Object.keys(h.h||{}).sort())H.push([a.nom,serial(h.du),JL[+k[0]],k[1]==='M'?'Matin':'Après-midi',h.h[k]==='I'?'Inactivité':h.h[k]]);
    const wh=XLSX.utils.aoa_to_sheet(H);for(let i=2;i<=H.length;i++){const c=wh['B'+i];if(c)c.z='dd/mm/yyyy'}
    XLSX.utils.book_append_sheet(wb,wd,'Données');XLSX.utils.book_append_sheet(wb,wp,'Paramètres');XLSX.utils.book_append_sheet(wb,wh,'Horaires');
    const NA=[['Agent','Activité non attribuée']];for(const a of cfg.agents||[])for(const c of a.no||[])NA.push([a.nom,c]);XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet(NA),'Non attribuées');
    let dem=[],dErr=false;if(!DEMO)try{dem=await xDem()}catch{dErr=true}
    const docs=xDocs(plan,y);
    const wx=XLSX.utils.aoa_to_sheet([[XBN],...xPack({v:1,fait:new Date().toISOString(),annee:+y,demo:DEMO,cfg:cfgW(),docs,lx:xLx(docs),demandes:dem}).map(x=>[x])]);wx['!cols']=[{wch:60}];XLSX.utils.book_append_sheet(wb,wx,XB);
    const t=new Date(),stamp=t.getFullYear()+'-'+pad(t.getMonth()+1)+'-'+pad(t.getDate());
    XLSX.writeFile(wb,`${DEMO?'DEMO_':''}Sauvegarde_planning_${y}_${stamp}.xlsx`,{compression:true});
    r.textContent=`Fichier téléchargé : ${D.length-1} lignes de planning, tous les réglages${DEMO?'':dErr?'. Attention : les demandes d\'absence n\'ont pas pu être lues et ne sont pas dans ce fichier':` et ${dem.length} demande(s) d'absence`}.`;return true;
  }catch(e){r.textContent='Sauvegarde impossible : '+(e?.message||e);return false}
}
async function retry(fn){for(let k=0;;k++){try{return await fn()}catch(e){if(k>3||!['resource_exhausted','unavailable'].includes(e?.code))throw e;await new Promise(r=>setTimeout(r,1500*(k+1)+Math.random()*500))}}}

/* ---------- writing ---------- */
const pending=new Map();
async function saveCells(ag,ym,patch){
  const id=docId(ag,ym),ref=db.collection('planning').doc(id);
  const prev=pending.get(id)||Promise.resolve();
  const job=prev.catch(()=>{}).then(()=>retry(()=>plan.has(id)?ref.update({cells:patch}):ref.set({agent:ag,mois:ym,cells:{...(plan.get(id)?.cells||{}),...patch}})));
  pending.set(id,job);
  try{await job}catch(e){flash('Modification non enregistrée : '+(e?.code==='invalid_argument'?'tu n\'as pas le droit de modifier':e?.message||'erreur'),true);if(e?.code==='invalid_argument'){canW=false;render(true)}throw e}
}

/* ---------- petite fenêtre de confirmation ---------- */
function askOk(title,html,ok,danger){return new Promise(res=>{let d=$('#askDlg');if(!d){d=document.createElement('dialog');d.id='askDlg';d.className='hrdlg';document.body.append(d)}
  d.innerHTML=`<h3>${esc(title)}</h3><p>${html}</p><div class="dact"><button type="button" class="btn" data-ask="0">Annuler</button><button type="button" class="btn ${danger?'danger':'pri'}" data-ask="1">${esc(ok)}</button></div>`;
  const done=v=>{d.close();res(v)};d.onclick=e=>{const b=e.target.closest('[data-ask]');if(b)done(b.dataset.ask==='1')};d.oncancel=()=>res(false);d.showModal();d.querySelector('[data-ask="0"]').focus()})}
/* ---------- effacer les encodages d'une période (administrateur) ---------- */
function wipeList(du,au){const L=[];for(const [id,d] of plan){if(!d||d.mois<du.slice(0,7)||d.mois>au.slice(0,7))continue;const ks=Object.keys(d.cells||{}).filter(k=>{const s=d.mois+'-'+k.slice(0,2);return s>=du&&s<=au&&d.cells[k]});if(ks.length)L.push({ag:d.agent,ym:d.mois,ks})}return L}
function wipeOpen(){const du=$('#wpDu').value,au=$('#wpAu').value,r=$('#wpRes');if(!du||!au||au<du){r.textContent='Choisis une période valide (du … au …).';return}
  const L=wipeList(du,au),n=L.reduce((t,x)=>t+x.ks.length,0),nag=new Set(L.map(x=>x.ag)).size;if(!n){r.textContent='Rien à effacer sur cette période : aucune demi-journée encodée.';return}r.textContent='';
  let d=$('#wpDlg');if(!d){d=document.createElement('dialog');d.id='wpDlg';d.className='hrdlg wpdlg';document.body.append(d)}const word='EFFACER';
  d.innerHTML=`<h3>Effacer ${n} demi-journée(s) encodée(s) ?</h3>
   <p>${DEMO?'Dans l\'<b>espace DEMO</b>, ':''}Du <b>${esc(fmt(du,{day:'numeric',month:'long',year:'numeric'}))}</b> au <b>${esc(fmt(au,{day:'numeric',month:'long',year:'numeric'}))}</b>, pour <b>${nag} agent(s)</b> : activités, absences, lieux et exceptions encodés seront vidés. Les paramètres (agents, activités, horaires types, favoris, rappels) ne bougent pas, et les horaires types (TAD, temps partiel) restent appliqués.</p>
   ${DEMO?'':`<ol class="wpst"><li><b>Télécharge d'abord une sauvegarde</b> : c'est ta seule façon de tout récupérer d'un coup. <button type="button" class="btn sm" id="wpBk">Télécharger une sauvegarde (.xlsx)</button> <span id="wpBkR" class="muted"></span></li>
   <li><label class="wpck"><input type="checkbox" id="wpOk"> J'ai une sauvegarde récente du planning.</label></li></ol>`}
   <label class="wpw"><span>Pour confirmer, tape <b>${word}</b> :</span><input id="wpWord" autocomplete="off" spellcheck="false" aria-label="Tape ${word} pour confirmer"></label>
   <div class="prog" id="wpProg" hidden><i></i></div><p id="wpMsg" class="muted" aria-live="polite"></p>
   <div class="dact"><button type="button" class="btn" id="wpNo">Annuler</button><button type="button" class="btn danger" id="wpGo" disabled>Effacer ${n} demi-journée(s)</button></div>`;
  const chk=()=>{$('#wpGo').disabled=$('#wpWord').value.trim().toUpperCase()!==word||(!DEMO&&!$('#wpOk').checked)};
  d.oninput=chk;d.onchange=chk;d.onclick=async e=>{
    if(e.target.closest('#wpNo'))return d.close();
    if(e.target.closest('#wpBk')){$('#wpBkR').textContent='Préparation…';try{if(!await backup())throw 0;$('#wpBkR').textContent='✓ Sauvegarde téléchargée.';$('#wpOk').checked=true;chk()}catch{$('#wpBkR').textContent='La sauvegarde a échoué.'}return}
    if(e.target.closest('#wpGo')){const b=$('#wpGo');b.disabled=true;$('#wpNo').disabled=true;const pg=$('#wpProg');pg.hidden=false;let i=0,bad=0;
      for(const x of L){const patch={};x.ks.forEach(k=>patch[k]=null);try{await saveCells(x.ag,x.ym,patch)}catch{bad++}i++;pg.firstChild.style.width=Math.round(i/L.length*100)+'%';$('#wpMsg').textContent=`${i} / ${L.length} mois d'agent traités…`}
      $('#wpNo').disabled=false;$('#wpNo').textContent='Fermer';
      $('#wpMsg').innerHTML=bad?`<b style="color:#b4232a">${bad} mois d'agent n'ont pas pu être effacés.</b> Recharge la page et recommence pour les terminer.`:`✓ ${n} demi-journée(s) effacée(s).${DEMO?'':' Chaque changement est noté dans l\'Historique : tu peux encore le rétablir de là, ou réimporter ta sauvegarde.'}`;
      flash(`${n} demi-journée(s) effacée(s).`)}};
  d.showModal();$('#wpWord').focus()}

/* ---------- éditeur de demi-journée ---------- */
let ed=null;
function eRowHtml(i,c,inf,show){return `<div class="ec" id="eR${i}" ${show?'':'hidden'}><span class="ecn" aria-hidden="true">${i+1}</span><div class="ecm"><input class="cb" role="combobox" aria-autocomplete="list" id="eC${i}" value="${esc(c)}" placeholder="${i?'Code d\'une autre activité':'Code : ACC, EI-ORI1, Congé…'}" autocomplete="off" aria-label="Activité ${i+1}" aria-describedby="eL${i}"><span class="ecl" id="eL${i}"></span></div><input class="eci" id="eI${i}" placeholder="Info : salle, partenaire…" value="${esc(inf)}" aria-label="Info ${i+1}" autocomplete="off"><button type="button" class="ecx" data-erm="${i}" aria-label="Retirer l'activité ${i+1}" title="Retirer">✕</button></div>`}
function eLook(i){const r=$('#eR'+i);if(!r)return;const c=$('#eC'+i).value.trim(),o=c&&info(c),l=$('#eL'+i);
  r.style.setProperty('--ec',o?bg(c):'var(--line)');r.classList.toggle('ecok',!!o);r.classList.toggle('ecab',!!o?.abs);
  l.className='ecl'+(c&&!o?' bad':'');l.textContent=!c?'':!o?'Code inconnu : choisis-le dans la liste':o.abs?'Absence':(o.lib||'')+(!canDo(ed.ag,c)?' · non attribué à '+AG[ed.ag].nom:'')+(isOff(c)?' · inactive':'')}
function eVis(){const n=[0,1,2,3].filter(i=>!$('#eR'+i).hidden).length;$('#eAdd').hidden=!canW||n>=4;[0,1,2,3].forEach(i=>{const b=document.querySelector(`[data-erm="${i}"]`);if(b)b.hidden=!canW||(n===1&&!$('#eC0').value&&!$('#eI0').value)})}
function eFill(c){let k=[0,1,2,3].find(i=>!$('#eR'+i).hidden&&!$('#eC'+i).value.trim());if(k===undefined){k=[0,1,2,3].find(i=>$('#eR'+i).hidden);if(k===undefined){$('#eErr').textContent='Les 4 lignes sont remplies : retire une activité d\'abord.';return}$('#eR'+k).hidden=false}
  const inp=$('#eC'+k);inp.value=c;eLook(k);eVis();$('#eErr').textContent='';$('#eI'+k).focus()}
function openEd(ag,s,dj){
  const a=AG[ag];if(!a)return;const c=getCell(ag,s,dj);ed={ag,s,dj};
  const p=isWork(s)?pat(a,s,dj):'',pl=p&&p!=='I'?p:'';ed.pl=pl;
  $('#eHead').className='eh '+(dj==='M'?'ehm':'eha');$('#eIco').innerHTML=dji(dj,26);
  $('#eTitle').textContent=a.nom;$('#eDate').textContent=`${fmt(s,{weekday:'long',day:'numeric',month:'long',year:'numeric'})} · ${dj==='M'?'matin':'après-midi'}${FER[s]?' · '+FER[s]:''}`;
  $('#eSub').innerHTML=`<span class="ehpl">Lieu habituel : <b>${lieuIco(a.lieu)}${esc(a.lieu)}</b></span>`+(p?`<span class="ehpl">Horaire type : <b>${esc(p==='I'?INACT()+' (temps partiel)':p)}</b></span>`:'')+(canW?'':'<span class="ehpl">Lecture seule</span>');
  const cur=c?.l||'',L=(cfg.lieux||[]).filter(l=>pl||l.nom!==a.lieu);
  const opt=(v,t,sw)=>`<label class="elp"><input type="radio" name="eLq" value="${esc(v)}" ${cur===v?'checked':''}><span>${sw?`<i style="background:${sw}"></i>`:''}${t}</span></label>`;
  $('#eLq').innerHTML=opt('',pl?`Selon l'horaire type <b>(${lieuIco(pl)}${esc(pl)})</b>`:`Lieu habituel <b>(${lieuIco(a.lieu)}${esc(a.lieu)})</b>`,'')+L.map(l=>opt(l.nom,lieuIco(l.nom)+esc(l.nom),lieuBg(l.nom))).join('');
  if(!$('#eLq').querySelector('input:checked'))$('#eLq').querySelector('input').checked=true;
  $('#eLieu').value=$('#eLq').querySelector('input:checked').value;
  $('#eXw').hidden=!p;$('#eX').checked=!!c?.x;$('#eXh').textContent=p==='I'?'(l\'agent travaille exceptionnellement ; encoder une activité suffit aussi)':'(l\'agent reste à son lieu habituel)';
  const x=c?.a||[];let n=1;x.forEach((r,i)=>{if(r&&(r[0]||r[1]))n=Math.max(n,i+1)});
  $('#eRows').innerHTML=[0,1,2,3].map(i=>eRowHtml(i,x[i]?.[0]||'',x[i]?.[1]||'',i<n)).join('');
  [0,1,2,3].forEach(eLook);
  const F=canW?favCodes().filter(f=>canDo(ag,f)).slice(0,12):[];
  $('#eFav').innerHTML=F.length?`<span class="efl">Favoris</span>${F.map(f=>`<button type="button" class="efc" data-efav="${esc(f)}" title="${esc(info(f)?.lib||'')}" style="--ec:${bg(f)}">${esc(f)}</button>`).join('')}`:'';
  $('#eErr').textContent='';['eSave','eClear'].forEach(b=>$('#'+b).disabled=!canW);
  $('#eForm').querySelectorAll('input,select').forEach(el=>el.disabled=!canW);eVis();
  $('#dlg').showModal();setTimeout(()=>(canW?$('#eC0'):$('#eX0')).focus(),30);
}
document.addEventListener('input',e=>{const m=e.target.id?.match(/^eC(\d)$/);if(m){eLook(+m[1]);eVis()}});
document.addEventListener('change',e=>{if(e.target.name==='eLq')$('#eLieu').value=e.target.value});
document.addEventListener('click',e=>{if(!e.target.closest?.('#dlg'))return;
  const f=e.target.closest('[data-efav]');if(f)return eFill(f.dataset.efav);
  if(e.target.closest('#eX0'))return $('#dlg').close();
  if(e.target.closest('#eAdd')){const k=[0,1,2,3].find(i=>$('#eR'+i).hidden);if(k!==undefined){$('#eR'+k).hidden=false;eVis();$('#eC'+k).focus()}return}
  const r=e.target.closest('[data-erm]');if(r){const i=+r.dataset.erm,V=[0,1,2,3].map(k=>[$('#eC'+k).value,$('#eI'+k).value]);V.splice(i,1);V.push(['','']);
    const n=Math.max(1,[0,1,2,3].filter(k=>!$('#eR'+k).hidden).length-1);V.forEach(([c,t],k)=>{$('#eC'+k).value=c;$('#eI'+k).value=t;$('#eR'+k).hidden=k>=n;eLook(k)});eVis();$('#eC'+Math.min(i,n-1)).focus()}});
async function saveEd(clear){
  const a=AG[ed.ag];let cell=null;
  if(!clear){
    const rows=[0,1,2,3].map(i=>[$('#eC'+i).value.trim(),$('#eI'+i).value.trim()]);
    for(const [i,[c]] of rows.entries()){if(!c)continue;if(!info(c)){$('#eErr').textContent=`Code inconnu : « ${c} ». Choisis-le dans la liste.`;return}if(info(c).abs&&i>0){$('#eErr').textContent='Une absence va toujours sur la ligne 1.';return}if(isOff(c)){$('#eErr').textContent=`« ${c} » est une activité inactive (Paramètres → Activités). Elle reste visible dans le planning mais ne s'encode plus.`;return}if(!canDo(ed.ag,c)){$('#eErr').textContent=`« ${c} » n'est pas attribué à ${a.nom} (Paramètres → Agents → Activités attribuées).`;return}}
    while(rows.length&&!rows[rows.length-1][0])rows.pop();
    let l=$('#eLieu').value;if(!ed.pl&&l===a.lieu)l='';const xx=$('#eX').checked&&!$('#eXw').hidden?1:0;cell=(rows.length||l||xx)?{l,a:rows,x:xx}:null;
  }
  $('#dlg').close();
  try{await saveCells(ed.ag,ed.s.slice(0,7),{[ed.s.slice(8)+ed.dj]:cell})}catch{}
}

/* ---------- liste des codes (menu déroulant maison) ---------- */
let CB=[],cbIn=null,cbSel=0,cbList=[];
const norm=t=>String(t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function cbOpen(inp){
  cbIn=inp;let pop=$('#cbPop');
  if(!pop){pop=document.createElement('div');pop.id='cbPop';pop.setAttribute('role','listbox')}
  (inp.closest('dialog')||document.body).appendChild(pop);
  const q=norm(inp.value).split(/\s+/).filter(Boolean);
  const SRC=inp.dataset.cov?CB.filter(o=>o.f!=='Absences'):CB;
  const exact=SRC.some(o=>o.v===inp.value);
  cbList=SRC.filter(o=>exact||!q.length||q.every(w=>norm(o.v+' '+o.l+' '+o.f).includes(w)));
  if(!q.length&&!exact&&!inp.dataset.nofav){const F=favCodes().map(c=>SRC.find(o=>o.v===c)).filter(Boolean).map(o=>({...o,f:'★ Favoris'}));cbList=[...F,...cbList]}
  if(exact)cbSel=cbList.findIndex(o=>o.v===inp.value);
  cbSel=Math.max(0,Math.min(cbSel,cbList.length-1));
  let last='',h='';
  cbList.forEach((o,i)=>{if(o.f!==last){h+=`<div class="h">${esc(o.f)}</div>`;last=o.f}
    h+=`<div class="o${i===cbSel?' on':''}" role="option" data-i="${i}"><span class="sw" style="background:${o.f==='Catégories'?'#e5e9f0':bg(o.v)}"></span><b>${esc(o.v)}</b><span class="l">${esc(o.l)}</span></div>`});
  pop.innerHTML=h||'<div class="none">Aucun code ne correspond.</div>';
  const r=inp.getBoundingClientRect(),below=innerHeight-r.bottom;
  pop.style.left=Math.max(8,Math.min(r.left,innerWidth-Math.max(r.width,320)-8))+'px';
  pop.style.width=Math.max(r.width,320)+'px';
  if(below<220&&r.top>below){pop.style.top='';pop.style.bottom=(innerHeight-r.top+4)+'px'}else{pop.style.bottom='';pop.style.top=(r.bottom+4)+'px'}
  pop.querySelector('.o.on')?.scrollIntoView({block:'nearest'});
}
function cbClose(){$('#cbPop')?.remove();cbIn=null}
function cbPick(i){const o=cbList[i];if(!o||!cbIn)return;const inp=cbIn;inp.value=o.v;cbClose();inp.dispatchEvent(new Event('input',{bubbles:true}));inp.dispatchEvent(new Event('change',{bubbles:true}))}
document.addEventListener('click',e=>{if(e.target.classList?.contains('cb')){cbSel=0;cbOpen(e.target)}});
document.addEventListener('focusout',e=>{if(e.target===cbIn)setTimeout(()=>{if(document.activeElement!==cbIn)cbClose()},120)});
document.addEventListener('mousedown',e=>{const o=e.target.closest('#cbPop .o');if(o){e.preventDefault();cbPick(+o.dataset.i)}else if(cbIn&&!e.target.closest('#cbPop')&&e.target!==cbIn)cbClose()});
document.addEventListener('keydown',e=>{
  if(!e.target.classList?.contains('cb'))return;
  if(!$('#cbPop')&&(e.key==='ArrowDown'||e.key==='ArrowUp')){cbOpen(e.target);e.preventDefault();return}
  if(!$('#cbPop'))return;
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();cbSel=(cbSel+(e.key==='ArrowDown'?1:-1)+cbList.length)%Math.max(1,cbList.length);
    document.querySelectorAll('#cbPop .o').forEach((x,i)=>x.classList.toggle('on',i===cbSel));$('#cbPop .o.on')?.scrollIntoView({block:'nearest'})}
  else if(e.key==='Enter'){if(cbList.length){e.preventDefault();cbPick(cbSel)}}
  else if(e.key==='Escape'){e.preventDefault();e.stopPropagation();cbClose()}
  else if(e.key==='Tab')cbClose();
},true);
document.addEventListener('input',e=>{if(e.target.classList?.contains('cb')){cbSel=0;cbOpen(e.target)}});
addEventListener('resize',()=>cbIn&&cbOpen(cbIn));
document.addEventListener('scroll',e=>{if(cbIn&&!e.target.closest?.('#cbPop'))cbOpen(cbIn)},true);

/* ---------- Supabase : connexion, données, accès ---------- */
const SB_URL='https://lzgslkazuqbyelhpovbb.supabase.co';   // ex. https://abcdefgh.supabase.co
const SB_KEY='sb_publishable_-d_ID0plTiNNuIJo-HEwJQ_ARD8IaTy';      // clé « anon public » (Project Settings → API)
let sb=null;const me={email:'',role:null};
const ROLES={lecteur:'Lecteur (consultation)',encodeur:'Contributeur (encodage)',admin:'Administrateur'};
function login(){return new Promise(async ok=>{
  const v=$('#view');
  if(!/^https:\/\/.+/.test(SB_URL)||SB_KEY.startsWith('COLLER')){v.innerHTML='<div class="empty">Application pas encore reliée à sa base de données : renseigne SB_URL et SB_KEY dans index.html.</div>';$('#status').textContent='Configuration requise';return}
  if(!window.supabase){v.innerHTML='<div class="empty">La connexion à la base de données n\'a pas pu se charger. Vérifie la connexion internet puis recharge la page.</div>';$('#status').textContent='Hors ligne';return}
  sb=supabase.createClient(SB_URL,SB_KEY);
  const go=async session=>{
    me.email=(session.user.email||'').toLowerCase();
    const r=await sb.rpc('my_role');me.role=r.data||null;acct();demLoad();
    if(!me.role){v.innerHTML=`<div class="empty">Tu es connecté·e avec ${esc(me.email)}, mais ce compte n'a pas encore accès au planning. Demande à l'administrateur de t'ajouter.</div>`;$('#status').textContent='Accès en attente';return}
    ok();
  };
  const {data}=await sb.auth.getSession();if(data.session)return go(data.session);
  if(location.hash||location.search)history.replaceState(null,'',location.pathname);
  $('#status').textContent='Connexion requise';
  v.innerHTML=`<form class="login" id="lForm"><h2>Connexion</h2><span class="muted" style="font-size:14px">Planning d'équipe de la Cité des Métiers de Charleroi</span>
   <label>Adresse e-mail<input type="email" id="lMail" autocomplete="username" required></label>
   <label>Mot de passe<input type="password" id="lPw" autocomplete="current-password" required></label>
   <div class="err" id="lErr" role="alert"></div><button class="btn pri" type="submit">Se connecter</button>
   <span class="muted" style="font-size:13px">Pas de compte ou mot de passe oublié ? Adresse-toi à l'administrateur du planning.</span></form>`;
  $('#lForm').addEventListener('submit',async e=>{e.preventDefault();$('#lErr').textContent='Connexion…';
    const {data,error}=await sb.auth.signInWithPassword({email:$('#lMail').value.trim(),password:$('#lPw').value});
    if(error){$('#lErr').textContent='E-mail ou mot de passe incorrect.';return}
    $('#lErr').textContent='';go(data.session)});
})}
const RLN={lecteur:'Lecteur',encodeur:'Contributeur',admin:'Administrateur'};
const RLD={lecteur:'Consultation du planning, sans modification.',encodeur:'Consultation et encodage du planning, sans les paramètres.',admin:'Tous les droits : encodage, paramètres, comptes et sauvegardes.'};
const RLI={lecteur:'<path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/>',encodeur:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',admin:'<path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z"/><path d="M9 12l2 2 4-4"/>'};
function acct(){
  const nc=(myAgent()?.nc||'').trim();
  const parts=nc?nc.split(/\s+/):me.email.split('@')[0].split(/[._-]+/).filter(Boolean);
  const name=nc||parts.map(x=>x.charAt(0).toUpperCase()+x.slice(1)).join(' ')||me.email;
  const ini=(parts.length>1?parts[0][0]+parts[parts.length-1][0]:(parts[0]||'?').slice(0,2)).toUpperCase();
  const v=me.view||me.role;if(me.role)document.documentElement.dataset.vr=v;
  const ch=svg('<path d="M9 6l6 6-6 6"/>',18);
  const ag=myAgent(),pr0=String(nc||ag?.nom||parts[0]||'').split(/\s+/)[0],pr=pr0?pr0.charAt(0).toUpperCase()+pr0.slice(1):'';
  const hi=(new Date().getHours()>=18?'Bonsoir':'Bonjour')+(pr?' '+pr:''),wave=acct.wave;acct.wave=false;
  $('#acct').innerHTML=`<button type="button" class="achip" id="aChip" aria-haspopup="true" aria-expanded="false" aria-controls="aMenu" aria-label="${esc(name)} : ton compte" title="${esc(name)}"><span class="av">${esc(ini)}</span><span class="who"><b>${esc(hi)} <span class="hw${wave?' go':''}" aria-hidden="true">👋</span></b><small>${me.role?(v!==me.role?'Aperçu · '+RLN[v]:RLN[me.role]||esc(me.role)):esc(me.email)}</small></span><span class="chev">${svg('<path d="M6 9l6 6 6-6"/>',18)}</span></button>
  <div class="amenu" id="aMenu" hidden role="menu">
   <div class="ahead"><span class="av">${esc(ini)}</span><div class="aid"><b>${esc(name)}</b><small>${esc(me.email)}</small>${me.role?`<span class="rpill r-${me.role}">${svg(RLI[me.role]||'',14)}${RLN[me.role]||esc(me.role)}</span>${v!==me.role?`<span class="rpill r-${v} prev">Aperçu ${RLN[v]}</span>`:''}`:''}</div></div>
   ${me.role==='admin'?`<div class="asec"><p class="ast">Voir l'app comme</p><div class="rseg" role="group" aria-label="Voir l'app comme">${['lecteur','encodeur','admin'].map(k=>`<button type="button" data-view="${k}" class="r-${k}${v===k?' on':''}" aria-pressed="${v===k}">${svg(RLI[k],18)}<span>${k==='admin'?'Admin':RLN[k]}</span></button>`).join('')}</div><p class="rdesc">${RLD[v]}${v!==me.role?' Tes droits réels ne changent pas.':''}</p></div>`:''}
   <div id="aHor" class="asec ahor"></div>
   <div class="asec"><p class="ast">Affichage</p>
    <div class="adrow"><span>Densité</span><div class="aseg"><button type="button" data-dens="comf">Confortable</button><button type="button" data-dens="comp">Compact</button></div></div>
    <div class="adrow"><span>Taille</span><div class="aseg"><button type="button" data-zm="-0.1" aria-label="Plus petit">A−</button><button type="button" data-zm="0" id="zmV" title="Taille normale">100 %</button><button type="button" data-zm="0.1" aria-label="Plus grand">A+</button></div></div>
    <div class="adrow"><span>À l'ouverture</span><div class="aseg"><button type="button" data-home="mj">Ma journée</button><button type="button" data-home="last">Dernière page</button></div></div></div>
   <div class="aitems">
    <button type="button" class="ait" id="aMine" role="menuitem" hidden>${svg('<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4"/>')}Mon agenda<span class="ch">${ch}</span></button>
    <button type="button" class="ait" id="aIcs" role="menuitem" hidden>${svg('<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4M12 13v5M9.5 15.5L12 18l2.5-2.5"/>')}Mon planning dans Outlook<span class="ch">${ch}</span></button>
    <button type="button" class="ait" id="aPw" role="menuitem">${svg('<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>')}Mon mot de passe<span class="ch">${ch}</span></button>
    <button type="button" class="ait aitdemo" id="aDemo" role="menuitem">${svg('<path d="M9 3h6M10 3v6L4.5 18.5A2 2 0 0 0 6.2 21h11.6a2 2 0 0 0 1.7-2.5L14 9V3"/><path d="M7 15h10"/>')}${DEMO?'Quitter l\'espace DEMO':'Espace DEMO (s\'entraîner)'}<span class="ch">${ch}</span></button>
    <a class="ait" href="#aide" role="menuitem">${svg(ICO.aide)}Aide et mode d'emploi<span class="ch">${ch}</span></a>
    <button type="button" class="ait" id="aTour" role="menuitem">${svg('<circle cx="12" cy="12" r="10"/><path d="M16.2 7.8l-2.1 6.4-6.3 2 2.1-6.3z"/>')}Revoir la visite guidée<span class="ch">${ch}</span></button>
    <button type="button" class="ait" id="aKb" role="menuitem">${svg('<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>')}Raccourcis clavier<span class="ch">${ch}</span></button>
   </div>
   <div class="aitems aout"><button type="button" class="ait" id="aOut" role="menuitem">${svg('<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>')}Déconnexion<span class="ch">${ch}</span></button></div>
  </div>`;
  applyThm();dispSync();
}
function myAgent(){
  if(!cfg)return null;const L=cfg.agents||[];
  const byMail=L.find(a=>a.email&&a.email.trim().toLowerCase()===me.email);if(byMail)return byMail;
  const first=norm(me.email.split('@')[0].split(/[._-]+/)[0]);const m=L.filter(a=>norm(String(a.nom).split(/\s+/)[0])===first);
  return m.length===1?m[0]:null;
}
function horBlock(){
  const el=$('#aHor');if(!el)return;const a=myAgent();const mi=$('#aMine');
  if(mi){mi.hidden=!a;if(a)mi.dataset.dag=a.id}const mo=$('#aIcs');if(mo){mo.hidden=!a;if(a)mo.dataset.ics=a.id}
  if(!a){el.innerHTML=`<p class="ast">Mon horaire type</p><p class="muted" style="margin:0;font-size:13px">Ce compte n'est relié à aucun agent. ${canA?'Indique cet e-mail dans Paramètres → Agents → « E-mail du compte ».':'Demande à l\'administrateur de le relier.'}</p>`;return}
  const L=(a.hor||[]).slice().sort((x,y)=>x.du<y.du?-1:1);
  const cur=L.filter(h=>h.du<=TODAY).pop()||L[0],next=L.find(h=>h.du>TODAY&&h!==cur);
  const half=(h,k)=>{const v=h?.[k];const t=(k.endsWith('M')?'Matin':'Après-midi')+' : '+(v==='I'?'inactif (temps partiel)':v?v:'lieu habituel ('+a.lieu+')');
    return `<span class="hh ${v==='I'?'hi':v?'hl':'hn'}" title="${esc(t)}"${v&&v!=='I'?` style="background:${lieuBg(v)}"`:''}>${dji(k.slice(-1),12)}<em>${v==='I'?'—':v?esc(v):esc(a.lieu)}</em></span>`};
  const DN=['Lun','Mar','Mer','Jeu','Ven'];
  const strip=h=>`<div class="hstrip">${[1,2,3,4,5].map(d=>`<div class="hday"><b>${DN[d-1]}</b>${half(h,d+'M')}${half(h,d+'A')}</div>`).join('')}</div>`;
  const used=cur?Object.values(cur.h||{}):[];
  el.innerHTML=`<p class="ast">Mon horaire type <span>${esc(a.nom)}</span></p>`+
    (cur?strip(cur.h)+`<p class="hleg"><span><i class="hn"></i>${esc(a.lieu)} = lieu habituel</span>${used.some(x=>x&&x!=='I')?'<span><i class="hl"></i>autre lieu (TAD…)</span>':''}${used.includes('I')?'<span><i class="hi"></i>inactif</span>':''}</p><p class="hdu">Depuis le ${esc(fmt(cur.du,{day:'numeric',month:'long',year:'numeric'}))}${next?` · nouvel horaire le ${esc(fmt(next.du,{day:'numeric',month:'long'}))}`:''}</p>`
        :`<p class="muted" style="margin:0;font-size:13px">Aucun horaire type : toutes les demi-journées sont « normales » (${esc(a.lieu)}).</p>`);
}
function setView(v){
  if(me.role!=='admin')return;me.view=v;document.documentElement.dataset.vr=v;canA=v==='admin';canW=v!=='lecteur';ui.hr=null;
  const b=$('#viewBar');
  if(v==='admin'){b.hidden=true;b.innerHTML=''}
  else{b.hidden=false;b.innerHTML=`${svg('<path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/>',18)}<span><b>Aperçu : vue ${v==='lecteur'?'Lecteur':'Contributeur'}</b> — tu vois l'app comme ${v==='lecteur'?'un lecteur (consultation seule)':'un contributeur (encodage, sans paramètres)'}. Tes droits réels ne changent pas.</span><button type="button" class="btn" data-view="admin">Revenir à la vue administrateur</button>`}
  aMenu(false);acct();status();render(true);
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-view]');if(b){e.stopPropagation();setView(b.dataset.view)}},true);
function aMenu(open){const m=$('#aMenu'),c=$('#aChip');if(!m)return;if(open)horBlock();m.hidden=!open;c.setAttribute('aria-expanded',String(open))}
document.addEventListener('click',e=>{
  if(e.target.closest('#aChip')){aMenu($('#aMenu').hidden);return}
  if(e.target.closest('[data-thm]')){const k=e.target.closest('[data-thm]').dataset.thm;thm=(thm===k)?'auto':k;try{localStorage.setItem('cdm-theme',thm)}catch{}applyThm();return}
  if($('#aMenu')&&!$('#aMenu').hidden&&(!e.target.closest('#aMenu')||e.target.closest('a,#aPw,#aOut,#aMine,#aIcs,#aTour,#aKb,#aDemo')))aMenu(false);
});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.classList?.contains('sbrand'))e.target.click()});
document.addEventListener('click',e=>{const b=e.target.closest('.sbrand');if(!b)return;e.preventDefault();if(location.hash||location.search)history.pushState(null,'',location.pathname);if(typeof fDone!=='undefined')fDone=false;render(true);scrollTo(0,0)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#aMenu')&&!$('#aMenu').hidden){aMenu(false);$('#aChip').focus()}});
document.addEventListener('click',async e=>{
  const t=e.target;
  if(t.id==='sideOut'||t.closest?.('#sideOut')){$('#aOut')?$('#aOut').click():(await sb.auth.signOut(),location.replace(location.origin+location.pathname));return}
  if(t.id==='aOut'){try{sessionStorage.removeItem('cdm-demo');sessionStorage.removeItem('cdm-hello');Object.keys(localStorage).filter(k=>k.startsWith('cdm-demo-')).forEach(k=>localStorage.removeItem(k))}catch{}await sb.auth.signOut();location.replace(location.origin+location.pathname)}
  if(t.id==='aPw'){$('#pwErr').textContent='';$('#pw1').value=$('#pw2').value='';$('#pwDlg').showModal()}
  if(t.id==='pwCancel')$('#pwDlg').close();
  if(t.id==='accAdd'){const m=$('#accMail').value.trim().toLowerCase();if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m)){flash('Adresse e-mail invalide.',true);return}
    const r=await sb.from('roles').upsert({email:m,role:$('#accRole').value});if(r.error)flash('Ajout refusé : '+r.error.message,true);loadAcc()}
  if(t.dataset?.accdel){const r=await sb.from('roles').delete().eq('email',t.dataset.accdel);if(r.error)flash('Suppression refusée : '+r.error.message,true);loadAcc()}
});
document.addEventListener('change',e=>{const t=e.target;if(t.classList?.contains('accsel')){['lecteur','encodeur','admin'].forEach(k=>{t.classList.toggle('r-'+k,t.value===k);t.closest('tr.accr')?.classList.toggle('r-'+k,t.value===k)})}});
document.addEventListener('change',async e=>{const t=e.target;if(t.dataset?.acc){const r=await sb.from('roles').update({role:t.value}).eq('email',t.dataset.acc);if(r.error)flash('Changement refusé : '+r.error.message,true);loadAcc()}});
$('#pwForm').addEventListener('submit',async e=>{e.preventDefault();const a=$('#pw1').value,b=$('#pw2').value;
  if(a.length<8){$('#pwErr').textContent='8 caractères minimum.';return}if(a!==b){$('#pwErr').textContent='Les deux mots de passe ne correspondent pas.';return}
  const {error}=await sb.auth.updateUser({password:a});if(error){$('#pwErr').textContent='Échec : '+error.message;return}
  $('#pwDlg').close();flash('Mot de passe modifié.')});
async function loadAcc(){if(DEMO){const el=$('#acc');if(el)el.innerHTML='Dans l\'espace DEMO, les accès ne se gèrent pas : quitte la démo pour donner ou retirer un accès.';return}
  const el=$('#acc');if(!el||!sb)return;
  const r=await sb.from('roles').select('email,role').order('email');
  if(r.error){el.textContent='Liste des accès illisible.';return}
  let own='';try{const o=await sb.rpc('app_owner');own=String(o?.data||'').toLowerCase()}catch{}
  const isOwn=x=>own&&x.email.toLowerCase()===own,meOwn=own&&String(me.email).toLowerCase()===own,lock=x=>!canA||x.email===me.email||(isOwn(x)&&!meOwn);
  const opt=v=>Object.entries(ROLES).map(([k,t])=>`<option value="${k}" ${k===v?'selected':''}>${t}</option>`).join('');
  el.innerHTML=`<div class="wrap" style="max-height:none"><table class="t pt"><thead><tr><th>E-mail</th><th>Rôle</th><th></th></tr></thead><tbody>${r.data.map(x=>`<tr class="accr r-${esc(x.role)}"><td>${esc(x.email)}${isOwn(x)?' <span class="accown" title="Ne peut être modifiée ou retirée par aucun autre administrateur">★ Administratrice principale</span>':''}</td><td><select class="accsel r-${esc(x.role)}" data-acc="${esc(x.email)}" ${lock(x)?'disabled':''}>${opt(x.role)}</select></td><td>${!lock(x)?`<button class="btn" data-accdel="${esc(x.email)}">Retirer</button>`:isOwn(x)&&x.email!==me.email?'<span class="muted" style="font-size:12px">protégée</span>':''}</td></tr>`).join('')}
  ${canA?`<tr><td><input id="accMail" type="email" placeholder="prenom.nom@cdmetiers.be"></td><td><select id="accRole" class="accsel r-lecteur">${opt('lecteur')}</select></td><td><button class="btn pri" id="accAdd">Ajouter</button></td></tr>`:''}</tbody></table></div>
  <fieldset class="dval"><legend>Valideurs des demandes d'absence</legend>${r.data.filter(x=>x.role==='admin').map(x=>`<label><input type="checkbox" data-valck="${esc(x.email)}" ${valList(draft||cfg).includes(x.email.toLowerCase())?'checked':''} ${canA&&draft?'':'disabled'}> ${esc(x.email)}</label>`).join('')}<small class="muted">Seuls les administrateurs cochés voient « Demandes à valider » (aucun coché = tous). Enregistre les paramètres après le choix.</small></fieldset>`;
}
const RT={lost:false,t:0};
function mkShim(){
  const snap=(id,data)=>({id,exists:!!data,data:()=>data||undefined,metadata:{fromCache:false,hasPendingWrites:false}});
  const E=e=>({code:e?.code==='42501'||/row-level|permission/i.test(e?.message||'')?'invalid_argument':'unavailable',message:e?.message||String(e)});
  const chk=r=>{if(r.error)throw E(r.error);return r.data};
  const cfgSubs=[];const P={rows:new Map(),subs:[],range:null};
  const emit=()=>{const [lo,hi]=P.range||['','~'];const docs=[...P.rows.values()].filter(r=>r.mois>=lo&&r.mois<=hi).map(r=>snap(r.id,{agent:r.agent,mois:r.mois,cells:r.cells||{}}));P.subs.forEach(f=>f({docs,size:docs.length,empty:!docs.length,metadata:{fromCache:false}}))};
  const cfgDoc={
    onSnapshot(next,onErr){cfgSubs.push(next);sb.from('config').select('data').eq('id','main').maybeSingle().then(r=>r.error?onErr?.(E(r.error)):next(snap('main',r.data?.data||null)));return()=>{}},
    async set(d){chk(await sb.from('config').upsert({id:'main',data:d,updated_at:new Date().toISOString()}));cfgSubs.forEach(f=>f(snap('main',d)))}
  };
  const pdoc=id=>({
    async set(d){const row={id,agent:d.agent,mois:d.mois,cells:d.cells||{}};chk(await sb.from('planning').upsert({...row,updated_at:new Date().toISOString()}));P.rows.set(id,row);emit()},
    async update(d){const [ym,ag]=id.split('~');const r=chk(await sb.rpc('set_cells',{p_id:id,p_agent:ag,p_mois:ym,p_patch:d.cells||{}}));const row=Array.isArray(r)?r[0]:r;if(row)P.rows.set(id,row);emit()},
    async delete(){chk(await sb.from('planning').delete().eq('id',id));P.rows.delete(id);emit()}
  });
  const q=fl=>({
    where:(f,o,v)=>q([...fl,[f,o,v]]),
    async get(){let x=sb.from('planning').select('id,agent,mois,cells');for(const [f,o,v] of fl)x=o==='>='?x.gte(f,v):x.lte(f,v);const docs=chk(await x.order('id').range(0,4999)).map(r=>snap(r.id,r));return{docs,size:docs.length,empty:!docs.length,metadata:{fromCache:false}}},
    onSnapshot(next,onErr){P.range=[fl.find(x=>x[1]==='>=')?.[2]||'',fl.find(x=>x[1]==='<=')?.[2]||'~'];P.subs=[next];
      this.get().then(s=>{P.rows=new Map(s.docs.map(d=>[d.id,{id:d.id,...d.data()}]));emit()},e=>onErr?.(e));return()=>{P.subs=[]}},
    doc:pdoc
  });
  sb.channel('planning-cdm')
    .on('postgres_changes',{event:'*',schema:'public',table:'planning'},p=>{if(p.eventType==='DELETE')P.rows.delete(p.old?.id);else if(p.new?.id)P.rows.set(p.new.id,p.new);emit()})
    .on('postgres_changes',{event:'*',schema:'public',table:'config'},p=>{if(p.new?.data)cfgSubs.forEach(f=>f(snap('main',p.new.data)))})
    .subscribe(st=>{
      if(st==='SUBSCRIBED'){if(RT.lost){RT.lost=false;alertHide('rt');alertShow('ok','Connexion en direct rétablie.',{auto:4000,kind:'ok'});resync()}return}
      if(st==='CHANNEL_ERROR'||st==='TIMED_OUT'||st==='CLOSED'){if(!RT.lost&&loggedIn){RT.lost=true;clearTimeout(RT.t);RT.t=setTimeout(()=>{if(RT.lost)alertShow('rt','Connexion en direct au serveur interrompue : les changements des collègues n\'apparaissent plus automatiquement. Nouvelle tentative en cours…',{reload:true})},8000)}}
    });
  const resyncFn=async()=>{try{const r=await sb.from('config').select('data').eq('id','main').maybeSingle();if(!r.error&&r.data?.data)cfgSubs.forEach(f=>f(snap('main',r.data.data)));
      if(P.subs.length){const [lo,hi]=P.range||['','~'];const x=chk(await sb.from('planning').select('id,agent,mois,cells').gte('mois',lo).lte('mois',hi).order('id').range(0,4999));P.rows=new Map(x.map(r=>[r.id,r]));emit()}
    }catch(e){alertShow('net','Le serveur ne répond pas : '+humanErr(e?.message||'erreur')+'.',{reload:true})}};
  return{doc:p=>cfgDoc,collection:()=>q([]),resync:resyncFn};
}

/* ---------- espace DEMO : tout reste dans ce navigateur, rien n'est écrit sur le serveur ---------- */
let DEMO=false;try{DEMO=sessionStorage.getItem('cdm-demo')==='1'}catch{}
const DKC=()=>'cdm-demo-cfg:'+(me.email||''),DKP=()=>'cdm-demo-plan:'+(me.email||'');
const dGet=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch{return null}};
function dPut(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch{flash('Démo : la mémoire du navigateur est pleine. Utilise « Recommencer la démo ».',true);return false}}
/* planning d'exemple : activités tirées au sort parmi les favoris attribués, quelques congés */
function demoSeed(c){const out={},y=+c.annee,fer=new Set((c.feries||[]).map(f=>f.date)),abs=new Set((c.absences||[]).map(a=>a.nom));
  const act=new Set((c.codes||[]).filter(x=>x.actif!==false).map(x=>x.code));const fav=(Array.isArray(c.favoris)&&c.favoris.length?c.favoris:FAV_DEF).filter(x=>act.has(x));
  const pool=fav.length?fav:[...act].slice(0,12),conge=abs.has('Congé')?'Congé':[...abs][0];
  const t=TODAY.slice(0,4)===String(y)?+TODAY.slice(5,7):1,months=[t,Math.min(12,t+1)].filter((v,i,a)=>a.indexOf(v)===i);let rnd=7;const R=()=>{rnd=(rnd*9301+49297)%233280;return rnd/233280};
  for(const a of (c.agents||[]).filter(a=>a.actif!==false)){const ok=pool.filter(x=>!(a.no||[]).includes(x));if(!ok.length)continue;
    for(const m of months){const ym=y+'-'+String(m).padStart(2,'0'),n=new Date(y,m,0).getDate(),cells={};
      for(let d=1;d<=n;d++){const ds=ym+'-'+String(d).padStart(2,'0'),w=new Date(y,m-1,d).getDay();if(w===0||w===6||fer.has(ds))continue;
        if(conge&&R()<.05){for(const dj of ['M','A'])cells[String(d).padStart(2,'0')+dj]={l:'',a:[[conge,'']],x:0};continue}
        for(const dj of ['M','A']){if(R()<.3)continue;const r=[[ok[Math.floor(R()*ok.length)],'']];if(R()<.2){const b=ok[Math.floor(R()*ok.length)];if(b!==r[0][0])r.push([b,''])}cells[String(d).padStart(2,'0')+dj]={l:'',a:r,x:0}}}
      out[ym+'~'+a.id]={id:ym+'~'+a.id,agent:a.id,mois:ym,cells}}}
  return out}
function mkDemo(){
  const snap=(id,data)=>({id,exists:!!data,data:()=>data||undefined,metadata:{fromCache:false,hasPendingWrites:false}});
  const cfgSubs=[],P={subs:[],range:null};let rows=null;
  const load=()=>{if(!rows){const c=dGet(DKC());rows=dGet(DKP());if(!rows&&c){rows=demoSeed(c);dPut(DKP(),rows)}rows=rows||{}}return rows};
  const emit=()=>{const [lo,hi]=P.range||['','~'];const docs=Object.values(load()).filter(r=>r.mois>=lo&&r.mois<=hi).map(r=>snap(r.id,{agent:r.agent,mois:r.mois,cells:r.cells||{}}));P.subs.forEach(f=>f({docs,size:docs.length,empty:!docs.length,metadata:{fromCache:false}}))};
  const save=()=>{dPut(DKP(),rows);emit()};
  const cfgDoc={
    onSnapshot(next){cfgSubs.push(next);const c=dGet(DKC());if(c){setTimeout(()=>next(snap('main',c)),0)}
      else sb.from('config').select('data').eq('id','main').maybeSingle().then(r=>{const d=r.data?.data||null;if(d)dPut(DKC(),d);next(snap('main',d))});return()=>{}},
    async set(d){dPut(DKC(),d);cfgSubs.forEach(f=>f(snap('main',d)))}};
  const pdoc=id=>({
    async set(d){load()[id]={id,agent:d.agent,mois:d.mois,cells:d.cells||{}};save()},
    async update(d){const R=load(),[ym,ag]=id.split('~'),row=R[id]||(R[id]={id,agent:ag,mois:ym,cells:{}});for(const [k,v] of Object.entries(d.cells||{})){if(v==null)delete row.cells[k];else row.cells[k]=v}save()},
    async delete(){delete load()[id];save()}});
  const q=fl=>({where:(f,o,v)=>q([...fl,[f,o,v]]),
    async get(){const [lo,hi]=[fl.find(x=>x[1]==='>=')?.[2]||'',fl.find(x=>x[1]==='<=')?.[2]||'~'];const docs=Object.values(load()).filter(r=>r.mois>=lo&&r.mois<=hi).map(r=>snap(r.id,{agent:r.agent,mois:r.mois,cells:r.cells}));return{docs,size:docs.length,empty:!docs.length,metadata:{fromCache:false}}},
    onSnapshot(next){P.range=[fl.find(x=>x[1]==='>=')?.[2]||'',fl.find(x=>x[1]==='<=')?.[2]||'~'];P.subs=[next];setTimeout(emit,0);return()=>{P.subs=[]}},
    doc:pdoc});
  return{doc:()=>cfgDoc,collection:()=>q([]),resync:async()=>{}}}
function demoGo(){history.replaceState(null,'',location.pathname+'#majournee');location.reload()}
function demoEnter(){if(cfg&&!dGet(DKC()))dPut(DKC(),cfg);try{sessionStorage.setItem('cdm-demo','1')}catch{}demoGo()}
function demoLeave(){try{sessionStorage.removeItem('cdm-demo')}catch{}demoGo()}
async function demoReset(){if(!await askOk('Recommencer la démo ?','Tous tes essais dans l\'espace DEMO seront effacés et remplacés par un planning d\'exemple neuf, avec les paramètres actuels du vrai planning. Le vrai planning n\'est pas touché.','Recommencer'))return;
  try{localStorage.removeItem(DKP());localStorage.removeItem(DKC())}catch{}const r=await sb.from('config').select('data').eq('id','main').maybeSingle();if(r.data?.data)dPut(DKC(),r.data.data);location.reload()}
function demoBar(){if(!DEMO||$('#demoBar'))return;const b=document.createElement('div');b.id='demoBar';b.className='demobar';b.setAttribute('role','status');
  b.innerHTML=`<span class="dmt"><b>ESPACE DEMO</b><span class="dml"> · entraînement : rien n'est enregistré dans le vrai planning, les collègues ne voient pas tes essais.</span></span><span class="dma"><button type="button" class="btn sm" id="dmReset">Recommencer<span class="dml"> la démo</span></button><button type="button" class="btn sm pri" id="dmLeave">Quitter<span class="dml"> la démo</span></button></span>`;
  $('#view').before(b);document.body.classList.add('isdemo');
  const tag=()=>{const t=document.createElement('span');t.className='demotag';t.textContent='DEMO';t.setAttribute('aria-label','Espace DEMO');return t};
  $('#pgTitle')?.after(tag());const sb2=document.querySelector('.sbrand');if(sb2)sb2.append(tag());
  const wm=document.createElement('div');wm.className='demowm';wm.setAttribute('aria-hidden','true');document.body.append(wm);
  const bn=document.createElement('div');bn.className='demobot';bn.setAttribute('aria-hidden','true');bn.textContent='DEMO · entraînement';document.body.append(bn);
  const fix=()=>{if(!document.title.startsWith('DEMO'))document.title='DEMO · '+document.title};fix();new MutationObserver(fix).observe(document.querySelector('title'),{childList:true})}
document.addEventListener('click',e=>{if(e.target.closest?.('#dmLeave'))demoLeave();else if(e.target.closest?.('#dmReset'))demoReset();else if(e.target.closest?.('#aDemo'))DEMO?demoLeave():demoEnter()});


/* ---------- export Outlook (.ics) ---------- */
const ICS_TZ=['BEGIN:VTIMEZONE','TZID:Europe/Brussels','BEGIN:DAYLIGHT','TZOFFSETFROM:+0100','TZOFFSETTO:+0200','TZNAME:CEST','DTSTART:19700329T020000','RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU','END:DAYLIGHT','BEGIN:STANDARD','TZOFFSETFROM:+0200','TZOFFSETTO:+0100','TZNAME:CET','DTSTART:19701025T030000','RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU','END:STANDARD','END:VTIMEZONE'];
const icsEsc=t=>String(t).replace(/\\/g,'\\\\').replace(/;/g,'\;').replace(/,/g,'\\,').replace(/\r?\n/g,'\\n');
function icsFold(line){const enc=new TextEncoder();if(enc.encode(line).length<=74)return line;const out=[];let cur='',n=0,lim=74;
  for(const ch of line){const b=enc.encode(ch).length;if(n+b>lim){out.push(cur);cur=' ';n=1;lim=74}cur+=ch;n+=b}out.push(cur);return out.join('\r\n')}
const icsSlug=t=>String(t).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^A-Za-z0-9]+/g,'-').replace(/^-|-$/g,'');
function icsHalf(id,s,dj,o){
  const e=eff(id,s,dj),a=e.a;if(!a)return null;
  if(e.ab){if(!o.abs||!e.x[0])return null;const c=e.x[0].code;return {t:c,loc:'',d:[c+(e.x[0].info?' — '+e.x[0].info:'')],busy:'OOF'}}
  if(!e.x.length&&(e.pI||!o.lieu||!e.lieu||e.lieu===a.lieu))return null;
  const other=e.lieu&&e.lieu!==a.lieu;
  const G=grpX(e.x);
  const t=(other?(G.length?'['+e.lieu+'] ':e.lieu):'')+G.map(g=>g.code+(g.n>1?' ×'+g.n:'')).join(' + ');
  const d=e.x.map(z=>{const i=info(z.code);return z.code+(i&&i.lib&&i.lib!==z.code?' — '+i.lib:'')+(z.info?' ('+z.info+')':'')});
  if(e.lieu)d.push('Lieu : '+e.lieu);
  return {t,loc:e.lieu||'',d,busy:/^tad$/i.test(e.lieu)?'WORKINGELSEWHERE':'BUSY'};
}
function icsBuild(id,dates,o){
  const a=AG[id],stamp=new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d+/,'');
  const L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Cite des Metiers de Charleroi//Planning equipe//FR','CALSCALE:GREGORIAN','METHOD:PUBLISH','X-WR-CALNAME:'+icsEsc('Planning CDM – '+a.nom),'X-WR-TIMEZONE:Europe/Brussels',...ICS_TZ];
  const T=(s,h)=>s.replace(/-/g,'')+'T'+h.replace(':','')+'00';let n=0;
  const ev=(s,uid,x,h1,h2)=>{n++;L.push('BEGIN:VEVENT','UID:'+uid,'DTSTAMP:'+stamp,'DTSTART;TZID=Europe/Brussels:'+T(s,h1),'DTEND;TZID=Europe/Brussels:'+T(s,h2),'SUMMARY:'+icsEsc((DEMO?'[DEMO] ':'')+x.t),...(x.loc?['LOCATION:'+icsEsc(x.loc)]:[]),'DESCRIPTION:'+icsEsc(x.d.join('\n')+'\n\nPlanning d\'équipe – Cité des Métiers de Charleroi'),'CATEGORIES:Planning CDM','TRANSP:OPAQUE','X-MICROSOFT-CDO-BUSYSTATUS:'+x.busy,'X-MICROSOFT-CDO-INTENDEDSTATUS:'+x.busy,'END:VEVENT')};
  for(const s of dates){
    if(!isWork(s))continue;const M=o.dj.includes('M')?icsHalf(id,s,'M',o):null,A=o.dj.includes('A')?icsHalf(id,s,'A',o):null,base=`cdm-${icsSlug(id)}-${s.replace(/-/g,'')}`;
    if(M&&A&&JSON.stringify(M)===JSON.stringify(A))ev(s,base+'-J@planning-cdm',M,o.m1,o.a2);
    else{if(M)ev(s,base+'-M@planning-cdm',M,o.m1,o.m2);if(A)ev(s,base+'-A@planning-cdm',A,o.a1,o.a2)}
  }
  L.push('END:VCALENDAR');return {txt:L.map(icsFold).join('\r\n')+'\r\n',n};
}
const icsS={per:'w',day:null,week:null,month:null,from:null,to:null,days:[],wd:[1,2,3,4,5],dj:'MA'};
const rangeD=(f,t)=>{const r=[];for(let s=f;s<=t;s=addD(s,1))r.push(s);return r};
function icsDates(){
  const S=icsS,y=cfg.annee,t=TODAY.slice(0,4)==String(y)?TODAY:y+'-01-01',end=y+'-12-31';
  const wdf=L=>L.filter(s=>S.wd.includes(pd(s).getDay()));
  let r,lab;
  switch(S.per){
    case 'j':r=S.day?[S.day]:[];lab=S.day?fmt(S.day,{weekday:'long',day:'numeric',month:'long'}):'';break;
    case 'w':r=S.week?wdf(rangeD(S.week,addD(S.week,4))):[];lab=S.week?'semaine du '+fmt(S.week,{day:'numeric',month:'long'}):'';break;
    case 'm':{const m=S.month||+t.slice(5,7),f=y+'-'+pad(m)+'-01';r=wdf(rangeD(f,y+'-'+pad(m)+'-'+pad(new Date(y,m,0).getDate())));lab=MOIS[m-1].toLowerCase()+' '+y;break}
    case 'd':r=S.days.slice().sort();lab=r.length+' jour(s) choisi(s)';break;
    case 'p':r=S.from&&S.to&&S.from<=S.to?wdf(rangeD(S.from,S.to)):[];lab=r.length?'du '+fmt(S.from,{day:'numeric',month:'short'})+' au '+fmt(S.to,{day:'numeric',month:'short'}):'';break;
    case '3':{const d=pd(t),e=iso(new Date(d.getFullYear(),d.getMonth()+3,0));r=wdf(rangeD(t.slice(0,8)+'01',e>end?end:e));lab='3 prochains mois';break}
    case 'y':r=wdf(rangeD(t,end));lab='jusqu\'au 31 décembre';break;
    default:r=wdf(rangeD(y+'-01-01',end));lab='année '+y;
  }
  return {dates:r,lab};
}
const icsOpt=()=>({m1:$('#icsM1').value||'08:30',m2:$('#icsM2').value||'12:00',a1:$('#icsA1').value||'13:30',a2:$('#icsA2').value||'16:00',abs:$('#icsAbs').checked,lieu:$('#icsLieu').checked,dj:icsS.dj});
function icsPanel(){
  const S=icsS,y=cfg.annee,mn=y+'-01-01',mx=y+'-12-31',el=$('#icsPx');
  $('#icsPer').value=S.per;
  el.innerHTML=S.per==='j'?`<label>Jour<input type="date" id="icsDay" min="${mn}" max="${mx}" value="${S.day||''}"></label>`
   :S.per==='w'?`<div class="icnav"><button type="button" class="btn" data-icsw="-1" aria-label="Semaine précédente">‹</button><label>Semaine du<input type="date" id="icsWeek" data-dpm="w" min="${mn}" max="${mx}" value="${S.week||''}"></label><button type="button" class="btn" data-icsw="1" aria-label="Semaine suivante">›</button></div>`
   :S.per==='m'?`<label>Mois<select id="icsMonth">${MOIS.map((m,i)=>`<option value="${i+1}" ${S.month===i+1?'selected':''}>${m} ${y}</option>`).join('')}</select></label>`
   :S.per==='p'?`<div class="icg"><label>Du<input type="date" id="icsFrom" data-rng="s" min="${mn}" max="${mx}" value="${S.from||''}"></label><label>Au<input type="date" id="icsTo" data-rng="e" min="${mn}" max="${mx}" value="${S.to||''}"></label></div>`
   :S.per==='d'?`<div class="icnav"><label>Ajouter un jour<input type="date" id="icsAddD" min="${mn}" max="${mx}"></label></div><div class="icdays">${S.days.length?S.days.slice().sort().map(d=>`<span class="icday">${esc(fmt(d,{weekday:'short',day:'numeric',month:'short'}))}<button type="button" data-icsrm="${d}" aria-label="Retirer">×</button></span>`).join(''):'<span class="muted" style="font-size:13px">Choisis une date : elle s\'ajoute à la liste. Ajoutes-en autant que nécessaire.</span>'}</div>`:'';
  $('#icsWdR').hidden=['j','d'].includes(S.per);
  $('#icsWdR .icwd').innerHTML=['Lun','Mar','Mer','Jeu','Ven'].map((d,i)=>`<button type="button" data-icswd="${i+1}" class="${S.wd.includes(i+1)?'on':''}" aria-pressed="${S.wd.includes(i+1)}">${d}</button>`).join('');
  document.querySelectorAll('[data-icsdj]').forEach(b=>b.classList.toggle('on',b.dataset.icsdj===S.dj));
  icsPreview();
}
function icsPreview(){
  const id=$('#icsAg').value,{dates,lab}=icsDates(),pv=$('#icsPrev');$('#icsMsg').textContent='';
  if(!id||!dates.length){pv.innerHTML='<span class="muted">Choisis une période.</span>';$('#icsGo').disabled=true;return}
  const r=icsBuild(id,dates,icsOpt());
  pv.innerHTML=`<b>${r.n}</b> rendez-vous · ${esc(lab)}${dates.filter(isWork).length<dates.length?` <span class="muted">(week-ends et jours fériés ignorés)</span>`:''}`;$('#icsGo').disabled=!r.n;
}
function icsOpen(id){
  const sel=$('#icsAg');sel.innerHTML=agents().map(x=>`<option value="${esc(x.id)}">${esc(x.nom)}</option>`).join('');
  sel.value=id&&AG[id]?id:(myAgent()?.id||agents()[0]?.id||'');
  try{const o=JSON.parse(localStorage.getItem('cdm-ics')||'{}');['M1','M2','A1','A2'].forEach(k=>{if(o[k])$('#ics'+k).value=o[k]})}catch{}
  const S=icsS,d=TODAY.slice(0,4)==String(cfg.annee)?TODAY:defDay();
  if(route==='agenda'&&ui.ag){S.per=ui.ag.mode==='m'?'m':'w';S.week=ui.ag.week||monday(d);S.month=ui.ag.month||+d.slice(5,7)}
  else{S.per='w';S.week=monday(d);S.month=+d.slice(5,7)}
  S.day=d;S.from=d;S.to=addD(d,13);
  icsPanel();$('#icsDlg').showModal();
}
document.addEventListener('change',e=>{
  const t=e.target,S=icsS;if(!t.closest?.('#icsDlg'))return;
  if(t.id==='icsPer'){S.per=t.value;return icsPanel()}
  if(t.id==='icsDay')S.day=t.value||null;
  if(t.id==='icsWeek'&&t.value){S.week=monday(t.value);t.value=S.week}
  if(t.id==='icsMonth')S.month=+t.value;
  if(t.id==='icsFrom')S.from=t.value||null;if(t.id==='icsTo')S.to=t.value||null;
  if(t.id==='icsAddD'&&t.value){if(!S.days.includes(t.value))S.days.push(t.value);return icsPanel()}
  icsPreview();
});
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-ics]');if(b){e.preventDefault();icsOpen(b.dataset.ics);return}
  if(!e.target.closest('#icsDlg'))return;const S=icsS;
  const w=e.target.closest('[data-icsw]');if(w){S.week=addD(S.week||monday(TODAY),7*+w.dataset.icsw);return icsPanel()}
  const rm=e.target.closest('[data-icsrm]');if(rm){S.days=S.days.filter(d=>d!==rm.dataset.icsrm);return icsPanel()}
  const wd=e.target.closest('[data-icswd]');if(wd){const k=+wd.dataset.icswd;S.wd=S.wd.includes(k)?S.wd.filter(x=>x!==k):[...S.wd,k];if(!S.wd.length)S.wd=[k];return icsPanel()}
  const dj=e.target.closest('[data-icsdj]');if(dj){S.dj=dj.dataset.icsdj;return icsPanel()}
  if(e.target.id==='icsCancel'){$('#icsDlg').close();return}
  if(e.target.id==='icsGo'){
    const id=$('#icsAg').value,o=icsOpt();
    if(!(o.m1<o.m2&&o.m2<=o.a1&&o.a1<o.a2)){$('#icsMsg').textContent='Vérifie les horaires : le matin doit finir avant le début de l\'après-midi.';return}
    try{localStorage.setItem('cdm-ics',JSON.stringify({M1:o.m1,M2:o.m2,A1:o.a1,A2:o.a2}))}catch{}
    const {dates}=icsDates(),r=icsBuild(id,dates,o);
    if(!r.n){$('#icsMsg').textContent='Rien à exporter sur cette période pour cet agent.';return}
    const f=dates[0],t=dates[dates.length-1];
    const blob=new Blob([r.txt],{type:'text/calendar;charset=utf-8'}),u=URL.createObjectURL(blob),l=document.createElement('a');
    l.href=u;l.download=`${DEMO?'DEMO-':''}Planning-CDM-${icsSlug(AG[id].nom)}-${f}${t!==f?'-au-'+t:''}.ics`;document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),2000);
    $('#icsMsg').innerHTML=`<b style="color:var(--ink)">Fichier téléchargé.</b> Ouvre « Comment l'ajouter dans Outlook ? » ci-dessous.`;
    $('#icsDlg .ichelp').open=true;
  }
});
document.addEventListener('input',e=>{if(e.target.closest?.('#icsDlg')&&e.target.matches('input[type=time],input[type=checkbox],#icsAg'))icsPreview()});
document.addEventListener('change',e=>{if(e.target.matches?.('#icsAg,#icsAbs,#icsLieu,#icsDlg input[type=time]'))icsPreview()});
/* ---------- aide ---------- */
const THM=['auto','light','dark'],THL={auto:'Thème : auto',light:'Thème : clair',dark:'Thème : sombre'};
let thm='auto';try{thm=localStorage.getItem('cdm-theme')||'auto'}catch{}
const mqD=matchMedia('(prefers-color-scheme: dark)');
function applyThm(){const r=document.documentElement;if(thm==='auto')delete r.dataset.theme;else r.dataset.theme=thm;const ef=thm==='auto'?(mqD.matches?'dark':'light'):thm;
 document.querySelectorAll('[data-thm]').forEach(b=>{const on=b.dataset.thm===ef;b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on));b.title=(b.dataset.thm==='light'?'Thème clair':'Thème sombre')+(thm==='auto'&&on?' (suit l\'appareil)':on?' · cliquer à nouveau pour suivre l\'appareil':'')})}
mqD.addEventListener?.('change',()=>{if(thm==='auto')applyThm()});
applyThm();
let sideC=false;try{sideC=localStorage.getItem('cdm-side')==='c'}catch{}
document.body.classList.toggle('side-c',sideC);
$('#sideTog').addEventListener('click',()=>{sideC=!sideC;document.body.classList.toggle('side-c',sideC);const b=$('#sideTog');b.title=b.ariaLabel=sideC?'Déplier le menu':'Replier le menu';b.querySelector('.lbl').textContent=sideC?'Déplier le menu':'Replier le menu';try{localStorage.setItem('cdm-side',sideC?'c':'o')}catch{}});
$('#burger').addEventListener('click',()=>{document.body.classList.add('side-o');$('#scrim').hidden=false;$('#side nav a[aria-current]')?.focus()});
$('#scrim').addEventListener('click',()=>{document.body.classList.remove('side-o');$('#scrim').hidden=true});
matchMedia('(max-width:820px)').addEventListener('change',()=>{if(route==='equipe'||route==='aide')body()});
ui.hr=null;
const ch=(code,txt)=>`<span class="chip" style="background:${bg(code)}">${esc(txt||code)}</span>`;
const lieuEx=l=>`<span class="lieu" style="background:${lieuBg(l)}">${lieuIco(l)}${esc(l)}</span>`;
const TAGC={lecteur:'#68c8f1',encodeur:'#5fc59e',admin:'#f39008'};
const tag=r=>`<span class="tag" style="background:${TAGC[r]}">${r==='lecteur'?'Tout le monde':r==='encodeur'?'Contributeurs et administrateurs':'Administrateurs'}</span>`;
const GUIDES={lecteur:['tutos/guide-lecteur-9cd32a5bf48f.pdf','Guide Lecteur','6 pages'],encodeur:['tutos/guide-encodeur-678f826be465.pdf','Guide Contributeur','4 pages'],admin:['tutos/guide-admin-19fedf63e6bd.pdf','Guide Administrateur','4 pages']};
const VIDS=[{k:'lecteur',f:'tutos/lecteur-9b3c4ae42e76.mp4',t:'Tuto Lecteur',s:'Consulter le planning',d:'5 min 53'},{k:'encodeur',f:'tutos/encodeur-1b35a35d1a3d.mp4',t:'Tuto Contributeur',s:'Encoder et remplacer',d:'4 min 19'},{k:'admin',f:'tutos/admin-6adf3a0eea61.mp4',t:'Tuto Administrateur',s:'Régler et planifier',d:'3 min 42'}];
function vidBox(lvl){const L=VIDS.slice(0,lvl+1).reverse();
  return `<aside class="hvside" aria-labelledby="hvT"><h3 id="hvT">${svg('<rect x="2" y="5" width="15" height="14" rx="2"/><path d="M17 10l5-3v10l-5-3z"/>',20)} Tutos vidéo</h3><p class="muted">Pas à pas, commenté à voix haute (sous-titres à l'écran). Touche une vidéo pour la lancer.</p>
  ${lvl?`<p class="hvtip">${svg('<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',16)}<span>Chaque tuto ne montre que ce qui est propre à son rôle. Regarde aussi ${lvl===2?'les tutos <b>Contributeur</b> et <b>Lecteur</b> : ils expliquent l\'encodage et la consultation, que le tien ne répète pas.':'le tuto <b>Lecteur</b> : il explique la consultation (vues, Ma journée, Outlook…), que le tien ne répète pas.'}</span></p>`:''}
  ${L.map((v,i)=>`<button type="button" class="hvc" data-vid="${v.k}">${lvl?`<span class="hvtag${i?'':' mine'}">${i?'À voir aussi':'Ton tuto'}</span>`:''}<span class="hvi"><img src="${v.f.replace('.mp4','.jpg')}" alt="" loading="lazy" width="640" height="360"><span class="hvp" aria-hidden="true">${svg('<path d="M8 5v14l11-7z"/>',22)}</span><span class="hvd">${v.d}</span></span><span class="hvx"><b>${v.t}</b><small>${v.s}</small></span></button>`).join('')}
  <h3 class="hgt">${svg('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M12 18v-6M9 15l3 3 3-3"/>',20)} Guides à imprimer</h3><p class="muted">Un PDF clair, étape par étape, avec des captures d'écran.</p>
  ${L.map((v,i)=>{const g=GUIDES[v.k];return `<a class="hgd" href="${g[0]}" download="${g[1].replace(/ /g,'_')}_Planning_CDM.pdf" target="_blank" rel="noopener">${svg('<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',18)}<span><b>${g[1]}</b><small>PDF · ${g[2]}${lvl&&i?' · à lire aussi':''}</small></span></a>`}).join('')}</aside>`}
function vidOpen(k){const v=VIDS.find(x=>x.k===k);if(!v)return;let d=document.getElementById('vidDlg');
  if(!d){d=document.createElement('dialog');d.id='vidDlg';d.className='viddlg';d.setAttribute('aria-labelledby','vidT');document.body.append(d);
    d.addEventListener('close',()=>{const x=d.querySelector('video');if(x){x.pause();x.removeAttribute('src');x.load()}});
    d.addEventListener('click',e=>{if(e.target===d||e.target.closest('#vidX'))d.close()})}
  d.innerHTML=`<div class="vidh r-${v.k}"><h3 id="vidT">${v.t} <span class="muted">— ${v.s}</span></h3><button type="button" class="btn" id="vidX" aria-label="Fermer">✕</button></div><video controls playsinline preload="metadata" src="${v.f}"></video><p class="vidm" hidden>La vidéo n'a pas pu se charger. Vérifie ta connexion, puis réessaie.</p>`;
  const x=d.querySelector('video');x.addEventListener('error',()=>{d.querySelector('.vidm').hidden=false});
  d.showModal();x.play().catch(()=>{})}
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-vid]');if(b)vidOpen(b.dataset.vid)});
V.aide=()=>{
  const r=ui.hr||me.view||me.role||'lecteur',lvl={lecteur:0,encodeur:1,admin:2}[r];
  const anyAct=(cfg.codes||[])[0]?.code||'ACC',ent=(cfg.codes||[]).find(c=>CODE[c.code]?.grp==='E')?.code||'EI-ORI1',col=(cfg.codes||[]).find(c=>CODE[c.code]?.grp==='C')?.code||'ATELIER ORI',
        acc=(cfg.codes||[]).find(c=>CODE[c.code]?.grp==='P')?.code||'ACC',intn=(cfg.codes||[]).find(c=>CODE[c.code]?.grp==='I')?.code||'VEILLE',ab=(cfg.absences||[])[1]?.nom||'Congé',l2=(cfg.lieux||[])[0]?.nom||'TAD';
  let h=`<div class="help" style="--hc:${TAGC[r]}">
  <p class="muted" style="margin:0 0 10px">Choisis un rôle : tu vois tout ce qui le concerne, d'abord ce qui lui est propre, puis ce qu'il partage avec les autres rôles.${me.role?` Ton rôle : <b>${esc(ROLES[me.role])}</b>.`:''}</p>
  <div class="roles">${Object.entries(ROLES).map(([k,t])=>`<button class="btn r-${k}${k===r?' on':''}" data-hr="${k}" aria-pressed="${k===r}">${svg(RLI[k],16)}${t}</button>`).join('')}</div>
  <div class="hrole r-${r}">${svg(RLI[r],18)}<span><b>Aide ${r==='lecteur'?'Lecteur':r==='encodeur'?'Contributeur':'Administrateur'}</b> — ${r==='lecteur'?'consulter et lire le planning.':r==='encodeur'?'encoder le planning, et tout ce qui sert aussi aux lecteurs.':'paramétrer l\'app, gérer les accès et les sauvegardes, et tout ce qui sert aussi aux contributeurs et aux lecteurs.'}</span></div>
  <details class="news"><summary><b>Nouveautés</b> <span class="muted">— décembre 2026</span></summary><ul>
   <li><b>Icônes de lieu</b> : ${lieuIco('TAD')}maison pour le TAD, ${lieuIco('CDM')}bureau pour le CDM.</li>
   <li><b>Espace DEMO</b> pour s'entraîner sans toucher au vrai planning : menu de ton compte → « Espace DEMO ». Il est signalé partout (bandeau, étiquettes, filigrane).</li>
   <li><b>Nouvelle fenêtre d'une demi-journée</b> : plus lisible, lieux en pastilles, favoris en un clic, libellé sous chaque code.</li>
   ${lvl>=2?`<li><b>Bilan à la carte</b> : trimestre, semestre ou dates libres, plusieurs codes à la fois, les lieux (TAD…), et le détail mois par mois d'un clic.</li>`:''}
   <li><b>Tutos vidéo</b> et <b>guides PDF à imprimer</b> dans la colonne de droite de l'Aide : un tuto commenté et un guide pas à pas pour chaque rôle.</li>
   ${lvl>=1?`<li><b>Remplacements</b> : l'ancienne « Absence imprévue » a maintenant son propre écran dans le menu, plus lisible pour choisir les remplaçants.</li>`:''}
   ${lvl>=1?`<li><b>Favoris</b> : en tête de la palette et des listes de codes ; ajoute les tiens avec l'étoile ☆.</li>`:''}
   <li><b>Anniversaires</b> 🎂 et <b>rappels de l'équipe</b> dans le planning et dans « Ma journée ».</li>
   ${lvl>=2?`<li><b>Planification assistée</b> : dispatching équilibré (tirage au sort, les moins chargés d'abord), tableau d'équilibre de la charge, actions dans la colonne de droite.</li>
   <li><b>Effacer les encodages</b> d'une période (Paramètres → Sauvegarde), avec sauvegarde et confirmation.</li>
   <li><b>Favoris de l'équipe</b> à régler dans Paramètres → Activités et familles.</li>`:''}
  </ul></details>`;
  const B0=`


  <section><h3>1. Se connecter et s'installer ${tag('lecteur')}</h3>
   <ol><li>Ouvre l'adresse de l'app et entre ton <b>e-mail</b> et ton <b>mot de passe</b> (l'<b>œil</b> à droite du champ l'affiche en clair, pour vérifier ce que tu as tapé). La première fois, c'est un mot de passe provisoire donné par l'administrateur : change-le aussitôt : touche <b>tes initiales en haut à droite</b>, puis <b>« Mon mot de passe »</b>.</li>
   <li>L'app fonctionne sur ordinateur, tablette et téléphone. Tu peux l'<b>installer</b> pour l'ouvrir comme une application, avec sa propre icône : sur ordinateur (Edge ou Chrome), icône « Installer » au bout de la barre d'adresse ; sur téléphone, menu du navigateur → « Ajouter à l'écran d'accueil » (ou « Installer l'application »). Sans connexion, l'app s'ouvre mais le planning n'est pas affiché : il n'est jamais gardé sur l'appareil, par confidentialité.</li>
   <li>Le <b>menu de ton compte</b> (tes initiales en haut à droite) affiche ton <b>horaire type</b> (jour de TAD, demi-journées d'inactivité) ton <b>rôle</b> (pastille de couleur : bleu = Lecteur, vert = Contributeur, orange = Administrateur), un raccourci vers <b>Mon agenda</b>, et permet de te déconnecter.</li>
   <li>Le <b>thème</b> se change en haut à droite avec le <b>soleil</b> (clair) et la <b>lune</b> (sombre). Par défaut, l'app suit le réglage de ton appareil ; clique une seconde fois sur l'icône active pour revenir à ce mode automatique. Ton choix est retenu sur cet appareil.</li>
   <li>Le <b>menu de gauche</b> donne accès aux vues. Sur ordinateur, « Replier le menu » (en bas) le réduit à de simples icônes ; sur téléphone, il s'ouvre avec le bouton ☰ en haut à gauche.</li>
   <li>Tout est mis à jour en direct : ce qu'un collègue encode apparaît chez toi sans recharger la page.</li></ol></section>

  <section><h3>2. Lire une case du planning ${tag('lecteur')}</h3>
   <p>Une case = <b>un agent</b>, <b>un jour</b>, <b>une demi-journée</b> (matin ou après-midi). Elle peut contenir jusqu'à 4 activités.</p>
   <dl>
    <dt>La pastille</dt><dd>Le <b>code</b> de l'activité. Sa <b>couleur</b> indique la famille : ${ch(ent)} entretiens, ${ch(col)} collectif (ateliers, séances d'info, animations, événements), ${ch(acc)} accueil et permanences, ${ch(intn)} interne (réunions, formations, back-office).</dd>
    <dt>Une absence</dt><dd>Elle a sa propre couleur, par exemple ${ch(ab)}. Elle occupe toujours la première ligne.</dd>
    <dt>La pastille encadrée</dt><dd>${lieuEx(l2)} : l'agent ne travaille <b>pas à son lieu habituel</b> ce jour-là. Sans pastille de lieu, il est à son lieu habituel (en général CDM).</dd>
    <dt>Les icônes de lieu</dt><dd>${lieuIco('TAD')}<b>maison</b> = télétravail (TAD) ; ${lieuIco('CDM')}<b>bureau</b> = à la Cité des Métiers (CDM). Elles s'affichent partout où le lieu apparaît : agendas, Aujourd'hui, dispatch, fenêtre d'une case, palette et légende.</dd>
    <dt>En pointillé</dt><dd>Une pastille ou une barre en pointillé vient de l'<b>horaire type</b> de l'agent (son jour de TAD, l'inactivité d'un temps partiel) : l'app l'ajoute toute seule chaque semaine, sans que personne ne l'encode.</dd>
    <dt>La petite ligne grise</dt><dd>L'<b>info</b> : salle, partenaire, nombre de participants…</dd>
    <dt>Les colonnes grises étroites</dt><dd>Week-ends et jours fériés (survole ou touche pour voir lequel).</dd>
    <dt>Toucher ou cliquer une case</dt><dd>Affiche le détail complet : libellés, infos, lieu.</dd>
   </dl>
   <div class="tip"><b>Filtrer en un geste.</b> Touche un élément de la légende (une famille, une absence, un lieu), un élément du résumé de l'agenda, ou une pastille dans une case (puis « Filtrer sur… ») : seules les cases concernées restent en évidence (cadre orange), les autres s'estompent, et seuls les agents concernés restent affichés. Le filtre suit d'une vue à l'autre ; « Effacer le filtre » le retire.</div>
   <div class="ex">${legend().replace('class="legend"','class="legend" style="margin:0"')}</div></section>

  <section><h3>3. Les vues ${tag('lecteur')}</h3>
   <dl>
    <dt>Aujourd'hui</dt><dd>Qui est là le matin et l'après-midi, où, et sur quoi. Dans la colonne de droite : nombre de présents (matin, après-midi), d'agents <b>en TAD</b> (avec le détail matin · après-midi), d'absents (au moins une demi-journée), d'agents en inactivité (temps partiel) et d'agents sans encodage. <b>Touche un chiffre</b> pour n'afficher que ces agents ; « Tout afficher » revient à toute l'équipe. Les flèches ‹ › passent au jour ouvré précédent ou suivant.</dd>
    <dt>Agenda par agent</dt><dd>Le récapitulatif d'<b>une seule personne</b>, comme un agenda : par <b>semaine</b> (une carte par jour, matin et après-midi, avec le lieu, chaque activité en toutes lettres et ses infos) ou par <b>mois</b> (un calendrier ; touche un jour pour ouvrir sa semaine). En haut, un résumé : jours de TAD, nombre d'activités par famille, absences, inactivité. Il s'ouvre sur ton propre agenda ; « Imprimer » donne une version papier.</dd>
    <dt>Accueil · dispatch</dt><dd>La vue de l'accueil pour le jour choisi, matin et après-midi côte à côte (la demi-journée en cours est entourée en bleu). En haut : qui est <b>au CDM</b>, <b>en TAD</b>, ailleurs ou absent. Ensuite, par blocs : qui est en <b>permanence téléphonique</b> (codes TEL…, pour transférer les appels), en <b>MITI</b> (MITI accueil, conseil, courrier, réserve), en <b>back-office</b> (disponible pour traiter les e-mails), à l'accueil ou en permanence sur place, et qui est occupé (entretiens, ateliers, réunions). Dans chaque bloc, les agents au CDM sont listés avant ceux en TAD. Touche un nom pour ouvrir son agenda.</dd>
    <dt>Agenda de l'équipe</dt><dd>Toute l'équipe, au choix par <b>Semaine</b> ou par <b>Mois</b> (boutons en haut), avec un résumé de la période (jours de TAD, activités par famille, absences, inactivité, en jours cumulés pour les agents affichés).</dd>
    <dt>· en Semaine</dt><dd>La grille du lundi au vendredi. <b>Sur téléphone</b>, choisis le jour avec les boutons en haut. Le menu « Agents » permet de n'afficher qu'une ou plusieurs personnes : « <b>Tous</b> » est coché par défaut ; coche les personnes voulues, puis <b>Valider</b>. Recoche « Tous » pour revoir toute l'équipe.</dd>
    <dt>· en Mois</dt><dd>Tout le mois d'un coup d'œil (touche une date pour ouvrir sa semaine) : <b>M</b> = matin, <b>AM</b> = après-midi. Chaque case montre la première activité ; <b>+1</b>, <b>+2</b> signale d'autres activités. Une fine barre de couleur au-dessus = lieu inhabituel. Fais défiler de gauche à droite ; les noms restent visibles.</dd>
    <dt>Tableau de bord</dt><dd>Les chiffres de l'équipe, d'un agent ou de plusieurs agents cochés ensemble, sur l'année ou un mois (voir point 4).</dd>
    <dt>Bilan</dt><dd><b>Bilan à la carte</b> (administrateurs) : choisis la <b>période</b> (mois, trimestre, semestre, année ou « du … au … »), <b>quoi</b> compter (une famille, les absences, les lieux ou une sélection de codes) et les <b>agents</b>. Tu obtiens un tableau codes × agents (ou l'inverse) avec les totaux ; touche une ligne pour la détailler mois par mois. Les activités sont comptées en nombre, les absences et les lieux en jours. « Copier pour Excel » colle le tableau dans Excel. Un contributeur voit le total de l'équipe et ses propres chiffres.</dd>
   </dl></section>

  <section><h3>Ma journée ${tag('lecteur')}</h3>
   <p>C'est la page d'accueil quand ton compte est relié à un agent : où tu es et ce que tu fais le <b>matin</b> et l'<b>après-midi</b>, avec qui (même activité), le <b>jour suivant</b> et <b>ta semaine</b> en un coup d'œil (touche un jour pour l'afficher). Boutons <b>Mon agenda</b> et <b>Outlook</b> en haut. Plus bas : « <b>Avec moi</b> » (pour le jour affiché, matin et après-midi : qui fait la même activité que toi, qui est au même endroit, et qui est absent) et « <b>À venir</b> » (tes ateliers, événements et absences des 6 prochaines semaines ; touche une ligne pour ouvrir ce jour).</p>
   <p><b>Ce qui a changé</b> : quand un collègue modifie ton planning, un encadré orange « Depuis ta dernière visite » montre avant → après. Dans les agendas, un <b>point orange</b> marque les demi-journées modifiées par d'autres. « <b>J'ai vu</b> » efface ces repères.</p></section>
  <section><h3>Recherche, raccourcis et affichage ${tag('lecteur')}</h3>
   <ul><li><b>Rechercher</b> (en haut, ou <kbd>Ctrl</kbd>+<kbd>K</kbd>) : tape un nom, un code (TEL, EI-ORI1…), un lieu ou une date (« 12 mars », « demain », « jeudi ») puis Entrée.</li>
   <li><b>Clavier</b> : <kbd>←</kbd> <kbd>→</kbd> pour le jour, la semaine ou le mois précédent/suivant, <kbd>T</kbd> pour revenir à aujourd'hui, <kbd>?</kbd> pour la liste des raccourcis.</li>
   <li><b>Téléphone</b> : la barre du bas donne accès à Ma journée, Aujourd'hui, l'Équipe et le Dispatch ; glisse le doigt vers la gauche ou la droite pour changer de jour.</li>
   <li><b>Menu de ton compte → Affichage</b> : densité <b>Confortable</b> ou <b>Compact</b>, <b>taille</b> du texte (A− / A+), et la page d'ouverture (<b>Ma journée</b> ou la <b>dernière page</b> consultée). L'app retient aussi tes filtres d'agents, le mode semaine/mois et les blocs ouverts.</li>
   <li><b>Anniversaires</b> 🎂 : le jour de l'anniversaire d'un collègue, un gâteau apparaît à côté de son nom dans le planning, et un bandeau le rappelle à l'équipe à la connexion. L'agent lui-même reçoit un petit message de fête. Seuls le jour et le mois sont gardés, et seulement si l'agent est d'accord.</li>
   <li><b>Rappels de l'équipe</b> (administrateur) : Paramètres → « Rappels de l'équipe » pour les anniversaires ou dates importantes de personnes hors planning (responsable, partenaires…). Le jour venu, ou 1, 3 ou 5 jours ouvrés avant, un bandeau le rappelle à tous et il apparaît dans « Ma journée ». Si la date tombe un week-end ou un jour férié, choisis de le rappeler le jour ouvré d'avant, celui d'après, ou le jour même.</li>
   <li><b>Texte coupé (…)</b> : survole-le avec la souris (ou garde le doigt dessus) pour lire le texte en entier.</li>
   <li><b>Messages en haut de l'écran</b> : un bandeau prévient si la connexion Internet est coupée, si le serveur ne répond pas ou si la mise à jour en direct est interrompue. Dès que tout revient, l'app se remet à jour toute seule ; sinon, « Recharger ».</li>
   <li><b>Panneau de droite</b> : sur Aujourd'hui, l'Agenda de l'équipe, l'Agenda par agent et le Tableau de bord, les chiffres, le résumé et la légende sont rangés dans une colonne à droite, pour garder le planning en face. Le résumé et la légende (Activités, Absences, Lieux) sont en accordéons : touche un titre pour le déplier ou le replier ; l'app s'en souvient. « Masquer » replie toute la colonne (pour élargir le planning). Sur l'Agenda de l'équipe, elle est repliée par défaut : touche la bande « Résumé et légende » pour l'ouvrir ; la flèche la rouvre. Sur un écran étroit, ces éléments repassent au-dessus.</li>
   <li><b>Choisir une date</b> : partout dans l'app, le bouton avec le petit calendrier (entre ‹ et ›) et chaque champ de date ouvrent le même sélecteur : raccourcis en haut (Aujourd'hui, Cette semaine, Mois prochain…), saisie au clavier (Du / Au), calendrier avec mois et année, puis « Appliquer ». Les flèches ‹ › font toujours avancer ou reculer d'un pas. À côté, le bouton « <b>Aujourd'hui</b> » ramène à la date du jour (touche <kbd>T</kbd>) ; il devient une coche verte quand tu y es déjà. Si la date du jour n'est pas dans l'année du planning, il indique la date du jour et « planning <i>année</i> ».</li>
   <li><b>Revenir au départ</b> : clique sur le <b>logo de la Cité des Métiers</b> en haut du menu : l'app revient à sa page d'ouverture, avec l'adresse de base (sans « #… »). La <b>déconnexion</b> ramène aussi à l'adresse de base.</li>
   <li><b>Visite guidée</b> : elle s'affiche à la première connexion ; revois-la depuis le menu de ton compte.</li></ul></section>
  <section><h3>Couverture des permanences ${tag('lecteur')}</h3>
   <p>Dans le <b>dispatch</b> et l'<b>Agenda de l'équipe</b> (encadré « Couverture des permanences »), une pastille indique s'il y a assez de monde au téléphone, en MITI, à l'accueil ou en back-office : <span class="cv cv-ok">2/2</span> assez, <span class="cv cv-mid">1/2</span> en dessous du minimum, <span class="cv cv-ko">0/2</span> personne. Touche une pastille de l'agenda pour ouvrir le dispatch de ce jour.</p></section>
  <section><h3>Ajouter mon planning dans Outlook ${tag('lecteur')}</h3>
   <ol><li>Menu de ton compte → <b>Mon planning dans Outlook</b> (ou bouton <b>Outlook</b> dans l'Agenda par agent).</li>
   <li>Choisis la <b>période</b> : un jour, une semaine, un mois, des jours choisis un à un, une période « du … au … », ou plus long. Tu peux garder seulement certains <b>jours de la semaine</b> (ex. les mardis) et seulement le <b>matin</b> ou l'<b>après-midi</b>. Le nombre de rendez-vous s'affiche avant le téléchargement. Vérifie les <b>horaires</b> du matin et de l'après-midi (l'app les retient), puis <b>Télécharger le fichier .ics</b>.</li>
   <li>Dans <b>Outlook sur le web / nouvel Outlook</b> : Calendrier → Ajouter un calendrier → Charger à partir d'un fichier. Dans <b>Outlook classique</b> : Fichier → Ouvrir et exporter → Importer/Exporter → fichier iCalendar → « Ouvrir en tant que nouveau calendrier ».</li></ol>
   <p>Chaque demi-journée devient un rendez-vous : le code et son libellé, le lieu, les infos. Une journée identique matin et après-midi devient un seul rendez-vous. Les absences apparaissent « Absent(e) », le TAD « Travaille ailleurs ». Les jours d'inactivité d'un temps partiel ne sont pas exportés.</p>
   <div class="warn">Le fichier est une <b>photo</b> du planning au moment du téléchargement : il ne se met pas à jour tout seul. Importe-le dans un calendrier séparé ; si le planning change, supprime ce calendrier et importe un nouveau fichier.</div></section>
  <section><h3>4. Comprendre les chiffres ${tag('lecteur')}</h3>
   <p><b>Tableau de bord</b> : en haut, quatre vignettes (<b>Objectifs par famille</b>, <b>Mois par mois</b>, <b>Comparer les agents</b> — administrateurs —, <b>Détail par code</b>) ; touches-en une pour afficher son analyse juste en dessous, une seule à la fois. Les chiffres clés sont dans la colonne de droite : touches-en un pour son détail. Dans « Mois par mois », touche un mois pour filtrer tout le tableau de bord sur ce mois ; dans « Objectifs par famille », touche une famille pour voir le détail de ses codes.</p>
   <p class="note" style="margin:0 0 8px"><b>Confidentialité</b> : dans le Tableau de bord et le Bilan, chacun voit <b>les chiffres de toute l'équipe</b> et <b>ses propres chiffres</b> (boutons « Équipe » / « Mes chiffres »). Le détail <b>par agent</b> (comparaisons entre collègues) est réservé aux administrateurs ; de même, le résumé chiffré de l'Agenda par agent ne s'affiche que pour son propre agenda.</p>
   <dl>
    <dt>Demi-journées d'activité</dt><dd>Nombre de demi-journées où la première ligne est une activité (pas une absence).</dd>
    <dt>Activités encodées (unités)</dt><dd>Chaque activité compte pour 1, même s'il y en a plusieurs dans la même demi-journée. C'est l'unité utilisée pour les familles et les objectifs.</dd>
    <dt>Jours d'absence</dt><dd>Voir l'encadré « Comment sont calculées les absences » ci-dessous.</dd>
    <dt>Jours d'inactivité (temps partiel)</dt><dd>Les demi-journées non travaillées d'un temps partiel, venant de l'horaire type ou encodées avec « Inactivité ». Elles sont comptées à part.</dd>
    <dt>Congés pris / quota</dt><dd>Jours encodés avec le code « Congé », comparés au quota annuel (somme des quotas pour « Tous »).</dd>
    <dt>Taux de présence</dt><dd>Demi-journées d'activité ÷ (demi-journées d'activité + demi-journées d'absence). L'inactivité d'un temps partiel n'y entre pas : un 4/5 qui travaille tous ses jours prévus est à 100 %.</dd>
    <dt>Planifié / dont réalisé</dt><dd><b>Planifié</b> = tout ce qui est encodé sur la période. <b>Réalisé</b> = la partie qui tombe jusqu'à aujourd'hui inclus.</dd>
    <dt>Objectif équipe</dt><dd>L'objectif annuel de la famille, ramené à la période (un mois = 1/12). Affiché seulement quand « Agent » = Tous.</dd>
    <dt>Écart et % objectif</dt><dd>Planifié moins objectif. La barre orange montre le pourcentage atteint ; elle est pleine à 100 % et plus.</dd>
   </dl>
   <div class="tip" style="border-left-color:var(--orange)"><b>Comment sont calculées les absences</b>
    <ul><li>On regarde chaque <b>demi-journée</b>, matin et après-midi séparément.</li>
    <li>Si la <b>ligne 1</b> de la case est une absence (Congé, Maladie, Récup, Grève, Dispense…), elle compte pour <b>0,5 jour</b>. Une journée complète d'absence = 1 jour.</li>
    <li>Les <b>congés</b> sont la partie de ces absences encodée avec le code « Congé » ; ils sont comparés au quota annuel de l'agent.</li>
    <li>L'<b>inactivité d'un temps partiel</b> (horaire type ou code « Inactivité ») n'est <b>pas</b> une absence : elle n'est comptée ni dans les jours d'absence ni dans le taux de présence, mais dans son propre chiffre.</li>
    <li>Une demi-journée <b>non encodée</b> ne compte nulle part : ni présence, ni absence.</li>
    <li>Les week-ends et jours fériés ne sont jamais comptés.</li></ul></div>
   <div class="tip"><b>Tout est cliquable.</b> Touche un chiffre du haut pour voir son détail par agent (classé du plus haut au plus bas). Touche un agent pour filtrer tout le tableau de bord sur lui ; ses absences et congés s'affichent alors date par date, et toucher une date ouvre la vue Aujourd'hui de ce jour. Touche une famille pour voir le détail de ses codes.</div>
   <div class="tip">Le planning encodé à l'avance compte déjà dans « Planifié ». Pour suivre ce qui a vraiment eu lieu, regarde « dont réalisé ».</div></section>`;
  const B1=`

  <section><h3>Remplacements ${tag('encodeur')}</h3>
   <ol><li>Dans le menu, ouvre <b>Remplacements</b> (« Remplacer un collègue indisponible »). Raccourci : le bouton rouge <b>Remplacements</b> dans Aujourd'hui, le Dispatch, l'Agenda par agent ou Encoder ouvre l'écran avec le jour (et l'agent) déjà choisis.</li>
   <li>Choisis l'<b>agent indisponible</b>, la période (du … matin/après-midi au … matin/après-midi) et le <b>motif</b>.</li>
   <li>L'app liste les <b>activités prévues</b> pendant l'absence et propose pour chacune un remplaçant : d'abord les agents <b>libres</b>, puis ceux en <b>back-office</b> (leur back-office est alors remplacé), en privilégiant ceux qui font souvent cette activité (★) et en répartissant la charge. Un agent en TAD est signalé (⚠) pour une permanence sur place. Les réunions, formations et le back-office ne sont pas réattribués par défaut.</li>
   <li>Change librement chaque choix, ou laisse « à reprogrammer », puis <b>Appliquer</b>.</li></ol>
   <p>L'absence est encodée (avec, dans son info, les activités qui étaient prévues), les activités confiées portent la mention « remplace … », et un <b>récapitulatif</b> prêt à copier dans un e-mail ou Teams s'affiche. « <b>↶ Annuler</b> » remet tout comme avant.</p></section>
  <section><h3>Copier une semaine ${tag('encodeur')}</h3>
   <p>Dans <b>Encoder le planning</b>, sous la grille : « <b>Copier une semaine vers d'autres semaines</b> ». Choisis la semaine à copier, la période visée (chaque semaine, une sur deux, toutes les 4 semaines) et les agents. Par défaut, seules les <b>demi-journées vides</b> sont complétées ; « <b>Remplacer tout</b> » recopie la semaine à l'identique. Les absences ne sont ni copiées ni écrasées, sauf si tu coches la case. Le nombre de demi-journées concernées s'affiche avant de copier, et « <b>Annuler</b> » défait la copie.</p></section>
  <section><h3>Alertes « À vérifier » ${tag('encodeur')}</h3>
   <p>Au-dessus de la grille d'encodage, l'encadré <b>À vérifier</b> liste, pour la période et les agents affichés : les permanences <b>en dessous du minimum</b> ou <b>sans personne</b>, un agent <b>en TAD</b> avec une permanence sur place, une activité posée sur une demi-journée <b>non prestée</b> (temps partiel). Touche-le pour déplier la liste.</p></section>
  <section><h3>Historique ${tag('encodeur')}</h3>
   <p>Le menu <b>Historique</b> montre chaque modification : <b>qui</b>, <b>quand</b>, l'agent et les demi-journées <b>avant → après</b>. Filtre par agent, par personne ou par période. « <b>↶ Rétablir</b> » remet les demi-journées comme avant ce changement, sauf celles modifiées depuis (elles sont laissées telles quelles). Une fenêtre demande toujours de confirmer et permet de <b>décocher les demi-journées</b> à ne pas rétablir. Pour annuler plusieurs modifications d'un coup (des essais, par exemple), coche-les dans la liste puis « <b>Rétablir la sélection</b> ». Le rétablissement est lui-même noté dans l'historique.</p>
   <p><b>Raccourcis d'encodage</b> : <kbd>1</kbd>…<kbd>9</kbd> choisissent les favoris (le petit chiffre sur chaque bouton), <kbd>0</kbd> ou <kbd>G</kbd> la gomme, <kbd>A</kbd>/<kbd>R</kbd> Ajouter/Remplacer, <kbd>Ctrl</kbd>+<kbd>Z</kbd> annule.</p></section>
  <section><h3>S'entraîner : l'espace DEMO ${tag('encodeur')}</h3>
   <p>Menu de ton compte (en haut à droite) → « <b>Espace DEMO (s'entraîner)</b> ». Tu retrouves toute l'app, avec les vrais agents et paramètres, mais sur un <b>planning d'exemple</b> : rien de ce que tu y fais n'est enregistré dans le vrai planning, et les collègues ne le voient pas. La démo se reconnaît partout : bandeau rayé orange qui reste en haut, étiquette <b>DEMO</b> à côté du titre et sous le logo, filigrane « DEMO » en fond, pastille en bas de l'écran, cadre orange autour des fenêtres, et « DEMO » devant le nom de l'onglet. Les fichiers exportés depuis la démo (sauvegarde Excel, fichier Outlook) portent aussi la mention DEMO, et les rendez-vous Outlook commencent par [DEMO].</p>
   <ul><li>Tes essais restent sur cet ordinateur ou ce téléphone, jusqu'à « <b>Recommencer la démo</b> » (planning d'exemple neuf) ou jusqu'à ta déconnexion.</li><li>« <b>Quitter la démo</b> » ramène au vrai planning. Fermer l'onglet quitte aussi la démo.</li><li>En démo, les lecteurs peuvent encoder, pour s'exercer. L'historique n'est pas tenu et les accès ne se gèrent pas.</li></ul></section>
   <section><h3>5. Encoder une demi-journée ${tag('encodeur')}</h3>
   <ol><li>Dans <b>Aujourd'hui</b>, l'<b>Agenda de l'équipe</b> ou l'<b>Agenda par agent</b>, touche la case voulue.</li>
   <li>En haut de la fenêtre : l'agent, la date et la demi-journée (orange le matin, violet l'après-midi).</li>
   <li><b>Quoi ?</b> Touche un <b>favori</b> pour le mettre sur la première ligne libre, ou touche la ligne 1 : la <b>liste des codes</b> s'ouvre, favoris en tête puis rangée par famille. Tape quelques lettres pour filtrer (ex. « perm tel », « cong »), puis choisis avec le doigt, la souris ou les flèches + Entrée. Le libellé s'affiche sous le code, et la ligne prend la couleur de l'activité.</li>
   <li>Ajoute si besoin une <b>info</b> (salle, partenaire…). « <b>+ Ajouter une activité</b> » ouvre une ligne de plus (4 au maximum) ; le ✕ retire une ligne.</li>
   <li><b>Où ?</b> Touche un autre <b>lieu</b> seulement si l'agent n'est pas à son lieu habituel.</li>
   <li>Touche <b>Enregistrer</b>. « Vider la demi-journée » efface tout le contenu de la case.</li></ol>
   <p><b>Exceptions à l'horaire type</b> (TAD déplacé, temps partiel qui travaille exceptionnellement) : ouvre la case concernée.</p>
   <ul><li>TAD déplacé du jeudi au mardi : le jeudi, choisis le lieu <b>CDM</b> (ou coche « Ne pas appliquer l'horaire type ») ; le mardi, choisis le lieu <b>TAD</b>.</li>
   <li>Jour d'inactivité travaillé exceptionnellement : encode simplement l'activité, l'inactivité disparaît pour cette demi-journée. Jour d'inactivité déplacé : encode « Inactivité » sur le nouveau jour.</li>
   <li>« Vider la demi-journée » remet la case selon l'horaire type.</li></ul>
   <div class="warn">Une <b>absence</b> se met toujours sur la <b>ligne 1</b>. Un code qui n'est pas dans la liste est refusé : demande à un administrateur de l'ajouter.</div></section>

  <section><h3>6. Encoder le planning « au pinceau » ${tag('encodeur')}</h3>
   <p>L'écran <b>Encoder le planning</b> sert à remplir vite le planning de toute l'équipe.</p>
   <ol><li><b>Choisis le pinceau</b> dans la palette à gauche (les familles — Absences, Entretiens individuels… — se déplient et se replient d'un clic ; « Tout déplier / Tout replier » au-dessus). Les <b>Favoris</b> sont en raccourci tout en haut, à côté de la gomme : d'abord ceux de l'équipe (choisis par un administrateur), puis « Mes favoris ». Pour ajouter une activité à tes favoris, touche l'<b>étoile ☆</b> à sa droite dans la palette ; touche-la à nouveau pour la retirer. Tes favoris sont gardés sur cet ordinateur ou ce téléphone. Les favoris apparaissent aussi en tête de la liste des codes quand tu ouvres une case. Le bloc <b>Lieu</b>, encadré en bleu, sert à indiquer où se trouve l'agent quand il n'est pas à son lieu habituel : un code — tape quelques lettres dans « Rechercher une activité » (par exemple « entretien », « tel », « congé ») et choisis dans les propositions, avec la souris ou les flèches puis Entrée — ou prends-le dans « Récents », un <b>lieu</b> (TAD, Mission…) ou la <b>gomme</b>. Ajoute si besoin une info (salle, partenaire…).</li>
   <li><b>Choisis la période</b> : Jour, Semaine ou Mois, avec les flèches ‹ ›. Le menu « Agents » limite la grille à certaines personnes.</li>
   <li><b>Touche les demi-journées</b> à remplir. Avec la souris, <b>maintiens et glisse</b> pour en peindre plusieurs d'un coup.</li>
   <li>Raccourcis : touche une <b>date</b> en haut pour toute l'équipe ce jour-là, « <b>Matin</b> » ou « <b>Ap.-midi</b> » pour toute l'équipe sur cette demi-journée, ou un <b>nom</b> pour cette personne sur toute la période affichée.</li></ol>
   <dl><dt>Ajouter</dt><dd>Le code s'ajoute aux activités déjà présentes, jusqu'à 4 par demi-journée. Le même code peut être posé plusieurs fois (par exemple deux entretiens le même matin) : touche simplement la case une seconde fois.</dd>
   <dt>Remplacer</dt><dd>Le code remplace tout le contenu de la demi-journée. Une absence remplace toujours le contenu.</dd>
   <dt>Annuler</dt><dd>Défait la dernière action, même si elle portait sur toute une semaine.</dd></dl>
   <div class="tip">Tout est enregistré aussitôt et apparaît chez les collègues. Le message au-dessus de la grille confirme le nombre de demi-journées enregistrées.</div></section>

  <section><h3>7. Encodage répétitif ${tag('encodeur')}</h3>
   <p>En bas de l'écran d'encodage, ouvre <b>« Encodage répétitif »</b> pour une période avec répétition (par exemple chaque mardi).</p>
   <p>Pour un congé de plusieurs jours, une formation, ou une activité qui revient chaque semaine.</p>
   <dl>
    <dt>Agent(s)</dt><dd>Coche un ou plusieurs agents, ou laisse « Toute l'équipe » pour tous les agents actifs.</dd>
    <dt>Du / Au</dt><dd>La période. Même date deux fois = une seule journée. Week-ends et fériés sont sautés automatiquement.</dd>
    <dt>Moment</dt><dd>Journée entière, matin ou après-midi.</dd>
    <dt>Répétition</dt><dd>Tous les jours ouvrés, ou seulement un jour de la semaine (« Chaque mardi »…).</dd>
    <dt>Ligne</dt><dd>Activité 1 à 4, ou Lieu. « Tout » sert uniquement à effacer.</dd>
    <dt>Si la case est déjà remplie</dt><dd><b>Ne pas toucher</b> garde ce qui existe (prudent) ; <b>Remplacer</b> écrase.</dd>
   </dl>
   <p>Le nombre de demi-journées concernées s'affiche avant d'encoder. <b>Encoder</b> applique ; <b>Effacer cette ligne sur la période</b> vide la ligne choisie.</p>
   <div class="tip">Exemple : réunion d'équipe chaque mardi matin de février → Agent : Toute l'équipe · Du 01/02 au 28/02 · Moment : Matin · Répétition : Chaque mardi · Ligne : Activité 1 · Code : Réunion CDM.</div>
   <div class="warn">Vérifie le résultat dans l'Agenda de l'équipe : tes collègues le voient immédiatement.</div></section>`;
  const B2=`

  <section><h3>Se repérer dans les Paramètres ${tag('admin')}</h3>
   <p>Les réglages sont rangés en <b>blocs de couleur</b> qui se déplient d'un clic : <b>Agents</b> (bleu), <b>Activités et familles</b> (violet), <b>Lieux et absences</b> (vert), <b>Année et jours fériés</b> (orange), <b>Couverture minimale</b> (rouge), <b>Accès</b> et <b>Sauvegarde</b>. La colonne de droite ouvre directement un bloc, avec « Tout déplier / Tout replier ». Sur un écran étroit, elle repasse au-dessus. Chaque bloc affiche un résumé (nombre d'agents actifs, de codes…). Dans Agents et Activités, le champ <b>Filtrer</b> retrouve vite une ligne. Un bloc modifié porte l'étiquette orange « <b>modifié</b> » et le bas de page rappelle « Modifications non enregistrées » tant que tu n'as pas cliqué sur <b>Enregistrer les paramètres</b> (les accès, eux, sont enregistrés tout de suite).</p></section>
  <section><h3>Effacer les encodages d'une période ${tag('admin')}</h3>
   <p><b>Effacer les encodages</b> (par exemple après des essais) : Paramètres → Sauvegarde et import Excel → « Effacer les encodages ». Choisis la période (toute l'année par défaut), puis « Effacer… » : l'app compte les demi-journées concernées, demande de télécharger une sauvegarde et de taper EFFACER. Seules les demi-journées encodées sont vidées : agents, activités, horaires types, favoris et rappels restent. Chaque changement est noté dans l'Historique et peut y être rétabli.</p></section>
  <section><h3>Favoris de l'équipe ${tag('admin')}</h3>
   <p><b>Favoris de l'équipe</b> : en bas de <b>Paramètres → Activités et familles</b>, choisis les activités montrées en tête de la palette et des listes de codes pour tous les contributeurs : « + Ajouter », ↑ ↓ pour l'ordre (les neuf premières ont un raccourci clavier), ✕ pour retirer, puis « Enregistrer les paramètres ». Le lien « Modifier » à côté de « Favoris », dans l'écran Encoder, y mène directement.</p></section>
  <section><h3>Activité active ou inactive ${tag('admin')}</h3>
   <p>Dans <b>Paramètres → Activités et familles</b>, la colonne <b>Active</b> permet de mettre une activité au repos en cours d'année sans la supprimer : avec « Non », elle reste dans le planning déjà encodé, l'agenda, le tableau de bord et le bilan, mais <b>disparaît des listes d'encodage</b> (palette, favoris, recherche d'activité, case) et ne peut plus être encodée. Les lignes inactives sont hachurées ; le menu « Toutes / Actives seulement / Inactives seulement » les trie. Remets « Oui » pour la réactiver.</p></section>
  <section><h3>Planification assistée ${tag('admin')}</h3>
   <ol><li>Menu <b>Planification assistée</b>, bloc « <b>1. Mes besoins</b> » : « + Ajouter un besoin », puis choisis l'<b>activité</b>, la <b>période</b> (du … au …), la <b>quantité</b> (par semaine ou au total), le <b>moment</b> (indifférent, matin, après-midi), les <b>jours</b> possibles et, si besoin, une info (salle, groupe…). Les besoins sont enregistrés automatiquement et restent pour la prochaine fois.</li>
   <li><b>Atelier en plusieurs séances</b> (« + Atelier en plusieurs séances ») : l'app pose les questions une à une — quelle activité ; combien de personnes et de demi-journées ; matin ou après-midi ; dates déjà fixées (tu les ajoutes) ou à trouver dans une période (jours possibles, jours qui se suivent ou non) ; toujours les mêmes personnes ou pas ; une 2<sup>e</sup> activité à prévoir (ex. entretien de suivi : combien, quel moment, entre combien de jours après la dernière séance, par les mêmes personnes ou non). Exemple : atelier ORI santé = 3 matinées qui se suivent, 2 agents (les mêmes), puis un entretien de suivi un autre jour par ces 2 agents. L'app cherche une équipe disponible sur <b>toutes</b> les séances (et le suivi) ; tu peux remplacer une personne par une autre disponible. Une fois inscrit, le besoin affiche « ✓ Planifié » (« Replanifier » pour en refaire un).</li>
   <li>Pour les activités répétées, « <b>Déjà planifié</b> » compte ce qui est déjà encodé dans le planning et indique combien il reste à planifier.</li>
   <li>Bloc « <b>2. Propositions</b> » → <b>Proposer un planning</b>. L'app ne propose que ce qui manque, et seulement à des agents : à qui l'activité est <b>attribuée</b> ; <b>présents</b> (ni absents, ni en jour non presté) ; <b>libres</b> ou en <b>back-office</b> (le back-office est alors remplacé) ; pas en TAD pour une permanence sur place. Dans la <b>colonne de droite</b> : « Aller à » (besoins, propositions, équilibre), « Ajouter un besoin », le choix de la <b>répartition</b> avec le bouton « Proposer un planning » / « Nouveau tirage », puis le résumé des propositions avec « Tout accepter », « Tout refuser » et « Inscrire ». Deux modes de répartition :<ul><li><b>Dispatching équilibré</b> (par défaut) : tirage au sort parmi les agents possibles, en donnant la priorité aux <b>moins chargés</b> par rapport à leur temps de présence. Les activités déjà prévues et les absences (congés, maladie, jours non prestés) sont prises en compte. Chaque « <b>Nouveau tirage</b> » donne une autre répartition.</li><li><b>Habitués d'abord</b> : priorité à ceux qui font souvent l'activité (★), puis répartition de la charge.</li></ul>Le tableau « <b>Équilibre de la charge</b> » montre pour chaque agent ses demi-journées de présence, ce qui est déjà prévu, ce qui est proposé et sa charge en %, avec la moyenne de l'équipe. Il se met à jour quand tu changes un agent ou refuses une proposition.</li>
   <li>Pour chaque proposition : garde-la, <b>Refuser</b>, ou choisis <b>un autre agent</b> dans la liste. « Tout accepter / Tout refuser » existent aussi. Si l'app manque de disponibilités, elle le signale.</li>
   <li><b>Inscrire … dans le planning</b> écrit les activités acceptées. « <b>↶ Annuler</b> » remet tout comme avant ; l'historique garde la trace.</li></ol></section>
  <section><h3>Activités attribuées par agent ${tag('admin')}</h3>
   <p><b>Paramètres → Agents</b> : à gauche la liste des agents (recherche, filtre Actifs / Inactifs / Tous, badges : horaire type, activités, « sans compte »), à droite la <b>fiche de l'agent sélectionné</b> : identité (prénom, e-mail du compte, interrupteur Actif, quota avec − / +, <b>anniversaire</b> : jour et mois, et « Afficher à l'équipe » seulement avec l'accord de l'agent), <b>lieu habituel</b> en boutons de couleur, <b>horaire type</b> en aperçu (bouton Modifier), et <b>activités attribuées</b> directement dans la fiche, avec un champ « Tape : atelier, EI-ORI, santé… » qui retrouve les activités correspondantes. Pour les activités attribuées : coche les activités que l'agent peut recevoir (par famille ou une par une, ou « Reprendre les choix de » un collègue). <b>Modèles</b> : règle un agent type, puis « Enregistrer ces choix comme modèle… » (par exemple « Classique ») ; ensuite, pour n'importe quel agent, choisis le modèle et « Appliquer le modèle », puis ajoute ou retire ce qui convient. Le modèle coché « nouveaux agents » est appliqué automatiquement à chaque agent ajouté. La colonne affiche le modèle de chaque agent (et les écarts, par exemple « Classique (+2) »). Une activité non attribuée ne peut plus lui être encodée : le pinceau l'ignore (cases hachurées en rouge), la case et l'encodage répétitif la refusent, et elle ne lui est jamais proposée en remplacement. Si son planning en contient déjà, l'encadré « À vérifier » le signale. Les absences restent toujours possibles, et une nouvelle activité est attribuée à tout le monde par défaut.</p></section>
  <section><h3>Couverture minimale et historique ${tag('admin')}</h3>
   <p><b>Paramètres → Couverture minimale par demi-journée</b> : nombre de personnes souhaité au téléphone, en MITI, à l'accueil sur place et en back-office (0 = pas de suivi). Ces minimums alimentent les pastilles et les alertes.</p>
   <p><b>Activer l'historique (une seule fois)</b> : dans Supabase → SQL Editor, colle et exécute le fichier <b>journal-setup.sql</b>. Dès lors, chaque modification du planning est notée automatiquement (un peu plus d'un an d'historique est conservé).</p></section>
  <section><h3>Voir l'app comme un autre rôle ${tag('admin')}</h3>
   <p>Dans le menu de ton compte (tes initiales en haut à droite), « <b>Voir l'app comme</b> » : <b>Lecteur</b>, <b>Contributeur</b> ou <b>Admin</b>. L'app s'affiche alors exactement comme pour ce rôle (boutons d'encodage, paramètres, aide…). Un bandeau de la couleur du rôle (bleu, vert ou orange) rappelle que tu es en aperçu ; « Revenir à la vue administrateur » le referme. Tes droits réels ne changent pas.</p></section>
  <section><h3>8. Paramètres ${tag('admin')}</h3>
   <ul><li><b>Agents</b> : ajoute un agent avec « + Ajouter ». Ne supprime jamais un agent qui part : mets <b>Actif = Non</b>, il reste dans les bilans.</li>
   <li><b>Horaire type</b> (colonne des agents → « Définir » ou « Modifier ») : pour chaque jour et chaque demi-journée, choisis <i>Normal</i>, <i>TAD</i> (ou un autre lieu) ou <i>Inactivité (temps partiel)</i>. C'est appliqué automatiquement à toutes les semaines à partir de la date « Valable à partir du ». Un changement de régime en cours d'année ? « + Nouvel horaire à partir d'une date » : les semaines d'avant gardent l'ancien horaire.</li>
   <li><b>Activités</b> : un nouveau code se crée avec son libellé et sa famille. Le code d'une activité existante ne se modifie pas (le planning y fait référence), mais son libellé et son objectif oui.</li>
   <li><b>Lieux et absences</b> : couleur de 1 à 10 (aperçu à côté du choix).</li>
   <li><b>Familles et objectifs</b> : objectif annuel de l'équipe, et groupe de couleur (E entretiens, C collectif, P accueil/permanences, I interne, A absences).</li>
   <li><b>Jours fériés et fermetures</b> : ils deviennent gris et sont sautés lors de l'encodage.</li></ul>
   <div class="warn">Rien n'est appliqué tant que tu n'as pas touché <b>Enregistrer les paramètres</b> (en bas). « Annuler les changements » revient à la version enregistrée.</div></section>

  <section><h3>9. Donner un accès à un collègue ${tag('admin')}</h3>
   <ol><li>Dans <b>Supabase</b> → Authentication → Users → <b>Add user</b> → Create new user : son e-mail, un mot de passe provisoire, coche « Auto Confirm User ».</li>
   <li>Dans l'app, <b>Paramètres → Accès à l'application</b> : ajoute le même e-mail et choisis le rôle (Lecteur, Contributeur ou Administrateur).</li>
   <li>Communique-lui l'adresse de l'app et son mot de passe provisoire (de vive voix, pas dans le même e-mail que l'adresse).</li></ol>
   <p><b>Mot de passe oublié</b> : dans Supabase, supprime l'utilisateur puis recrée-le avec un nouveau mot de passe provisoire. Son rôle est conservé, car il est lié à son e-mail. <b>Départ</b> : « Retirer » dans la liste des accès, puis supprime son compte dans Supabase.</p></section>

  <section><h3>10. Sauvegarde, import et nouvelle année ${tag('admin')}</h3>
   <ul><li><b>Télécharger une sauvegarde (.xlsx)</b> : tout le planning de l'année et les paramètres. Faites-le chaque semaine et range le fichier sur le serveur de l'équipe. La version gratuite de Supabase ne garde pas de sauvegarde.</li>
   <li><b>Importer depuis Excel</b> : remplace les paramètres et tout le planning de l'année par ceux du fichier (ton Excel d'origine ou une sauvegarde).</li>
   <li><b>Nouvelle année</b> : change l'année dans Paramètres, mets à jour les fériés, enregistre. Le planning de l'année précédente reste en base.</li></ul>
   <div class="warn">Supabase (version gratuite) met en pause un projet inutilisé pendant 7 jours, par exemple pendant les vacances. Si tu reçois son e-mail d'avertissement, ouvre le projet dans Supabase pour l'éviter. Un projet en pause se relance depuis le tableau de bord Supabase, sans perte de données.</div></section>`;
  const sep=(k,t)=>`<div class="hsep r-${k}">${svg(RLI[k],16)}<span>${t}</span></div>`,grp=(k,t,b)=>`<div class="hgrp r-${k}">${sep(k,t)}${b}</div>`;
  h+=`<div class="htools"><input type="search" id="hQ" placeholder="Chercher dans l'aide (ex. Outlook, congé, mot de passe…)" aria-label="Chercher dans l'aide" autocomplete="off"><button type="button" class="btn sm" id="hOpen">Tout déplier</button><button type="button" class="btn sm" id="hClose">Tout replier</button></div><p id="hNone" class="muted" hidden>Aucune rubrique ne correspond à ta recherche.</p>`;
  if(lvl===2)h+=grp('admin','Propre aux administrateurs',B2)+grp('encodeur','Commun aux contributeurs et aux administrateurs',B1)+grp('lecteur','Pour tout le monde',B0);
  else if(lvl===1)h+=grp('encodeur','Propre aux contributeurs (et aux administrateurs)',B1)+grp('lecteur','Pour tout le monde',B0);
  else h+=grp('lecteur','Pour tout le monde',B0);
  h+=`<div class="hgrp hfaq">
  <section><h3>Questions fréquentes</h3>
   <details><summary>Je ne peux pas modifier les cases.</summary><p>Ton rôle est « Lecteur ». Demande à un administrateur si tu dois encoder.</p></details>
   <details><summary>La page reste sur « Chargement… » ou affiche « Hors ligne ».</summary><p>Vérifie la connexion internet et recharge la page. Si cela continue, la base Supabase est peut-être en pause : préviens l'administrateur.</p></details>
   <details><summary>Dans Teams ou SharePoint, l'app ne s'affiche pas.</summary><p>Par sécurité, l'app ne s'ouvre à l'intérieur d'un autre site que depuis Teams, SharePoint ou Microsoft 365. Sinon, un message propose « Ouvrir le planning dans un nouvel onglet » : clique dessus.</p></details>
   <details><summary>Je ne vois pas mon anniversaire.</summary><p>Il faut que l'administrateur ait saisi ton jour et ton mois dans ta fiche (Paramètres → Agents) et coché « Afficher à l'équipe ». Seuls le jour et le mois sont gardés, jamais l'année.</p></details>
   <details><summary>Mon compte « n'a pas encore accès au planning ».</summary><p>Ton compte existe mais aucun rôle ne lui est attribué. L'administrateur doit ajouter ton e-mail dans Paramètres → Accès.</p></details>
   <details><summary>J'ai oublié mon mot de passe.</summary><p>Adresse-toi à l'administrateur : il te donnera un nouveau mot de passe provisoire.</p></details>
   <details><summary>Un code n'existe pas dans la liste.</summary><p>Seuls les administrateurs peuvent créer un code (Paramètres → Activités).</p></details>
   <details><summary>Sur téléphone, la grille du mois est trop large.</summary><p>Fais glisser le tableau de gauche à droite, ou passe l'Agenda de l'équipe en Semaine, qui s'affiche jour par jour sur téléphone.</p></details>
  </section></div></div>`;
  return '<div class="hlay">'+h.replace(/<h3>\d+\.\s*/g,'<h3>').replace(/<section><h3>([\s\S]*?)<\/h3>([\s\S]*?)<\/section>/g,(m,ti,b)=>`<details class="hsec"><summary><h3>${ti}</h3><span class="hchev" aria-hidden="true">${svg('<path d="M6 9l6 6 6-6"/>',18)}</span></summary><div class="hsb" title="Clique pour replier">${b}<p class="hfold">${svg('<path d="M18 15l-6-6-6 6"/>',16)} Clique n'importe où ici pour replier</p></div></details>`)+vidBox(lvl)+'</div>';
};
V.aide.ctl=()=>`<h2>Aide</h2>`;
const HLP={all:false};
document.addEventListener('toggle',e=>{const d=e.target;if(!d.matches?.('.hsec')||!d.open||HLP.all||$('#hQ')?.value.trim())return;
  document.querySelectorAll('.hsec[open]').forEach(x=>{if(x!==d)x.open=false});setTimeout(()=>{const r=d.getBoundingClientRect();if(r.top<70||r.top>innerHeight*.6)d.scrollIntoView({block:'start',behavior:'smooth'})},0)},true);
document.addEventListener('click',e=>{const t=e.target;
  const hb=t.closest?.('.hsec>.hsb');
  if(hb&&!t.closest('a,button,input,select,textarea,label,summary,details details,kbd,code')&&!String(getSelection()||'').trim()){const d=hb.parentElement;d.open=false;const r=d.getBoundingClientRect();if(r.top<70)d.scrollIntoView({block:'start'});d.querySelector('summary')?.focus({preventScroll:true});return}
  if(t.id==='hOpen'){HLP.all=true;document.querySelectorAll('.hsec').forEach(d=>{if(!d.hidden)d.open=true});return}
  if(t.id==='hClose'){HLP.all=false;document.querySelectorAll('.hsec').forEach(d=>d.open=false);return}});
document.addEventListener('input',e=>{if(e.target.id!=='hQ')return;const q=norm(e.target.value.trim());let n=0;
  document.querySelectorAll('.hsec').forEach(d=>{const ok=!q||norm(d.textContent).includes(q);d.hidden=!ok;d.open=!!q&&ok;if(ok)n++});
  document.querySelectorAll('.hgrp').forEach(g=>{g.hidden=![...g.querySelectorAll('.hsec')].some(d=>!d.hidden)});
  $('#hNone').hidden=!!n;if(!q)HLP.all=false});
addEventListener('beforeprint',()=>document.querySelectorAll('.hsec').forEach(d=>{d.hidden=false;d.open=true}));
document.addEventListener('click',e=>{const b=e.target.closest('[data-hr]');if(b){ui.hr=b.dataset.hr;body()}});
function linkAct(t){
  if(t.dataset.af!==undefined){ui.af=ui.af===t.dataset.af?'':t.dataset.af;return body()}
  if(t.dataset.tf!==undefined){ui.tb.f=ui.tb.f===t.dataset.tf?'':t.dataset.tf;body();return}
  if(t.dataset.tag!==undefined){const id=t.dataset.tag;if(!canA&&id!=='*'&&id!==myAgent()?.id)return;ui.tb.ags=id==='*'||(ui.tb.ags.length===1&&ui.tb.ags[0]===id)?[]:[id];render(true);return}
  if(t.dataset.fam!==undefined){ui.tb.fam=t.dataset.fam;ui.tb.v='code';ui.tb.f='';body();return}
  if(t.dataset.day){ui.day=t.dataset.day;ui.af='';location.hash='aujourdhui';render(true)}
}
document.addEventListener('click',e=>{const t=e.target.closest('[data-af],[data-tf],[data-tag],[data-fam],[data-day]');if(t)linkAct(t)});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches?.('tr.rk')){e.preventDefault();linkAct(e.target)}});

/* ---------- shell ---------- */
let route='',loggedIn=false;
const yrLbl=y=>{const c=+String(TODAY||new Date().toISOString()).slice(0,4);return y===c?'année en cours':y>c?'planning en préparation':'année passée'};
function yrUi(){if(!cfg)return;
  const L=yrList(),b=+yrBase(),cur=+cfg.annee;document.body.classList.toggle('yr-other',cur!==b);
  const tb=document.querySelector('.topbar');let w=document.getElementById('yrSeg');
  if(tb&&!w){w=document.createElement('div');w.id='yrSeg';w.className='yrseg';w.setAttribute('role','group');w.setAttribute('aria-label','Année affichée');document.getElementById('pgTitle')?.after(w)}
  const sig=L.join()+'|'+cur+'|'+b;if(w&&w.dataset.sig!==sig){w.dataset.sig=sig;
    w.innerHTML=L.length>4?`<select id="yrSel" aria-label="Année affichée">${L.map(y=>`<option value="${y}" ${y===cur?'selected':''}>${y} · ${yrLbl(y)}</option>`).join('')}</select>`
      :L.map(y=>`<button type="button" data-yrb="${y}" class="${y===cur?'on':''}${y!==b?' oth':''}" aria-pressed="${y===cur}" title="${y} · ${yrLbl(y)}${y===b?' (année de travail)':''}"><b>${y}</b><small>${yrLbl(y)}</small></button>`).join('')}
  document.getElementById('yrW')?.remove();
  let bar=document.getElementById('yrBar');
  if(cur!==b){if(!bar||!document.getElementById('view')?.contains(bar)){bar?.remove();bar=document.createElement('div');bar.id='yrBar';bar.className='yrbar';document.getElementById('view')?.prepend(bar)}bar.innerHTML=`${svg('<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4"/>',20)}<span>Tu regardes <b>${cur}</b> (${yrLbl(cur)}). Tous les écrans affichent ${cur}. L'app travaille sur <b>${b}</b> (${yrLbl(b)}).</span><button type="button" class="btn" data-yrb="${b}">Revenir à ${b}</button>`}else bar?.remove()}
document.addEventListener('change',e=>{if(e.target.id==='yrSel')yrSet(+e.target.value)});
document.addEventListener('click',e=>{const b=e.target.closest('[data-yrb]');if(b&&+b.dataset.yrb!==+cfg?.annee)yrSet(+b.dataset.yrb)});
function render(full){
  if(!loggedIn){return}
  queueMicrotask(yrUi);queueMicrotask(demBadge);queueMicrotask(newsDot);queueMicrotask(atBadge);
  let r=(location.hash.slice(1)||homeRoute());if(r==='semaine'||r==='mois'){ui.eq=r==='mois'?'m':'w';r='equipe';history.replaceState(null,'','#equipe')}
  const vis=visR;prefLoad();
  const rt=V[r]&&ROUTES.some(x=>x[0]===r)&&vis(r)?r:homeRoute();if(r!==rt&&location.hash)history.replaceState(null,'','#'+rt);
  {let g0='';const NG={l:['Lecteurs','lecteur'],c:['Contributeurs','encodeur'],a:['Admin','admin']};
   $('#nav').innerHTML=ROUTES.filter(([k])=>vis(k)).map(([k,t])=>{const g=navGrp(k);let h='';
    if(g!==g0){h=g==='h'?'<hr class="nsep">':NG[g]?`<p class="ngrp ng-${g}" title="${NG[g][0]}">${svg(RLI[NG[g][1]],13)}<span class="lbl">${NG[g][0]}</span></p>`:'';g0=g}
    return h+`<a href="#${k}" title="${t}${g==='c'||g==='a'?' ('+NG[g][0].toLowerCase()+')':''}" class="ni-${g==='h'?'l':g}" ${k===rt?'aria-current="page"':''}>${svg(ICO[k])}<span class="lbl">${t}</span></a>`}).join('')}
  $('#pgTitle').innerHTML=esc((ROUTES.find(x=>x[0]===rt)||[])[1]||'')+(rt!=='aide'&&cfg?` <span class="pgy">${+cfg.annee}</span>`:'');document.body.classList.remove('side-o');$('#scrim').hidden=true;
  if(!cfg){$('#view').innerHTML=cfgLoaded?`<div class="empty">Le planning n'est pas encore configuré.${canA?'':' Demande à l\'administrateur de l\'initialiser.'}</div>`:'<div class="empty">Chargement…</div>';return}
  if(rt!==route||full){route=rt;$('#view').innerHTML=`<div class="ctl" id="ctl">${V[rt].ctl()}</div>${rt==='encoder'||rt==='parametres'||rt==='aide'?'':roNote()}<div id="body"></div>`}
  else if(rt==='encoder'||rt==='parametres'||rt==='remplacements'){if(rt==='encoder'){fPreview();pzRefresh()}return}
  $('#body').innerHTML=V[rt]();itApply();chgApply();
  if(rt==='encoder')fPreview();
  if(rt==='remplacements')remInit(true);
  if(rt==='parametres'){loadAcc();pDirtySoon();agMount();favFocusGo()}
  bnav(rt);prefSave();
}
const SCK=['#agLs','#agP','#body','#view','main',null];
const scGet=()=>SCK.map(s=>{const e=s?document.querySelector(s):document.scrollingElement;return e?e.scrollTop:0});
const scSet=v=>SCK.forEach((s,i)=>{const e=s?document.querySelector(s):document.scrollingElement;if(e&&v[i])e.scrollTop=v[i]});
const body=()=>{if(cfg&&$('#body')){const keep=route==='parametres'&&!ui.favFocus?scGet():null;$('#body').innerHTML=V[route]();if(route==='parametres'){loadAcc();pDirtySoon();agMount();favFocusGo();if(keep){scSet(keep);requestAnimationFrame(()=>scSet(keep))}}itApply();chgApply()}};
let rq=0;function schedule(){cancelAnimationFrame(rq);rq=requestAnimationFrame(()=>{build();render(false)})}
function flash(t,bad){const s=$('#status');t=humanErr(t);s.textContent=t;s.classList.toggle('err',!!bad);clearTimeout(flash.t);flash.t=setTimeout(status,4000);if(bad)alertShow('err',t,{auto:9000})}
/* ---------- messages d'erreur visibles ---------- */
function humanErr(t){return String(t).replace(/(Failed to fetch|NetworkError[^)]*|Load failed|fetch failed)/i,'le serveur est injoignable (connexion Internet ou Supabase indisponible)')}
const ALERT={};
function alertShow(k,msg,o={}){
  let w=$('#alerts');if(!w){w=document.createElement('div');w.id='alerts';w.setAttribute('role','alert');w.setAttribute('aria-live','assertive');document.body.append(w)}
  let el=ALERT[k];if(!el){el=document.createElement('div');el.className='alrt alrt-'+(o.kind||(k==='ok'?'ok':k==='net'||k==='rt'?'warn':'bad'));w.append(el);ALERT[k]=el}
  el.innerHTML=`<span class="alrt-i">${svg(o.kind==='ok'||k==='ok'?'<path d="M5 12l5 5 9-10"/>':'<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18v.5"/>',18)}</span><span class="alrt-t"></span>${o.reload?'<button type="button" class="btn sm" data-alr="reload">Recharger la page</button>':''}<button type="button" class="alrt-x" data-alr="close" aria-label="Fermer">×</button>`;
  el.querySelector('.alrt-t').textContent=msg;el.dataset.k=k;
  clearTimeout(el._t);if(o.auto)el._t=setTimeout(()=>alertHide(k),o.auto);
}
function alertHide(k){const el=ALERT[k];if(el){el.remove();delete ALERT[k]}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-alr]');if(!b)return;if(b.dataset.alr==='reload')location.reload();else alertHide(b.closest('.alrt').dataset.k)});
/* erreurs de programmation imprévues */
let ERRN=0;
function onBug(msg){if(++ERRN>20)return;alertShow('bug','Une erreur inattendue s\'est produite'+(msg?` (${String(msg).slice(0,140)})`:'')+'. Si l\'affichage semble bloqué, recharge la page ; tes modifications déjà enregistrées ne sont pas perdues.',{reload:true});try{console.error('[planning]',msg)}catch{}}
addEventListener('error',e=>{if(!e.filename||!e.filename.startsWith(location.origin))return;if(/ResizeObserver loop/.test(e.message))return;onBug(e.message)});
addEventListener('unhandledrejection',e=>{const r=e.reason,m=r?.message||String(r||'');if(/AbortError|ResizeObserver/.test(m))return;
  if(/Failed to fetch|NetworkError|Load failed|fetch failed/i.test(m))return alertShow('net','Le serveur est injoignable : vérifie ta connexion Internet. Les modifications ne peuvent pas être enregistrées pour l\'instant.',{reload:true});onBug(m)});
/* connexion Internet */
if(!navigator.onLine)setTimeout(()=>alertShow('net','Pas de connexion Internet : l\'application s\'ouvre, mais le planning ne peut pas être chargé ni modifié tant que la connexion n\'est pas revenue.'),0);
addEventListener('offline',()=>alertShow('net','Pas de connexion Internet : tu vois la dernière version chargée, et les modifications ne peuvent pas être enregistrées.'));
addEventListener('online',()=>{if(ALERT.net){alertHide('net');alertShow('ok','Connexion rétablie. Mise à jour du planning…',{auto:4000,kind:'ok'});resync()}});
function resync(){try{if(db?.resync)db.resync()}catch(e){}}
function status(){const s=$('#status');s.classList.remove('err');s.textContent=!db?'Connexion requise':ready?`Synchronisé · ${canA?'tu peux encoder et régler les paramètres':canW?'tu peux encoder':'consultation seule'}`:'Chargement du planning…'}

addEventListener('hashchange',()=>{fDone=false;render(true)});
document.addEventListener('click',e=>{
  const t=e.target.closest('[data-go],[data-copy],[data-add],[data-del],td.cell,#fGo,#fErase,#pSave,#pReset,#xGo,#bkGo,#wpOpen,#eCancel,#eClear');if(!t)return;
  if(t.matches('td.cell'))return openEd(t.dataset.ag,t.dataset.d,t.dataset.dj);
  if(t.dataset.go){const [k,v]=t.dataset.go.split(':');const n=+v;
    if(k==='day')ui.day=n?(()=>{let s=ui.day;do{s=addD(s,n)}while(!isWork(s)&&+s.slice(0,4)===cfg.annee);return s})():defDay();
    if(k==='week'){ui.week=n?addD(ui.week,n):monday(defDay());ui.wday=n?0:null}
    if(k==='wday'){ui.wday=n;return body()}
    if(k==='month')ui.month=n?Math.min(12,Math.max(1,ui.month+n)):+defDay().slice(5,7);
    return render(true)}
  if(t.dataset.copy){const tb=document.getElementById(t.dataset.copy);const txt=[...tb.rows].map(r=>[...r.cells].map(c=>c.textContent.trim()).join('\t')).join('\n');
    navigator.clipboard.writeText(txt).then(()=>flash('Tableau copié : colle-le dans Excel.'),()=>flash('Copie refusée par le navigateur.',true));return}
  if(t.dataset.add){const row=TB[t.dataset.add].add();if(t.dataset.add==='agents'){const m=(draft.modeles||[]).find(x=>x.def);if(m){const ok=new Set(m.ok);row.no=(draft.codes||[]).map(c=>c.code).filter(c=>!ok.has(c))}}const L=(draft[t.dataset.add]=draft[t.dataset.add]||[]);if(t.dataset.add==='codes'){row._sv=true;L.unshift(row);body();const w=document.querySelector('[data-ptab="codes"]')?.closest('.pswrap');if(w)w.scrollTop=0;document.querySelector('[data-ptab="codes"] tbody input[data-k="code"]')?.focus();return}L.push(row);return body()}
  if(t.dataset.del){const [k,i]=t.dataset.del.split(':');draft[k].splice(+i,1);return body()}
  if(t.id==='fGo'||t.id==='fErase'){e.preventDefault();t.disabled=true;fApply(t.id==='fErase').finally(()=>t.disabled=!canW);return}
  if(t.id==='pSave')return pSave();
  if(t.id==='pReset'){draft=null;return render(true)}
  if(t.id==='xGo')return xGo();
  if(t.id==='bkGo')return backup();
  if(t.id==='wpOpen')return wipeOpen();
  if(t.id==='eCancel')return $('#dlg').close();
  if(t.id==='eClear')return saveEd(true);
});
$('#eForm').addEventListener('submit',e=>{e.preventDefault();saveEd(false)});
document.addEventListener('input',e=>{
  const t=e.target;
  if(t.dataset.f){fDone=false;F[t.dataset.f]=t.value;if(t.dataset.f==='code'){const sm=t.parentElement.querySelector('small');if(sm)sm.textContent=F.code?(info(F.code)?.lib||'Code inconnu')+(info(F.code)?.abs?' · absence':''):''}fPreview();return}
  if(t.dataset.t==='annee'){draft.annee=+t.value;return}
  if(t.dataset.tad){draft[t.dataset.tad]=t.value===''?null:Math.max(0,+t.value);return}
  if(t.dataset.nxo!==undefined){draft.nextOpen=t.checked;pDirtySoon();return}
  if(t.dataset.cvn!==undefined){draft.couvJ[+t.dataset.cvn].nom=t.value;return}
  if(t.dataset.cvdu!==undefined){draft.couvJ[+t.dataset.cvdu].du=t.value;return}
  if(t.dataset.cvau!==undefined){draft.couvJ[+t.dataset.cvau].au=t.value;return}
  if(t.dataset.cvr!==undefined){const r=draft.couvJ[+t.dataset.cvr];r.v=r.v||{};if(t.value==='')delete r.v[t.dataset.cvk];else r.v[t.dataset.cvk]=Math.max(0,Math.round(+t.value||0));return}
  if(t.dataset.t){const row=draft[t.dataset.t][+t.dataset.i],k=t.dataset.k;row[k]=k==='actif'?t.value==='1':['quota','obj','coul','avant'].includes(k)?(t.value===''?null:+t.value):t.value;if(k==='coul')t.previousElementSibling.style.background=PAL[t.value]}
});
document.addEventListener('change',e=>{
  const t=e.target;
  if(t.dataset.f){fDone=false;F[t.dataset.f]=t.value;if(t.dataset.f==='line'){render(true)}else fPreview();return}
  if(t.dataset.t==='familles'||t.dataset.t==='lieux'&&t.dataset.k==='nom')return body();
  const map={dDay:()=>ui.day=t.value||defDay(),mSel:()=>ui.month=+t.value,tbPer:()=>ui.tb.per=+t.value,tbFam:()=>ui.tb.fam=t.value,biPq:()=>{ui.bi.pq=t.value;ui.bi.open=[]},biD1:()=>ui.bi.d1=t.value,biD2:()=>ui.bi.d2=t.value,biWhat:()=>{ui.bi.what=t.value;ui.bi.open=[];ui.bi.codes=[]},biLay:()=>ui.bi.lay=t.value,biZero:()=>ui.bi.zero=t.checked};
  if(map[t.id]){map[t.id]();if(t.id==='dDay'||t.id==='mSel'||t.id==='biPq'||t.id==='biWhat'||t.id==='biLay')render(true);else body();return}
  if(t.id==='xFile'&&t.files[0])xRead(t.files[0]);
});

function subPlan(){
  if(planYear===cfg.annee)return;planYear=cfg.annee;unsubPlan?.();plan=new Map();ready=false;status();
  const y=String(cfg.annee);
  const tm=setTimeout(()=>{if(!ready){flash('Le planning ne répond pas encore : les données affichées peuvent être incomplètes.',true);alertShow('load','Le planning met du temps à répondre : les données affichées peuvent être incomplètes.',{reload:true})}},10000);
  unsubPlan=db.collection('planning').where('mois','>=',(+y-1)+'-12').where('mois','<=',(+y+1)+'-01').onSnapshot(s=>{
    plan=new Map(s.docs.map(d=>[d.id,d.data()]));
    if(!s.metadata.fromCache&&!ready){ready=true;clearTimeout(tm);status();alertHide('load');helloGreet();setTimeout(bdGreet,1200)}
    schedule();jrSoon();
  },e=>{clearTimeout(tm);flash('Le planning ne peut pas être lu ('+(e?.code||'erreur')+').',true);alertShow('load','Le planning n\'a pas pu être chargé : '+humanErr(e?.message||e?.code||'erreur')+'. Réessaie dans un instant.',{reload:true})});
}
render(true);
(async()=>{
  await login();
  loggedIn=true;render(true);
  if(DEMO&&me.role==='lecteur')me.role='encodeur';
  db=DEMO?mkDemo():mkShim();user={canEdit:async()=>me.role==='admin',can:async()=>['encodeur','admin'].includes(me.role)};demoBar();
  me.view=me.role;canA=me.role==='admin';canW=canA||me.role==='encodeur';
  const tm=setTimeout(()=>{if(!cfgLoaded)flash('Les paramètres ne répondent pas encore…',true)},10000);
  db.doc('config/main').onSnapshot(s=>{
    if(!s.exists&&s.metadata.fromCache)return;
    cfgLoaded=!s.metadata.fromCache||cfgLoaded;clearTimeout(tm);
    const first=!cfg;cfg=s.exists?s.data():null;
    if(!cfg){render(true);return}
    if(cfgOrtho(cfg)&&canA&&!cfgFixed){cfgFixed=true;db.doc('config/main').set(cfgW(cfg)).catch(()=>{})}
    cfg.anneeBase=+cfg.annee;{let vy=null;try{vy=+localStorage.getItem(YK)||null}catch{}if(vy&&vy!==cfg.anneeBase&&yrList().includes(vy))cfg.annee=vy;else try{localStorage.removeItem(YK)}catch{}}
    indexCfg();
    {const nn=(myAgent()?.nc||'').trim();if(me.email&&nn!==acct.nc){acct.nc=nn;acct()}}
    if(first){ui.day=defDay();ui.week=monday(ui.day);ui.month=+ui.day.slice(5,7);const d=defDay();F.du=F.du||d;F.au=F.au||d}
    if(!PL.dirty)PL.bs=null;
    subPlan();build();render(route!=='parametres'&&route!=='encoder'&&route!=='planif'&&route!=='remplacements'||first);if(first)tourMaybe();
    if(!first&&route==='encoder'){const pl=$('#palList');if(pl)pl.innerHTML=palList();const pf=document.querySelector('.pfav');if(pf){const t=document.createElement('div');t.innerHTML=V.encoder();const n=t.querySelector('.pfav');if(n)pf.replaceWith(n)}}
  },e=>{clearTimeout(tm);flash('Paramètres illisibles ('+(e?.code||'erreur')+').',true);alertShow('load','Les paramètres de l\'app n\'ont pas pu être chargés : '+humanErr(e?.message||e?.code||'erreur')+'. Réessaie dans un instant.',{reload:true})});
})();
}

/* ---------- texte coupé (« … ») : le texte entier s'affiche au survol ---------- */
function ttCut(el){if(!(el instanceof HTMLElement)||el.matches('.wrap,main,#view,body,html,dialog,details,table,tbody,tr,ul,ol'))return false;
  const cs=getComputedStyle(el);if(cs.overflowX==='visible'&&cs.overflowY==='visible'&&cs.textOverflow!=='ellipsis'&&cs.webkitLineClamp==='none')return false;
  if(cs.overflowX==='auto'||cs.overflowX==='scroll'||cs.overflowY==='auto'||cs.overflowY==='scroll')return false;
  return el.scrollWidth>el.clientWidth+1||el.scrollHeight>el.clientHeight+2}
function ttFull(el){const t=el.tagName==='SELECT'?el.selectedOptions?.[0]?.textContent:el.tagName==='INPUT'||el.tagName==='TEXTAREA'?el.value:el.innerText||el.textContent;return alClean(t)}
document.addEventListener('mouseover',e=>{let el=e.target;
  for(let i=0;i<4&&el&&el!==document.body;i++,el=el.parentElement){
    if(el.title&&el.dataset.tt!=='auto')return;               // titre déjà prévu (ex. code + libellé)
    if(!ttCut(el))continue;
    const full=ttFull(el);if(!full||full.length>600)return;
    if(el.title!==full){el.title=full;el.dataset.tt='auto'}return}
  const t=e.target;if(t instanceof HTMLElement&&(!t.title||t.dataset.tt==='auto')&&t.children.length&&t.children.length<8&&[...t.children].some(ttCut)){const full=ttFull(t);if(full&&full.length<=600&&t.title!==full){t.title=full;t.dataset.tt='auto'}}
},{passive:true});

/* ---------- accessibilité : nom lisible pour chaque champ sans libellé ---------- */
const alClean=t=>String(t||'').replace(/[▲▼↕⇅]/g,'').replace(/\s+/g,' ').trim();
function alHas(el){return (el.labels&&el.labels.length)||el.getAttribute('aria-label')||el.getAttribute('aria-labelledby')||el.title}
function alVal(f){return f.tagName==='SELECT'?alClean(f.selectedOptions?.[0]?.textContent):f.type==='checkbox'?'':alClean(f.value)}
function alText(el){
  let n=el,lvl=0;
  while(n&&lvl<3){let p=n.previousSibling,g=0;
    while(p&&g++<4){const t=p.nodeType===3?alClean(p.textContent):p.nodeType===1&&!p.matches('input,select,textarea,button')&&!p.querySelector('input,select,textarea')?alClean(p.textContent):'';if(t&&t.length<90)return t.replace(/[:：]\s*$/,'');p=p.previousSibling}
    n=n.parentElement;lvl++;if(!n||n.matches('td,th,section,details,form,dialog,#view'))break}
  return ''}
function alName(el){
  const td=el.closest('td');
  if(td){const tb=td.closest('table'),tr=td.parentElement,hr=tb?.tHead?.rows;let head='';
    if(hr&&hr.length){const c=hr[hr.length-1].cells[td.cellIndex];head=c?alClean(c.textContent):''}
    let key='';const cells=[...tr.cells].filter(c=>c!==td);for(const pass of ['input[type=text],input:not([type]),input[type=email],input[type=date]','','select']){for(const c of cells){const f=pass?c.querySelector(pass):null;const k=pass?(f?alVal(f):''):(c.querySelector('input,select,button')?'':alClean(c.textContent));if(k&&k.length<60&&!/^\d+$/.test(k)){key=k;break}}if(key)break}if(!key&&tr.parentElement?.tagName==='TBODY')key='ligne '+(tr.sectionRowIndex+1);
    const t=[head,key].filter(Boolean).join(' — ');if(t)return t}
  return el.placeholder||alText(el)||{quota:'Quota de congés',lieu:'Lieu',nom:'Nom',email:'E-mail',obj:'Objectif',fam:'Famille',coul:'Couleur',date:'Date',lib:'Libellé',code:'Code',actif:'Actif'}[el.dataset.k]||''}
function alScan(){document.querySelectorAll('#view input:not([type=hidden]),#view select,#view textarea,dialog input:not([type=hidden]),dialog select,dialog textarea').forEach(el=>{if(alHas(el))return;const t=alName(el);if(t)el.setAttribute('aria-label',t.slice(0,120))})}
new MutationObserver(()=>{cancelAnimationFrame(alScan.r);alScan.r=requestAnimationFrame(alScan)}).observe(document.body,{childList:true,subtree:true});

/* application installable + ouverture hors ligne */
if('serviceWorker' in navigator&&location.protocol==='https:'||location.hostname==='localhost'){addEventListener('load',()=>navigator.serviceWorker?.register('sw.js').catch(()=>{}))}

/* lien « Aller au contenu » (sans toucher à l'adresse, qui sert à la navigation) */
document.addEventListener('click',e=>{if(e.target.closest('#skipLink')){e.preventDefault();const m=document.getElementById('view');m.focus();m.scrollIntoView({block:'start'})}});

/* bouton « œil » : afficher / masquer le mot de passe dans chaque champ mot de passe */
(()=>{const EYE='<path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/>',EYEOFF='<path d="M17.9 17.9A10.8 10.8 0 0 1 12 19c-7 0-11-7-11-7a19.6 19.6 0 0 1 5.1-5.9M9.9 5.2A10 10 0 0 1 12 5c7 0 11 7 11 7a19.7 19.7 0 0 1-2.2 3.2M14.1 14.1a3 3 0 1 1-4.2-4.2M1 1l22 22"/>';
  const ic=d=>`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const add=inp=>{if(inp.dataset.eye)return;inp.dataset.eye='1';const w=document.createElement('span');w.className='pwf';inp.parentNode.insertBefore(w,inp);w.appendChild(inp);
    const b=document.createElement('button');b.type='button';b.className='pweye';b.setAttribute('aria-label','Afficher le mot de passe');b.setAttribute('aria-pressed','false');b.title='Afficher le mot de passe';b.innerHTML=ic(EYE);w.appendChild(b);
    b.addEventListener('click',e=>{e.preventDefault();const show=inp.type==='password';inp.type=show?'text':'password';b.innerHTML=ic(show?EYEOFF:EYE);const t=show?'Masquer le mot de passe':'Afficher le mot de passe';b.setAttribute('aria-label',t);b.title=t;b.setAttribute('aria-pressed',String(show));inp.focus()})};
  const scan=()=>document.querySelectorAll('input[type=password]:not([data-eye])').forEach(add);
  scan();new MutationObserver(scan).observe(document.body,{childList:true,subtree:true});
  /* remet en mode masqué quand la fenêtre se ferme ou après connexion */
  document.addEventListener('close',e=>{e.target.querySelectorAll?.('input[data-eye]').forEach(i=>{if(i.type==='text')i.nextElementSibling?.click()})},true);
})();
