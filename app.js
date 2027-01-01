if(window.CDM_BLOQUE)throw new Error('Affichage dans un cadre refusé');
{
const PAL={1:'#9DC3E6',2:'#FF8B8B',3:'#FFC000',4:'#DDEBF7',5:'#A9D08E',6:'#F4B6E6',7:'#C9B8E8',8:'#C6EFCE',9:'#F8CBAD',10:'#FFFF66'};
const GRP={E:['#e6dcf5','Entretiens'],C:['#cdeedd','Collectif'],P:['#fcd9db','Accueil / permanences'],I:['#dcedf9','Interne'],A:['#d9dee6','Absences']};
const GFG={E:'#4a2f7a',C:'#0f5a3e',P:'#8a1a22',I:'#0d4a68',A:'#2f3b50'};
const MOIS=['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'];
const MC=['janv','févr','mars','avr','mai','juin','juil','août','sept','oct','nov','déc'];
const JOURS=['dim.','lun.','mar.','mer.','jeu.','ven.','sam.'];
const ROUTES=[['majournee','Ma journée'],['mapage','Ma page'],['aujourdhui',"Aujourd'hui"],['equipe',"Agenda de l'équipe"],['agenda','Agenda d’une ou plusieurs personnes'],['tableau','Tableau de bord'],['bilan','Bilan'],['demandes','Mes demandes'],['encoder','Modifier le planning'],['remplacements','Remplacements'],['historique','Historique'],['atraiter','À régler'],['planif','Planification assistée'],['parametres','Paramètres'],['aide','Aide']];
const narrow=()=>matchMedia('(max-width:820px)').matches;
const ICO={mapage:'<rect x="3" y="3" width="8" height="10" rx="2"/><rect x="13" y="3" width="8" height="6" rx="2"/><rect x="13" y="11" width="8" height="10" rx="2"/><rect x="3" y="15" width="8" height="6" rx="2"/>',atraiter:'<path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9"/>',demandes:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4M12 13v5M9.5 15.5h5"/>',validation:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4M8.5 15l2.5 2.5 4.5-5"/>',remplacements:'<circle cx="9" cy="7" r="4"/><path d="M3 21v-1a6 6 0 0 1 9-5.2M16 11l5 5M21 11l-5 5"/>',planif:'<path d="M15 4V2M15 16v-2M8 9h2M20 9h2M17.8 11.8l1.4 1.4M17.8 6.2l1.4-1.4M12.2 6.2l-1.4-1.4M3 21l9-9"/>',historique:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/>',majournee:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>',accueil:'<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/><path d="M19 20a4 4 0 0 1-4 3h-2"/>',equipe:'<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c.6-3.3 3-5 6-5s5.4 1.7 6 5M14.5 14.5c.8-.4 1.6-.5 2.5-.5 2.3 0 4 1.4 4.5 4"/>',agenda:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4"/><circle cx="12" cy="14.5" r="2"/><path d="M8.5 19.5c.8-1.6 2-2.3 3.5-2.3s2.7.7 3.5 2.3"/>',aujourdhui:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',semaine:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4M7 14h10"/>',mois:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4M7 13h1M11 13h1M15 13h1M7 17h1M11 17h1M15 17h1"/>',encoder:'<path d="M4 20h4L19 9l-4-4L4 16v4z"/><path d="M13 7l4 4"/>',tableau:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',bilan:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/>',parametres:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',aide:'<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>'};
const IC={mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',pin:'<path d="M12 17v5M8 3h8l-1 6 3 4H6l3-4z"/>',alert:'<path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>',swap:'<path d="M7 4L3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/>',calplus:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4M12 12.5v6M9 15.5h6"/>',cal:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4"/>',check:'<path d="M20 6L9 17l-5-5"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',right:'<path d="M9 6l6 6-6 6"/>',left:'<path d="M15 6l-6 6 6 6"/>',down:'<path d="M6 9l6 6 6-6"/>',cake:'<path d="M4 21h16M5 21v-7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v7M5 16c2 1.5 3 1.5 4.6 0 1.6 1.5 3.2 1.500 4.800 0 1.600 1.500 2.600 1.500 4.600 0M12 12V8M12 5.500v.1"/>',equipe:'<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20c.5-3.800 3-6 6.500-6s6 2.200 6.500 6"/><path d="M16 5a3.300 3.300 0 0 1 0 6.300M18 14.400c2 .8 3.200 2.800 3.500 5.600"/>',play:'<path d="M8 5l11 7-11 7z"/>',print:'<path d="M7 9V3h10v6M7 18H5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M7 14h10v7H7z"/>',eye:'<path d="M2 12s3.500-7 10-7 10 7 10 7-3.500 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/>',moon:'<path d="M21 12.800A8.500 8.500 0 1 1 11.200 3a6.600 6.600 0 0 0 9.800 9.800z"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.900 4.900l1.400 1.400M17.700 17.700l1.400 1.400M4.900 19.100l1.400-1.400M17.700 6.300l1.400-1.400"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',edit:'<path d="M12 20h9"/><path d="M16.500 3.500a2.100 2.100 0 0 1 3 3L7 19l-4 1 1-4z"/>',copy:'<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',screen:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',undo:'<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>'};
/* menu court : neuf rubriques ; les pages d'une rubrique sont des onglets en haut de page */
const SECS=[['journee','Ma journée','toi, aujourd’hui',ICO.majournee,['majournee']],['page','Ma page','tes widgets',ICO.mapage,['mapage']],['traiter','À régler','demandes, trous',IC.alert,['atraiter']],['equipe','L’équipe','qui est là, semaine',IC.equipe,['aujourdhui','equipe']],['planifier','Planifier','remplacer, historique',IC.swap,['remplacements','planif','historique']],['demandes','Mes demandes','congé, télétravail',IC.calplus,['demandes']],['chiffres','Chiffres','tableau de bord, bilan',ICO.tableau,['tableau','bilan']],['reglages','Paramètres','agents, règles',ICO.parametres,['parametres']],['aide','Aide','mode d’emploi',ICO.aide,['aide']]];
const secOf=r=>SECS.find(s=>s[4].includes(r==='encoder'||r==='agenda'?'equipe':r))||SECS[0];
const capF=s=>{s=String(s);return s.charAt(0).toUpperCase()+s.slice(1)};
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
let cfg=null,CODE={},ABS={},AG={},FER={},CGE={},CGT=new Set(),DSP={},SGC=new WeakMap(),EMP={},LIEU={},plan=new Map(),ENT=[],unsubPlan=null,planLo=0,planHi='',planVu=9999;
const ui={q:[]};

/* ---------- index ---------- */
function indexCfg(){
  CODE={};ABS={};AG={};FER={};CGE={};DSP={};SGC=new WeakMap();EMP={};LIEU={};CRT={};
  const fg={};(cfg.familles||[]).forEach(f=>fg[f.nom]=f.grp);
  (cfg.codes||[]).forEach(c=>CODE[c.code]={...c,grp:fg[c.fam]||'I'});
  (cfg.absences||[]).forEach(a=>ABS[a.nom]=a);
  (cfg.agents||[]).forEach(a=>AG[a.id]=a);
  (cfg.feries||[]).forEach(f=>FER[f.date]=f.lib);
  (cfg.employeurs||[]).forEach(x=>EMP[x.id]=x);
  (cfg.dispenses||[]).forEach(f=>{if(f.date&&f.emp?.length)(DSP[f.date]=DSP[f.date]||[]).push({lib:String(f.lib||'').trim(),h:+f.h||1,emp:f.emp})});
  (cfg.conges||[]).forEach(f=>{if(!f.date||!f.emp?.length)return;const lib=String(f.lib||'').trim()||'Congé',dj=f.dj||'J';
    for(let s=f.date,g=0;s<=(f.au||f.date)&&g<62;s=addD(s,1),g++){const L=CGE[s]=CGE[s]||[],x=L.find(z=>z.lib===lib&&z.dj===dj);if(x)x.emp=[...new Set([...x.emp,...f.emp])];else L.push({lib,dj,emp:[...f.emp]})}});
  /* demi-journées où tous les collègues actifs ont congé : plus personne à prévoir */
  {const T=(cfg.agents||[]).filter(actif);CGT=new Set();for(const s in CGE){const P=T.filter(a=>!hpAg(a,s));for(const dj of ['M','A'])if(P.length&&P.every(a=>cgAg(a,s,dj)))CGT.add(s+dj)}}
  (cfg.lieux||[]).forEach(l=>LIEU[l.nom]=l);
  CB=[...ACT().map(c=>({v:c.code,l:c.lib,f:c.fam||'Autres'})),...(cfg.absences||[]).map(a=>({v:a.nom,l:'Absence',f:'Absences'}))];
}
const info=c=>CODE[c]?{...CODE[c],abs:false}:ABS[c]?{code:c,lib:c,fam:'Absences',grp:'A',abs:true,coul:ABS[c].coul}:null;
const bg=c=>{const i=info(c);if(!i)return '#e5e5e5';return i.abs?(PAL[i.coul]||'#ccc'):GRP[i.grp]?.[0]||'#eee'};
const lieuBg=l=>PAL[LIEU[l]?.coul]||'#eee';
const bgs=c=>{const i=info(c);return `background:${bg(c)};color:${i?i.abs?'#14233a':GFG[i.grp]||'#14233a':'#14233a'}`};
/* ---------- heures : un créneau habituel par type d'activité, le matin (M) et l'après-midi (A) ---------- */
const CREN0=[{id:'perm',nom:'Permanences (téléphone ou sur place)',M:['08:30','12:00'],A:['13:30','16:00']},{id:'ori1',nom:'Entretien d’orientation 1',M:['08:45','10:15'],A:['13:45','15:15']},{id:'ori2',nom:'Entretien d’orientation 2',M:['10:30','12:00'],A:['','']},{id:'atel',nom:'Ateliers',M:['08:45','12:00'],A:['13:30','16:00']},{id:'info',nom:'Infos et conseils',M:['08:45','12:00'],A:['13:45','16:00']},{id:'bo',nom:'Back-office',M:['08:30','12:00'],A:['13:30','16:00']},{id:'miti',nom:'MITI',M:['',''],A:['13:30','16:00']},{id:'reu',nom:'Réunions',M:['',''],A:['13:30','16:00']},{id:'autre',nom:'Autres activités',M:['08:30','12:00'],A:['13:30','16:00']}];
const crDef=c=>{c=String(c||'').toUpperCase();return /^EI-ORI(-D)?2/.test(c)?'ori2':/^EI-ORI(-D)?1/.test(c)?'ori1':/^AT(ELIER)?[ -]/.test(c)?'atel':/^INFO *& *CONSEIL/.test(c)?'info':/^BACK-?OFF/.test(c)?'bo':/^MITI/.test(c)?'miti':/^R[ÉE]UNION/.test(c)?'reu':/^(PERM|ACC|TEL)\b/.test(c)?'perm':'autre'};
const crens=src=>{const L=(src||cfg)?.creneaux;return Array.isArray(L)&&L.length?L:CREN0};
const crOf=(row,src)=>{const L=crens(src),id=row?.cr||crDef(row?.code);return L.find(x=>x.id===id)||L.find(x=>x.id==='autre')||null};
let CRT={};
const plg=t=>t&&t[0]&&t[1]?t:null;
const halfH=dj=>plg((crens().find(x=>x.id==='perm')||CREN0[0])[dj])||CREN0[0][dj];/* la demi-journée « normale » est celle des permanences */
const usual=(code,dj)=>{const c=CODE[code];if(!c)return null;return plg((CRT[code]||(CRT[code]=crOf(c)||CREN0[8]))[dj])};
/* un créneau qui n'a d'heure que pour l'autre demi-journée : l'activité n'a pas lieu à ce moment-là */
const offH=(code,dj)=>!!CODE[code]&&!usual(code,dj)&&!!usual(code,dj==='M'?'A':'M');
const offTxt=(code,dj)=>`${code} n’a pas lieu ${dj==='M'?'le matin':'l’après-midi'}`;
/* l'heure d'une activité dans une case : celle qui y est écrite (« - » = sans heure), sinon l'heure habituelle */
const hOf=(x,dj)=>{const h=x.h,d=dj||x.dj;if(h==='-')return null;if(h&&/^\d\d:\d\d-\d\d:\d\d$/.test(h))return h.split('-');return d?usual(x.code,d):null};
const hTxt=t=>t?t[0].replace(/^0/,'').replace(':','h')+' – '+t[1].replace(/^0/,'').replace(':','h'):'';
const hCourt=t=>t?t[0].replace(/^0/,'')+'–'+t[1].replace(/^0/,''):'';
const hSpec=(x,dj)=>{const d=dj||x.dj,t=hOf(x,d);if(!t||!d)return null;const n=halfH(d);return t[0]!==n[0]||t[1]!==n[1]?t:null};/* affichée dans les grilles seulement si elle sort de la demi-journée normale */
const hSpan=(e,dj)=>{const l=e.x.map(x=>hOf(x,dj));if(!l.length||l.some(t=>!t))return halfH(dj);return [l.map(t=>t[0]).sort()[0],l.map(t=>t[1]).sort().pop()]};
const hSort=(L,dj)=>L.map((x,i)=>({x,i,t:hOf(x,dj)})).sort((p,q)=>(p.t?p.t[0]:'99').localeCompare(q.t?q.t[0]:'99')||p.i-q.i);
const mins=t=>+t.slice(0,2)*60+ +t.slice(3);
/* une activité telle qu'elle est écrite dans une case : [code, info] ou [code, info, heures] */
const mkA=(c,i,h)=>h?[c,i||'',h]:[c,i||''];
/* un rendez-vous noté dans l'info d'une activité : « 08h45 : Nom Prénom » (l'heure d'abord). Le nom ne se voit que dans l'app :
   ni sur le grand écran, ni dans les impressions, les chiffres, Outlook ou les messages, et il ne se recopie pas à une autre date */
const RDV=/^\d{1,2} ?h ?\d{0,2} ?: ?\S/i,infL=s=>String(s||'').split(' · ').filter(Boolean);
const sansRdv=s=>infL(s).filter(x=>!RDV.test(x)).join(' · ');
const sansNom=s=>infL(s).map(x=>RDV.test(x)?'rendez-vous à '+x.split(/ ?: ?/)[0].replace(/\s/g,'').replace(/^0(?=\d)/,''):x).join(' · ');
/* la même précision écrite deux fois, même avec d'autres petits mots, un pluriel ou une faute de frappe (« métier pénurie » et « Les métiers en pénurie et accessibles ») :
   seule la plus complète reste. Nombres, noms propres et négations ne se confondent pas ; les rendez-vous ne sont jamais touchés */
const INFV=new Set('le la les un une des de du en et à au aux pour avec sur dans par chez'.split(' ')),INFN=new Set('pas non sans sauf ni aucun aucune'.split(' '));
/* les mots importants d'un texte : t le mot simplifié, n un nombre ou une heure, p à comparer strictement (nombre, majuscule) */
const infM=s=>(s.normalize('NFC').replace(/(^|[^\p{L}\p{N}])(?:[ldjmnstc]|qu)['’]/giu,'$1 ').match(/[\p{L}\p{N}]+/gu)||[]).filter(m=>!INFV.has(m.toLowerCase())).map(m=>{const t=norm(m),n=/\d/.test(t);return {n,p:n||m!==m.toLowerCase(),t:n?t.replace(/^0+(?=\d)/,'').replace(/h0+$/,'h'):t.length>4?t.replace(/[sx]$/,''):t}});
/* une seule lettre ajoutée, oubliée, changée ou deux inversées, jamais à la fin du mot (Martin et Martine restent différents) */
const inf1=(a,b)=>{let i=0,j=0;while(i<a.length&&a[i]===b[i])i++;while(j<a.length-i&&j<b.length-i&&a[a.length-1-j]===b[b.length-1-j])j++;const p=a.slice(i,a.length-j),q=b.slice(i,b.length-j);return i>2&&j>0&&(p.length<2&&q.length<2||p.length===2&&q===p[1]+p[0])};
const infQ=(a,b)=>a.t===b.t||!a.p&&!b.p&&Math.min(a.t.length,b.t.length)>5&&inf1(a.t,b.t);
/* tous les mots de A sont-ils dans B ? D'affilée, ou dans le désordre si B ne parle pas d'un autre nombre */
const infI=(A,B)=>{let P=null;for(let y=0;!P&&y+A.length<=B.length;y++)if(A.every((a,x)=>infQ(a,B[y+x])))P=A.map((a,x)=>y+x);
  if(!P){P=[];for(const a of A){const y=B.findIndex((b,k)=>!P.includes(k)&&infQ(a,b));if(y<0)return false;P.push(y)}if(A.some(a=>a.n)&&B.some((b,k)=>b.n&&!P.includes(k)))return false}
  const f=Math.max(...P);return !B.some((b,k)=>k<f&&!P.includes(k)&&INFN.has(b.t))};
const infD=L=>{if(L.length<2)return L;const W=L.map(x=>RDV.test(x)?null:infM(x)),K=[];
  L.map((x,i)=>i).filter(i=>W[i]).sort((i,j)=>W[j].length-W[i].length||L[j].length-L[i].length||i-j).forEach(i=>{if(!K.some(k=>W[i].length?infI(W[i],W[k]):L[i]===L[k]))K.push(i)});
  return L.filter((x,i)=>!W[i]||K.includes(i))};
const infH=s=>infHL(infD(infL(s))),infHL=L=>L.map(x=>RDV.test(x)?`<span class="rdv">${esc(x)}</span>`:`<span class="rdx">${esc(x)}</span>`).join('');
const infC=s=>{const L=infL(s),n=L.filter(x=>RDV.test(x)).length;const T=infD(L.filter(x=>!RDV.test(x))).join(' · ');return [T&&`<span class="rdx">${esc(T)}</span>`,n&&`<span class="rdv">${n} rdv</span>`].filter(Boolean).join(' ')};
/* dans une case étroite : le nom seul si l'heure est déjà celle de l'activité */
const infK=(x,dj)=>infD(infL(x.info)).map(s=>{const m=RDV.test(s)&&/^(\d{1,2}) ?h ?(\d{0,2}) ?: ?(.+)$/i.exec(s);if(!m)return `<span class="rdx">${esc(s)}</span>`;const h=pad(+m[1])+':'+(m[2]||'00').padEnd(2,'0');return `<span class="rdv">${esc(hOf(x,dj)?.[0]===h?m[3]:s)}</span>`}).join('');
const cpA=x=>mkA(x?.[0]||'',x?.[1],x?.[0]?x?.[2]:'');
/* ---------- où une activité peut se faire : à la CDM, en télétravail (TAD), ou les deux (Paramètres → Activités) ---------- */
const siteDef=(code,fam)=>{const c=String(code||'').toUpperCase(),dist=/-D\d?(-HPE)?$|À DISTANCE|^WEB/.test(c);return {cdm:true,tad:dist||!(fam==='Accueil & permanences'&&!isTel(code)&&!isMiti(code)||/^ANI\.SCOL\.?$/.test(c)||/^AT-(ORI )?SANT/.test(c))}};
const siteOf=(row)=>{const d=siteDef(row?.code,row?.fam);return {cdm:row?.cdm??d.cdm,tad:row?.tad??d.tad}};
const fits=(code,lieu)=>{const c=CODE[code];if(!c)return true;const s=siteOf(c),l=String(lieu||'').trim().toUpperCase();return l==='TAD'?s.tad:l==='CDM'?s.cdm:true};
const misplTxt=(L,lieu)=>[...new Set(L)].join(', ')+(new Set(L).size>1?' se font':' se fait')+(String(lieu).toUpperCase()==='TAD'?' seulement à la CDM':' seulement en télétravail');
/* opérateurs : cfg.employeurs=[{id,nom,an?,oui?:[codes],non?:[codes]}] ; an = ne vaut que cette année-là, oui / non = activités toujours / jamais possibles pour ses collègues.
   agent.emp = premier opérateur, agent.empd=[{du:'AAAA-MM-JJ',emp:id|''}] = changements datés.
   agent.emps={2026:id} = ancienne écriture (opérateur d'une année) : toujours lue, remplacée au prochain enregistrement des paramètres */
const sgNet=L=>L.filter((g,i)=>!i||g.emp!==L[i-1].emp),sgAt=(L,s)=>{let r=L[0];for(const g of L)if(g.du<=s)r=g;return r};
/* L avec cet opérateur du … au … ('' = sans limite) ; ce qui était prévu après reprend ensuite */
const sgPut=(L,id,du,au)=>{const fin=au?addD(au,1):'';return sgNet([...L.filter(g=>g.du<du),{du,emp:id},...(fin?[{du:fin,emp:sgAt(L,fin).emp},...L.filter(g=>g.du>fin)]:[])])};
const empSegs=(M,a)=>{const id=k=>M[k]?k:'';let L=[{du:'',emp:id(a?.emp)},...(a?.empd||[]).filter(g=>g.du).map(g=>({du:g.du,emp:id(g.emp)})).sort((p,q)=>p.du<q.du?-1:1)];
  for(const y of Object.keys(a?.emps||{}).sort()){const x=M[a.emps[y]];if(x&&(!x.an||+x.an===+y))L=sgPut(L,x.id,y+'-01-01',y+'-12-31')}return sgNet(L)};
/* d = une date, ou une année : aujourd'hui si c'est l'année en cours, sinon son jour le plus proche */
const dRef=d=>{const c=TODAY.slice(0,4);d=String(d);return d.length>4?d:d===c?TODAY:d>c?d+'-01-01':d+'-12-31'};
const empIn=(M,a,d,L)=>{if(!a)return null;d=dRef(d);const x=M[sgAt(L||empSegs(M,a),d).emp];return x&&(!x.an||+x.an===+d.slice(0,4))?x:null};
const empOf=(a,d)=>{if(!a)return null;let L=SGC.get(a);if(!L)SGC.set(a,L=empSegs(EMP,a));return empIn(EMP,a,d||cfg.annee,L)};
/* présence dans l'équipe : agent.du = arrivée, agent.au = dernier jour, agent.hors=[{du,au}] = interruptions entre deux contrats (tous facultatifs) ; 'av' avant l'arrivée, 'ap' après le départ, 'en' entre deux contrats.
   Un dernier jour l'emporte sur le statut : le collègue reste visible jusqu'à cette date, même s'il est « Inactif ». */
const hpAg=(a,s)=>a?.du&&s<a.du?'av':a?.au&&s>a.au?'ap':a?.hors?.some(h=>h.du<=s&&s<=h.au)?'en':'',dansEq=(a,s,t)=>!(a.du&&a.du>(t||s))&&!(a.au&&a.au<s)&&!a.hors?.some(h=>h.du<=s&&(t||s)<=h.au);
const actif=a=>a.actif!==false||!!a.au;
const dLg=d=>fmt(d,{day:'numeric',month:'long',year:'numeric'}).replace(/^1 /,'1er '),HPL={av:'Avant arrivée',ap:'Après départ',en:'Hors contrat'};
const HPQ={av:'avant son arrivée',ap:'après son départ',en:'entre deux contrats'};
const hpT=(a,k,s)=>k==='av'?'Arrivée le '+dLg(a.du):k==='en'?'De retour le '+dLg(addD(a.hors.find(h=>h.du<=s&&s<=h.au).au,1)):'Dernier jour le '+dLg(a.au);
const empRule=(x,c)=>!x?'':(x.non||[]).includes(c)?'non':(x.oui||[]).includes(c)?'oui':'';
/* activités attribuées : agent.no = codes NON attribués (les absences restent toujours possibles) ; la règle de l'opérateur passe devant */
const isOff=c=>CODE[c]?.actif===false;
const ACT=()=>(cfg.codes||[]).filter(c=>c.actif!==false);
const canDo=(ag,c,s)=>{const i=info(c);if(!i||i.abs)return true;if(isOff(c))return false;const g=empRule(empOf(AG[ag],s),c);return g?g==='oui':!(AG[ag]?.no||[]).includes(c)};
const isWork=s=>{const w=pd(s).getDay();return w>0&&w<6&&!FER[s]};
/* congé donné par l'opérateur : cfg.conges=[{date,au?,dj:'J'|'M'|'A',lib,emp:[id]}].
   Le libellé si ce collègue en bénéficie, sinon '' ; sans demi-journée demandée : la journée entière seulement. Jamais pris sur le solde. Les jours fériés (FER) valent pour toute l'équipe. */
const cgAg=(a,s,dj)=>{const x=CGE[s]&&isWork(s)&&!hpAg(a,s)?empOf(a,s):null;if(!x)return '';const h=j=>CGE[s].find(z=>z.emp.includes(x.id)&&(z.dj==='J'||z.dj===j))?.lib||'';if(dj)return h(dj);const m=h('M');return m&&h('A')?m:''};
const empNom=id=>EMP[id]?.nom||'';
/* dispense de service : cfg.dispenses=[{date,h,lib,emp:[id]}] ; la personne travaille mais peut terminer h heures plus tôt. Ni absence ni congé : besoins, demandes et soldes ne changent pas.
   opérateur.dsp / opérateur.dst = précision affichée aux collègues sur place / en télétravail */
const dsDay=(a,s)=>{const x=DSP[s]&&isWork(s)?empOf(a,s):null;return x?DSP[s].find(z=>z.emp.includes(x.id))||null:null};
/* elle porte sur la dernière demi-journée prestée : l'après-midi, sinon le matin */
const dsAg=(a,s,dj)=>{const d=a&&dsDay(a,s);if(!d)return null;const non=k=>{const e=eff(a.id,s,k);return e.ab||e.pI};return (dj==='A'?!non('A'):non('A')&&!non('M'))?d:null};
const dsMom=(a,s)=>dsAg(a,s,'A')?'A':dsAg(a,s,'M')?'M':'';
const dsH=h=>(h=+h||1)<1?Math.round(h*60)+' min':Math.floor(h)+' h'+(h%1?' '+pad(Math.round(h%1*60)):'');
const dsT=d=>`peut terminer ${dsH(d.h)} plus tôt`+(d.lib?' ('+d.lib+')':'');
const dsChip=(a,s,dj)=>{const d=dsAg(a,s,dj);return d?`<span class="dsp" title="${esc('Dispense de service : '+dsT(d))}">${svg(IC.clock,11)}fin −${dsH(d.h)}</span>`:''};
const dsPart=(s,court)=>isWork(s)?(DSP[s]||[]).map(f=>{const N=f.emp.map(empNom).filter(Boolean);return (f.lib||'Dispense de service')+', fin '+dsH(f.h)+' plus tôt ('+(court&&N.length>2?N.length+' opérateurs':N.join(', '))+')'}).join(' · '):'';
const dsNote=s=>{const L=agents(false,s).filter(a=>dsMom(a,s)),G=new Map();L.forEach(a=>{const k=dsH(dsDay(a,s).h);G.set(k,[...(G.get(k)||[]),a.nom])});return L.length?`<div class="note dsn">${svg(IC.clock,17)}<span>Dispense de service : ${[...G].map(([k,N])=>`<b>${esc(etL(N))}</b> ${N.length>1?'peuvent':'peut'} terminer ${k} plus tôt`).join(' ; ')}.</span></div>`:''};
/* tout ce que les opérateurs donnent ce jour-là, pour les en-têtes et les bulles */
const opPart=(s,court)=>[cgPart(s,court),dsPart(s,court)].filter(Boolean).join(' · '),opTit=s=>[cgPart(s)&&'Congé : '+cgPart(s),dsPart(s)&&'Dispense de service : '+dsPart(s)].filter(Boolean).join('. ');
/* les congés d'un jour, avec leurs opérateurs ; court : pour un en-tête étroit */
const cgPart=(s,court)=>isWork(s)?(CGE[s]||[]).map(f=>{const N=f.emp.map(empNom).filter(Boolean);return f.lib+(f.dj==='J'?'':', '+djT(f.dj))+' ('+(court&&N.length>2?N.length+' opérateurs':N.join(', '))+')'}).join(' · '):'';
/* demi-journée sans encodage et non prestée : congé donné par l'opérateur, temps partiel, avant l'arrivée ou après le départ */
const pIl=e=>e.hp?HPL[e.hp]:e.cg?FL_C:INACT(),pIs=e=>bgs(e.hp?INACT():pIl(e)),pIt=e=>e.hp?hpT(e.a,e.hp,e.hs):e.cg?'Congé donné par l’opérateur : '+e.cg:'Horaire type : temps partiel',
  pIc=(e,cls='chip')=>`<span class="${cls} virt${e.cg?' cgc':''}${e.hp?' hpc':''}" style="${e.hp?'':pIs(e)}" title="${esc(pIt(e))}">${e.hp&&cls==='chip'?HPL[e.hp].replace(/ (.*)/,' <small class="hh1">$1</small>'):esc(pIl(e))}${e.cg&&cls==='chip'?'<small class="hh1">opérateur</small>':''}</span>`;
/* planning continu : cfg.annee = l'année de ce qui est affiché (jour, semaine, mois ou chiffres), voir yrCtx ; cfg.anneeBase = l'année à laquelle se rapportent agent.quota et les objectifs */
const yOf=s=>+String(s).slice(0,4),yNow=()=>yOf(TODAY);
let YAGY=new Map(),ENTY=new Map();const YAG0=new Set();
const yagY=y=>YAGY.get(+y)||YAG0;/* agents ayant du planning cette année-là (actifs ou non) */
/* s, t = seulement ceux qui sont dans l'équipe ce jour-là ou pendant cette période (ou qui y ont déjà quelque chose d'encodé) */
const encAg=(a,s,t)=>{for(let d=s;d<=(t||s);d=addD(d,1))if(acts(getCell(a.id,d,'M')).length||acts(getCell(a.id,d,'A')).length)return true;return false};
/* dans l'équipe une année donnée : avant l'année de base, ceux qui y ont du planning ; ensuite, les actifs */
const agYr=(a,y)=>{const b=+(cfg.anneeBase||cfg.annee),e=yagY(y).has(a.id);return y<b?e:actif(a)&&(dansEq(a,y+'-01-01',y+'-12-31')||e)||y>b&&e};
const agents=(all,s,t)=>{const L=cfg?.agents||[];if(all)return L;if(!s)return L.filter(a=>agYr(a,+cfg.annee));const f=t||s,Y=[];
  for(let y=yOf(s);y<=yOf(f);y++)Y.push([y,s>y+'-01-01'?s:y+'-01-01',f<y+'-12-31'?f:y+'-12-31']);
  return L.filter(a=>Y.some(([y,d,e])=>agYr(a,y)&&(dansEq(a,d,e)||encAg(a,d,e))))};
/* dans l'équipe au moins une de ces années ; l'équipe de l'année d'une date */
const agSur=(...Y)=>(cfg?.agents||[]).filter(a=>Y.some(y=>agYr(a,y))),agAt=s=>agSur(yOf(s));
/* celles et ceux sur qui on peut encore compter, d'aujourd'hui à la fin de l'année prochaine */
const agVenir=()=>{const Y=[];for(let y=yNow();y<=yrMax();y++)Y.push(y);return agSur(...Y).filter(a=>dansEq(a,TODAY,calMax()))};
/* qui est affiché : l'agenda suit son propre choix (toute l'équipe, moi, des prénoms), Aujourd'hui son filtre */
const quiF=()=>route==='equipe'||route==='encoder'?(ui.grf?ui.ag.ids:[]):route==='agenda'?[]:ui.q;
const shown=(s,t)=>{const q=quiF();return agents(false,s,t).filter(a=>!q.length||q.includes(a.id))};
const docId=(ag,ym)=>ym+'~'+ag;
let PUBH=null;/* lecteurs : planning visible jusqu'à cette date */
const getCell=(ag,s,dj)=>PUBH&&s>PUBH?null:plan.get(docId(ag,s.slice(0,7)))?.cells?.[s.slice(8)+dj]||null;
const acts=(c,dj)=>(c?.a||[]).map((x,i)=>({code:x?.[0]||'',info:x?.[1]||'',r:i+1,h:x?.[2]||'',dj})).filter(x=>x.code);

/* horaire type : agent.hor = [{du:'AAAA-MM-JJ', h:{'1M':'TAD','3A':'I',…}}] (jour 1=lundi … 5=vendredi ; 'I' = inactivité) */
const INACT=()=>(cfg.absences||[]).find(x=>String(x.nom).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'')==='inactivite')?.nom||'Inactivité';
const isInact=c=>c===INACT();
const horWk=(p,s)=>Math.round((pd(monday(s))-pd(monday(p.du)))/6048e5);/* semaines depuis le début de la période */
const horB=(p,s)=>!!p?.alt&&Math.abs(horWk(p,s))%2===1;
function horOf(a,s){let r=null;for(const h of (a?.hor||[]))if(h.du&&h.du<=s&&(!r||h.du>=r.du))r=h;return r?(horB(r,s)?(r.h2||{}):r.h):null}
const pat=(a,s,dj)=>{const h=horOf(a,s);return h?h[pd(s).getDay()+dj]||'':''};
function eff(agId,s,dj){
  const a=AG[agId],c=getCell(agId,s,dj),x=acts(c,dj),hp=a&&!x.length&&isWork(s)?hpAg(a,s):'',p=a&&!hp&&isWork(s)?pat(a,s,dj):'',ign=!!c?.x,cg=x.length||hp||!ign&&p==='I'?'':cgAg(a,s,dj);
  const pI=!!hp||!!cg||!ign&&p==='I'&&!x.length,pL=!ign&&p&&p!=='I'?p:'';
  const ab=x[0]?!!info(x[0].code)?.abs:pI;
  return {a,c,x,p,ign,cg,hp,hs:s,pI,pL,lieu:ab?'':(c?.l||pL||a?.lieu||''),lieuV:!ab&&!c?.l&&!!pL,ab};
}
function build(){
  PUBH=!canW&&cfg.publie?cfg.publie:null;ENTY=new Map();YAGY=new Map();
  for(const doc of plan.values())if(doc.cells&&Object.keys(doc.cells).length){const y=yOf(doc.mois);if(!YAGY.has(y))YAGY.set(y,new Set());YAGY.get(y).add(doc.agent)}
  ENT=entY(cfg.annee);
}
/* tout ce qui est encodé une année donnée, calculé à la demande et gardé jusqu'au prochain changement du planning */
const entY=y=>{y=+y;let L=ENTY.get(y);if(!L)ENTY.set(y,L=entBuild(y));return L};
const entR=(a,b)=>{const L=[];for(let y=yOf(a);y<=yOf(b);y++)L.push(...entY(y).filter(e=>e.d>=a&&e.d<=b));return L};
function entBuild(y){
  const ENT=[];
  for(const doc of plan.values()){
    const ag=AG[doc.agent];if(!ag||yOf(doc.mois)!==y)continue;
    for(const k in doc.cells||{}){
      const c=doc.cells[k];if(!c)continue;
      const d=doc.mois+'-'+k.slice(0,2),dj=k[2];if(PUBH&&d>PUBH)continue;
      const p=isWork(d)&&!c.x?pat(ag,d,dj):'',pl=p&&p!=='I'?p:'';
      for(const x of acts(c)){
        const i=info(x.code);
        ENT.push({d,m:+doc.mois.slice(5),ag:doc.agent,dj,code:x.code,r:x.r,info:x.info,h:x.h,abs:!!i?.abs,fam:i?i.fam:'(code inconnu)',lieu:i?.abs?'':(c.l||pl||ag.lieu)});
      }
    }
  }
  // inactivités issues de l'horaire type, sur les demi-journées sans encodage
  const IN=INACT();
  for(const ag of cfg.agents||[]){
    if(!(ag.hor||[]).length)continue;
    for(let s=y+'-01-01';s.startsWith(String(y));s=addD(s,1)){
      if(!isWork(s)||hpAg(ag,s))continue;
      for(const dj of ['M','A']){
        if(pat(ag,s,dj)!=='I')continue;
        const c=getCell(ag.id,s,dj);if(c?.x||acts(c).length)continue;
        ENT.push({d:s,m:+s.slice(5,7),ag:ag.id,dj,code:IN,r:1,info:'',abs:true,fam:'Absences',lieu:'',virt:true});
      }
    }
  }
  return ENT;
}
/* ---------- plusieurs années dans un seul planning continu ---------- */
const yrBase=()=>cfg?.anneeBase||cfg?.annee;
/* de la première année qui a un planning à la fin de l'année prochaine */
const yrMin=()=>Math.min(yNow()-1,yrBase()-1,...(cfg?.anneesData||[]).map(Number).filter(Boolean)),yrMax=()=>Math.max(yNow(),+yrBase())+1;
const calMin=()=>yrMin()+'-01-01',calMax=()=>yrMax()+'-12-31';
/* années proposées dans les Chiffres : celles qui ont un planning, plus l'année en cours et celle de base */
const yrList=()=>[...new Set([yNow(),+yrBase(),...(cfg?.anneesData||[]).map(Number).filter(Boolean),...YAGY.keys()])].filter(y=>y>=yrMin()&&y<=yrMax()).sort();
/* un mois affiché : o.month et son année o.mY (o = ui ou ui.ag) */
const mSet=(o,s)=>{o.month=+s.slice(5,7);o.mY=yOf(s)},mStr=o=>o.mY+'-'+pad(o.month)+'-01',mNb=o=>new Date(o.mY,o.month,0).getDate();
const mGo=(o,n)=>{if(!n)return mSet(o,defDay());const d=pd(mStr(o)),s=iso(new Date(d.getFullYear(),d.getMonth()+n,1));if(s>=calMin()&&s<=calMax())mSet(o,s)};
const wGo=(w,n)=>{if(!n)return monday(defDay());const s=addD(w,7*n);return addD(s,4)>=calMin()&&s<=calMax()?s:w};
const dGo=(d,n)=>{if(!n)return defDay();const s=nextWork(d,n);return s>=calMin()&&s<=calMax()?s:d};
/* l'année suit ce qui est affiché : personne ne la choisit, sauf dans les Chiffres (ui.yC) */
function yrVu(r){const g=ui.ag;
  switch(r){
    case 'majournee':return yOf(ui.mj||defDay());
    case 'aujourdhui':return yOf(ui.day);
    case 'equipe':return ui.eq==='w'?yOf(addD(ui.week,2)):ui.mY;
    case 'encoder':return PZ.scope==='d'?yOf(ui.day):PZ.scope==='w'?yOf(addD(ui.week,2)):ui.mY;
    case 'agenda':return g.mode==='m'?g.mY||yOf(ui.day):yOf(addD(g.week||monday(ui.day),2));
    case 'tableau':case 'bilan':return ui.yC||(ui.yC=yNow());
    case 'parametres':return +yrBase();
  }return yNow()}
function yrCtx(r){if(!cfg||!ui.day)return;const y=+yrVu(r||route)||yNow();if(+cfg.annee!==y){cfg.annee=y;ENT=entY(y)}if(planLo&&y<planLo)subPlan(y)}
/* le planning de cette année est-il arrivé ? */
const planOk=y=>ready&&(y||+cfg.annee)>=planVu;
/* attend le planning d'une année (sauvegarde, effacement) */
async function planDe(y){if(y<planLo)subPlan(y);for(let k=0;k<130&&!planOk(y);k++)await new Promise(r=>setTimeout(r,150));if(!planOk(y))throw new Error(`le planning ${y} ne répond pas`)}
/* passage à la nouvelle année, tout seul : les quotas et objectifs de l'année finie sont gardés, ceux notés à l'avance prennent le relais, sinon ils sont repris tels quels */
function yrRoule(c){const n=yNow();let b=+c.annee;if(!b||b>=n)return false;const vus=[];
  for(;b<n;b++){vus.push(b);const m=b+1,go=(L,k,ks)=>(L||[]).forEach(o=>{if(o[k]!=null||o[ks]?.[m]!=null)o[ks]={...(o[ks]||{}),[b]:o[k]??0};if(o[ks]?.[m]!=null){o[k]=o[ks][m];delete o[ks][m]}});
    go(c.agents,'quota','quotas');go(c.familles,'obj','objs');go(c.codes,'obj','objs')}
  c.annee=n;delete c.nextOpen;c.anneesData=[...new Set([...(c.anneesData||[]).map(Number),...vus])];return true}
const cfgW=o=>{const x={...(o||cfg)};x.annee=+(x.anneeBase||x.annee);delete x.anneeBase;return x};
const quotaOf=(a,y)=>{const q=a?.quotas?.[y||cfg.annee];return +(q??a?.quota)||0};
const objOf=f=>{const o=f?.objs?.[cfg.annee];return o??f?.obj};
/* Paramètres : quotas et objectifs se notent pour cette année et la suivante. « quota » et « obj » valent pour l'année de base (draft.annee), « quotas » et « objs » pour les autres ; vide = comme l'année de base */
const qYrs=()=>[yNow(),yNow()+1],qK={quota:'quotas',obj:'objs'},qGet=(o,k,y)=>y===+draft.annee?o[k]:o[qK[k]]?.[y],qPh=(o,k,y)=>y===+draft.annee?'':o[k]??'';
const qSet=(o,k,y,v)=>{v=v===''||v==null||isNaN(+v)?null:Math.max(0,+v);if(y===+draft.annee){o[k]=v;return}const m=qK[k],M={...(o[m]||{})};if(v==null)delete M[y];else M[y]=v;if(Object.keys(M).length)o[m]=M;else delete o[m]};
const qIn=(t,i,k,y,o,l,dis)=>`<input type="number" min="0" step="any" data-qy="${t}|${i}|${k}|${y}" value="${esc(qGet(o,k,y)??'')}" placeholder="${esc(qPh(o,k,y))}" aria-label="${esc(l)}" ${dis}>`;
document.addEventListener('input',e=>{const q=e.target.dataset?.qy;if(!q||!draft||!canA)return;const [t,i,k,y]=q.split('|');qSet(draft[t][+i],k,+y,e.target.value)});
/* où en est un objectif : n = planifié (réalisé compris), done = réalisé, fini = période terminée */
const objEtat=(n,done,ob,fini)=>{if(!ob)return null;const r=ob-n,det=`${plur(done,'activité réalisée','activités réalisées')}, ${nf(n-done)} encore ${n-done<2?'prévue':'prévues'}, pour un objectif de ${nf(ob)}`;
  if(done>=ob)return {k:'fait',cl:'p-up',r:0,t:'Objectif atteint'+(done>ob?` (+${nf(done-ob)})`:''),det};
  if(r<=0)return {k:'couvert',cl:'p-ok',r:0,t:'Objectif couvert par le planning',det};
  return {k:'reste',cl:'p-low',r,t:fini?`Il manquait ${nf(r)} pour atteindre l’objectif`:`Encore ${nf(r)} pour atteindre l’objectif`,det}};
/* aujourd'hui, ou le prochain jour ouvré */
function defDay(){let s=TODAY,g=0;while(!isWork(s)&&g++<15)s=addD(s,1);return s}
const monday=s=>{const w=pd(s).getDay()||7;return addD(s,1-w)};


/* ---------- anniversaires (jour et mois seulement, jamais l'année) ---------- */
function bdDay(a,y){const m=a?.annivOk!==false&&/^\d\d-\d\d$/.test(a?.anniv||'')?a.anniv:'';if(!m)return '';let d=y+'-'+m;if(m==='02-29'&&!(y%4===0&&(y%100||y%400===0)))d=y+'-02-28';
  let g=0;while(!isWork(d)&&g++<6)d=addD(d,-1);return d}   /* fêté le jour ouvré précédent si week-end ou férié */
const bdOn=(a,s)=>!!a&&!hpAg(a,s)&&bdDay(a,+s.slice(0,4))===s;
function cake(a,days){const L=[].concat(days);const s=L.find(x=>bdOn(a,x));if(!s)return '';const real=(s.slice(0,4))+'-'+a.anniv;
  return ` <span class="bday" title="${esc(`Anniversaire ${deN(a.nom)} : ${fmt(real,{weekday:'long',day:'numeric',month:'long'})}${real!==s?` (fêté le ${fmt(s,{weekday:'long',day:'numeric'})})`:''}`)}" aria-label="Anniversaire">${svg(IC.cake,14)}</span>`}
/* ---------- rendering helpers ---------- */
function grpX(x){const m=[];for(const a of x){const g=m.find(z=>z.code===a.code),t=a.dj?hOf(a):null,sp=a.dj&&hSpec(a);if(g){g.n++;if(a.info)g.infos.push(a.info)}else m.push({code:a.code,n:1,infos:a.info?[a.info]:[],hs:[],sp:[]});const G=g||m[m.length-1];if(t)G.hs.push(hTxt(t));if(sp)G.sp.push(hCourt(sp))}return m}
const chipG=(g,cls='chip',extra='')=>`<span class="${cls}" data-code="${esc(g.code)}" style="${bgs(g.code)}" title="${esc(g.code+' — '+(info(g.code)?.lib||'Code inconnu')+(g.n>1?' ×'+g.n:'')+(g.hs?.length?' — '+[...new Set(g.hs)].join(' et '):'')+(g.infos.length?' — '+g.infos.join(' · '):''))}"${extra}>${cls==='c1'&&g.n>1?`<b class="xn">${g.n}×</b>`:''}${esc(g.code)}${cls!=='c1'&&g.n>1?`<b class="xn">×${g.n}</b>`:''}${cls!=='c1'&&g.sp?.length?`<small class="hh1">${[...new Set(g.sp)].join('<br>')}</small>`:''}</span>`;
function chips(e,noL){
  const rv=e.x.some(x=>x.code!==e.x[0].code||infL(x.info).some(s=>RDV.test(s)));/* avec plusieurs activités ou un rendez-vous, chaque info va juste sous son activité */
  let h=grpX(e.x).map(g=>{const i=rv?[...new Set(e.x.filter(x=>x.code===g.code&&x.info).map(x=>infK(x)))].join(''):'';return chipG(g)+(i?`<span class="inf">${i}</span>`:'')}).join('');
  if(e.pI)h+=pIc(e);
  if(!noL&&e.lieu&&e.lieu!==e.a.lieu)h+=` <span class="lieu${e.lieuV?' virt':''}" style="background:${lieuBg(e.lieu)}" title="${e.lieuV?'Horaire type':'Lieu encodé'}">${lieuIco(e.lieu)}${esc(e.lieu)}</span>`;
  const inf=rv?'':[...new Set(e.x.filter(x=>x.info).map(x=>infK(x)))].join('');
  if(inf)h+=`<span class="inf">${inf}</span>`;
  return h;
}
function legend(){
  const B=(k,v,sw,t,ic='')=>`<button type="button" class="lg${ui.it&&ui.it.k===k&&ui.it.v===v?' on':''}" data-it="${k}|${esc(v)}" title="Filtrer sur « ${esc(t)} »"><span class="sw" style="background:${sw}"></span> ${ic}${esc(t)}</button>`;
  return `<div class="legend">${Object.entries(GRP).filter(([k])=>k!=='A').map(([g,v])=>B('grp',g,v[0],v[1])).join('')}
  <span>· Absences :</span>${(cfg.absences||[]).map(a=>B('code',a.nom,PAL[a.coul],a.nom)).join('')}
  <span>· Lieux :</span>${(cfg.lieux||[]).map(l=>B('lieu',l.nom,PAL[l.coul],l.nom,lieuIco(l.nom))).join('')}</div>`;
}
/* ---------- filtre par élément (code, catégorie, lieu…) ---------- */
ui.it=null;
function itMatch(e){const it=ui.it;if(!it)return true;const v=it.v;
  if(it.k==='lieu')return !e.ab&&e.lieu===v;
  if(it.k==='code')return e.x.some(x=>x.code===v)||(e.pI&&v===pIl(e));
  if(it.k==='absany')return e.ab&&!e.pI&&!(e.x[0]&&isInact(e.x[0].code));
  if(it.k==='fam')return e.x.some(x=>info(x.code)?.fam===v)||(v==='Absences'&&e.ab);
  if(it.k==='grp')return e.x.some(x=>info(x.code)?.grp===v)||(v==='A'&&e.ab);
  return true}
function itChip(){const it=ui.it,v=it.v;
  if(it.k==='lieu')return `<span class="lieu" style="background:${lieuBg(v)}">${lieuIco(v)}${esc(v)}</span>`;
  if(it.k==='code')return `<span class="chip" style="${bgs(v)}">${esc(v)}</span> <span class="muted">${esc(info(v)?.lib&&info(v).lib!==v?info(v).lib:'')}</span>`;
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
    b.querySelectorAll('[data-agd]').forEach(td=>{const ok=ui.ag.ids.some(a=>['M','A'].some(dj=>itMatch(eff(a,td.dataset.agd,dj))));td.classList.toggle('hit',ok);td.classList.toggle('dim',!ok);if(ok)n++});
    b.querySelectorAll('[data-agxd]').forEach(x=>{const [a,s2]=x.dataset.agxd.split('|');x.classList.toggle('dim',!['M','A'].some(dj=>itMatch(eff(a,s2,dj))))});
    if(route==='agenda')unit=ui.ag.mode==='w'?'demi-journée(s)':'jour(s)';
    else b.querySelectorAll('tbody tr').forEach(tr=>{if(!tr.querySelector('[data-ag][data-d]'))return;const ok=!!tr.querySelector('.hit');tr.hidden=!ok;if(ok)n++});
  }
  const bar=document.createElement('div');bar.className='itbar';
  bar.innerHTML=`<span>Filtre :</span> ${itChip()} <span class="muted">· ${n} ${unit}</span><button type="button" class="btn" data-itclr>Effacer le filtre</button>`;
  b.prepend(bar);
}
/* sélection de plusieurs agents */
const MP={q:{get:()=>ui.q,set:v=>{ui.q=v;body()},all:'Tous les agents'},fa:{get:()=>F.ags,set:v=>{F.ags=v;fDone=false;fPreview()},all:"Toute l'équipe (agents actifs)"},tb:{get:()=>ui.tb.ags,set:v=>{ui.tb.ags=v;body()},all:'Tous les agents'}};
const mpLabel=k=>{const v=MP[k].get();return !v.length?MP[k].all:v.length<=2?v.map(id=>AG[id]?.nom||'?').join(', '):`${v.length} agents`};
/* q : l'équipe du jour affiché */
const mpAg=k=>{if(k==='cw'&&CW.from&&CW.to)return agents(false,CW.from,addD(CW.to,4));if(k!=='q')return agents();return agSur(yOf(ui.day),yOf(ui.day))};
const agPick=(k,cap='Agents',w=200)=>`<div class="mp" data-mp="${k}"><span class="mpc">${cap}</span><button type="button" class="mpb" aria-haspopup="true" aria-expanded="false" style="min-width:${w}px"><span class="mpl">${esc(mpLabel(k))}</span>${svg('<path d="M6 9l6 6 6-6"/>',16)}</button>
 <div class="mpp" hidden role="group" aria-label="${cap}"><label class="mpall"><input type="checkbox" data-mpall ${(()=>{const v=MP[k].get();return !v.length||v.length===mpAg(k).length?'checked':''})()}> <span>${k==='fa'?'Toute l’équipe':'Tous les agents'}</span><small class="mpn"></small></label>
 <div class="mpl2">${mpAg(k).map(a=>`<label><input type="checkbox" value="${esc(a.id)}" ${!MP[k].get().length||MP[k].get().includes(a.id)?'checked':''}> ${esc(a.nom)}</label>`).join('')}</div><button type="button" class="btn pri mpok" data-mpok>Valider</button></div></div>`;
const search=()=>agPick('q','Agents');
/* garde le menu ouvert dans l'écran (téléphone) */
function mpCale(p){p.style.translate='';const r=p.getBoundingClientRect(),L=document.documentElement.clientWidth-12,G=Math.max(12,(p.closest('dialog')||$('#view'))?.getBoundingClientRect().left||0),d=r.left<G?G-r.left:r.right>L?L-r.right:0;if(d)p.style.translate=Math.round(d)+'px 0';
  const l=p.querySelector('.mpl2');if(!l||p.closest('dialog'))return;const y=l.scrollTop;l.style.maxHeight='';const nb=$('#bnav')?.offsetHeight||0,t=p.getBoundingClientRect().bottom-(innerHeight-nb-10);if(t>0)l.style.maxHeight=Math.max(150,l.clientHeight-t)+'px';l.scrollTop=y;const o=p.getBoundingClientRect().bottom-(innerHeight-nb-10);if(o>1)scrollBy(0,o)}
function mpAll(box){const n=box.querySelectorAll('.mpl2 input').length,c=box.querySelectorAll('.mpl2 input:checked').length,t=box.querySelector('[data-mpall]');if(t){t.checked=c===n&&n>0;t.indeterminate=c>0&&c<n}const s=box.querySelector('.mpn');if(s)s.textContent=c===n?n:`${c} sur ${n}`}
function mpSync(box){mpAll(box);const k=box.dataset.mp,v=[...box.querySelectorAll('.mpl2 input:checked')].map(i=>i.value);MP[k].set(v.length===box.querySelectorAll('.mpl2 input').length&&k!=='fa'?[]:v);box.querySelector('.mpl').textContent=mpLabel(k)}
document.addEventListener('click',e=>{
  const b=e.target.closest('.mpb');
  if(b){const box=b.closest('.mp'),p=box.querySelector('.mpp'),open=p.hidden;document.querySelectorAll('.mpp').forEach(x=>{x.hidden=true;x.previousElementSibling?.setAttribute('aria-expanded','false')});p.hidden=!open;if(open){mpAll(box);mpCale(p)}b.setAttribute('aria-expanded',String(open));return}
  const ok=e.target.closest('[data-mpok]');
  if(ok){const p=ok.closest('.mpp');p.hidden=true;p.previousElementSibling?.setAttribute('aria-expanded','false');p.previousElementSibling?.focus();return}
  if(!e.target.closest('.mpp'))document.querySelectorAll('.mpp').forEach(x=>{if(!x.hidden){x.hidden=true;x.previousElementSibling?.setAttribute('aria-expanded','false')}});
});
document.addEventListener('change',e=>{const i=e.target;if(i.matches?.('[data-mpall]')){const box=i.closest('.mp');box.querySelectorAll('.mpl2 input').forEach(x=>x.checked=i.checked);mpSync(box);return}if(i.matches?.('.mpl2 input'))mpSync(i.closest('.mp'))});
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('.mpp').forEach(x=>x.hidden=true)});
const emptyNote=()=>ready&&!plan.size?`<div class="note">Aucun planning encodé pour l’instant. Pour reprendre un fichier Excel, va dans <a href="#parametres">Paramètres</a> → « Sauvegarde et import Excel ». Sinon, clique sur une case pour encoder.</div>`:'';
const roNote=()=>canW?'':`<div class="note">Tu consultes le planning (consultation seule). L'encodage est réservé aux personnes désignées.</div>`;

document.addEventListener('mouseover',e=>{const c=e.target.closest?.('#tBi td,#tBi th');const t=$('#tBi');if(!t)return;t.querySelectorAll('.hc').forEach(x=>x.classList.remove('hc'));if(!c||c.cellIndex<2)return;const i=c.cellIndex;t.querySelectorAll('tr').forEach(r=>r.cells[i]?.classList.add('hc'))});

/* rappels hors planning (responsable, partenaires, événements) */
function rpDay(r,y){if(r.type==='event')return r.date&&r.date.startsWith(String(y))?r.date:'';if(!/^\d\d-\d\d$/.test(r.md||''))return '';let d=y+'-'+r.md;if(r.md==='02-29'&&!(y%4===0&&(y%100||y%400===0)))d=y+'-02-28';return d}
function rpEff(r,d){const we=r.we||'avant';if(we==='jour'||isWork(d))return d;let x=d,g=0;const k=we==='apres'?1:-1;while(!isWork(x)&&g++<10)x=addD(x,k);return x}
function rpFrom(e,n){let x=e,k=0,g=0;while(k<n&&g++<30){x=addD(x,-1);if(isWork(x))k++}return x}
function rpDue(s){const y=+s.slice(0,4),out=[];for(const r of (cfg?.rappels||[])){for(const yy of [y,y+1]){const d=rpDay(r,yy);if(!d)continue;const e=rpEff(r,d),from=rpFrom(e,+r.avant||0);if(s>=from&&s<=e)out.push({r,d,e,days:Math.round((pd(d)-pd(s))/864e5)})}}return out.sort((a,b)=>a.d<b.d?-1:1)}
function rpTxt(x){const r=x.r,when=x.days===0?'aujourd\'hui':x.days===1?'demain':x.days===-1?'hier':x.days<0?`${fmt(x.d,{weekday:'long',day:'numeric',month:'long'})} (il y a ${-x.days} jours)`:`${fmt(x.d,{weekday:'long',day:'numeric',month:'long'})} (dans ${x.days} jours)`;
  return r.type==='event'?`${r.qui} : ${when}${r.note?' — '+r.note:''}`:`Anniversaire ${deN(r.qui)} ${when}${r.note?' — '+r.note:''}`}

function rpIco(s){const L=(cfg?.rappels||[]).filter(r=>{const d=rpDay(r,+s.slice(0,4));return d&&(d===s||rpEff(r,d)===s)});return L.length?` <span class="bday" title="${esc(L.map(r=>(r.type==='event'?r.qui:'Anniversaire '+deN(r.qui))+(rpEff(r,rpDay(r,+s.slice(0,4)))!==rpDay(r,+s.slice(0,4))?` (le ${fmt(rpDay(r,+s.slice(0,4)),{weekday:'long',day:'numeric'})})`:'')+(r.note?' — '+r.note:'')).join(' · '))}">${svg(L.some(r=>r.type!=='event')?IC.cake:IC.pin,14)}</span>`:''}
/* message d'anniversaire à la connexion (une fois par jour) */
function bdGreet(){if(!cfg||!ready)return;const k='cdm-bd-'+TODAY;let seen={};try{seen=JSON.parse(localStorage.getItem(k)||'{}')}catch{}
  const me=myAgent();
  if(me&&bdOn(me,TODAY)&&!seen.me){seen.me=1;bdParty(me)}
  const L=agAt(TODAY).filter(o=>o.id!==me?.id&&bdOn(o,TODAY));
  if(L.length&&!seen.team){seen.team=1;alertShow('bd',`Aujourd'hui, c'est l'anniversaire ${deN(L.map(o=>o.nom).join(', ').replace(/, ([^,]*)$/,' et $1'))} : pense à le lui souhaiter !`,{kind:'ok',auto:15000})}
  const RP=rpDue(TODAY);if(RP.length&&!seen.rp){seen.rp=1;alertShow('rp',RP.map(rpTxt).join('  ·  ')+(RP.some(x=>x.e===TODAY&&x.r.type!=='event')?(RP.some(x=>x.e===TODAY&&x.days!==0&&x.r.type!=='event')?' : c\'est aujourd\'hui qu\'on le lui souhaite !':' : pense à le lui souhaiter !'):''),{kind:'ok',auto:20000})}
  try{localStorage.setItem(k,JSON.stringify(seen))}catch{}}
function bdParty(a){let d=$('#bdDlg');if(!d){d=document.createElement('dialog');d.id='bdDlg';d.className='bddlg';document.body.append(d)}
  const real=TODAY.slice(0,4)+'-'+a.anniv,pren=String(a.nom).split(/\s+/)[0];
  d.innerHTML=`<div class="bdconf" aria-hidden="true">${Array.from({length:36},(_,i)=>`<i style="--x:${(i*37)%100}%;--d:${(i%7)*0.25}s;--c:${['#e30613','#f39200','#68c8f1','#5fb883','#c9b8e8','#ffd23f'][i%6]};--r:${(i*53)%360}deg"></i>`).join('')}</div>
   <div class="bdin"><div class="bdcake" aria-hidden="true">${svg(IC.cake,64)}</div><h2>Joyeux anniversaire, ${esc(pren)} !</h2>
   <p>Toute l'équipe de la Cité des Métiers de Charleroi te souhaite une très belle journée${real!==TODAY?` (et un joyeux anniversaire pour ${esc(fmt(real,{weekday:'long'}))})`:''}.</p>
   <button type="button" class="btn pri" data-bdok>Merci !</button></div>`;
  d.querySelector('[data-bdok]').onclick=()=>d.close();d.onclick=e=>{if(e.target===d)d.close()};d.showModal()}

/* ---------- orthographe uniforme des libellés (« Événements ») ---------- */
let cfgFixed=false;
const orthoTxt=t=>typeof t!=='string'?t:t.replace(/\b(?:E|É|Ê)v[eèé]nement/g,'Événement').replace(/\bEV[EÈÉ]NEMENT/g,'ÉVÉNEMENT').replace(/(^|[^\p{L}])[eé]v[eè]nement/gu,'$1événement');
function cfgOrtho(c){let ch=false;const fx=(o,k)=>{if(o&&typeof o[k]==='string'){const v=orthoTxt(o[k]);if(v!==o[k]){o[k]=v;ch=true}}};
  (c.familles||[]).forEach(f=>fx(f,'nom'));(c.codes||[]).forEach(x=>{fx(x,'lib');fx(x,'fam')});(c.modeles||[]).forEach(x=>fx(x,'nom'));(c.besoins||[]).forEach(x=>{fx(x,'nom');fx(x,'note')});return ch}
/* ---------- panneau latéral droit (chiffres, résumé, légende) ---------- */
const sideKey=()=>route;
function sideOn(){const m=PREF.sideMap||{},k=sideKey()==='equipe'?'grille':sideKey();return k in m?!m[k]:k==='grille'?innerWidth>1240:true}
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
document.addEventListener('click',e=>{if(!e.target.closest('[data-sdt]'))return;PREF.sideMap={...(PREF.sideMap||{}),[sideKey()==='equipe'?'grille':sideKey()]:sideOn()};delete PREF.sideOff;savePref();body()});
/* ---------- views ---------- */
const V={};
ui.mj=null;
function homeRoute(){const h=PREF.home||'cite';if(PREF.last==='accueil')PREF.last='aujourdhui';if(h==='cite')return 'bienvenue';if(h==='page')return 'mapage';if(h==='last'&&PREF.last&&V[PREF.last]&&visR(PREF.last)&&PREF.last!=='parametres')return PREF.last;return cfg&&myAgent()?'majournee':'aujourdhui'}
const nextWork=(s,n)=>{let d=s,g=0;do{d=addD(d,n)}while(!isWork(d)&&g++<15);return d};
/* ---------- avatars, fenêtres, copie d'un message ---------- */
const AVC=['#fddfe1','#d7ecfa','#fdf0c2','#cdeedd','#e6dcf5','#fde3cc','#dfe5ee'];
const avI=id=>Math.max(0,(cfg?.agents||[]).findIndex(a=>a.id===id));
const ini=n=>{const w=String(n||'?').trim().split(/[\s-]+/).filter(Boolean);return (w.length>1?w[0][0]+w[1][0]:(w[0]||'?').slice(0,2)).toUpperCase()};
const av=(id,cls='')=>`<span class="ava ${cls}" style="background:${AVC[avI(id)%AVC.length]}" aria-hidden="true">${esc(ini(AG[id]?.nom))}</span>`;
const pren=a=>String(a?.nom||'').trim().split(/\s+/)[0];
const etL=L=>L.length<2?L.join(''):L.slice(0,-1).join(', ')+' et '+L[L.length-1];
const plur=(n,a,b)=>nf(n)+' '+(n<2?a:b);
const lieuNom=l=>{const k=String(l||'').trim().toUpperCase();return k==='CDM'?'Cité des Métiers':k==='TAD'?'Télétravail':l||'—'};
/* une seule fenêtre par usage : titre marine, croix, contenu redessiné sur place */
function dlg(id,titre,html,w=520){let d=document.getElementById(id);if(!d){d=document.createElement('dialog');d.id=id;d.className='mdg';d.innerHTML='<div class="mdh"><h2></h2><button type="button" class="mdx" data-mdx aria-label="Fermer">'+svg(IC.x,18)+'</button></div><div class="mdb"></div>';
    d.setAttribute('aria-labelledby',id+'T');d.querySelector('h2').id=id+'T';document.body.append(d);d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-mdx]'))d.close()})}
  d.style.setProperty('--w',w+'px');d.querySelector('h2').textContent=titre;const b=d.querySelector('.mdb'),y=b.scrollTop;b.innerHTML=html;b.scrollTop=y;if(!d.open)d.showModal();return d}
const dlgOn=id=>!!document.getElementById(id)?.open;
async function copier(t){try{await navigator.clipboard.writeText(t);flash('Message copié.');return true}catch{flash('Copie impossible ici : sélectionne le texte pour le copier.',true);return false}}

/* ---------- combler un trou : qui peut, dans quel ordre ---------- */
/* un besoin qui réunit deux notions prend le nom de l'activité choisie */
const gapWord=(k,code)=>k==='cat:acc'&&code?(l=>l.charAt(0).toLowerCase()+l.slice(1))(info(code)?.lib||code):covWord(k);
const covWord=k=>{const l=covLab(k);return k==='cat:miti'||k.startsWith('code:')?l:l.toLowerCase()};
const covTest=k=>{const m=covMatchK(k);return c=>{try{return m(c)}catch{return false}}};
let QC={ref:null,m:new Map()};/* qui a déjà fait quoi ce trimestre (recalculé quand le planning change) */
function qCount(k,s){if(QC.ref!==ENTY)QC={ref:ENTY,m:new Map()};const y=yOf(s),q=Math.floor((+s.slice(5,7)-1)/3),key=k+'|'+y+'|'+q;let r=QC.m.get(key);if(r)return r;r={};const t=covTest(k),seen=new Set();
  for(const e of entY(y)){if(e.abs||Math.floor((e.m-1)/3)!==q||!t(e.code))continue;const z=e.ag+e.d+e.dj;if(seen.has(z))continue;seen.add(z);r[e.ag]=(r[e.ag]||0)+1}QC.m.set(key,r);return r}
/* activités encodées sur les 12 derniers mois et à venir : on ne repart pas de zéro en janvier */
let UC={ref:null,m:{}};
function uCodes(dj){if(UC.ref!==ENTY)UC={ref:ENTY,m:{}};if(UC.m[dj])return UC.m[dj];const u={};for(const e of entR(addD(TODAY,-365),calMax()))if(!e.abs&&e.dj===dj)u[e.code]=(u[e.code]||0)+1;return UC.m[dj]=u}
/* les activités qui répondent à un besoin, la plus courante d'abord */
function gapCodes(k,dj){if(k.startsWith('code:'))return [k.slice(5)];const t=covTest(k),u=uCodes(dj);
  const L=ACT().map(c=>c.code).filter(t);return L.map((c,i)=>({c,i,off:offH(c,dj)})).sort((x,y)=>x.off-y.off||(u[y.c]||0)-(u[x.c]||0)||x.i-y.i).map(x=>x.c)}
function gapCands(s,dj,k,code){const t=covTest(k),n=covNeed('cat:bo',s,dj),bo=!!n&&(covCount(s,dj)['cat:bo']||0)-1<n,Q=qCount(k,s),mon=monday(s),L=[];
  if(!code||offH(code,dj))return L;
  for(const a of agAt(s)){if(!canDo(a.id,code,s))continue;const e=eff(a.id,s,dj);if(e.ab||e.pI||!fits(code,e.lieu)||e.x.some(x=>t(x.code)))continue;if(!e.x.every(x=>isBO(x.code)&&!isBO(code)))continue;
    let load=0;for(let i=0;i<5;i++)for(const j of ['M','A']){const v=eff(a.id,addD(mon,i),j);if(!v.ab)load+=v.x.filter(x=>!isBO(x.code)).length}
    L.push({id:a.id,z:slot(a.id,s,dj),dem:demAtt(a.id,s,dj),bo:e.x.length>0,trou:e.x.length>0&&bo,tad:e.lieu==='TAD',n:Q[a.id]||0,load,nom:a.nom})}
  return L.sort((x,y)=>x.dem-y.dem||x.trou-y.trou||x.bo-y.bo||x.n-y.n||x.load-y.load||x.nom.localeCompare(y.nom,'fr'))}
/* personne n'est libre : qui, déjà en permanence, pourrait prendre aussi celle-ci */
function gapDouble(s,dj,k,code){if(!code||isBO(code)||isMiti(code)||offH(code,dj))return [];const t=covTest(k),Q=qCount(k,s);
  return agAt(s).map(a=>({a,e:eff(a.id,s,dj)})).filter(({a,e})=>canDo(a.id,code,s)&&!e.ab&&!e.pI&&fits(code,e.lieu)&&!e.x.some(x=>t(x.code))&&e.x.length&&e.x.length<4&&e.x.every(x=>isBO(x.code)||info(x.code)?.fam==='Accueil & permanences'&&!isMiti(x.code)))
    .map(({a,e})=>({id:a.id,codes:e.x.map(x=>x.code).join(' + '),tad:e.lieu==='TAD',n:Q[a.id]||0})).sort((x,y)=>x.n-y.n)}
const workFrom=(s,n)=>{const L=[];for(let d=s,g=0;L.length<n&&g<n*2+20;d=addD(d,1),g++)if(isWork(d))L.push(d);return L};
const gapSame=(a,b)=>a.s===b.s&&a.dj===b.dj&&a.k===b.k;
/* ce qui reste à combler, d'abord là où quelqu'un est disponible */
const gapSort=L=>L.filter(x=>x.s>=TODAY).map((x,i)=>({x,i,no:gapCodes(x.k,x.dj).some(c=>gapCands(x.s,x.dj,x.k,c).length)?0:1})).sort((a,b)=>a.no-b.no||a.i-b.i).map(o=>o.x);
const gapList=(n=15)=>gapSort(covIssues(workFrom(TODAY,n)));
let GAP=null;
function gapOpen(x,list){if(!canW)return;if(!x)return flash('Aucun trou à combler : tout est couvert.');const o=y=>({s:y.s,dj:y.dj,k:y.k});GAP={...o(x),code:'',list:(list?.length?list:[x]).map(o),seen:[],done:'',note:'',who:'',undo:null,all:false,busy:false};gapDraw()}
function gapDraw(){const G=GAP;if(!G)return;const need=covNeed(G.k,G.s,G.dj),n=covCount(G.s,G.dj)[G.k]||0,short=n<need,bon=covOkAt(G.k,G.s,G.dj),codes=gapCodes(G.k,G.dj),code=codes.includes(G.code)?G.code:codes.find(c=>gapCands(G.s,G.dj,G.k,c).length)||codes[0]||'';G.code=code;
  const at=G.list.findIndex(x=>gapSame(x,G)),rest=G.list.slice(at+1).concat(G.list.slice(0,Math.max(0,at))).filter(x=>!gapSame(x,G)&&!G.seen.some(y=>gapSame(y,x))&&(covCount(x.s,x.dj)[x.k]||0)<covNeed(x.k,x.s,x.dj));G.rest=rest;
  const L=short?gapCands(G.s,G.dj,G.k,code):[],D=short&&!L.length?gapDouble(G.s,G.dj,G.k,code).slice(0,3):[],w=covWord(G.k);
  const row=(c,why,btn,cls)=>`<div class="gpr ${cls||''}">${av(c.id)}<span class="gpt"><b>${esc(AG[c.id]?.nom)}${cls==='best'?' <span class="tag ok">Conseillé</span>':''}</b><small>${esc(why)}</small></span><button type="button" class="btn ${btn[1]}" data-gap="${btn[2]}" data-ag="${esc(c.id)}" ${G.busy?'disabled':''} aria-label="${esc(btn[0]+' : '+AG[c.id]?.nom)}">${btn[0]}</button></div>`;
  dlg('gapDlg','Combler un trou',`<div class="gph"><b>${esc(capF(w))}</b><span>${esc(capF(fmt(G.s,{weekday:'long',day:'numeric',month:'long'})))} · ${djT(G.dj)}${code&&usual(code,G.dj)?' · '+esc(hTxt(usual(code,G.dj))):''}</span></div>
   <div class="gpn"><span class="pill ${!short?'ok':n?'mid':'ko'}">${need?`${n}/${need}`:svg(IC.check,13)}</span><b>${!short?bon!=null?esc(covBonT(G.k,bon))+'.':'Le besoin est couvert.':need-n===1?'Il manque une personne.':`Il manque ${need-n} personnes.`}</b>${short&&canA?`<button type="button" class="btn sm" data-gap="bon" ${G.busy?'disabled':''} aria-label="${esc(`C’est bon ainsi. ${covBonT(G.k,n)}`)}">C’est bon ainsi</button>`:''}</div>
   ${short&&codes.length>1?`<label class="gpc">Activité à inscrire <select data-gapcode>${codes.map(c=>`<option value="${esc(c)}" ${c===code?'selected':''}>${esc(c)}${info(c)?.lib&&info(c).lib!==c?' · '+esc(info(c).lib):''}</option>`).join('')}</select></label>`:''}
   ${G.done?`<div class="msg ok" role="status">${svg(IC.check,16)}<span>${esc(G.done)}</span><button type="button" class="btn sm" data-gap="undo" ${G.busy?'disabled':''}>Annuler</button></div>`:''}
   ${G.note?`<div class="gpm"><b>Message pour ${esc(G.who)}</b><p>${esc(G.note)}</p><button type="button" class="btn sm" data-gap="copy">Copier le message</button></div>`:''}
   ${L.length?`<div class="gpl">${(G.all?L:L.slice(0,3)).map((c,i)=>row(c,`${c.bo?c.trou?'quitte le back-office, qui serait alors à découvert':'quitte le back-office':'libre'}${c.tad?' · en télétravail':''}${c.dem?' · a demandé une absence ce jour-là':''} · ${c.n} × ${w} ce trimestre`,['Inscrire','pri','put'],i===0&&!c.trou&&!c.dem?'best':'')).join('')}</div>`:''}
   ${L.length>3?`<button type="button" class="btn sm" data-gap="all">${G.all?'Montrer moins':`Voir les ${L.length} personnes disponibles`}</button>`:''}
   ${short&&!L.length?`<p class="gpx">${!code?'Aucune activité active ne répond à ce besoin (Paramètres → Activités).':offH(code,G.dj)?esc(offTxt(code,G.dj))+' : le besoin peut être retiré dans Paramètres → Couverture des besoins.':'Personne n’est libre sur ce créneau.'}</p>`:''}
   ${D.length?`<div class="gpl"><b class="gps">Déjà en permanence, pourraient prendre celle-ci en plus :</b>${D.map(c=>row(c,`déjà en ${c.codes}${c.tad?' · en télétravail':''} · ${c.n} × ${w} ce trimestre`,['Ajouter en plus','','plus'],'dbl')).join('')}</div>`:''}
   ${short&&!L.length&&!D.length&&code?`<div class="gpm"><p>Aucune piste automatique : il faut déplacer une activité.</p><button type="button" class="btn sm" data-gap="grid">Ouvrir la grille en mode « Modifier »</button></div>`:''}
   ${!rest.length&&G.list.length>1?'<p class="gpx">C’était le dernier trou de la liste.</p>':''}
   <div class="mdf"><button type="button" class="btn" data-mdx>Fermer</button>${rest.length?`<button type="button" class="btn" data-gap="next">${short?'Passer au suivant':'Trou suivant'} (${rest.length}) ${svg(IC.right,16)}</button>`:''}</div>`)}
async function gapPut(id){const G=GAP,{s,dj,code}=G;if(G.busy)return;G.busy=true;gapDraw();
  try{const x=await rgDo({q:rgJr(s,dj),code,t:`confié à ${AG[id].nom}`,msg:[{ag:id,t:rgMsgT(s,dj,code)}]},()=>gapPose(id,s,dj,code));G.done=`${code} confié à ${AG[id].nom}.`;G.who=pren(AG[id]);G.all=false;G.undo=x.id;
    G.note=msgTexte(G.who,`petit changement : ${gapWord(G.k,code)} le ${fmt(s,{weekday:'long',day:'numeric',month:'long'})} ${djT(dj)}${usual(code,dj)?' ('+hTxt(usual(code,dj))+')':''}, c’est pour toi. Merci !`)}catch(e){flash(capF(e?.message||String(e))+'.',true)}
  G.busy=false;if(dlgOn('gapDlg'))gapDraw();if(route==='atraiter')render(true)}
async function gapBon(){const G=GAP;if(G.busy)return;const n=covCount(G.s,G.dj)[G.k]||0;G.busy=true;gapDraw();
  try{const x=await covBon([{k:G.k,s:G.s,dj:G.dj,n}]);G.done='C’est noté. Si quelqu’un s’absente, le besoin revient.';G.note='';G.who='';G.all=false;G.undo=x.id}catch(e){flash('Pas enregistré : '+(e?.message||e),true)}
  G.busy=false;if(dlgOn('gapDlg'))gapDraw();render(true)}
async function gapUndo(){const G=GAP;if(!G?.undo||G.busy)return;G.busy=true;if(await rgAnnule(G.undo)){G.done='';G.note='';G.undo=null}G.busy=false;if(dlgOn('gapDlg'))gapDraw()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-gap]');if(!b||!GAP&&b.dataset.gap!=='go')return;const k=b.dataset.gap;
  if(k==='go'){const [s,dj,...r]=b.dataset.g.split('|'),x={s,dj,k:r.join('|')},L=GL[b.dataset.gl]||[x];return gapOpen(x,L)}
  if(k==='put'||k==='plus')return gapPut(b.dataset.ag);if(k==='bon')return gapBon();if(k==='undo')return gapUndo();if(k==='copy')return copier(GAP.note);if(k==='all'){GAP.all=!GAP.all;return gapDraw()}
  if(k==='next'){const x=GAP.rest[0];GAP.seen.push({s:GAP.s,dj:GAP.dj,k:GAP.k});Object.assign(GAP,{...x,code:'',done:'',note:'',undo:null,all:false});return gapDraw()}
  if(k==='grid'){document.getElementById('gapDlg').close();gridEdit(GAP.s)}});
document.addEventListener('change',e=>{if(e.target.matches?.('[data-gapcode]')){GAP.code=e.target.value;gapDraw()}});
const GL={};/* listes de trous affichées à l'écran : « suivant » passe au trou suivant de la même liste */
const gapAttr=(x,l)=>`data-gap="go" data-g="${esc(x.s+'|'+x.dj+'|'+x.k)}" data-gl="${l}"`;
function gridEdit(s){ui.week=monday(s);mSet(ui,s);ui.day=s;ui.eq='w';ui.grf=false;if(route==='encoder')return render(true);location.hash='encoder'}

/* ---------- Ma journée ---------- */
const mjEt=(a,s,dj)=>{const e=eff(a.id,s,dj);if(!isWork(s))return {e,off:FER[s]||'Week-end'};if(e.ab||e.pI)return {e,abs:e.pI?pIl(e):e.x[0].code};return {e}};
function mjStat(s,dj,e){const now=new Date(),t=iso(now),h=pad(now.getHours())+':'+pad(now.getMinutes()),sp=hSpan(e,dj);
  if(s<t||s===t&&sp[1]<=h)return ['Terminé',''];if(s===t&&sp[0]<=h)return ['En cours · '+h,'on'];
  if(s===t){const m=mins(sp[0])-mins(h);return ['Dans '+(m<60?m+' min':Math.floor(m/60)+' h'+(m%60?' '+pad(m%60):'')),'']}return ['À venir','']}
function mjCard(a,s,dj){const {e,off,abs}=mjEt(a,s,dj),L=hSort(e.x,dj).map(o=>o.x),st=off||abs||!L.length?null:mjStat(s,dj,e),un=L[0],i=un&&info(un.code);
  const mates=off||abs?[]:agAt(s).filter(o=>o.id!==a.id&&eff(o.id,s,dj).x.some(x=>L.some(y=>y.code===x.code)));
  const lieu=off||abs?'':`<span class="jl">${lieuIco(e.lieu)}${esc(lieuNom(e.lieu))}</span>${dsChip(a,s,dj)}`;
  let c;if(off)c=`<div class="jt">${esc(off)}</div>`;
  else if(abs)c=`<div class="jt">${esc(abs)}</div><div class="jx">${e.cg?`<span class="muted">Donné par ton opérateur : ${esc(e.cg)}</span>`:`<span class="chip" style="${bgs(abs)}">${esc(abs)}</span>`}${e.cg?'':e.pI?`<span class="muted">${e.hp?esc(hpT(a,e.hp,e.hs)):'jour non presté'}</span>`:e.x[0]?.info?`<span class="muted">${infH(e.x[0].info)}</span>`:''}</div>`;
  else if(!L.length)c=`<div class="jt jv">Rien d’encodé</div><div class="jx">${lieu}</div>`;
  else if(L.length===1)c=`<div class="jt">${esc(i?.lib||un.code)}</div><div class="jx"><span class="chip" style="${bgs(un.code)}">${esc(un.code)}</span>${lieu}${un.info?`<span class="muted jrv">${infK(un,dj)}</span>`:''}</div>`;
  else c=`<ul class="js">${L.map(x=>`<li><b>${hOf(x,dj)?esc(hTxt(hOf(x,dj))):'sans heure'}</b><span><span class="chip" style="${bgs(x.code)}">${esc(x.code)}</span> ${esc(info(x.code)?.lib||'')}${x.info?` <small class="muted jrv">${infK(x,dj)}</small>`:''}</span></li>`).join('')}</ul><div class="jx">${lieu}</div>`;
  return `<section class="jc jh" aria-label="${dj==='M'?'Matin':'Après-midi'}"><div class="jhh">${dji(dj,22)}<b>${dj==='M'?'Matin':'Après-midi'}</b>${st?`<span class="muted">${esc(hTxt(hSpan(e,dj)))}</span><span class="pill jst ${st[1]}" data-mjst="${dj}">${esc(st[0])}</span>`:''}</div>${c}
   ${mates.length?`<div class="jm"><span class="jav">${av(a.id)}${mates.slice(0,4).map(o=>av(o.id)).join('')}</span><span>avec ${esc(etL(mates.slice(0,4).map(pren).concat(mates.length>4?[mates.length-4+' autres']:[])))}</span></div>`:''}</section>`}
setInterval(()=>{if(route!=='majournee'&&route!=='mapage')return;const a=myAgent();if(!a)return;document.querySelectorAll('[data-mjst]').forEach(p=>{const s=route==='majournee'&&ui.mj||defDay(),dj=p.dataset.mjst,t=mjStat(s,dj,eff(a.id,s,dj));p.textContent=t[0];p.classList.toggle('on',!!t[1])})},30000);
/* ce que je peux faire d'ici, selon mon rôle */
function mjDo(){const nr=canA?nPend():0,G=canW&&!canA?(GL.quinze=gapList()):[],P=n=>n?`<span class="pill ko">${n}</span>`:'';
  const x=phEx();return `<nav class="jc jdo" aria-label="Que veux-tu faire ?"><b>Que veux-tu faire ?</b>${x.length?`<button type="button" class="phf" data-ph="ouvre">${svg('<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',18)}<span>${canW?'Écris ce qui change':'Pose ta question'} : <em>« ${esc(x[0][0])} »</em></span></button>`:''}${canA?`<a class="btn${nr?' pri':''}" href="#atraiter">${svg(IC.check,17)} À régler${P(nr)}</a>`:canW?`<button type="button" class="btn" data-do="gaps" title="Les trous des trois prochaines semaines">${svg(IC.alert,17)} Combler les trous${P(G.length)}</button>`:''}${canW?`<button type="button" class="btn" data-rem="">${svg(IC.swap,17)} Quelqu’un est absent</button>`:''}${canA?`<button type="button" class="btn" data-do="prep">${svg(IC.cal,17)} Préparer la semaine</button>`:''}<a class="btn${nr?'':' pri'}" href="#demandes">${svg(IC.calplus,17)} Demander un congé</a>${PREF.tour?.[me.role]?'':`<button type="button" class="btn sm jvis" data-tour>${svg(IC.play,13)} Première fois ? Visite d’une minute</button>`}</nav>`}
function mjBan(a,s){const B=[],b=(cls,ico,h,btn)=>B.push(`<section class="jb ${cls}">${svg(ico,22)}<div>${h}</div>${btn||''}</section>`);
  const C=JR.ok?[...CHG.values()].filter(c=>c.ag===a.id).sort((x,y)=>x.s<y.s?-1:x.s>y.s?1:x.dj<y.dj?1:-1):[],o=JR.ok?CHG.size-C.length:0;
  const li=c=>`<p><button type="button" class="lnk" data-mjd="${c.s}">${esc(fmt(c.s,{weekday:'short',day:'numeric',month:'short'}))} ${djT(c.dj)}</button> : <s>${esc(cellTxt(c.o)||'vide')}</s> → ${esc(cellTxt(c.n)||'vide')} · par ${esc(whoName(c.email))}</p>`;
  if(C.length||o&&canW)b('wa',IC.alert,`<b>Depuis ta dernière visite</b>${C.slice(0,2).map(li).join('')}${C.length>2?`<details><summary>${C.length-2} autre${C.length>3?'s':''}</summary>${C.slice(2,14).map(li).join('')}</details>`:''}${!C.length?'<p>Rien n’a changé dans ton planning.</p>':''}${o&&canW?`<p><a href="#historique">${plur(o,'autre changement','autres changements')} dans l’équipe</a></p>`:''}`,'<button type="button" class="btn sm" data-chgseen>J’ai vu</button>');
  if(!NW.list||NW.for!==a.id)newsLoad(a);else if(NW.list.length){const N=NW.list,ok=N.every(x=>x.ok);b(ok?'ok':'wa',ok?IC.check:IC.alert,`<b>${N.length>1?plur(N.length,'','réponses à tes demandes'):N[0].t}</b>${N.slice(0,3).map(x=>`<p>${N.length>1?x.t+' · ':''}${x.sub}</p>`).join('')}${N.length>3?`<p><a href="#demandes">… et ${N.length-3} autre${N.length>4?'s':''}</a></p>`:''}`,'<button type="button" class="btn sm" id="nwOk">C’est vu</button>')}
  const R=[],when=d=>d===s?(s===TODAY?'Aujourd’hui':'Ce jour-là'):d===addD(s,1)&&s===TODAY?'Demain':capF(fmt(d,{weekday:'long',day:'numeric'}));
  if(bdOn(a,s))R.push(`Joyeux anniversaire, ${esc(pren(a))} !`);for(let i=0;i<=7;i++){const d=addD(s,i),L=agAt(d).filter(x=>x.id!==a.id&&bdOn(x,d)).map(x=>esc(pren(x)));if(L.length)R.push(`${when(d)}, on fête ${etL(L)}`)}
  rpDue(s).forEach(x=>R.push(esc(rpTxt(x))));
  for(let i=0;i<=7;i++){const d=addD(s,i),k=dsMom(a,d);if(!k)continue;const z=dsDay(a,d),o=empOf(a,d),p=eff(a.id,d,k).lieu==='TAD'?o.dst:o.dsp;
    b('',IC.clock,`<b>${when(d)}, tu peux terminer ${dsH(z.h)} plus tôt</b><p>Dispense de service${z.lib?' : '+esc(z.lib):''}, donnée par ${esc(o.nom)}.</p>${p?`<p>${esc(p)}</p>`:''}`,d===s?'':`<button type="button" class="btn sm" data-mjd="${d}">Voir ce jour</button>`);break}
  if(R.length)b('',IC.cake,`<b>${R[0]}</b>${R.slice(1,4).map(x=>`<p>${x}</p>`).join('')}`);
  return B.length?`<div class="jbs">${B.join('')}</div>`:''}
function mjWeek(a,s){const wk=monday(s),R=tadRule().w,t=tadWeek(a,wk),D=[0,1,2,3,4].map(i=>addD(wk,i));
  const cell=(d,dj)=>{const {e,off,abs}=mjEt(a,d,dj);if(off)return `<span class="jwc fer"><b>${esc(off)}</b><small>Jour férié</small></span>`;if(abs)return `<span class="jwc hach"><b>${esc(abs)}</b><small>${e.cg?esc(e.cg):e.pI?'Non presté':'Absence'}</small></span>`;
    const L=hSort(e.x,dj).map(o=>o.x),tad=e.lieu==='TAD',h=L.length?L.map(x=>hSpec(x,dj)).find(Boolean):null;if(!L.length)return `<span class="jwc vide${tad?' tad':''}"><b>${tad?'TAD':'—'}</b><small>${tad?'Télétravail':'Rien d’encodé'}</small></span>`;
    return `<span class="jwc${tad?' tad':''}" style="${tad?'':bgs(L[0].code)}"><b>${esc(L.map(x=>x.code).join(' + '))}</b><small>${h&&L.length===1?hCourt(h)+(tad?' · télétravail':''):tad?'Télétravail':L.length>1?[...new Set(L.map(x=>hOf(x,dj)?hOf(x,dj)[0].replace(/^0/,''):'').filter(Boolean))].join(' puis '):esc(info(L[0].code)?.lib||'')}</small></span>`};
  return `<section class="jc jwk"><div class="jch"><h2>Ma semaine</h2><span class="muted">${esc(wkTxt(wk).replace(/^semaine /,'').replace(/ \d{4}$/,''))} · touche un jour</span><a class="btn sm" href="#agenda" data-mjag="${esc(a.id)}">Mon agenda</a></div>
   <div class="jww">${D.map(d=>`<button type="button" class="jwd${d===s?' on':''}${d===TODAY?' td':''}" data-mjd="${d}" ${isWork(d)?'':'disabled'} aria-pressed="${d===s}"><span class="jwn">${esc(fmt(d,{weekday:'short',day:'numeric'}))}</span>${cell(d,'M')}${cell(d,'A')}${dsChip(a,d,dsMom(a,d)||'A')}</button>`).join('')}</div>
   <div class="jtad">${svg(IC.home,17)}<span>Mon télétravail ${wk===monday(TODAY)?'cette semaine':'cette semaine-là'}</span>${R?`<span class="jtb" aria-hidden="true">${Array.from({length:Math.round(R*2)},(_,i)=>`<i class="${i<t*2?'on':''}"></i>`).join('')}</span><b class="${t>R?'neg':''}">${plur(t,'jour','jours')} sur ${nf(R)}</b>`:`<b>${plur(t,'jour','jours')}</b>`}</div></section>`}
function mjTeam(a,s){const O=agents(false,s).filter(o=>o.id!==a.id),E=O.map(o=>({o,M:eff(o.id,s,'M'),A:eff(o.id,s,'A')})),chip=(o,t,ti)=>`<span class="jp" ${ti?`title="${esc(ti)}"`:''}>${av(o.id,'s')}${esc(o.nom)}${t||''}</span>`;
  if(!isWork(s))return `<section class="jc jte"><h2>Avec moi</h2><p class="muted">${esc(FER[s]||'Jour non ouvré')}.</p></section>`;
  const sur=e=>!e.ab&&!e.pI&&e.x.length&&e.lieu!=='TAD'&&(String(e.lieu).toUpperCase()==='CDM'||e.lieu===(e.a?.lieu||''));
  const grp=(t,H,n)=>n?`<div class="jg"><div class="jgh"><span>${t}</span><b>${n}</b></div><div class="jgl">${H}</div></div>`:'';
  const half=(dj,t)=>{const L=E.filter(z=>sur(z[dj]));return grp(t+' · aussi au bureau',L.map(z=>chip(z.o,'',z[dj].x.map(x=>x.code).join(' + '))).join(''),L.length)};
  const flag=(t,f,ti)=>{const L=E.filter(z=>f(z.M)||f(z.A));return grp(t,L.map(z=>chip(z.o,f(z.M)&&f(z.A)?'':f(z.M)?' · matin':' · après-midi',ti?[...new Set([z.M,z.A].filter(f).map(ti))].join(', '):'')).join(''),L.length)};
  const h=half('M','Matin')+half('A','Après-midi')+flag('En télétravail',e=>!e.ab&&!e.pI&&e.lieu==='TAD')+flag('Ailleurs',e=>!e.ab&&!e.pI&&e.x.length&&e.lieu!=='TAD'&&!sur(e),e=>e.lieu)+flag('Absents',e=>(e.ab||e.pI),e=>e.pI?pIl(e):e.x[0]?.code||'');
  return `<section class="jc jte"><div class="jch"><h2>Avec moi ${s===TODAY?'aujourd’hui':esc(fmt(s,{weekday:'long'}))}</h2><a class="btn sm" href="#aujourdhui" data-mjdsp="${s}">Qui fait quoi</a></div>${h||'<p class="muted">Rien d’encodé pour tes collègues ce jour-là.</p>'}</section>`}
function mjNx(a,s){const d=nextWork(s,1);
  return `<section class="jc jnx"><h2>${esc(capF(fmt(d,{weekday:'long',day:'numeric',month:'long'})))}</h2>${['M','A'].map(dj=>{const {e,abs}=mjEt(a,d,dj),L=hSort(e.x,dj).map(o=>o.x),tad=!abs&&e.lieu==='TAD',l=dj==='M'?'Matin':'Après-midi';
    return `<div class="jnh${tad?' tad':abs?' hach':L.length?'':' vide'}" style="${tad||abs||!L.length?'':bgs(L[0].code)}"><small>${l}${abs?'':' · '+esc(lieuNom(e.lieu))}</small><b>${esc(abs||L.map(x=>x.code).join(' + ')||'Rien d’encodé')}</b>${abs||!L.length?'':`<small>${esc(hTxt(hSpan(e,dj)))}</small>${L.length===1&&info(L[0].code)?.lib!==L[0].code?`<span>${esc(info(L[0].code)?.lib||'')}</span>`:''}`}</div>`}).join('')}<button type="button" class="btn sm" data-mjd="${d}">Voir ce jour</button></section>`}
function mjGaps(s){if(!covKeys().length)return '';const w=[0,1,2,3,4].map(i=>addD(monday(s),i)).filter(d=>d>=TODAY),I=covIssues(w).sort((x,y)=>(x.n?1:0)-(y.n?1:0)||(x.k==='cat:tel'?0:1)-(y.k==='cat:tel'?0:1)||(x.s<y.s?-1:x.s>y.s?1:x.dj<y.dj?1:-1)),F=canW?(GL.sem=gapSort(I)):[];
  const row=x=>{const t=`<i class="jd ${x.n?'mid':'ko'}"></i><span><b>${esc(capF(fmt(x.s,{weekday:'long'})))} ${djT(x.dj)} : ${esc(covWord(x.k))} à ${x.n} sur ${x.m}</b><small>${x.n?'Il manque quelqu’un':'Personne de prévu'}</small></span>`;return canW?`<button type="button" class="jal" ${gapAttr(x,'sem')}>${t}<em>Choisir →</em></button>`:`<div class="jal">${t}</div>`};
  return `<section class="jc"><h2>À surveiller ${monday(s)===monday(TODAY)?'cette semaine':'cette semaine-là'}</h2>${I.length?I.slice(0,3).map(row).join(''):'<div class="jal"><i class="jd ok"></i><span><b>Tout est couvert</b><small>Jusqu’à vendredi</small></span></div>'}
   <div class="jbt">${F.length?`<button type="button" class="btn pri" data-do="gapw">${svg(IC.swap,17)} Combler ceux de la semaine (${F.length})</button>`:''}<a class="btn" href="#equipe" data-mjgrid="${s}">Voir la grille</a></div></section>`}
function mjSoon(a,s){const end=addD(s,42),FG={};(cfg.familles||[]).forEach(f=>FG[f.nom]=f.grp);const g=[];
  entR(s,end).filter(e=>e.ag===a.id&&e.d>s&&!e.virt&&(e.abs&&!isInact(e.code)||FG[e.fam]==='C')).sort((x,y)=>x.d<y.d?-1:x.d>y.d?1:x.dj<y.dj?1:-1).forEach(e=>{const l=g[g.length-1];if(l&&l.code===e.code&&l.d===e.d){l.dj='J';return}g.push({...e})});
  const G=[];g.forEach(e=>{const p=G[G.length-1];if(p&&e.abs&&p.abs&&p.code===e.code&&p.dj==='J'&&e.dj==='J'&&nextWork(p.to||p.d,1)===e.d){p.to=e.d;return}G.push(e)});
  DEM.filter(r=>r.agent===a.id&&r.statut==='attente'&&r.d2>s&&r.d1<=end).forEach(r=>G.push({d:r.d1,to:r.d2!==r.d1?r.d2:'',dj:r.dj,code:(DT[r.type]?.t||r.type).replace(/ \(.*$/,'').replace(/ en plus ou changée?$/,''),wait:true}));
  G.sort((x,y)=>x.d<y.d?-1:x.d>y.d?1:0);
  const li=e=>`<button type="button" class="jso" data-mjd="${e.d}"><span class="jsd"><b>${+e.d.slice(8)}</b><small>${esc(fmt(e.d,{month:'short'}))}</small></span><span><b>${esc(e.wait||e.abs?e.code:info(e.code)?.lib||e.code)}</b><small>${e.to?'Jusqu’au '+esc(fmt(e.to,{day:'numeric',month:'long'})):e.dj==='J'?'Toute la journée':capF(djT(e.dj))}${e.wait?' · en attente':e.abs?'':e.dj!=='J'&&usual(e.code,e.dj)?' · '+esc(hTxt(usual(e.code,e.dj))):''}</small></span><i class="jd ${e.wait?'mid':e.abs?'gr':'ok'}"></i></button>`;
  return `<section class="jc"><h2>À venir · 6 semaines</h2>${G.length?G.slice(0,5).map(li).join('')+(G.length>5?`<p class="muted">… et ${plur(G.length-5,'autre','autres')} dans <a href="#agenda" data-mjag="${esc(a.id)}">ton agenda</a>.</p>`:''):'<p class="muted">Pas d’atelier, d’événement ni d’absence prévus.</p>'}</section>`}
function mjCg(a){const c=congOf(a.id),q=quotaOf(a),r=q-c.cp-c.cf,rc=c.rp+c.rf,w=n=>q?Math.min(100,Math.max(0,100*n/q)):0;
  return `<section class="jc jcg"><h2>Mes congés ${cfg.annee}</h2><div class="jcn"><b class="${r<0?'neg':''}">${nf(r)}</b><span>${Math.abs(r)<2?'jour':'jours'} à prendre sur ${nf(q)}</span></div><div class="jcb" aria-hidden="true"><i style="width:${w(c.cp)}%"></i><i class="f" style="width:${w(c.cf)}%"></i></div><div class="jcl"><span>Pris : ${nf(c.cp)}</span><span>Planifiés : ${nf(c.cf)}</span>${rc?`<span>${esc(RECUP())} : ${nf(rc)} j</span>`:''}</div><a class="btn jcy" href="#demandes">${svg(IC.calplus,17)} Faire une demande</a></section>`}
V.majournee=()=>{const a=myAgent();
  if(!a)return `<div class="jw">${canW?mjDo():''}<div class="empty">Ton compte n’est relié à aucun agent du planning. ${canA?'Indique ton e-mail dans <a href="#parametres">Paramètres → Agents → « E-mail du compte »</a>.':'Demande à l’administrateur de relier ton compte.'}<br><br><a class="btn" href="#aujourdhui">Voir le planning du jour</a></div></div>`;
  const s=ui.mj||defDay();
  return `<div class="jw">${icoRap()}${mjDo()}${mjBan(a,s)}<div class="jr jr1"><div class="jdate" role="img" aria-label="${esc(capF(dLongT(s)))}"><div data-m="${esc(fmt(s,{month:'long'}))}"><span>${esc(fmt(s,{weekday:'long'}))}</span><b>${+s.slice(8)}</b></div><span>${esc(fmt(s,{month:'long'}))}</span></div>${mjCard(a,s,'M')}${mjCard(a,s,'A')}</div>
   <div class="jr jr2">${mjWeek(a,s)}${mjTeam(a,s)}</div><div class="jr jr3">${mjNx(a,s)}${mjGaps(s)}${mjSoon(a,s)}${mjCg(a)}</div></div>`};
V.majournee.ctl=()=>`<div class="grp"><button class="btn" data-mjn="-1" aria-label="Jour précédent">‹</button>${dnb('mj')}<button class="btn" data-mjn="1" aria-label="Jour suivant">›</button></div>${myAgent()?`<button type="button" class="btn" data-ics="${esc(myAgent().id)}">${svg(IC.cal,16)} Outlook</button>`:''}`;
document.addEventListener('click',e=>{const p=e.target.closest('[data-mjdsp]');if(p){ui.day=p.dataset.mjdsp;ui.af=''}const g=e.target.closest('[data-mjgrid]');if(g){ui.eq='w';ui.week=monday(g.dataset.mjgrid)}
  const d=e.target.closest('[data-do]');if(!d)return;const k=d.dataset.do;if(k==='gaps'){GL.quinze=gapList();gapOpen(GL.quinze[0],GL.quinze)}if(k==='gapw')gapOpen(GL.sem[0],GL.sem);if(k==='gapg')gapOpen(GL.grille[0],GL.grille);if(k==='prep')prepOpen()});
/* ---------- Ma page : chacun compose la sienne avec des widgets ----------
   disposition = [[widget, largeur 1 à 3, réglage]] ; gardée sur l'appareil et dans le compte de la personne : elle la retrouve sur ses autres appareils */
const PG={ed:false,L:null,at:'',un:[],dr:null,tard:false,g:'moi',vu:0,t:0,neuf:false,W:0,dj:'',sl:0,sc:0};
const pgTete=(t,l='')=>`<div class="jch"><h2>${t}</h2>${l}</div>`;
const pgDj=s=>s===TODAY?tvNow():'M',pgQuand=(s,dj)=>s===TODAY?(dj==='M'?'ce matin':'cet après-midi'):`${fmt(s,{weekday:'long'})} ${dj==='M'?'matin':'après-midi'}`;
const pgDate=s=>`<span class="jsd" aria-hidden="true"><b>${+s.slice(8)}</b><small>${esc(fmt(s,{month:'short'}))}</small></span>`,pgJour=s=>s===TODAY?'Aujourd’hui':s===addD(TODAY,1)?'Demain':capF(jUn(fmt(s,{weekday:'long',day:'numeric',month:'long'})));
const pgBars=R=>{const mx=Math.max(1,...R.map(r=>r[1]));return `<div class="pgbs">${R.map(([t,n,c,x])=>`<div class="pgb"><span>${esc(t)}</span><i aria-hidden="true"><u style="width:${(100*n/mx).toFixed(1)}%;background:${c}"></u></i><b>${nf(n)}</b>${x?`<small>${esc(x)}</small>`:''}</div>`).join('')}</div>`};
const PGC={E:'#a58cc4',C:'#5fc59e',P:'#ef8f96',I:'#68c8f1'};
function pgBonjour(a,s){const dj=pgDj(s),L=agAt(s),n=ready?L.filter(o=>surPlace(o,s,dj)).length:0,t=ready?L.filter(o=>enTad(o,s,dj)).length:0,F=ctFete(TODAY),h=new Date().getHours();
  return `<section class="jc pgbj"><div><p>${esc(capF(jUn(fmt(TODAY,{weekday:'long',day:'numeric',month:'long'}))))}</p><h2>${h>=18||h<4?'Bonsoir':'Bonjour'}${a?` <b>${esc(pren(a))}</b>`:''}</h2>${F?.voeu?`<p class="pgv">${esc(F.voeu)}</p>`:''}<p>${isWork(s)?`${n?n+' au bureau':'Personne au bureau'}${t?`, ${t} en télétravail`:''} ${esc(pgQuand(s,dj))}`:''}</p></div><div class="mini" aria-hidden="true">${window.CITE_DESSIN?.mini||''}</div></section>`}
function pgIci(s){const dj=pgDj(s),G={tad:[],cdm:[],aut:[],ab:[],in:[],ne:[]};for(const a of agents(false,s,s)){const f=dayTri(a,s,dj);for(const k in G)if(f[k]){G[k].push(a);break}}
  const li=(k,ico,t,tjs)=>G[k].length||tjs?`<a class="pgi" href="#aujourdhui" data-mjdsp="${s}" data-pgaf="${k}"><b>${G[k].length}</b><span><em>${svg(ico,15)} ${t}</em><small>${G[k].length?esc(G[k].map(a=>a.nom).join(', ')):'Personne'}</small></span></a>`:'';
  return `<section class="jc">${pgTete('Qui est là ?',`<span class="muted">${esc(pgQuand(s,dj))}</span>`)}<div class="pgis">${li('cdm','<rect x="5" y="3" width="14" height="18" rx="1.5"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M10 21v-4h4v4"/>','au bureau',1)}${li('tad',IC.home,'en télétravail',1)}${li('ab',IC.cal,G.ab.length>1?'absents':'absent',1)}${li('aut',IC.pin,'ailleurs')}${li('in',IC.clock,'à temps partiel, pas là')}${li('ne',IC.alert,'sans rien d’encodé')}</div></section>`}
function pgTel(s){const dj=pgDj(s);GL.disp=isWork(s)&&s>=TODAY?gapSort(covIssues([s])):[];
  return `<section class="jc pgtf">${pgTete('À qui transférer ?',`<a class="btn sm" href="#aujourdhui" data-mjdsp="${s}">Toute la journée</a>`)}${dHalf(s,dj,dData(s,dj,agents(false,s,s)))}</section>`}
function pgJours(s,k){const D=workFrom(s,5),J=D.map(d=>({d,L:agents(false,d,d).map(a=>{const m=dayTri(a,d,'M')[k],p=dayTri(a,d,'A')[k];if(!m&&!p)return null;const e=eff(a.id,d,m?'M':'A');return {a,x:m&&p?'':m?'matin':'après-midi',y:k==='ab'?(e.cg||e.x[0]?.code||''):''}}).filter(Boolean)}));
  return `<section class="jc">${pgTete(k==='ab'?'Qui est absent ?':'Qui est en télétravail ?','<span class="muted">5 prochains jours</span>')}${J.map(({d,L})=>`<div class="pgj"><b>${d===TODAY?'auj.':esc(fmt(d,{weekday:'short',day:'numeric'}))}</b><div class="jgl">${L.length?L.map(z=>`<span class="jp">${av(z.a.id,'s')}${esc(z.a.nom)}${z.x||z.y?`<small>${esc([z.y,z.x].filter(Boolean).join(' · '))}</small>`:''}</span>`).join(''):'<span class="muted">Personne</span>'}</div></div>`).join('')}</section>`}
function pgFetes(s){const E=[],fin=addD(s,90),add=(d,t,x)=>{const l=E.find(z=>z.t===t&&z.x===x&&nextWork(z.to||z.d,1)===d);if(l)l.to=d;else E.push({d,t,x})};
  for(let d=TODAY;d<=fin;d=addD(d,1)){if(FER[d])add(d,FER[d],'Jour férié');const c=cgPart(d,1);if(c)add(d,'Congé pour une partie de l’équipe',c);for(const o of agAt(d))if(bdOn(o,d))add(d,`Anniversaire ${deN(pren(o))}`,'')}
  const R=rpDue(TODAY).map(x=>`<p class="pgrp">${svg(IC.clock,15)}<span>${esc(capF(rpTxt(x)))}</span></p>`).join('');
  return `<section class="jc">${pgTete('Fêtes et jours fériés')}${R}${E.length?E.slice(0,5).map(e=>`<div class="jso">${pgDate(e.d)}<span><b>${esc(e.t)}</b><small>${esc([e.to?`jusqu’au ${jUn(fmt(e.to,{day:'numeric',month:'long'}))}`:pgJour(e.d),e.x&&e.x!=='Jour férié'?e.x:''].filter(Boolean).join(' · '))}</small></span></div>`).join(''):'<p class="muted">Rien dans les trois prochains mois.</p>'}</section>`}
function pgEvt(s){const FG={},M=new Map();(cfg.familles||[]).forEach(f=>FG[f.nom]=f.grp);
  for(const e of entR(TODAY,addD(TODAY,28))){if(e.abs||e.virt||FG[e.fam]!=='C'||!AG[e.ag])continue;const k=[e.d,e.dj,e.code].join('|');if(!M.has(k))M.set(k,{...e,Q:[]});const q=M.get(k).Q,n=pren(AG[e.ag]);if(!q.includes(n))q.push(n)}
  const L=[...M.values()].sort((x,y)=>x.d<y.d?-1:x.d>y.d?1:x.dj<y.dj?1:x.dj>y.dj?-1:0);
  return `<section class="jc">${pgTete('Activités collectives','<span class="muted">4 semaines</span>')}${L.length?L.slice(0,5).map(e=>`<div class="jso">${pgDate(e.d)}<span><b>${esc(info(e.code)?.lib||e.code)}</b><small>${esc([capF(djT(e.dj)),etL(e.Q)].join(' · '))}</small></span></div>`).join('')+(L.length>5?`<p class="muted">… et ${plur(L.length-5,'autre','autres')} dans <a href="#equipe">l’agenda de l’équipe</a>.</p>`:''):'<p class="muted">Rien de prévu.</p>'}</section>`}
function pgColl(s,o){const ids=(Array.isArray(o)?o:[]).filter(i=>AG[i]),wk=monday(s),D=[0,1,2,3,4].map(i=>addD(wk,i)),b=`<button type="button" class="btn sm${ids.length?'':' pri'}" data-mpch="coll">${ids.length?'Choisir':'Choisir des collègues'}</button>`;
  if(!ids.length)return `<section class="jc">${pgTete('Mes collègues')}<p class="muted">Vois côte à côte la semaine des personnes avec qui tu travailles le plus.</p><div class="jbt">${b}</div></section>`;
  const c=(i,d,dj)=>{const a=AG[i];if(!isWork(d))return `<i class="hach" title="${esc(FER[d]||'')}">Férié</i>`;if(!agents(false,d,d).includes(a))return '<i></i>';const e=eff(i,d,dj),n=`${a.nom}, ${fmt(d,{weekday:'long',day:'numeric'})} ${djT(dj)}`;if(e.ab||e.pI)return `<i class="hach" title="${esc(n+' : '+(e.pI?pIl(e):e.x[0].code))}">${esc(e.pI?'—':e.x[0].code)}</i>`;
    const L=e.x.map(x=>x.code),t=e.lieu==='TAD';return `<i class="${t?'tad':L.length?'':'vide'}" style="${!t&&L.length?bgs(L[0]):''}" title="${esc(n+' : '+(L.join(' + ')||'rien d’encodé')+(t?' (télétravail)':''))}">${esc(L.join(' + ')||(t?'TAD':'—'))}</i>`};
  return `<section class="jc">${pgTete('Mes collègues',`<span class="muted">${esc(wkTxt(wk).replace(/^semaine /,'').replace(/ \d{4}$/,''))}</span>${b}`)}<div class="pgco"><span></span>${D.map(d=>`<b class="${d===TODAY?'td':''}">${esc(fmt(d,{weekday:'short',day:'numeric'}))}</b>`).join('')}${ids.map(i=>`<button type="button" class="lnk" data-dag="${esc(i)}" title="Voir l’agenda ${esc(deN(AG[i].nom))}">${av(i,'s')}<span>${esc(AG[i].nom)}</span></button>${D.map(d=>`<span>${c(i,d,'M')}${c(i,d,'A')}</span>`).join('')}`).join('')}</div></section>`}
function pgDem(a){if(!DEMok){demLoad().then(()=>pgMaj());return `<section class="jc">${pgTete('Mes demandes')}<p class="muted">Chargement…</p></section>`}
  const L=DEM.filter(r=>r.agent===a.id&&(r.statut==='attente'||r.d2>=TODAY)).sort((x,y)=>(x.statut!=='attente')-(y.statut!=='attente')||(x.d1<y.d1?-1:1)),n=L.filter(r=>r.statut==='attente').length;
  return `<section class="jc">${pgTete('Mes demandes',n?`<span class="muted">${n} en attente</span>`:'')}${L.length?L.slice(0,4).map(r=>`<a class="jso" href="#demandes">${pgDate(r.d1)}<span><b>${esc(dqNom(r.type))}</b><small>${esc(r.d1===r.d2?r.dj==='J'?'Toute la journée':capF(djT(r.dj)):'Jusqu’au '+jUn(fmt(r.d2,{day:'numeric',month:'long'})))}</small></span><span class="dst ds-${r.statut}">${DST[r.statut]}</span></a>`).join(''):'<p class="muted">Aucune demande en cours.</p>'}<div class="jbt"><a class="btn" href="#demandes">${svg(IC.calplus,17)} ${L.length?'Voir ou demander':'Faire une demande'}</a></div></section>`}
function pgNeuf(a){if(JR.ok===null&&!DEMO)queueMicrotask(()=>{if(JR.ok===null)jrLoad()});if(!NW.list||NW.for!==a.id)newsLoad(a);
  const C=JR.ok?[...CHG.values()].filter(c=>c.ag===a.id).sort((x,y)=>x.s<y.s?-1:x.s>y.s?1:x.dj<y.dj?1:-1):[],N=NW.for===a.id&&NW.list||[];
  return `<section class="jc">${pgTete('Quoi de neuf pour moi ?')}${N.slice(0,3).map(x=>`<div class="jal"><i class="jd ${x.ok?'ok':'ko'}"></i><span><b>${x.t}</b><small>${x.sub}</small></span></div>`).join('')}${C.slice(0,4).map(c=>`<button type="button" class="jal" data-mjd="${c.s}"><i class="jd mid"></i><span><b>${esc(capF(fmt(c.s,{weekday:'long',day:'numeric',month:'long'})))} ${djT(c.dj)}</b><small><s>${esc(cellTxt(c.o)||'vide')}</s> → ${esc(cellTxt(c.n)||'vide')} · par ${esc(whoName(c.email))}</small></span></button>`).join('')}${C.length>4?`<p class="muted">… et ${plur(C.length-4,'autre changement','autres changements')}.</p>`:''}${N.length||C.length?`<div class="jbt">${C.length?'<button type="button" class="btn sm" data-chgseen>J’ai vu les changements</button>':''}${N.length?'<button type="button" class="btn sm" id="nwOk">J’ai vu les réponses</button>':''}</div>`:'<p class="muted">Rien n’a changé dans ton planning depuis ta dernière visite.</p>'}</section>`}
function pgCpt(a){const m=TODAY.slice(0,7),E=entR(m+'-01',m+'-31').filter(e=>e.ag===a.id&&!e.abs),f=E.filter(e=>e.d<TODAY).length,R=(cfg.familles||[]).filter(x=>x.grp!=='A').map(x=>[x.nom,E.filter(e=>e.fam===x.nom).length,PGC[x.grp]||'#aab4c3']).filter(r=>r[1]);
  return `<section class="jc">${pgTete('Mes activités du mois',`<span class="muted">${esc(MOIS[+m.slice(5)-1].toLowerCase())}</span>`)}${E.length?`<div class="pgtt"><b>${E.length}</b><span>${E.length<2?'activité encodée':'activités encodées'}<small>${f<2?`${f} déjà faite`:`${f} déjà faites`}</small></span></div>${pgBars(R)}`:'<p class="muted">Rien d’encodé ce mois-ci.</p>'}<div class="jbt"><a class="btn sm" href="#tableau" data-pgmoi>Voir mes chiffres</a></div></section>`}
function pgObj(){const act=ENT.filter(e=>!e.abs&&AG[e.ag]),F=(cfg.familles||[]).filter(f=>f.grp!=='A'&&objOf(f)).map(f=>{const p=act.filter(e=>e.fam===f.nom),n=p.length,d=p.filter(e=>e.d<=TODAY).length,ob=+objOf(f);return {f,n,d,ob,k:objEtat(n,d,ob,false)}});
  return `<section class="jc">${pgTete('Objectifs de l’équipe',`<span class="muted">${cfg.annee}</span>`)}${F.length?F.map(({f,n,d,ob,k})=>{const M=Math.max(n,ob),w=x=>(100*x/M).toFixed(1)+'%';return `<div class="pgo"><b>${esc(f.nom)}</b><span class="obb" aria-hidden="true"><i class="r" style="width:${w(d)}"></i><i class="p" style="width:${w(n-d)}"></i><u style="left:${w(ob)}"></u></span><span class="pace ${k.cl}" title="${esc(k.det)}">${esc(k.t)}</span><small>${nf(d)} réalisées · ${nf(n)} planifiées · objectif ${nf(ob)}</small></div>`}).join(''):'<p class="muted">Aucun objectif n’est noté pour cette année.</p>'}<div class="jbt"><a class="btn sm" href="#tableau">Tableau de bord</a></div></section>`}
function pgRegler(){if(!DEMok)demLoad().then(()=>pgMaj());const L=rgListe(),c=f=>L.filter(f).length,T=[[c(x=>x.t==='trou'||x.t==='sem'),'besoin à couvrir','besoins à couvrir','ko'],[c(x=>x.t==='todo'||x.t==='sans'),'activité à remplacer','activités à remplacer','mid'],[c(x=>x.g==='d'),'demande de l’équipe','demandes de l’équipe','gr']].filter(t=>t[0]),p=L.filter(x=>x.ok).length;
  return `<section class="jc">${pgTete('À régler')}<div class="pgtt"><b class="${L.length?'neg':''}">${L.length||svg(IC.check,34)}</b><span>${L.length?plur(L.length,'décision','décisions').replace(/^\S+ /,'')+' à prendre':'Tout est réglé'}<small>${L.length?`${p<2?p+' réponse déjà préparée':p+' réponses déjà préparées'}`:`Le planning est en ordre jusqu’au ${esc(rgJr(RG.fin,'',1))}.`}</small></span></div>${T.map(([n,u,v,k])=>`<div class="jal"><i class="jd ${k}"></i><span><b>${plur(n,u,v)}</b></span></div>`).join('')}<div class="jbt"><a class="btn${L.length?' pri':''}" href="#atraiter">${svg(IC.check,17)} ${L.length?'Régler':'Ouvrir'}</a></div></section>`}
function pgPrep(){let w=addD(monday(TODAY),7),g=0;while(monday(workFrom(w,1)[0]||w)!==w&&g++<5)w=addD(w,7);const D=[0,1,2,3,4].map(i=>addD(w,i)),v=rgVides(w),t=covKeys().length?covIssues(D).reduce((n,i)=>n+i.m-i.n,0):0,pub=!cfg.publie||cfg.publie>=D[4];
  const li=(k,b)=>`<div class="jal"><i class="jd ${k}"></i><span><b>${b}</b></span></div>`;
  return `<section class="jc">${pgTete('Préparer la suite',`<span class="muted">${esc(wkNom(w))}</span>`)}${li(v?'mid':'ok',v?plur(v,'demi-journée vide','demi-journées vides'):'Tout est rempli')}${li(t?'ko':'ok',t?plur(t,'besoin à couvrir','besoins à couvrir'):'Tous les besoins sont couverts')}${li(pub?'ok':'mid',pub?'Visible par toute l’équipe':'Pas encore publiée')}<div class="jbt">${t||v?`<button type="button" class="btn pri" data-sem="${w}">Voir la proposition</button>`:''}<button type="button" class="btn" data-do="prep">Préparer et publier</button></div></section>`}
function pgHisto(){if(DEMO)return `<section class="jc">${pgTete('Derniers changements')}<p class="muted">L’espace DEMO ne garde pas d’historique.</p></section>`;if(JR.ok===null)queueMicrotask(()=>{if(JR.ok===null)jrLoad()});
  const L=JR.ok?JR.rows.slice(0,6):[],q=at=>{const d=iso(new Date(at)),h=new Date(at).toLocaleTimeString('fr-BE',{hour:'2-digit',minute:'2-digit'});return d===TODAY?h:d===addD(TODAY,-1)?'hier, '+h:fmt(d,{day:'numeric',month:'short'})};
  return `<section class="jc">${pgTete('Derniers changements')}${L.map(r=>{const K=Object.keys(r.changes||{}).sort(djOrd),c=r.changes[K[0]],s=r.mois+'-'+K[0]?.slice(0,2);return K.length?`<div class="pgh1">${av(r.agent,'s')}<span><b>${esc(AG[r.agent]?.nom||r.agent)}</b> ${esc(fmt(s,{weekday:'short',day:'numeric',month:'short'}))} ${djT(K[0][2])} : <s>${esc(cellTxt(c.o)||'vide')}</s> → ${esc(cellTxt(c.n)||'vide')}${K.length>1?` <em>+ ${K.length-1}</em>`:''}<small>${esc(capF(whoName(r.email)))} · ${esc(q(r.at))}</small></span></div>`:''}).join('')||`<p class="muted">${JR.ok===null?'Chargement…':JR.ok?'Aucun changement récent.':'L’historique n’est pas activé.'}</p>`}<div class="jbt"><a class="btn sm" href="#historique">Tout l’historique</a></div></section>`}
const pgChK=()=>[...new Set([...covKeys(),'cat:tel','cat:perm','cat:acct','cat:accp'])];
function pgCharge(s,o){const K=pgChK(),k=K.includes(o)?o:K.includes('cat:tel')?'cat:tel':K[0],Q=qCount(k,s),cod=gapCodes(k,'M').concat(gapCodes(k,'A')),R=agents(false,s,s).filter(a=>Q[a.id]||cod.some(c=>canDo(a.id,c,s))).map(a=>[a.nom,Q[a.id]||0,'#68c8f1']).sort((x,y)=>y[1]-x[1]||x[0].localeCompare(y[0],'fr')),q=Math.floor((+s.slice(5,7)-1)/3)+1;
  return `<section class="jc">${pgTete('Répartition dans l’équipe',`<span class="muted">${q===1?'1er':q+'e'} trimestre</span>`)}<label class="pgsl"><span class="vh">Activité comptée</span><select data-mpo="charge">${K.map(x=>`<option value="${esc(x)}" ${x===k?'selected':''}>${esc(covLab(x))}</option>`).join('')}</select></label>${R.length?pgBars(R):'<p class="muted">Personne n’a cette activité.</p>'}<p class="muted pgnt">Demi-journées encodées sur le trimestre, passées et à venir.</p></section>`}
/* raccourcis : [clé, texte, icône, balise, visible ?] */
const pgLs=()=>{const a=myAgent();return [['conge','Demander un congé',IC.calplus,'a href="#demandes"',!!a],['jour','Qui est là ?',ICO.aujourdhui,'a href="#aujourdhui"',1],['agenda','Agenda de l’équipe',ICO.equipe,'a href="#equipe"',1],['moi','Mon agenda',ICO.agenda,`a href="#agenda" data-mjag="${esc(a?.id||'')}"`,!!a],['outlook','Mon planning dans Outlook',IC.cal,`button type="button" data-ics="${esc(a?.id||'')}"`,!!a],['regler','À régler',IC.check,'a href="#atraiter"',canA],['absent','Quelqu’un est absent',IC.swap,'button type="button" data-rem=""',canW],['modifier','Modifier le planning',IC.edit,'a href="#encoder"',canW],['trous','Combler les trous',IC.alert,'button type="button" data-do="gaps"',canW],['prep','Préparer la semaine',IC.cal,'button type="button" data-do="prep"',canA],['print','Imprimer la semaine',IC.print,'button type="button" data-print=""',1],['ecran','Grand écran',IC.screen,'a href="#ecran"',1],['histo','Historique',ICO.historique,'a href="#historique"',canW],['chiffres','Tableau de bord',ICO.tableau,'a href="#tableau"',1],['bilan','Bilan',ICO.bilan,'a href="#bilan"',1],['regl','Paramètres',ICO.parametres,'a href="#parametres"',canA],['aide','Aide',ICO.aide,'a href="#aide"',1]].filter(x=>x[4])};
const pgLd=()=>canA?['regler','absent','modifier','print']:canW?['absent','trous','jour','ecran']:['conge','moi','outlook','jour'];
function pgLiens(o){const L=pgLs(),S=Array.isArray(o)?o:pgLd(),R=S.map(k=>L.find(x=>x[0]===k)).filter(Boolean);
  return `<section class="jc">${pgTete('Mes raccourcis','<button type="button" class="btn sm" data-mpch="liens">Choisir</button>')}<div class="pgli">${R.map(([,t,i,b])=>`<${b} class="pgl">${svg(i,19)}<span>${t}</span></${b.split(' ')[0]}>`).join('')||'<p class="muted">Choisis les boutons dont tu te sers le plus.</p>'}</div></section>`}
const PGG={moi:'Pour moi',eq:'L’équipe',pl:'Le planning',ra:'Accès rapide'};
/* s : largeurs permises (en tiers de page), la première proposée d'abord ; v : à qui le widget est proposé */
const PGW=(()=>{const moi=()=>!!myAgent(),ecr=()=>canW,adm=()=>canA;return {
 bonjour:{g:'ra',t:'Bonjour',d:'La ville, la date, qui est là',i:'<path d="M3 20h18M5 20V9l5-3v14M10 20V4h5v16M15 20v-9l4 2v7"/>',s:[3,2],h:(a,s)=>pgBonjour(a,s)},
 faire:{g:'ra',t:'Que veux-tu faire ?',d:'Une question, les boutons utiles',i:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',s:[3,2,1],h:()=>mjDo()},
 liens:{g:'ra',t:'Mes raccourcis',d:'Les boutons que tu choisis',i:'<path d="M10 14a4 4 0 0 0 6 .5l3-3a4 4 0 0 0-5.7-5.700l-1.5 1.5"/><path d="M14 10a4 4 0 0 0-6-.5l-3 3a4 4 0 0 0 5.7 5.700l1.5-1.5"/>',s:[1,2,3],h:(a,s,o)=>pgLiens(o)},
 jour:{g:'moi',t:'Ma journée',d:'Matin et après-midi',i:ICO.majournee,s:[2,1,3],v:moi,h:(a,s)=>`<div class="pgdj">${mjCard(a,s,'M')}${mjCard(a,s,'A')}</div>`},
 semaine:{g:'moi',t:'Ma semaine',d:'Tes cinq jours, ton télétravail',i:ICO.semaine,s:[2,3,1],v:moi,h:(a,s)=>mjWeek(a,s)},
 suite:{g:'moi',t:'Mon prochain jour',d:'Ce qui t’attend juste après',i:IC.right,s:[1,2],v:moi,h:(a,s)=>mjNx(a,s)},
 avenir:{g:'moi',t:'À venir',d:'Ateliers et absences, 6 semaines',i:IC.cal,s:[1,2],v:moi,h:(a,s)=>mjSoon(a,s)},
 conges:{g:'moi',t:'Mes congés',d:'Ce qu’il te reste à prendre',i:'<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.600L7 7M17 17l1.4 1.400M5.6 18.400L7 17M17 7l1.4-1.4"/>',s:[1,2],v:moi,h:a=>mjCg(a)},
 demandes:{g:'moi',t:'Mes demandes',d:'En attente, acceptées, refusées',i:IC.calplus,s:[1,2],v:moi,h:a=>pgDem(a)},
 neuf:{g:'moi',t:'Quoi de neuf pour moi ?',d:'Changements et réponses',i:IC.alert,s:[1,2],v:moi,h:a=>pgNeuf(a)},
 cpt:{g:'moi',t:'Mes activités du mois',d:'Combien, par catégorie',i:ICO.tableau,s:[1,2],v:moi,h:a=>pgCpt(a)},
 ici:{g:'eq',t:'Qui est là ?',d:'Au bureau, en télétravail, absents',i:IC.equipe,s:[1,2],h:(a,s)=>pgIci(s)},
 tel:{g:'eq',t:'À qui transférer ?',d:'Permanences et accueil, en ce moment',i:'<path d="M5 4h4l2 5-2.5 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',s:[2,1,3],h:(a,s)=>pgTel(s)},
 avec:{g:'eq',t:'Avec moi',d:'Tes collègues du jour',i:ICO.equipe,s:[1,2],v:moi,h:(a,s)=>mjTeam(a,s)},
 coll:{g:'eq',t:'Mes collègues',d:'La semaine des personnes choisies',i:IC.eye,s:[2,3],h:(a,s,o)=>pgColl(s,o)},
 absents:{g:'eq',t:'Qui est absent ?',d:'Les 5 prochains jours',i:ICO.mois,s:[1,2],h:(a,s)=>pgJours(s,'ab')},
 tad:{g:'eq',t:'Qui est en télétravail ?',d:'Les 5 prochains jours',i:IC.home,s:[1,2],h:(a,s)=>pgJours(s,'tad')},
 evt:{g:'eq',t:'Activités collectives',d:'Ateliers et animations à venir',i:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20l4-4 4 4"/>',s:[1,2],h:(a,s)=>pgEvt(s)},
 fetes:{g:'eq',t:'Fêtes et jours fériés',d:'Anniversaires, congés communs',i:IC.cake,s:[1,2],h:(a,s)=>pgFetes(s)},
 regler:{g:'pl',t:'À régler',d:'Les décisions qui t’attendent',i:ICO.atraiter,s:[1,2],v:adm,h:()=>pgRegler()},
 prep:{g:'pl',t:'Préparer la suite',d:'La semaine prochaine est-elle prête ?',i:ICO.planif,s:[1,2],v:adm,h:()=>pgPrep()},
 trous:{g:'pl',t:'À surveiller',d:'Les besoins non couverts',i:IC.clock,s:[1,2],v:()=>covKeys().length>0,h:(a,s)=>mjGaps(s)},
 histo:{g:'pl',t:'Derniers changements',d:'Qui a changé quoi',i:ICO.historique,s:[1,2],v:ecr,h:()=>pgHisto()},
 charge:{g:'pl',t:'Répartition dans l’équipe',d:'Qui a fait combien, par activité',i:ICO.bilan,s:[1,2],v:adm,h:(a,s,o)=>pgCharge(s,o)},
 obj:{g:'pl',t:'Objectifs de l’équipe',d:'Où en est chaque catégorie',i:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',s:[1,2,3],h:()=>pgObj()}}})();
/* points de départ, à arranger ensuite */
const PGM=[['essentiel','L’essentiel','Ma journée, ma semaine, mes congés',[['bonjour',3],['jour',2],['conges',1],['semaine',2],['ici',1],['demandes',1],['avenir',1],['fetes',1]]],['accueil','L’accueil et le téléphone','À qui transférer, qui est là',[['bonjour',3],['tel',2],['ici',1],['liens',1],['absents',1],['trous',1],['semaine',2],['fetes',1]]],['gerer','Le planning de l’équipe','Décider, préparer, partager',[['faire',3],['regler',1],['prep',1],['ici',1],['tel',2],['charge',1],['absents',1],['histo',1],['evt',1]],()=>canA],['chiffres','Les chiffres','Mes activités, les objectifs',[['obj',2],['cpt',1],['conges',1],['avenir',1],['evt',1]]],['vide','Une page vide','Pour partir de zéro',[]]];
const mpDef=()=>PGM[canA?2:canW?1:0][3].map(x=>[...x]);
const mpOk=w=>Array.isArray(w)?w.filter((x,i)=>Array.isArray(x)&&typeof x[0]==='string'&&w.findIndex(y=>y?.[0]===x[0])===i).map(([k,n,o])=>o===undefined?[k,Math.min(3,Math.max(1,+n||1))]:[k,Math.min(3,Math.max(1,+n||1)),o]):null;
const mpVoit=k=>!!PGW[k]&&(!PGW[k].v||PGW[k].v()),mpVis=()=>(PG.L||[]).filter(x=>mpVoit(x[0]));
const mpCle=()=>'cdm-page:'+(DEMO?'demo:':'')+(me.id||me.email);
const mpLu=()=>{try{const x=JSON.parse(localStorage.getItem(mpCle())||'null');return x&&mpOk(x.w)?x:null}catch{return null}};
const mpEcrit=du=>{try{localStorage.setItem(mpCle(),JSON.stringify({v:1,at:PG.at,w:PG.L,...(du?{du:1}:{})}))}catch{}};
function mpLoad(){if(!PG.L){const l=mpLu(),c=!DEMO&&mpOk(me.page?.w)?me.page:null,x=c&&(!l||(c.at||'')>(l.at||''))?c:l;PG.neuf=!x;PG.L=x?mpOk(x.w):mpDef();PG.at=x?.at||'';if(l?.du&&x===l)mpEnvoi()}else if(PG.neuf)PG.L=mpDef();
  /* arrangée entre-temps sur un autre appareil ? */
  if(!DEMO&&sb?.auth?.getUser&&Date.now()-PG.vu>6e4){PG.vu=Date.now();sb.auth.getUser().then(({data})=>{const p=data?.user?.user_metadata?.page;if(!p||!mpOk(p.w)||(p.at||'')<=PG.at||PG.ed||PG.dr)return;PG.L=mpOk(p.w);PG.at=p.at;PG.neuf=false;mpEcrit();pgMaj()}).catch(()=>{})}}
function mpEnvoi(d=1200){clearTimeout(PG.t);if(DEMO||!sb?.auth?.updateUser)return;PG.t=setTimeout(async()=>{const at=PG.at;try{const {error}=await sb.auth.updateUser({data:{page:{v:1,at,w:PG.L}}});if(!error&&at===PG.at)mpEcrit()}catch{}},d)}
function mpMet(L,sans){if(!sans){PG.un.push(JSON.stringify(PG.L));if(PG.un.length>40)PG.un.shift()}PG.L=L;PG.at=new Date().toISOString();PG.neuf=false;mpEcrit(!DEMO);mpEnvoi()}
/* l'ordre affiché change ; les widgets qui ne sont pas proposés à ce rôle restent en réserve */
const mpOrdre=V=>mpMet([...V,...PG.L.filter(x=>!mpVoit(x[0]))]);
const pgMaj=()=>{if(route==='mapage'&&!PG.dr)body();else if(PG.dr)PG.tard=true};
const MPT=Object.fromEntries([[1,'Étroit'],[2,'Moyen'],[3,'Large']].map(([n,t])=>[n,[t,`<rect x="2" y="5" width="20" height="14" rx="2.5"/><rect class="f" x="4.5" y="7.5" width="${n*5}" height="9" rx="1"/>`]]));
function mpW([k,n,o]){const x=PGW[k];let h;try{h=x.h(myAgent(),defDay(),o)||`<section class="jc">${pgTete(x.t)}<p class="muted">Rien à montrer pour l’instant.</p></section>`}catch(e){console.warn('widget',k,e);h=`<section class="jc">${pgTete(x.t)}<p class="muted">Ce widget ne peut pas s’afficher pour l’instant.</p></section>`}
  const S=[...x.s].sort();return `<article class="mw" data-mw="${k}" data-w="${n}" aria-label="${x.t}">${PG.ed?`<div class="mwb"><button type="button" class="mwh" data-mwh aria-label="Déplacer « ${x.t} » avec les flèches du clavier" title="Glisse pour déplacer">${svg('<circle cx="9" cy="6" r="1"/><circle cx="15" cy="6" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="18" r="1"/><circle cx="15" cy="18" r="1"/>',18)}<span>${x.t}</span></button><span class="mws" role="group" aria-label="Largeur">${S.map(z=>`<button type="button" data-mws="${z}" aria-pressed="${z===n}" aria-label="${MPT[z][0]}" title="${MPT[z][0]}">${svg(MPT[z][1],18)}</button>`).join('')}</span>${k==='coll'||k==='liens'?`<button type="button" class="mwx" data-mpch="${k}" aria-label="Choisir ce que montre « ${x.t} »" title="Choisir">${svg(IC.edit,16)}</button>`:''}<button type="button" class="mwx" data-mwx aria-label="Retirer « ${x.t} »" title="Retirer">${svg(IC.x,16)}</button></div>`:''}<div class="mwi"${PG.ed?' inert':''}>${h}</div></article>`}
function mpTiroir(){const V=mpVis().map(x=>x[0]),G=Object.entries(PGG).filter(([g])=>Object.keys(PGW).some(k=>PGW[k].g===g&&mpVoit(k)));
  const cards=PG.g==='mod'?PGM.filter(m=>!m[4]||m[4]()).map(([k,t,d])=>`<button type="button" class="mpk mod" data-mpm="${k}"><i>${svg(ICO.mapage,20)}</i><span><b>${t}</b><small>${d}</small></span></button>`).join(''):Object.entries(PGW).filter(([k,x])=>x.g===PG.g&&mpVoit(k)).map(([k,x])=>{const on=V.includes(k);return `<button type="button" class="mpk g-${x.g}${on?' on':''}" data-mpa="${k}" aria-label="${x.t} : ${x.d}. ${on?'Déjà sur ta page':'Ajouter'}"><i>${svg(x.i,20)}</i><span><b>${x.t}</b><small>${on?'Sur ta page':x.d}</small></span><em aria-hidden="true">${svg(on?IC.check:'<path d="M12 5v14M5 12h14"/>',16)}</em></button>`}).join('');
  return `<section class="mpt" id="mpT" aria-label="Ajouter des widgets"><div class="mpth"><div class="mptc" role="group" aria-label="Sortes de widgets">${[...G,['mod','Modèles']].map(([g,t])=>`<button type="button" data-mpg="${g}" aria-pressed="${PG.g===g}">${t}</button>`).join('')}</div><button type="button" class="btn" data-mpu ${PG.un.length?'':'disabled'} aria-label="Annuler le dernier geste" title="Annuler le dernier geste">${svg(IC.undo,16)}<span>Annuler</span></button><button type="button" class="btn pri" data-mpfin>${svg(IC.check,16)} Terminé</button></div>
   <div class="mptl">${cards}</div></section>`}
const mpNote=()=>`<p class="mptn" id="mpN"><span>${PG.g==='mod'?'Un modèle remplace ta page. « Annuler » la remet comme avant.':'Glisse un widget dans ta page, ou touche-le pour l’ajouter. Pour déplacer un widget de ta page, tire-le par son titre.'}</span><label><input type="checkbox" data-mphome ${PREF.home==='page'?'checked':''}> Ouvrir l’app sur Ma page</label></p>`;
V.mapage=()=>{if(!planOk())return cxLoad();mpLoad();PG.dj=TODAY+tvNow();const L=mpVis();
  return `${PG.ed?'':icoRap()}${PG.ed?mpTiroir()+mpNote():PG.neuf?`<section class="jb mpin">${svg(ICO.mapage,22)}<div><b>C’est ta page : arrange-la comme tu veux</b><p>Choisis tes widgets et glisse-les où tu veux. Personne d’autre ne voit ta page.</p></div><button type="button" class="btn" data-mpgarde>Garder ainsi</button><button type="button" class="btn pri" data-mped>Personnaliser</button></section>`:''}
  <div class="mpg${PG.ed?' ed':''}${L.length?'':' vide'}" id="mpG">${L.map(mpW).join('')}${L.length?'':`<div class="mpv"><b>${PG.ed?'Glisse un premier widget ici':'Ta page est vide'}</b>${PG.ed?'':'<button type="button" class="btn pri" data-mped>Choisir des widgets</button>'}</div>`}<div class="mwp" hidden></div></div><p class="vh" id="mpDit" role="status"></p>`};
V.mapage.ctl=()=>planOk()&&(mpLoad(),PG.ed||PG.neuf)?'':`<button type="button" class="btn" data-mped>${svg(IC.edit,16)} Personnaliser</button>`;
/* ---------- placer les widgets : chacun prend la première place libre la plus haute, sans trou ---------- */
const mpG=()=>document.getElementById('mpG'),mpEls=()=>[...document.querySelectorAll('#mpG>.mw')],mpCols=W=>W>=940?3:W>=600?2:1;
function mpSlots(L,cols,cw,g){const Y=Array(cols).fill(0),R=[];for(const b of L){const w=Math.min(cols,b.w);let c=0,y=1e9;for(let i=0;i+w<=cols;i++){const m=Math.max(...Y.slice(i,i+w));if(m<y-1){y=m;c=i}}R.push({k:b.k,c,x:c*(cw+g),y,w:w*cw+(w-1)*g,n:w,h:b.h});for(let i=c;i<c+w;i++)Y[i]=y+b.h+g}
  const H=Math.max(0,...Y)-g;
  /* bas alignés : un widget s'étire un peu jusqu'au suivant, ou jusqu'au bas de la page */
  for(const r of R){const bas=r.y+r.h,D=R.filter(q=>q!==r&&q.y>=bas&&q.c<r.c+r.n&&q.c+q.n>r.c).map(q=>q.y-g),z=D.length?Math.min(...D):H;if(z>bas&&z-bas<=110)r.h=z-r.y}
  return {R,H}}
function mpMes(){const G=mpG(),W=G.clientWidth,g=W<600?10:14,cols=mpCols(W),cw=(W-g*(cols-1))/cols;G.style.setProperty('--mpk',cols);return {G,W,g,cols,cw}}
function mpPlace(L,M,sauf){const {R,H}=mpSlots(L,M.cols,M.cw,M.g);for(const r of R){const el=r.k===sauf?null:M.G.querySelector(`:scope>.mw[data-mw="${r.k}"]`);if(el){el.style.width=r.w+'px';el.style.height=r.h+'px';el.style.transform=`translate(${r.x}px,${r.y}px)`}}M.G.style.height=Math.max(H,M.G.classList.contains('vide')?200:60)+'px';return R}
/* mesurer chaque widget à sa largeur, puis les poser */
function mpPose(){const G=mpG();if(!G||PG.dr?.go)return;const M=mpMes(),E=mpEls();PG.W=M.W;for(const el of E){const n=Math.min(M.cols,+el.dataset.w);el.style.width=(n*M.cw+(n-1)*M.g)+'px';el.style.height='auto'}
  const L=E.map(el=>({k:el.dataset.mw,w:+el.dataset.w,h:Math.ceil(el.offsetHeight)}));mpPlace(L,M);if(!G.classList.contains('pret'))requestAnimationFrame(()=>requestAnimationFrame(()=>G.classList.add('pret')))}
const mpRO=new ResizeObserver(()=>{const G=mpG();if(G&&Math.abs(G.clientWidth-PG.W)>.5)mpPose()});
document.addEventListener('scroll',e=>{const c=e.target.classList;if(c?.contains('mptl'))PG.sl=e.target.scrollLeft;else if(c?.contains('mptc'))PG.sc=e.target.scrollLeft},{capture:true,passive:true});
function mpSuit(){mpRO.disconnect();const G=mpG();if(!G)return;const T=document.getElementById('mpT');if(T){T.querySelector('.mptl').scrollLeft=PG.sl;T.querySelector('.mptc').scrollLeft=PG.sc}mpRO.observe(G);mpPose()}
document.fonts?.ready?.then(()=>{if(route==='mapage')mpPose()});
document.addEventListener('toggle',e=>{if(e.target.closest?.('#mpG'))mpPose()},true);
/* ---------- glisser : à la souris partout sur le widget, au doigt par sa poignée ; depuis le tiroir aussi ---------- */
const mpDit=t=>{const p=document.getElementById('mpDit');if(p)p.textContent=t};
document.addEventListener('pointerdown',e=>{if(route!=='mapage'||!PG.ed||PG.dr||e.button>0||!e.isPrimary)return;
  const c=e.target.closest('.mpk[data-mpa]:not(.on)'),w=e.target.closest('#mpG>.mw');if(!c&&!w)return;if(w&&(e.target.closest('.mws,.mwx')||e.pointerType!=='mouse'&&!e.target.closest('.mwh')))return;
  PG.dr={k:c?c.dataset.mpa:w.dataset.mw,neuf:!!c,el:w,x:e.clientX,y:e.clientY,cx:e.clientX,cy:e.clientY,go:false,id:e.pointerId,doigt:e.pointerType!=='mouse',i:-1};if(e.pointerType==='mouse')e.preventDefault()});
function mpPart(){const D=PG.dr,G=mpG();if(!G)return mpStop();if(D.neuf){const t=document.createElement('template');t.innerHTML=mpW([D.k,PGW[D.k].s[0]]);D.el=t.content.firstElementChild;G.append(D.el)}
  const M=D.M=mpMes(),n=Math.min(M.cols,+D.el.dataset.w);if(D.neuf){D.el.style.width=(n*M.cw+(n-1)*M.g)+'px'}
  const z=D.z=G.getBoundingClientRect().width/G.offsetWidth||1,r=D.el.getBoundingClientRect();D.H=Object.fromEntries(mpEls().map(el=>{const h=el.style.height;el.style.height='auto';const v=Math.ceil(el.offsetHeight);el.style.height=h;return [el.dataset.mw,v]}));
  D.dx=D.neuf?Math.min(150,r.width/z/2):(D.x-r.left)/z;D.dy=D.neuf?24:(D.y-r.top)/z;D.el.style.height=D.H[D.k]+'px';D.el.classList.add('pris');D.L=mpEls().filter(el=>el!==D.el).map(el=>({k:el.dataset.mw,w:+el.dataset.w,h:D.H[el.dataset.mw]}));D.me={k:D.k,w:+D.el.dataset.w,h:D.H[D.k]};D.i0=D.i=D.neuf?-1:mpEls().indexOf(D.el);D.go=true;G.classList.add('pret','gl');document.body.classList.add('mpgl');mpAuto()}
function mpVa(){const D=PG.dr,G=mpG();if(!D?.go||!G)return;const q=G.getBoundingClientRect(),x=(D.cx-q.left)/D.z,y=(D.cy-q.top)/D.z,gx=x-D.dx,gy=y-D.dy;D.el.style.transform=`translate(${gx}px,${gy}px)`;
  const T=document.getElementById('mpT')?.getBoundingClientRect(),dehors=D.neuf&&(T&&D.cy<T.bottom||D.cx<q.left-60||D.cx>q.right+60);
  /* essayer chaque place possible : la bonne est celle qui tombe le plus près du widget tenu */
  let b=-1,m=1e9;if(!dehors)for(let i=0;i<=D.L.length;i++){const S=mpSlots([...D.L.slice(0,i),D.me,...D.L.slice(i)],D.M.cols,D.M.cw,D.M.g).R[i],d=Math.hypot(S.x-gx,S.y-gy)-(i===D.i?14:0);if(d<m){m=d;b=i}}
  if(b===D.i&&D.pose)return;D.i=b;D.pose=true;const P=G.querySelector('.mwp'),L=b<0?D.L:[...D.L.slice(0,b),D.me,...D.L.slice(b)],r=mpPlace(L,D.M,D.k)[b];P.hidden=b<0;if(r){P.style.width=r.w+'px';P.style.height=r.h+'px';P.style.transform=`translate(${r.x}px,${r.y}px)`}}
/* près du bord, la page défile toute seule */
function mpAuto(){const D=PG.dr;if(!D?.go)return;const T=document.getElementById('mpT')?.getBoundingClientRect(),h=T&&T.top<innerHeight/2?Math.max(0,T.bottom):0,b=innerHeight-(narrow()?70:0),v=D.cy>b-70?(D.cy-b+70)/5:D.neuf||!h?0:D.cy<h+46?-(h+46-D.cy)/5:0;if(v){const y=scrollY;scrollBy(0,Math.max(-18,Math.min(18,v)));if(scrollY!==y)mpVa()}requestAnimationFrame(mpAuto)}
function mpStop(ok){const D=PG.dr;PG.dr=null;document.body.classList.remove('mpgl');const G=mpG();if(!D?.go||!G){if(PG.tard){PG.tard=false;pgMaj()}return}
  G.classList.remove('gl');const P=G.querySelector('.mwp');P.hidden=true;const el=D.el,de=el.style.transform,V=mpVis();el.classList.remove('pris');PG.clic=true;setTimeout(()=>PG.clic=false,30);
  if(!ok||D.i<0){if(D.neuf)el.remove();mpPose();mpDit('Rien n’a changé.')}
  else{const me=D.neuf?[D.k,PGW[D.k].s[0]]:V.find(x=>x[0]===D.k),R=V.filter(x=>x[0]!==D.k);R.splice(D.i,0,me);if(D.neuf||D.i!==D.i0)mpOrdre(R);
    G.insertBefore(el,mpEls().filter(x=>x!==el)[D.i]||P);G.classList.remove('vide');G.querySelector('.mpv')?.remove();mpPose();mpTir();mpDit(`« ${PGW[D.k].t} » : place ${D.i+1} sur ${R.length}.`)}
  if(el.isConnected&&!matchMedia('(prefers-reduced-motion:reduce)').matches)el.animate([{transform:de},{transform:el.style.transform}],{duration:200,easing:'cubic-bezier(.2,0,0,1)'});
  if(PG.tard){PG.tard=false;setTimeout(pgMaj,220)}}
function mpTir(){const T=document.getElementById('mpT');if(!T)return;const x=T.querySelector('.mptl').scrollLeft,c=T.querySelector('.mptc').scrollLeft,t=document.createElement('template');t.innerHTML=mpTiroir();T.replaceChildren(...t.content.firstElementChild.childNodes);T.querySelector('.mptl').scrollLeft=x;T.querySelector('.mptc').scrollLeft=c;document.getElementById('mpN')?.replaceWith(document.createRange().createContextualFragment(mpNote()))}
document.addEventListener('pointermove',e=>{const D=PG.dr;if(!D||e.pointerId!==D.id)return;D.cx=e.clientX;D.cy=e.clientY;if(!D.go){const h=Math.abs(D.cx-D.x),v=Math.abs(D.cy-D.y);if(Math.hypot(h,v)<6)return;/* au doigt, balayer le tiroir de côté le fait défiler */if(D.neuf&&D.doigt&&h>=v){PG.dr=null;return}mpPart()}mpVa()});
document.addEventListener('pointerup',e=>{if(PG.dr&&e.pointerId===PG.dr.id)mpStop(true)});
document.addEventListener('pointercancel',e=>{if(PG.dr&&e.pointerId===PG.dr.id)mpStop(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&PG.dr){e.preventDefault();e.stopPropagation();return mpStop(false)}
  const h=e.target.closest?.('[data-mwh]');if(!h||!PG.ed)return;const s={ArrowLeft:-1,ArrowUp:-1,ArrowRight:1,ArrowDown:1}[e.key];if(!s)return;e.preventDefault();
  const k=h.closest('.mw').dataset.mw,V=mpVis(),i=V.findIndex(x=>x[0]===k),j=i+s;if(j<0||j>=V.length)return mpDit(s<0?'Déjà en premier.':'Déjà en dernier.');V.splice(j,0,V.splice(i,1)[0]);mpOrdre(V);const el=h.closest('.mw'),A=mpEls().filter(x=>x!==el);mpG().insertBefore(el,A[j]||mpG().querySelector('.mwp'));mpPose();mpTir();h.focus();el.scrollIntoView({block:'nearest'});mpDit(`« ${PGW[k].t} » : place ${j+1} sur ${V.length}.`)});
function mpMontre(k){const el=mpG()?.querySelector(`[data-mw="${k}"]`);if(!el)return;el.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});el.classList.add('vu');setTimeout(()=>el.classList.remove('vu'),1400)}
document.addEventListener('click',e=>{const af=e.target.closest('[data-pgaf]');if(af)ui.af=af.dataset.pgaf;if(e.target.closest('[data-pgmoi]')&&myAgent())ui.tb.ags=[myAgent().id];
  if(route!=='mapage')return;if(PG.clic)return;const q=s=>e.target.closest(s);
  if(q('[data-mped]')){PG.ed=true;PG.un=[];PG.neuf=false;render(true);scrollTo(0,0);document.querySelector('#mpT [data-mpg][aria-pressed=true]')?.focus({preventScroll:true});return}
  if(q('[data-mpgarde]')){mpMet(PG.L,1);return render(true)}
  if(q('[data-mpfin]')){PG.ed=false;PG.un=[];if(!PG.at)mpMet(PG.L,1);mpEnvoi(0);render(true);scrollTo(0,0);flash('Ta page est enregistrée.');document.querySelector('[data-mped]')?.focus({preventScroll:true});return}
  if(q('[data-mpu]')){const x=PG.un.pop();if(!x)return;mpMet(JSON.parse(x),1);body();mpDit('Annulé.');return}
  const g=q('[data-mpg]');if(g){PG.g=g.dataset.mpg;PG.sl=0;mpTir();const T=document.getElementById('mpT');T.querySelector('.mptl').scrollLeft=0;T.querySelector(`[data-mpg="${PG.g}"]`).focus({preventScroll:true});return}
  const m=q('[data-mpm]');if(m){const x=PGM.find(z=>z[0]===m.dataset.mpm);mpOrdre(x[3].filter(z=>mpVoit(z[0])).map(z=>[...z]));body();mpDit(`Modèle « ${x[1]} ».`);return}
  const a=q('.mpk[data-mpa]');if(a){const k=a.dataset.mpa;if(!a.classList.contains('on')){mpOrdre([...mpVis(),[k,PGW[k].s[0]]]);body();mpDit(`« ${PGW[k].t} » ajouté.`);document.querySelector(`[data-mpa="${k}"]`)?.focus({preventScroll:true})}return mpMontre(k)}
  const w=q('.mw')?.dataset.mw,s=q('[data-mws]');if(s&&w){mpOrdre(mpVis().map(x=>x[0]===w?x.length>2?[w,+s.dataset.mws,x[2]]:[w,+s.dataset.mws]:x));const el=s.closest('.mw');el.dataset.w=s.dataset.mws;el.querySelectorAll('[data-mws]').forEach(b=>b.setAttribute('aria-pressed',b===s));mpPose();mpTir();return}
  if(q('[data-mwx]')&&w){const i=mpVis().findIndex(x=>x[0]===w);mpOrdre(mpVis().filter(x=>x[0]!==w));body();mpDit(`« ${PGW[w].t} » retiré.`);(mpEls()[Math.min(i,mpEls().length-1)]?.querySelector('[data-mwh]')||document.querySelector('[data-mpu]'))?.focus({preventScroll:true});return}
  const c=q('[data-mpch]');if(c)mpChoix(c.dataset.mpch)});
/* ce que montrent « Mes collègues » et « Mes raccourcis » */
function mpChoix(k){const x=PG.L.find(z=>z[0]===k),o=Array.isArray(x?.[2])?x[2]:k==='liens'?pgLd():[],max=k==='liens'?8:6,T=k==='liens'?pgLs().map(z=>[z[0],z[1]]):agents(false,defDay(),addD(defDay(),30)).filter(a=>a.id!==myAgent()?.id).map(a=>[a.id,a.nom]);
  dlg('mpCh',k==='liens'?'Choisir mes raccourcis':'Choisir mes collègues',`<p class="muted" id="mpChN">${max} au maximum.</p><div class="mpch">${T.map(([i,t])=>`<label><input type="checkbox" data-mpci="${esc(i)}" ${o.includes(i)?'checked':''}>${k==='coll'?av(i,'s'):''}<span>${esc(t)}</span></label>`).join('')}</div><div class="mdf"><button type="button" class="btn pri" data-mdx>Terminé</button></div>`,520);document.getElementById('mpCh').dataset.k=k;mpChMax(max)}
function mpChMax(max){const B=[...document.querySelectorAll('#mpCh [data-mpci]')],n=B.filter(b=>b.checked).length;B.forEach(b=>b.disabled=!b.checked&&n>=max);const p=document.getElementById('mpChN');if(p)p.textContent=`${plur(n,'choisi','choisis')}, ${max} au maximum.`}
const mpRegle=(k,v)=>{mpMet(PG.L.map(x=>x[0]===k?[k,x[1],v]:x),!PG.ed);pgMaj()};
document.addEventListener('change',e=>{const t=e.target;if(t.matches?.('[data-mpci]')){const k=document.getElementById('mpCh').dataset.k,x=PG.L.find(z=>z[0]===k),d=Array.isArray(x?.[2])?x[2]:k==='liens'?pgLd():[],i=t.dataset.mpci;mpRegle(k,t.checked?[...d.filter(z=>z!==i),i]:d.filter(z=>z!==i));mpChMax(k==='liens'?8:6)}
  if(t.matches?.('[data-mpo]')){const k=t.dataset.mpo;mpRegle(k,t.value);document.querySelector(`[data-mpo="${k}"]`)?.focus()}
  if(t.matches?.('[data-mphome]')){PREF.home=t.checked?'page':'cite';savePref();dispSync();bnav(route)}});
/* « ce matin » devient « cet après-midi » sans recharger */
setInterval(()=>{if(route==='mapage'&&!PG.ed&&PG.dj&&PG.dj!==iso(new Date())+tvNow()&&!document.querySelector('dialog[open]'))body()},60000);
addEventListener('pagehide',()=>{if(PG.ed)mpEnvoi(0)});
/* ---------- recopier une semaine modèle ---------- */
function weekPlan(src,dst,n,L,mode){const W=[];let skip=0,same=0;
  for(let w=0;w<n;w++){if(addD(dst,7*w)===src)continue;for(let i=0;i<5;i++){const s=addD(src,i),d=addD(dst,7*w+i);if(!isWork(d))continue;for(const a of L)for(const dj of ['M','A']){const c=getCell(a.id,s,dj);const A=(c?.a||[]).filter(x=>x[0]&&!info(x[0])?.abs);if(!A.length&&!c?.l)continue;
    const v=eff(a.id,d,dj);if(v.ab||v.pI){skip++;continue}const cur=getCell(a.id,d,dj);const full=(cur?.a||[]).length||cur?.l;if(full&&mode==='vide'){skip++;continue}
    const cell={l:c?.l||'',a:A.map(x=>mkA(x[0],sansRdv(x[1]),x[2]))};if(JSON.stringify({l:cur?.l||'',a:cur?.a||[]})===JSON.stringify(cell)){same++;continue}W.push({ag:a.id,s:d,dj,cell})}}}
  return {W,skip,same,src,dst,n}}
/* ---------- préparer la semaine prochaine : quatre étapes dans une seule fenêtre ---------- */
let PREP=null;
const wkNom=w=>'semaine du '+fmt(w,{day:'numeric',month:'long'});
function prepOpen(){if(!canA)return;const w=addD(monday(TODAY),7);PREP={w,src:addD(w,-14),msg:'',txt:null,busy:false};prepDraw()}
function prepDraw(){const P=PREP;if(!P)return;const D=[0,1,2,3,4].map(i=>addD(P.w,i)).filter(d=>isWork(d)),fri=addD(P.w,4),eqW=agents(false,P.w,fri),plan1=weekPlan(P.src,P.w,1,eqW,'vide');P.plan=plan1;
  const pend=isVal()?DEM.filter(r=>r.statut==='attente'&&demHalf(r).some(([s])=>D.includes(s))):[];
  const away=eqW.map(a=>{const L=D.filter(d=>['M','A'].some(dj=>{const e=eff(a.id,d,dj);return e.ab&&!e.pI&&!isInact(e.x[0]?.code||'')}));return L.length?`${a.nom} (${L.length===D.length?'toute la semaine':L.map(d=>fmt(d,{weekday:'short',day:'numeric'})).join(', ')})`:''}).filter(Boolean);
  const G=gapSort(covIssues(D));GL.prep=G;const pub=!cfg.publie||cfg.publie>=fri;const def=msgTexte('à tous',`le planning de la ${wkNom(P.w)} est prêt. Pensez à regarder vos journées.`);P.def=def;
  const st=(n,ok,t,x,btn,plus)=>`<div class="pps"><span class="pill ${ok?'ok':'mid'}" aria-label="${ok?'Fait':'À faire'}">${ok?'✓':'!'}</span><span class="gpt"><b>${n}. ${t}</b><small>${esc(x)}</small>${plus||''}</span>${ok?'':btn}</div>`,dis=P.busy?'disabled':'';
  const W=[];for(let i=1;i<=9;i++){const s=addD(P.w,-7*i);if(s>=calMin())W.push(s)}if(!W.includes(P.src))P.src=W[0]||P.src;
  dlg('prepDlg','Préparer la semaine prochaine',`<p class="muted">Pour la ${esc(wkNom(P.w))}. Fais les étapes dans l’ordre, elles se cochent toutes seules.</p>
   ${st(1,!plan1.W.length,'Reprendre une semaine modèle',plan1.W.length?`${plur(plan1.W.length,'demi-journée vide','demi-journées vides')} à reprendre de la ${wkNom(P.src)}.`:`Plus rien à reprendre de la ${wkNom(P.src)}.`,`<button type="button" class="btn sm pri" data-prep="copie" ${dis}>Remplir les vides</button>`,`<label class="ppl">Semaine modèle <select data-prepsrc ${dis}>${W.map(w=>`<option value="${w}" ${w===P.src?'selected':''}>${esc(wkNom(w))}</option>`).join('')}</select></label>`)}
   ${st(2,!pend.length,'Regarder les absences',(away.length?'Absences déjà notées : '+away.join(', ')+'.':'Aucune absence notée.')+(pend.length?` ${plur(pend.length,'demande attend','demandes attendent')} ta réponse.`:''),`<a class="btn sm pri" href="#atraiter" data-mdx>Voir les demandes (${pend.length})</a>`)}
   ${st(3,!G.length,'Combler les trous',G.length?plur(G.length,'besoin non couvert','besoins non couverts')+'.':covKeys().length?'Tous les besoins sont couverts.':'Aucun besoin n’est réglé (Paramètres → Couverture des besoins).',`<button type="button" class="btn sm pri" data-sem="${P.w}" ${dis}>Voir la proposition</button><button type="button" class="btn sm" data-prep="trous" ${dis}>Un par un</button>`)}
   ${st(4,pub,'Publier',pub?'La semaine est visible par toute l’équipe.':'Les lecteurs ne la voient pas encore.',`<button type="button" class="btn sm pri" data-prep="pub" ${dis}>Publier</button>`)}
   ${P.msg?`<div class="msg ok" role="status">${svg(IC.check,16)}<span>${esc(P.msg)}</span></div>`:''}
   <label class="ppt"><b>Message à envoyer à l’équipe (tu peux le modifier)</b><textarea rows="7" data-preptxt>${esc(P.txt??def)}</textarea></label>
   <div class="mdf"><button type="button" class="btn" data-prep="msg">Copier le message</button><button type="button" class="btn" data-prep="print">${svg(IC.print,16)} Imprimer la semaine</button><button type="button" class="btn" data-mdx>Fermer</button></div>`,640)}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-prep]');if(!b||!PREP)return;const k=b.dataset.prep,P=PREP;
  if(k==='msg')return copier(P.txt??P.def);if(k==='print'){document.getElementById('prepDlg').close();return printOpen({w:P.w})}
  if(k==='trous'){gapOpen(GL.prep[0],GL.prep);document.getElementById('gapDlg').addEventListener('close',()=>{if(dlgOn('prepDlg'))prepDraw()},{once:true});return}
  if(k==='pub'){P.busy=true;prepDraw();await pubSet(addD(P.w,4));P.busy=false;setTimeout(prepDraw,60);return}
  if(k==='copie'){const n=P.plan.W.length;if(!n)return;P.busy=true;prepDraw();try{await demWrite(P.plan.W);P.msg=`${plur(n,'demi-journée recopiée','demi-journées recopiées')}. L’Historique permet de revenir en arrière.`}catch(x){flash('Copie interrompue : '+(x?.message||x),true)}P.busy=false;prepDraw()}});
document.addEventListener('change',e=>{if(e.target.matches?.('[data-prepsrc]')&&PREP){PREP.src=e.target.value;PREP.msg='';prepDraw()}});
document.addEventListener('input',e=>{if(e.target.matches?.('[data-preptxt]')&&PREP)PREP.txt=e.target.value});

/* ---------- imprimer la semaine : aperçu, avec ou sans le motif des absences ---------- */
let PRT=null;
function printOpen(o){PRT={w:o?.w||ui.week,ag:o?.ag||'',why:!!PRT?.why};printDraw()}
function printTab(){const {w,ag,why}=PRT,D=[0,1,2,3,4].map(i=>addD(w,i)),L=ag?[AG[ag]]:agents(false,w,addD(w,4));
  const c=(a,d,dj)=>{if(!isWork(d))return FER[d]||'Férié';const e=eff(a.id,d,dj);if(e.cg)return why?FL_C:'Absent';if(e.pI||e.x[0]&&isInact(e.x[0].code))return '—';if(e.ab)return why?e.x[0].code:'Absent';const ds=dsAg(a,d,dj);
    const t=hSort(e.x,dj).map(o=>o.x.code+(hSpec(o.x,dj)?' '+hCourt(hSpec(o.x,dj)):'')).join(' + ');return (t||'—')+(e.lieu==='TAD'?' (TAD)':'')+(ds?' (fin −'+dsH(ds.h)+')':'')};
  return `<h3>${ag?'Planning de '+esc(AG[ag]?.nom):'Planning d’équipe'} · ${esc(wkTxt(w))}</h3><table><thead><tr><th rowspan="2" aria-label="Agent"></th>${D.map(d=>`<th colspan="2">${esc(capF(fmt(d,{weekday:'short',day:'numeric',month:'short'})))}</th>`).join('')}</tr><tr>${D.map(()=>'<td>M</td><td>AM</td>').join('')}</tr></thead><tbody>${L.map(a=>`<tr><th>${esc(a.nom)}</th>${D.map(d=>`<td>${esc(c(a,d,'M'))}</td><td>${esc(c(a,d,'A'))}</td>`).join('')}</tr>`).join('')}</tbody></table><p>M : matin · AM : après-midi · TAD : télétravail</p>`}
function printDraw(){dlg('printDlg','Aperçu avant impression',`<div class="ptv">${printTab()}</div><label class="ptc"><input type="checkbox" data-prtwhy ${PRT.why?'checked':''}> Indiquer le motif des absences (sinon « Absent »)</label><div class="mdf"><button type="button" class="btn" data-mdx>Fermer</button><button type="button" class="btn pri" data-prtgo>${svg(IC.print,17)} Imprimer</button></div>`,960)}
document.addEventListener('change',e=>{if(e.target.matches?.('[data-prtwhy]')&&PRT){PRT.why=e.target.checked;printDraw()}});
document.addEventListener('click',e=>{const o=e.target.closest('[data-print]');if(o)return printOpen({ag:o.dataset.print});if(!e.target.closest('[data-prtgo]'))return;
  let z=document.getElementById('prtZone');if(!z){z=document.createElement('div');z.id='prtZone';document.body.append(z)}z.innerHTML=printTab();document.getElementById('printDlg').close();document.body.classList.add('prt');const fin=()=>{document.body.classList.remove('prt');removeEventListener('afterprint',fin)};addEventListener('afterprint',fin);window.print()});
document.addEventListener('click',e=>{
  const n=e.target.closest('[data-mjn]');if(n){const k=+n.dataset.mjn;ui.mj=k?nextWork(ui.mj||defDay(),k):null;return render(true)}
  const d=e.target.closest('[data-mjd]');if(d){ui.mj=d.dataset.mjd;if(route==='mapage')return location.hash='majournee';return render(true)}
  const g=e.target.closest('[data-mjag]');if(g){ui.ag.id=g.dataset.mjag;agDate(ui.mj||defDay())}
});
document.addEventListener('change',e=>{if(e.target.id==='mjDay'){ui.mj=e.target.value||null;render(true)}});

const lieuN=l=>{const k=String(l||'').trim().toUpperCase();return k==='CDM'?'Cité des Métiers':k==='TAD'?'Télétravail':l||''};
/* une demi-journée en ligne : pastille avec ses heures, intitulé, lieu inhabituel */
function dayHalf(e,dj){
  if(e.pI)return `${pIc(e)}<span class="dtx">${e.cg?esc(e.cg):e.hp?esc(hpT(e.a,e.hp,e.hs)):'temps partiel'}</span>`;
  if(!e.x.length)return '<span class="dtx">Rien d’encodé</span>'+(e.lieu&&e.lieu!==e.a.lieu?lieuP(e):'');
  const G=grpX(e.x),un=G.length===1?G[0]:null,inf=[...new Set(e.x.flatMap(x=>infL(x.info)))].join(' · '),lib=un?info(un.code)?.lib:'';
  return G.map(g=>{const t=e.ab?'':[...new Set(e.x.filter(x=>x.code===g.code).map(x=>hOf({...x,dj})).filter(Boolean).map(hCourt))].join(' et ');
    return `<span class="chip chd" data-code="${esc(g.code)}" style="${bgs(g.code)}" title="${esc(g.code+(info(g.code)?.lib?' — '+info(g.code).lib:''))}">${esc(g.code)}${g.n>1?`<b class="xn">×${g.n}</b>`:''}${t?`<small>${t}</small>`:''}</span>`+(i=>!un&&i?`<span class="dtx">${infH(i)}</span>`:'')([...new Set(e.x.filter(x=>x.code===g.code).flatMap(x=>infL(x.info)))].join(' · '))}).join('')
    +(e.lieu&&e.lieu!==e.a.lieu?lieuP(e):'')+(un&&(lib&&lib!==un.code||inf)?`<span class="dtx">${[lib&&lib!==un?.code?esc(lib):'',infH(inf)].filter(Boolean).join(' ')}</span>`:'')}
const lieuP=e=>`<span class="lieu${e.lieuV?' virt':''}" style="background:${lieuBg(e.lieu)}" title="${e.lieuV?'Horaire type':'Lieu encodé'}">${lieuIco(e.lieu)}${esc(e.lieu)}</span>`;
const dayPlace=(m,p)=>{const A=m.ab||m.pI?'':m.lieu,B=p.ab||p.pI?'':p.lieu;return A===B||!B?lieuN(A):!A?lieuN(B):String(A).toUpperCase()==='TAD'?'Télétravail le matin':String(B).toUpperCase()==='TAD'?'Télétravail l’après-midi':lieuN(A)+' puis '+lieuN(B)};
/* les chiffres du jour, matin et après-midi : en toucher un ne garde que ces personnes */
const AFL=[['cdm','Au bureau'],['tad','En télétravail'],['aut','Ailleurs'],['ab','Absents'],['in','Temps partiel'],['ne','Rien d’encodé']];
function dayTri(a,s,dj){const e=eff(a.id,s,dj),i=!!(e.pI&&!e.cg||e.x[0]&&isInact(e.x[0].code)),ab=!i&&!!(e.ab||e.pI),la=!i&&!ab,x=la&&e.x.length>0,L=String(e.lieu||a.lieu||'').toUpperCase(),ici=L==='CDM'||L===String(a.lieu||'').toUpperCase();
  return {cdm:x&&L!=='TAD'&&ici,tad:la&&L==='TAD',aut:x&&L!=='TAD'&&!ici,ab,in:i,ne:la&&!x}}
V.aujourdhui=()=>{
  const s=ui.day,W=isWork(s),ags=shown(s),H=Object.fromEntries(AFL.map(([k])=>[k,{M:0,A:0,n:0}])),st={};
  for(const a of ags){const z=st[a.id]={};for(const dj of ['M','A']){const f=dayTri(a,s,dj);for(const k in f)if(f[k]){H[k][dj]++;z[k]=1}}for(const k in z)H[k].n++}
  const rows=ags.filter(a=>!ui.af||st[a.id][ui.af]).map(a=>{
    const m=eff(a.id,s,'M'),p=eff(a.id,s,'A');
    return `<tr><td class="ag"><span class="dqui">${av(a.id)}<span><button type="button" class="lnk" data-dag="${esc(a.id)}" title="Voir l’agenda ${esc(deN(a.nom))}">${esc(a.nom)}</button>${cake(a,s)}<small>${esc(dayPlace(m,p))}</small></span></span></td>${[['M',m],['A',p]].map(([dj,e])=>`<td class="cell" data-ag="${a.id}" data-d="${s}" data-dj="${dj}"><span class="dhl">${dayHalf(e,dj)}${dsChip(a,s,dj)}</span></td>`).join('')}</tr>`}).join('');
  const K=AFL.filter(([k])=>k==='cdm'||H[k].n||ui.af===k).map(([k,t])=>`<button type="button" class="afk${ui.af===k?' on':''}" data-af="${k}" aria-pressed="${ui.af===k}" aria-label="${t} : ${H[k].M} le matin, ${H[k].A} l’après-midi. ${ui.af===k?'Revoir tout le monde':'Ne voir que ces personnes'}" title="${ui.af===k?'Revoir tout le monde':'Ne voir que ces personnes'}"><b>${t}</b><span>${dji('M',14)}${H[k].M}</span><span>${dji('A',14)}${H[k].A}</span>${ui.af===k?svg(IC.x,13):''}</button>`).join('');
  GL.disp=W&&s>=TODAY?gapSort(covIssues([s])):[];
  return emptyNote()+(FER[s]?`<div class="note">Jour férié : ${esc(FER[s])}</div>`:cgPart(s)?`<div class="note">Congé pour une partie de l’équipe : ${esc(cgPart(s))}</div>`:'')+dsNote(s)
   +(W?`<section class="tfr"><h2 class="dsh">À qui transférer ?</h2><div class="dgrid">${['M','A'].map(dj=>dHalf(s,dj,dData(s,dj,agents(false,s,s)))).join('')}</div></section>`:'')
   +`<section class="dteam"><div class="dbar"><h2 class="dsh">Qui est là ?</h2>${search()}${W?`<div class="afs" role="group" aria-label="Ne voir que certaines personnes">${K}</div>`:''}</div>
   <div class="wrap dayw"><table class="g wk"><thead><tr><th class="ag">${plur(rows?rows.split('<tr>').length-1:0,'collègue','collègues')}</th><th>${dji('M',17)} Matin</th><th>${dji('A',17)} Après-midi</th></tr></thead><tbody>${rows||`<tr><td colspan="3" class="muted">${ui.af==='cdm'?`Personne au bureau${H.tad.n?` : ${plur(H.tad.n,'collègue est','collègues sont')} en télétravail`:''}.`:'Personne dans ce cas.'}</td></tr>`}</tbody></table></div></section>`;
};
const REMI='<circle cx="9" cy="7" r="4"/><path d="M3 21v-1a6 6 0 0 1 9-5.2M16 11l5 5M21 11l-5 5"/>';
V.aujourdhui.ctl=()=>`<div class="grp dnv"><button class="btn" data-go="day:-1" aria-label="Jour précédent">‹</button>${dnb('day')}<button class="btn" data-go="day:1" aria-label="Jour suivant">›</button></div>${plusM(`<a class="btn" href="#ecran">${svg(IC.screen,16)} Grand écran</a>${canW?`<button type="button" class="btn rmb" data-rem="">${svg(REMI,16)} Remplacements</button>`:''}`)}`;
/* sur téléphone, les actions moins fréquentes se rangent derrière « ⋯ » ; sur ordinateur, elles restent visibles */
const plusM=h=>!h.trim()?'':narrow()?`<span class="plus"><button type="button" class="btn ibt" data-plus aria-haspopup="true" aria-expanded="false" aria-label="Autres actions" title="Autres actions">${svg('<circle cx="5" cy="12" r="1.6" fill="currentColor"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/><circle cx="19" cy="12" r="1.6" fill="currentColor"/>',20)}</button><span class="plusm" role="group" aria-label="Autres actions" hidden>${h}</span></span>`:h;
function plusF(){const m=document.querySelector('.plusm:not([hidden])');if(!m)return false;m.hidden=true;m.previousElementSibling.setAttribute('aria-expanded',false);return true}
document.addEventListener('click',e=>{const b=e.target.closest('[data-plus]');const o=b&&b.nextElementSibling.hidden;plusF();if(o){b.nextElementSibling.hidden=false;b.setAttribute('aria-expanded',true)}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&plusF())document.querySelector('[data-plus]')?.focus()});
matchMedia('(max-width:820px)').addEventListener('change',()=>{if(cfg&&loggedIn&&route&&route!=='ecran'&&libre())render(true)});

V.semaine=()=>{
  const days=[0,1,2,3,4].map(i=>addD(ui.week,i));
  if(narrow()){
    if(ui.wday==null){const i=days.indexOf(ui.day);ui.wday=i>=0?i:0}
    const s=days[ui.wday];
    const pick=`<div class="daypick" role="tablist">${days.map((d,i)=>`<button class="btn${i===ui.wday?' on':''}" data-go="wday:${i}" role="tab" aria-selected="${i===ui.wday}">${esc(fmt(d,{weekday:'short',day:'numeric'}))}</button>`).join('')}</div>`;
    if(!isWork(s))return emptyNote()+pick+`<div class="empty">${esc(fmt(s))} : ${esc(FER[s]||'jour non ouvré')}.</div>`;
    const rows=shown(s).map(a=>`<tr><td class="ag">${esc(a.nom)}${cake(a,s)}</td>${['M','A'].map(dj=>`<td class="cell" data-ag="${a.id}" data-d="${s}" data-dj="${dj}">${spCase(a,s,dj,eff(a.id,s,dj))||'<span class="muted">—</span>'}</td>`).join('')}</tr>`).join('');
    return emptyNote()+pick+legend()+`<div class="wrap"><table class="g wk" style="width:100%"><thead><tr><th class="ag">Agent</th><th style="width:45%">${dji('M')} Matin</th><th style="width:45%">${dji('A')} Après-midi</th></tr></thead><tbody>${rows}</tbody></table></div>`;
  }
  return eqTable(days);
};
V.mois=()=>emptyNote()+`<div class="wrap">${moTable()}</div>`;
function moTable(){
  const y=ui.mY,m=ui.month,n=mNb(ui);
  const ds=[...Array(n)].map((_,i)=>y+'-'+pad(m)+'-'+pad(i+1));
  const head=ds.map(s=>isWork(s)?`<th colspan="2" class="thk" data-eqweek="${s}" title="${opPart(s)?esc(opTit(s))+'. ':''}Voir cette semaine">${JOURS[pd(s).getDay()]} ${+s.slice(8)}</th>`:`<th class="off n" rowspan="2" title="${esc(FER[s]||'Week-end')}">${+s.slice(8)}</th>`).join('');
  const head2=ds.filter(isWork).map(()=>`<th title="Matin">${dji('M',13)}</th><th title="Après-midi">${dji('A',13)}</th>`).join('');
  const rows=shown(ds[0],ds[n-1]).map(a=>`<tr><td class="ag"><span class="agn">${av(a.id,'s')}<button type="button" class="lnk" data-dag="${esc(a.id)}">${esc(a.nom)}</button>${cake(a,ds)}</span></td>${ds.map(s=>isWork(s)?['M','A'].map(dj=>{
      const e=eff(a.id,s,dj),x=e.x,unus=e.lieu&&e.lieu!==a.lieu;if(!x.length&&!e.pI&&!unus)return `<td class="cell" data-ag="${a.id}" data-d="${s}" data-dj="${dj}"></td>`;
      const tip=x.map(z=>z.code+' — '+(info(z.code)?.lib||'?')+(z.info?' ('+z.info+')':'')).join('\n')+(e.pI?e.cg||e.hp?pIt(e):INACT()+' (horaire type)':'')+(unus?'\nLieu : '+e.lieu+(e.lieuV?' (horaire type)':''):'')+(z=>z?'\nDispense de service : '+dsT(z):'')(dsAg(a,s,dj));
      const lb=unus?`<span class="lb${e.lieuV?' virt':''}" style="background:${lieuBg(e.lieu)}"></span>`:'';
      const mi=L=>{const t=[...new Set(L.flatMap(z=>infL(z.info)))];return t.length?`<span class="mi">${infC(t.join(' · '))}</span>`:''};
      const c1=x[0]?grpX(x).map(g=>chipG(g,'c1')+mi(x.filter(z=>z.code===g.code))).join(''):e.pI?pIc(e,'c1'):'';
      return `<td class="cell" data-ag="${a.id}" data-d="${s}" data-dj="${dj}" title="${esc(tip)}">${lb}${c1}</td>`;
    }).join(''):`<td class="off n"></td>`).join('')}</tr>`).join('');
  return `<table class="g mo"><thead><tr><th class="ag" rowspan="2">Agent</th>${head}</tr><tr>${head2}</tr></thead><tbody>${rows}</tbody></table>`;
}

document.addEventListener('click',e=>{
  if(e.target.closest('#chipPop'))return;
  const l=e.target.closest('[data-it]');if(l){const [k,...r]=l.dataset.it.split('|');setIt({k,v:r.join('|')});return}
  if(e.target.closest('[data-itclr]')){ui.it=null;body();return}
  const ch=e.target.closest('.chip,.c1,.lieu');const host=ch&&ch.closest('[data-ag][data-d],.agh,[data-agweek]');
  $('#chipPop')?.remove();
  if(!ch||!host||route==='equipe'&&!narrow()||route==='encoder'||ch.classList.contains('spn'))return;
  e.stopPropagation();e.preventDefault();
  const val=ch.dataset.code||ch.textContent.trim(),isL=ch.classList.contains('lieu'),it=isL?{k:'lieu',v:val}:{k:'code',v:val};
  const pop=document.createElement('div');pop.id='chipPop';pop.setAttribute('role','menu');
  const act=host.matches('[data-agweek]')?'Voir cette semaine':canW?'Ouvrir la demi-journée':'Voir le détail';
  pop.innerHTML=`<button type="button" class="ait" data-pf>${svg('<path d="M3 5h18l-7 8v6l-4 2v-8z"/>',18)}<span>Filtrer sur ${isL?`<span class="lieu" style="background:${lieuBg(val)}">${lieuIco(val)}${esc(val)}</span>`:`<span class="chip" style="${bgs(val)}">${esc(val)}</span>`}</span></button>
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

/* ---------- à qui transférer (matin et après-midi) ---------- */
const isTel=c=>String(c).toUpperCase().split(/[\s\-./]+/).includes('TEL');
const isMiti=c=>/^MITI\b/i.test(String(c));
/* quatre notions, jamais mélangées : accueil ou permanence, au téléphone ou en présentiel */
const isAcc=c=>/^ACC(UEIL)?([\s\-./]|$)/i.test(String(c))||/^accueil\b/i.test(info(c)?.lib||'');
const surPl=c=>info(c)?.fam==='Accueil & permanences'&&!isTel(c)&&!isMiti(c);
const DCAT=[
 {k:'tel',t:'Permanence téléphonique',ico:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',m:c=>isTel(c)&&!isAcc(c)},
 {k:'acct',t:'Accueil téléphonique',m:c=>isTel(c)&&isAcc(c)},
 {k:'perm',t:'Permanence (présentiel)',m:c=>surPl(c)&&!isAcc(c)},
 {k:'accp',t:'Accueil (présentiel)',m:c=>surPl(c)&&isAcc(c)},
 {k:'miti',t:'MITI',sub:'accueil, conseil, courrier, réserve',ico:'<circle cx="12" cy="8" r="3.5"/><path d="M5 21c.8-4 3.6-6 7-6s6.2 2 7 6"/><path d="M17 4l2-2M19 7h2"/>',m:c=>isMiti(c)},
 {k:'bo',t:'Back-office',sub:'disponibles pour les e-mails',ico:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',m:c=>info(c)?.fam==='Back-office & divers'},
 {k:'acc',t:'Accueil et permanence (présentiel)',ico:'<path d="M3 21h18M5 21V8l7-5 7 5v13"/><path d="M10 21v-6h4v6"/>',m:c=>surPl(c)},
 {k:'occ',t:'Occupés (entretiens, ateliers, réunions…)',sub:'à ne pas déranger',ico:'<circle cx="12" cy="12" r="9"/><path d="M8 12h8"/>',m:c=>!info(c)?.abs&&!isTel(c)&&!isMiti(c)&&!['Back-office & divers','Accueil & permanences'].includes(info(c)?.fam)}];
/* ---------- couverture des besoins (par jour et demi-journée, avec périodes d'exception) ---------- */
const COV=[['tel','Permanence téléphonique'],['acct','Accueil téléphonique'],['perm','Permanence (présentiel)'],['accp','Accueil (présentiel)'],['acc','Accueil et permanence (présentiel)'],['miti','MITI'],['bo','Back-office']];
const COVL=Object.fromEntries(COV);
const CJ=['1M','1A','2M','2A','3M','3A','4M','4A','5M','5A'],CJT=['Lun','Mar','Mer','Jeu','Ven'];
function covRules(src){const c=src||cfg;if(Array.isArray(c.couvJ))return c.couvJ;
  const m={tel:1,miti:0,acc:0,bo:0,...(c.couv||{})};return COV.filter(([k])=>m[k]>0).map(([k])=>({cible:'cat:'+k,v:Object.fromEntries(CJ.map(x=>[x,m[k]]))}))}
const covLab=k=>{k=typeof k==='string'?k:k.cible;return k.startsWith('cat:')?COVL[k.slice(4)]||k:k.slice(5)};
const covKeys=()=>[...new Set(covRules().map(r=>r.cible).filter(Boolean))];
const covMatchK=k=>{if(k.startsWith('cat:')){const c=DCAT.find(z=>z.k===k.slice(4));return c?c.m:()=>false}const x=k.slice(5);return c=>c===x};
function covRuleAt(k,s){const R=covRules();let r=null;for(const x of R)if(x.cible===k&&x.du&&x.au&&s>=x.du&&s<=x.au)r=x;return r||R.find(x=>x.cible===k&&!x.du)||null}
const covBase=(k,s,dj)=>{if(CGT.has(s+dj))return 0;const r=covRuleAt(k,s);return r?+(r.v||{})[pd(s).getDay()+dj]||0:0};
/* « C'est bon ainsi » : à ce moment-là, moins de monde suffit. cfg.couvOk = {'AAAA-MM-JJM|cible': nombre qui suffit} ; en dessous de ce nombre, le manque revient */
const covOkAt=(k,s,dj,m=covBase(k,s,dj))=>{const v=cfg.couvOk?.[s+dj+'|'+k];return v!=null&&+v<m?+v:null};
const covNeed=(k,s,dj)=>{const m=covBase(k,s,dj);return m&&cfg.couvOk?covOkAt(k,s,dj,m)??m:m};
const covBonT=(k,n)=>`${capF(covWord(k))} : ${!n?'pas nécessaire cette fois':n===1?'une personne suffit':n+' personnes suffisent'}`;
/* O = {clé: nombre, ou null pour remettre le besoin habituel} */
async function covOkMaj(O){const R=REC,x=cfgW(),N={...(x.couvOk||{})},lim=addD(TODAY,-400),av={};
  for(const c in N)if(c.slice(0,10)<lim)delete N[c];for(const c in O){av[c]=N[c]??null;if(O[c]==null)delete N[c];else N[c]=O[c]}
  if(Object.keys(N).length)x.couvOk=N;else delete x.couvOk;await db.doc('config/main').set(x);if(draft){if(x.couvOk)draft.couvOk=x.couvOk;else delete draft.couvOk}if(R)R.B.push(av)}
/* L = [{k,s,dj,n}] : ces manques sortent de la liste ; se défait avec « Annuler » */
const covBon=(L,e)=>rgDo(e||{q:rgJr(L[0].s,L[0].dj),t:covBonT(L[0].k,L[0].n),msg:[]},()=>covOkMaj(Object.fromEntries(L.map(x=>[x.s+x.dj+'|'+x.k,x.n]))));
/* ce qui a été laissé ainsi, à partir d'aujourd'hui */
const covBons=()=>Object.keys(cfg.couvOk||{}).map(c=>({c,s:c.slice(0,10),dj:c[10],k:c.slice(12)})).filter(x=>x.s>=TODAY&&covOkAt(x.k,x.s,x.dj)!=null).sort((a,b)=>a.s<b.s?-1:a.s>b.s?1:a.dj!==b.dj?(a.dj==='M'?-1:1):covLab(a.k).localeCompare(covLab(b.k),'fr'));
/* SP.vu : la grille montre une proposition, elle compte comme si elle était acceptée */
function covCount(s,dj){const K=covKeys(),n={},M={};K.forEach(k=>{n[k]=0;M[k]=covMatchK(k)});
  for(const a of agAt(s)){const p=SP.vu&&SP.M.get(spK(a.id,s,dj)),e=p?{x:[p]}:eff(a.id,s,dj);if(e.ab||e.pI)continue;for(const k of K)if(e.x.some(x=>M[k](x.code)))n[k]++}return n}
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
  const cell=(s,dj,k)=>{const m=covNeed(k,s,dj);if(!m)return '<span class="cvd cv-na" title="pas de besoin"></span>';const n=cnt(s,dj)[k],st=covSt(n,m);return `<button type="button" class="cvd cv-${st}" data-day="${s}" data-dsp="1" title="${esc(fmt(s,{weekday:'long',day:'numeric',month:'long'}))} · ${dj==='M'?'matin':'après-midi'} — ${esc(covLab(k))} ${n}/${m} (${COVT[st]}). Voir ce jour."><span class="sr">${n}</span></button>`};
  return `<details class="cvs" ${ui.cvOpen?'open':''}><summary><b>Couverture des besoins</b> <span class="cvleg"><span class="cvd cv-ok"></span>assez <span class="cvd cv-mid"></span>en dessous <span class="cvd cv-ko"></span>personne</span>${(()=>{const I=covIssues(wd);return I.length?`<span class="cvn">${I.filter(x=>x.st==='ko').length} trou(s) · ${I.filter(x=>x.st==='mid').length} juste(s)</span>`:'<span class="cvn ok">tout est couvert</span>'})()}</summary>
  <div class="wrap"><table class="cvt"><thead><tr><th></th>${wd.map(d=>`<th colspan="2">${esc(fmt(d,days.length>7?{day:'numeric'}:{weekday:'short',day:'numeric'}))}</th>`).join('')}</tr><tr><th></th>${wd.map(()=>`<th>${dji('M',11)}</th><th>${dji('A',11)}</th>`).join('')}</tr></thead>
  <tbody>${K.map(k=>`<tr><th>${esc(covLab(k))}</th>${wd.map(d=>`<td>${cell(d,'M',k)}</td><td>${cell(d,'A',k)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></details>`}
document.addEventListener('toggle',e=>{if(e.target.matches?.('details.cvs'))ui.cvOpen=e.target.open},true);
document.addEventListener('click',e=>{const b=e.target.closest('[data-dsp]');if(b){e.stopPropagation();ui.day=b.dataset.day;ui.af='';location.hash='aujourdhui';render(true)}},true);
/* ---------- règle de télétravail ---------- */
const tadRule=()=>({w:+cfg.tadW||0,m:+cfg.tadM||0});
function tadHalf(a,s,dj){const v=eff(a.id,s,dj);return !v.ab&&v.lieu==='TAD'&&(v.x.length||v.c?.l||v.pL)?.5:0}
function tadWeek(a,mon){let n=0;for(let i=0;i<5;i++){const s=addD(mon,i);if(isWork(s))n+=tadHalf(a,s,'M')+tadHalf(a,s,'A')}return n}
function tadMonth(a,y,m){let n=0;const p=String(m).padStart(2,'0'),N=new Date(y,m,0).getDate();for(let d=1;d<=N;d++){const s=`${y}-${p}-${String(d).padStart(2,'0')}`;if(isWork(s))n+=tadHalf(a,s,'M')+tadHalf(a,s,'A')}return n}
/* ---------- alertes de cohérence (encodage) ---------- */

function pzAlerts(){
  const days=pzDays().filter(isWork),ags=shown(days[0],days[days.length-1]),L=[];
  for(const s of days)for(const a of ags)for(const dj of ['M','A']){const e=eff(a.id,s,dj);if(e.ab)continue;
    const p=isWork(s)?pat(a,s,dj):'';
    if(e.x.length&&hpAg(a,s))L.push({t:'inact',s,dj,a,msg:`activité encodée ${HPQ[hpAg(a,s)]} (${hpT(a,hpAg(a,s),s).toLowerCase()})`});
    else if(e.x.length&&cgAg(a,s,dj))L.push({t:'cg',s,dj,a,msg:`activité encodée alors que son opérateur lui donne congé (${cgAg(a,s,dj)})`});
    else if(p==='I'&&!e.ign&&e.x.length)L.push({t:'inact',s,dj,a,msg:`activité encodée sur une demi-journée non prestée (temps partiel)`});
    {const x=e.x.filter(z=>!fits(z.code,e.lieu));if(x.length)L.push({t:'tad',s,dj,a,msg:`${e.lieu==='TAD'?'en télétravail':'à la CDM'}, mais ${misplTxt(x.map(z=>z.code),e.lieu)}`})}
    {const h=e.x.map(z=>({z,t:hOf(z)})).filter(o=>o.t).sort((p,q)=>p.t[0].localeCompare(q.t[0])),k=h.findIndex((o,i)=>i&&o.t[0]<h[i-1].t[1]&&(hSpec(o.z)||hSpec(h[i-1].z))&&(o.z.h||h[i-1].z.h));if(k>0)L.push({t:'heure',s,dj,a,msg:`${h[k-1].z.code} (${hTxt(h[k-1].t)}) et ${h[k].z.code} (${hTxt(h[k].t)}) se chevauchent`})}
    if(e.x.length>4)L.push({t:'max',s,dj,a,msg:`plus de 4 activités`});
    const nx=e.x.filter(z=>!canDo(a.id,z.code,s));if(nx.length)L.push({t:'na',s,dj,a,msg:`${[...new Set(nx.map(z=>z.code))].join(', ')} ne lui est pas attribué`})}
  const R=tadRule();
  if(R.w&&days.length){const W=[...new Set(days.map(monday))];for(const a of ags)for(const w of W){const n=tadWeek(a,w);if(n>R.w)L.push({t:'tadw',s:w,a,msg:`${nf(n)} j en TAD la semaine du ${fmt(w,{day:'numeric',month:'short'})} (maximum ${nf(R.w)})`})}}
  if(R.m&&days.length){const M=[...new Set(days.map(s=>s.slice(0,7)))];for(const a of ags)for(const ym of M){const n=tadMonth(a,+ym.slice(0,4),+ym.slice(5));if(n>R.m)L.push({t:'tadm',s:ym+'-01',a,msg:`${nf(n)} j en TAD en ${MOIS[+ym.slice(5)-1].toLowerCase()} (maximum ${nf(R.m)})`})}}
  const C=covIssues(days);
  return {L,C};
}
function pzAlertsHtml(){const {L,C}=pzAlerts(),n=L.length+C.length;
  if(!n)return `<div class="pzal ok">${svg('<path d="M20 6L9 17l-5-5"/>',16)} Rien à signaler sur cette période.</div>`;
  const d=(s,dj)=>`${esc(fmt(s,{weekday:'short',day:'numeric',month:'short'}))} ${dji(dj,12)}`;
  return `<details class="pzal" ${PZ.alOpen===true?'open':''}><summary>${svg('<path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>',16)} <b class="txl">À vérifier</b> <span class="dcn">${n}</span></summary><ul>
  ${C.slice(0,30).map(x=>`<li class="pzl"><span><span class="cv cv-${x.st}">${x.n}/${x.m}</span> ${d(x.s,x.dj)} · <b>${esc(x.t)}</b> : ${x.n?'en dessous du minimum':'personne n\'est prévu'}</span>${canW&&x.s>=TODAY?` <button type="button" class="btn sm" ${gapAttr(x,'grille')}>Choisir quelqu’un</button>`:''}</li>`).join('')}
  ${L.slice(0,30).map(x=>{const t=`<span class="cv cv-mid">!</span> ${x.dj?d(x.s,x.dj)+' ·':''} <b>${esc(x.a.nom)}</b> : ${esc(x.msg)}`;return `<li>${x.dj?`<button type="button" class="pzgo" data-pzgo="${esc(x.a.id+'|'+x.s+'|'+x.dj)}" title="Aller à la case">${t}</button>`:t}</li>`}).join('')}
  ${n>60?`<li class="muted">… et d'autres. Réduis la période ou les agents affichés.</li>`:''}</ul></details>`}
document.addEventListener('toggle',e=>{if(e.target.matches?.('details.pzal'))PZ.alOpen=e.target.open},true);
/* « À vérifier » : une ligne mène à la case (choisie dans la grille, ou ouverte si la grille ne la montre pas) */
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-pzgo]');if(!b)return;const [ag,q,dj]=b.dataset.pzgo.split('|'),p={ag,s:q,dj};const D=b.closest('details');if(D)D.open=false;
  if(PZ.brush||!xlTdP(p)?.offsetParent)return openEd(ag,q,dj);xlVa(p);xlTdP(p)?.scrollIntoView({block:'center',inline:'nearest'})});
/* ---------- à qui transférer un appel ou un visiteur, le matin et l'après-midi ---------- */
ui.dmi={};
document.addEventListener('toggle',e=>{const d=e.target;if(d.matches?.('details[data-dmi]'))ui.dmi[d.dataset.dmi]=d.open},true);
const DROW=[['tel','Permanence téléphonique','prend l’appel','#f7a8ae'],['acct','Accueil téléphonique','reçoit l’appel','#f7a8ae'],['perm','Permanence (présentiel)','','#f7a8ae'],['accp','Accueil (présentiel)','','#f7a8ae'],['miti','MITI','','#f7a8ae'],['bo','Back-office','traite les e‑mails','#68c8f1']];
function dData(s,dj,list){const all=list||shown(s),o={tad:[],abs:[],ne:[],cats:{},all};DCAT.forEach(c=>o.cats[c.k]=[]);
  for(const a of all){const e=eff(a.id,s,dj),x={a,e};if(e.ab||e.pI){o.abs.push(x);continue}
    x.tad=(e.lieu||a.lieu)==='TAD';if(!e.x.length){o.ne.push(x);continue}if(x.tad)o.tad.push(x);
    for(const c of DCAT){const xs=e.x.filter(z=>c.m(z.code));if(xs.length)o.cats[c.k].push({...x,xs})}}
  return o}
function dHalf(s,dj,D){const now=s===TODAY&&(tvNow()===dj),C=covCount(s,dj),I=canW&&s>=TODAY;
  const who=x=>{const t=[...new Set((x.xs||[]).map(z=>hSpec(z,dj)).filter(Boolean).map(hCourt))].join(' et ');return `<button type="button" class="dwh" data-dag="${esc(x.a.id)}" title="Voir l’agenda ${esc(deN(x.a.nom))}">${av(x.a.id,'s')}<b>${esc(x.a.nom)}</b>${x.tad?`<i title="En télétravail">${lieuIco('TAD')}</i>`:''}${t?`<small>${t}</small>`:''}</button>`};
  const badge=(k,n)=>{const m=k&&covNeed(k,s,dj);if(!m)return `<span class="pill">${n}</span>`;const c=C[k]||0,st=covSt(c,m);return `<span class="pill ${st}" title="${esc(covLab(k))} : ${plur(c,'personne','personnes')}, minimum souhaité ${m} — ${COVT[st]}">${c}/${m}</span>`};
  const fill=k=>{const m=k&&covNeed(k,s,dj);return I&&m&&(C[k]||0)<m?`<button type="button" class="btn sm pri" ${gapAttr({s,dj,k},'disp')}>Choisir quelqu’un</button>`:''};
  const row=(t,col,k,L,sub,cp)=>`<div class="drw"><span class="drt"><i style="background:${col}"></i><span>${t}${sub?`<small>${sub}</small>`:''}</span></span>${cp??badge(k,L.length)}<span class="drl">${L.length?L.map(who).join(''):'<span class="muted">Personne</span>'}${cp===undefined?fill(k):''}</span></div>`;
  /* un besoin peut compter l'accueil et la permanence en présentiel ensemble : un seul chiffre pour les deux lignes */
  const duo=covNeed('cat:acc',s,dj)>0,seuls=duo&&!covNeed('cat:perm',s,dj)&&!covNeed('cat:accp',s,dj);
  const off=ACT().filter(c=>isMiti(c.code)),noM=dj==='M'&&off.length&&off.every(c=>offH(c.code,'M'))&&!D.cats.miti.length&&!covNeed('cat:miti',s,dj);
  const tri=k=>D.cats[k].sort((x,y)=>(x.tad||0)-(y.tad||0)||x.a.nom.localeCompare(y.a.nom,'fr'));
  const R=DROW.filter(r=>!(r[0]==='miti'&&noM)).map(([k,t,sub,col])=>{const lg=row(t,col,'cat:'+k,tri(k),sub,seuls&&(k==='perm'||k==='accp')?'':undefined);
     return k==='perm'&&seuls?`<div class="dduo">${lg}`:k==='accp'&&seuls?`${lg}<span class="ddn">${badge('cat:acc',0)}<small>les deux</small></span>${fill('cat:acc')?`<span class="ddf">${fill('cat:acc')}</span>`:''}</div>`:lg}).join('')
   +(duo&&!seuls?row(COVL.acc,'#f7a8ae','cat:acc',tri('acc')):'')
   +covKeys().filter(k=>k.startsWith('code:')&&covNeed(k,s,dj)).map(k=>row(esc(covLab(k)),'#5fc59e',k,D.all.map(a=>({a,e:eff(a.id,s,dj)})).filter(x=>!x.e.ab&&!x.e.pI&&x.e.x.some(z=>z.code===k.slice(5))).map(x=>({...x,tad:x.e.lieu==='TAD',xs:x.e.x.filter(z=>z.code===k.slice(5))})))).join('')
   +(D.ne.length?row('Rien d’encodé','#aab4c4','',D.ne):'');
  const h=`${dji(dj,20)} ${dj==='M'?'Matin':'Après-midi'}${now?' <span class="nowb">en ce moment</span>':''}`;
  /* téléphone : la demi-journée en cours est ouverte, l'autre se déplie */
  return narrow()?`<details class="dhf${now?' now':''}" data-dmi="${s+dj}" ${(ui.dmi[s+dj]??(s===TODAY?now:dj==='M'))?'open':''}><summary><h2>${h}</h2>${svg(IC.down,18)}</summary>${R}</details>`:`<section class="dhf${now?' now':''}"><h2>${h}</h2>${R}</section>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-dag]');if(!b)return;e.preventDefault();ui.ag.id=b.dataset.dag;ui.eq='w';if(route!=='equipe')agDate(ui.day);location.hash='agenda'});

/* ---------- grand écran de l'accueil (#ecran) : se met à jour tout seul ---------- */
const TV={dj:'',man:0,t:0};
const tvNow=()=>new Date().getHours()<13?'M':'A';
function tvDraw(){const el=$('#tv');if(!el||!cfg)return;yrCtx('ecran');const day=defDay(),jr=day===TODAY,cur=jr?tvNow():'M';if(TV.man&&Date.now()-TV.man>3e5)TV.man=0;
  const dj=TV.man?TV.dj:cur,L=agents(false,day),D=dData(day,dj,L),t=new Date(),hm=pad(t.getHours())+':'+pad(t.getMinutes()),pl=x=>x.tad?'en télétravail':x.e.lieu&&x.e.lieu!==x.a.lieu&&x.e.lieu!=='CDM'?x.e.lieu:'au bureau',h=x=>x.replace(/^0/,'').replace(':','h');
  const end=x=>{const T=x.xs.map(z=>hOf(z,dj)).filter(Boolean).map(z=>z[1]).sort();return T.length?'jusqu’à '+h(T[T.length-1]):pl(x)};
  const till=x=>hSort(x.xs,dj).map(({x:z})=>{const q=hOf(z,dj),n=info(z.code)?.lib||z.code;return !q?n:n+' · '+(!jr||hm<q[0]?hTxt(q):hm<q[1]?'jusqu’à '+h(q[1]):'terminé à '+h(q[1]))}).join(' ; ');
  const nil=(t,n)=>`<div class="tvp"><span class="ava">–</span><span><b>${t}</b><small>${n}</small></span></div>`;
  const big=(cl,t,s,ic,l,note,no)=>`<section class="tvb ${cl}"><header>${svg(ic,26)}<div><h2>${t}</h2><span>${s}</span></div></header><div class="tvl">${l.length?l.map(x=>`<div class="tvp">${av(x.a.id)}<span><b>${esc(x.a.nom)}</b><small>${esc(note(x))}</small></span></div>`).join(''):no||nil('Personne','prévu sur ce créneau')}</div></section>`;
  /* une case par lieu (téléphone, présentiel), la permanence et l'accueil côte à côte */
  const deux=(cl,t,ic,A)=>`<section class="tvb ${cl}"><header>${svg(ic,26)}<h2>${t}</h2></header><div class="tvg">${A.filter(a=>a[2].length||a[4]).map(([n,s,l,note])=>`<div><h3>${n}${s?` <small>${s}</small>`:''}</h3><div class="tvl">${l.length?l.map(x=>`<div class="tvp">${av(x.a.id)}<span><b>${esc(x.a.nom)}</b><small>${esc(note(x))}</small></span></div>`).join(''):nil('Personne','prévu sur ce créneau')}</div></div>`).join('')}</div></section>`;
  const small=(t,ic,l)=>`<section class="tvs"><h2>${svg(ic,19)} ${t}</h2>${(l.length?l:[['Personne','']]).map(([a,b])=>`<div><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join('')}</section>`;
  const ic=k=>DCAT.find(c=>c.k===k).ico,mc=ACT().filter(c=>isMiti(c.code)),mo=dj==='M'&&mc.length&&mc.every(c=>offH(c.code,'M')),mu=mc.map(c=>usual(c.code,'A')).filter(Boolean)[0];
  const nd=dj==='M'?[day,'A']:[workFrom(addD(day,1),1)[0],'M'],N=nd[0]?dData(nd[0],nd[1],L):null,nn=k=>N&&N.cats[k].length?etL(N.cats[k].map(x=>x.a.nom)):'Personne',nt=dj==='M'?'Relève à '+h(halfH('A')[0]):nd[0]===addD(day,1)?'Demain matin':nd[0]?capF(fmt(nd[0],{weekday:'long'}))+' matin':'';
  el.innerHTML=`<div class="tvin"><header class="tvh"><a href="#aujourdhui" class="tvx" title="Quitter le grand écran" aria-label="Quitter le grand écran"><img src="${document.querySelector('.tlogo,.sbrand img')?.src||'icon-192.png'}" alt=""></a><div class="tvt"><h1>Qui fait quoi à la Cité des Métiers de Charleroi ?</h1><p>${esc(capF(fmt(day,{weekday:'long',day:'numeric',month:'long'})))}${jr?'':' · prochain jour ouvré'} · écran de l’accueil</p></div>
    <div class="tvd" role="group" aria-label="Demi-journée">${[['M','Matin'],['A','Après-midi']].map(([k,l])=>`<button type="button" data-tvd="${k}" aria-pressed="${dj===k}">${l}</button>`).join('')}</div><div class="tvc"><b>${hm}</b><span>${dj===cur&&jr?(dj==='M'?'ce matin':'cet après-midi'):dj==='M'?'matin':'après-midi'}</span></div></header>
   <div class="tvr a">${deux('r','Au téléphone',ic('tel'),[['Permanence','prend l’appel',D.cats.tel,pl,1],['Accueil','reçoit l’appel',D.cats.acct,pl,covNeed('cat:acct',day,dj)]])}${deux('r m','En présentiel',ic('acc'),[['Permanence','',D.cats.perm,end,1],['Accueil','',D.cats.accp,end,1]])}</div>
   <div class="tvr b">${big('r s','MITI','conseil et courrier',ic('miti'),D.cats.miti,end,mo?nil('Pas le matin',mu?'dès '+h(mu[0]):''):'')}${big('b s','Les e-mails','back-office',ic('bo'),D.cats.bo,pl)}</div>
   <div class="tvr c">${small('Ne pas déranger',IC.alert,D.cats.occ.map(x=>[x.a.nom,till(x)]))}${small('En télétravail',IC.home,D.tad.map(x=>[x.a.nom,[...new Set(x.e.x.map(z=>z.code))].join(', ')]))}${small('Absents',IC.cal,D.abs.map(x=>[x.a.nom,x.e.pI?pIl(x.e):x.e.x[0]?.code||'']))}</div>
   ${nt?`<section class="tvn"><h2>${svg(IC.swap,24)} ${esc(nt)}</h2><span>${svg(ic('tel'),20)} <small>Permanence tél.</small> ${esc(nn('tel'))}</span><span>${svg(ic('acc'),20)} <small>Permanence</small> ${esc(nn('perm'))}</span><span><small>Accueil</small> ${esc(nn('accp'))}</span></section>`:''}</div>`;tvFit()}
/* tout doit tenir à l'écran, du portable au téléviseur */
function tvFit(){const el=$('#tv'),b=el?.firstElementChild;if(!b)return;b.style.zoom=1;b.style.minHeight='';if(innerWidth<900)return;let lo=.55,hi=Math.min(2.4,innerWidth/1180),z=lo;for(let i=0;i<7;i++){const m=(lo+hi)/2;b.style.zoom=m;if(b.scrollHeight*m<=innerHeight+1&&b.scrollWidth*m<=innerWidth+1){z=m;lo=m}else hi=m}b.style.zoom=z;b.style.minHeight=Math.floor(innerHeight/z)+'px'}
function tvOpen(){let el=$('#tv');if(!el){el=document.createElement('div');el.id='tv';document.body.append(el)}document.body.classList.add('tvon');tvDraw();clearInterval(TV.t);TV.t=setInterval(()=>{if(iso(new Date())!==TODAY)location.reload();else tvDraw()},3e4)}
function tvClose(){if(!document.body.classList.contains('tvon'))return;document.body.classList.remove('tvon');$('#tv')?.remove();clearInterval(TV.t);TV.man=0}
document.addEventListener('click',e=>{const b=e.target.closest('[data-tvd]');if(b){TV.dj=b.dataset.tvd;TV.man=Date.now();tvDraw()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&route==='ecran')location.hash='aujourdhui'});
addEventListener('resize',()=>{if(route==='ecran')tvFit()});
V.ecran=()=>'';

/* ---------- la grille d'équipe : la même pour consulter et pour modifier ---------- */
ui.sel=null;
const moDays=o=>[...Array(mNb(o))].map((_,i)=>addD(mStr(o),i)),eqDays=()=>ui.eq==='w'?[0,1,2,3,4].map(i=>addD(ui.week,i)):moDays(ui);
/* ligne « À couvrir » : ce qui manque, demi-journée par demi-journée */
function covRow(days){const I=covIssues(days),K=covKeys();if(!K.length)return '';GL.grille=gapSort(I);
  return `<tr class="cvr"><th class="ag">À couvrir</th>${days.map(s=>['M','A'].map(dj=>{if(!isWork(s)||!K.some(k=>covNeed(k,s,dj)))return `<th class="${isWork(s)?'':'off'}"><span class="muted">—</span></th>`;const L=I.filter(x=>x.s===s&&x.dj===dj).sort((x,y)=>x.n-y.n);if(!L.length)return `<th><span class="cvok" title="Tous les besoins sont couverts">${svg(IC.check,13)}</span></th>`;
    const t=`${capF(fmt(s,{weekday:'long',day:'numeric'}))} ${djT(dj)} : il manque ${L.map(x=>`${covWord(x.k)} (${x.n}/${x.m})`).join(', ')}`,c=L.some(x=>!x.n)?'ko':'mid';
    return `<th>${canW&&s>=TODAY?`<button type="button" class="pill ${c}" ${gapAttr(L[0],'grille')} title="${esc(t)}. Choisir quelqu’un" aria-label="${esc(t)}. Choisir quelqu’un">${L.length}</button>`:`<span class="pill ${c}" title="${esc(t)}">${L.length}</span>`}</th>`}).join('')).join('')}</tr>`}
/* tableau d'un jour ou d'une semaine ; ed = mode « Modifier » */
function eqTable(days,ed){const one=days.length===1,S=ui.sel,nx=canW||ed;
  const head=days.map(s=>`<th colspan="2" class="jhd${isWork(s)?'':' off'}${s===TODAY?' td':''}" ${ed&&isWork(s)?`data-pday="${s}" title="Appliquer à toute l'équipe ce jour-là"`:''}>${esc(fmt(s,one?{weekday:'long',day:'numeric',month:'long'}:{weekday:'short',day:'numeric'}))}${FER[s]||opPart(s)?` <small${FER[s]?'':` class="fep" title="${esc(opTit(s))}"`}>${esc(FER[s]||opPart(s,1))}</small>`:''}${rpIco(s)}</th>`).join('');
  const head2=days.map(s=>['M','A'].map(dj=>`<th class="${isWork(s)?'':'off'}" ${ed&&isWork(s)?`data-pcol="${s}|${dj}" title="Appliquer à toute l'équipe ce ${dj==='M'?'matin':'après-midi'}"`:`title="${dj==='M'?'Matin':'Après-midi'}"`}>${dji(dj,13)} ${one?(dj==='M'?'Matin':'Après-midi'):dj==='M'?'M':'AM'}</th>`).join('')).join('');
  const br=ed&&PZ.brush?.t==='code'?PZ.brush.code:'';
  const rows=shown(days[0],days[days.length-1]).map(a=>`<tr><th class="ag${ed?' prow':''}" scope="row" ${ed?`data-prow="${a.id}" title="Appliquer à ${esc(a.nom)} sur toute la période"`:''}><span class="agn">${av(a.id,'s')}${ed?`<span>${esc(a.nom)}</span>`:`<button type="button" class="lnk" data-dag="${esc(a.id)}" title="Voir l’agenda ${esc(deN(a.nom))}">${esc(a.nom)}</button>`}${cake(a,days)}</span></th>${days.map(s=>['M','A'].map(dj=>{
    if(!isWork(s))return `<td class="${ed?'pc ':''}off"></td>`;const e=eff(a.id,s,dj),sel=!ed&&S&&S.ag===a.id&&S.s===s&&S.dj===dj;
    return `<td class="${ed?'pc':'cell'}${s===TODAY?' td':''}${sel?' sel':''}${br&&!canDo(a.id,br,s)?' na':''}" data-ag="${a.id}" data-d="${s}" data-dj="${dj}" ${ed?'':'tabindex="0"'}>${spCase(a,s,dj,e)}${dsChip(a,s,dj)}</td>`}).join('')).join('')}</tr>`).join('');
  return `<table class="g eqg${one?' un':''}${ed?' pzg':''}"><thead><tr><th class="ag">Agent</th>${head}</tr><tr><th class="ag"></th>${head2}</tr>${covRow(days)}</thead><tbody>${rows}</tbody></table>`}
const eqPill=days=>{if(!covKeys().length)return '';const I=covIssues(days),t=I.filter(x=>!x.n).length,j=I.length-t;return `<span class="pill ${t?'ko':j?'mid':'ok'}">${I.length?[t?plur(t,'trou','trous'):'',j?plur(j,'juste','justes'):''].filter(Boolean).join(' · '):'tout est couvert'}</span>`};
const eqFill=days=>{if(!canW||!covKeys().length)return '';GL.grille=gapSort(covIssues(days));return GL.grille.length?`<button type="button" class="btn sm pri" data-do="gapg">Combler<span class="txl"> les trous</span></button>`:''};
/* détail des besoins : un tableau par besoin, sous la barre d'outils */
function covDet(days){const wd=days.filter(isWork),K=covKeys().filter(k=>wd.some(s=>covNeed(k,s,'M')||covNeed(k,s,'A')));if(!K.length)return '<p class="muted eqd0">Aucun besoin réglé pour cette période (Paramètres → Couverture des besoins).</p>';
  const NC={},cnt=(s,dj)=>NC[s+dj]||(NC[s+dj]=covCount(s,dj));
  const cell=(s,dj,k)=>{const m=covNeed(k,s,dj);if(!m)return '<span class="cvd cv-na" title="pas de besoin"></span>';const n=cnt(s,dj)[k],st=covSt(n,m),t=`${fmt(s,{weekday:'long',day:'numeric',month:'long'})} · ${djT(dj)} — ${covLab(k)} ${n}/${m} (${COVT[st]})`;return `<button type="button" class="cvd cv-${st}" ${canW&&st!=='ok'&&s>=TODAY?gapAttr({s,dj,k},'grille'):`data-day="${s}" data-dsp="1"`} title="${esc(t)}${canW&&st!=='ok'&&s>=TODAY?'. Choisir quelqu’un':'. Voir ce jour'}"><span class="sr">${n}</span></button>`};
  return `<div class="eqdt"><table class="cvt"><thead><tr><th></th>${wd.map(d=>`<th colspan="2">${esc(fmt(d,days.length>7?{day:'numeric'}:{weekday:'short',day:'numeric'}))}</th>`).join('')}</tr></thead><tbody>${K.map(k=>`<tr><th>${esc(covLab(k))}</th>${wd.map(d=>`<td>${cell(d,'M',k)}</td><td>${cell(d,'A',k)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`}
const eqBtn=(on,days)=>`<button type="button" class="btn sm eqdb" data-eqdet aria-expanded="${!!on}" title="${on?'Refermer le détail des besoins':'Voir le détail des besoins'}"><span class="txl">Besoins</span>${eqPill(days)}${svg(on?'<path d="M6 15l6-6 6 6"/>':IC.down,15)}</button>`;
/* la case choisie, dans le panneau de droite (ou dans une fenêtre si le panneau est replié) */
function eqSelH(){let S=ui.sel;const sp=S&&spOn()&&SP.M.get(spK(S.ag,S.s,S.dj));if(sp)return spSelH(S,sp);if(!S||!AG[S.ag])return `<section class="esl vide"><p class="muted">Touche une case de la grille pour voir le détail : activités, heures, lieu et collègues.</p></section>`;
  const a=AG[S.ag],e=eff(S.ag,S.s,S.dj),L=hSort(e.x,S.dj).map(o=>o.x),ab=e.ab||e.pI,M=ab?[]:agAt(S.s).filter(o=>o.id!==a.id&&eff(o.id,S.s,S.dj).x.some(x=>L.some(y=>y.code===x.code))),c=CHG.get(S.ag+'|'+S.s+'|'+S.dj);
  return `<section class="esl"><header><small>${esc(capF(fmt(S.s,{weekday:'long',day:'numeric',month:'long'})))} · ${djT(S.dj)}</small><b>${esc(a.nom)}</b><span>${e.cg?'Congé donné par l’opérateur':ab?'Absence':lieuIco(e.lieu)+esc(lieuNom(e.lieu))+(e.lieuV?' (horaire type)':'')}</span></header><div class="esb">
   ${ab?`<div class="esa" style="${e.pI?pIs(e):bgs(L[0].code)}"><b>${esc(e.pI?pIl(e):L[0].code)}</b>${e.pI?`<small>${e.cg?esc(e.cg):e.hp?esc(hpT(a,e.hp,e.hs)):'horaire type'}</small>`:L[0].info?`<small>${infH(L[0].info)}</small>`:''}</div>`:L.length?L.map(x=>{const i=info(x.code),t=hOf(x,S.dj);return `<div class="esa" style="${bgs(x.code)}"><small>${esc(x.code)}</small><b>${esc(i?.lib||x.code)}</b><small>${t?esc(hTxt(t)):'sans heure'}</small>${x.info?`<p class="cprv">${infK(x)}</p>`:''}<button type="button" class="lnk" data-it="code|${esc(x.code)}">${ui.it?.k==='code'&&ui.it.v===x.code?'Tout afficher':'Voir où elle est prévue'}</button></div>`}).join(''):'<p class="muted">Rien d’encodé.</p>'}
   ${(d=>d?`<p class="esm"><small>Dispense de service</small>${esc(capF(dsT(d)))}</p>`:'')(dsAg(a,S.s,S.dj))}
   ${M.length?`<p class="esm"><small>Avec</small>${esc(etL(M.map(o=>o.nom)))}</p>`:''}
   ${c?`<p class="eslc"><i class="chgdot"></i>Modifié par ${esc(whoName(c.email))} · avant : ${esc(cellTxt(c.o)||'vide')}</p>`:''}
   ${canW?`<button type="button" class="btn pri" data-eqed>${svg(IC.edit,16)} Modifier cette case</button>${ab||!L.length?'':`<button type="button" class="btn" data-eqrem>${svg(IC.swap,16)} Remplaçant</button>`}`:''}</div></section>`}
function eqPick(td){if(narrow()&&!(spOn()&&SP.M.has(spK(td.dataset.ag,td.dataset.d,td.dataset.dj))))return false;ui.sel={ag:td.dataset.ag,s:td.dataset.d,dj:td.dataset.dj};document.querySelectorAll('.eqg td.sel,.mo td.sel').forEach(x=>x.classList.remove('sel'));td.classList.add('sel');
  if(sideOn()&&innerWidth>1100&&!narrow()&&$('#eqSel'))$('#eqSel').innerHTML=eqSelH();else dlg('selDlg','Détail',eqSelH(),380);return true}
document.addEventListener('click',e=>{const b=e.target.closest('[data-eqed],[data-eqrem],[data-eqdet],[data-pubo]');if(!b)return;const S=ui.sel;
  if(b.dataset.eqdet!==undefined){ui.cvOpen=!ui.cvOpen;return route==='encoder'?pzRefresh():body()}
  if(b.dataset.pubo!==undefined)return pubOpen();
  document.getElementById('selDlg')?.close();if(b.dataset.eqed!==undefined)return openEd(S.ag,S.s,S.dj);
  REM.pend={ag:S.ag,d:S.s,dj:S.dj};location.hash='remplacements'});
document.addEventListener('dblclick',e=>{const td=e.target.closest('#body td.cell');if(td&&route==='equipe'&&canW&&!narrow())openEd(td.dataset.ag,td.dataset.d,td.dataset.dj)});
document.addEventListener('keydown',e=>{const td=e.target;if(!td.matches?.('.eqg td.cell'))return;if(e.key==='Enter'||e.key===' '){e.preventDefault();td.click();return}
  const d={ArrowLeft:[0,-1],ArrowRight:[0,1],ArrowUp:[-1,0],ArrowDown:[1,0]}[e.key];if(!d)return;e.preventDefault();e.stopPropagation();let r=td.parentElement,c=td;if(d[0]){do{r=d[0]>0?r.nextElementSibling:r.previousElementSibling}while(r&&r.hidden);c=r?.cells[td.cellIndex]}else do{c=d[1]>0?c.nextElementSibling:c.previousElementSibling}while(c&&!c.matches('td.cell'));if(c?.matches('td.cell'))c.focus()},true);
/* publier : jusqu'à quand les lecteurs voient le planning */
function pubOpen(){if(!canA)return;const fri=addD(ui.week,4),n=addD(fri,7),p=cfg.publie,o=(v,t,s)=>`<button type="button" class="pbo" data-pubq="${v}" aria-pressed="${(p||'')===v}"><span><b>${t}</b><small>${esc(s)}</small></span>${(p||'')===v?svg(IC.check,18):''}</button>`,d=x=>fmt(x,{weekday:'long',day:'numeric',month:'long'}).replace(/ 1 /,' 1er ');
  dlg('pubDlg','Publier le planning',`<p class="muted">Les lecteurs voient le planning jusqu’à la date publiée : tu peux préparer la suite tranquillement. ${p?`Actuellement, ils voient jusqu’au <b>${esc(d(p))}</b>.`:'Actuellement, tout le planning est visible.'}</p>${o(fri,'Jusqu’à la fin de la semaine affichée',d(fri))}${o(n,'Jusqu’à la fin de la semaine suivante',d(n))}${o('','Tout publier','aucune limite de date')}<div class="mdf"><button type="button" class="btn" data-mdx>Fermer</button></div>`,480)}
document.addEventListener('click',e=>{if(e.target.closest('#pubDlg [data-pubq]'))setTimeout(()=>document.getElementById('pubDlg').close(),0)});

/* ---------- agenda de l'équipe (semaine / mois) ---------- */
ui.eq='w';
const eqNote=()=>{const m=halfH('M'),a=halfH('A');return `<p class="eqn">Une heure sous une activité : elle sort de la demi-journée normale (${hTxt(m)} et ${hTxt(a)}).${ui.eq==='m'?' Barre de couleur au-dessus d’une case : lieu inhabituel. Touche une date pour ouvrir sa semaine.':''}</p>`};
let EQO='';
V.equipe=()=>{if(!spOn())return eqVue();spNet();SP.vu=true;try{return eqVue()}finally{SP.vu=false}};
const eqVue=()=>{const days=eqDays(),ids=shown(days[0],days[days.length-1]).map(a=>a.id);EQO=eqOutH(days);queueMicrotask(agxCoche);
  if(narrow()){const h=ui.eq==='w'?V.semaine():V.mois(),lg=legend();return `${spBar()}${eqDet(days)}${h.replace(lg,'')}<details class="sda eqld"><summary>${svg('<path d="M9 6l6 6-6 6"/>',14)}<b>Résumé et légende</b></summary>${agSummary(ids,days)}${lg}</details>`}
  if(ui.sel&&!days.includes(ui.sel.s))ui.sel=null;
  if(!ui.sel&&!spOn()){const m=myAgent();if(m&&days.includes(TODAY)&&isWork(TODAY)&&ids.includes(m.id))ui.sel={ag:m.id,s:TODAY,dj:new Date().getHours()<13?'M':'A'}}
  return emptyNote()+spBar()+sideL(`<div class="eqc">${eqDet(days)}<div class="wrap">${ui.eq==='w'?eqTable(days):moTable(days)}</div>${eqNote()}</div>`,`<div id="eqSel">${eqSelH()}</div>${sda('eqr','Résumé et légende',agSummary(ids,days,true)+legendSide(),false)}`,'Détail et légende')};
const eqDet=days=>ui.cvOpen&&covKeys().length?`<div class="eqd"><span class="cvleg"><span class="cvd cv-ok"></span>assez <span class="cvd cv-mid"></span>en dessous <span class="cvd cv-ko"></span>personne</span>${covDet(days)}</div>`:'';
const eqOutH=days=>(covKeys().length?eqBtn(ui.cvOpen,days):'')+`<span class="eqp">${ui.eq==='w'?spBtn():eqFill(days)}</span>`;
/* ---------- l'en-tête de l'agenda : le même pour toute l'équipe, une ou plusieurs personnes, et « Modifier » ----------
   ui.grf : la grille ne montre que les personnes choisies (ui.ag.ids) */
ui.grf=false;
const quiK=()=>{const g=ui.ag,m=agxMoi();return route!=='agenda'&&!ui.grf?'eq':m&&!g.ch&&g.ids.length===1&&g.ids[0]===m?'moi':'sel'};
const quiSeg=()=>`<div class="grp qui" role="group" aria-label="Qui afficher"><button type="button" class="btn" data-qui="eq"><span class="txl">Toute l’équipe</span><span class="txc">Équipe</span></button>${agxMoi()?'<button type="button" class="btn" data-qui="moi">Moi</button>':''}<button type="button" class="btn" data-qui="sel" id="agSel" aria-controls="agxR"><span class="txl">${agxMoi()?'Autres agents':'Par agent'}</span><span class="txc">${agxMoi()?'Autres':'Agents'}</span></button></div>`;
const deN=n=>(/^([aeiouàâäéèêëîïôöùûüœ]|y[^aeiouéèêà]|h[^a])/i.test(n)?'d’':'de ')+n;
/* le titre dit toujours de qui est l'agenda affiché */
const agTit=()=>{if(quiK()==='eq')return 'Agenda de l’équipe';const N=agState().ids.map(x=>AG[x]?.nom||'');return !N.length?'Agenda':N.length>2?`Agenda de ${N.length} agents`:'Agenda '+N.map(deN).join(' et ')};
const finH=()=>ui.grf&&(ui.ag.ids.length<2||ui.encDe==='agenda')?'#agenda':'#equipe';
function agCtl(){const ed=route==='encoder',tel=narrow(),B=(at,on,t,c)=>`<button type="button" class="btn${on?' pri':''}" ${at} aria-pressed="${on}">${c?`<span class="txl">${t}</span><span class="txc">${c}</span>`:t}</button>`;
  const seg=ed?B('data-pzs="d"',PZ.scope==='d','Jour')+B('data-pzs="w"',PZ.scope==='w','Semaine','Sem.')+B('data-pzs="m"',PZ.scope==='m','Mois'):B('data-eqmode="w"',ui.eq==='w','Semaine','Sem.')+B('data-eqmode="m"',ui.eq==='m','Mois');
  const nav=ed?`<button class="btn" data-pzn="-1" aria-label="Précédent">‹</button>${dnb('pz')}<button class="btn" data-pzn="1" aria-label="Suivant">›</button>`
    :ui.eq==='w'?`<button class="btn" data-go="week:-7" aria-label="Semaine précédente">‹</button>${dnb('week')}<button class="btn" data-go="week:7" aria-label="Semaine suivante">›</button>`
    :`<button class="btn" data-go="month:-1" aria-label="Mois précédent">‹</button>${dnb('month')}<button class="btn" data-go="month:1" aria-label="Mois suivant">›</button>`;
  const pers=route==='agenda',imp=ed||!pers&&ui.eq!=='w'?'':`<button type="button" class="btn${tel?'':' ibt'}" ${pers?'id="agPrint"':'data-print=""'} title="Imprimer" aria-label="Imprimer">${svg(IC.print,17)}${tel?' Imprimer':''}</button>`;
  const pub=canA?`<button type="button" class="btn" data-pubo>${tel?svg(IC.eye,17)+' Publier le planning':'Publier'}</button>`:'';
  const rem=canW&&!ed?`<button type="button" class="btn rmb" data-rem="">${svg(REMI,16)} Remplacements</button>`:'',ics=ed||!agxMoi()&&!pers?'':`<button class="btn" type="button" data-ics="" title="Télécharger ce planning pour Outlook">${svg(IC.cal,16)} Outlook</button>`;
  const mod=!canW?'':ed?`<a class="btn cy" data-fin href="${finH()}">${svg(IC.check,17)} Terminé</a>`:`<a class="btn pri agmd" href="#encoder" title="Modifier le planning" aria-label="Modifier">${svg(IC.edit,17)}<span class="txl">Modifier</span></a>`;
  const sgm=`<div class="grp sgm" role="group" aria-label="Période affichée">${seg}</div>`,vue=tel?ed?'':`<button type="button" class="btn" id="agVue" data-agvue="${pers?'g':'d'}" hidden>${svg(pers?ICO.semaine:ICO.agenda,16)} ${pers?'Voir en grille':'Voir en détail'}</button>`:`<div class="grp vue" id="agVue" role="group" aria-label="Présentation" hidden>${B('data-agvue="d"',pers,'Détail')}${B('data-agvue="g"',!pers,'Grille')}</div>`;
  return `${tel?'':sgm}<div class="grp dnv">${nav}</div>${tel?mod+plusM(pub+vue+imp+ics+rem):imp+pub+mod}<div class="agl">${quiSeg()}${tel?sgm:vue}<div class="eqo" id="${ed?'pzTb':'eqOut'}">${ed?pzBar():pers&&!tel?`<span class="eqp">${ics+rem}</span>`:''}</div><div class="agxch" id="agxR" role="group" aria-label="Agents affichés" hidden></div></div>`}
V.equipe.ctl=agCtl;
document.addEventListener('click',e=>{
  const t=e.target.closest('[data-eqmode],[data-eqweek]');if(!t)return;
  if(t.dataset.eqmode){ui.eq=t.dataset.eqmode;if(ui.eq==='m')mSet(ui,addD(ui.week,2));else if(addD(ui.week,2).slice(0,7)!==mStr(ui).slice(0,7)){let d=mStr(ui);while(!isWork(d)&&d.slice(5,7)===pad(ui.month))d=addD(d,1);ui.week=monday(d)}ui.wday=null;return render(true)}
  if(t.dataset.eqweek){ui.week=monday(t.dataset.eqweek);ui.wday=null;ui.eq='w';return render(true)}
});

/* ---------- agenda d'un agent ---------- */
/* ids : les personnes affichées ; écrire id n'en garde qu'une. ch : les prénoms à toucher sont montrés */
ui.ag={ids:[],ch:false,get id(){return this.ids[0]||null},set id(v){this.ids=v?[v]:[];this.ch=false},
  get mode(){return ui.eq},set mode(v){ui.eq=v},get week(){return ui.week},set week(v){ui.week=v},get month(){return ui.month},set month(v){ui.month=v},get mY(){return ui.mY},set mY(v){ui.mY=v}};
/* place l'agenda sur une date */
function agDate(s){ui.week=monday(s);ui.wday=null;mSet(ui,s)}
function agState(){const g=ui.ag;if(!g.ids.length||g.ids.some(x=>!AG[x])){g.ids=g.ids.filter(x=>AG[x]);if(!g.ids.length){const m=(myAgent()||agents()[0]||{}).id;g.ids=m?[m]:[]}}if(!g.week)g.week=monday(ui.day||defDay());if(!g.month||!g.mY)mSet(g,ui.day||defDay());return g}
const pin=svg('<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',14);
function agSummary(ids,days,side){
  if(!Array.isArray(ids))ids=[ids];const team=ids.length>1;
  if(!canA){const mi=myAgent()?.id;if(!(ids.length===1&&ids[0]===mi)&&ids.length<agents().length)return ''}
  const fam={},lieux={};let ab=0,ina=0,cong=0,tot=0;
  for(const id of ids)for(const s of days){if(!isWork(s))continue;for(const dj of ['M','A']){const e=eff(id,s,dj);
    if(e.cg||e.hp)continue;if(e.pI||(e.x[0]&&isInact(e.x[0].code))){ina+=.5;continue}
    if(e.x[0]&&e.ab){ab+=.5;if(e.x[0].code==='Congé')cong+=.5;continue}
    if(e.lieu&&e.lieu!==e.a.lieu)lieux[e.lieu]=(lieux[e.lieu]||0)+.5;
    for(const x of e.x){const f=info(x.code)?.fam||'Autres';fam[f]=(fam[f]||0)+1;tot++}}}
  const fc=f=>GRP[(cfg.familles||[]).find(z=>z.nom===f)?.grp]?.[0]||'#eee';
  const on=(k,v)=>ui.it&&ui.it.k===k&&ui.it.v===v?' on':'';
  const items=[...Object.entries(lieux).map(([l,n])=>`<button type="button" class="sumi lg${on('lieu',l)}" data-it="lieu|${esc(l)}"><span class="lieu" style="background:${lieuBg(l)}">${lieuIco(l)}${esc(l)}</span> ${nf(n)} j</button>`),
    ...Object.entries(fam).sort((a,b)=>b[1]-a[1]).map(([f,n])=>`<button type="button" class="sumi lg${on('fam',f)}" data-it="fam|${esc(f)}"><span class="sw" style="background:${fc(f)}"></span> ${esc(f)} <b>${n}</b></button>`),
    ab?`<button type="button" class="sumi lg${on('absany','')}" data-it="absany|"><span class="sw" style="${bgs('Maladie')}"></span> Absences <b>${nf(ab)} j</b>${cong?` (dont congés ${nf(cong)} j)`:''}</button>`:'',
    ina?`<button type="button" class="sumi lg${on('code',INACT())}" data-it="code|${esc(INACT())}"><span class="sw" style="${bgs(INACT())}"></span> Inactivité <b>${nf(ina)} j</b></button>`:''].filter(Boolean);
  if(side){
    const row=(k,v,lead,t,n)=>`<button type="button" class="sumi lg sdrow${on(k,v)}" data-it="${k}|${esc(v)}">${lead}<span class="t">${t}</span><b>${n}</b></button>`;
    const L=Object.entries(lieux).map(([l,n])=>row('lieu',l,`<span class="lieu" style="background:${lieuBg(l)}">${lieuIco(l)}${esc(l)}</span>`,'',nf(n)+' j'));
    const F=Object.entries(fam).sort((a,b)=>b[1]-a[1]).map(([f,n])=>row('fam',f,`<span class="sw" style="background:${fc(f)}"></span>`,esc(f),n));
    const A=[ab?row('absany','',`<span class="sw" style="${bgs('Maladie')}"></span>`,'Absences'+(cong?` <small class="muted">dont congés ${nf(cong)} j</small>`:''),nf(ab)+' j'):'',ina?row('code',INACT(),`<span class="sw" style="${bgs(INACT())}"></span>`,'Inactivité',nf(ina)+' j'):''].filter(Boolean);
    if(!L.length&&!F.length&&!A.length)return `<p class="sdlt">En résumé</p><p class="muted" style="font-size:12px;margin:0 2px 8px">Rien d'encodé sur cette période.</p>`;
    return `<p class="sdlt">En résumé${team?` · ${ids.length} agents <span style="font-weight:400">(jours cumulés)</span>`:''}</p>`
      +sda('sml','Lieux hors habitude',L.length?`<div class="sum">${L.join('')}</div>`:'',true,L.length||null)
      +sda('smf','Activités',F.length?`<div class="sum">${F.join('')}</div><p class="muted sdtot">${tot} activité(s) au total</p>`:'',true,tot||null)
      +sda('sma','Absences et inactivité',A.length?`<div class="sum">${A.join('')}</div>`:'',true,A.length||null);
  }
  return `<div class="sum">${team?`<b>En résumé · ${ids.length} agents (jours cumulés)</b>`:''}${items.join('')||'<span class="muted">Rien d\'encodé sur cette période.</span>'}${tot?`<span class="sumi muted">${tot} activité(s) au total</span>`:''}</div>`;
}
function agHalf(id,s,dj){
  const e=eff(id,s,dj),lab=dj==='M'?'Matin':'Après-midi',un=e.lieu&&e.lieu!==e.a.lieu,B=(k,st,t,n)=>`<div class="agb" style="${st}"><small>${k}</small><b>${t}</b>${n?`<em>${n}</em>`:''}</div>`;
  const inf=x=>x.filter(z=>z.info).map(z=>infK(z)).join('');let h;
  if(e.x[0]&&e.ab)h=B('Absence',bgs(e.x[0].code),esc(e.x[0].code),inf(e.x));
  else if(e.cg)h=B(FL_C,pIs(e),esc(e.cg)+', donné par l’opérateur','');
  else if(e.hp)h=B(HPL[e.hp],pIs(e),esc(hpT(e.a,e.hp,e.hs)),'');
  else if(e.pI)h=B('Horaire type',bgs(INACT()),esc(INACT()),'temps partiel');
  else h=grpX(e.x).map(g=>{const L=e.x.filter(x=>x.code===g.code),t=[...new Set(L.map(x=>hOf({...x,dj})).filter(Boolean).map(hCourt))].join(' et ');
    return B(`<span>${esc(g.code)}${g.n>1?' ×'+g.n:''}</span>${t?`<span>${t}</span>`:''}`,bgs(g.code),esc(info(g.code)?.lib||g.code),inf(L))}).join('')||'<p class="muted agn">Rien d’encodé</p>';
  {const d=dsAg(AG[id],s,dj);if(d)h+=`<p class="dsa">${svg(IC.clock,14)}<span><b>Fin ${dsH(d.h)} plus tôt</b>${esc(d.lib||'Dispense de service')}</span></p>`}
  return `<div class="agh${un?' agun':''}" data-agc="${id}|${s}|${dj}" tabindex="0" role="button" aria-label="${esc((ui.ag.ids.length>1?AG[id].nom+' — ':'')+lab+' — '+fmt(s))}"${un?` style="--lc:${lieuBg(e.lieu)}"`:''}><div class="agk"><span>${lab}</span>${e.ab||e.pI?'':`<small>${un?lieuIco(e.lieu):''}${esc(ui.ag.ids.length>1?e.lieu:lieuN(e.lieu))}</small>`}</div>${h}</div>`;
}
V.agenda=()=>{
  const g=agState(),id=g.id,ids=g.ids,pl=ids.length>1,tel=narrow();queueMicrotask(agxCoche);if(!id)return '<div class="empty">Aucun agent.</div>';
  const resH=d=>tel?'':agSummary(pl?ids:id,d),resB=d=>{const h=tel&&agSummary(pl?ids:id,d);return h?`<details class="sda eqld" data-dmi="res" ${ui.dmi.res?'open':''}><summary>${svg('<path d="M9 6l6 6-6 6"/>',14)}<b>Résumé</b></summary>${h}</details>`:''};
  if(g.mode==='w'){
    const days=[0,1,2,3,4].map(i=>addD(g.week,i));if(pl)return emptyNote()+resH(days)+agxSem(ids,days)+resB(days);
    return emptyNote()+resH(days)+(`<div class="agw">${days.map(s=>`<section class="agd${s===TODAY?' today':''}${isWork(s)?'':' off'}"><h4>${esc(capF(fmt(s,{weekday:'long',day:'numeric'})))}${cake(AG[id],s)}</h4>${isWork(s)?agHalf(id,s,'M')+agHalf(id,s,'A'):`<div class="agh"><div class="agb agf"><small>${FER[s]?'Férié':'Fermé'}</small><b>${esc(FER[s]||'Jour non ouvré')}</b></div></div>`}</section>`).join('')}</div>`)+resB(days);
  }
  const first=mStr(g),last=addD(first,mNb(g)-1);
  const weeks=[];for(let w=monday(first);w<=last;w=addD(w,7))weeks.push(w);
  const all=[];weeks.forEach(w=>[0,1,2,3,4].forEach(i=>{const s=addD(w,i);if(s.slice(0,7)===first.slice(0,7))all.push(s)}));
  const mini=(id,s,dj)=>{const e=eff(id,s,dj),pl2=e.x.some(z=>z.code!==e.x[0].code),miK=L=>{const t=[...new Set(L.filter(z=>z.info).map(z=>infK(z,dj)))];return t.length?`<span class="mi">${t.join('')}</span>`:''};const c=e.x[0]?grpX(e.x).map(g=>chipG(g)+(pl2?miK(e.x.filter(z=>z.code===g.code)):'')).join(''):e.pI?pIc(e):'<span class="muted">·</span>';
    const l=!e.ab&&e.lieu&&e.lieu!==e.a.lieu?`<span class="lieu${e.lieuV?' virt':''}" style="background:${lieuBg(e.lieu)}">${lieuIco(e.lieu)}${esc(e.lieu)}</span>`:'';return `<div class="mm"><span class="mk" title="${dj==='M'?'Matin':'Après-midi'}">${dji(dj,12)}</span>${c}${l}${pl2?'':miK(e.x)}${dsChip(AG[id],s,dj)}</div>`};
  return emptyNote()+resH(all)+(`<div class="wrap"><table class="agm${pl?' agxm':''}"><thead><tr>${['Lundi','Mardi','Mercredi','Jeudi','Vendredi'].map(d=>`<th>${d}</th>`).join('')}</tr></thead><tbody>${weeks.map(w=>`<tr>${[0,1,2,3,4].map(i=>{const s=addD(w,i),inm=s.slice(0,7)===first.slice(0,7);
    return `<td class="${inm?'':'out'}${s===TODAY?' today':''}${isWork(s)?'':' fer'}" ${inm?`data-agweek="${w}" data-agd="${s}" tabindex="0" title="Voir la semaine"`:''}><div class="dn">${pl&&inm?`<span class="agxj">${esc(capF(fmt(s,{weekday:'long'})))} </span>`:''}${+s.slice(8)}${inm&&!pl?cake(AG[id],s):''}${FER[s]&&inm?` <small>${esc(FER[s])}</small>`:''}</div>${!inm||!isWork(s)?'':pl?ids.map(x=>`<div class="agxp" data-agxd="${esc(x)}|${s}"><b>${esc(AG[x].nom)}${cake(AG[x],s)}</b><div class="agxq">${mini(x,s,'M')+mini(x,s,'A')}</div></div>`).join(''):mini(id,s,'M')+mini(id,s,'A')}</td>`}).join('')}</tr>`).join('')}</tbody></table></div><p class="muted hint" style="margin-top:8px">Touche un jour pour voir sa semaine en détail.</p>`)+resB(all);
};
/* plusieurs personnes : une ligne par personne, une colonne par jour ; sur un écran étroit, les jours se suivent */
function agxSem(ids,days){const n=ids.length;
  return `<div class="agx" style="--n:${n}"><section class="agxn" aria-label="Personnes affichées"><span></span>${ids.map(id=>`<div class="agxw">${av(id,'s')}<button type="button" class="lnk" data-agone="${esc(id)}" title="Voir seulement ${esc(AG[id].nom)}">${esc(AG[id].nom)}</button><button type="button" class="agxr" data-agoff="${esc(id)}" aria-label="Ne plus afficher ${esc(AG[id].nom)}" title="Ne plus afficher">✕</button></div>`).join('')}</section>
  ${days.map(s=>`<section class="agd${s===TODAY?' today':''}${isWork(s)?'':' off'}"><h4>${esc(capF(fmt(s,{weekday:'long',day:'numeric'})))}</h4>${isWork(s)?ids.map(id=>`<div class="agxc"><b class="agxl">${av(id,'s')}<span>${esc(AG[id].nom)}</span></b>${bdOn(AG[id],s)?`<p class="agxb">${cake(AG[id],s)} Anniversaire</p>`:''}${agHalf(id,s,'M')}${agHalf(id,s,'A')}</div>`).join(''):`<div class="agh agxf"><div class="agb agf"><small>${FER[s]?'Férié':'Fermé'}</small><b>${esc(FER[s]||'Jour non ouvré')}</b></div></div>`}</section>`).join('')}</div>`}
/* prénoms à toucher : allumé = affiché. « Autres agents » les montre, un second clic remet mon agenda seul */
const agxMoi=()=>myAgent()?.id;
function agxTous(){const g=ui.ag,m=agxMoi(),L=(cfg.agents||[]).filter(x=>x.id===m||g.ids.includes(x.id)||agYr(x,+cfg.annee));return m?[...L.filter(x=>x.id===m),...L.filter(x=>x.id!==m)]:L}
const AGXC='<path d="M5 12.5l4.5 4.5L19 7.5"/>';
const agxNoms=()=>`<span class="agxl0">Touche les prénoms à afficher :</span><button type="button" class="agxk tous" data-agall aria-pressed="false">Tous les agents</button>${agxTous().map(a=>`<button type="button" class="agxk" data-agadd="${esc(a.id)}" aria-pressed="false"><span class="agxv">${av(a.id,'s')}${svg(AGXC,14)}</span>${a.id===agxMoi()?'Moi':esc(a.nom)}</button>`).join('')}`;
function agxCoche(){const b=$('#agxR'),g=ui.ag;if(!b||!cfg||!['equipe','agenda','encoder'].includes(route))return;const k=quiK(),o=k==='sel',n=g.ids.length;document.body.dataset.agk=k;
  document.querySelectorAll('[data-qui]').forEach(x=>{const y=x.dataset.qui===k;x.classList.toggle('pri',y);x.setAttribute('aria-pressed',y)});
  const s=$('#agSel');s.setAttribute('aria-expanded',o);s.title=o&&agxMoi()?'Revenir à mon agenda seul':'Afficher un ou plusieurs agents';
  if(o){const L=agxTous(),z=L.map(a=>a.id).join(),neuf=b.hidden;if(b.dataset.k!==z){b.dataset.k=z;b.innerHTML=agxNoms()}b.hidden=false;
    b.querySelectorAll('[data-agadd]').forEach(x=>x.setAttribute('aria-pressed',g.ids.includes(x.dataset.agadd)));b.querySelector('[data-agall]').setAttribute('aria-pressed',n===L.length);
    /* sur téléphone les prénoms défilent : la personne affichée doit se voir */
    if(neuf){if(b.scrollWidth>b.clientWidth){const x=b.querySelector('[data-agadd][aria-pressed=true]');b.scrollLeft=ui.agSc??(x?Math.max(0,x.offsetLeft-b.offsetLeft-12):0)}b.onscroll=()=>{ui.agSc=b.scrollLeft}}}
  else{b.hidden=true;b.onscroll=null;ui.agSc=null}
  const G=$('#agVue');if(G)G.hidden=!(o&&n>1&&route!=='encoder');
  const E=$('#eqOut');if(E&&route==='equipe'&&E._h!==EQO){const f=E.contains(document.activeElement)&&document.activeElement.matches('[data-eqdet]');E._h=EQO;E.innerHTML=EQO;if(f)E.querySelector('[data-eqdet]')?.focus()}
  const F=$('#ctl [data-fin]');if(F)F.setAttribute('href',finH());
  document.querySelectorAll('#ctl [data-rem]').forEach(x=>x.dataset.rem=route==='agenda'&&n===1?g.id:'');document.querySelectorAll('#ctl [data-ics]').forEach(x=>x.dataset.ics=route==='agenda'?agxIcs():agxMoi()||'')}
/* redessine ce qui dépend des personnes choisies, en lecture comme en « Modifier » */
function agMaj(){if(route==='encoder'){pzRefresh();$('#palList').innerHTML=palList();ptUpd();agxCoche()}else render()}
function quiGo(k){const g=ui.ag,m=agxMoi();if(k==='sel'&&quiK()==='sel'){if(!m)return;k='moi'}
  if(k==='eq'){g.ch=false;ui.grf=false;if(route==='agenda'){location.hash='equipe';return}return agMaj()}
  if(k==='moi')g.id=m;else{agState();g.ch=true}
  if(route==='encoder'){ui.grf=true;return agMaj()}
  if(route==='equipe'){location.hash='agenda';return}render()}
/* Outlook : une personne à la fois, la sienne si elle est affichée */
const agxIcs=()=>{const g=ui.ag,m=myAgent()?.id;return g.ids.includes(m)?m:g.id||''};
/* les personnes gardent l'ordre de l'équipe */
function agxMet(L){const g=ui.ag,S=new Set(L);g.ids=(cfg.agents||[]).map(a=>a.id).filter(x=>S.has(x));if(route==='equipe'&&g.ids.length<2){location.hash='agenda';return}agMaj()}
V.agenda.ctl=agCtl;
document.addEventListener('click',e=>{
  const t=e.target.closest('[data-agweek],[data-agc],#agPrint');if(!t)return;const g=ui.ag;
  if(t.dataset.agweek){g.week=t.dataset.agweek;g.mode='w';return render(true)}
  if(t.dataset.agc){const [a,s,dj]=t.dataset.agc.split('|');return openEd(a,s,dj)}
  if(t.id==='agPrint'){try{window.print()}catch{}}
});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches?.('[data-agc],[data-agweek]')){e.preventDefault();e.target.click()}});
document.addEventListener('click',e=>{const t=e.target.closest('[data-qui],[data-agvue],[data-agone],[data-agoff],[data-agadd],[data-agall]');if(!t||!['agenda','equipe','encoder'].includes(route))return;const D=t.dataset,g=ui.ag,m=agxMoi();
  if(D.qui)return quiGo(D.qui);
  if(D.agvue){const h=D.agvue==='g'?'equipe':'agenda';if(h===route)return;ui.grf=ui.grK=h==='equipe';location.hash=h;return}
  if('agall' in D)return route!=='agenda'?quiGo('eq'):agxMet(t.getAttribute('aria-pressed')==='true'?[m||g.id]:agxTous().map(a=>a.id));
  if(D.agone){g.id=D.agone;g.ch=true;render();$('#agSel')?.focus({preventScroll:true});return}
  const x=D.agoff||D.agadd,L=g.ids.includes(x)?g.ids.filter(i=>i!==x):[...g.ids,x];if(L.length)agxMet(L);else if(m&&x!==m)agxMet([m]);else flash('Il reste toujours au moins une personne affichée.');
  if(D.agoff)document.querySelector('.agxw .agxr')?.focus({preventScroll:true})});

/* ---------- encoder une période ---------- */
const F=ui.f={ags:[],du:'',au:'',mom:'J',rep:'0',line:'1',code:'',info:'',lieu:'',mode:'keep'};
function targets(){
  const r=[];if(!F.du||!F.au||F.au<F.du)return r;
  const ags=F.ags.length?F.ags.map(id=>AG[id]).filter(Boolean):null;
  const djs=F.mom==='J'?['M','A']:[F.mom];
  for(let s=F.du,g=0;s<=F.au&&g<400;s=addD(s,1),g++){
    if(!isWork(s))continue;
    if(F.rep!=='0'&&pd(s).getDay()!==+F.rep)continue;
    for(const a of ags||agAt(s))for(const dj of djs)r.push({a,s,dj});
  }
  return r;
}
function nextCell(c,a,erase){
  if(F.line==='T')return erase?null:c;
  const cur={l:c?.l||'',a:(c?.a||[]).map(cpA)};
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
  return moDays(ui).filter(s=>{const w=pd(s).getDay();return w>0&&w<6});
}
function brushHtml(){const b=PZ.brush;
  if(!b)return `<span class="bz nul">${svg('<path d="M4 4l7 16 2.5-6.5L20 11z"/>',18)}</span><span class="bl"><b>Aucune activité choisie</b><span class="muted">${matchMedia('(hover:hover) and (min-width:821px)').matches?'Écris dans une case':'Choisis-la ci-dessous'}</span></span>`;
  if(b.t==='erase')return `<span class="bz er">${svg('<path d="M20 20H8l-5-5 10-10 8 8-5 5"/><path d="M6 11l7 7"/>',18)} Gomme</span><span class="muted">vide les demi-journées</span>`;
  if(b.t==='lieu')return `<span class="lieu bz" style="background:${lieuBg(b.v)}">${lieuIco(b.v)}${esc(b.v)}</span><span class="muted">lieu de la demi-journée</span>`;
  const i=info(b.code);return `<span class="chip bz" style="${bgs(b.code)}">${esc(b.code)}</span><span class="bl">${esc(i?.lib||'')}${i?.abs?' <span class="muted">(absence)</span>':''}</span>`}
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
  const b=(c,i)=>`<button type="button" class="pk${PZ.brush?.t==='code'&&PZ.brush.code===c?' on':''}${i>=n?' pmine':''}" data-pb="code|${esc(c)}" title="${esc(info(c)?.lib||'')}${i>=n?' · mon favori':''}${i<9?' · touche '+(i+1):''}"><span class="chip" style="${bgs(c)};margin:0">${esc(c)}</span>${i<9?`<kbd class="kh">${i+1}</kbd>`:''}</button>`;
  return `<div class="pt pfh"><span>${starSvg(1)} Favoris</span>${canA?'<a href="#parametres" data-favgo="1" class="pfm">Modifier</a>':''}</div><div class="ptools"><button type="button" class="pk${PZ.brush?.t==='erase'?' on':''}" data-pb="erase|">${svg('<path d="M20 20H8l-5-5 10-10 8 8-5 5"/><path d="M6 11l7 7"/>',16)} Gomme</button>${T.map(b).join('')}</div>${M.length?`<div class="pt pfh2">Mes favoris</div><div class="ptools">${M.map((c,j)=>b(c,n+j)).join('')}</div>`:`<p class="pfhint">Touche l'étoile ${starSvg(0)} à côté d'une activité pour l'ajouter à tes favoris.</p>`}`}
function palList(){
  const q=norm(PZ.q).trim(),qw=q.split(/\s+/).filter(Boolean),m=c=>{if(!qw.length)return true;const W=norm(c.code+' '+c.lib+' '+(c.fam||'')).split(/[^a-z0-9]+/).filter(Boolean);return qw.every(x=>W.some(y=>y.startsWith(x)))};
  const on=(t,v)=>PZ.brush&&PZ.brush.t===t&&(PZ.brush.code===v||PZ.brush.v===v)?' on':'';
  const one=ui.grf&&ui.ag.ids.length===1?ui.ag.id:null;
  const pc=c=>{const t=favTeam().includes(c.code),f=t||myFav().includes(c.code);return `<div class="pkw"><button type="button" class="pk${on('code',c.code)}${one&&!canDo(one,c.code)?' na':''}" data-pb="code|${esc(c.code)}" title="${esc(c.lib)}"><span class="chip" style="${bgs(c.code)}">${esc(c.code)}</span><span class="pl">${esc(c.lib)}</span></button><button type="button" class="pkst${f?' on':''}" ${t?'disabled':''} data-myfav="${esc(c.code)}" aria-pressed="${f}" aria-label="${t?esc(c.code)+' : favori de l\'équipe':(f?'Retirer '+esc(c.code)+' de mes favoris':'Ajouter '+esc(c.code)+' à mes favoris')}" title="${t?'Favori de l\'équipe (modifiable par un administrateur dans les Paramètres)':f?'Retirer de mes favoris':'Ajouter à mes favoris'}">${starSvg(f)}</button></div>`};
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
  const days=pzDays(),ags=shown(days[0],days[days.length-1]);if(PZ.scope!=='m')return eqTable(days,true);
  const head=days.map(s=>`<th colspan="2" class="pdh${isWork(s)?'':' off'}" ${isWork(s)?`data-pday="${s}" title="Appliquer à toute l'équipe ce jour-là"`:''}>${esc(fmt(s,PZ.scope==='m'?{weekday:'short',day:'numeric'}:{weekday:'long',day:'numeric',month:'short'}))}${FER[s]||opPart(s)?' · '+esc(FER[s]||opPart(s,1)):''}</th>`).join('');
  const head2=days.map(s=>['M','A'].map(dj=>`<th class="pdh2${isWork(s)?'':' off'}" ${isWork(s)?`data-pcol="${s}|${dj}" title="Appliquer à toute l'équipe ce ${dj==='M'?'matin':'après-midi'}"`:''}>${dji(dj,13)} ${PZ.scope==='m'?'':dj==='M'?'Matin':'Ap.-midi'}</th>`).join('')).join('');
  const rows=ags.map(a=>`<tr><th class="ag prow" data-prow="${a.id}" title="Appliquer à ${esc(a.nom)} sur toute la période">${esc(a.nom)}</th>${days.map(s=>['M','A'].map(dj=>{
    if(!isWork(s))return '<td class="pc off"></td>';
    const e=eff(a.id,s,dj);return `<td class="pc${PZ.brush?.t==='code'&&!canDo(a.id,PZ.brush.code,s)?' na':''}" data-ag="${a.id}" data-d="${s}" data-dj="${dj}">${grpX(e.x).map(g=>chipG(g)).join('')}${e.pI?pIc(e):''}${!e.ab&&e.lieu&&e.lieu!==a.lieu?`<span class="lieu${e.lieuV?' virt':''}" style="background:${lieuBg(e.lieu)}">${lieuIco(e.lieu)}${esc(e.lieu)}</span>`:''}${dsChip(a,s,dj)}</td>`}).join('')).join('')}</tr>`).join('');
  return `<table class="g pzg ${PZ.scope}"><thead><tr><th class="ag">Agent</th>${head}</tr><tr><th class="ag"></th>${head2}</tr></thead><tbody>${rows}</tbody></table>`;
}
function pzTitle(){return PZ.scope==='d'?fmt(ui.day,{weekday:'long',day:'numeric',month:'long',year:'numeric'}):PZ.scope==='w'?capF(wkTxt(ui.week)):`${MOIS[ui.month-1]} ${ui.mY}`}
const pzHint=()=>matchMedia('(hover:hover) and (min-width:821px)').matches?'Clique sur une case et écris, comme dans Excel : « tel », « perm », « cong »… Entrée descend, Tab va à droite, Ctrl C et Ctrl V copient. Ou choisis une activité à droite, puis touche les cases à remplir.':'Choisis une activité, puis touche les cases (glisse pour en remplir plusieurs). Un jour, « M », « AM » ou un nom remplit tout d’un coup. Sans activité choisie, toucher une case l’ouvre en détail.';
const pzBar=()=>{const d=pzDays().filter(isWork);return `${covKeys().length?eqBtn(ui.cvOpen,d):''}<div id="pzAl">${pzAlertsHtml()}</div><span class="eqp"><button type="button" class="btn sm" id="pzUndo" aria-label="Annuler la dernière action" title="Annuler la dernière action" ${PZ.undo.length?'':'disabled'}>${svg(IC.undo,15)}<span class="txl"> Annuler</span></button>${eqFill(d)}</span>`};
V.encoder=()=>{
  if(!canW)return roNote()+'<div class="empty">Seuls les contributeurs et les administrateurs peuvent modifier le planning.</div>';
  return `<div class="pz">
  <section class="pmain">
    <div class="eqc ed"><div id="pzDet">${pzDet()}</div>
    <div class="wrap pwrap" id="pgrid" style="--bc:${PZ.brush?.t==='code'?bg(PZ.brush.code):PZ.brush?.t==='lieu'?lieuBg(PZ.brush.v):'#f39008'}">${pzGrid()}</div>
    <div id="pzMsg" class="pmsg" aria-live="polite">${esc(PZ.msg)||pzHint()}</div></div>
    <details class="rep" id="cwBox" ${CW.open?'open':''}><summary>${svg(IC.copy,18)}&nbsp;Copier une semaine vers d'autres semaines</summary>${cwForm()}</details>
    <details class="rep"><summary>${svg('<path d="M17 2l4 4-4 4"/><path d="M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4"/><path d="M21 13v2a3 3 0 0 1-3 3H3"/>',18)}&nbsp;Encodage répétitif : une période, « chaque mardi »…</summary>${encForm()}</details>
  </section>
  <aside class="pal${ui.palPlus?' more':''}" aria-label="Activités à inscrire">
    <div class="pbrush"><div id="pzBrush" class="pbv">${brushHtml()}</div>
     <div class="seg2" role="group" aria-label="Mode"><button type="button" data-pzm="add" class="${PZ.mode==='add'?'on':''}" title="Ajoute l'activité à ce qui est déjà dans la case">Ajouter</button><button type="button" data-pzm="rep" class="${PZ.mode==='rep'?'on':''}" title="Remplace tout le contenu de la case">Remplacer</button></div></div>
    <button type="button" class="palmore" data-palplus aria-expanded="${!!ui.palPlus}"><span>${ui.palPlus?'Replier la liste':'Toutes les activités, lieux et absences'}</span>${svg(IC.down,16)}</button>
    <div class="psrch"><input id="palQ" type="search" placeholder="Rechercher une activité…" aria-label="Rechercher une activité" value="${esc(PZ.q)}" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="palSug" aria-autocomplete="list"><div id="palSug" class="psug" role="listbox" hidden></div></div>
    <input id="pzInfo" class="pinf2" value="${esc(PZ.info)}" placeholder="Info : salle, partenaire…" aria-label="Info ajoutée (facultatif)" autocomplete="off">
    <div class="pfav" id="pzFav">${favBlock()}</div>
    <div id="palList" class="plist">${palList()}</div>
  </aside></div>`;
};
const pzDet=()=>ui.cvOpen&&covKeys().length?`<div class="eqd">${covDet(pzDays())}</div>`:'';
V.encoder.ctl=()=>{queueMicrotask(agxCoche);return agCtl()};
document.addEventListener('click',e=>{const b=e.target.closest('[data-palplus]');if(!b)return;ui.palPlus=!ui.palPlus;b.closest('.pal').classList.toggle('more',ui.palPlus);b.setAttribute('aria-expanded',ui.palPlus);b.querySelector('span').textContent=ui.palPlus?'Replier la liste':'Toutes les activités, lieux et absences'});
function pzSetBrush(b){if(ui.palPlus&&matchMedia('(max-width:820px)').matches)$('[data-palplus]')?.click();const o=PZ.brush;if(b&&o&&b.t===o.t&&(b.code||b.v||'')===(o.code||o.v||''))b=null;PZ.brush=b;$('#pzBrush').innerHTML=brushHtml();$('#palList').innerHTML=palList();document.querySelectorAll('.ptools .pk').forEach(x=>x.classList.toggle('on',!!b&&x.dataset.pb===(b.t==='erase'?'erase|':b.t==='lieu'?'lieu|'+b.v:'code|'+b.code)));if(!b)pzMsg('');
  pzRefresh();$('#pgrid').style.setProperty('--bc',!b?'#f39008':b.t==='code'?bg(b.code):b.t==='lieu'?lieuBg(b.v):'#f39008')}
function pzNext(c,a,dj){ // nouvelle valeur d'une demi-journée selon le pinceau ; undefined = inchangé
  const b=PZ.brush,cur={l:c?.l||'',a:(c?.a||[]).map(cpA).filter(x=>x[0]),x:c?.x?1:0};
  if(b.t==='erase')return c?null:undefined;
  if(b.t==='lieu'){cur.l=b.v;return cur}
  const i=info(b.code),it=[b.code,PZ.info.trim()];if(dj&&offH(b.code,dj))return undefined;
  if(i?.abs||PZ.mode==='rep'||(cur.a[0]&&info(cur.a[0][0])?.abs)){cur.a=[it];if(i?.abs)cur.l='';return cur}
  if(cur.a.length>=4)return undefined;
  cur.a.push(it);return cur;
}
async function pzApply(cells){
  if(!PZ.brush){const c=cells[0];if(cells.length===1&&isWork(c.s)){pzRefresh();return openEd(c.ag,c.s,c.dj)}pzRefresh();pzMsg('Choisis d’abord une activité, un lieu ou la gomme à droite.',true);return}
  if(PZ.busy)return;
  const groups=new Map(),undo=[],na=new Set(),fe=new Set(),ho=new Set(),feA=PZ.brush.t!=='erase'&&(cells.length>1||PZ.brush.t==='code'&&!!info(PZ.brush.code)?.abs);let n=0,skip=0;
  for(const {ag,s,dj} of cells){
    if(!isWork(s)||!AG[ag])continue;
    if(PZ.brush.t!=='erase'&&hpAg(AG[ag],s)){ho.add(AG[ag].nom);continue}
    if(feA&&cgAg(AG[ag],s,dj)){fe.add(AG[ag].nom);continue}
    if(PZ.brush.t==='code'&&!canDo(ag,PZ.brush.code,s)){na.add(AG[ag].nom);continue}
    const c=getCell(ag,s,dj),nc=pzNext(c,AG[ag],dj);if(nc===undefined){skip++;continue}
    const ym=s.slice(0,7),id=docId(ag,ym),k=s.slice(8)+dj;
    if(!groups.has(id))groups.set(id,{ag,ym,p:{}});
    groups.get(id).p[k]=nc;undo.push({ag,ym,k,prev:c?{l:c.l||'',a:c.a||[],x:c.x?1:0}:null});n++;
  }
  const naT=na.size?` ${PZ.brush.code} n'est pas attribué à : ${[...na].join(', ')}.`:'',feT=`${fe.size?` Congé donné par l’opérateur, rien d’encodé pour : ${[...fe].join(', ')}.`:''}${ho.size?` Pas dans l’équipe à cette date : ${[...ho].join(', ')}.`:''}`;
  if(!n){pzMsg(na.size?'Rien d\'encodé.'+naT+feT:fe.size?feT.trim()+(info(PZ.brush.code)?.abs?' Une absence n’est pas nécessaire à ce moment-là.':' Si la personne travaille quand même, touche une seule case à la fois.'):ho.size?feT.trim()+' Les dates se règlent dans Paramètres, fiche de l’agent.':skip?'Rien à changer : ces cases sont pleines (4 activités au maximum).':'Aucune demi-journée ouvrée sélectionnée.',!!na.size);return}
  PZ.busy=true;pzMsg(`Enregistrement de ${n} demi-journée(s)…`);
  try{for(const g of groups.values())await saveCells(g.ag,g.ym,g.p);
    PZ.undo.push(undo);if(PZ.undo.length>30)PZ.undo.shift();$('#pzUndo').disabled=false;
    if(PZ.brush.t==='code'){RECENT=[PZ.brush.code,...RECENT.filter(x=>x!==PZ.brush.code)].slice(0,10);try{localStorage.setItem('cdm-recent',JSON.stringify(RECENT))}catch{}}
    pzMsg(`✓ ${n} demi-journée(s) enregistrée(s)${skip?` · ${skip} déjà pleine(s) (4 activités)`:''}.${naT}${feT}`);
  }catch{pzMsg('Une partie n\'a pas pu être enregistrée. Réessaie.',true)}
  PZ.busy=false;
}
async function pzUndo(){
  const u=PZ.undo.pop();if(!u)return;const groups=new Map();
  for(const {ag,ym,k,prev} of u){const id=docId(ag,ym);if(!groups.has(id))groups.set(id,{ag,ym,p:{}});groups.get(id).p[k]=prev}
  PZ.busy=true;pzMsg('Annulation…');try{for(const g of groups.values())await saveCells(g.ag,g.ym,g.p);pzMsg(`↶ Dernière action annulée (${u.length} demi-journée(s)).`)}catch{pzMsg('Annulation impossible.',true)}
  PZ.busy=false;$('#pzUndo').disabled=!PZ.undo.length;
}
function pzMsg(t,bad){PZ.msg=t;const m=$('#pzMsg');if(m){m.textContent=t||pzHint();m.classList.toggle('bad',!!bad)}}
function pzRefresh(){const tb=$('#pzTb');if(tb){tb.innerHTML=pzBar();$('#pzDet').innerHTML=pzDet()}const g=$('#pgrid');if(g){const sl=g.scrollLeft,st=g.scrollTop;g.innerHTML=pzGrid();g.scrollLeft=sl;g.scrollTop=st;xlVue()}}




/* ---------- intitulés de colonnes figés ---------- */
function stickHead(){document.querySelectorAll('#body .wrap table thead').forEach(th=>{let top=0;[...th.rows].forEach(r=>{[...r.cells].forEach(c=>c.style.top=top+'px');top+=r.getBoundingClientRect().height})})}
let shT=0;const stickSoon=()=>{cancelAnimationFrame(shT);shT=requestAnimationFrame(stickHead)};
addEventListener('resize',stickSoon);
new MutationObserver(stickSoon).observe(document.getElementById('body')||document.body,{childList:true,subtree:true});
/* ---------- préférences mémorisées ---------- */
const PREF=(()=>{try{return JSON.parse(localStorage.getItem('cdm-pref')||'{}')}catch{return {}}})();
const savePref=()=>{try{localStorage.setItem('cdm-pref',JSON.stringify(PREF))}catch{}};
const visR=k=>k==='atraiter'?!!(cfg&&canA):k==='demandes'?!!(cfg&&myAgent()):k==='parametres'||k==='planif'?canA:k==='encoder'||k==='historique'||k==='remplacements'?canW:true;
let prefDone=false;
function prefLoad(){if(prefDone||!cfg)return;prefDone=true;
  if(PREF.eq)ui.eq=PREF.eq;if(PREF.agId&&AG[PREF.agId])ui.ag.id=PREF.agId;if(Array.isArray(PREF.agIds)&&PREF.agIds.some(x=>AG[x]))ui.ag.ids=PREF.agIds.filter(x=>AG[x]);
  if(Array.isArray(PREF.q))ui.q=PREF.q.filter(id=>AG[id]);if(PREF.pzScope)PZ.scope=PREF.pzScope;
  if(PREF.psOpen)ui.psOpen=PREF.psOpen;if(PREF.palOpen)PZ.open=PREF.palOpen;}
function prefSave(){if(!prefDone||route==='bienvenue')return;Object.assign(PREF,{psOpen:ui.psOpen,last:route,eq:ui.eq,agId:ui.ag.id,agIds:ui.ag.ids,q:ui.q,pzScope:PZ.scope,palOpen:PZ.open});savePref()}
function applyDisp(){const r=document.documentElement;r.dataset.dens=PREF.dens||'comf';r.style.setProperty('--zm',PREF.zm||1)}
applyDisp();
/* ---------- recherche rapide ---------- */
const MOISN=['janvier','fevrier','mars','avril','mai','juin','juillet','aout','septembre','octobre','novembre','decembre'];
const JOURSN=['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi'];
function qsDate(q){const t=norm(q).trim();let m;const an=(j,mo)=>{const P=[0,1,-1].map(k=>`${yNow()+k}-${pad(mo)}-${pad(j)}`);return P.map(d=>[Math.abs(pd(d)-pd(TODAY)),d]).sort((a,b)=>a[0]-b[0])[0][1]};/* sans année : la date la plus proche d'aujourd'hui */
  if(/^(aujourd|auj)/.test(t))return TODAY;if(/^demain/.test(t))return addD(TODAY,1);if(/^hier/.test(t))return addD(TODAY,-1);
  if((m=t.match(/^(\d{1,2})[\/.\-](\d{1,2})(?:[\/.\-](\d{2,4}))?$/))){return m[3]?`${m[3].length===2?'20'+m[3]:m[3]}-${pad(+m[2])}-${pad(+m[1])}`:an(+m[1],+m[2])}
  if((m=t.match(/^(\d{1,2})\s+([a-z]{3,})(?:\s+(20\d\d))?/))){const i=MOISN.findIndex(x=>x.startsWith(m[2]));if(i>=0)return m[3]?`${m[3]}-${pad(i+1)}-${pad(+m[1])}`:an(+m[1],i+1)}
  const j=JOURSN.findIndex(x=>t.length>=3&&x.startsWith(t));if(j>=0){let d=TODAY;for(let k=0;k<7;k++){if(pd(d).getDay()===j)return d;d=addD(d,1)}}
  return null}
/* ================= ÉCRIRE UNE PHRASE dans la recherche : « (prénom) malade demain », « qui est libre vendredi après-midi » ================= */
const PH={p:null,rep:{},code:'',mot:'',fait:null,busy:false};
const phMO='janvier|janv|jan|fevrier|fevr|fev|mars|avril|avr|mai|juin|juillet|juil|aout|septembre|sept|sep|octobre|oct|novembre|nov|decembre|dec',phJO='lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche|lun|mer|jeu|ven';
const phVide=new Set('le la les l un une de du des d a au aux en et est sera seront sont etre ont aura auront pour par sur dans avec son sa ses ce cet cette qu que il elle ils elles on y se s je j me moi suis serai ai mon ma mes faut mettre mets met mettra ajoute ajouter ajoutes inscris inscrire note noter encode encoder prend prendra prends prendre prennent fait fera faire fais font va vont bien svp stp te plait merci jour jours demi journee puis aussi ok toute tout ou qui peut pourrait n ne donc alors car lui leur leurs dit heure heures activite activites'.split(' '));
const phNet=q=>(' '+norm(q)+' ').replace(/(\d)\s*:\s*(\d\d)\b/g,'$1h$2').replace(/['’`«»"!?;:()…]/g,' ').replace(/\.(?=\s)/g,' ').replace(/([a-z])[-–.](?=[a-z0-9])/g,'$1 ').replace(/(\d)[-–](?=[a-z])/g,'$1 ').replace(/,/g,' , ').replace(/\s+/g,' ');
const phSep=t=>phNet(t).replace(/([a-z])(\d)/g,'$1 $2').replace(/(\d)([a-z])/g,'$1 $2').split(/[^a-z0-9]+/).filter(Boolean);
/* deux mots de la même famille (téléphone, téléphonique) ; une faute de frappe dans un prénom */
const phPro=(a,b)=>{if(a===b)return true;let i=0;while(i<a.length&&a[i]===b[i])i++;return i>=5&&i>=.6*Math.max(a.length,b.length)||a.length>3&&b.startsWith(a)};
function phFaute(a,b){if(Math.abs(a.length-b.length)>1||a===b)return a===b;let i=0;while(i<a.length&&a[i]===b[i])i++;const x=a.slice(i),y=b.slice(i);return x.slice(1)===y.slice(1)||x.slice(1)===y||x===y.slice(1)||x[0]===y[1]&&x[1]===y[0]&&x.slice(2)===y.slice(2)}
/* l'activité dont on parle : son code, le début de son code, puis son nom ; les plus utilisées d'abord */
function phCodes(M,dj){const W=M.flatMap(phSep),u=uCodes(dj||'M');if(!W.some(w=>w.length>1&&/[a-z]/.test(w)))return [];
  return ACT().map(c=>{const T=phSep(c.code),N=phSep(c.lib||''),vu=new Set(),hit=new Set();let s=0;for(const w of W){let b=0,k=-1;T.forEach((x,i)=>{if(vu.has(i))return;const v=x===w?(/\d/.test(w)?30:100):x.length>2&&w.startsWith(x)?80:w.length>2&&x.startsWith(w)?70:0;if(v>b){b=v;k=i}});if(!b&&w.length>2&&N.some(x=>x.length>2&&phPro(w,x)))b=45;if(b){s+=b;hit.add(w);if(k>=0)vu.add(k)}}
    return {c:c.code,s:s-Math.min(30,12*(T.length-vu.size)),hit,n:u[c.code]||0,ok:[...hit].some(w=>w.length>1&&!/\d|^(cdm|tad)$/.test(w))}}).filter(o=>o.ok&&o.s>=12).sort((a,b)=>b.s-a.s||b.n-a.n)}
/* lire la phrase : qui, quoi, quand ; ce qui n'est pas compris est toujours dit. null : c'est une recherche ordinaire */
function phLit(q){const sf=q.match(/^(.+?)[\s,]+(sauf|except[ée]|hormis)\s+(.*)$/i);if(sf)return phSauf(sf);
  let t=phNet(q);if(t.trim().length<4)return null;const R=(re,f)=>{t=(' '+t.replace(re,f)+' ').replace(/\s+/g,' ')},D=[],WD=new Set(),P=[],A=agVenir(),nn=a=>phSep(a.nom).join(' '),mot=s=>new RegExp(`\\b${s}\\b`,'g');let doute=null,moi=false,tous=false,h='',inf='',ap='';
  const jour=(s,w)=>{D.push(s);if(w)WD.add(D.length-1);return ` #${D.length-1} `},pose=a=>{let i=P.indexOf(a);if(i<0)i=P.push(a)-1;return ` @${i} `};
  /* qui */
  const G=new Map(),met=(k,a)=>{if(!G.has(k))G.set(k,[]);if(!G.get(k).includes(a))G.get(k).push(a)};for(const a of A){const n=nn(a);if(!n)continue;met(n,a)}const NE=[...G].sort((x,y)=>y[0].length-x[0].length);G.clear();for(const a of A)met(nn(a).split(' ')[0],a);
  for(const [n,L] of [...NE,...G]){if(!n||!mot(n).test(t))continue;if(L.length===1)R(mot(n),()=>pose(L[0]));else if(!doute){doute={q:n,L};R(mot(n),' ')}}
  R(/\b(tout le monde|toute (l )?equipe|tous les (agents|collegues))\b/g,()=>{tous=true;return ' '});if(/\b(je|j|moi)\b/.test(t)&&!P.length)moi=true;
  /* à quelle heure, où */
  const hh=(a,b)=>pad(+a)+':'+(b||'00');R(/\b(?:de |entre )?(\d{1,2}) ?h ?([0-5]\d)? ?(?:a |au |et |jusqu a )?(\d{1,2}) ?h ?([0-5]\d)?\b/g,(_,a,b,c,d)=>{const x=hh(a,b),y=hh(c,d);if(+a>23||+c>23||x>=y)return ' ';h=x+'-'+y;if(!/apres midi|aprem|\bmatin/.test(t))ap=+a<12?'M':'A';return ' '});
  R(/\b(?:en |dans (?:la |le )?|a la |au )?(salle|local) ([a-z0-9]+)\b/g,(_,a,b)=>{inf=a+' '+(b.length<2?b.toUpperCase():b);return ' '});
  /* quand : les moments, puis les dates */
  R(/\bjusqu a midi\b/g,'jusqu a §M');R(/\b(la )?(demi journee|matinee|matinees|matins?)\b/g,(x,_,m)=>/^demi/.test(m)?' ':' §M ');R(/\b(apres midis?|aprems?|apm|pm|am)\b/g,' §A ');R(/\b(toute (la )?journee|journees? entieres?|journee complete)\b/g,' §J ');R(/\btoute (l )?(?=§)/g,'');
  R(/\b1 ?er\b/g,'1');R(new RegExp(`\\b(?:${phJO}|mar|sam|dim) (?:le )?(?=\\d{1,2}(?: (?:${phMO})\\b|[/.]\\d))`,'g'),'');R(new RegExp(`\\b(\\d{1,2})-(\\d{1,2})(?= (?:${phMO})\\b)`,'g'),'$1 au $2');
  for(let i=0;i<4;i++){R(new RegExp(`\\b(\\d{1,2})(?=(?: §.)? (?:au|a|et|,|jusqu au) (?:le )?\\d{1,2}(?: §.)? (${phMO})\\b( 20\\d\\d)?)`,'g'),(_,a,m,y)=>`${a} ${m}${y||''}`);R(/(^|[^\/\d])(\d{1,2})(?=(?: §.)? (?:au|a|et|,|jusqu au) (?:le )?\d{1,2}\/(\d{1,2})\b)/g,'$1$2/$3')}
  const dt=(x,k)=>{const s=qsDate(k);return s&&!isNaN(pd(s))&&s.length===10?jour(s):x};R(/\b\d{1,2}[\/.]\d{1,2}(?:[\/.]\d{2,4})?\b|\b\d{1,2}-\d{1,2}-\d{2,4}\b/g,x=>dt(x,x));R(new RegExp(`\\b\\d{1,2} (?:${phMO})(?: 20\\d\\d)?\\b`,'g'),x=>dt(x,x));
  const dom=n=>{for(let i=0;i<62;i++){const s=addD(TODAY,i);if(+s.slice(8)===+n)return s}return TODAY};R(new RegExp(`\\b(?:${phJO}|mar|sam|dim) (\\d{1,2})\\b(?! ?h)`,'g'),(x,n)=>+n&&+n<32?jour(dom(n)):x);R(/\b(le|du|au) (\d{1,2})\b(?! ?h)/g,(x,a,n)=>+n&&+n<32?`${a} ${jour(dom(n))}`:x);
  R(/\bapres demain\b/g,()=>jour(addD(TODAY,2)));R(/\bavant hier\b/g,()=>jour(addD(TODAY,-2)));R(/\b(aujourd ?hui|auj|ce jour)\b/g,()=>jour(TODAY));R(/\bdemain\b/g,()=>jour(addD(TODAY,1)));R(/\bhier\b/g,()=>jour(addD(TODAY,-1)));R(/\bcet? (?=§)|\bcette (?=§)/g,()=>jour(TODAY));
  const js=x=>JOURSN.findIndex(j=>j.startsWith(x)),lun=monday(TODAY),pro=x=>{const j=js(x);for(let i=0;i<7;i++)if(pd(addD(TODAY,i)).getDay()===j)return addD(TODAY,i)};
  R(new RegExp(`\\b(${phJO})( §.)? (?:de )?(?:la )?semaine prochaine\\b`,'g'),(_,j,m)=>jour(addD(lun,7+(js(j)+6)%7))+(m||''));
  R(/\b(?:de )?(?:la |toute la )?semaine prochaine\b/g,()=>`${jour(addD(lun,7))} au ${jour(addD(lun,11))}`);R(/\b(?:de )?(?:toute )?cette semaine\b/g,()=>`${jour(TODAY>addD(lun,4)?addD(lun,7):TODAY)} au ${jour(TODAY>addD(lun,4)?addD(lun,11):addD(lun,4))}`);
  R(/\b(?:la )?semaine (?:du |de )?#(\d+)/g,(_,i)=>`${jour(monday(D[i]))} au ${jour(addD(monday(D[i]),4))}`);
  const rept=new RegExp(`\\b(chaque|tous les (${phJO}|mar)s?|toutes les semaines|une semaine sur deux)\\b`).test(t);
  R(new RegExp(`\\b(${phJO})( prochaine?| en huit)?\\b`,'g'),(_,j,p)=>{let s=pro(j);if(p===' en huit'||p&&(s===TODAY||monday(s)===lun))s=addD(s,7);return jour(s,!p)});
  const nb=x=>({un:1,une:1,deux:2,trois:3,quatre:4,cinq:5})[x]||+x;R(/\bdans (\d{1,2}|une?|deux|trois|quatre) (jour|semaine)s?\b/g,(_,n,u)=>jour(addD(TODAY,nb(n)*(u==='jour'?1:7))));R(/\b(?:pendant |pour |durant )?(\d{1,2}|une?|deux|trois|quatre|cinq) (jour|semaine)s?\b/g,(_,n,u)=>` ~${nb(n)*(u==='jour'?1:5)} `);
  R(/#(\d+) (?:a )?midi\b/g,'#$1M');R(/#(\d+) (?:(?:le|au|en|dans|la|l) )*§([MAJ])/g,'#$1$2');R(/§([MAJ]) (?:(?:du|de|d|le|ce) )*#(\d+)(?![\dMAJ])/g,'#$2$1');
  const J=[],pl=(a,ma,b,mb)=>{let x=D[a],y=D[b];while(y<x&&WD.has(+b))y=addD(y,7);J.push(y<x?{a:x,b:x,ma,mb:ma,un:1}:{a:x,b:y,ma,mb});return ' '};
  R(/\bentre (?:le )?#(\d+)([MAJ]?) et (?:le )?#(\d+)([MAJ]?)/g,(_,...m)=>pl(...m));R(/(?:\b(?:du|de|des|depuis|a partir du|a partir de) )?(?:le )?#(\d+)([MAJ]?) (?:jusqu au|jusqu a|jusque|au|a) (?:le )?#(\d+)([MAJ]?)/g,(_,...m)=>pl(...m));
  R(/\bjusqu(?:e| au| a) (?:le )?#(\d+)([MAJ]?)/g,(_,b,m)=>{J.push({a:TODAY,b:D[b]<TODAY?TODAY:D[b],ma:'',mb:m});return ' '});
  R(/~(\d+)((?: (?:a partir du|a partir de|des|depuis|le|du))*) #(\d+)([MAJ]?)/g,'#$3$4 ~$1');R(/#(\d+)([MAJ]?) ~(\d+)/g,(_,a,m,n)=>{const L=workFrom(D[a],Math.min(+n,60));J.push({a:L[0],b:L[L.length-1],ma:m,mb:''});return ' '});R(/~(\d+)/g,(_,n)=>{const L=workFrom(TODAY,Math.min(+n,60));J.push({a:L[0],b:L[L.length-1],ma:'',mb:''});return ' '});
  const S=[];R(/#(\d+)([MAJ]?)/g,(_,a,m)=>{let s=D[a];const v=S[S.length-1]?.a;while(v&&s<v&&WD.has(+a))s=addD(s,7);const x={a:s,b:s,ma:m,mb:m,un:1};S.push(x);J.push(x);return ' '});let gm='';R(/§([MAJ])/g,(_,m)=>{gm=gm||m;return ' '});gm=gm||ap;const zm=S.length>1&&S[S.length-1].ma;if(zm&&zm!=='J')for(const x of S)if(!x.ma)x.ma=x.mb=zm;
  const ex=J.length>0;if(!J.length){const s=isWork(TODAY)?TODAY:workFrom(TODAY,1)[0];J.push({a:s,b:s,ma:'',mb:'',un:1})}
  const HM=new Map(),fer=new Set();let long=false,mo=!!(gm&&gm!=='J');for(const j of J){if(j.b>addD(j.a,70)){long=true;j.b=addD(j.a,70)}if(j.ma==='M'||j.ma==='A')mo=true;for(let s=j.a;s<=j.b;s=addD(s,1)){if(!isWork(s)){if(j.a===j.b)fer.add(s);continue}for(const dj of ['M','A']){if(j.a===j.b?(j.ma==='M'||j.ma==='A')&&dj!==j.ma:s===j.a&&j.ma==='A'&&dj==='M'||s===j.b&&j.mb==='M'&&dj==='A')continue;if(gm&&gm!=='J'&&!(j.a===j.b&&j.ma)&&dj!==gm)continue;HM.set(s+dj,[s,dj])}}}
  const H=[...HM.values()].sort((x,y)=>x[0]<y[0]?-1:x[0]>y[0]?1:x[1]<y[1]?1:-1);
  /* quoi */
  let k='',motif=null,l='',sub='',codes=[];const va=(re,f)=>{let v=false;R(re,(...m)=>{v=true;return f?f(...m):' '});return v};
  va(/\ben plus\b/g);R(/\b(?:n |ne )?(?:est |sera |vient |viendra |travaille |travaillera |peut )?pas (?:la|present|presente|dispo|disponible|venir|travailler)\b|\b(?:ne |n )(?:vient|viendra|travaille|travaillera) pas\b/g,' absent ');
  const neg=va(/\b(annule[rsz]?|supprime[rsz]?|retire[rsz]?|enleve[rsz]?|efface[rsz]?|vide[rsz]?|libere[rsz]?|plus|pas)\b/g),ech=va(/\b(echang\w*|permut\w*|interverti\w*|invers\w*|switch\w*)\b/g),rin=/\bremplacee?s? par\b/.test(t),rem=va(/\b(remplac\w*|a la place|prend la place)\b/g);
  const qui=/\bqui\b|\blibres?\b|\bdispos?\b|\bdisponibles?\b/.test(t),lib=va(/\b(libres?|dispos?|disponibles?)\b/g),peut=/\b(peut|pourrait|prendre)\b/.test(t),voir=va(/\b(que fait|fait quoi|ou est|ou sera|planning|agenda|horaire|quoi|programme|prevu)\b/g);
  R(/\b(malades?|maladies?|grippes?|souffrante?)\b/g,()=>{motif=DT.medical.v();return ' '});R(/\b(conges?|vacances)\b/g,()=>{motif=motif||DT.conge.v();return ' '});R(/\brecup\w*\b/g,()=>{motif=motif||RECUP();return ' '});R(/\bdispenses?\b/g,()=>{motif=motif||DT.dispense.v();return ' '});R(/\binacti\w*\b/g,()=>{motif=motif||INACT();return ' '});
  for(const x of [...remAbs()].sort((a,b)=>b.nom.length-a.nom.length)){const n=phSep(x.nom).join(' ');if(n&&!motif)R(mot(n),()=>{motif=x.nom;return ' '})}
  const abst=va(/\b(absente?s?|absences?|sera absent)\b/g);if(abst&&motif===null)motif='';
  va(/\b(tad|teletrav\w*|a distance|a (la |sa )?maison|a domicile|chez (lui|elle|moi|eux|soi))\b/g,()=>{l='TAD';return ' '});
  if(!l)va(/\bau bureau\b/g,()=>{l='CDM';return ' '});
  const reste=()=>t.split(' ').filter(w=>w&&!/^@\d|^[,&+\/-]+$/.test(w)&&!phVide.has(w));
  if(motif===null){codes=phCodes(reste(),H[0]?.[1]);if(codes.length){const V=codes[0].hit;R(/[a-z0-9]+/g,(w,o)=>t[o-1]!=='@'&&phSep(w).every(x=>V.has(x))?' ':w);if(codes.length>1)codes=codes.filter(c=>c.s>=codes[0].s-40).slice(0,8)}}
  if(!l)va(/\b(a la cdm|cdm|a la cite( des metiers)?|cite( des metiers)?|sur place|(en )?presentiel)\b/g,()=>{l='CDM';return ' '});for(const x of cfg.lieux||[]){const n=phSep(x.nom).join(' ');if(!l&&n&&!/^(tad|cdm)$/.test(n))R(mot(n),()=>{l=x.nom;return ' '})}
  let non=reste();
  /* un prénom mal écrit ou raccourci : seulement s'il n'y a qu'une possibilité */
  if(!P.length&&!doute&&!tous&&!moi)for(const w of non){if(w.length<4)continue;const L=[...G].filter(([n])=>n.startsWith(w)||n.length>3&&phFaute(w,n)).flatMap(x=>x[1]);if(L.length===1){R(mot(w),()=>pose(L[0]));non=non.filter(x=>x!==w);break}if(L.length>1){doute={q:w,L};non=non.filter(x=>x!==w);break}}
  const ord=(t.match(/@\d+/g)||[]).map(x=>P[+x.slice(1)]);let Q=[...new Set(ord)];if(moi&&!Q.length&&myAgent()){Q=[myAgent()]}
  const o={P:Q,H,ex,mo,fer:[...fer],long,code:codes[0]?.c||'',codes:codes.map(c=>c.c),mot:motif,l,h,inf,non,doute,tous,moi,q},r=(k,x={})=>({...o,k,...x});
  if(rept&&(Q.length||tous)&&(motif!==null||codes.length||l))return canW?r('rep'):null;
  if(qui&&!Q.length&&!doute){if(non.length>1)return null;if(motif!==null)return r('qui',{sub:'abs'});if(l&&!codes.length)return r('qui',{sub:'lieu'});if(codes.length)return r('qui',{sub:lib||peut?'peut':'fait'});return lib||peut?r('qui',{sub:'libre'}):ex||/\b(la|present|travaille)/.test(t)?r('qui',{sub:'la'}):null}
  const voi=()=>Q.length&&(ex||voir)&&non.length<1?r('voir'):null;
  /* sa propre absence : une demande, sauf pour la personne qui les valide */
  if((moi||!canW&&(!Q.length||Q.length===1&&Q[0]===myAgent()))&&!isVal()&&!neg&&!ech&&!rem&&(motif||l==='TAD'||codes.some(c=>phForm(c.c)))&&myAgent()&&(ex||moi)){const ty=motif?Object.keys(DT).find(x=>DT[x].k==='a'&&DT[x].v()===motif):l==='TAD'?'tad':'formation';return ty&&!non.length?r('dem',{ty,P:[myAgent()]}):null}
  if(!canW)return Q.length&&(motif!==null||codes.length||l||ech||rem||neg)?r('voir',{lect:1}):voi();
  if(ech&&(Q.length===2||ex))return r('ech');if(rem&&Q.length===2)return r('rem',{P:rin?[Q[1],Q[0]]:Q});if(rem&&(Q.length===1||doute))motif=motif===null?'':motif;
  const a1=Q.length||doute||tous;if(neg&&a1&&(ex||motif!==null||codes.length))return r('ret',{mot:motif});
  if(motif!==null&&(a1||ex&&non.length===1&&non[0].length>2))return r('abs',{mot:motif});
  if(codes.length){if(a1)return phForm(codes[0].c)&&!tous?r('abs',{mot:codes[0].c,act:1}):r('act');return ex&&!non.length?r('qui',{sub:'peut'}):null}
  if(l&&a1)return r('lieu');return doute&&ex?r('voir'):voi()}
/* « du 4 au 15 sauf mercredi », « demain sauf le matin » */
function phSauf([,av,mo,ap]){const o=phLit(av),a=agVenir()[0],b=o&&a&&phLit(`${a.nom} absent ${ap}`);if(!o)return null;if(!b||b.non.length||!b.ex&&!b.mo)return {...o,non:[...o.non,mo+' '+ap]};
  const jr=!b.ex,wd=!/\d/.test(ap)&&new RegExp(`\\b(${phJO})\\b`).test(norm(ap)),S=new Set(b.H.map(([s,dj])=>(jr?'':wd?pd(s).getDay():s)+dj));return {...o,mo:true,H:o.H.filter(([s,dj])=>!S.has((jr?'':wd?pd(s).getDay():s)+dj))}}
/* les jours, en toutes lettres */
function phQd(H){const J=new Map();for(const [s,dj] of H)J.set(s,(J.get(s)||'')+dj);const L=[...J],m=x=>x==='M'?'matin':x==='A'?'après-midi':'toute la journée',c={weekday:'long',day:'numeric'},l={...c,month:'long'},d=(s,o)=>jUn(fmt(s,o));if(!L.length)return '';const a=L[0],z=L[L.length-1];
  if(L.length===1)return `${capF(d(a[0],l))} · ${m(a[1])}`;const de=d(a[0],a[0].slice(0,7)===z[0].slice(0,7)?c:l),au=d(z[0],l),su=L.every(([s],i)=>!i||workFrom(addD(L[i-1][0],1),1)[0]===s);
  if(su&&L.every(x=>x[1]===a[1]))return `Du ${de} au ${au}${a[1].length>1?` · ${plur(L.length,'jour','jours')}`:a[1]==='M'?' · le matin':' · l’après-midi'}`;
  if(su&&L.slice(1,-1).every(x=>x[1].length>1)&&a[1]!=='M'&&z[1]!=='A')return `Du ${de}${a[1]==='A'?' après-midi':''} au ${au}${z[1]==='M'?' à midi':''}`;
  return capF(etL(L.map(([s,x])=>d(s,{weekday:'short',day:'numeric',month:'short'})+(x.length>1?'':' '+m(x)))))}
/* ce qui sera écrit : lignes à montrer, cases, remarques, messages pour les collègues */
function phPlan(p){const X={L:[],W:[],msg:[],no:[],btn:'',dit:'',bloc:'',q:phQd(p.H)},C=new Map(),{k,P,H}=p,nn=etL(P.map(a=>a.nom)),dire=x=>{if(!X.no.includes(x))X.no.push(x)};
  const cel=(ag,s,dj)=>{const z=slot(ag,s,dj);if(!C.has(z)){const c=getCell(ag,s,dj),v={l:c?.l||'',a:(c?.a||[]).filter(x=>x?.[0]).map(cpA),x:c?.x?1:0};C.set(z,{ag,s,dj,cell:v,av:JSON.stringify(v)})}return C.get(z)};
  const recoit=(ag,s,dj,code,i,h)=>{const w=cel(ag,s,dj),c=w.cell;if(c.a.some(x=>x[0]===code))return true;if(!isBO(code)&&c.a.length&&c.a.every(x=>isBO(x[0])))c.a=[];if(c.a.length>3){dire(`${AG[ag].nom} a déjà 4 activités ${rgJr(s,dj)}`);return false}c.a.push(mkA(code,i,h));return true};
  const ko=(a,s,dj,e)=>{if(e.hp){dire(`${a.nom} n’est pas dans l’équipe ${H.length>2?'à certaines de ces dates':'à cette date'}`);return true}if(e.cg&&!e.x.length){dire(`${a.nom} a déjà congé ${rgJr(s,dj)} (donné par son opérateur)`);return true}return false};
  if(!H.length){X.bloc=p.fer.length?`${capF(etL(p.fer.map(s=>jUn(fmt(s,{weekday:'long',day:'numeric',month:'long'})))))} : ${p.fer.every(s=>FER[s])?'jour férié':'pas un jour de travail'}.`:'Aucun jour de travail à ces dates.';return X}
  if(H[H.length-1][0]>calMax()){X.bloc='Cette date est trop loin : le planning ne va pas encore jusque-là.';return X}if(p.long)dire('Période limitée à dix semaines à la fois');
  if(!p.ex&&k!=='abs'&&k!=='voir'&&k!=='qui'){X.quand=true;return X}if(!p.ex&&k==='abs')dire('Sans date, c’est aujourd’hui : ajoute « demain », « jeudi matin » ou « du 4 au 8 janvier » pour changer');
  if(k==='abs'){const mt=PH.mot||p.mot;if(!mt){X.motif=true;return X}const abs=new Set(P.flatMap(a=>H.map(([s,dj])=>slot(a.id,s,dj)))),pris=new Set(),plus={};let n=0;for(const [z,v] of Object.entries(PH.rep))if(v&&v!=='-'){const [,s,dj]=z.split('|');pris.add(slot(v,s,dj))}
    for(const a of P){let deja=0,fait=0;for(const [s,dj] of H){const e=eff(a.id,s,dj);if(ko(a,s,dj,e))continue;if(e.x[0]?.code===mt){deja++;continue}if(e.ab&&e.x.length)dire(`${a.nom} : déjà noté « ${e.x[0].code} » ${rgJr(s,dj)}, « ${mt} » prend la place`);
        const w=cel(a.id,s,dj),pr=e.ab?'':grpX(e.x).map(g=>g.code+(g.n>1?' ×'+g.n:'')).join(', ');fait++;
        if(!e.ab)for(const x of e.x){const z=[a.id,s,dj,x.code].join('|'),no=noRepl(x.code),kc='code:'+x.code,L=no||s<TODAY?[]:gapRang(gapCands(s,dj,kc,x.code).filter(c=>!abs.has(c.z)&&(!pris.has(c.z)||PH.rep[z]===c.id)),kc,new Set(),plus),rep=PH.rep[z]!==undefined?PH.rep[z]:no?'-':L[0]?.id||'';
          if(rep&&rep!=='-'){pris.add(slot(rep,s,dj));const q=plus[kc]=plus[kc]||{};q[rep]=(q[rep]||0)+1;if(recoit(rep,s,dj,x.code,(x.info?x.info+' · ':'')+'remplace '+a.nom,x.h)){n++;X.msg.push({ag:rep,t:rgMsgT(s,dj,x.code,a.id)})}}
          X.L.push({z,a,s,dj,code:x.code,no,L,rep})}
        w.cell={l:'',a:[p.act?mkA(mt,p.inf,p.h):[mt,pr?'Prévu : '+pr:'']],x:w.cell.x}}
      if(deja&&!fait)dire(`${a.nom} : c’est déjà noté dans le planning`);
      if(mt===DT.conge.v())for(const y of new Set(H.map(h=>yOf(h[0])))){const o=cgSolde(a,y),v=H.filter(h=>yOf(h[0])===y&&!eff(a.id,h[0],h[1]).cg&&eff(a.id,h[0],h[1]).x[0]?.code!==mt).length/2;if(o.q)dire(`Congés ${y} ${deN(a.nom)} : ${nf(o.rest)} → ${nf(o.rest-v)} j${o.rest-v<0?', solde dépassé':''}`)}
      if(DEM.some(r=>r.statut==='attente'&&r.agent===a.id&&['a','c'].includes(DT[r.type]?.k)&&r.d1<=H[H.length-1][0]&&r.d2>=H[0][0]))dire(`${a.nom} a une demande en attente à ces dates : elle est aussi dans « À régler »`)}
    for(const [s,dj] of H){if(s<TODAY)continue;const nb=covCount(s,dj);for(const c of covKeys()){const m=covNeed(c,s,dj),T=covTest(c),pe=m?X.L.filter(x=>x.s===s&&x.dj===dj&&T(x.code)&&!x.no&&!x.rep).length:0;if(pe&&nb[c]-pe<m)dire(`Il manquera ${covWord(c)} ${rgJr(s,dj)}`)}}
    X.btn=n?`Enregistrer l’absence et ${n>1?`les ${n} remplacements`:'le remplacement'}`:'Enregistrer l’absence';if(p.act)X.btn=X.btn.replace('l’absence',`« ${mt} »`);X.dit=`${nn} : ${mt}${n?`, ${plur(n,'activité confiée','activités confiées')}`:''}`}
  if(k==='act'){const code=PH.code||p.code;let n=0;const T=p.tous?agAt(H[0][0]):P;p.P=T;for(const a of T)for(const [s,dj] of H){const e=eff(a.id,s,dj),x={a,s,dj,av:e.ab?[]:e.x.map(y=>y.code),code};
      if(offH(code,dj)){if(p.mo||H.every(z=>offH(code,z[1])))dire(offTxt(code,dj));continue}if(ko(a,s,dj,e))continue;if(e.ab||e.pI){dire(`${a.nom} : ${(e.x[0]?.code||pIl(e)).toLowerCase()} ${rgJr(s,dj)}, activité pas inscrite`);continue}
      if(e.x.some(y=>y.code===code)){dire(`${a.nom} a déjà ${code} ${rgJr(s,dj)}`);continue}if(!canDo(a.id,code,s)){dire(`${code} n’est pas attribué à ${a.nom}`);continue}
      if(!recoit(a.id,s,dj,code,p.inf,p.h))continue;const w=cel(a.id,s,dj);if(p.l)w.cell.l=p.l===a.lieu&&!pat(a,s,dj)?'':p.l;const li=p.l||e.lieu;if(!fits(code,li))dire(`${misplTxt([code],li)}, et ${a.nom} est ${String(li).toUpperCase()==='TAD'?'en télétravail':'à la CDM'} ${rgJr(s,dj)}`);x.ap=w.cell.a.map(y=>y[0]);n++;X.L.push(x);X.msg.push({ag:a.id,t:rgMsgT(s,dj,code)+(p.inf?`, ${p.inf}`:'')})}
    X.btn=T.length>1?`Inscrire ${code} pour ${plur(new Set(X.L.map(x=>x.a.id)).size,'collègue','collègues')}`:n>1?`Inscrire ${code} (${plur(n,'demi-journée','demi-journées')})`:`Inscrire ${code}`;X.dit=`${p.tous?'Toute l’équipe':nn} : ${code}`}
  if(k==='lieu'){const T=p.tous?agAt(H[0][0]):P;p.P=T;for(const a of T)for(const [s,dj] of H){const e=eff(a.id,s,dj);if(ko(a,s,dj,e))continue;if(e.ab||e.pI){dire(`${a.nom} : ${(e.x[0]?.code||pIl(e)).toLowerCase()} ${rgJr(s,dj)}`);continue}if(String(e.lieu)===p.l){dire(`${a.nom} est déjà ${p.l==='TAD'?'en télétravail':p.l==='CDM'?'à la CDM':'à '+p.l} ${rgJr(s,dj)}`);continue}
      const w=cel(a.id,s,dj),bad=e.x.filter(y=>!fits(y.code,p.l)).map(y=>y.code);w.cell.l=p.l===a.lieu&&!pat(a,s,dj)?'':p.l;if(bad.length)dire(`${misplTxt(bad,p.l)} : prévu ${rgJr(s,dj)}`);X.L.push({a,s,dj,av:e.x.map(y=>y.code),l:p.l});X.msg.push({ag:a.id,t:`${rgJr(s,dj,1)} : ${p.l==='TAD'?'en télétravail':lieuNom(p.l)}`})}
    const R=tadRule();if(p.l==='TAD'&&R.w)for(const a of T)for(const m of new Set(X.L.filter(x=>x.a===a).map(x=>monday(x.s)))){const v=tadWeek(a,m)+X.L.filter(x=>x.a===a&&monday(x.s)===m).length/2;if(v>R.w)dire(`${a.nom} aurait ${nf(v)} j de télétravail la ${wkNom(m)} (maximum ${nf(R.w)})`)}
    X.btn=p.l==='TAD'?'Noter le télétravail':`Noter le lieu : ${p.l}`;X.dit=`${p.tous?'Toute l’équipe':nn} : ${p.l==='TAD'?'télétravail':p.l==='CDM'?'à la CDM':p.l}`}
  if(k==='ret'){const code=p.mot===null?PH.code||p.code:'';for(const a of P)for(const [s,dj] of H){const w=cel(a.id,s,dj),c=w.cell,O=c.a.filter(x=>p.mot?x[0]===p.mot:p.mot===''?info(x[0])?.abs:code?x[0]===code||p.codes.includes(x[0]):p.l?false:true);if(p.l&&!code&&c.l===p.l){c.l='';X.L.push({a,s,dj,ote:[p.l]});continue}if(!O.length)continue;c.a=c.a.filter(x=>!O.includes(x));X.L.push({a,s,dj,ote:O.map(x=>x[0]),inf:O[0][1]||''});X.msg.push({ag:a.id,t:`${rgJr(s,dj,1)} : ${O.map(x=>x[0]).join(' + ')}, c’est annulé`})}
    if(!X.L.length)X.bloc=`Rien à retirer : ${p.mot?`« ${p.mot} »`:code||'aucune activité'} n’est pas au planning de ${nn} à ce moment-là.`;X.btn='Retirer du planning';X.dit=`${nn} : ${[...new Set(X.L.flatMap(x=>x.ote))].join(' + ')} retiré`}
  if(k==='ech'){if(P.length!==2){X.bloc='Écris les deux prénoms : « … et … échangent lundi matin ».';return X}const [a,b]=P;for(const [s,dj] of H){const u=eff(a.id,s,dj),v=eff(b.id,s,dj);if(ko(a,s,dj,u)||ko(b,s,dj,v))continue;const z=u.ab||u.pI?[a,u]:v.ab||v.pI?[b,v]:null;if(z){dire(`${z[0].nom} : ${(z[1].x[0]?.code||pIl(z[1])).toLowerCase()} ${rgJr(s,dj)}, rien à échanger`);continue}if(!u.x.length&&!v.x.length)continue;
      const no=[...u.x.filter(x=>!canDo(b.id,x.code,s)).map(x=>`${x.code} n’est pas attribué à ${b.nom}`),...v.x.filter(x=>!canDo(a.id,x.code,s)).map(x=>`${x.code} n’est pas attribué à ${a.nom}`)];if(no.length){no.forEach(dire);continue}
      for(const [x,q,e] of [...u.x.map(x=>[x,b,v]),...v.x.map(x=>[x,a,u])])if(!fits(x.code,e.lieu))dire(`${misplTxt([x.code],e.lieu)}, et ${q.nom} est ${e.lieu==='TAD'?'en télétravail':'à la CDM'} ${rgJr(s,dj)}`);
      const w=cel(a.id,s,dj),y=cel(b.id,s,dj),t=w.cell.a;w.cell.a=y.cell.a;y.cell.a=t;const ca=u.x.map(x=>x.code),cb=v.x.map(x=>x.code),T=(q,r,de)=>X.msg.push({ag:q.id,t:`${rgJr(s,dj,1)} : ${r.length?etL(r):'rien'} au lieu de ${de.length?etL(de):'rien'}, échange avec ${pren(q===a?b:a)}`});X.L.push({a,s,dj,av:ca,ap:cb,cx:b});T(a,cb,ca);T(b,ca,cb)}
    if(!X.L.length&&!X.no.length)X.bloc=`${nn} n’ont aucune activité à ce moment-là.`;X.btn='Enregistrer l’échange';X.dit=`${nn} échangent leurs activités`}
  if(k==='rem'){const [q,a]=P;for(const [s,dj] of H){const e=eff(a.id,s,dj),v=eff(q.id,s,dj);if(e.ab||!e.x.length)continue;if(ko(q,s,dj,v))continue;if(v.ab||v.pI){dire(`${q.nom} : ${(v.x[0]?.code||pIl(v)).toLowerCase()} ${rgJr(s,dj)}`);continue}
      for(const x of e.x){if(p.code&&x.code!==p.code&&p.codes.length&&!p.codes.includes(x.code))continue;if(!canDo(q.id,x.code,s)){dire(`${x.code} n’est pas attribué à ${q.nom}`);continue}if(!fits(x.code,v.lieu))dire(`${misplTxt([x.code],v.lieu)}, et ${q.nom} est ${v.lieu==='TAD'?'en télétravail':'à la CDM'} ${rgJr(s,dj)}`);if(!recoit(q.id,s,dj,x.code,(x.info?x.info+' · ':'')+'remplace '+a.nom,x.h))continue;
        const w=cel(a.id,s,dj);w.cell.a=w.cell.a.filter(y=>y[0]!==x.code);X.L.push({a:q,s,dj,code:x.code,de:a});X.msg.push({ag:q.id,t:rgMsgT(s,dj,x.code,a.id)},{ag:a.id,t:`${rgJr(s,dj,1)} : ${x.code} est repris par ${pren(q)}`})}}
    if(!X.L.length&&!X.no.length)X.bloc=`${a.nom} n’a aucune activité à ce moment-là.`;X.btn='Enregistrer le remplacement';X.dit=`${q.nom} remplace ${a.nom}`}
  X.W=[...C.values()].filter(w=>JSON.stringify(w.cell)!==w.av).map(w=>({ag:w.ag,s:w.s,dj:w.dj,cell:w.cell.a.length||w.cell.l||w.cell.x?w.cell:null}));return X}
/* une formation prend la place de ce qui était prévu, comme une absence */
const phForm=c=>c===DT.formation.v()||info(c)?.fam==='Formation & observation';
/* une question : la réponse, tout de suite */
function phRep(p){const G=[],{H,sub,code}=p,K=H.slice(0,10);for(const [s,dj] of K){if(PUBH&&s>PUBH){G.push({s,dj,L:[],v:'Le planning n’est pas encore publié à cette date.'});continue}
    const E=agAt(s).map(a=>({a,e:eff(a.id,s,dj)})).filter(x=>!x.e.hp),on=x=>!x.e.ab&&!x.e.pI,t=x=>x.e.lieu==='TAD'?'TAD':'';let L=[],v='';
    if(sub==='libre'){L=E.filter(x=>on(x)&&!x.e.x.length).map(x=>[x.a,t(x)]);const B=E.filter(x=>on(x)&&x.e.x.length&&x.e.x.every(y=>isBO(y.code)));v='Personne n’est libre.';if(B.length){G.push({s,dj,L,v,B:B.map(x=>[x.a,t(x)])});continue}}
    if(sub==='peut'){const c=PH.code||code;if(offH(c,dj)){if(H.length<2||p.mo)G.push({s,dj,L:[],v:offTxt(c,dj)+'.'});continue}L=gapCands(s,dj,'code:'+c,c).map(x=>[AG[x.id],[x.bo?'en back-office':'libre',x.tad?'TAD':'',x.dem?'absence demandée':''].filter(Boolean).join(', '),canW?`${AG[x.id].nom} ${c} ${fmt(s,{day:'numeric',month:'numeric',year:'numeric'})} ${dj==='M'?'matin':'après-midi'}`:'']);v='Personne de libre qui peut la faire.'}
    if(sub==='fait'){L=E.filter(x=>x.e.x.some(y=>y.code===code)).map(x=>[x.a,t(x)]);v='Personne.'}
    if(sub==='abs'){L=E.filter(x=>x.e.ab||x.e.pI).map(x=>[x.a,x.e.x[0]?.code||pIl(x.e)]).filter(x=>!p.mot||x[1]===p.mot);v='Personne.'}
    if(sub==='lieu'){L=E.filter(x=>on(x)&&String(x.e.lieu)===p.l).map(x=>[x.a,'']);v='Personne.'}
    if(sub==='la'){L=E.filter(on).map(x=>[x.a,t(x)]);v='Personne.'}
    G.push({s,dj,L,v})}
  return G}
const phTi=p=>({libre:'Qui est libre',peut:`Qui peut faire ${PH.code||p.code}`,fait:`Qui fait ${p.code}`,abs:p.mot?`${p.mot} : qui`:'Qui est absent',lieu:p.l==='TAD'?'Qui est en télétravail':p.l==='CDM'?'Qui est au bureau':`Qui est à ${p.l}`,la:'Qui est là'})[p.sub];
/* des exemples avec les prénoms de l'équipe : les toucher les écrit */
function phEx(){const me=myAgent(),D=workFrom(addD(TODAY,1),3),L=agAt(D[0]||TODAY).filter(a=>a!==me).map(pren),n=i=>L[i%L.length],c=covKeys().map(k=>gapCodes(k,'M')[0]).find(Boolean)||'',jr=i=>D[i]===addD(TODAY,1)?'demain':D[i]?fmt(D[i],{weekday:'long'}):'demain';if(L.length<4)return [];
  return canW?[[`Untel malade ${jr(0)}`,'note l’absence et propose qui reprend'],...(c?[[`${n(2)} ${c} ${jr(1)} matin`,'inscrit l’activité']]:[]),[`qui est libre ${jr(2)} après-midi`,'donne les noms'],[`${n(0)} et ${n(3)} échangent ${jr(1)}`,'prépare l’échange']]:[[`qui est là ${jr(0)}`,'donne les noms'],...(c?[[`qui fait ${c} ${jr(1)}`,'donne les noms']]:[]),[`${n(1)} ${jr(1)}`,'montre ses activités'],...(me?[[`congé ${jr(2)}`,'prépare ta demande']]:[])]}
const phExH=(t='Écris ce qui change, comme tu le dirais')=>{const E=phEx();return E.length?`<div class="phe"><h4>${t}</h4>${E.map(([x,s])=>`<button type="button" data-phx="${esc(x)}">« ${esc(x)} »<small>${s}</small></button>`).join('')}</div>`:''};
const phCh=(c,i)=>info(c)?`<span class="chip${i||''}" style="${bgs(c)}">${esc(c)}</span>`:`<span class="lieu" style="background:${lieuBg(c)}">${lieuIco(c)}${esc(c)}</span>`;
function phHtml(p){const F=PH.fait,B=(k,t,c='',x='')=>`<button type="button" class="btn ${c}" data-ph="${k}" ${x}>${t}</button>`;
  if(F){const m=rgMsgs(F.id).length;return `<div class="rxh ok" role="status">${svg(IC.check,22)}<p><b>C’est enregistré</b><span>${esc(F.t)} · ${esc(F.q)}</span></p></div><div class="phb">${m?B('prev',m>1?`Prévenir ${m} collègues`:'Prévenir '+esc(pren(AG[rgMsgs(F.id)[0].ag])),'pri'):''}${B('autre','Écrire autre chose',m?'':'pri')}${B('annule',svg(IC.undo,16)+' Annuler')}</div>`}
  const P=p.P,moment=(s,dj,un)=>`<span class="drq">${dji(dj,15)}<span>${un?'':esc(capF(rgJr(s,'')))+' '}<small>${capF(djT(dj))}</small></span></span>`,un=new Set(p.H.map(h=>h[0])).size<2;
  if(p.k==='rep')return `<h4>J’ai compris</h4><p class="phw">Tu voudrais une répétition. Une phrase inscrit des jours précis ; pour une activité ou un lieu qui revient, passe par la semaine type ou la copie de semaine.</p><div class="phb">${B('sem','Ouvrir la grille','pri')}</div>`;
  if(p.doute)return `<h4>${esc(capF(p.doute.q))} : de qui s’agit-il ?</h4><div class="phc">${p.doute.L.map(a=>B('nom',av(a.id,'s')+esc(a.nom),'sm',`data-n="${esc(p.doute.q)}" data-v="${esc(a.nom)}"`)).join('')}</div>`;
  const X=p.k==='voir'||p.k==='qui'||p.k==='dem'?null:phPlan(p);
  if(X&&!p.P.length&&!p.tous&&p.k==='abs')return `<h4>${p.non[0]==='untel'?'Qui ?':`Je ne reconnais pas « ${esc(p.non[0])} » : qui est-ce ?`}</h4><div class="phc">${agAt(p.H[0]?.[0]||TODAY).map(a=>B('nom',av(a.id,'s')+esc(a.nom),'sm',`data-n="${esc(p.non[0])}" data-v="${esc(a.nom)}"`)).join('')}</div>`;
  /* ce qui est compris */
  const mt=PH.mot||p.mot,co=PH.code||p.code,qd=phQd(p.H),quoi=p.k==='abs'?mt?`<span><i style="${bgs(mt)}"></i>${esc(mt)}</span>`:'':p.k==='act'||p.k==='ret'&&co&&p.mot===null||p.k==='qui'&&p.sub==='peut'?p.codes.length>1?`<label>${p.k==='ret'?'Retirer ':''}<select data-phs="code" aria-label="Activité">${p.codes.map(c=>`<option value="${esc(c)}" ${c===co?'selected':''}>${esc(c)}${info(c)?.lib&&info(c).lib!==c?' · '+esc(info(c).lib):''}</option>`).join('')}</select></label>`:`<span>${p.k==='ret'?'Retirer ':''}${phCh(co)}</span>`:p.k==='ret'?`<span>Retirer ${esc(p.mot||(p.mot===''?'l’absence':p.l||'les activités'))}</span>`:p.k==='lieu'?`<span>${phCh(p.l)}</span>`:p.k==='ech'?'<span>Échange</span>':p.k==='rem'?'<span>Remplacement</span>':p.k==='dem'?`<span>${esc(dqNom(p.ty))}</span>`:p.k==='qui'?`<span>${esc(phTi(p))}</span>`:'';
  const qui=p.tous&&p.k!=='qui'?`<span>Toute l’équipe</span>`:P.length>4?`<span>${plur(P.length,'collègue','collègues')}</span>`:P.map(a=>`<span>${av(a.id,'s')}${esc(a.nom)}</span>`).join('');
  let o=`<h4>J’ai compris</h4><div class="phu">${qui}${quoi}${p.l&&p.k==='act'?`<span>${phCh(p.l)}</span>`:''}${p.h?`<span>${esc(hTxt(p.h.split('-')))}</span>`:''}${p.inf?`<span>${esc(p.inf)}</span>`:''}${X?.quand||!qd?'':`<span>${esc(qd)}</span>`}</div>`;
  if(p.non.length)o+=`<p class="phw wa">${svg(IC.alert,16)}<span>Pas compris : ${p.non.map(x=>`« ${esc(x)} »`).join(', ')}. Vérifie que la suite correspond à ce que tu veux.</span></p>`;
  if(p.k==='dem')return o+(p.H.length?`<div class="phb">${B('dem','Préparer ma demande','pri')}<span class="muted">Tu la relis avant de l’envoyer.</span></div>`:`<p class="phw">Aucun jour de travail à ces dates.</p>`);
  if(p.k==='qui'){if(!p.H.length)return o+'<p class="phw">Aucun jour de travail à ces dates.</p>';const G=phRep(p);const pn=([a,s,x])=>x?`<button type="button" class="phn" data-phx="${esc(x)}" title="Lui confier">${av(a.id,'s')}<b>${esc(a.nom)}</b>${s?`<small>${esc(s)}</small>`:''}</button>`:`<span class="phn">${av(a.id,'s')}<b>${esc(a.nom)}</b>${s?`<small>${esc(s)}</small>`:''}</span>`;return o+`<ul class="phl phq">${G.map(g=>`<li>${moment(g.s,g.dj,un)}<div>${g.L.map(pn).join('')||`<em>${esc(g.v||'')}</em>`}${g.B?`<span class="phcx"><small>En back-office :</small>${g.B.map(pn).join('')}</span>`:''}</div></li>`).join('')}</ul>${p.H.length>10?'<p class="phw">Seuls les cinq premiers jours sont affichés.</p>':''}${p.sub==='peut'&&canW&&G.some(g=>g.L.length)?'<p class="phw">Touche un prénom pour lui confier l’activité : tu confirmes à l’étape suivante.</p>':''}<div class="phb">${B('jour','Voir l’équipe ce jour-là')}</div>`}
  if(p.k==='voir'){const K=p.H.slice(0,10);return o+(p.lect?'<p class="phw">Tu peux consulter le planning des collègues, pas le modifier.</p>':'')+(K.length?`<ul class="phl">${P.flatMap(a=>K.map(([s,dj])=>{const e=eff(a.id,s,dj);return `<li>${moment(s,dj,un)}<div>${P.length>1?`<b>${esc(a.nom)}</b>`:''}${PUBH&&s>PUBH?'<em>pas encore publié</em>':e.x.length?hSort(e.x,dj).map(y=>phCh(y.x?.code||y.code)).join(''):`<em>${esc(e.pI?pIl(e):'rien d’encodé')}</em>`}${!e.ab&&e.lieu==='TAD'?phCh('TAD'):''}</div></li>`})).join('')}</ul>`:'<p class="phw">Aucun jour de travail à ces dates.</p>')+`<div class="phb">${P.length===1?B('agenda',`Ouvrir l’agenda de ${esc(pren(P[0]))}`):B('jour','Voir l’équipe ce jour-là')}</div>`}
  if(X.quand){const D=workFrom(TODAY,5);return o+`<h4>Quand ?</h4><div class="phc">${D.map(s=>B('fin',esc(s===TODAY?'Aujourd’hui':s===addD(TODAY,1)?'Demain':capF(fmt(s,{weekday:'long',day:'numeric'}))),'sm',`data-v="${esc(s===TODAY?'aujourd’hui':s===addD(TODAY,1)?'demain':'le '+jUn(fmt(s,{day:'numeric',month:'long'})))}"`)).join('')}</div><p class="phw">Ou continue ta phrase : « jeudi matin », « le 12 janvier », « du 4 au 8 janvier ».</p>`}
  if(X.motif)return o+`<h4>Quel motif ?</h4><div class="phc">${remAbs().map(x=>B('mot',`<i style="${bgs(x.nom)}"></i>${esc(x.nom)}`,'sm',`data-v="${esc(x.nom)}"`)).join('')}</div>`;
  if(X.bloc)return o+`<p class="phw wa">${svg(IC.alert,16)}<span>${esc(X.bloc)}</span></p>`;
  const N=X.L.length,V=p.k==='abs'?X.L:X.L.slice(0,14),ch=L=>L.length?L.map(c=>phCh(c)).join(''):'<em>rien</em>',nom=x=>p.P.length>1||p.tous?`<b>${esc(x.a.nom)}</b>`:'';
  if(p.k==='abs'){if(N)o+=`<h4>${P.length>1?'Leurs':'Ses'} activités, et qui peut les reprendre</h4><ul class="drep phr">${V.map(x=>`<li>${moment(x.s,x.dj,un)}<span>${nom(x)}${phCh(x.code)}</span>${x.s<TODAY&&!x.rep?'<em>déjà passé</em>':`<select data-phs="${esc(x.z)}" aria-label="${esc(`Qui reprend ${x.code} ${rgJr(x.s,x.dj,1)} ?`)}">${repOpt({s:x.s,dj:x.dj,code:x.code},x.L,x.rep,x.no,x.a.id)}</select>`}</li>`).join('')}</ul>`;else if(X.W.length)o+=`<p class="phw">${svg(IC.check,16)}<span>Aucune activité prévue à ce moment-là : rien à remplacer.</span></p>`}
  else if(N)o+=`<ul class="phl">${V.map(x=>`<li>${moment(x.s,x.dj,un)}<div>${x.ote?`${nom(x)}<s>${ch(x.ote)}</s>${/^Prévu : /.test(x.inf||'')?`<small>${esc(x.inf.toLowerCase().replace('prévu : ','avant : ').replace(/^avant : .*/,'avant : '+x.inf.slice(8)))}</small>`:''}`:x.de?`${phCh(x.code)}<small>de ${esc(x.de.nom)} à ${esc(x.a.nom)}</small>`:x.l?`${nom(x)}${ch(x.av)}<small>en</small>${phCh(x.l)}`:x.cx?`<span class="phcx"><b>${esc(x.a.nom)}</b><small>prend</small>${ch(x.ap)}</span><span class="phcx"><b>${esc(x.cx.nom)}</b><small>prend</small>${ch(x.av)}</span>`:`${nom(x)}${x.ap.filter(c=>c!==x.code).map(c=>phCh(c)).join('')}${phCh(x.code,' phnv')}${x.av.length&&x.ap.length===1?`<small>à la place de ${esc(x.av.join(' + '))}</small>`:''}`}</div></li>`).join('')}</ul>${N>14?`<p class="phw">… et ${plur(N-14,'autre ligne','autres lignes')}.</p>`:''}`;
  o+=X.no.slice(0,6).map(w=>`<p class="phw no">${esc(capF(w))}.</p>`).join('')+(X.no.length>6?`<p class="phw no">… et ${plur(X.no.length-6,'autre remarque','autres remarques')}.</p>`:'');
  return o+(X.W.length?`<div class="phb">${B('ok',PH.busy?'Enregistrement…':esc(X.btn),'pri',PH.busy?'disabled':'')}<span class="muted phk">ou touche <kbd>Entrée</kbd></span></div>`:X.no.length?'':'<p class="phw">Rien à changer.</p>')}
function phDraw(){const b=$('#phBox'),d=$('#qsDlg');if(!b)return;const p=PH.p,f=b.contains(document.activeElement)?document.activeElement:null,k=f&&(f.dataset.phs?`[data-phs="${CSS.escape(f.dataset.phs)}"]`:f.dataset.ph?`[data-ph="${f.dataset.ph}"]`:'');b.innerHTML=PH.fait||p?phHtml(p):'';b.hidden=!b.innerHTML;d.classList.toggle('phs',!b.hidden);if(k)b.querySelector(k)?.focus({preventScroll:true});$('.qsh').innerHTML=b.hidden?'<span class="qshk">↑ ↓ pour choisir · Entrée pour ouvrir</span>':PH.fait?'Tu peux encore annuler.':['qui','voir'].includes(p.k)?'':'Rien n’est enregistré avant ta confirmation.'}
/* relire la phrase à chaque frappe ; les choix faits à la main repartent de zéro */
function phMaj(q){PH.fait=null;PH.rep={};PH.code=PH.mot='';try{PH.p=q.trim()?phLit(q):null}catch(e){PH.p=null;console.error(e)}try{phDraw()}catch(e){PH.p=null;phDraw();console.error(e)}return !!PH.p}
function phEcrit(v){const i=$('#qsIn');i.value=v;qsI=0;qsRender();i.focus()}
async function phOk(){const p=PH.p,X=p&&!PH.fait&&!PH.busy?phPlan(p):null;if(!X||X.bloc||X.quand||X.motif||!X.W.length)return;PH.busy=true;phDraw();
  try{const x=await rgDo({q:X.q,t:X.dit,msg:X.msg},()=>demWrite(X.W));PH.fait={id:x.id,t:X.dit,q:X.q}}catch(e){flash('Pas enregistré : '+(e?.message||e),true)}
  PH.busy=false;phDraw();if(route==='atraiter')render(true);$('#phBox .btn.pri')?.focus()}
document.addEventListener('click',async e=>{const x=e.target.closest('[data-phx]');if(x)return phEcrit(x.dataset.phx);const b=e.target.closest('[data-ph]');if(!b)return;const k=b.dataset.ph,p=PH.p,F=PH.fait,d=$('#qsDlg'),v=b.dataset.v||'';
  if(k==='ouvre')return qsOpen();if(k==='ok')return phOk();if(k==='autre')return phEcrit('');if(k==='prev'){d.close();return rgPrev(F.id)}if(k==='annule'){if(await rgAnnule(F.id)){PH.fait=null;phDraw();$('#qsIn').focus()}return}
  if(k==='mot'){PH.mot=v;phDraw();return $('#phBox [data-ph="ok"]')?.focus()}if(k==='fin')return phEcrit($('#qsIn').value.trim()+' '+v);
  if(k==='nom'){const q=$('#qsIn').value,W=q.split(/(\s+|’|'|-)/),i=W.findIndex(w=>phNet(w).trim()===b.dataset.n);if(i>=0)W[i]=v;return phEcrit(i>=0?W.join(''):v+' '+q)}
  d.close();if(k==='dem'){const f=dqF(),H=p.H,J=new Set(H.map(h=>h[1]));Object.assign(f,{t:p.ty,d1:H[0][0],d2:H[H.length-1][0],dj:J.size>1?'J':[...J][0],p:0,m:H[0][0].slice(0,7)});location.hash='demandes';return render(true)}
  if(k==='sem')return gridEdit(p.H[0]?.[0]||TODAY);if(k==='jour'){ui.day=p.H[0]?.[0]||TODAY;ui.af='';location.hash='aujourdhui';return render(true)}if(k==='agenda'){ui.ag.id=p.P[0].id;if(p.H[0]){ui.day=p.H[0][0];agDate(ui.day)}location.hash='agenda';return render(true)}});
document.addEventListener('change',e=>{const s=e.target.closest?.('[data-phs]');if(!s)return;if(s.dataset.phs==='code')PH.code=s.value;else PH.rep[s.dataset.phs]=s.value;phDraw()});
document.addEventListener('keydown',e=>{if(e.repeat&&e.key==='Enter'&&e.target.closest?.('#phBox'))e.preventDefault()},true);

function qsItems(q){const w=norm(q).split(/[^a-z0-9]+/).filter(Boolean),R=[];
  const hit=t=>w.length&&w.every(x=>norm(t).split(/[^a-z0-9]+/).some(y=>y.startsWith(x)));
  const d=qsDate(q);if(d&&!isNaN(pd(d))){R.push({ico:ICO.aujourdhui,t:fmt(d,{weekday:'long',day:'numeric',month:'long',year:'numeric'}),s:'Qui est là, à qui transférer',go:()=>{ui.day=d;ui.af='';location.hash='aujourdhui';render(true)}});
}
  for(const [t,k,go,v,ico] of QACT)if(v()&&(!w.length&&!q.trim()||hit(t+' '+k)))R.push({ico,t,s:'Que veux-tu faire ?',go});
  if(!w.length)return R;
  for(const a of agSur(yNow(),yNow()+1,+cfg.annee))if(hit(a.nom))R.push({ico:ICO.agenda,t:a.nom,s:'Agenda de l\'agent',go:()=>{ui.ag.id=a.id;location.hash='agenda';render(true)}});
  for(const [k,t] of ROUTES)if(visR(k)&&hit(t))R.push({ico:ICO[k],t,s:'Aller à la page',go:()=>{location.hash=k}});
  for(const c of [...(cfg.codes||[]).map(c=>({v:c.code,l:c.lib})),...(cfg.absences||[]).map(a=>({v:a.nom,l:'Absence'}))])if(hit(c.v+' '+c.l))R.push({chip:c.v,t:c.l,s:'Où dans l\'équipe cette semaine',go:()=>{ui.it={k:'code',v:c.v};location.hash='equipe';render(true)}});
  for(const l of cfg.lieux||[])if(hit(l.nom+' lieu'))R.push({lieu:l.nom,t:'Lieu '+l.nom,s:'Qui y est cette semaine',go:()=>{ui.it={k:'lieu',v:l.nom};location.hash='equipe';render(true)}});
  return R.slice(0,14)}
let QS=[],qsI=0;
function qsRender(){const q=$('#qsIn').value,ph=phMaj(q);QS=ph?[]:qsItems(q);qsI=Math.min(qsI,Math.max(0,QS.length-1));
  $('#qsRes').innerHTML=ph?'':(q.trim()?'':phExH())+(QS.length?QS.map((r,i)=>`<button type="button" class="qso${i===qsI?' on':''}" role="option" aria-selected="${i===qsI}" data-qs="${i}">${r.chip?`<span class="chip" style="${bgs(r.chip)}">${esc(r.chip)}</span>`:r.lieu?`<span class="lieu" style="background:${lieuBg(r.lieu)}">${lieuIco(r.lieu)}${esc(r.lieu)}</span>`:svg(r.ico,18)}<span class="qst"><b>${esc(r.t)}</b><small>${esc(r.s)}</small></span></button>`).join(''):`<p class="muted" style="padding:12px;margin:0">${q.trim()?'Aucun résultat.':'Écris ce que tu cherches : un geste, un nom, un code, un lieu ou une date.'}</p>`+(q.trim()?phExH('Tu peux aussi écrire'):''))}
function qsOpen(){if(!cfg||!loggedIn)return;const d=$('#qsDlg');if(d.open)return;$('#qsIn').value='';$('#qsIn').placeholder=narrow()?'Cherche, ou écris…':'Cherche, ou écris une phrase…';qsI=0;qsRender();d.showModal();$('#qsIn').focus()}
function qsGo(i){const r=QS[i];if(!r)return;$('#qsDlg').close();r.go()}
$('#qsBtn').addEventListener('click',qsOpen);
$('#qsIn').addEventListener('input',()=>{qsI=0;qsRender()});
$('#qsIn').addEventListener('keydown',e=>{if(e.key==='ArrowDown'){e.preventDefault();qsI=Math.min(QS.length-1,qsI+1);qsRender()}else if(e.key==='ArrowUp'){e.preventDefault();qsI=Math.max(0,qsI-1);qsRender()}else if(e.key==='Enter'){e.preventDefault();if(!PH.p)return qsGo(qsI);const b=$('#phBox [data-ph="ok"]')||$('#phBox button,#phBox select');if(b){b.focus();const k=$('#phBox .phk');if(k&&b.dataset.ph==='ok')k.innerHTML='<b><kbd>Entrée</kbd> encore une fois pour confirmer</b>'}}else if(e.key==='Escape'){e.preventDefault();$('#qsDlg').close()}});
$('#qsRes').addEventListener('click',e=>{const b=e.target.closest('[data-qs]');if(b)qsGo(+b.dataset.qs)});
$('#qsDlg').addEventListener('click',e=>{if(e.target.id==='qsDlg'||e.target.closest('#qsX'))$('#qsDlg').close()});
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
    const tt=fmt(s,{weekday:'long',day:'numeric',month:'long',year:'numeric'})+(FER[s]||opPart(s)?' — '+(FER[s]||opPart(s)):'')+(s===TODAY?' (aujourd\'hui)':'');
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
  const fld=o.mode==='r'?`<div class="dpf"><label>Du<input type="date" data-nodp data-dpi="a" value="${o.a}" ${mm}></label><label>Au<input type="date" data-nodp data-dpi="b" value="${o.b}" ${mm}></label>${o.vide?'<button type="button" class="btn sm" data-dpx="v">Effacer les dates</button>':''}</div>`
    :o.mode==='d'?`<div class="dpf one${o.vide?' vd':''}"><label>Date<input type="date" data-nodp data-dpi="a" value="${o.a}" ${mm}></label>${o.vide?'<button type="button" class="btn sm" data-dpx="v">Effacer la date</button>':''}</div>`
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
      if(t.dataset.dpx==='v'){d.close();o.apply('');return}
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
    dpOpen({mode:'r',a:s.value,b:e.value,min:s.min||e.min||'',max:e.max||s.max||'',anchor:i,title:i.dataset.dpt,vide:s.dataset.opt!==undefined&&!!(s.value||e.value),apply:(a,b)=>{dpPut(s,ss,a);dpPut(e,se,b||'')}});
    if(i===e&&s.value&&!e.value){/* rien */}return}
  const sel=dpSelOf(i);
  dpOpen({mode:i.dataset.dpm==='w'?'w':'d',a:i.value,min:i.min||'',max:i.max||'',anchor:i,title:i.dataset.dpt,vide:i.dataset.opt!==undefined&&!!i.value,apply:a=>dpPut(i,sel,a)});
}
document.addEventListener('mousedown',e=>{const i=e.target.closest?.(DPS);if(i&&!i.disabled&&!i.readOnly)e.preventDefault()},true);
document.addEventListener('click',e=>{const i=e.target.closest?.(DPS);if(!i||i.disabled||i.readOnly)return;e.preventDefault();dpInput(i)},true);
document.addEventListener('keydown',e=>{const i=e.target;if(!i.matches?.(DPS))return;if(e.key===' '||e.key==='Enter'||e.key==='F4'||(e.altKey&&e.key==='ArrowDown')){e.preventDefault();e.stopPropagation();dpInput(i)}},true);
/* boutons de navigation ‹ [date] › */
function dnCfg(k){
  if(!cfg)return null;
  switch(k){
    case 'mj':return{mode:'d',a:ui.mj||defDay(),set:a=>{ui.mj=a;render(true)}};
    case 'day':return{mode:'d',a:ui.day,set:a=>{ui.day=a;render(true)}};
    case 'week':return{mode:'w',a:ui.week,set:a=>{ui.week=monday(a);ui.wday=null;render(true)}};
    case 'month':return{mode:'m',a:mStr(ui),set:a=>{mSet(ui,a);render(true)}};
    case 'pz':return PZ.scope==='d'?{mode:'d',a:ui.day,set:a=>{ui.day=a;ui.week=monday(a);render(true)}}:PZ.scope==='w'?{mode:'w',a:ui.week,set:a=>{ui.week=monday(a);render(true)}}:{mode:'m',a:mStr(ui),set:a=>{mSet(ui,a);render(true)}};
  }return null}
function dnb(k){
  const c=dnCfg(k);if(!c)return '';const a=c.mode==='w'?monday(c.a):c.a;
  /* l'année ne s'affiche que si ce n'est pas celle d'aujourd'hui */
  const b=addD(a,4),an=s=>yOf(s)===yNow()?{}:{year:'numeric'},l=c.mode==='d'?fmt(a,{weekday:'short',day:'numeric',month:'short',...an(a)}):c.mode==='w'?(a.slice(5,7)===b.slice(5,7)?`${+a.slice(8)} – ${fmt(b,{day:'numeric',month:'short',...an(b)})}`:`${fmt(a,{day:'numeric',month:'short'})} – ${fmt(b,{day:'numeric',month:'short',...(yOf(a)===yNow()?{}:an(b))})}`):`${MOIS[+a.slice(5,7)-1]} ${a.slice(0,4)}`;
  return `<button type="button" class="btn dnb" data-dnb="${k}" aria-haspopup="dialog" title="${c.mode==='w'?'Choisir une semaine':c.mode==='m'?'Choisir un mois':'Choisir une date'}">${svg(ICAL,16)}<span>${esc(l)}</span>${svg('<path d="M6 9l6 6 6-6"/>',14)}</button>`;
}
/* bouton « Aujourd'hui » à côté de chaque navigation ‹ [date] › */
const ajT='<span class="txl">Aujourd\'hui</span><span class="txc">Auj.</span>';
function dnTodayHTML(k){
  const c=dnCfg(k);if(!c)return '';const td=defDay();
  const cur=c.mode==='w'?monday(c.a):c.mode==='m'?c.a.slice(0,7):c.a,want=c.mode==='w'?monday(td):c.mode==='m'?td.slice(0,7):td;
  if(cur===want)return `<span class="dntd dnon">${svg('<path d="M5 12l5 5 9-10"/>',14)} ${ajT}</span>`;
  return `<button type="button" class="btn dntd dngo" data-dntd="${k}" title="Revenir à aujourd'hui (${esc(fmt(td,{weekday:'long',day:'numeric',month:'long'}))}) · touche T">${svg(ICAL,15)} ${ajT}</button>`}
function dnTodayMount(){document.querySelectorAll('.mainc .grp').forEach(g=>{const b=g.querySelector(':scope>[data-dnb]');if(!b)return;const html=dnTodayHTML(b.dataset.dnb),n=g.nextElementSibling,old=n?.classList.contains('dntd')?n:null;if(old&&old.dataset.sig===html)return;old?.remove();if(!html)return;const t=document.createElement('template');t.innerHTML=html;const el=t.content.firstElementChild;el.dataset.sig=html;g.after(el)})}
{const o=new MutationObserver(()=>{cancelAnimationFrame(dnTodayMount.r);dnTodayMount.r=requestAnimationFrame(dnTodayMount)});for(const i of ['view','phead'])o.observe(document.getElementById(i),{childList:true,subtree:true})}
document.addEventListener('click',e=>{const b=e.target.closest('[data-dntd]');if(!b)return;const c=dnCfg(b.dataset.dntd);if(!c)return;const td=defDay();c.set(c.mode==='m'?td.slice(0,8)+'01':td)});
document.addEventListener('click',e=>{const b=e.target.closest('[data-dnb]');if(!b)return;const c=dnCfg(b.dataset.dnb);if(!c)return;
  dpOpen({mode:c.mode,a:c.a,min:calMin(),max:calMax(),work:c.mode==='d',anchor:b,apply:a=>c.set(a)})});
/* ---------- raccourcis clavier ---------- */
function navStep(n){const v=$('.mainc');if(!v)return false;const b=v.querySelector(n<0?'[aria-label*="récédent" i]':'[aria-label*="uivant" i]');if(b&&!b.disabled){b.click();return true}return false}
function navToday(){const b=$('.mainc')?.querySelector('[data-dnb]');if(!b)return false;const c=dnCfg(b.dataset.dnb);if(!c)return false;c.set(c.mode==='m'?defDay().slice(0,8)+'01':defDay());return true}
document.addEventListener('keydown',e=>{
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();qsOpen();return}
  const t=e.target;if(t.closest?.('input,textarea,select,[contenteditable]')||document.querySelector('dialog[open]')||!loggedIn||!cfg)return;
  if(!$('#tour').hidden)return;
  if(e.key==='/'){e.preventDefault();qsOpen();return}
  if(e.key==='?'){$('#kbDlg').showModal();return}
  if(route==='encoder'&&canW){
    if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();pzUndo();return}
    if(e.ctrlKey||e.metaKey||e.altKey)return;
    if(/^[1-9]$/.test(e.key)){const c=favCodes()[+e.key-1];if(c){pzSetBrush({t:'code',code:c});pzMsg(PZ.brush?`${c} : touche les cases à remplir.`:'')}return}
    if(e.key==='Escape'&&PZ.brush){pzSetBrush(null);return}
    if(e.key==='0'||e.key.toLowerCase()==='g'){pzSetBrush({t:'erase'});pzMsg(PZ.brush?'Gomme : touche les cases à vider.':'');return}
    if(e.key.toLowerCase()==='a'||e.key.toLowerCase()==='r'){$(`[data-pzm="${e.key.toLowerCase()==='a'?'add':'rep'}"]`)?.click();return}}
  if(e.ctrlKey||e.metaKey||e.altKey)return;
  if(e.key==='ArrowLeft'&&navStep(-1))e.preventDefault();
  else if(e.key==='ArrowRight'&&navStep(1))e.preventDefault();
  else if(e.key.toLowerCase()==='t')navToday();
});
document.addEventListener('click',e=>{if(e.target.id==='kbClose')$('#kbDlg').close();if(e.target.closest('#aKb')){$('#kbDlg').showModal()}});
/* ---------- glisser du doigt (téléphone) ---------- */
let sw=null;
document.addEventListener('touchstart',e=>{if(!['majournee','aujourdhui','agenda'].includes(route)||e.touches.length!==1||e.target.closest('.wrap,input,select,dialog,#side'))return sw=null;sw={x:e.touches[0].clientX,y:e.touches[0].clientY,t:Date.now()}},{passive:true});
document.addEventListener('touchend',e=>{if(!sw)return;const dx=e.changedTouches[0].clientX-sw.x,dy=e.changedTouches[0].clientY-sw.y,dt=Date.now()-sw.t;sw=null;if(Math.abs(dx)>70&&Math.abs(dy)<50&&dt<700)navStep(dx<0?1:-1)},{passive:true});
/* ---------- barre du bas (téléphone) ---------- */
function bnav(rt){const it=[['majournee','Ma journée'],['aujourdhui',"Aujourd'hui"],['equipe','Agenda'],canA?['atraiter','À régler']:['demandes','Demandes']].filter(([k])=>k!=='majournee'&&k!=='demandes'||myAgent()),pg=PREF.home==='page'?it[0]=['mapage','Ma page']:0,R=rt==='agenda'||rt==='encoder'?'equipe':rt;
  $('#bnav').innerHTML=it.map(([k,t])=>`<a href="#${k}" ${k===R?'aria-current="page"':''}>${svg(ICO[k==='equipe'?'semaine':k],22)}<span>${t}</span></a>`).join('')+`<button type="button" data-bmenu>${svg('<path d="M4 7h16M4 12h16M4 17h16"/>',22)}<span>Menu</span></button>`}
document.addEventListener('click',e=>{if(e.target.closest('[data-bmenu]'))$('#burger').click()});
/* ---------- visite guidée ---------- */
function tourSteps(){const S=[
  {sel:'#nav [data-sec="journee"],#bnav a[href="#majournee"]',t:'Ma journée',x:'Les boutons « Que veux-tu faire ? » mènent droit au but. En dessous : ta journée.'},
  {sel:'#nav [data-sec="page"]',t:'Ma page',x:'Ta page à toi : choisis tes widgets et glisse-les où tu veux.'}];
  if(isVal())S.push({sel:'#nav [data-sec="traiter"]',t:'À régler',x:'Demandes, trous, remplaçants : une décision par ligne, avec une réponse déjà prête.'});
  S.push({sel:'#nav [data-sec="equipe"],#bnav a[href="#equipe"]',t:'L’équipe',x:'« Aujourd’hui » : qui est là et à qui transférer un appel. « Agenda » : la semaine de toute l’équipe, la tienne ou celle d’autres agents.'});
  if(canW)S.push({sel:'#nav [data-sec="planifier"]',t:'Planifier',x:'Remplacer quelqu’un, laisser l’assistant proposer, relire les changements. Pour encoder : « L’équipe », puis « Modifier ».'});
  S.push({sel:'#nav [data-sec="demandes"]',t:'Mes demandes',x:'Congé, télétravail, échange : demande ici et suis la réponse.'},
  {sel:'#qsBtn',t:'Chercher ou écrire une phrase',x:canW?'Écris ce qui change, comme tu le dirais : « Untel malade demain ». L’app prépare tout, tu confirmes.':'Un nom, une date, ou une question : « qui est là demain ? »'},
  {sel:'#howBtn',t:'Comment faire ?',x:'Sur chaque page, trois gestes expliqués.'},
  {sel:'#aChip,#bnav [data-bmenu]',t:'Ton compte',x:'Affichage, Outlook, mot de passe, espace DEMO et cette visite.'});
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
  document.querySelectorAll('[data-home]').forEach(x=>x.classList.toggle('on',(PREF.home||'cite')===x.dataset.home));
  const z=$('#zmV');if(z)z.textContent=Math.round((PREF.zm||1)*100)+' %'}
/* ---------- journal des modifications ---------- */
const JR={ok:null,rows:[],days:30,loading:false,err:''};
let SEEN=(()=>{try{return localStorage.getItem('cdm-seen')||''}catch{return ''}})();
const whoName=em=>{if(!em)return 'inconnu';if(em===me.email)return 'toi';const a=(cfg?.agents||[]).find(x=>x.email&&x.email.trim().toLowerCase()===em);if(a)return a.nom;const p=em.split('@')[0].split(/[._-]+/)[0]||em;return p.charAt(0).toUpperCase()+p.slice(1)};
const cellTxt=c=>{if(!c)return '';const x=acts(c);return (x.map(z=>z.code).join(' + ')||'')+(c.l?(x.length?' · ':'')+c.l:'')};
const cellHs=c=>acts(c).some(x=>x.h)?` <small class="muted">${esc(acts(c).filter(x=>x.h).map(x=>x.code+' '+(x.h==='-'?'sans heure':hCourt(x.h.split('-')))).join(', '))}</small>`:'';
const cellChips=c=>{if(!c||(!acts(c).length&&!c.l))return '<span class="muted">vide</span>';return grpX(acts(c)).map(g=>chipG(g)).join('')+(c.l?` <span class="lieu" style="background:${lieuBg(c.l)}">${lieuIco(c.l)}${esc(c.l)}</span>`:'')+cellHs(c)};
async function jrLoad(){if(!sb||JR.loading)return;JR.loading=true;
  const since=new Date(Date.now()-JR.days*864e5).toISOString();
  if(DEMO){JR.ok=true;JR.err='';JR.rows=[];JR.loading=false;return}
  try{const {data,error}=await sb.from('journal').select('*').gte('at',since).order('at',{ascending:false}).limit(3000);
    if(error)throw error;JR.ok=true;JR.err='';JR.rows=(data||[]).sort((a,b)=>a.at<b.at?1:-1)}
  catch(e){JR.ok=false;JR.err=e?.message||String(e)}
  JR.loading=false;chgIndex();if(['historique','majournee'].includes(route))body();else if(route==='mapage')pgMaj();else chgApply()}
let jrT=0;const jrSoon=()=>{clearTimeout(jrT);jrT=setTimeout(jrLoad,2500)};
/* changements depuis la dernière visite */
let CHG=new Map();
function chgIndex(){CHG=new Map();if(!JR.ok)return;const since=SEEN||new Date(Date.now()-7*864e5).toISOString();
  for(const r of JR.rows){if(r.at<=since||r.email===me.email)continue;
    for(const k in r.changes||{}){const s=r.mois+'-'+k.slice(0,2),dj=k[2],key=r.agent+'|'+s+'|'+dj;if(!CHG.has(key))CHG.set(key,{at:r.at,email:r.email,...r.changes[k],ag:r.agent,s,dj})}}}
function chgSeen(){SEEN=new Date().toISOString();try{localStorage.setItem('cdm-seen',SEEN)}catch{}chgIndex();if(route==='majournee'||route==='mapage')body();else{document.querySelectorAll('.chg').forEach(x=>x.classList.remove('chg'));$('#chgBar')?.remove()}}
function chgApply(){const b=$('#body');if(!b||!CHG.size||!['aujourdhui','equipe','agenda'].includes(route))return;
  let n=0;b.querySelectorAll('[data-ag][data-d][data-dj]').forEach(td=>{const c=CHG.get(td.dataset.ag+'|'+td.dataset.d+'|'+td.dataset.dj);if(c){td.classList.add('chg');td.title=`Modifié par ${whoName(c.email)} le ${new Date(c.at).toLocaleString('fr-BE',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})} (avant : ${cellTxt(c.o)||'vide'})`;n++}});
  b.querySelectorAll('[data-agc]').forEach(h=>{const c=CHG.get(h.dataset.agc);if(c){h.classList.add('chg');n++}});
  if(n&&!$('#chgBar')){const d=document.createElement('div');d.id='chgBar';d.className='chgbar';d.innerHTML=`<span class="chgdot"></span><span><b>${plur(n,'demi-journée modifiée','demi-journées modifiées')}</b> depuis ta dernière visite<span class="txl"> par des collègues (point orange)</span>.${canW?' <a href="#historique">Voir l\'historique</a>':''}</span><button type="button" class="btn" data-chgseen>J'ai vu</button>`;b.prepend(d)}}
document.addEventListener('click',e=>{if(e.target.closest('[data-chgseen]'))chgSeen()});
/* vue Historique */
ui.hi={ag:'',who:''};
V.historique=()=>{if(DEMO)return '<div class="empty">L\'historique n\'est pas tenu dans l\'espace DEMO : tes essais ne sont notés nulle part. Pour annuler un essai, utilise « Annuler » dans le mode « Modifier » de l\'agenda de l\'équipe, ou « Recommencer la démo » en haut.</div>';
  if(JR.ok===null){jrLoad();return '<div class="empty">Chargement de l\'historique…</div>'}
  if(JR.ok===false)return `<div class="note"><b>L'historique n'est pas encore activé.</b><br>${canA?'Dans Supabase → SQL Editor, exécute une fois le fichier <b>journal-setup.sql</b> (fourni avec l\'app), puis recharge la page.':'Demande à l\'administrateur de l\'activer.'}<br><small class="muted">${esc(JR.err)}</small></div>`;
  const F=ui.hi,rows=JR.rows.filter(r=>(!F.ag||r.agent===F.ag)&&(!F.who||r.email===F.who));
  if(!rows.length)return `<div class="empty">Aucune modification ${F.ag||F.who?'pour ce filtre ':''}sur les ${JR.days} derniers jours.</div>`;
  let h='',day='';
  for(const r of rows.slice(0,300)){const d=r.at.slice(0,10);if(d!==day){day=d;h+=`<h4 class="hid">${esc(capF(new Date(r.at).toLocaleDateString('fr-BE',{weekday:'long',day:'numeric',month:'long'})))}${canW?` <button type="button" class="hsday" data-hsday="${d}">Sélectionner ce jour</button>`:''}</h4>`}
    const K=Object.keys(r.changes||{}).sort(djOrd);const a=AG[r.agent];
    h+=`<div class="hie${HS.has(String(r.id))?' hsel':''}"><div class="hih">${canW?`<input type="checkbox" class="hsc" data-hsel="${r.id}" data-hday="${d}" ${HS.has(String(r.id))?'checked':''} aria-label="Sélectionner cette modification">`:''}<span class="hit2">${esc(new Date(r.at).toLocaleTimeString('fr-BE',{hour:'2-digit',minute:'2-digit'}))}</span>${a?av(a.id):''}<span class="hiw">${r.email===me.email?'<b>Tu</b> as modifié':`<b>${esc(whoName(r.email))}</b> a modifié`} le planning de <b>${esc(a?.nom||r.agent)}</b> <span class="muted">(${K.length} demi-journée${K.length>1?'s':''})</span></span>${canW?`<span class="hibt"><button type="button" class="btn sm" data-hrest="${r.id}" title="Remettre ces demi-journées comme avant ce changement">${svg(IC.undo,15)} Rétablir</button>${a&&a.id!==myAgent()?.id?`<button type="button" class="btn sm" data-htell="${r.id}" title="Préparer un message pour cette personne">${svg(IC.mail,15)} Prévenir</button>`:''}</span>`:''}</div>
    <ul>${K.slice(0,8).map(k=>{const c=r.changes[k],s=r.mois+'-'+k.slice(0,2);return `<li><span class="hidt">${esc(fmt(s,{weekday:'short',day:'numeric',month:'short'}))} ${k[2]==='M'?'matin':'après-midi'}</span><span class="chgo">${cellChips(c.o)}</span><span class="muted">→</span>${cellChips(c.n)}</li>`}).join('')}${K.length>8?`<li class="muted">… et ${K.length-8} autre(s)</li>`:''}</ul></div>`}
  const shown=rows.slice(0,300).map(r=>String(r.id)),nSel=shown.filter(i=>HS.has(i)).length;
  return `<p class="muted hint">Chaque enregistrement du planning est noté ici : qui, quand, avant → après. « Rétablir » remet les demi-journées comme avant, si personne ne les a modifiées depuis.${canW?' Pour annuler plusieurs modifications d\'un coup (des essais, par exemple), coche-les puis « Rétablir la sélection ».':''}</p>
  ${canW?`<div class="hsbar${nSel?' on':''}"><span>${nSel?`<b>${nSel}</b> modification${nSel>1?'s':''} sélectionnée${nSel>1?'s':''}`:'Aucune modification sélectionnée'}</span><button type="button" class="btn sm" data-hsall>Tout sélectionner (${shown.length})</button>${nSel?`<button type="button" class="btn sm" data-hsnone>Tout désélectionner</button><button type="button" class="btn sm pri" data-hsgo>${svg(IC.undo,15)} Rétablir la sélection</button>`:''}</div>`:''}${h}${rows.length>300?'<p class="muted">Seules les 300 dernières modifications sont affichées : filtre par agent ou par personne.</p>':''}`;
};
V.historique.ctl=()=>{const who=[...new Set(JR.rows.map(r=>r.email))].filter(Boolean);
  return `<label>Agent<select id="hiAg"><option value="">Tous</option>${agents(true).map(a=>`<option value="${esc(a.id)}" ${ui.hi.ag===a.id?'selected':''}>${esc(a.nom)}</option>`).join('')}</select></label>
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

document.addEventListener('click',e=>{const b=e.target.closest('[data-htell]');if(!b||!canW)return;const r=JR.rows.find(x=>String(x.id)===b.dataset.htell);if(!r)return;
  msgOpen(r.agent,`${plur(Object.keys(r.changes||{}).length,'demi-journée modifiée','demi-journées modifiées')}.`,'ton planning a changé :\n\n'+msgChg(r))});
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
   <div class="hrb"><button type="button" class="btn" value="0">Annuler</button><button type="button" class="btn pri" value="1">Rétablir ${tot} demi-journée${tot>1?'s':''}</button></div>`;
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
  const sync=()=>{const n=boxes.filter(x=>x.checked).length;go.disabled=!n;go.textContent=n?`Rétablir ${n} demi-journée${n>1?'s':''}`:'Rien de coché';if(all){all.checked=n===boxes.length;all.indeterminate=n>0&&n<boxes.length}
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
/* d2 vide = un seul jour ; p = 1 : le premier jour vient d'être touché dans le calendrier, le suivant touché sera le dernier ; man = les choix faits à la main ; m = mois du calendrier */
const REM={ag:'',d1:'',m1:'M',d2:'',m2:'A',mot:'',keep:true,rows:[],sel:{},man:{},done:null,undo:null,txt:'',m:'',att:0,get p(){return this.att&&this.d1&&!this.d2?1:0}};
const remFin=()=>REM.d2||REM.d1;
const isBO=c=>info(c)?.fam==='Back-office & divers';
const noRepl=c=>['Back-office & divers','Réunions','Formation & observation'].includes(info(c)?.fam);
function remHalves(){const L=[],z=remFin();if(!REM.d1||z>addD(REM.d1,370))return L;
  for(let s=REM.d1;s<=z;s=addD(s,1)){if(!isWork(s))continue;for(const dj of ['M','A']){
    if(s===REM.d1&&REM.m1==='A'&&dj==='M')continue;if(s===z&&REM.m2==='M'&&dj==='A')continue;if(REM.ag&&eff(REM.ag,s,dj).cg)continue;L.push({s,dj})}}return L}
let HAB=null;/* combien de fois il l'a faite l'année de cette date */
function habit(code,ag,s){const y=yOf(s||TODAY);if(!HAB)HAB={};if(!HAB[y]){const H=HAB[y]={};for(const e of entY(y)){if(e.abs)continue;(H[e.code]=H[e.code]||{})[e.ag]=(H[e.code][e.ag]||0)+1}}return HAB[y][code]?.[ag]||0}
function remCands(s,dj,code,load,cnt={}){const L=[];
  for(const a of agAt(s)){if(a.id===REM.ag||!canDo(a.id,code,s))continue;const e=eff(a.id,s,dj);if(e.ab||e.pI)continue;
    const n=load[a.id+s+dj]||0,bo=e.x.length&&e.x.every(x=>isBO(x.code));
    const st=n?'pris':!e.x.length?'libre':bo?'bo':'occ';
    L.push({a,e,st,h:habit(code,a.id,s),k:cnt[a.id]||0,tadW:!fits(code,e.lieu)})}
  const rk={libre:0,bo:1,pris:2,occ:3};
  return L.sort((x,y)=>rk[x.st]-rk[y.st]||x.tadW-y.tadW||(y.h>0)-(x.h>0)||x.k-y.k||y.h-x.h||x.a.nom.localeCompare(y.a.nom,'fr'))}
function remBuild(){HAB=null;REM.rows=[];REM.sel={};const load={},cnt={};if(!REM.ag||!REM.d1)return;
  for(const {s,dj} of remHalves()){const e=eff(REM.ag,s,dj);if(e.ab)continue;
    e.x.forEach((x,i)=>{const id=`${s}|${dj}|${i}`,c=remCands(s,dj,x.code,load,cnt),ok=c.filter(z=>(z.st==='libre'||z.st==='bo')&&!z.tadW),m=REM.man[id+'|'+x.code],
        v=m!==undefined&&(!m||c.some(z=>z.a.id===m))?m:noRepl(x.code)?'':ok[0]?.a.id||'';
      REM.rows.push({id,s,dj,x,lieu:e.lieu,cands:c,top:noRepl(x.code)?[]:ok.slice(0,3).map(z=>z.a.id)});
      REM.sel[id]=v;if(v){load[v+s+dj]=1;cnt[v]=(cnt[v]||0)+1}})}}
/* où en est ce collègue à ce moment-là : [en clair, utilisable tel quel] */
function remOu(r,z){const d=REM.rows.filter(o=>o!==r&&o.s===r.s&&o.dj===r.dj&&REM.sel[o.id]===z.a.id).map(o=>o.x.code),C=[...new Set(z.e.x.map(x=>x.code))];
  return [d.length?'reprend déjà '+d.join(' + '):!C.length?'libre':C.every(isBO)?'laisse le back-office':'a déjà '+C.join(' + '),String(z.e.lieu).toUpperCase()==='TAD'?'en télétravail':z.tadW?'à la CDM':''].filter(Boolean).join(' · ')}
/* la période en toutes lettres, avec le moment du premier et du dernier jour */
function remQuand(){const z=remFin();if(z===REM.d1)return dqQuand({d1:z,d2:z,dj:REM.m1===REM.m2?REM.m1:'J'});
  const o={weekday:'long',day:'numeric'},l={...o,month:'long',year:'numeric'},c=REM.d1.slice(0,7)===z.slice(0,7)?o:yOf(REM.d1)===yOf(z)?{...o,month:'long'}:l;
  return `Du ${jUn(fmt(REM.d1,c))}${REM.m1==='A'?' après-midi':''} au ${jUn(fmt(z,l))}${REM.m2==='M'?', à midi':''}`}
/* raccourcis : aujourd'hui, le prochain jour ouvré, le reste de cette semaine */
function remRac(){const L=[],on=isWork(TODAY),n=workFrom(addD(TODAY,1),1)[0],d=on?TODAY:n;if(on)L.push(['Aujourd’hui',TODAY,'']);
  if(n)L.push([n===addD(TODAY,1)?'Demain':capF(fmt(n,{weekday:'long',day:'numeric'})),n,'']);
  if(d&&monday(d)===monday(TODAY)){const v=remSem(d)?.[1];if(v>d)L.push(['Jusqu’à '+fmt(v,{weekday:'long'}),d,v])}return L}
/* une semaine entière : [premier jour ouvré, dernier] ; remSa(v) = celle qui suit (ou précède) la semaine choisie, à partir de la semaine prochaine */
const remSem=s=>{const J=[0,1,2,3,4].map(i=>addD(monday(s),i)).filter(isWork);return J.length?[J[0],J.length>1?J[J.length-1]:'']:null};
const remS0=()=>addD(monday(TODAY),7),remSc=()=>{const d=REM.d1,S=d&&monday(d)>=remS0()&&REM.m1==='M'&&REM.m2==='A'?remSem(d):null;return S&&S[0]===d&&S[1]===REM.d2?monday(d):''};
function remSa(v){let m=remSc();m=m?addD(m,7*v):remS0();for(let i=0;i<4;i++,m=addD(m,7*v)){if(m<remS0())return null;const S=remSem(m);if(S)return S[0]<=calMax()?S:null}return null}
function remSb(){const m=remSc(),t=m&&m>remS0()?'Semaine du '+jUn(fmt(m,{day:'numeric',month:'long'})):'La semaine prochaine',p=m&&remSa(-1),n=remSa(1);if(!m)return n?remB('w:1',false,t,'btn sm'):'';
  return `<span class="rxw" role="group" aria-label="Semaine"><button type="button" data-rx="w:-1" aria-label="Semaine précédente" title="Semaine précédente" ${p?'':'disabled'}>${svg(IC.left,15)}</button><button type="button" data-rx="w:1" aria-pressed="true" ${n?`title="Passer à la semaine suivante"`:''}>${esc(t)}</button><button type="button" data-rx="w:+" aria-label="Semaine suivante" title="Semaine suivante" ${n?'':'disabled'}>${svg(IC.right,15)}</button></span>`}
/* redessine un bloc sans perdre l'endroit où l'on est au clavier */
function remPut(sel,h){const b=$(sel);if(!b||b._h===h)return;const f=b.contains(document.activeElement)?document.activeElement:null,q=f&&['rx','dqc','dqnav'].find(k=>f.dataset[k]!==undefined),v=q&&f.dataset[q];b.innerHTML=h;b._h=h;
  if(q)(b.querySelector(`[data-${q}="${CSS.escape(v)}"]:not(:disabled)`)||$('#remCal [tabindex="0"]'))?.focus({preventScroll:true})}
const remB=(k,on,h,c='')=>`<button type="button" class="${c}" data-rx="${esc(k)}" aria-pressed="${!!on}">${h}</button>`;
function remDraw(){if(!$('#remBody'))return;const a=AG[REM.ag],z=remFin(),d1=REM.d1,bad=!d1||z<d1,un=z===d1,H=bad?[]:remHalves();
  /* 1. les collègues : ceux de l'équipe à ces dates, avec ce qui est déjà noté */
  const L=bad?agVenir():agents(false,d1,z);if(a&&!L.includes(a))L.push(a);
  remPut('#remAgs',L.map(o=>{const V=H.map(({s,dj})=>eff(o.id,s,dj)),e=V.length&&V.every(v=>v.ab||v.pI)?V[0]:null,t=e?e.pI?pIl(e):e.x[0]?.code:'';return remB('ag:'+o.id,o.id===REM.ag,`${av(o.id,'s')}<span><b>${esc(o.nom)}</b>${t?`<small>${esc(t)}</small>`:''}</span>`)}).join(''));
  /* 3. les dates */
  remPut('#remQk',remRac().map(([t,x,y])=>remB(`q:${x}:${y}`,x===d1&&(y||x)===z&&REM.m1==='M'&&REM.m2==='A',esc(t),'btn sm')).join('')+remSb());document.querySelector('.rxe').hidden=!d1;
  $('#remD1').value=d1;$('#remD2').value=REM.d2;document.querySelectorAll('.rem2 .dtex').forEach(b=>b.hidden=!(b.dataset.rx==='x:2'?REM.d2:d1));
  $('#remP').textContent=!d1?'touche le jour dans le calendrier':REM.p?'touche le dernier jour, ou garde ce seul jour':'';
  if(!REM.m)REM.m=(d1||TODAY).slice(0,7);
  remPut('#remCal',dqCal(a,{d1,d2:z,dj:'J',type:'conge'},bad,{F:REM,tout:REM.tout}));
  const jr=s=>jUn(fmt(s,{weekday:'long',day:'numeric'}));
  remPut('#remMo',un||bad?`<div class="dqm"><span>Moment</span><div class="aseg" role="group" aria-label="Moment">${[['J','Journée entière'],['M','Matin'],['A','Après-midi']].map(([k,t])=>remB('j:'+k,k===(REM.m1===REM.m2?REM.m1:'J'),t)).join('')}</div></div>`
    :`<div class="dqm"><span>Premier jour, ${esc(jr(d1))}</span><div class="aseg" role="group" aria-label="Premier jour">${remB('1:M',REM.m1==='M','Dès le matin')}${remB('1:A',REM.m1==='A','Dès l’après-midi')}</div></div>
     <div class="dqm"><span>Dernier jour, ${esc(jr(z))}</span><div class="aseg" role="group" aria-label="Dernier jour">${remB('2:M',REM.m2==='M','Jusqu’à midi')}${remB('2:A',REM.m2==='A','Toute la journée')}</div></div>`);
  /* 2. le motif */
  remPut('#remMots',remAbs().map(x=>remB('o:'+x.nom,x.nom===REM.mot,`<i style="${bgs(x.nom)}"></i>${esc(x.nom)}`,'btn')).join(''));
  remRender()}
const remAbs=()=>(cfg.absences||[]).filter(a=>!isInact(a.nom));
function remVide(t,s){return `<div class="rxv">${svg(IC.swap,26)}<p><b>${t}</b><span>${s}</span></p></div>`}
/* 4. ce que la personne devait faire, et qui peut le reprendre */
function remRender(){if(REM.done)return remPut('#remBody',REM.done);const a=AG[REM.ag],z=remFin(),d1=REM.d1;
  if(!a||!d1)return remPut('#remBody',remVide(a?'Choisis maintenant les jours':d1?'Choisis maintenant la personne':'Choisis la personne et les jours','Ses activités prévues s’affichent ici, avec les collègues qui peuvent les reprendre.'));
  if(z<d1)return remPut('#remBody',remVide('Dates à corriger','La date de fin est avant la date de début.'));
  const H=remHalves();if(!H.length)return remPut('#remBody',remVide('Rien à encoder',[d1,z].some(s=>cgAg(a,s,'M')||cgAg(a,s,'A'))?'Son opérateur lui donne déjà congé à ce moment-là.':'Aucun jour ouvré dans cette période (week-end ou jour férié).'));
  const R=REM.rows,n=R.filter(r=>REM.sel[r.id]).length,rp=R.filter(r=>!REM.sel[r.id]&&!noRepl(r.x.code)).length,W=[];
  /* ce qui est déjà noté et que l'absence va remplacer */
  const dj=new Map();for(const h of H){const e=eff(a.id,h.s,h.dj),k=e.hp?'hors de l’équipe':e.ab||e.pI?e.x[0]?.code||pIl(e):'';if(k&&k!==REM.mot){if(!dj.has(k))dj.set(k,[]);dj.get(k).push(h)}}
  for(const [k,L] of dj){const J=[...new Set(L.map(h=>h.s))],q=J.slice(0,3).map(s=>{const M=L.filter(h=>h.s===s);return fmt(s,{weekday:'short',day:'numeric',month:'short'})+(M.length>1?'':' '+djT(M[0].dj))});W.push(`Déjà noté : ${k} (${q.join(', ')}${J.length>3?` et ${plur(J.length-3,'autre jour','autres jours')}`:''}). « ${REM.mot} » prendra la place.`)}
  const so=REM.mot===DT.conge.v()?[...new Set(H.map(h=>yOf(h.s)))].map(y=>{const x=cgSolde(a,y),v=H.filter(h=>yOf(h.s)===y&&eff(a.id,h.s,h.dj).x[0]?.code!==REM.mot).length/2;return x.q?`<p class="dqsd"><span>Congés ${y} : </span><b>${nf(x.rest)} → <span class="${x.rest-v<0?'neg':''}">${nf(x.rest-v)}</span> j</b></p>`:''}).join(''):'';
  let h=`<div class="rxh">${av(a.id)}<p><b>${esc(a.nom)} · ${esc(REM.mot)}</b><span>${esc(remQuand())}</span></p><strong>${H.length===1?'½':nf(H.length/2)}<small>${H.length<4?'jour':'jours'}</small></strong></div>${so}${W.length?`<div class="dqr"><b>À savoir</b>${W.map(x=>`<span>• ${esc(x)}</span>`).join('')}</div>`:''}`,k='';
  if(!R.length)h+=`<p class="rxo">${svg(IC.check,16)} Aucune activité prévue à ce moment-là : il suffit d’enregistrer l’absence.</p>`;
  for(const r of R){const kk=r.s+r.dj;if(kk!==k){k=kk;h+=`<h4 class="rxj">${esc(capF(jUn(fmt(r.s,{weekday:'long',day:'numeric',month:'long'}))))}, ${djT(r.dj)}<span>${lieuIco(r.lieu)}${esc(lieuN(r.lieu))}</span></h4>`}
    const i=info(r.x.code),no=noRepl(r.x.code),v=REM.sel[r.id],C=new Map(r.cands.map(z=>[z.a.id,z])),T=v&&!r.top.includes(v)?[...r.top.slice(0,2),v]:r.top,t=hOf(r.x,r.dj),
      bt=id=>{const z=C.get(id);return remB(`p:${r.id}:${id}`,v===id,`${av(id,'s')}<span><b>${esc(z.a.nom)}</b><small>${esc(remOu(r,z))}${z.h?` · ${z.h}\u00a0×\u00a0en\u00a0${yOf(r.s)}`:''}</small></span>`)},
      G=[['Disponibles',z=>(z.st==='libre'||z.st==='bo')&&!z.tadW],['Pas au bon endroit',z=>(z.st==='libre'||z.st==='bo')&&z.tadW],['Déjà occupés',z=>z.st==='pris'||z.st==='occ']].map(([g,f])=>[g,r.cands.filter(z=>f(z)&&!T.includes(z.a.id))]).filter(x=>x[1].length);
    h+=`<div class="rxr"><div class="rxa"><span class="chip" style="${bgs(r.x.code)}">${esc(r.x.code)}</span><b>${esc(i?.lib||r.x.code)}</b><small>${esc([t?hTxt(t):'',r.x.info].filter(Boolean).join(' · '))}</small></div>
     <div class="rxp" role="group" aria-label="${esc('Qui reprend '+r.x.code+' ?')}">${T.map(bt).join('')}${remB(`p:${r.id}:`,!v,no?'<span><b>Pas de remplacement</b><small>pas nécessaire ici</small></span>':`<span><b>Personne</b><small>${T.length?'à reprogrammer':'personne de libre : à reprogrammer'}</small></span>`,'no')}
     ${G.length?`<select data-remsel="${esc(r.id)}" aria-label="${esc('Un autre collègue pour '+r.x.code)}"><option value="">${T.length?'Autre collègue…':'Confier à…'}</option>${G.map(([g,Z])=>`<optgroup label="${g}">${Z.map(z=>`<option value="${esc(z.a.id)}">${esc(z.a.nom)} (${esc(remOu(r,z))}${z.h?`, ${z.h}\u00a0×\u00a0en\u00a0${yOf(r.s)}`:''})</option>`).join('')}</optgroup>`).join('')}</select>`:''}</div></div>`}
  h+=`${R.length?`<label class="rxk"><input type="checkbox" id="remKeep" ${REM.keep?'checked':''}> Noter les activités prévues dans l’info de l’absence</label>`:''}<div class="rxf"><button type="button" class="btn pri" id="remGo">${svg(IC.check,17)} Enregistrer l’absence${n?` et ${plur(n,'remplacement','remplacements')}`:''}</button>${rp?`<span class="rxs">${plur(rp,'activité','activités')} à reprogrammer</span>`:''}</div>`;
  remPut('#remBody',h)}
function remOpen(ag){if(!canW)return;
  const d=route==='aujourdhui'?ui.day:route==='majournee'?(ui.mj||defDay()):defDay();
  {const q=route==='remplacements'?[]:quiF();REM.pend={ag:ag&&AG[ag]?ag:q.length===1?q[0]:'',d}}
  if(route==='remplacements')remInit();else location.hash='remplacements'}
const remNeuf=(ag='',d='',dj)=>Object.assign(REM,{ag,d1:d,d2:'',m1:dj||'M',m2:dj||'A',mot:'',man:{},done:null,undo:null,tout:false,att:0,m:d.slice(0,7),init:true});
function remInit(fresh){if(!$('#remBody'))return;
  const P=REM.pend;REM.pend=null;
  if(P||!REM.init||fresh&&REM.done)remNeuf(P?.ag,P?.d,P?.dj);
  const abs=remAbs();if(!abs.some(a=>a.nom===REM.mot))REM.mot=abs.find(a=>/maladie/i.test(a.nom))?.nom||abs[0]?.nom||'';if(REM.ag&&!AG[REM.ag])REM.ag='';
  remBuild();remDraw()}
V.remplacements=()=>`${demRemBlock()}<div class="rem2">
 <section class="crd rx1"><div class="dqst"><i>1</i><h3 id="remT">Qui est absent ?</h3></div><div id="remAgs" class="rxg" role="group" aria-labelledby="remT"></div>
  <div class="rxmo"><div class="dqst"><i>2</i><h3 id="remM">Motif</h3></div><div id="remMots" class="rxq" role="group" aria-labelledby="remM"></div></div></section>
 <section class="crd rx2"><div class="dqst"><i>3</i><h3>Quand ?</h3><button type="button" class="lnk rxe" data-rx="x:1" hidden>${svg(IC.x,14)} Effacer les dates</button><span id="remP"></span></div>
  <div id="remQk" class="rxq"></div>
  <div class="rxd"><div class="dtef"><label>Du<input type="date" id="remD1" data-rng="s" data-opt min="${calMin()}" max="${calMax()}"></label><button type="button" class="dtex" data-rx="x:1" aria-label="Effacer les dates">Effacer</button></div>
   <div class="dtef"><label>Au<input type="date" id="remD2" data-rng="e" data-opt min="${calMin()}" max="${calMax()}"></label><button type="button" class="dtex" data-rx="x:2" aria-label="Effacer la date « Au »">Effacer</button></div></div>
  <div id="remCal"></div><div id="remMo" class="rxm"></div></section>
 <section class="crd rx3"><div class="dqst"><i>4</i><h3>Qui reprend ses activités ?</h3></div><div id="remBody"></div></section></div>`;
V.remplacements.ctl=()=>'';
/* un nouveau choix : les remplaçants proposés suivent, ceux choisis à la main restent */
function remMaj(x){REM.done=null;REM.undo=null;Object.assign(REM,{att:0},x);if(REM.d2&&REM.d2===REM.d1)REM.d2='';if(!REM.d1){REM.d2='';REM.m1='M';REM.m2='A'}
  if(remFin()===REM.d1&&REM.m1==='A'&&REM.m2==='M'){REM.m1='M';REM.m2='A'}
  if(REM.d1&&x.d1)REM.m=REM.d1.slice(0,7);remBuild();remDraw()}
/* un jour touché dans le calendrier : premier jour, puis dernier jour ; le même jour une seconde fois l'efface */
function remPrend(s){if(REM.p&&s>REM.d1)return remMaj({d2:s,m2:'A'});if(!REM.d2&&s===REM.d1)return remMaj({d1:''});remMaj({d1:s,d2:'',att:1,...(REM.d2||!REM.d1?{m1:'M',m2:'A'}:{})})}
async function remApply(){const H=remHalves();if(!H.length||!REM.ag)return;
  const W=new Map(),undo=[];
  const get=(ag,s,dj)=>{const k=ag+'|'+s+'|'+dj;if(!W.has(k)){const c=getCell(ag,s,dj);W.set(k,{ag,s,dj,bo:false,prev:c?{l:c.l||'',a:c.a||[],x:c.x?1:0}:null,c:c?{l:c.l||'',a:(c.a||[]).filter(x=>x?.[0]).map(cpA),x:c.x?1:0}:{l:'',a:[],x:0}})}return W.get(k)};
  const nom=AG[REM.ag].nom,rec=[],DON={};
  for(const r of REM.rows){const to=REM.sel[r.id];const when=`${fmt(r.s,{weekday:'short',day:'numeric',month:'short'})} ${r.dj==='M'?'matin':'après-midi'}`;
    if(!to){rec.push(`- ${when} : ${r.x.code}${r.x.info?' ('+sansNom(r.x.info)+')':''} → ${noRepl(r.x.code)?'pas de remplacement':'à reprogrammer'}`);continue}
    const w=get(to,r.s,r.dj),e=eff(to,r.s,r.dj);(DON[to]=DON[to]||[]).push(r);
    if(!w.bo&&e.x.length&&e.x.every(x=>isBO(x.code))){w.c.a=w.c.a.filter(x=>!isBO(x[0]));w.bo=true}
    w.c.a.push(mkA(r.x.code,(r.x.info?r.x.info+' · ':'')+'remplace '+nom,r.x.h));
    rec.push(`- ${when} : ${r.x.code}${r.x.info?' ('+sansNom(r.x.info)+')':''} → ${AG[to].nom}`)}
  for(const {s,dj} of H){const e=eff(REM.ag,s,dj),w=get(REM.ag,s,dj);
    const planned=e.ab?'':grpX(e.x).map(g=>g.code+(g.n>1?' ×'+g.n:'')).join(', ');
    w.c.a=[[REM.mot,REM.keep&&planned?'Prévu : '+planned:'']];w.c.l=''}
  const groups=new Map();
  for(const w of W.values()){const ym=w.s.slice(0,7),id=docId(w.ag,ym),k=w.s.slice(8)+w.dj;if(!groups.has(id))groups.set(id,{ag:w.ag,ym,p:{}});groups.get(id).p[k]=w.c;undo.push({ag:w.ag,ym,k,prev:w.prev})}
  const b=$('#remGo');b.disabled=true;b.textContent='Enregistrement…';
  try{for(const g of groups.values())await saveCells(g.ag,g.ym,g.p);
    PZ.undo.push(undo);$('#pzUndo')&&($('#pzUndo').disabled=false);REM.undo=undo;
    const per=remQuand();REM.txt=`Absence ${deN(nom)} (${REM.mot}) : ${per.charAt(0).toLowerCase()+per.slice(1)}.`+(rec.length?`\nActivités prévues :\n${rec.join('\n')}`:'\nAucune activité n’était prévue.');
    /* un message par collègue qui reprend quelque chose */
    REM.msg=Object.fromEntries(Object.entries(DON).map(([id,L])=>{const q=r=>`${jUn(fmt(r.s,{weekday:'long',day:'numeric',month:'long'}))}, ${djT(r.dj)}`,n=r=>covWord('code:'+r.x.code)+(r.x.info?` (${sansNom(r.x.info)})`:'');
      return [id,{fait:`${AG[id].nom} reprend ${L.map(r=>r.x.code).join(', ')}.`,corps:L.length<2?`${n(L[0])} le ${q(L[0])}, c’est pour toi (à la place de ${pren(AG[REM.ag])}). Merci !`:`tu reprends ces activités à la place de ${pren(AG[REM.ag])} :\n${L.map(r=>`• ${capF(q(r))} : ${n(r)}`).join('\n')}\n\nMerci !`,ou:L.map(r=>`${r.x.code} ${fmt(r.s,{weekday:'short',day:'numeric',month:'short'})} ${djT(r.dj)}`).join(', ')}]}));
    REM.done=`<div class="rxh ok" role="status">${svg(IC.check,22)}<p><b>C’est enregistré</b><span>${esc(nom)} · ${esc(REM.mot)} · ${esc(per)}</span></p></div>
     ${Object.keys(DON).length?`<h4 class="rxj">Prévenir les collègues qui reprennent une activité</h4><ul class="rxl">${Object.entries(REM.msg).map(([id,m])=>`<li>${av(id,'s')}<span><b>${esc(AG[id].nom)}</b><small>${esc(m.ou)}</small></span><button type="button" class="btn sm" data-rx="m:${esc(id)}">Prévenir</button></li>`).join('')}</ul>`:''}
     <h4 class="rxj">Récapitulatif</h4><pre class="remtxt">${esc(REM.txt)}</pre>
     <div class="rxf"><button type="button" class="btn pri" id="remNew">Encoder une autre absence</button><button type="button" class="btn" id="remCopy">${svg(IC.copy,16)} Copier le récapitulatif</button><button type="button" class="btn" id="remUndo">${svg(IC.undo,16)} Tout annuler</button></div>`;
  }catch{REM.done=null;flash('Une partie n’a pas pu être enregistrée. Réessaie.',true);b.disabled=false}
  $('#remBody')._h='';remBuild();remDraw();if(REM.done)$('#remBody').scrollIntoView({block:'nearest'})}
document.addEventListener('click',async e=>{
  const o=e.target.closest('[data-rem]');if(o){e.preventDefault();remOpen(o.dataset.rem);return}
  if(!e.target.closest('.rem2'))return;
  const t=e.target.closest('button');if(!t)return;
  if(t.id==='remGo')return remApply();
  if(t.id==='remNew'){remNeuf();return remInit()}
  if(t.id==='remCopy'){navigator.clipboard.writeText(REM.txt).then(()=>flash('Récapitulatif copié.'),()=>flash('Copie refusée par le navigateur.',true));return}
  if(t.id==='remUndo'&&REM.undo){const u=REM.undo,groups=new Map();t.disabled=true;for(const {ag,ym,k,prev} of u){const id=docId(ag,ym);if(!groups.has(id))groups.set(id,{ag,ym,p:{}});groups.get(id).p[k]=prev}
    try{for(const g of groups.values())await saveCells(g.ag,g.ym,g.p);PZ.undo=PZ.undo.filter(x=>x!==u);remMaj({});flash('Annulé : le planning est revenu comme avant.')}catch{t.disabled=false}return}
  if(t.dataset.rx===undefined)return;const [k,...v]=t.dataset.rx.split(':'),x=v.join(':');
  if(k==='tout'){REM.tout=true;return remDraw()}
  if(k==='m'){const m=REM.msg?.[x];return m&&msgOpen(x,m.fait,m.corps,m.corps.startsWith('tu ')?'':'petit changement : ')}
  if(k==='p'){const r=REM.rows.find(r=>r.id===v[0]);if(r){REM.man[r.id+'|'+r.x.code]=REM.sel[r.id]=v.slice(1).join(':');remRender()}return}
  if(k==='ag')return remMaj({ag:x===REM.ag?'':x,man:{}});
  if(k==='q')return remMaj({d1:v[0],d2:v[1],m1:'M',m2:'A'});
  if(k==='w'){const S=remSa(x==='-1'?-1:1);return S&&remMaj({d1:S[0],d2:S[1],m1:'M',m2:'A'})}
  if(k==='x')return remMaj(x==='2'?{d2:'',m2:'A'}:{d1:''});
  if(k==='j')return remMaj({m1:x==='J'?'M':x,m2:x==='J'?'A':x});
  if(k==='1'||k==='2')return remMaj({['m'+k]:x});
  if(k==='o')return remMaj({mot:x})});
document.addEventListener('change',e=>{const t=e.target;if(!t.closest?.('.rem2'))return;
  if(t.dataset.remsel!==undefined){const r=REM.rows.find(r=>r.id===t.dataset.remsel);if(r&&t.value){REM.man[r.id+'|'+r.x.code]=REM.sel[r.id]=t.value;remRender();document.querySelector(`[data-rx="${CSS.escape(`p:${r.id}:${REM.sel[r.id]}`)}"]`)?.focus({preventScroll:true})}return}
  if(t.id==='remKeep'){REM.keep=t.checked;return}
  if(t.id==='remD1')return remMaj({d1:t.value,...(REM.d2&&REM.d2<t.value?{d2:''}:{})});
  if(t.id==='remD2')return remMaj(REM.d1?{d2:t.value,...(REM.d2?{}:{m2:'A'})}:{d1:t.value})});

/* ---------- planification assistée ---------- */
const PL={bs:null,dirty:false,props:null,undo:null,msg:''};
/* dispatching : « eq » = équilibré (tirage au sort, les moins chargés d'abord), « hab » = habitués d'abord */
try{PL.mode=localStorage.getItem('cdm-plmode')||'eq'}catch{PL.mode='eq'}
let PRE={};
function plPre(from,to){PRE={};for(const a of agVenir()){let av=0,ba=0;for(let s=from;s<=to;s=addD(s,1)){if(!isWork(s))continue;for(const dj of ['M','A']){const e=eff(a.id,s,dj);if(e.ab||e.pI)continue;av++;if(e.x.some(x=>!isBO(x.code)))ba++}}PRE[a.id]={av,ba}}}
const plRatio=(ag,load)=>{const p=PRE[ag]||{av:0,ba:0};return (p.ba+(load[ag]||0))/Math.max(p.av,1)};
const plB=()=>{if(!PL.bs)PL.bs=JSON.parse(JSON.stringify(cfg.besoins||[]));return PL.bs};
let plT=0;
function plSave(){clearTimeout(plT);PL.dirty=true;plStat('Enregistrement…');plT=setTimeout(async()=>{try{const B=JSON.parse(JSON.stringify(plB()));await db.doc('config/main').set({...cfgW(),besoins:B});PL.dirty=false;plStat('✓ Besoins enregistrés')}catch(e){plStat('Échec de l\'enregistrement : '+(e?.message||'erreur'))}},700)}
const plStat=t=>{const el=$('#plStat');if(el)el.textContent=t};
const plNew=()=>{const w=monday(TODAY);return {id:'b'+Date.now().toString(36),code:'',du:w,au:addD(w,27),nb:1,par:'w',dj:'',jours:[1,2,3,4,5],info:''}};
const plWeeks=b=>{const L=[];for(let w=monday(b.du);w<=b.au;w=addD(w,7))L.push(w);return L};
function plDone(b,from,to){let n=0;for(const e of entR(from,to)){if(e.virt||e.code!==b.code||e.d<from||e.d>to)continue;if(b.dj&&e.dj!==b.dj)continue;n++}return n}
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
function sesCard(b,i){const S=b.suivi||{};const ag=b.code?agVenir().filter(a=>canDo(a.id,b.code)&&(!S.on||!S.code||!S.same||!b.same||canDo(a.id,S.code))).length:0;
  const Q=(n,t,x)=>`<div class="plqq"><span class="plqn">${n}</span><div class="plqb"><b>${t}</b>${x}</div></div>`;
  const st=b.plan?`<div class="plplan">✓ <b>Planifié</b> : ${b.plan.slots.map(x=>esc(dShort(x.s))+' '+(x.dj==='M'?'matin':'ap.-midi')).join(', ')}${b.plan.team?.length?` · ${b.plan.team.map(a=>esc(AG[a]?.nom||a)).join(' + ')}`:''}${b.plan.suivi?.length?` · suivi ${b.plan.suivi.map(x=>esc(dShort(x.s))).join(', ')}`:''} <button type="button" class="btn sm" data-plreset="${i}">Replanifier</button></div>`:`<div class="plplan todo">À planifier</div>`;
  return `<div class="plc ses" style="--pc:${b.code?bg(b.code):'var(--line)'}">
   <div class="plc1"><div class="plkind">${svg('<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4M7 13h3M7 17h3M14 13h3"/>',16)} Atelier en plusieurs séances</div>${st}<button type="button" class="btn sm" data-pldel="${i}" aria-label="Supprimer ce besoin" title="Supprimer ce besoin">✕</button></div>
   ${Q(1,'Quelle activité ?',`<span class="plfa2">${plCode(b,i)}</span>${b.code?`<small class="muted">${ag} agent(s) peuvent la faire</small>`:''}`)}
   ${Q(2,'Combien de personnes et de demi-journées ?',`<span class="plin"><input type="number" min="1" max="10" data-plk="nbAg" data-pli="${i}" aria-label="Nombre de personnes" value="${b.nbAg||1}"> personne(s) · <input type="number" min="1" max="20" data-plk="nbSe" data-pli="${i}" aria-label="Nombre de demi-journées" value="${b.nbSe||1}"> demi-journée(s)</span>`)}
   ${Q(3,'Le matin ou l\'après-midi ?',djSel(i,'dj',b.dj,!b.fixed))}
   ${Q(4,'Les dates sont-elles déjà fixées ?',yn(i,'fixed',b.fixed)+(b.fixed?`<div class="pldates">${(b.dates||[]).slice().sort().map(d=>`<span class="icday">${esc(dShort(d))}<button type="button" data-plrmd="${i}|${d}" aria-label="Retirer">×</button></span>`).join('')}<label class="plin">Ajouter une date <input type="date" data-pladd="${i}" min="${calMin()}" max="${calMax()}"></label></div>${(b.dates||[]).length&&(b.dates||[]).length!==+b.nbSe?`<small class="plmiss">${(b.dates||[]).length} date(s) pour ${b.nbSe} demi-journée(s) prévue(s)</small>`:''}`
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
function plAv(ag,s,dj,code,occ){if(!canDo(ag,code,s)||occ[ag+'|'+s+'|'+dj])return null;const e=eff(ag,s,dj);if(e.ab||e.pI)return null;if(!fits(code,e.lieu)||offH(code,dj))return null;if(!e.x.length)return 'libre';return e.x.every(x=>isBO(x.code))?'bo':null}
function plTeam(slots,codes,k,occ,load,excl=[]){const L=[];
  for(const a of agVenir()){if(excl.includes(a.id)||!codes.every(c=>canDo(a.id,c,slots[0]?.s)))continue;let sc=0,ok=true;
    for(const x of slots){const v=plAv(a.id,x.s,x.dj,x.code||codes[0],occ);if(!v){ok=false;break}sc+=v==='libre'?1:.6}
    if(!ok)continue;if(PL.mode==='eq')sc+=-plRatio(a.id,load)*12+Math.random()*.9;else sc+=Math.min(habit(codes[0],a.id),20)/10+(codes[1]?Math.min(habit(codes[1],a.id),20)/20:0)-(load[a.id]||0)*.3;L.push({ag:a.id,sc})}
  L.sort((x,y)=>y.sc-x.sc);return L.length>=k?L.slice(0,k).map(x=>x.ag):null}
function plTeamAlts(slots,codes,occ,team){return agVenir().filter(a=>!team.includes(a.id)&&codes.every(c=>canDo(a.id,c,slots[0]?.s))&&slots.every(x=>plAv(a.id,x.s,x.dj,x.code||codes[0],occ))).map(a=>a.id)}
function sesPropose(b,occ,load,start){
  const S=b.suivi||{},k=Math.max(1,+b.nbAg||1),n=Math.max(1,+b.nbSe||1),withS=S.on&&S.code;
  const codesT=[b.code,...(withS&&S.same!==false&&b.same?[S.code]:[])];
  const djs=b.dj?[b.dj]:['M','A'];let sets=[];
  if(b.fixed){const d=(b.dates||[]).slice().sort();if(!d.length)return {fail:'aucune date indiquée'};sets=[d.map(s=>({s,dj:b.dj||'M'}))]}
  else{const days=[];for(let s=b.du<start?start:b.du;s<=b.au;s=addD(s,1))if(isWork(s)&&(b.jours||[1,2,3,4,5]).includes(pd(s).getDay()))days.push(s);
    if(b.consec){for(const dj of djs)for(let i=0;i+n<=days.length;i++){const q=days.slice(i,i+n);if(q.every((x,j)=>!j||nextWork(q[j-1],1)===x))sets.push(q.map(s=>({s,dj})))}
      sets.sort((x,y)=>x[0].s<y[0].s?-1:x[0].s>y[0].s?1:0)}
    else if(b.same){for(const dj of djs){const sl=days.map(s=>({s,dj}));
        const cand=agVenir().filter(a=>codesT.every(c=>sl.some(x=>canDo(a.id,c,x.s)))).map(a=>({ag:a.id,av:sl.filter(x=>plAv(a.id,x.s,x.dj,b.code,occ))}));
        cand.sort((x,y)=>y.av.length-x.av.length||habit(b.code,y.ag)-habit(b.code,x.ag));
        for(const c0 of cand.slice(0,8)){let team=[c0],inter=c0.av;
          while(team.length<k){let best=null;for(const c of cand){if(team.includes(c))continue;const it=inter.filter(x=>c.av.includes(x));if(!best||it.length>best.it.length)best={c,it}}if(!best||best.it.length<n)break;team.push(best.c);inter=best.it}
          if(team.length===k&&inter.length>=n)sets.push(inter.slice(0,n).map(x=>({s:x.s,dj:x.dj})))}}
      sets.sort((x,y)=>x[0].s<y[0].s?-1:1)}
    else{for(const dj of djs){const q=days.map(s=>({s,dj})).filter(x=>agVenir().filter(a=>plAv(a.id,x.s,x.dj,b.code,occ)).length>=k).slice(0,n);if(q.length===n)sets.push(q)}}}
  for(const set of sets){let res=null;
    if(b.same){const team=plTeam(set,codesT,k,occ,load);if(!team)continue;res={slots:set.map(x=>({...x,team})),team}}
    else{const tmp={...occ},sl=[];let ok=true;for(const x of set){const t=plTeam([x],[b.code],k,tmp,load);if(!t){ok=false;break}t.forEach(a=>tmp[a+'|'+x.s+'|'+x.dj]=1);sl.push({...x,team:t})}if(!ok)continue;res={slots:sl,team:null}}
    const tmp={...occ};res.slots.forEach(x=>x.team.forEach(a=>tmp[a+'|'+x.s+'|'+x.dj]=1));
    let su=[];
    if(withS){const last=res.slots.map(x=>x.s).sort().pop(),used=new Set(res.slots.map(x=>x.s)),end=calMax(),nS=Math.max(1,+S.nb||1);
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
    const head=`<h4><span class="chip" style="${bgs(x.code)}">${esc(x.code)}</span> ${esc(info(x.code)?.lib||'')} <span class="muted">· atelier en plusieurs séances</span></h4>`;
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
    const ag=b.code?agVenir().filter(a=>canDo(a.id,b.code)).length:0;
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
function plPropose(){const B=plB().filter(b=>b.type!=='ses'&&b.code&&b.du&&b.au&&b.au>=b.du&&+b.nb>0);const P=[],occ={},load={},start=TODAY;let short=[];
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
          for(const a of agVenir()){if(!canDo(a.id,b.code,sl.s))continue;const k=a.id+'|'+sl.s+'|'+sl.dj;if(occ[k])continue;
            const e=eff(a.id,sl.s,sl.dj);if(e.ab||e.pI)continue;if(!fits(b.code,e.lieu)||offH(b.code,sl.dj))continue;
            const bo=e.x.length&&e.x.every(x=>isBO(x.code));if(e.x.length&&!bo)continue;if(bo&&covBlock(e,sl.s,sl.dj))continue;
            const h=habit(b.code,a.id),sc=covBonus(b.code,sl.s,sl.dj)+(PL.mode==='eq'?(bo?-.4:0)-plRatio(a.id,load)*12-su*.8+Math.random()*.9:(bo?2:3)+Math.min(h,20)/20-(load[a.id]||0)*.35-su*.8+(sl.dj==='M'?.01:0));
            if(!best||sc>best.sc)best={sc,a,sl,st:bo?'bo':'libre',h,e}}}
        if(!best){short.push({b,t,miss});break}
        const k=best.a.id+'|'+best.sl.s+'|'+best.sl.dj;occ[k]=1;{const sd=best.sl.s+best.sl.dj;for(const ck of CK){if(best.st==='bo'&&best.e.x.some(x=>MK[ck](x.code)))remC[sd+ck]=(remC[sd+ck]||0)+1;if(MK[ck](b.code))addC[sd+ck]=(addC[sd+ck]||0)+1}}load[best.a.id]=(load[best.a.id]||0)+1;use[best.sl.s+best.sl.dj]=(use[best.sl.s+best.sl.dj]||0)+1;
        P.push({id:P.length,bid:b.id,code:b.code,info:b.info||'',s:best.sl.s,dj:best.sl.dj,ag:best.a.id,st:best.st,h:best.h,on:true});miss--}}}
  for(const p of P)p.alts=plAlts(p,occ);
  const SS=[];for(const b of plB()){if(b.type!=='ses'||b.plan||!b.code)continue;const r=sesPropose(b,occ,load,start);SS.push({bid:b.id,code:b.code,on:!r.fail,...r})}
  PL.props={P,S:SS,short,at:new Date(),rf,rt,mode:PL.mode};HAB=null}
function plAlts(p,occ){const L=[];for(const a of agVenir()){if(a.id!==p.ag&&(!canDo(a.id,p.code,p.s)||occ[a.id+'|'+p.s+'|'+p.dj]))continue;const e=eff(a.id,p.s,p.dj);if(e.ab||e.pI)continue;if(!fits(p.code,e.lieu))continue;const bo=e.x.length&&e.x.every(x=>isBO(x.code));if(e.x.length&&!bo&&a.id!==p.ag)continue;L.push({ag:a.id,st:a.id===p.ag?p.st:bo?'bo':'libre',h:habit(p.code,a.id)})}
  return L.sort((x,y)=>(x.ag===p.ag?-1:y.ag===p.ag?1:0)||(x.st==='libre'?0:1)-(y.st==='libre'?0:1)||y.h-x.h||AG[x.ag].nom.localeCompare(AG[y.ag].nom,'fr'))}
function plBalHtml(R){if(!R.rf||!R.rt||!Object.keys(PRE).length)return '';
  const codes=new Set(plB().flatMap(b=>[b.code,b.suivi?.on?b.suivi.code:null]).filter(Boolean));
  const pr={};for(const p of R.P)if(p.on)pr[p.ag]=(pr[p.ag]||0)+1;for(const x of sesItems())pr[x.ag]=(pr[x.ag]||0)+1;
  const L=agVenir().filter(a=>PRE[a.id]&&([...codes].some(c=>canDo(a.id,c))||pr[a.id])).map(a=>{const p=PRE[a.id],n=pr[a.id]||0;return {a,av:p.av,ba:p.ba,n,r:p.av?(p.ba+n)/p.av:0}}).sort((x,y)=>y.r-x.r||x.a.nom.localeCompare(y.a.nom,'fr'));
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
  for(const p of P){const kk=p.bid;if(kk!==k){if(k)h+='</div>';k=kk;const b=plB().find(x=>x.id===p.bid);h+=`<div class="plg"><h4><span class="chip" style="${bgs(p.code)}">${esc(p.code)}</span> ${esc(info(p.code)?.lib||'')} <span class="muted">· ${P.filter(x=>x.bid===kk).length} proposition(s)</span></h4>`}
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
V.planif.ctl=()=>'';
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
    try{for(const g of groups.values())await saveCells(g.ag,g.ym,g.p);PL.undo=null;(PL.undoPlans||[]).forEach(id=>{const bb=plB().find(y=>y.id===id);if(bb)bb.plan=null});if((PL.undoPlans||[]).length)plSave();PL.undoPlans=[];PL.msg='Annulé : le planning est revenu comme avant.';body()}catch{}}});
async function plApply(){const SI=sesItems(),SB=(PL.props?.S||[]).filter(x=>x.on&&!x.fail);const P=[...(PL.props?.P.filter(p=>p.on)||[]),...SI.map(x=>({...x,st:'?'}))];if(!P.length)return;
  const W=new Map(),undo=[];
  for(const p of P){const k=p.ag+'|'+p.s+'|'+p.dj;if(!W.has(k)){const c=getCell(p.ag,p.s,p.dj);W.set(k,{p,prev:c?{l:c.l||'',a:c.a||[],x:c.x?1:0}:null,c:c?{l:c.l||'',a:(c.a||[]).filter(x=>x?.[0]).map(cpA),x:c.x?1:0}:{l:'',a:[],x:0},bo:false})}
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
function cwForm(){cwInit();const mn=calMin(),mx=calMax();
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
  const ags=(CW.ags.length?CW.ags:agents(false,CW.from,addD(CW.to,4)).map(a=>a.id)).filter(id=>AG[id]);
  const weeks=[];for(let w=monday(CW.from),i=0;w<=CW.to&&weeks.length<60;w=addD(w,7),i++)if(i%CW.step===0&&w!==CW.src)weeks.push(w);
  const ops=[];let skipF=0,skipO=0;
  for(const ag of ags)for(let k=0;k<5;k++){const sd=addD(CW.src,k);if(!isWork(sd))continue;
    for(const dj of ['M','A']){
      let c=getCell(ag,sd,dj);const isAb=c&&acts(c)[0]&&info(acts(c)[0].code)?.abs;if(isAb&&!CW.abs)c=null;
      const src=c&&(acts(c).length||c.l)?{l:c.l||'',a:(c.a||[]).filter(x=>x?.[0]),x:c.x?1:0}:null;
      for(const w of weeks){const td=addD(w,k);if(hpAg(AG[ag],td))continue;if(!isWork(td)||cgAg(AG[ag],td,dj)){skipF++;continue}
        const cur=getCell(ag,td,dj),curFull=cur&&(acts(cur).length||cur.l);
        if(CW.mode==='fill'){if(!src||curFull){if(src&&curFull)skipO++;continue}}
        else if(!src&&!curFull)continue;
        if(!CW.abs&&cur&&acts(cur)[0]&&info(acts(cur)[0].code)?.abs){skipO++;continue}
        if(JSON.stringify(src)===JSON.stringify(cur?{l:cur.l||'',a:(cur.a||[]).filter(x=>x?.[0]),x:cur.x?1:0}:null))continue;
        ops.push({ag,s:td,dj,nc:src,prev:cur?{l:cur.l||'',a:cur.a||[],x:cur.x?1:0}:null})}}}
  return {ops,weeks,ags,skipF,skipO};
}
function cwPreview(){const el=$('#cwPrev');if(!el)return;const P=cwPlan();
  el.innerHTML=!P.weeks.length?'<span class="muted">Choisis des semaines après la semaine copiée.</span>':`<b>${P.ops.length}</b> demi-journée(s) à écrire · ${P.weeks.length} semaine(s) · ${P.ags.length} agent(s)${P.skipO?` <span class="muted">· ${P.skipO} gardée(s) (déjà remplie(s) ou absence)</span>`:''}${P.skipF?` <span class="muted">· fériés${(cfg.conges||[]).length?' et congés donnés par un opérateur':''} ignorés</span>`:''}`;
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
/* ================= ÉCRIRE DANS LA GRILLE, COMME DANS EXCEL (mode « Modifier », sans activité choisie, à la souris et au clavier) ================= */
const XL={a:null,b:null,drag:null,box:null,L:[],i:0,clip:null,dit:''};
const xlOn=()=>route==='encoder'&&canW&&!PZ.brush&&!!XL.b;
const xlRows=()=>[...document.querySelectorAll('#pgrid tbody tr')].filter(r=>!r.hidden&&r.querySelector('td.pc[data-ag]'));
const xlCols=()=>pzDays().filter(isWork).flatMap(s=>[[s,'M'],[s,'A']]);
const xlTd=(R,C,r,c)=>R[r]?.querySelector(`td.pc[data-d="${C[c]?.[0]}"][data-dj="${C[c]?.[1]}"]`)||null;
const xlAt=(p,R=xlRows(),C=xlCols())=>p?[R.findIndex(r=>r.querySelector('td.pc[data-ag]').dataset.ag===p.ag),C.findIndex(c=>c[0]===p.s&&c[1]===p.dj)]:[-1,-1];
const xlP=(R,C,r,c)=>{const t=xlTd(R,C,r,c);return t?{ag:t.dataset.ag,s:t.dataset.d,dj:t.dataset.dj}:null};
/* le rectangle choisi */
function xlSel(){const R=xlRows(),C=xlCols(),[r1,c1]=xlAt(XL.a,R,C),[r2,c2]=xlAt(XL.b,R,C);if(r1<0||c1<0||r2<0||c2<0)return null;const a=Math.min(r1,r2),b=Math.max(r1,r2),c=Math.min(c1,c2),d=Math.max(c1,c2);
  return {R,C,a,b,c,d,n:(b-a+1)*(d-c+1),L:[...Array(b-a+1)].map((_,i)=>[...Array(d-c+1)].map((_,j)=>xlP(R,C,a+i,c+j)))}}
/* redessine la sélection : après un clic, une flèche ou un planning mis à jour */
function xlVue(){const g=$('#pgrid');if(!g)return;g.classList.toggle('xlm',!PZ.brush);g.querySelectorAll('.xls,.xla').forEach(t=>t.classList.remove('xls','xla'));if(!xlOn())return xlFerme();const S=xlSel();if(!S){XL.a=XL.b=null;return xlFerme()}
  for(const l of S.L)for(const p of l)if(S.n>1&&p)xlTdP(p)?.classList.add('xls');const t=xlTdP(XL.b);t?.classList.add('xla');if(XL.box)xlPlace(t)}
const xlTdP=p=>document.querySelector(`#pgrid td.pc[data-ag="${CSS.escape(p.ag)}"][data-d="${p.s}"][data-dj="${p.dj}"]`);
const xlCellT=c=>[...(c?.a||[]).filter(x=>x?.[0]).map(x=>x[0]),c?.l].filter(Boolean).join(' + ');
function xlDit(t,bad){const S=xlSel();if(t)return pzMsg(t,bad);if(!S)return pzMsg('');const p=XL.b,v=xlCellT(getCell(p.ag,p.s,p.dj));pzMsg(S.n>1?`${S.n} demi-journées choisies : écris une activité pour les remplir, Suppr pour les vider, Ctrl C pour les copier.`:`${AG[p.ag].nom}, ${rgJr(p.s,p.dj)}${v?' : '+v:''}. Écris une activité, ou clique encore une fois pour ouvrir le détail.`)}
function xlVa(p,etend){if(!p)return;if(document.activeElement&&document.activeElement!==document.body)document.activeElement.blur();XL.b=p;if(!etend||!XL.a)XL.a=p;xlVue();const t=xlTdP(p);if(t){const w=$('#pgrid'),r=t.getBoundingClientRect(),q=w.getBoundingClientRect(),h=w.querySelector('th.ag')?.offsetWidth||0;if(r.left<q.left+h)w.scrollLeft-=q.left+h-r.left+4;else if(r.right>q.right)w.scrollLeft+=r.right-q.right+4;
    const haut=Math.max(q.top,0)+(w.querySelector('thead')?.offsetHeight||0),bas=Math.min(q.bottom,innerHeight);if(r.top<haut||r.bottom>bas)t.scrollIntoView({block:'nearest'})}xlDit()}
function xlBouge(dr,dc,etend,boucle){const R=xlRows(),C=xlCols(),[r,c]=xlAt(XL.b,R,C);if(r<0)return;let a=r+dr,b=c+dc;if(boucle){if(b>=C.length){b=0;a++}else if(b<0){b=C.length-1;a--}}if(a<0||a>=R.length||b<0||b>=C.length)return;xlVa(xlP(R,C,a,b),etend)}
function xlFin(){XL.a=XL.b=null;xlFerme();xlVue();pzMsg('')}
/* reconnaître ce qui est écrit : un code, une absence, un lieu ; « + » sépare plusieurs activités */
const xlNet=t=>norm(t).replace(/[\s\u00a0]+/g,' ').trim();
function xlCode(t){const q=xlNet(t);if(!q)return null;const c=CB.find(o=>xlNet(o.v)===q)||CB.find(o=>xlNet(o.v).replace(/[^a-z0-9]/g,'')===q.replace(/[^a-z0-9]/g,'')&&/[a-z0-9]/.test(q));if(c)return {k:'c',v:c.v};
  const l=(cfg.lieux||[]).find(l=>xlNet(l.nom)===q);if(l)return {k:'l',v:l.nom};const n=(cfg.codes||[]).filter(c=>!isOff(c.code)&&xlNet(c.lib)===q);return n.length===1?{k:'c',v:n[0].code}:null}
/* un texte entier (venu d'Excel, par exemple) : {a,l} ou les morceaux inconnus */
function xlLit(t){const s=String(t||'').replace(/\u00a0/g,' ').trim();if(!s||/^[-–—]+$/.test(s))return {vide:true};const un=xlCode(s),P=un?[s]:s.split(/\s*[+;\n\r]+\s*|\s+\/\s+/).filter(Boolean),o={a:[],l:'',non:[]};
  for(const p of P){const c=xlCode(p);if(!c)o.non.push(p);else if(c.k==='l')o.l=c.v;else if(!o.a.includes(c.v))o.a.push(c.v)}return o}
/* propositions pendant la frappe : le code exact, puis ce qui commence pareil, puis le reste ; les plus utilisées d'abord */
function xlCherche(q,ag,s,dj){const u=uCodes(dj),k=xlNet(q),W=k.split(/[^a-z0-9]+/).filter(Boolean);if(!W.length)return [];
  const A=[...CB.map(o=>({v:o.v,l:o.f==='Absences'?'Absence':o.l,ab:o.f==='Absences'})),...(cfg.lieux||[]).map(l=>({v:l.nom,l:'Lieu',li:1}))];
  return A.map(o=>{const v=xlNet(o.v),m=v.split(/[^a-z0-9]+/),n=xlNet(o.l).split(/[^a-z0-9]+/);const r=v===k?0:v.startsWith(k)?1:W.every(w=>m.some(x=>x.startsWith(w)))?2:!o.li&&!o.ab&&W.every(w=>[...m,...n].some(x=>x.startsWith(w)))?3:o.ab&&W.every(w=>'absence'.startsWith(w)&&w.length>2)?4:9;return {...o,r,n:u[o.v]||0,na:!o.ab&&!o.li&&(ag&&!canDo(ag,o.v,s)||offH(o.v,dj))}}).filter(o=>o.r<9).sort((x,y)=>x.na-y.na||x.r-y.r||y.n-x.n||x.v.localeCompare(y.v,'fr')).slice(0,8)}
/* la petite case d'écriture, posée sur la grille */
function xlOuvre(ch){const p=XL.b,t=p&&xlTdP(p);if(!t)return;let d=XL.box;if(!d){d=XL.box=document.createElement('div');d.id='xlBox';d.innerHTML='<input id="xlIn" autocomplete="off" spellcheck="false" role="combobox" aria-autocomplete="list" aria-expanded="true" aria-controls="xlPop"><div id="xlPop" role="listbox"></div>';document.body.append(d)}
  const i=d.firstChild;i.setAttribute('aria-label',`${AG[p.ag].nom}, ${rgJr(p.s,p.dj,1)} : écris une activité, une absence ou un lieu`);i.value=ch||'';XL.i=0;xlPlace(t);i.focus();i.setSelectionRange(i.value.length,i.value.length);xlListe()}
function xlPlace(t){const d=XL.box;if(!d||!t)return;const r=t.getBoundingClientRect(),w=Math.max(r.width,150),x=Math.min(r.left,innerWidth-w-8);d.style.left=x+'px';d.style.top=r.top+'px';d.style.setProperty('--h',r.height+'px');d.style.setProperty('--l',w+'px');const P=d.lastChild;P.classList.toggle('haut',innerHeight-r.bottom<290&&r.top>290);P.classList.toggle('dr',x+330>innerWidth)}
const xlBout=v=>{const s=v.replace(/^\s*\+/,''),j=s.lastIndexOf('+');return [j<0?'':s.slice(0,j+1),j<0?s:s.slice(j+1)]};
function xlListe(){const i=$('#xlIn'),P=$('#xlPop');if(!i||!P)return;const p=XL.b,S=xlSel(),[av,q]=xlBout(i.value),L=XL.L=xlCherche(q,S?.n>1?'':p.ag,p.s,p.dj),cur=xlCellT(getCell(p.ag,p.s,p.dj));XL.i=Math.max(0,Math.min(XL.i,L.length-1));
  P.innerHTML=L.map((o,j)=>`<div class="o${j===XL.i?' on':''}${o.na?' na':''}" role="option" aria-selected="${j===XL.i}" data-xl="${j}"><span class="chip" style="${o.li?`background:${lieuBg(o.v)};color:#3a3000`:bgs(o.v)}">${esc(o.v)}</span><span>${esc(o.na?offH(o.v,p.dj)&&canDo(p.ag,o.v,p.s)?offTxt(o.v,p.dj):`pas attribuée à ${AG[p.ag].nom}`:o.l)}</span></div>`).join('')||(q.trim()?`<p>Aucune activité ne correspond à « ${esc(q.trim())} ».</p>`:'<p>Écris le début du nom : tel, perm, cong, tad…</p>');
  P.insertAdjacentHTML('beforeend',`<footer>${S?.n>1?`<b>${S.n} demi-journées</b> seront remplies`:cur&&!/^\s*\+/.test(i.value)?`Remplace ${esc(cur)}. Commence par <kbd>+</kbd> pour ajouter`:'<kbd>Entrée</kbd> valide et descend · <kbd>Tab</kbd> va à droite'}</footer>`)}
function xlFerme(){if(!XL.box)return;const b=XL.box;XL.box=null;b.remove()}
/* valider ce qui est écrit */
async function xlValide(dr,dc,boucle){const i=$('#xlIn');if(!i)return;const v=i.value.trim(),plus=/^\+/.test(v);if(!v){xlFerme();return}const [av,q]=xlBout(v),o=XL.L[XL.i],txt=xlCode(xlBout(v)[0]+q)?av+q:av+(q.trim()?(xlCode(q)?.v||o?.v||q):''),lu=xlLit(txt);
  if(lu.vide)return xlFerme();if(lu.non.length){const l=$('#xlPop');l.classList.remove('non');void l.offsetWidth;l.classList.add('non');return}
  const S=xlSel(),L=S.L.flat().filter(Boolean);xlFerme();xlPose(L.map(p=>({p,...lu})),{plus,seul:L.length===1});if(L.length===1&&(dr||dc))xlBouge(dr,dc,false,boucle)}
/* écrire dans les cases : mêmes garde-fous que le pinceau. vide : vider la case */
async function xlPose(L,o={}){const G=new Map(),undo=[],na=new Map(),fe=new Set(),ho=new Set(),off=new Set();let n=0,sk=0,occ=0;
  for(const x of L){const {ag,s,dj}=x.p,a=AG[ag];if(!a||!isWork(s))continue;const c=getCell(ag,s,dj);let nc;
    if(x.cell!==undefined)nc=x.cell;else if(x.vide)nc=null;else{const cur=o.plus?{l:c?.l||'',a:(c?.a||[]).map(cpA).filter(z=>z[0]),x:c?.x?1:0}:{l:x.a.length?'':c?.l||'',a:x.a.length?[]:(c?.a||[]).map(cpA).filter(z=>z[0]),x:c?.x?1:0};
      const abs=x.a.find(k=>info(k)?.abs);if(abs){cur.a=[[abs,'']];cur.l=''}else{if(cur.a[0]&&info(cur.a[0][0])?.abs&&x.a.length)cur.a=[];for(const k of x.a){if(offH(k,dj)){off.add(k);continue}if(cur.a.length<4&&!cur.a.some(z=>z[0]===k))cur.a.push([k,''])}if(x.l)cur.l=x.l===a.lieu&&!pat(a,s,dj)?'':x.l;else if(!o.plus&&x.a.length&&c?.l&&c.l!==a.lieu)cur.l=c.l}nc=cur.a.length||cur.l||cur.x?cur:null;if(x.a.length&&!cur.a.length)continue}
    if(nc){if(hpAg(a,s)){ho.add(a.nom);continue}if(cgAg(a,s,dj)&&!o.seul){fe.add(a.nom);continue}const no=(nc.a||[]).filter(z=>z[0]&&!info(z[0])?.abs&&!canDo(ag,z[0],s)&&!(c?.a||[]).some(y=>y[0]===z[0]));if(no.length){for(const z of no){if(!na.has(z[0]))na.set(z[0],new Set());na.get(z[0]).add(a.nom)}nc={...nc,a:nc.a.filter(z=>!no.includes(z))};if(!nc.a.length&&!nc.l)continue}}
    if(JSON.stringify([nc?.l||'',nc?.a||[],nc?.x?1:0])===JSON.stringify([c?.l||'',c?.a||[],c?.x?1:0])){sk++;continue}
    if((c?.a||[]).length||c?.l)occ++;const ym=s.slice(0,7),id=docId(ag,ym),k=s.slice(8)+dj;if(!G.has(id))G.set(id,{ag,ym,p:{}});G.get(id).p[k]=nc;undo.push({ag,ym,k,prev:c?{l:c.l||'',a:c.a||[],x:c.x?1:0}:null});n++;
    const td=xlTdP(x.p);if(td){td.innerHTML=nc?(nc.a||[]).map(z=>rgCh(z[0])).join('')+(nc.l&&nc.l!==a.lieu?`<span class="lieu" style="background:${lieuBg(nc.l)}">${lieuIco(nc.l)}${esc(nc.l)}</span>`:''):'';td.classList.add('xlw')}}
  const non=[...na].map(([k,S])=>`${k} n’est pas attribué à ${etL([...S])}`),W=[...non,...(off.size?[[...off].map(k=>offTxt(k,L[0].p.dj)).join(' ; ')]:[]),...(fe.size?[`congé donné par l’opérateur pour ${etL([...fe])}`]:[]),...(ho.size?[`${etL([...ho])} : pas dans l’équipe à cette date`]:[]),...(o.non?.length?[`pas reconnu : ${o.non.slice(0,6).map(x=>`« ${x} »`).join(', ')}${o.non.length>6?` et ${o.non.length-6} autres`:''}`]:[])],suite=W.length?' '+W.map(w=>capF(w)+'.').join(' '):'';
  if(!n){pzMsg((suite||' Rien à changer.').trim(),!!W.length);return 0}
  pzMsg(`Enregistrement de ${plur(n,'demi-journée','demi-journées')}…`);
  try{await Promise.all([...G.values()].map(g=>saveCells(g.ag,g.ym,g.p)));PZ.undo.push(undo);if(PZ.undo.length>30)PZ.undo.shift();const u=$('#pzUndo');if(u)u.disabled=false;
    const C=[...new Set(L.flatMap(x=>x.a||[]))];if(C.length){RECENT=[...C,...RECENT.filter(x=>!C.includes(x))].slice(0,10);try{localStorage.setItem('cdm-recent',JSON.stringify(RECENT))}catch{}}
    pzMsg(`✓ ${o.fait?o.fait(n):plur(n,'demi-journée enregistrée','demi-journées enregistrées')}${o.dit&&occ?`, dont ${plur(occ,'remplacée','remplacées')}`:''}. Ctrl Z pour annuler.${suite}`,!!W.length)}
  catch{pzMsg('Une partie n’a pas pu être enregistrée. Réessaie.',true);pzRefresh()}
  return n}
const xlVide=()=>{const S=xlSel();if(S)xlPose(S.L.flat().filter(Boolean).map(p=>({p,vide:true})),{fait:n=>plur(n,'demi-journée vidée','demi-journées vidées')})};
/* copier, couper, coller : dans la grille, vers Excel et depuis Excel */
const xlTsv=S=>S.L.map(l=>l.map(p=>p?xlCellT(getCell(p.ag,p.s,p.dj)):'').join('\t')).join('\n');
function xlTab(t){const R=[[]];let c='',g=false;t=t.replace(/\r\n?/g,'\n').replace(/\n+$/,'');for(let i=0;i<t.length;i++){const x=t[i];if(g){if(x==='"'){if(t[i+1]==='"'){c+='"';i++}else g=false}else c+=x}else if(x==='"'&&!c)g=true;else if(x==='\t'){R[R.length-1].push(c);c=''}else if(x==='\n'){R[R.length-1].push(c);c='';R.push([])}else c+=x}R[R.length-1].push(c);return R}
const xlLibre=e=>xlOn()&&!XL.box&&!document.querySelector('dialog[open]')&&!e.target.closest?.('input,textarea,select,[contenteditable]')&&!String(getSelection?.()||'').trim();
for(const k of ['copy','cut'])document.addEventListener(k,e=>{if(!xlLibre(e))return;const S=xlSel();if(!S)return;const t=xlTsv(S);e.clipboardData.setData('text/plain',t);e.preventDefault();XL.clip={t,D:k==='copy'?S.L.map(l=>l.map(p=>p?.s)):null,L:S.L.map(l=>l.map(p=>p?JSON.parse(JSON.stringify(getCell(p.ag,p.s,p.dj)||null)):null))};if(k==='cut')xlVide();else pzMsg(`${plur(S.n,'demi-journée copiée','demi-journées copiées')}. Va sur une autre case et fais Ctrl V.`)});
document.addEventListener('paste',e=>{if(!xlLibre(e))return;const t=e.clipboardData.getData('text/plain').replace(/\r\n?/g,'\n').replace(/\n$/,'');if(!t.trim()&&!XL.clip)return;e.preventDefault();const S=xlSel();if(!S)return;
  const int=XL.clip&&XL.clip.t.replace(/\n$/,'')===t,T=int?XL.clip.L:xlTab(t),h=T.length,w=Math.max(...T.map(l=>l.length)),H=S.b-S.a+1,B=S.d-S.c+1,rep=S.n>1&&H%h===0&&B%w===0,nh=rep?H:h,nw=rep?B:w,non=[],L=[];let bord=0;
  for(let i=0;i<nh;i++)for(let j=0;j<nw;j++){const v=T[i%h]?.[j%w],p=xlP(S.R,S.C,S.a+i,S.c+j);if(!p){if(int?v:String(v||'').trim())bord++;continue}
    if(int){if(v?.l&&v.l===AG[p.ag].lieu)v.l='';if(v){const c=JSON.parse(JSON.stringify(v)),d=XL.clip.D?.[i%h]?.[j%w];if(d&&d!==p.s)c.a=(c.a||[]).map(x=>mkA(x[0],sansRdv(x[1]),x[2]));L.push({p,cell:c})}else L.push({p,vide:true});continue}const lu=xlLit(v);if(lu.vide)continue;non.push(...lu.non);if(lu.a.length||lu.l)L.push({p,a:lu.a,l:lu.l})}
  const uniq=[...new Set(non)];if(!L.length)return pzMsg(uniq.length?`Rien de collé : ${uniq.slice(0,6).map(x=>`« ${x} »`).join(', ')} ne correspond à aucune activité.`:'Rien à coller ici.',true);
  xlPose(L,{non:uniq,dit:1,fait:n=>`${plur(n,'demi-journée collée','demi-journées collées')}${bord?` (${bord} hors de la grille)`:''}`});const z=xlP(S.R,S.C,Math.min(S.a+nh-1,S.R.length-1),Math.min(S.c+nw-1,S.C.length-1));if(z&&(nh>1||nw>1)){XL.a=xlP(S.R,S.C,S.a,S.c);XL.b=z;xlVue()}});
/* souris : un clic choisit, un second clic ouvre le détail, glisser choisit un bloc */
document.addEventListener('pointerdown',e=>{if(route!=='encoder'||PZ.brush||e.pointerType!=='mouse'||e.button>0||narrow())return;const td=e.target.closest('#pgrid td.pc[data-ag]');if(!td)return;e.preventDefault();e.stopImmediatePropagation();if(XL.box)xlValide(0,0);const p={ag:td.dataset.ag,s:td.dataset.d,dj:td.dataset.dj},meme=XL.b&&XL.a&&spK(XL.b.ag,XL.b.s,XL.b.dj)===spK(p.ag,p.s,p.dj)&&XL.a.ag===XL.b.ag&&XL.a.s===XL.b.s&&XL.a.dj===XL.b.dj;XL.drag={p,meme,bouge:false};xlVa(p,e.shiftKey)},true);
document.addEventListener('pointermove',e=>{if(!XL.drag)return;const td=document.elementFromPoint(e.clientX,e.clientY)?.closest('#pgrid td.pc[data-ag]');if(!td)return;const p={ag:td.dataset.ag,s:td.dataset.d,dj:td.dataset.dj};if(XL.b&&p.ag===XL.b.ag&&p.s===XL.b.s&&p.dj===XL.b.dj)return;XL.drag.bouge=true;xlVa(p,true)});
document.addEventListener('pointerup',()=>{const d=XL.drag;XL.drag=null;if(d&&d.meme&&!d.bouge)openEd(d.p.ag,d.p.s,d.p.dj)});
document.addEventListener('pointerdown',e=>{if(XL.b&&!e.target.closest('#pgrid,#xlBox,.pal,dialog,#pzTb'))xlFin()});
/* clavier : dans la petite case, puis sur la grille */
document.addEventListener('keydown',e=>{if(e.target.id==='xlIn'){const k=e.key;if(k==='Enter'||k==='Tab'){e.preventDefault();e.stopPropagation();const s=e.shiftKey?-1:1;return void(k==='Enter'?xlValide(s,0):xlValide(0,s,true))}
    if(k==='Escape'){e.preventDefault();e.stopPropagation();xlFerme();return xlVue()}if(k==='ArrowDown'||k==='ArrowUp'){e.preventDefault();e.stopPropagation();if(XL.L.length){XL.i=(XL.i+(k==='ArrowDown'?1:-1)+XL.L.length)%XL.L.length;xlListe();$('#xlPop .on')?.scrollIntoView({block:'nearest'})}return}e.stopPropagation();return}
  if(!xlOn()||XL.box||document.querySelector('dialog[open]')||!$('#tour').hidden||e.target.closest?.('input,textarea,select,button,a,summary,[contenteditable]'))return;const k=e.key,D={ArrowLeft:[0,-1],ArrowRight:[0,1],ArrowUp:[-1,0],ArrowDown:[1,0]}[k],fin=()=>{e.preventDefault();e.stopPropagation()};
  if((e.ctrlKey||e.metaKey)&&k.toLowerCase()==='a'){fin();const R=xlRows(),C=xlCols();XL.a=xlP(R,C,0,0);XL.b=xlP(R,C,R.length-1,C.length-1);xlVue();return xlDit()}
  if(e.ctrlKey||e.metaKey||e.altKey)return;
  if(D){fin();return xlBouge(D[0],D[1],e.shiftKey)}if(k==='Tab'){fin();return xlBouge(0,e.shiftKey?-1:1,false,true)}if(k==='Enter'){fin();return xlBouge(e.shiftKey?-1:1,0)}
  if(k==='F2'){fin();return openEd(XL.b.ag,XL.b.s,XL.b.dj)}if(k==='Delete'||k==='Backspace'){fin();return xlVide()}if(k==='Escape'){fin();return xlFin()}
  if(/^[1-9]$/.test(k)){fin();const c=favCodes()[+k-1];if(c)xlMet(c);return}
  if(k.length===1&&/[\p{L}+&]/u.test(k)){fin();xlOuvre(k)}},true);
const xlMet=c=>{const S=xlSel();if(S)xlPose(S.L.flat().filter(Boolean).map(p=>({p,a:[c],l:''})),{plus:PZ.mode==='add'&&!info(c)?.abs,seul:S.n===1})};
document.addEventListener('input',e=>{if(e.target.id==='xlIn'){XL.i=0;xlListe()}});
document.addEventListener('mousedown',e=>{const o=e.target.closest('[data-xl]');if(o){e.preventDefault();XL.i=+o.dataset.xl;xlValide(1,0)}});
document.addEventListener('focusout',e=>{if(e.target.id==='xlIn')setTimeout(()=>{if(XL.box&&document.activeElement?.id!=='xlIn')xlFerme()},150)});
addEventListener('scroll',()=>{if(XL.box&&XL.b)xlPlace(xlTdP(XL.b))},true);addEventListener('resize',()=>{if(XL.box&&XL.b)xlPlace(xlTdP(XL.b))});

/* interactions */
let pzDrag=null;
document.addEventListener('pointerdown',e=>{const td=e.target.closest('#pgrid td.pc[data-ag]');if(!td||e.button>0)return;
  pzDrag={mouse:e.pointerType==='mouse',set:new Map([[td.dataset.ag+td.dataset.d+td.dataset.dj,td]])};td.classList.add('sel');if(pzDrag.mouse)e.preventDefault()});
document.addEventListener('pointermove',e=>{if(!pzDrag||!pzDrag.mouse)return;const td=document.elementFromPoint(e.clientX,e.clientY)?.closest('#pgrid td.pc[data-ag]');if(td){const k=td.dataset.ag+td.dataset.d+td.dataset.dj;if(!pzDrag.set.has(k)){pzDrag.set.set(k,td);td.classList.add('sel')}}});
document.addEventListener('pointerup',()=>{if(!pzDrag)return;const L=[...pzDrag.set.values()].map(td=>({ag:td.dataset.ag,s:td.dataset.d,dj:td.dataset.dj}));pzDrag=null;pzApply(L)});
document.addEventListener('pointercancel',()=>{if(pzDrag){pzDrag.set.forEach(td=>td.classList.remove('sel'));pzDrag=null}});
document.addEventListener('click',e=>{
  const t=e.target.closest('[data-pb],[data-pzm],[data-pzs],[data-pzn],[data-pday],[data-pcol],[data-prow],#pzUndo');if(!t||route!=='encoder')return;
  if(t.dataset.pb!==undefined){const [k,...r]=t.dataset.pb.split('|'),v=r.join('|');if(xlOn()&&xlSel()){if(k==='erase')return xlVide();return k==='lieu'?void xlPose(xlSel().L.flat().filter(Boolean).map(p=>({p,a:[],l:v})),{plus:1}):xlMet(v)}pzSetBrush(k==='erase'?{t:'erase'}:k==='lieu'?{t:'lieu',v}:{t:'code',code:v});return}
  if(t.dataset.pzm){PZ.mode=t.dataset.pzm;document.querySelectorAll('[data-pzm]').forEach(b=>b.classList.toggle('on',b===t));return}
  if(t.dataset.pzs){PZ.scope=t.dataset.pzs;if(PZ.scope==='m')mSet(ui,addD(ui.week,2));if(PZ.scope==='d'&&monday(ui.day)!==ui.week)ui.day=workFrom(ui.week,1)[0]||ui.day;return render(true)}
  if(t.dataset.pzn!==undefined){const n=+t.dataset.pzn;
    if(PZ.scope==='d'){ui.day=dGo(ui.day,n);ui.week=monday(ui.day)}
    else if(PZ.scope==='w')ui.week=wGo(ui.week,n);
    else mGo(ui,n);return render(true)}
  if(t.id==='pzUndo')return pzUndo();
  const days=pzDays().filter(isWork),ags=shown(days[0],days[days.length-1]),L=[];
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
  box.innerHTML=sugL.length?sugL.map((o,i)=>`<div class="so${i===sugI?' on':''}" role="option" data-si="${i}">${o.t==='lieu'?`<span class="lieu" style="background:${lieuBg(o.v)}">${lieuIco(o.v)}${esc(o.v)}</span>`:`<span class="chip" style="${bgs(o.v)}">${esc(o.v)}</span>`}<span class="sl">${esc(o.lib)}<small>${esc(o.fam)}</small></span></div>`).join(''):'<div class="none muted" style="padding:10px">Aucune activité ne correspond.</div>';
  box.hidden=false;inp.setAttribute('aria-expanded','true');
}
function sugPick(i){const o=sugL[i];if(!o)return;pzSetBrush(o.t==='lieu'?{t:'lieu',v:o.v}:{t:'code',code:o.v});PZ.q='';const inp=$('#palQ');inp.value='';$('#palSug').hidden=true;inp.setAttribute('aria-expanded','false');$('#palList').innerHTML=palList();pzMsg(PZ.brush?`${o.v} : touche les cases à remplir.`:'')}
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
    if(!erase&&hpAg(x.a,x.s))continue;
    if(!erase&&F.line!=='L'&&!canDo(x.a.id,F.code,x.s)){naA.add(x.a.nom);continue}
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
const cxLoad=()=>planOk()?'':`<div class="empty">Chargement du planning ${cfg.annee}…</div>`;
V.tableau=()=>{
  if(!planOk())return cxLoad();
  if(!canA){const mi=myAgent()?.id;ui.tb.ags=mi&&ui.tb.ags.length===1&&ui.tb.ags[0]===mi?[mi]:[]}
  const {ags:sel,per}=ui.tb;const ag=sel.length===1?sel[0]:'*',team=!sel.length,LIST=team?agents(false):sel.map(id=>AG[id]).filter(Boolean);const E=filt(sel,per);
  const act=E.filter(e=>!e.abs),abs=E.filter(e=>e.abs&&e.r===1&&!isInact(e.code)),ina=E.filter(e=>e.abs&&e.r===1&&isInact(e.code)).length/2;
  const dja=act.filter(e=>e.r===1).length,jab=abs.length/2,cong=abs.filter(e=>e.code==='Congé').length/2;
  const quota=LIST.reduce((s,a)=>s+quotaOf(a),0);
  const tx=dja+abs.length?dja/(dja+abs.length):0;
  const fams=(cfg.familles||[]).filter(f=>f.grp!=='A');
  const prorata=per?1/12:1;
  const fini=(per?`${cfg.annee}-${String(per).padStart(2,'0')}-31`:`${cfg.annee}-12-31`)<TODAY;
  const famPace=fams.map(f=>{const p=act.filter(e=>e.fam===f.nom);const done=p.filter(e=>e.d<=TODAY).length;const ob=team&&objOf(f)?Math.round(objOf(f)*prorata):null;return {f,p,done,ob,pc:ob?p.length/ob:null,k:objEtat(p.length,done,ob,fini)}});
  const famMx=Math.max(1,...famPace.map(x=>Math.max(x.p.length,x.ob||0)));
  const famRows=famPace.map(({f,p,done,ob,pc,k})=>{const n=p.length,w=x=>(100*x/famMx).toFixed(2)+'%';
    return `<div class="obw"><button type="button" class="obr" data-fam="${esc(f.nom)}" title="Voir le détail par code"><span class="obt"><b>${esc(f.nom)}</b>${k?`<span class="pace ${k.cl}" title="${k.det}">${k.t}</span>`:''}${pc!=null?`<span class="obo">planifié / objectif : ${Math.round(pc*100)} %</span>`:''}</span>
     <span class="obb" aria-hidden="true"><i class="r" style="width:${w(done)}"></i><i class="p" style="width:${w(n-done)}"></i>${ob?`<u style="left:${w(ob)}"></u>`:''}</span>
     <span class="obs"><span>Planifié ${n}</span><span>dont réalisé ${done}</span>${ob!=null?`<span>Objectif équipe ${ob}</span>`:''}</span></button>${n?`<button type="button" class="btn obd" aria-haspopup="dialog" aria-label="Voir les dates : ${esc(f.nom)}" data-dz="${esc(JSON.stringify({k:'f',v:f.nom,a:'*',m:per||0}))}">Dates</button>`:''}</div>`}).join('');
  const fam=ui.tb.fam||fams[0]?.nom;
  const EY=filt(sel,0);
  const K=(k,v,t)=>`<button type="button" class="kpi kb${ui.tb.f===k?' on':''}" data-tf="${k}" aria-pressed="${ui.tb.f===k}"><b>${odo(v)}</b><span>${t}</span></button>`;
  const tbAside=`<div class="kpis kv">${K('act',dja,"demi-journées d'activité")}${K('units',act.length,'activités encodées (unités)')}${K('abs',nf(jab),"jours d'absence")}${K('cong',`${nf(cong)} <small class="muted" style="font-size:16px">/ ${quota}</small>`,'congés pris / quota')}${K('inact',nf(ina),'jours d\'inactivité (temps partiel)')}${K('tx',Math.round(tx*100)+' %','taux de présence')}</div>${!canA?`<p class="muted ajh">${team?'Chiffres de toute l\'équipe.':'Tes chiffres personnels.'} Le détail par agent est réservé aux administrateurs.</p>`:'<p class="muted ajh">Touche un chiffre pour voir son détail, puis un nombre du tableau pour voir ses dates.</p>'}`;
  const v=ui.tb.v=(ui.tb.v==='ag'&&!canA)?'fam':(ui.tb.v||'fam');
  // données pour les vignettes
  /* objectifs : on compte les catégories, sans additionner (le surplus de l'une cacherait le manque d'une autre) */
  const obK=famPace.filter(x=>x.k),obQ=k=>obK.filter(x=>x.k.k===k).length,obA=obQ('fait'),obC=obQ('couvert'),obR=obQ('reste');
  const obD=obA===obK.length?(obA<2?'Objectif atteint':'Tous les objectifs sont atteints'):[obR?(fini?plur(obR,'non atteint','non atteints'):obR+'\u00a0à\u00a0atteindre'):'',obC?plur(obC,'couvert','couverts')+' par le planning':''].filter(Boolean).join(' · ');
  const MU=[...Array(12)].map((_,i)=>EY.filter(e=>!e.abs&&e.m===i+1).length),MA=[...Array(12)].map((_,i)=>EY.filter(e=>e.abs&&e.r===1&&!isInact(e.code)&&e.m===i+1).length/2),mxU=Math.max(1,...MU),mxA=Math.max(1,...MA);
  const agD=LIST.map(a=>({a,n:E.filter(x=>x.ag===a.id&&!x.abs&&x.r===1).length})).sort((x,y)=>y.n-x.n),mxG=Math.max(1,...agD.map(x=>x.n));
  const nCode=(cfg.codes||[]).filter(c=>c.fam===fam&&!isOff(c.code)&&isSuivi(c.code)).length;
  const spark=(arr,mx,cl)=>`<span class="tbsp">${arr.map((x,i)=>`<i class="${cl||''}${per===i+1?' on':''}" style="height:${Math.max(4,Math.round(100*x/mx))}%"></i>`).join('')}</span>`;
  const tile=(k,ico,t,d,mini)=>`<button type="button" class="tbt${!ui.tb.f&&v===k?' on':''}" data-tbv="${k}" aria-pressed="${!ui.tb.f&&v===k}"><span class="tbti">${svg(ico,18)}</span><span class="tbtt"><b>${t}</b><small>${d}</small></span><span class="tbtm">${mini}</span></button>`;
  const tiles=`<div class="tbts">${tile('fam','<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>','Objectifs par catégorie',obK.length?obD:`${fams.length} catégories`,obK.length?`<span class="tbbig">${obA} <span class="tbsur">/ ${obK.length}</span></span><small class="muted">${obA<2?'atteint':'atteints'}</small><span class="tbpg"><i style="width:${(100*obA/obK.length).toFixed(1)}%"></i></span>`:`<span class="tbbig">${act.length}</span><small class="muted">activités</small>`)}
    ${tile('mois','<rect x="3" y="4.5" width="18" height="16.5" rx="2.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/>','Mois par mois','Activités et absences sur l\'année',spark(MU,mxU))}
    ${canA?tile('ag','<circle cx="9" cy="7" r="4"/><path d="M2 21v-1a6 6 0 0 1 12 0v1M16 3.5a4 4 0 0 1 0 7M22 21v-1a6 6 0 0 0-4-5.6"/>','Comparer les agents',`${LIST.length} agent(s) · unités par catégorie`,`<span class="tbsp h">${agD.slice(0,8).map(x=>`<i style="height:${Math.max(4,Math.round(100*x.n/mxG))}%"></i>`).join('')}</span>`):''}
    ${tile('code','<path d="M4 6h16M4 12h16M4 18h10"/>','Détail par code',esc(fam||''),`<span class="tbbig">${nCode}</span><small class="muted">codes</small>`)}</div>`;
  const pl=per?MOIS[per-1]+' '+cfg.annee:'année '+cfg.annee;
  let panel;
  if(ui.tb.f)panel=tbFocus(E,ag,per,LIST,team);
  else if(v==='fam'){const doneT=act.filter(e=>e.d<=TODAY).length,fut=act.length&&!doneT,first=act.reduce((m,e)=>!m||e.d<m?e.d:m,'');
    panel=`<section class="crd obl"><div class="obh"><h3>Objectifs par catégorie · ${pl}</h3><span class="obk"><span><i class="r"></i>Réalisé</span><span><i class="p"></i>Planifié à venir</span><span><u></u>Objectif</span></span></div>
  <p class="obn">« Réalisé » ne compte que les activités dont la date est passée (jusqu’au ${esc(fmt(TODAY,{day:'numeric',month:'long',year:'numeric'}))}). « Encore … pour atteindre l’objectif » : l’objectif moins tout ce qui est déjà planifié, réalisé ou à venir. « Objectif couvert par le planning » : ce qui est planifié suffit, il reste à le réaliser.${fut?` La période affichée commence le ${esc(fmt(first,{day:'numeric',month:'long',year:'numeric'}))} : rien n’est encore réalisé, d’où les 0. Ce n’est pas une erreur.`:''}</p>
  ${famRows}<p class="muted obe">Objectif de l’équipe ramené à la période choisie (« Tous les agents »). Touche une catégorie pour son détail par code, « Dates » pour la liste de ses dates.</p></section>`;}
  else if(v==='mois')panel=`<div class="sec"><h3>Mois par mois · ${cfg.annee}</h3><span class="muted" style="font-size:12.5px">Touche un mois du graphique pour filtrer tout le tableau de bord sur ce mois${per?' · touche-le à nouveau pour revenir à l\'année':''}.</span></div>
  <div class="tbm">${MOIS.map((m,i)=>`<button type="button" class="tbmc${per===i+1?' on':''}" data-tbm="${i+1}" title="${m} : ${MU[i]} activité(s), ${nf(MA[i])} j d'absence"><span class="tbmb"><i class="u" style="height:${Math.round(100*MU[i]/mxU)}%"><em>${MU[i]||''}</em></i><i class="a" style="height:${Math.round(100*MA[i]/mxA)}%"><em>${MA[i]?nf(MA[i]):''}</em></i></span><span class="tbml">${MC[i]}</span></button>`).join('')}</div>
  <p class="tbleg"><span><i class="u"></i> activités encodées (unités)</span><span><i class="a"></i> jours d'absence</span></p>${tbMois(EY,per)}`;
  else if(v==='ag')panel=tbAgents(fams,E,LIST,pl,team,per);
  else panel=tbCodes(fams,fam,EY,per,team);
  queueMicrotask(tcFit);
  const ok=[cfg.annee,per,sel.join()].join('|'),go=ODO!==ok;ODO=ok;
  return `<div class="${go?'odo-go':''}">${sideL(tiles+`<div class="tbpan">${panel}</div>`,tbAside,'Chiffres')}</div>`;
};
/* compteurs à rouleaux : chaque colonne porte 20 chiffres et s'arrête sur le vrai ; relancés quand la période ou les personnes changent */
let ODO='';addEventListener('hashchange',()=>{if(location.hash!=='#tableau')ODO=''});
function odo(v){let n=0;const s=String(v),S=[];s.replace(/<[^>]*>|[^<]+/g,x=>{if(x[0]==='<')S.push(x);else S.push('<o-d class="odo">'+[...x].map(c=>/\d/.test(c)?`<o-d class="odo-w"><o-d class="odo-c" style="animation-duration:${(.8+.14*n++).toFixed(2)}s">${Array.from({length:20},(_,i)=>(+c-i+20)%10).join('\n')}</o-d></o-d>`:`<o-d class="odo-f">${c}</o-d>`).join('')+'</o-d>')});
  return `<o-d class="vh">${s.replace(/<[^>]*>/g,'')}</o-d><o-d aria-hidden="true">${S.join('')}</o-d>`}
/* ---------- détail par date : un nombre d'un tableau ouvre les dates qui le composent ----------
   s = {k quoi, v valeur, a qui, m mois (0 = toute la période), x p = jusqu'à aujourd'hui | f = après, u h = compté en demi-journées}
   k : act, dj, f catégorie, sans, c code, cs codes affichés d'une catégorie, abs, mot motif, ina, inav, inae, l lieu, bt total du Bilan (c, a, l)
   a : * = la sélection, + = les personnes du tableau, b = celles du Bilan, sinon un agent. Un rôle sans accès au détail par agent ne voit jamais de prénom. */
const dzb=(h,s,tab)=>`<span class="dzb" role="button" aria-haspopup="dialog" tabindex="${tab?0:-1}" data-dz="${esc(JSON.stringify(s))}">${h}</span>`;
const dzCase=e=>e.target.closest?.('td,th')?.querySelector(':scope>.dzb,:scope>b>.dzb')||null;
let DZ=null;
function dzRecs(s){
  const bi=route==='bilan',tous=agents(false).map(a=>a.id),sel=ui.tb.ags,ids=s.a==='*'?(sel.length?new Set(sel):null):new Set(s.a==='+'?(sel.length?sel:tous):s.a==='b'?(canA&&ui.bi.ags.length?ui.bi.ags:tous):[s.a]);
  const rg=bi&&ui.bi.what!=='__cong'?biRange():null,V=s.k==='cs'?new Set((cfg.codes||[]).filter(c=>c.fam===s.v&&(ui.tb.allc||isSuivi(c.code))).map(c=>c.code)):s.k==='bt'?new Set(biItems().filter(x=>x.t===s.v).map(x=>x.k)):null,FA=new Set(biFams().map(f=>f.nom));
  const dans=(d,m,ag)=>(!ids||ids.has(ag))&&AG[ag]&&(!s.m||m===s.m)&&(!rg||(d>=rg[0]&&d<=rg[1]))&&(!s.x||(s.x==='p')===(d<=TODAY));
  if(s.k==='l'||(s.k==='bt'&&s.v==='l')){const R=[],[a,b]=rg||[cfg.annee+'-01-01',cfg.annee+'-12-31'];for(let d=a;d<=b;d=addD(d,1)){const m=+d.slice(5,7);if((s.m&&m!==s.m)||!isWork(d))continue;for(const ag of tous){if(!dans(d,m,ag))continue;for(const dj of ['M','A']){const v=eff(ag,d,dj);if(!v.ab&&!v.pI&&v.lieu&&(V?V.has(v.lieu):v.lieu===s.v))R.push({d,m,ag,dj,code:v.lieu})}}}return R}
  const un=e=>e.abs&&e.r===1,T={act:e=>!e.abs,dj:e=>!e.abs&&e.r===1,f:e=>!e.abs&&e.fam===s.v,sans:e=>!e.abs&&!FA.has(e.fam),c:e=>e.code===s.v,cs:e=>V.has(e.code),abs:e=>un(e)&&!isInact(e.code),mot:e=>un(e)&&e.code===s.v,ina:e=>un(e)&&isInact(e.code),inav:e=>un(e)&&isInact(e.code)&&e.virt,inae:e=>un(e)&&isInact(e.code)&&!e.virt,bt:e=>V.has(e.code)&&(s.v==='a'?un(e):!e.abs)}[s.k];
  return (s.y?entY(s.y):ENT).filter(e=>dans(e.d,e.m,e.ag)&&T(e))}
function dzOpen(s){
  const E=dzRecs(s),jour=/^(abs|mot|ina|inav|inae|l)$/.test(s.k)||(s.k==='bt'&&s.v!=='c'),seul=!/^[*+b]$/.test(s.a)?s.a:route==='tableau'&&ui.tb.ags.length===1?ui.tb.ags[0]:'',noms=canA&&!seul,anon=!canA&&!seul;
  const rang=new Map(Object.values(AG).sort((a,b)=>a.nom.localeCompare(b.nom,'fr')).map((a,i)=>[a.id,i])),multi=new Set(E.map(e=>e.m)).size>1;let L;
  if(anon){const M=new Map();for(const e of E){const k=[e.d,e.dj,s.k==='dj'?'':e.code].join('|'),g=M.get(k);if(g)g.n+=jour?.5:1;else M.set(k,{d:e.d,f:e.d,dj:e.dj,code:s.k==='dj'?'':e.code,n:jour?.5:1})}L=[...M.values()]}
  else if(jour)L=suites(E,multi&&!seul);
  else{const act=new Map();if(s.k==='dj'){const K=new Set(E.map(e=>e.d+e.dj+e.ag));for(const e of ENT){const k=e.d+e.dj+e.ag;if(!e.abs&&K.has(k))(act.get(k)||act.set(k,[]).get(k)).push(e)}}
    L=E.map(e=>{const X=act.get(e.d+e.dj+e.ag)||[e];return {d:e.d,f:e.d,dj:e.dj,ag:e.ag,code:e.code,X,n:1,h:X.length<2?hTxt(hOf(X[0],e.dj)):'',info:X.map(x=>sansRdv(x.info)).filter(Boolean).join(' · ')}})}
  L.sort((x,y)=>x.d<y.d?-1:x.d>y.d?1:x.dj!==y.dj&&!jour?(x.dj==='M'?-1:1):(rang.get(x.ag)??0)-(rang.get(y.ag)??0)||String(x.code).localeCompare(String(y.code),'fr'));
  const n=L.reduce((a,g)=>a+g.n,0),nJ=new Set(E.map(e=>e.d)).size,y=s.y||cfg.annee,rg=route==='bilan'&&ui.bi.what!=='__cong'?biRange():null;
  const quoi={act:'Activités encodées',dj:'Demi-journées d’activité',f:s.v,sans:'Sans catégorie',c:s.v,cs:s.v,abs:'Jours d’absence',mot:s.v,ina:'Inactivité (temps partiel)',inav:'Inactivité de l’horaire type',inae:'Inactivité encodée',l:lieuNom(s.v),bt:{c:'Activités',a:'Absences',l:'Lieux'}[s.v]}[s.k];
  const quand=s.m?MOIS[s.m-1].toLowerCase()+' '+y:rg?(ui.bi.pq==='r'?`du ${fmt(rg[0],{day:'numeric',month:'short'})} au ${fmt(rg[1],{day:'numeric',month:'short',year:'numeric'})}`:(BIQ.find(x=>x[0]===ui.bi.pq)?.[1]||'')+' '+y):'année '+y,nS=route==='tableau'?ui.tb.ags.length:canA?ui.bi.ags.length:0;
  const qui=seul?AG[seul]?.nom:nS?plur(nS,'agent sélectionné','agents sélectionnés'):'toute l’équipe';
  DZ={s,L,n,nJ,jour,noms,anon,seul,mois:multi&&!(jour&&seul),op:new Set(),titre:[quoi,qui,quand].filter(Boolean).join(' · '),lib:s.k==='c'?info(s.v)?.lib||'':s.k==='cs'?(ui.tb.allc?'Tous les codes de la catégorie':'Codes suivis de la catégorie'):s.x==='p'?'Jusqu’à aujourd’hui inclus':s.x==='f'?'Encodés après aujourd’hui':''};
  const ms=[...new Set(L.map(g=>g.d.slice(0,7)))];DZ.ms=ms;(L.length<=150?ms:[ms.find(m=>m===TODAY.slice(0,7))||ms[0]]).forEach(m=>DZ.op.add(m));
  dzRender()?.querySelector('.mdb')?.scrollTo(0,0)}
function dzRender(){
  const {s,L,n,nJ,jour,noms,anon,op}=DZ,des=jour||anon,codes=new Set(L.map(g=>g.code)).size>1||(s.k==='dj'&&!anon),prec=L.some(g=>g.info),lieu=s.k==='l'||s.v==='l';
  const chip=c=>lieu?`<span class="chip" style="background:${lieuBg(c)}">${esc(c)}</span>`:ch(c),u=k=>jour?(s.u==='h'?plur(2*k,'demi-journée','demi-journées'):plur(k,'jour','jours')):s.k==='dj'?plur(k,'demi-journée','demi-journées'):plur(k,'activité','activités');
  const nc=2+(codes||prec?1:0)+(noms?1:0)+(des?1:0);let av='';
  const jr=s=>dNb(fmt(s,{weekday:'short',day:'numeric'})),deux=noms&&(codes||prec);
  const lig=g=>{const m=g.d===av&&!jour;av=g.d;return `<tr class="rk${m?' dzs':''}" data-day="${g.d}" tabindex="0"><td class="dzd">${m?`<span class="sr">${esc(dJl(g.d))}</span>`:esc(DZ.mois?jr(g.d)+(g.f===g.d?'':'\u00a0→ '+jr(g.f)):dQuand(g))}</td><td class="dzq">${dMom(g.dj,g.n>1&&!anon)}${g.h?`<small>${g.h}</small>`:''}</td>${codes||prec?`<td class="dzc">${codes?(g.X?g.X.map(x=>chip(x.code)).join(' '):g.code?chip(g.code):''):''}${g.info?`<small>${esc(g.info)}</small>`:''}${deux?`<span class="dzn" aria-hidden="true">${esc(AG[g.ag]?.nom||'')}</span>`:''}</td>`:''}${noms?`<td class="dzp">${esc(AG[g.ag]?.nom||'')}</td>`:''}${des?`<td class="n">${nf(s.u==='h'?2*g.n:g.n)}</td>`:''}</tr>`};
  const mo=m=>{const G=L.filter(g=>g.d.startsWith(m)),o=op.has(m);av='';return `<tbody><tr class="dzm"><th colspan="${nc}"><button type="button" data-dzm="${m}" aria-expanded="${o}">${svg('<path d="M9 6l6 6-6 6"/>',14)}<b>${MOIS[+m.slice(5)-1]}</b><span>${u(G.reduce((a,g)=>a+g.n,0))}</span></button></th></tr>${o?G.map(lig).join(''):''}</tbody>`};
  const tout=DZ.mois&&DZ.ms.length>1&&L.length<=1500,ouv=DZ.ms.every(m=>op.has(m));
  return dlg('dzDlg',DZ.titre,`<div class="dzh"><p><b>${u(n)}</b>${nJ&&!(jour&&DZ.seul)?` <span>${n===nJ&&!jour?'':'sur '+plur(nJ,'date','dates')}</span>`:''}${DZ.lib?`<small>${esc(DZ.lib)}</small>`:''}</p>${tout?`<button type="button" class="btn" data-dzall="${ouv?0:1}">${ouv?'Tout replier':'Tout déplier'}</button>`:''}<button type="button" class="btn" data-dzcp>Copier pour Excel</button></div>
  ${L.length?`<div class="dzw"><table class="t dzt${deux?' dz2':''}"><thead><tr><th>Date</th><th>Moment</th>${codes||prec?`<th>${lieu?'Lieu':codes?(jour?'Motif':'Activité'):'Précision'}</th>`:''}${noms?'<th class="dzp">Agent</th>':''}${des?`<th class="n">${jour?(s.u==='h'?'Demi-j.':'Jours'):'Nombre'}</th>`:''}</tr></thead>${DZ.mois?DZ.ms.map(mo).join(''):`<tbody>${L.map(lig).join('')}</tbody>`}</table></div><p class="muted dzf">Touche une ligne pour ouvrir ce jour dans le planning.</p>`:'<div class="empty">Aucune date.</div>'}`,680)}
function dzCopie(){const {L,jour,noms,anon,s}=DZ,tab=x=>String(x??'').replace(/[\t\r\n]+/g,' '),lieu=s.k==='l'||s.v==='l',H=['Date','Moment',...(jour||anon?[]:['Heures']),lieu?'Lieu':jour?'Motif':'Code',...(jour||lieu?[]:['Libellé']),...(anon?[]:['Agent']),...(jour||anon?[]:['Précision']),jour?'Jours':'Nombre'];
  return [H,...L.map(g=>{const X=g.X||[g];return [dFr(g.d)+(g.f===g.d?'':' au '+dFr(g.f)),g.dj==='J'?'Journée':g.dj==='M'?'Matin':'Après-midi',...(jour||anon?[]:[g.h]),X.map(x=>x.code).join(' + '),...(jour||lieu?[]:[X.map(x=>info(x.code)?.lib||'').join(' + ')]),...(anon?[]:[AG[g.ag]?.nom]),...(jour||anon?[]:[g.info]),String(g.n).replace('.',',')]}),['Total',...Array(H.length-2).fill(''),String(DZ.n).replace('.',',')]].map(r=>r.map(tab).join('\t')).join('\n')}
const dzVa=b=>{if(!b)return;b.focus({preventScroll:true});dzOpen(JSON.parse(b.dataset.dz))};
document.addEventListener('click',e=>{const b=e.target.closest('[data-dz]')||dzCase(e);if(b)return dzVa(b);
  const r=e.target.closest('tr.dzr');if(r&&!String(getSelection()||'').trim())return dzVa(r.querySelector('.tct .dzb'));
  const m=e.target.closest('[data-dzm]'),a=e.target.closest('[data-dzall]'),c=e.target.closest('[data-dzcp]');
  if(m){const k=m.dataset.dzm;DZ.op.has(k)?DZ.op.delete(k):DZ.op.add(k);dzRender();document.querySelector(`[data-dzm="${k}"]`)?.focus({preventScroll:true})}
  if(a){DZ.op=new Set(a.dataset.dzall==='1'?DZ.ms:[]);dzRender();document.querySelector('[data-dzall]')?.focus()}
  if(c)navigator.clipboard.writeText(dzCopie()).then(()=>{c.textContent='Copié : colle dans Excel';setTimeout(()=>{c.textContent='Copier pour Excel'},2500)},()=>{c.textContent='Copie refusée par le navigateur'})});
/* au clavier : Entrée ouvre, les flèches passent d'un nombre à l'autre */
document.addEventListener('keydown',e=>{const b=e.target.closest?.('.dzb');if(!b)return;if(e.key==='Enter'||e.key===' '){e.preventDefault();return dzVa(b)}
  const v={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!v)return;e.preventDefault();let c=b.closest('td,th'),tr=c.parentElement;const R=[...tr.closest('table').rows],i=c.cellIndex;let y=R.indexOf(tr),x=i;
  for(;;){x+=v[0];y+=v[1];const d=R[y]?.cells[x];if(!d)return;const n=d.querySelector('.dzb');if(n&&d.offsetParent){n.focus();return}}});
/* Tableau de bord : tableaux par personne. Prénoms à gauche et ligne « Total » en haut figés, tri par colonne.
   C = colonnes {k,t,tq?,tot?,h? teinte,f? affichage,som? total,z? montrer le zéro} ; L = [{a,v:[…]}] ; st = [colonne, 1 décroissant | -1 croissant] ; o = {cls,nom,click,bar,m mois affiché} ; une colonne avec q=[quoi,valeur] ouvre ses dates */
function agTab(id,C,L,st,o={}){
  const [sk,sens]=st||['nom',1],si=C.findIndex(c=>c.k===sk),n=L.length,T=C.map((c,i)=>c.som?c.som(L):L.reduce((s,r)=>s+(r.v[i]||0),0)),mx=C.map((_,i)=>Math.max(0,...L.map(r=>r.v[i]||0)));
  if(si>=0)L=[...L].sort((x,y)=>(x.v[si]==null)-(y.v[si]==null)||sens*(y.v[si]-x.v[si]));
  const cl=c=>`n${c.tq?' tq':''}${c.tot?' tct':''}${/\s/.test(c.t)?'':' nw'}`,cp=(c,v)=>v==null?'':c.f?c.f(v,true):String(v).replace('.',','),val=(c,v,tt)=>v==null?'—':c.f?c.f(v,false,tt):v||c.z?nf(v):'<span aria-label="0">·</span>',nul=(c,v)=>!v&&!c.z&&!c.f?' z':'',lib=s=>esc(s).replace(/ (&amp;|:) /g,'\u00a0$1 ');
  const tri=(k,l)=>{if(n<2)return l;const on=k===(si>=0?sk:'nom');return `<button type="button" data-tas="${esc(k)}" title="${k==='nom'?'Remettre l’ordre habituel':'Trier par cette colonne'}">${l}<span aria-hidden="true">${on?(sens<0?' ▴':' ▾'):''}</span></button>`},ar=k=>k==='nom'?(si<0?'other':'none'):k===sk?(sens<0?'ascending':'descending'):'none';
  const iT=C.some(c=>c.tot)?C.findIndex(c=>c.tot):0,dat=(i,v,h,ag)=>v&&C[i].q?dzb(h,{k:C[i].q[0],v:C[i].q[1],u:C[i].u,a:ag,m:o.m||0},i===iT):h;
  return `<div class="tcbox"><div class="wrap tcw" tabindex="0" role="region" aria-label="${esc(o.nom||'')}"><table class="t tc ta ${o.cls||''}" id="${id}"><thead><tr><th class="tcc" data-cp="Agent" aria-sort="${ar('nom')}">${tri('nom','Agent')}</th>${C.map(c=>`<th class="${cl(c)}" data-cp="${esc(c.t)}" aria-sort="${ar(c.k)}">${tri(c.k,lib(c.t))}</th>`).join('')}${o.bar?'<th class="tcb"></th>':''}</tr>
  ${n>1?`<tr class="tcr"><th class="tcc" scope="row" data-cp="Total">Total<small>${plur(n,'agent','agents')}</small></th>${T.map((v,i)=>`<th class="${cl(C[i])}${nul(C[i],v)}" data-cp="${cp(C[i],v)}">${dat(i,v,val(C[i],v,true),'+')}</th>`).join('')}${o.bar?'<th class="tcb"></th>':''}</tr>`:''}</thead>
  <tbody>${L.map(r=>{const b=o.bar?.(r);return `<tr${o.click?` class="rk" data-tag="${r.a.id}" tabindex="0"`:''}><td class="tcc"${o.click?` title="${esc(o.click+' '+r.a.nom)}"`:''}>${esc(r.a.nom)}</td>${r.v.map((v,i)=>{const te=C[i].h&&v&&n>1;return `<td class="${cl(C[i])}${nul(C[i],v)}${te?' th':''}" data-cp="${cp(C[i],v)}"${te?` style="--h:${Math.round(6+34*v/mx[i])}%"`:''}>${dat(i,v,val(C[i],v),r.a.id)}</td>`}).join('')}${o.bar?`<td class="tcb"><div class="bar${b[2]==null?'':' bq'}" aria-hidden="true"><i style="width:${b[1]?Math.min(100,100*b[0]/b[1]):0}%"></i>${b[2]==null?'':`<b style="left:${100*b[2]/b[1]}%"></b>`}</div></td>`:''}</tr>`}).join('')}</tbody></table></div></div>`;
}
/* Tableau de bord : comparer les agents. Prénoms à gauche, total de l'équipe en haut et total des activités à droite restent figés */
function tbAgents(fams,E,LIST,pl,team,per){
  const par=new Map(LIST.map(a=>[a.id,[]]));for(const e of E)par.get(e.ag)?.push(e);const nomF=new Set(fams.map(f=>f.nom)),sansCat=E.some(e=>!e.abs&&!nomF.has(e.fam));
  const C=[{k:'abs',q:['abs'],t:'Jours d’absence',v:e=>e.filter(x=>x.abs&&x.r===1&&!isInact(x.code)).length/2},{k:'cong',q:['mot','Congé'],t:'dont congés',v:e=>e.filter(x=>x.abs&&x.r===1&&x.code==='Congé').length/2},{k:'dj',q:['dj'],t:'Demi-j. d’activité',v:e=>e.filter(x=>!x.abs&&x.r===1).length,tq:1},
    ...fams.map((f,i)=>({k:'f:'+f.nom,q:['f',f.nom],t:f.nom,h:1,tq:!i,v:e=>e.filter(x=>x.fam===f.nom).length})),...(sansCat?[{k:'sans',q:['sans'],t:'Sans catégorie',h:1,v:e=>e.filter(x=>!x.abs&&!nomF.has(x.fam)).length}]:[]),{k:'tot',q:['act'],t:'Total activités',tot:1,v:e=>e.filter(x=>!x.abs).length}];
  const L=LIST.map(a=>({a,v:C.map(c=>c.v(par.get(a.id)))}));
  return `<div class="sec"><h3>Comparer les agents · ${pl}</h3>${team?'':'<button type="button" class="btn" data-tag="*">Toute l’équipe</button>'}<button class="btn" data-copy="tAg">Copier pour Excel</button></div>
  <p class="muted tcm">Touche un nombre pour voir ses dates, un prénom pour voir seulement ses chiffres, un titre de colonne pour trier.${L.length>1?' Plus la case est foncée, plus le nombre est élevé dans sa colonne.':''}</p>
  ${agTab('tAg',C,L,ui.tb.as,{nom:'Comparer les agents',click:'Voir seulement les chiffres de',m:per})}`;
}
/* Tableau de bord : mois par mois, les mêmes chiffres en tableau (chaque nombre ouvre ses dates) */
function tbMois(EY,per){
  const y=+cfg.annee,cur=per||(+TODAY.slice(0,4)===y?+TODAY.slice(5,7):0),mc=i=>`n${i%3===0?' tq':''}${cur===i+1?' tnow':''}`;
  const R=[['Activités encodées','act','',e=>!e.abs,1],['Demi-journées d’activité','dj','',e=>!e.abs&&e.r===1,1],['Jours d’absence','abs','',e=>e.abs&&e.r===1&&!isInact(e.code),.5],['dont congés','mot','Congé',e=>e.abs&&e.r===1&&e.code==='Congé',.5]].map(([t,k,v,f,p])=>{const m=Array(12).fill(0);for(const e of EY)if(f(e))m[e.m-1]+=p;return {t,k,v:v||undefined,m,s:m.reduce((a,b)=>a+b,0)}});
  const c=(r,v,m,cl)=>`<td class="${cl}${v?'':' z'}" data-cp="${String(v).replace('.',',')}">${v?dzb(nf(v),{k:r.k,v:r.v,a:'*',m},!m):'<span aria-label="0">·</span>'}</td>`;
  return `<div class="sec"><h3>En nombres</h3><button class="btn" data-copy="tMois">Copier pour Excel</button></div>
  <p class="muted tcm">Touche un nombre pour voir ses dates.</p>
  <div class="tcbox"><div class="wrap tcw" tabindex="0" role="region" aria-label="Mois par mois, en nombres"><table class="t tc tm" id="tMois"><thead><tr><th class="tcc" data-cp="${y}"></th>${MC.map((m,i)=>`<th class="${mc(i)}">${m}</th>`).join('')}<th class="n tct">Total</th></tr></thead>
  <tbody>${R.map(r=>`<tr class="dzr"><td class="tcc">${r.t}</td>${r.m.map((v,i)=>c(r,v,i+1,mc(i))).join('')}${c(r,r.s,0,'n tct')}</tr>`).join('')}</tbody></table></div></div>`}
/* Tableau de bord : détail par code. Codes à gauche, total du mois en haut et total de l'année à droite restent figés */
function tbCodes(fams,fam,EY,per,team){
  const F=fams.find(f=>f.nom===fam),y=+cfg.annee,cur=per||(+TODAY.slice(0,4)===y?+TODAY.slice(5,7):0),som=L=>L.reduce((a,b)=>a+b,0);
  const L=(cfg.codes||[]).filter(c=>c.fam===fam&&(ui.tb.allc||isSuivi(c.code))).map(c=>{const m=Array(12).fill(0);for(const e of EY)if(e.code===c.code)m[e.m-1]++;return {c,m,t:som(m),ob:team?+objOf(c)||0:0}});
  if(ui.tb.cs==='t')L.sort((a,b)=>b.t-a.t);
  const cat=EY.filter(e=>!e.abs&&e.fam===fam),done=cat.filter(e=>e.d<=TODAY).length,ob=team&&F?+objOf(F)||0:0,k=objEtat(cat.length,done,ob,y+'-12-31'<TODAY);
  const S=new Set(L.map(r=>r.c.code)),M=Array(12).fill(0);for(const e of EY)if(S.has(e.code))M[e.m-1]++;/* un code présent deux fois ne compte qu'une fois */
  const T=som(M),hors=ui.tb.allc?0:Math.max(0,cat.length-T),avOb=L.some(r=>r.ob),z=L.filter(r=>!r.t&&!r.ob),plie=z.length&&z.length<L.length;
  const pc=(n,o)=>o?Math.round(100*n/o)+' %':'',mc=i=>`n${i&&i%3===0?' tq':''}${cur===i+1?' tnow':''}`;
  const tri=(id,lib)=>{const on=(ui.tb.cs||'c')===id;return `<button type="button" data-tcs="${id}" title="${id==='t'?'Trier du plus grand au plus petit total':'Garder l’ordre des Paramètres'}">${lib}<span aria-hidden="true">${on?' ▾':''}</span></button>`};
  const num=(v,cl,q,tag='td')=>`<${tag} class="${cl}${v?'':' z'}" data-cp="${v}">${v?dzb(nf(v),q):'<span aria-label="0">·</span>'}</${tag}>`,dc=(c,m)=>({k:'c',v:c.code,a:'*',m});
  const ligne=r=>`<tr${r.t?' class="dzr"':''}${plie&&!r.t&&!r.ob&&!ui.tb.cz?' hidden':''}><td class="tcc" data-cp="${esc(r.c.code)}">${esc(r.c.code)}<small>${esc(r.c.lib||'')}</small></td><td class="tcl">${esc(r.c.lib||'')}</td>${r.m.map((v,i)=>num(v,mc(i),dc(r.c,i+1))).join('')}<td class="n tct" data-cp="${r.t}">${r.t?dzb(nf(r.t),dc(r.c,0),true):nf(r.t)}</td>${avOb?`<td class="n tco">${r.ob?nf(r.ob):''}</td><td class="n tcp">${pc(r.t,r.ob)}</td>`:''}</tr>`;
  const V1=plie?L.filter(r=>r.t||r.ob):L,V2=plie?z:[];
  return `<div class="sec"><h3>Détail par code · année ${y}</h3><button class="btn" data-copy="tCode">Copier pour Excel</button></div>
  <div class="tbfc">${fams.map(f=>`<button type="button" class="tbfb${f.nom===fam?' on':''}" data-fam="${esc(f.nom)}"><span class="sw" style="background:${GRP[f.grp]?.[0]}"></span>${esc(f.nom)}</button>`).join('')}</div>
  <p class="tcs"><b>${plur(cat.length,'activité planifiée','activités planifiées')}</b><span>dont ${plur(done,'réalisée','réalisées')}</span>${ob?`<span>Objectif équipe ${nf(ob)}</span><span class="pace ${k.cl}" title="${k.det}">${k.t}</span>`:''}</p>
  <p class="muted tcm">Touche un nombre pour voir ses dates, un code pour toutes ses dates de l’année. ${ui.tb.allc?'Tous les codes de la catégorie.':`Codes suivis uniquement (réglage dans Paramètres → Activités)${hors?` : ${plur(hors,'activité','activités')} avec un code non suivi ${hors<2?'n’est pas comptée':'ne sont pas comptées'} dans ce tableau`:''}.`} <button type="button" class="lnk" data-tballc>${ui.tb.allc?'N\'afficher que les codes suivis':'Afficher aussi les codes non suivis'}</button></p>
  ${L.length?`<div class="tcbox"><div class="wrap tcw" tabindex="0" role="region" aria-label="Détail par code, ${esc(fam)}"><table class="t tc${avOb?' avob':''}" id="tCode"><thead><tr><th class="tcc" data-cp="Code" aria-sort="${ui.tb.cs==='t'?'none':'other'}">${tri('c','Code')}</th><th class="tcl">Libellé</th>${MC.map((m,i)=>`<th class="${mc(i)}">${m}</th>`).join('')}<th class="n tct" data-cp="Total" aria-sort="${ui.tb.cs==='t'?'descending':'none'}">${tri('t','Total')}</th>${avOb?'<th class="n tco">Objectif</th><th class="n tcp">%</th>':''}</tr>
  <tr class="tcr"><th class="tcc" scope="row" data-cp="Total">Total<small>par mois</small></th><th class="tcl" data-cp="">${plur(V1.length,'code','codes')}</th>${M.map((v,i)=>num(v,mc(i),{k:'cs',v:fam,a:'*',m:i+1},'th')).join('')}<th class="n tct" data-cp="${T}">${T?dzb(nf(T),{k:'cs',v:fam,a:'*',m:0},true):nf(T)}</th>${avOb?`<th class="n tco">${ob&&!hors?nf(ob):''}</th><th class="n tcp">${hors?'':pc(T,ob)}</th>`:''}</tr></thead>
  <tbody>${V1.map(ligne).join('')}${plie?`<tr class="tcz"><td colspan="${avOb?17:15}"><button type="button" class="lnk" data-tcz aria-expanded="${!!ui.tb.cz}">${ui.tb.cz?`Masquer ${z.length<2?'le code':'les '+z.length+' codes'} sans activité`:`Afficher ${z.length<2?'le code':'les '+z.length+' codes'} sans activité en ${y}`}</button></td></tr>`:''}${V2.map(ligne).join('')}</tbody></table></div></div>`:'<div class="empty">Aucun code suivi dans cette catégorie.</div>'}`;
}
/* le tableau occupe la hauteur libre : une seule barre de défilement, totaux toujours visibles */
function tcFit(){const w=document.querySelector('.tcw');if(!w)return;w.querySelectorAll('td.tcl').forEach(c=>{if(c.scrollWidth>c.clientWidth)c.title=c.textContent});const t0=w.querySelector('table.ta');if(t0)t0.style.setProperty('--thh',t0.tHead.rows[0].getBoundingClientRect().height+'px');const nav=document.querySelector('.bnav'),b=nav&&getComputedStyle(nav).position==='fixed'&&getComputedStyle(nav).display!=='none'?nav.offsetHeight:0,H=innerHeight-b,h=H-(w.getBoundingClientRect().top+scrollY)-16;w.style.setProperty('--tch',Math.round(h>=340?h:Math.max(300,H-150))+'px')}
addEventListener('resize',()=>{if(route==='tableau')tcFit()});
document.addEventListener('click',e=>{const s=e.target.closest('[data-tcs]'),z=e.target.closest('[data-tcz]'),a=e.target.closest('[data-tas]');if(!s&&!z&&!a)return;if(s)ui.tb.cs=s.dataset.tcs;else if(z)ui.tb.cz=!ui.tb.cz;else{const k=a.dataset.tas,f=ui.tb.f,dir=a.closest('th').getAttribute('aria-sort'),n=k==='nom'?(f?['nom',1]:null):[k,dir==='descending'?-1:1];if(f)(ui.tb.fs=ui.tb.fs||{})[f]=n;else ui.tb.as=n}const w=document.querySelector('.tcw'),x=w?.scrollLeft||0,h=w?.scrollTop||0;body();const n=document.querySelector('.tcw');if(n){n.scrollLeft=x;if(z)n.scrollTop=h}document.querySelector(s?`[data-tcs="${s.dataset.tcs}"]`:a?`[data-tas="${CSS.escape(a.dataset.tas)}"]`:'[data-tcz]')?.focus({preventScroll:true})});
function tbFocus(E,ag,per,LIST,team){
  const f=ui.tb.f,agg=!canA&&team,ags=agg?[{id:'*',nom:'Équipe',quota:LIST.reduce((s,a)=>s+quotaOf(a),0)}]:LIST,pl=per?MOIS[per-1]+' '+cfg.annee:'année '+cfg.annee;
  const T={act:'Demi-journées d’activité',units:'Activités encodées',abs:'Jours d’absence',cong:'Congés',inact:'Inactivité (temps partiel)',tx:'Taux de présence'}[f];
  const seul=ags.length===1,by=a=>a.id==='*'?E:E.filter(e=>e.ag===a.id);
  const head=(hint='')=>`<div class="sec" id="tbF"><h3>${T} · ${agg?'toute l’équipe':team?'par agent':ag!=='*'?esc(AG[ag]?.nom):LIST.length+' agents sélectionnés'} · ${pl}</h3>${!team&&canA?'<button type="button" class="btn" data-tag="*">Toute l’équipe</button>':''}<button class="btn" data-copy="tF">Copier pour Excel</button><button class="btn" data-tf="">Fermer le détail</button></div>${hint?`<p class="muted tcm">${hint}</p>`:''}`;
  if(ag!=='*'&&(f==='abs'||f==='cong'||f==='inact')){const J=by(ags[0]).filter(e=>e.abs&&e.r===1&&(f==='abs'?!isInact(e.code):f==='inact'?isInact(e.code):e.code==='Congé')),q=quotaOf(ags[0]),re=q-J.length/2;
    return head((J.length?'Touche une ligne pour ouvrir ce jour.':'')+(f==='cong'&&!per?` Quota : ${nf(q)} jours, ${re<0?'dépassé de '+nf(-re):'il en reste '+nf(re)}.`:''))+tbDates(J,T)}
  let G=ags.map(a=>{const e=by(a),act=e.filter(x=>!x.abs),abs=e.filter(x=>x.abs&&x.r===1&&!isInact(x.code)),ina=e.filter(x=>x.abs&&x.r===1&&isInact(x.code)),dj=act.filter(x=>x.r===1).length,par={};
    for(const x of abs)par[x.code]=(par[x.code]||0)+.5;
    return {a,dj,u:act.length,ina:ina.length/2,inaV:ina.filter(x=>x.virt).length/2,jab:abs.length/2,cong:par['Congé']||0,q:a.id==='*'?a.quota:quotaOf(a),par}});
  const som=k=>G.reduce((s,g)=>s+g[k],0),max=k=>Math.max(1,...G.map(g=>g[k])),pct=(v,x)=>v==null?(x?'':'—'):Math.round(v*100)+' %',taux=(d,j)=>d+2*j?d/(d+2*j):null;
  let C,V,bar,st,cls='',note='';
  if(f==='inact'&&!seul){const n=G.length;G=G.filter(g=>g.ina);if(!G.length)return head()+'<div class="empty">Aucun jour d’inactivité sur la période.</div>';if(n>G.length)note=` Sans jour d’inactivité : ${plur(n-G.length,'agent','agents')}.`}
  if(f==='act'){C=[{k:'dj',q:['dj'],t:'Demi-journées'}];V=g=>[g.dj];bar=g=>[g.dj,max('dj')]}
  if(f==='units'){C=[{k:'u',q:['act'],t:'Activités'}];V=g=>[g.u];bar=g=>[g.u,max('u')]}
  if(f==='inact'){C=[{k:'ina',q:['ina'],t:'Jours'},{k:'v',q:['inav'],t:'dont horaire type'},{k:'e',q:['inae'],t:'dont encodés'}];V=g=>[g.ina,g.inaV,g.ina-g.inaV];bar=g=>[g.ina,max('ina')]}
  if(f==='abs'){const types=(cfg.absences||[]).map(x=>x.nom).filter(n=>!isInact(n)),vus=types.filter(n=>G.some(g=>g.par[n]));for(const g of G)for(const n in g.par)if(!vus.includes(n))vus.push(n);
    C=[...vus.map(n=>({k:'t:'+n,q:['mot',n],t:n})),{k:'jab',q:['abs'],t:'Total jours',tot:1}];V=g=>[...vus.map(n=>g.par[n]||0),g.jab];cls='tfl';const m=types.filter(n=>!vus.includes(n));note=m.length?` Motifs sans aucun jour : ${m.map(esc).join(', ')}.`:''}
  if(f==='cong'&&per){C=[{k:'p',q:['mot','Congé'],t:'Pris'},{k:'q',t:'Quota de l’année',z:1}];V=g=>[g.cong,g.q];bar=g=>[g.cong,max('cong')];st=['p',1]}
  else if(f==='cong'){const r=(v,tt)=>(v<0&&!tt?'<span class="pace p-late">dépassé</span> ':'')+nf(v).replace('-','−'),m=Math.max(1,...G.map(g=>Math.max(g.cong,g.q)));C=[{k:'p',q:['mot','Congé'],t:'Pris'},{k:'q',t:'Quota',z:1},{k:'r',t:'Reste',f:(v,x,tt)=>x?String(v).replace('.',','):r(v,tt)}];V=g=>[g.cong,g.q,g.q-g.cong];bar=g=>[g.cong,m,g.q];st=['p',1];cls='tfc';note=' <span class="bqn">Sur la barre, le petit trait marque le quota.</span>'}
  if(f==='tx'){C=[{k:'dj',q:['dj'],t:'Activité (demi-j.)'},{k:'j',q:['abs'],u:'h',t:'Absence (demi-j.)'},{k:'tx',t:'Taux',f:pct,som:()=>taux(som('dj'),som('jab'))}];V=g=>[g.dj,g.jab*2,taux(g.dj,g.jab)];bar=g=>[taux(g.dj,g.jab)||0,1];st=['tx',-1]}
  st=ui.tb.fs?.[f]||st||[C.at(-1).tot?C.at(-1).k:C[0].k,1];
  const L=G.map(g=>({a:g.a,g,v:V(g)}));
  if(L.length<2&&f!=='tx'&&f!=='cong'){bar=null;cls='tfl'}
  const tri=L.length>1?'un titre de colonne pour trier':'',voir=canA&&!seul?'un prénom pour voir seulement ses chiffres':'',aide=['un nombre pour voir ses dates',voir,tri].filter(Boolean).join(', ');
  return head(((aide?`Touche ${aide}.`:'')+note).trim())+agTab('tF',C,L,st,{nom:T,cls:'tf '+cls,click:!canA||seul?'':'Voir seulement les chiffres de',m:per,bar:bar&&(r=>bar(r.g))});
}
/* une seule personne : ses jours d'absence, les journées entières qui se suivent sur une même ligne */
/* demi-journées → journées, puis journées entières qui se suivent → une seule ligne ; mois = couper à la fin de chaque mois */
function suites(L,mois){
  const G=new Map(),S=[],suit=(a,b)=>{let s=addD(a,1);while(s<b&&!isWork(s))s=addD(s,1);return s===b};
  for(const e of L){const k=e.ag+'|'+e.code;(G.get(k)||G.set(k,[]).get(k)).push(e)}
  for(const P of G.values()){const J=[];P.sort((x,y)=>x.d<y.d?-1:x.d>y.d?1:x.dj>y.dj?-1:1).forEach(e=>{const g=J.at(-1);if(g&&g.d===e.d)g.dj='J';else J.push({d:e.d,code:e.code,ag:e.ag,dj:e.dj})});let p=null;
    for(const g of J)if(p&&p.dj==='J'&&g.dj==='J'&&!(mois&&p.d.slice(0,7)!==g.d.slice(0,7))&&suit(p.f,g.d)){p.f=g.d;p.n++}else S.push(p={...g,f:g.d,n:g.dj==='J'?1:.5})}
  return S.sort((x,y)=>x.d<y.d?-1:x.d>y.d?1:x.dj===y.dj?0:x.dj==='M'?-1:1)}
const dMom=(dj,s,sv)=>dj==='J'?dji('M',sv||13)+dji('A',sv||13)+(s?' Journées':' Journée'):dj==='M'?dji('M',sv||13)+' Matin':dji('A',sv||13)+' Après-midi',dNb=s=>s.replace(/ /g,'\u00a0'),dJl=s=>dNb(fmt(s,{weekday:'short',day:'numeric',month:'long'})),dFr=s=>s.split('-').reverse().join('/');
const dQuand=g=>g.f===g.d?dJl(g.d):`${g.d.slice(5,7)===g.f.slice(5,7)?dNb(fmt(g.d,{weekday:'short',day:'numeric'})):dJl(g.d)}\u00a0→ ${dJl(g.f)}`;
function tbDates(L,nom){
  const S=suites(L);
  const tot=S.reduce((s,g)=>s+g.n,0),par={};for(const g of S)par[g.code]=(par[g.code]||0)+g.n;
  if(!S.length)return '<div class="empty">Aucun jour sur la période.</div>';
  return `<div class="tcbox"><div class="wrap tcw" tabindex="0" role="region" aria-label="${esc(nom)}"><table class="t tc ta tf tfd" id="tF"><thead><tr><th class="tcc">Date</th><th>Moment</th><th>Motif</th><th class="n tct">Jours</th></tr>
  <tr class="tcr"><th class="tcc" scope="row" data-cp="Total">Total</th><th></th><th>${Object.entries(par).length>1?Object.entries(par).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`${esc(k)} ${nf(v)}`).join(' · '):''}</th><th class="n tct" data-cp="${String(tot).replace('.',',')}">${nf(tot)}</th></tr></thead>
  <tbody>${S.map(g=>`<tr class="rk" data-day="${g.d}" tabindex="0" title="${g.f===g.d?'Voir ce jour':'Voir le premier jour'}"><td class="tcc" data-cp="${dFr(g.d)}${g.f===g.d?'':' au '+dFr(g.f)}">${esc(dQuand(g))}</td><td data-cp="${g.dj==='J'?'Journée':g.dj==='M'?'Matin':'Après-midi'}">${dMom(g.dj,g.n>1)}</td><td data-cp="${esc(g.code)}">${ch(g.code)}</td><td class="n tct" data-cp="${String(g.n).replace('.',',')}">${nf(g.n)}</td></tr>`).join('')}</tbody></table></div></div>`;
}
const anSel=()=>`<label>Année<select id="cxY">${yrList().map(y=>`<option ${y===+cfg.annee?'selected':''}>${y}</option>`).join('')}</select></label>`;
document.addEventListener('change',e=>{if(e.target.id!=='cxY')return;ui.yC=+e.target.value;ui.bi.d1=ui.bi.d2='';ui.bi.open=[];/* quelqu'un qui n'est pas dans l'équipe cette année-là quitte la sélection */if(planOk(ui.yC))for(const o of [ui.tb,ui.bi])o.ags=o.ags.filter(id=>AG[id]&&agYr(AG[id],ui.yC));render(true)});
const perSel=(id,v)=>`${anSel()}<label>Période<select id="${id}"><option value="0">Toute l’année</option>${MOIS.map((m,i)=>`<option value="${i+1}" ${v===i+1?'selected':''}>${m}</option>`).join('')}</select></label>`;
V.tableau.ctl=()=>{const mi=myAgent();if(canA)return `${agPick('tb','Agents')}${perSel('tbPer',ui.tb.per)}<button class="btn pri" id="tbPdf" title="Synthèse de l'année pour l'équipe : objectifs, congés, TAD">Rapport PDF</button>`;
  const me1=mi&&ui.tb.ags[0]===mi.id;
  return `<div class="grp" role="group" aria-label="Chiffres de"><button type="button" class="btn${me1?'':' pri'}" data-tbme="0">Équipe</button>${mi?`<button type="button" class="btn${me1?' pri':''}" data-tbme="1">Mes chiffres</button>`:''}</div>${perSel('tbPer',ui.tb.per)}`};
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
function congOf(agId,y){const r={cp:0,cf:0,rp:0,rf:0,m:{}};const C='Congé',RC=RECUP();
  for(const e of y?entY(y):ENT){if(e.ag!==agId||!e.abs||e.r!==1||(e.code!==C&&e.code!==RC))continue;const k=(e.code===C?'c':'r')+(e.d<=TODAY?'p':'f');r[k]+=.5;const mm=r.m[e.m]||(r.m[e.m]={cp:0,cf:0,rp:0,rf:0});mm[k]+=.5}
  return r}
function biConges(cols){const OPEN=new Set(ui.bi.open),late=TODAY>=cfg.annee+'-10-01'&&TODAY.startsWith(String(cfg.annee));let T={q:0,cp:0,cf:0,rp:0,rf:0};
  const RCn=RECUP(),dn=(v,mot,x,a,m,tb)=>v?dzb(nf(v),{k:'mot',v:mot,x,a,m:m||0},tb):nf(v);
  const rows=cols.map(a=>{const c=congOf(a.id),q=quotaOf(a),tot=c.cp+c.cf,rest=q-tot;Object.assign(T,{q:T.q+q,cp:T.cp+c.cp,cf:T.cf+c.cf,rp:T.rp+c.rp,rf:T.rf+c.rf});
    const al=rest<0?'neg':late&&rest>10?'late':'',pc=q?Math.min(100,Math.round(100*tot/q)):0,id='cong|'+a.id,op=OPEN.has(id);
    const main=`<tr class="bir${op?' op':''}" data-biop="${esc(id)}" tabindex="0" aria-expanded="${op}" title="Voir le détail par mois"><td class="ag"><span class="bich" aria-hidden="true">${svg('<path d="M9 6l6 6-6 6"/>',14)}</span> ${esc(a.nom)}</td><td class="n">${q}</td><td class="n">${dn(c.cp,'Congé','p',a.id)}</td><td class="n">${dn(c.cf,'Congé','f',a.id)}</td><td class="n">${dn(tot,'Congé',undefined,a.id,0,true)}</td><td class="n cgr ${al}"><b>${nf(rest)}</b>${al==='neg'?' <span class="cgt">dépassé</span>':al==='late'?' <span class="cgt">à planifier</span>':''}</td><td><div class="bar cgb"><i style="width:${pc}%"></i></div></td><td class="n">${dn(c.rp,RCn,'p',a.id)}</td><td class="n">${dn(c.rf,RCn,'f',a.id)}</td></tr>`;
    const sub=op?MOIS.map((mn,i)=>{const x=c.m[i+1];if(!x)return '';return `<tr class="bis"><td class="ag">${mn}</td><td></td><td class="n">${x.cp?dn(x.cp,'Congé','p',a.id,i+1):''}</td><td class="n">${x.cf?dn(x.cf,'Congé','f',a.id,i+1):''}</td><td class="n">${x.cp+x.cf?dn(x.cp+x.cf,'Congé',undefined,a.id,i+1):''}</td><td></td><td></td><td class="n">${x.rp?dn(x.rp,RCn,'p',a.id,i+1):''}</td><td class="n">${x.rf?dn(x.rf,RCn,'f',a.id,i+1):''}</td></tr>`}).join('')||'<tr class="bis"><td class="ag" colspan="9">Aucun congé ni récup encodé.</td></tr>':'';
    return main+sub}).join('');
  const RC=esc(RECUP());
  return `<p class="binfo">${svg('<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',16)}<span><b>Congés ${cfg.annee}</b>, en jours (1 demi-journée = 0,5). <b>Pris</b> : jusqu'à aujourd'hui inclus ; <b>planifiés</b> : encodés après aujourd'hui. Restant = quota − (pris + planifiés). ${RC} : suivie à part (sans quota). Touche un nombre pour voir ses dates, un prénom pour le détail par mois.</span></p>
  <div class="wrap"><table class="t g" id="tBi" style="width:auto"><thead><tr><th class="ag">Agent</th><th class="n">Quota</th><th class="n">Pris</th><th class="n">Planifiés</th><th class="n">Total</th><th class="n">Restant</th><th>Utilisé</th><th class="n">${RC} prise</th><th class="n">${RC} planifiée</th></tr></thead><tbody>${rows}</tbody>
  ${cols.length>1?`<tfoot><tr><th class="ag">Total équipe</th><th class="n">${T.q}</th><th class="n">${dn(T.cp,'Congé','p','b')}</th><th class="n">${dn(T.cf,'Congé','f','b')}</th><th class="n">${dn(T.cp+T.cf,'Congé',undefined,'b',0,true)}</th><th class="n">${nf(T.q-T.cp-T.cf)}</th><th></th><th class="n">${dn(T.rp,RCn,'p','b')}</th><th class="n">${dn(T.rf,RCn,'f','b')}</th></tr></tfoot>`:''}</table></div>`}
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
  const f=(x,it,ag,m)=>x?dzb(nf(x),{k:it.t==='a'?'mot':it.t,v:it.k,a:ag,m:m||0},ag==='b'&&!m):'',ft0=(x,ty,ag)=>x?dzb(nf(x),{k:'bt',v:ty,a:ag,m:0},ag==='b'):'';
  const OPEN=new Set(ui.bi.open);const unit=it=>it.t==='c'?'nombre':'jours';
  const tot=t=>{const R=rowsD.filter(r=>r.it.t===t);return R.length?{n:R.length,v:cols.map((_,i)=>R.reduce((s,r)=>s+r.v[i],0)),t:R.reduce((s,r)=>s+r.t,0)}:null};
  const TL={c:'Total activités (nombre)',a:'Total absences (jours)',l:'Total lieux (jours)'};
  const pl=BIQ.find(x=>x[0]===ui.bi.pq)?.[1]||'';const per=ui.bi.pq==='r'?`du ${fmt(d1,{day:'numeric',month:'short'})} au ${fmt(d2,{day:'numeric',month:'short',year:'numeric'})}`:`${pl} ${cfg.annee}`;
  const tH=canA?'Total':'Total équipe';
  let html;
  if(ui.bi.lay==='ac'&&canA){
    html=`<table class="t g" id="tBi" style="width:auto"><thead><tr><th class="ag">Agent</th>${rowsD.map(r=>`<th class="n" title="${esc(r.it.lib)}">${esc(r.it.k)}${r.it.t!=='c'?' <small>(j)</small>':''}</th>`).join('')}</tr></thead><tbody>
    ${cols.map((a,i)=>`<tr><td class="ag">${esc(a.nom)}</td>${rowsD.map(r=>`<td class="n">${f(r.v[i],r.it,a.id)}</td>`).join('')}</tr>`).join('')}</tbody>
    <tfoot><tr><th class="ag">${tH}</th>${rowsD.map(r=>`<th class="n">${f(r.t,r.it,'b')||0}</th>`).join('')}</tr></tfoot></table>`;
  }else{
    const body=rowsD.map(r=>{const id=r.it.t+'|'+r.it.k,op=OPEN.has(id)&&months.length>1;
      const main=`<tr class="bir${op?' op':''}" ${months.length>1?`data-biop="${esc(id)}" tabindex="0" aria-expanded="${op}" title="Voir le détail par mois"`:''}><td class="ag">${months.length>1?`<span class="bich" aria-hidden="true">${svg('<path d="M9 6l6 6-6 6"/>',14)}</span>`:''}<span class="sw" style="background:${r.it.t==='l'?lieuBg(r.it.k):bg(r.it.k)}"></span> ${esc(r.it.k)}${r.it.t!=='c'?' <small class="muted">(jours)</small>':''}<small class="bilib">${esc(r.it.lib)}</small></td><td class="n bt"><b>${f(r.t,r.it,'b')||0}</b></td>${r.v.map((x,i)=>`<td class="n">${f(x,r.it,cols[i].id)}</td>`).join('')}</tr>`;
      const sub=op?months.map(m=>{const vv=cols.map(a=>val(r.it,a.id,m)),tt=canA?sel(r.it,m):team(r.it,m);return `<tr class="bis"><td class="ag">${MOIS[m-1]}</td><td class="n bt">${f(tt,r.it,'b',m)}</td>${vv.map((x,i)=>`<td class="n">${f(x,r.it,cols[i].id,m)}</td>`).join('')}</tr>`}).join(''):'';
      return main+sub}).join('');
    let ft=['c','a','l'].map(t=>{const T=tot(t);return T?`<tr><th class="ag">${TL[t]}</th><th class="n bt">${ft0(T.t,t,'b')||0}</th>${T.v.map((x,i)=>`<th class="n">${ft0(x,t,cols[i].id)}</th>`).join('')}</tr>`:''}).join('');
    const TR=tadRule();if(items.some(x=>x.t==='l'&&x.k==='TAD')&&(TR.w||TR.m)){
      const W=[];for(let s=monday(d1);s<=d2;s=addD(s,7))W.push(s);
      if(TR.w){const v=cols.map(a=>W.filter(w=>tadWeek(a,w)>TR.w).length);ft+=`<tr class="tadx"><th class="ag">Semaines au-dessus de ${nf(TR.w)} j de TAD</th><th class="n bt">${v.reduce((s,x)=>s+x,0)}</th>${v.map(x=>`<th class="n${x?' over':''}">${x||''}</th>`).join('')}</tr>`}
      if(TR.m){const v=cols.map(a=>months.filter(m=>tadMonth(a,cfg.annee,m)>TR.m).length);ft+=`<tr class="tadx"><th class="ag">Mois au-dessus de ${nf(TR.m)} j de TAD</th><th class="n bt">${v.reduce((s,x)=>s+x,0)}</th>${v.map(x=>`<th class="n${x?' over':''}">${x||''}</th>`).join('')}</tr>`}}
    html=`<table class="t g" id="tBi" style="width:auto"><thead><tr><th class="ag">Code</th><th class="n bt">${tH}</th>${cols.map(a=>`<th class="n">${canA?esc(a.nom):'Moi ('+esc(a.nom)+')'}</th>`).join('')}</tr></thead><tbody>${body}</tbody><tfoot>${ft}</tfoot></table>`;
  }
  const what=(ui.bi.what===''?'toutes les activités et absences':ui.bi.what==='__suivi'?'codes suivis':ui.bi.what)+(picked?` · ${items.map(x=>x.k).join(', ')}`:'');
  return `<p class="binfo">${svg('<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',16)}<span><b>${per}</b> · ${esc(what)}${canA&&ui.bi.ags.length?` · ${cols.length} agent(s)`:''}. Activités comptées <b>en nombre</b> ; absences et lieux <b>en jours</b> (1 demi-journée = 0,5).${items.some(x=>x.t==='l')?' Lieux : chaque demi-journée de travail compte au lieu affiché dans l\'agenda (lieu encodé, sinon horaire type, sinon lieu habituel — CDM par défaut), hors absences, temps partiel et jours fériés.':''} Touche un nombre pour voir ses dates${months.length>1&&ui.bi.lay!=='ac'?', un code pour le détail mois par mois':''}.</span></p>
  ${rowsD.length?`<div class="wrap">${html}</div>`:'<div class="empty">Rien à afficher pour ces filtres.</div>'}`;
};
function biCodePick(){const S=new Set(ui.bi.codes),w=ui.bi.what;
  const fg=f=>[f.nom,(cfg.codes||[]).filter(c=>c.fam===f.nom).map(c=>['c|'+c.code,c.code,c.lib||''])],AB=['Absences',(cfg.absences||[]).map(a=>['a|'+a.nom,a.nom,''])],LI=['Lieux',(cfg.lieux||[]).map(l=>['l|'+l.nom,l.nom,''])];
  const G=(w==='__suivi'?biFams().map(f=>[f.nom,fg(f)[1].filter(x=>isSuivi(x[1]))]):w===''?[...biFams().map(fg),AB]:w==='Absences'?[AB]:w==='Lieux'?[LI]:biFams().filter(f=>f.nom===w).map(fg)).filter(g=>g[1].length);
  const sel=ui.bi.codes.map(x=>x.split('|').slice(1).join('|')),lab=!sel.length?'Tous':sel.length<=2?sel.join(', '):`${sel.slice(0,2).join(', ')} +${sel.length-2}`;
  return `<div class="mp bcp"><span class="mpc">Codes${sel.length?` (${sel.length})`:''}</span><button type="button" class="mpb" aria-haspopup="true" aria-expanded="false" style="min-width:200px" title="${esc(sel.join(', ')||'Tous les codes')}"><span class="mpl">${esc(lab)}</span>${svg('<path d="M6 9l6 6 6-6"/>',16)}</button>
  <div class="mpp bcpp" hidden role="group" aria-label="Codes"><p class="muted bcn">Laisse tout décoché pour garder tous les codes${w&&w!=='Absences'&&w!=='Lieux'?' de la catégorie':''}.</p><input type="search" id="biCq" placeholder="Chercher un code…" aria-label="Chercher un code" autocomplete="off">
  <div class="bcl">${G.map(([fam,L])=>`<div class="bcg">${G.length>1?`<label class="bcf"><input type="checkbox" data-bcfam ${L.every(x=>S.has(x[0]))?'checked':''}> <b>${esc(fam)}</b></label>`:''}${L.map(x=>`<label class="bci" data-q="${esc(norm(x[1]+' '+x[2]))}"><input type="checkbox" data-bc="${esc(x[0])}" ${S.has(x[0])?'checked':''}> ${esc(x[1])} <small class="muted">${esc(x[2])}</small></label>`).join('')}</div>`).join('')}</div>
  <div class="bcft"><button type="button" class="btn" data-bcnone>Tout décocher</button><button type="button" class="btn pri" data-bcok>Valider</button></div></div></div>`}
V.bilan.ctl=()=>{const cg=ui.bi.what==='__cong';return `  ${anSel()}${cg?'':`<label>Période<select id="biPq">${BIQ.map(([k,t])=>`<option value="${k}" ${ui.bi.pq===k?'selected':''}>${k==='y'?'Toute l’année':t}</option>`).join('')}</select></label>`}
  ${!cg&&ui.bi.pq==='r'?`<label>Du<input type="date" id="biD1" value="${ui.bi.d1||cfg.annee+'-01-01'}" min="${cfg.annee}-01-01" max="${cfg.annee}-12-31"></label><label>Au<input type="date" id="biD2" value="${ui.bi.d2||cfg.annee+'-12-31'}" min="${cfg.annee}-01-01" max="${cfg.annee}-12-31"></label>`:''}
  <label>Quoi<select id="biWhat"><option value="__suivi" ${ui.bi.what==='__suivi'?'selected':''}>Codes suivis</option><option value="" ${ui.bi.what===''?'selected':''}>Toutes les activités</option>${biFams().map(f=>`<option ${ui.bi.what===f.nom?'selected':''}>${esc(f.nom)}</option>`).join('')}<option ${ui.bi.what==='Absences'?'selected':''}>Absences</option><option ${ui.bi.what==='Lieux'?'selected':''}>Lieux</option><option value="__cong" ${ui.bi.what==='__cong'?'selected':''}>Congés (solde)</option></select></label>
  ${ui.bi.what==='__cong'?'':biCodePick()}
  ${canA?agPick('bi','Agents',160)+(cg?'':`<label>Affichage<select id="biLay"><option value="ca" ${ui.bi.lay==='ca'?'selected':''}>Codes × agents</option><option value="ac" ${ui.bi.lay==='ac'?'selected':''}>Agents × codes</option></select></label>`):''}
  ${cg?'':`<label style="display:flex;gap:6px;align-items:center;flex-direction:row;min-height:40px"><input type="checkbox" id="biZero" ${ui.bi.zero?'checked':''} style="min-height:auto"> Masquer les lignes à zéro</label>`}<button class="btn" data-copy="tBi">Copier pour Excel</button><button class="btn" id="biPr" title="Imprimer ou enregistrer en PDF le tableau affiché">PDF / Imprimer</button>${canA?'<button class="btn pri" id="biXl" title="Fichier Excel avec Bilan, Mensuel, tableau croisé dynamique et graphiques, pour la période choisie">Rapport Excel (TCD)</button>':''}`};
document.addEventListener('click',e=>{if(route!=='bilan')return;
  const r=dzCase(e)?null:e.target.closest('[data-biop]');if(r){const id=r.dataset.biop,S=new Set(ui.bi.open);S.has(id)?S.delete(id):S.add(id);ui.bi.open=[...S];body();return}
  if(e.target.closest('[data-bcok]')){const p=e.target.closest('.mpp');ui.bi.codes=[...p.querySelectorAll('[data-bc]:checked')].map(i=>i.dataset.bc);p.hidden=true;render(true);return}
  if(e.target.closest('[data-bcnone]')){e.target.closest('.mpp').querySelectorAll('input[type=checkbox]').forEach(i=>i.checked=false);return}});
document.addEventListener('keydown',e=>{const r=e.target.closest?.('.dzb')?null:e.target.closest?.('[data-biop]');if(r&&(e.key==='Enter'||e.key===' ')){e.preventDefault();r.click()}});
document.addEventListener('change',e=>{const s=e.target;if(s.dataset?.cvc!==undefined&&draft){const L=draft.couvJ,i=+s.dataset.cvc,old=L[i].cible,v=s.value.trim(),cat=COV.find(([k,tt])=>v===tt+' (catégorie)'||norm(v)===norm(tt));const nv=cat?'cat:'+cat[0]:CODE[v]?'code:'+v:null;if(!nv){if(v)flash(`« ${v} » n'est pas une activité connue : choisis-la dans la liste.`,true);s.value=old?covLab(old)+(old.startsWith('cat:')?' (catégorie)':''):'';return}L[i].cible=nv;for(let j=i+1;L[j]&&L[j].du!==undefined&&L[j].cible===old;j++)L[j].cible=nv;pDirtySoon();body()}});
document.addEventListener('change',e=>{const i=e.target;if(i.matches?.('[data-bcfam]')){i.closest('.bcg').querySelectorAll('[data-bc]').forEach(x=>{if(!x.closest('.bci').hidden)x.checked=i.checked})}});
document.addEventListener('input',e=>{if(e.target.id!=='biCq')return;const q=norm(e.target.value.trim());document.querySelectorAll('.bci').forEach(l=>l.hidden=!!q&&!l.dataset.q.includes(q));document.querySelectorAll('.bcg').forEach(g=>g.hidden=![...g.querySelectorAll('.bci')].some(l=>!l.hidden))});

/* ---------- paramètres ---------- */
let draft=null;
const TB={
  agents:{t:'Agents',add:()=>({id:'a'+Date.now().toString(36),nom:'',lieu:'CDM',quota:38,actif:true}),cols:[['nom','Prénom'],['email','E-mail du compte'],['lieu','Lieu habituel','lieu'],['hor','Horaire type (TAD, temps partiel)','hor'],['no','Activités attribuées','acts'],['quota','Quota congés','num'],['actif','Actif','bool']],help:'E-mail du compte : relie l\'agent à son compte de connexion (son horaire type s\'affiche alors dans son menu). Horaire type : le jour de TAD et les demi-journées d\'inactivité d\'un temps partiel, appliqués automatiquement à chaque semaine. Ne jamais supprimer un agent : passe « Actif » à non. Il reste dans les bilans.'},
  codes:{t:'Activités',add:()=>({code:'',lib:'',fam:'',obj:null,actif:true,_new:true})},
  creneaux:{t:'Heures',add:()=>({id:'c'+Date.now().toString(36),nom:'',M:['',''],A:['','']})},
  lieux:{t:'Lieux',add:()=>({nom:'',coul:1}),cols:[['nom','Lieu','code'],['coul','Couleur','coul']]},
  absences:{t:'Absences',add:()=>({nom:'',coul:1}),cols:[['nom','Absence','code'],['coul','Couleur','coul']]},
  familles:{t:'Catégories',add:()=>({nom:'',grp:'I',obj:null})},
  feries:{t:'Jours fériés et fermetures',add:()=>({date:'',lib:''}),cols:[['date','Date','date'],['lib','Libellé']]},
  employeurs:{t:'Opérateurs'},
  rappels:{t:'Rappels',add:()=>({type:'anniv',qui:'',md:'',date:'',we:'avant',avant:0,note:''}),cols:[['type','Type','rtype'],['qui','Pour qui / quoi'],['md','Date','rdate'],['we','Si week-end ou férié','rwe'],['avant','Rappel','ravant'],['note','Message (facultatif)']]}
};
function field(t,i,[k,,type],v,row){
  const a=`data-t="${t}" data-i="${i}" data-k="${k}" ${canA?'':'disabled'}`;
  if(type==='acts'){const n=(row.no||[]).filter(c=>(draft.codes||[]).some(x=>x.code===c)).length,T=(draft.codes||[]).length;const md=modOf(row);return `<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><span style="font-size:13px">${md&&md.d===0?`<b>${esc(md.m.nom)}</b>`:md&&md.d<=10?`${esc(md.m.nom)} <span class="muted">(${md.plus?'+'+md.plus:''}${md.plus&&md.minus?' / ':''}${md.minus?'−'+md.minus:''})</span>`:n?`${T-n} sur ${T}`:'Toutes'}</span><button type="button" class="btn" data-acts="${i}" ${canA?'':'disabled'}>Choisir</button></div>`}
  if(type==='hor')return `<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><span style="font-size:13px">${esc(horSum(row))}</span><button type="button" class="btn" data-hor="${i}" ${canA?'':'disabled'}>${(row.hor||[]).length?'Modifier':'Définir'}</button></div>`;
  if(type==='rtype')return `<select ${a} data-rre="1"><option value="anniv" ${v!=='event'?'selected':''}>Anniversaire</option><option value="event" ${v==='event'?'selected':''}>Événement</option></select>`;
  if(type==='rdate'){if(row.type==='event')return `<input type="date" data-t="${t}" data-i="${i}" data-k="date" value="${esc(row.date||'')}" ${canA?'':'disabled'} aria-label="Date de l'événement">`;
    const md=row.md||'';return `<span class="rdmd"><select data-rmd="${i}|d" ${canA?'':'disabled'} aria-label="Jour"><option value="">jour</option>${Array.from({length:31},(_,k)=>`<option ${md&&+md.slice(3)===k+1?'selected':''}>${k+1}</option>`).join('')}</select><select data-rmd="${i}|m" ${canA?'':'disabled'} aria-label="Mois"><option value="">mois</option>${MOIS.map((m,k)=>`<option value="${k+1}" ${md&&+md.slice(0,2)===k+1?'selected':''}>${m}</option>`).join('')}</select></span>`}
  if(type==='rwe')return `<select ${a}>${[['avant','rappeler le jour ouvré d\'avant'],['apres','rappeler le jour ouvré d\'après'],['jour','rappeler quand même ce jour-là']].map(([k,l])=>`<option value="${k}" ${(v||'avant')===k?'selected':''}>${l}</option>`).join('')}</select>`;
  if(type==='ravant')return `<select ${a}>${[[0,'le jour même'],[1,'1 jour ouvré avant'],[3,'3 jours ouvrés avant'],[5,'1 semaine avant']].map(([n,l])=>`<option value="${n}" ${+v===n?'selected':''}>${l}</option>`).join('')}</select>`;
  if(type==='bool')return `<select ${a}><option value="1" ${v!==false?'selected':''}>Oui</option><option value="0" ${v===false?'selected':''}>Non</option></select>`;
  if(type==='lieu')return `<select ${a}>${(draft.lieux||[]).map(l=>`<option ${l.nom===v?'selected':''}>${esc(l.nom)}</option>`).join('')}</select>`;
  if(type==='coul')return `<div style="display:flex;gap:6px;align-items:center"><span class="sw" style="background:${PAL[v]}"></span><select ${a}>${Object.keys(PAL).map(n=>`<option ${+n===+v?'selected':''}>${n}</option>`).join('')}</select></div>`;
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
  if(b.id==='horAdd'){const L=a.hor=a.hor||[];const last=L[L.length-1];L.push({du:L.length?TODAY:yNow()+'-01-01',h:JSON.parse(JSON.stringify(last?.h||{}))});horRender();return}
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
/* codes que ce collègue ne peut pas recevoir, règle de son opérateur comprise */
function actNo(a){const x=empAD(a),no=new Set(a.no||[]);if(x){(x.oui||[]).forEach(c=>no.delete(c));(x.non||[]).forEach(c=>no.add(c))}return no}
function actRender(){const a=draft.agents[actI],no=actNo(a),EX=empAD(a),C=draft.codes||[];
  $('#actN').textContent=`${C.filter(c=>!no.has(c.code)).length} sur ${C.length} attribuée(s)`;
  const fams=[...(draft.familles||[]).filter(f=>f.grp!=='A').map(f=>f.nom),...new Set(C.map(c=>c.fam).filter(f=>!(draft.familles||[]).some(x=>x.nom===f)))];
  const qw=norm(AQ).split(/\s+/).filter(Boolean),hit=c=>!qw.length||qw.every(w=>norm(c.code+' '+(c.lib||'')+' '+c.fam).includes(w));
  $('#actB').innerHTML=fams.map(f=>{const L0=C.filter(c=>c.fam===f&&c.actif!==false),L=L0.filter(hit);if(!L.length)return '';const k=L0.filter(c=>!no.has(c.code)).length;
    return `<details class="actf" ${qw.length||(k&&k<L0.length)||ui.actOpen?.[f]?'open':''} data-actf="${esc(f)}"><summary><input type="checkbox" data-actfam="${esc(f)}" ${k===L.length?'checked':''} aria-label="Toute la catégorie ${esc(f)}"><b>${esc(f)}</b><span class="pgn">${k}/${L0.length}</span>${k===L0.length?'<span class="acttag ok">toutes</span>':k?'<span class="acttag">en partie</span>':'<span class="acttag no">aucune</span>'}</summary>
    <div class="actl">${L.map(c=>`<label><input type="checkbox" data-actcode="${esc(c.code)}" ${no.has(c.code)?'':'checked'} ${empRule(EX,c.code)?'disabled':''}><span class="chip" style="background:${GRP[(draft.familles||[]).find(x=>x.nom===c.fam)?.grp]?.[0]||'#eee'}">${esc(c.code)}</span><span class="muted">${esc(c.lib||'')}</span>${empRule(EX,c.code)?`<small class="actg" title="Réglé dans la fiche de l’opérateur">${esc(EX.nom||'opérateur')}</small>`:''}</label>`).join('')}</div></details>`}).join('');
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
function agBadges(a){const n=(N=>(draft.codes||[]).filter(x=>x.actif!==false&&N.has(x.code)).length)(actNo(a)),T=(draft.codes||[]).filter(x=>x.actif!==false).length,md=modOf(a);
  const hs=horSum(a);
  return `${hs!=='Aucun'?`<span class="fa-agb hor" title="Horaire type">${esc(hs)}</span>`:''}<span class="fa-agb" title="Activités attribuées">${md&&md.d===0?esc(md.m.nom):n?`${T-n}/${T} activités`:'Toutes activités'}</span>${!a.email?'<span class="fa-agb warn" title="Pas d\'e-mail de compte">sans compte</span>':''}${a.actif===false&&!a.au?'<span class="fa-agb warn">sans dernier jour</span>':''}${[a.du>yV()+'-01-01'?'dès le '+dCt(a.du):'',...(a.hors||[]).filter(h=>h.au>=TODAY).map(h=>'retour le '+dCt(addD(h.au,1))),a.au?'jusqu’au '+dCt(a.au):''].filter(Boolean).map(z=>`<span class="fa-agb hor" title="Présence dans l’équipe">${esc(z)}</span>`).join('')}${empL().length&&!inac(a)?(P=>P.some(p=>!p.x)?'<span class="fa-agb warn" title="Choisis son opérateur : ses congés et une partie de ses activités en dépendent">sans opérateur</span>':P.length?`<span class="fa-agb" title="Opérateur">${esc(P.map(p=>p.x.nom||'Nouvel opérateur').join(' → '))}</span>`:'')((P=>P.length?P:empTL(a,yV(),true).filter(p=>p.x).slice(-1))(empTL(a,yD(),true))):''}`}
/* parti : son dernier jour est passé, ou statut « Inactif » sans date */
const inac=a=>a.au?a.au<TODAY:a.actif===false;
const statut=a=>a.au?inac(a)?'Inactif depuis le '+dLg(addD(a.au,1)):'Actif jusqu’au '+dLg(a.au):a.actif===false?'Inactif, sans dernier jour':(k=>k==='av'||k==='en'?hpT(a,k,TODAY):'Actif')(hpAg(a,TODAY));
const agNb=k=>(draft.agents||[]).filter(a=>k==='tous'||(k==='actifs')===!inac(a)).length;
const agN=()=>plur(agNb('actifs'),'actif','actifs')+(agNb('inactifs')?' · '+plur(agNb('inactifs'),'inactif','inactifs'):'');
/* inactifs sans date, alors qu'ils ont du planning dans l'année affichée */
const agSans=()=>(draft.agents||[]).map((a,j)=>({a,j})).filter(({a})=>a.actif===false&&!a.au&&yagY(yrBase()).has(a.id));
const agSansB=()=>{const L=agSans();return L.length?`<b>${L.length>1?'Collègues inactifs dont':'Collègue inactif dont'} le planning de ${esc(yrBase())} est caché.</b> ${canA?`Clique sur ${L.length>1?'un prénom':'son prénom'} et indique son dernier jour : tout réapparaît jusqu’à cette date.`:''}<span class="emn">${L.map(({a,j})=>canA?`<button type="button" data-par="${j}|fin">${esc(a.nom)}</button>`:`<span>${esc(a.nom)}</span>`).join('')}</span>`:''};
/* une recherche porte sur tout le monde, actifs et inactifs */
function agList(){const L=(draft.agents||[]).map((a,i)=>({a,i})).filter(({a})=>(ui.agQ||ui.agF==='tous'||(ui.agF==='actifs')===!inac(a))&&(!ui.agQ||norm(a.nom+' '+(a.email||'')).includes(norm(ui.agQ))));
  return L.length?L.map(({a,i})=>`<button type="button" class="fa-agi${i===ui.agSel?' on':''}${inac(a)?' off':''}" data-agsel="${i}"><span class="fa-agav" style="background:${lieuBg(a.lieu)}">${esc((a.nom||'?').slice(0,2).toUpperCase())}</span><span class="fa-agt"><b>${esc(a.nom||'Nouvel agent')}</b><span class="fa-agbs">${agBadges(a)}</span></span></button>`).join(''):'<p class="muted" style="padding:10px">Aucun agent.</p>'}
function agPanel(){const i=Math.min(ui.agSel,(draft.agents||[]).length-1);ui.agSel=i;const a=draft.agents[i];if(!a)return '<div class="empty">Aucun agent. Clique sur « + Ajouter un agent ».</div>';actI=i;
  const dis=canA?'':'disabled',L=(a.hor||[]).slice().sort((x,y)=>x.du<y.du?-1:1),cur=L.filter(h=>h.du<=TODAY).pop()||L[0];
  const half=(k)=>{const v=cur?.h?.[k];return `<span class="hh ${v==='I'?'hi':v?'hl':'hn'}" ${v&&v!=='I'?`style="background:${lieuBg(v)}"`:''}>${dji(k.slice(-1),11)}<em>${v==='I'?'—':v?esc(v):esc(a.lieu||'')}</em></span>`};
  return `<div class="fa-agph"><span class="fa-agav big" style="background:${lieuBg(a.lieu)}">${esc((a.nom||'?').slice(0,2).toUpperCase())}</span><div><h4>${esc(a.nom||'Nouvel agent')}</h4><span class="muted">${esc(statut(a))}${inac(a)?' · reste dans les bilans':''}${a.email?' · '+esc(a.email):''}</span></div></div>
  <div class="fa-agcard"><h5>${svg('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>',16)} Identité</h5><div class="fa-agg">
   <label class="plf"><span>Prénom (tel qu'il apparaît dans le planning)</span><input data-t="agents" data-i="${i}" data-k="nom" value="${esc(a.nom||'')}" ${dis}></label>
   <label class="plf"><span>Nom complet (affiché sur son compte)</span><input data-t="agents" data-i="${i}" data-k="nc" value="${esc(a.nc||'')}" placeholder="ex. Prénom Nom" maxlength="60" ${dis}></label>
   <label class="plf"><span>E-mail du compte (relie l'agent à son compte)</span><input type="email" data-t="agents" data-i="${i}" data-k="email" value="${esc(a.email||'')}" placeholder="prenom.nom@cdmetiers.be" ${dis}></label>
   <div class="plf"><span>Statut</span>${a.au?`<p class="agst"><b>${esc(statut(a))}</b><small>Réglé par son dernier jour, ci-dessous.</small></p>`:`<label class="fa-sw2"><input type="checkbox" data-agact="${i}" ${a.actif!==false?'checked':''} ${dis}><i></i><b>${a.actif!==false?'Actif':'Inactif'}</b></label>`}</div>
   <div class="plf"><span>Quota de congés (jours)</span>${qYrs().map(y=>`<span class="fa-stp"><b>${y}</b><button type="button" class="btn sm" data-agq="${i}|-1|${y}" aria-label="Un jour de moins en ${y}" ${dis}>−</button>${qIn('agents',i,'quota',y,a,'Quota de congés '+y,dis)}<button type="button" class="btn sm" data-agq="${i}|1|${y}" aria-label="Un jour de plus en ${y}" ${dis}>+</button></span>`).join('')}</div></div></div>
  <div class="fa-agcard" id="agPar"><h5>${svg('<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4M8 15h8M13 12l3 3-3 3"/>',16)} ${empL().length?'Périodes dans l’équipe et opérateur':'Périodes dans l’équipe'}${canA?`<button type="button" class="btn sm" data-par="${i}" style="margin-left:auto">Modifier</button>`:''}</h5><div class="parr">${a.actif===false&&!a.au?a.du>TODAY?`<p class="emqw2">Arrivée notée le ${esc(dLg(a.du))}, mais son statut est « Inactif » : cette personne n’apparaîtra pas ce jour-là. Mets son statut sur «\u00a0Actif\u00a0», ou clique sur «\u00a0Modifier\u00a0» pour effacer la date.</p>`:'<p class="emqw2">Inactif sans dernier jour : son planning passé est caché, même pour les mois où cette personne travaillait. Clique sur « Modifier » et indique son dernier jour.</p>':''}${parTxt(a)}${(L=>L.length?`<p class="muted">Présence incomplète en ${esc(etL(L.map(String)))} : vérifie son quota de congés.</p>`:'')(qYrs().filter(y=>{const j=y+'-01-01',f=y+'-12-31';return dansEq(a,j,f)&&(a.du>j||a.au&&a.au<f||a.hors?.some(h=>h.du<=f&&h.au>=j))}))}</div></div>
  <div class="fa-agcard"><h5><span aria-hidden="true">${svg(IC.cake,16)}</span> Anniversaire <small class="muted">jour et mois seulement</small></h5>
   <div class="fa-bd"><label class="plf"><span>Jour</span><select data-agbd="${i}|d" ${dis}><option value="">—</option>${Array.from({length:31},(_,k)=>`<option ${a.anniv&&+a.anniv.slice(3)===k+1?'selected':''}>${k+1}</option>`).join('')}</select></label>
   <label class="plf"><span>Mois</span><select data-agbd="${i}|m" ${dis}><option value="">—</option>${MOIS.map((m,k)=>`<option value="${k+1}" ${a.anniv&&+a.anniv.slice(0,2)===k+1?'selected':''}>${m}</option>`).join('')}</select></label>
   <label class="fa-bdok"><input type="checkbox" data-agbdok="${i}" ${a.annivOk!==false?'checked':''} ${dis}> Afficher à l'équipe <small class="muted">(avec l'accord de l'agent)</small></label></div>
   <p class="muted" style="font-size:12.5px;margin:6px 0 0">Un gâteau apparaît dans le planning ce jour-là (ou le vendredi avant s'il tombe un week-end) et l'agent est accueilli par un petit message à sa connexion.</p></div>
  <div class="fa-agcard"><h5>${svg('<path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',16)} Lieu habituel</h5>
   <div class="fa-agrad" role="radiogroup" aria-label="Lieu habituel">${(draft.lieux||[]).map(l=>`<label class="fa-agr"><input type="radio" name="agLieu${i}" data-t="agents" data-i="${i}" data-k="lieu" value="${esc(l.nom)}" ${l.nom===a.lieu?'checked':''} ${dis}><span style="--lc:${lieuBg(l.nom)}">${esc(l.nom)}</span></label>`).join('')}</div></div>
  <div class="fa-agcard"><h5>${svg('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/>',16)} Horaire type <small class="muted">TAD, temps partiel</small><button type="button" class="btn sm" data-hor="${i}" ${dis} style="margin-left:auto">${L.length?'Modifier':'Définir'}</button></h5>
   ${cur?`<div class="hstrip fa-agstrip">${[1,2,3,4,5].map(d=>`<div class="hday"><b>${JL[d].slice(0,3)}</b>${half(d+'M')}${half(d+'A')}</div>`).join('')}</div><p class="muted" style="font-size:12.5px;margin:6px 0 0">Depuis le ${esc(fmt(cur.du,{day:'numeric',month:'long',year:'numeric'}))}${L.length>1?` · ${L.length} périodes`:''}</p>`:'<p class="muted" style="margin:0">Aucun horaire type : toutes les demi-journées au lieu habituel.</p>'}</div>
  <div class="fa-agcard" id="actBox"><h5>${svg('<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',16)} Activités attribuées</h5>
   <p class="muted" style="margin:0 0 8px;font-size:13px">Cochées = l'agent peut les recevoir (pinceau, case, remplacements, planification). Les absences restent toujours possibles.</p>${ACT_INNER()}</div>`}
function agEditor(){const S=agSansB();return `<div class="emqw2" id="agSans" ${S?'':'hidden'}>${S}</div><div class="fa-age"><aside class="fa-agl"><div class="fa-agtools"><label class="psf">${svg('<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',15)}<input type="search" id="agQ" placeholder="Chercher un agent" value="${esc(ui.agQ)}"></label>
   <div class="aseg">${[['actifs','Actifs'],['inactifs','Inactifs'],['tous','Tous']].map(([k,t])=>`<button type="button" data-agf="${k}" class="${ui.agF===k?'on':''}">${t} <i>${agNb(k)}</i></button>`).join('')}</div></div>
   <div class="fa-agls" id="agLs">${agList()}</div>${canA?'<button type="button" class="btn" id="agAdd">+ Ajouter un agent</button>':''}</aside>
  <section class="fa-agp" id="agP">${agPanel()}</section></div>`}
function agMount(){if(!$('#agP'))return;if(draft.agents?.[ui.agSel]){$('#actModForm')&&($('#actModForm').hidden=true);actRender()}}
const agRefreshList=()=>{const l=$('#agLs'),s=$('#agSans');if(l)l.innerHTML=agList();document.querySelectorAll('[data-agf]').forEach(b=>{const i=b.querySelector('i');if(i)i.textContent=agNb(b.dataset.agf)});if(s){s.innerHTML=agSansB();s.hidden=!s.innerHTML}document.querySelectorAll('details[data-ps="agents"]>summary .psn,[data-psgo="agents"] small').forEach(x=>x.textContent=agN())};
const agRepaint=()=>{const pnl=$('#agP');if(!pnl)return;const y=pnl.scrollTop,op=[...document.querySelectorAll('#actB details')].map(d=>d.open);pnl.innerHTML=agPanel();agMount();document.querySelectorAll('#actB details').forEach((d,i)=>{if(op[i]!==undefined)d.open=op[i]});agRefreshList()};
document.addEventListener('click',e=>{if(route!=='parametres')return;const t=e.target;
  const s2=t.closest('[data-agsel]');if(s2){ui.agSel=+s2.dataset.agsel;AQ='';agRepaint();$('#agP')?.scrollIntoView({block:'nearest'});return}
  const f=t.closest('[data-agf]');if(f){ui.agF=f.dataset.agf;document.querySelectorAll('[data-agf]').forEach(x=>x.classList.toggle('on',x===f));agRefreshList();return}
  const q=t.closest('[data-agq]');if(q){const [i,d,y]=q.dataset.agq.split('|').map(Number),a=draft.agents[i];qSet(a,'quota',y,Math.max(0,(+(qGet(a,'quota',y)??a.quota)||0)+d));const inp=document.querySelector(`[data-qy="agents|${i}|quota|${y}"]`);if(inp)inp.value=qGet(a,'quota',y);return}
  if(t.closest('#agAdd')){const row=TB.agents.add();const m=(draft.modeles||[]).find(x=>x.def);if(m){const ok=new Set(m.ok);row.no=(draft.codes||[]).map(c=>c.code).filter(c=>!ok.has(c))}draft.agents.push(row);ui.agSel=draft.agents.length-1;ui.agF='tous';body();setTimeout(()=>document.querySelector(`[data-i="${ui.agSel}"][data-k="nom"]`)?.focus(),50);return}});
document.addEventListener('change',e=>{const t=e.target;if(route!=='parametres')return;
  if(t.dataset.agact!==undefined){const j=+t.dataset.agact;draft.agents[j].actif=t.checked;agRepaint();emRepaint();if(!t.checked)parOpen(j,true);return}
  if(t.dataset.rre){setTimeout(body,0);return}
  if(t.dataset.rmd){const i=+t.dataset.rmd.split('|')[0],r=draft.rappels[i],d=document.querySelector(`[data-rmd="${i}|d"]`).value,m=document.querySelector(`[data-rmd="${i}|m"]`).value;
    if(d&&m){const max=[31,29,31,30,31,30,31,31,30,31,30,31][m-1];if(+d>max){flash(`${MOIS[m-1]} n'a que ${max} jours.`,true);t.value='';r.md='';return}r.md=pad(m)+'-'+pad(d)}else r.md='';pDirtySoon();return}
  if(t.dataset.agbdok!==undefined){const a=draft.agents[+t.dataset.agbdok];if(t.checked)delete a.annivOk;else a.annivOk=false;pDirtySoon();return}
  if(t.dataset.agbd){const i=+t.dataset.agbd.split('|')[0],a=draft.agents[i],d=document.querySelector(`[data-agbd="${i}|d"]`).value,m=document.querySelector(`[data-agbd="${i}|m"]`).value;
    if(d&&m){const max=[31,29,31,30,31,30,31,31,30,31,30,31][m-1];if(+d>max){flash(`${MOIS[m-1]} n'a que ${max} jours.`,true);t.value='';delete a.anniv;return}a.anniv=pad(m)+'-'+pad(d)}else delete a.anniv;pDirtySoon();return}
  if(t.closest?.('#agP')&&t.dataset.t==='agents')setTimeout(()=>{if(t.dataset.k==='lieu'||t.dataset.k==='nom')agRepaint();else agRefreshList();if(t.dataset.k==='nom')emRepaint()},0);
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
/* ---------- activités, heures et catégories : la liste à gauche, la fiche à droite, comme pour les agents ; cocher plusieurs activités les règle ensemble ---------- */
/* tab : onglet ouvert ; q, et, par : recherche, état affiché, rangement ; op : groupes dépliés ; ferm : repliés pendant une recherche ; cur : activité ouverte ; sel : activités cochées (objets de draft.codes) ; garde : lignes laissées à l'écran après un changement d'état ; un : pour annuler le dernier réglage groupé ; fi, fc : la fiche remplace la liste (petit écran) ; cr : heures ouvertes ; crT, crQ, crG, crD : leurs activités (toutes, recherche, celles du départ, et de quels réglages) ; ret : on vient de la fiche d'une activité ; mem : heures d'une demi-journée décochée */
const AZ={tab:'act',q:'',et:'1',par:'fam',op:null,ferm:new Set(),cur:null,sel:new Set(),garde:new Set(),un:null,der:null,att:0,fi:false,fc:false,cr:'',crT:false,crQ:'',crG:null,ret:false,mem:{}};
const azInac=r=>r.actif===false,azSv=r=>r.code?suivis(draft).includes(r.code):!!r._sv;
const azG=n=>(draft.familles||[]).find(f=>f.nom===n)?.grp,azFs=()=>(draft.familles||[]).filter(f=>f.nom&&f.grp!=='A').map(f=>f.nom);
const azCoul=r=>{const g=azG(r.fam);return `background:${GRP[g]?.[0]||'#e5e5e5'};color:${GFG[g]||'#14233a'}`};
const azHeur=c=>['M','A'].map(d=>plg(c?.[d])&&hCourt(c[d])).filter(Boolean).join(' · ')||'sans heure',azType=c=>String(c?.nom||'Nouvelles heures').replace(/\s*\([^)]*\)\s*$/,'');
const azCompte=()=>{const L=draft.codes||[],n=L.filter(azInac).length;return `${plur(L.length-n,'active','actives')}${n?` · ${plur(n,'inactive','inactives')}`:''}`};
/* demi-journées déjà encodées, par code, cette année et la suivante */
function azUsage(){const U={};for(const p of plan.values()){const y=String(p?.mois||'').slice(0,4);for(const c of Object.values(p?.cells||{}))for(const x of c?.a||[])if(x?.[0]){const u=U[x[0]]=U[x[0]]||{};u[y]=(u[y]||0)+1}}return U}
const azUse=c=>qYrs().map(y=>AZ.use?.[c]?.[y]||0);
/* où : au moins un des deux lieux reste choisi */
const azLieu=(r,p)=>{const d=siteDef(r.code,r.fam);for(const k of ['cdm','tad'])if(p[k]===d[k])delete r[k];else r[k]=p[k]};
/* changer de catégorie ne change pas le lieu déjà réglé */
const azFam=(r,f)=>{const s=siteOf(r),n=r._new&&r.cdm===undefined&&r.tad===undefined;r.fam=f;if(!n)azLieu(r,s)};
const azSuit=(r,on)=>{if(!r.code){r._sv=on;return}const L=suivis(draft);if(on!==L.includes(r.code))draft.suivis=on?[...L,r.code]:L.filter(c=>c!==r.code)};
/* heures : rien n'est noté quand elles découlent déjà du code */
const azCrMet=(r,id)=>{const o=(cfg.codes||[]).find(c=>c.code===r.code)?.cr;if(o===id)r.cr=id;else if(!o&&crDef(r.code)===id)delete r.cr;else r.cr=id};
/* une ligne a-t-elle changé depuis le dernier enregistrement ? */
const azCle=o=>JSON.stringify(Object.keys(o).filter(k=>k[0]!=='_'&&o[k]!=null&&o[k]!==''&&!(k==='actif'&&o[k]===true)).sort().map(k=>[k,o[k]]));
let azRef=new Map();const azRefMaj=()=>{const S=new Set(suivis(cfg));azRef=new Map((cfg.codes||[]).map(c=>[c.code,azCle(c)+S.has(c.code)]))};
const azMod=r=>azRef.get(r.code)!==azCle(r)+azSv(r);
/* ranger la liste : chaque rangement répartit toutes les activités en groupes, qui se cochent d'un coup */
const AZPAR=[['fam','par catégorie'],['cr','par heures'],['ou','par lieu'],['ob','par objectif'],['sv','selon le suivi dans les bilans'],['ja','selon qu’elles sont encodées ou non'],['mo','changements à enregistrer d’abord']];
const azCase=r=>{switch(AZ.par){case 'cr':return crOf(r,draft)?.id||'';case 'ou':{const s=siteOf(r);return s.cdm&&s.tad?'2':s.tad?'t':'c'}case 'ob':return qYrs().some(y=>+qGet(r,'obj',y)>0)?'1':'0';case 'sv':return azSv(r)?'1':'0';case 'ja':return azUse(r.code).some(Boolean)?'1':'0';case 'mo':return azMod(r)?'1':'0'}return azFs().includes(r.fam)?r.fam:''};
const azTitres=()=>({cr:crens(draft).map(c=>[c.id,azType(c),azHeur(c)]),ou:[['2','À la CDM et en TAD'],['c','Seulement à la CDM'],['t','Seulement en TAD']],ob:[['1','Avec un objectif'],['0','Sans objectif']],sv:[['1','Suivies dans les bilans'],['0','Pas suivies dans les bilans']],ja:[['0',`Jamais encodées en ${qYrs().join(' ni en ')}`],['1',`Encodées en ${qYrs().join(' ou en ')}`]],mo:[['1','Modifiées, pas encore enregistrées'],['0','Sans changement']]})[AZ.par]||[['','Sans catégorie'],...azFs().map(f=>[f,f])];
/* une recherche regarde toutes les activités, actives ou non */
function azVues(){const w=norm(AZ.q).split(/\s+/).filter(Boolean),fin=r=>azInac(r)&&!AZ.garde.has(r);
  return (draft.codes||[]).map((r,i)=>({r,i})).filter(({r})=>{if(r._new)return false;if(!w.length)return !AZ.et||(AZ.et==='1')===!azInac(r)||AZ.garde.has(r);const t=norm(r.code+' '+(r.lib||'')+' '+(r.fam||''));return w.every(z=>t.includes(z))}).sort((a,b)=>fin(a.r)-fin(b.r)||String(a.r.code).localeCompare(String(b.r.code),'fr',{sensitivity:'base',numeric:true}))}
const azGrp=S=>azTitres().map(([k,t,d])=>({k,t,d,L:S.filter(({r})=>azCase(r)===k)})).filter(g=>g.L.length);
const azFil=()=>!!AZ.q.trim(),azOuv=k=>azFil()?!AZ.ferm.has(k):AZ.op.has(k),azOuvre=r=>{AZ.ferm.delete(azCase(r));(AZ.op=AZ.op||new Set()).add(azCase(r))};
const azSel=()=>(draft?.codes||[]).filter(r=>AZ.sel.has(r)&&!r._new);
/* l'activité ouverte : la première de la liste au départ ; retrouvée par son code après un enregistrement */
function azCur(){const C=draft.codes||[];if(!C.includes(AZ.cur)){const c=AZ.cur?.code;AZ.cur=c&&C.find(r=>r.code===c)||null}if(!AZ.cur){const g=azGrp(azVues())[0];AZ.cur=g?.L[0].r||C.find(r=>!r._new)||C[0]||null}return AZ.cur}
const azCible=()=>{const L=azSel();return L.length?L:[azCur()].filter(Boolean)};
const AZC=svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>',13),AZD=svg('<path d="M6 9l6 6 6-6"/>',16);
const azRes=r=>{const s=siteOf(r);return [azType(crOf(r,draft)),[s.cdm&&'CDM',s.tad&&'TAD'].filter(Boolean).join(' + '),...qYrs().filter(y=>+qGet(r,'obj',y)>0).map(y=>`objectif ${y} : ${nf(+qGet(r,'obj',y))}`),azInac(r)?'inactive':''].filter(Boolean).join(' · ')};
/* la liste */
function azLigne(r,i,m){const on=!m&&r===AZ.cur,n=r.code||'Nouvelle activité';
  return `<div class="azr${on?' on':''}${azInac(r)?' off':''}${AZ.sel.has(r)?' sel':''}" data-azr="${i}">${canA&&!r._new?`<label class="azk"><input type="checkbox" data-azs="${i}" ${AZ.sel.has(r)?'checked':''} aria-label="Cocher ${esc(n)}"></label>`:''}<button type="button" class="azn" data-azo="${i}" ${on?'aria-current="true"':''}><span class="aznl"><span class="chip" style="${azCoul(r)}">${esc(n)}</span><span class="azl">${esc(r.lib||'Sans libellé')}</span><i class="azm" title="Modifiée, pas encore enregistrée"></i></span><small class="azu">${esc(azRes(r))}</small></button></div>`}
function azListe(){AZ.use=AZ.use||azUsage();azRefMaj();const C=draft.codes||[],cur=azCur(),N=C.map((r,i)=>({r,i})).filter(x=>x.r._new),G=azGrp(azVues()),m=azSel().length;if(!AZ.op)AZ.op=new Set(cur?[azCase(cur)]:[]);
  const n=G.reduce((s,g)=>s+g.L.length,0),tout=G.length&&G.every(g=>azOuv(g.k));
  return `${N.length?`<section class="azg"><div class="azgh neuf"><b>À enregistrer</b></div>${N.map(({r,i})=>azLigne(r,i,m)).join('')}</section>`:''}
  <p class="azi"><span>${azFil()?n?plur(n,'activité trouvée','activités trouvées'):'Aucune activité ne correspond':plur(n,'activité','activités')}</span>${azFil()?'<button type="button" class="lnk" data-azvide>Effacer la recherche</button>':G.length>1?`<button type="button" class="lnk" data-aztout="${tout?0:1}">${tout?'Tout replier':'Tout déplier'}</button>`:''}</p>
  ${G.map(g=>{const o=azOuv(g.k),c=AZ.par==='fam'?GRP[azG(g.k)]?.[0]||'#ffe1b8':'';return `<section class="azg"><div class="azgh" ${c?`style="--gc:${c}"`:''}>${canA?`<label class="azk"><input type="checkbox" data-azgs="${esc(g.k)}" aria-label="Cocher tout le groupe ${esc(g.t)}"></label>`:''}<button type="button" data-azg="${esc(g.k)}" aria-expanded="${o}">${c?'<i></i>':''}<span><b>${esc(g.t)}</b>${g.d?`<small>${esc(g.d)}</small>`:''}</span><small>${g.L.length}</small>${AZD}</button></div>${o?g.L.map(({r,i})=>azLigne(r,i,m)).join(''):''}</section>`}).join('')}
  ${canA&&AZ.par==='sv'?'<p class="azi"><button type="button" class="lnk" data-azsv>Reprendre la liste suivie en 2026</button></p>':''}`}
/* la fiche : une activité, ou toutes celles qui sont cochées */
const AZI={nom:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',ou:'<path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',but:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',act:'<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',sv:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',l:'<path d="M4 6h16M4 12h10M4 18h7"/>'};
const azCarte=(i,t,x,d,k='')=>`<div class="fa-agcard azca${k}"><h5>${svg(i,16)} ${t}</h5>${x}${d?`<p class="muted azd">${d}</p>`:''}</div>`;
/* la valeur commune aux activités visées, sinon null */
const azComm=(L,f)=>{const v=f(L[0]);return L.every(r=>f(r)===v)?v:null};
const azEtats=()=>{const L=azCible();return {cr:azComm(L,r=>crOf(r,draft)?.id),cdm:azComm(L,r=>siteOf(r).cdm),tad:azComm(L,r=>siteOf(r).tad),sv:azComm(L,azSv),ac:azComm(L,r=>!azInac(r))}};
const azCodes=(L,n=14)=>`<p class="azcd">${L.slice(0,n).map(r=>`<span class="chip" style="${azCoul(r)}">${esc(r.code)}</span>`).join('')}${L.length>n?`<span class="muted">et ${plur(L.length-n,'autre','autres')}</span>`:''}</p>`;
function azFiche(){const S=azSel(),m=S.length,r=m?null:azCur(),dis=canA?'':'disabled',Y=qYrs(),F=azFs();if(!m&&!r)return '<div class="empty">Aucune activité. Clique sur « + Nouvelle activité ».</div>';
  const L=m?S:[r],i=m?-1:draft.codes.indexOf(r),neu=!m&&!!r._new,fam=azComm(L,x=>x.fam||''),U=m?[]:azUse(r.code),V=m||neu?[]:azGrp(azVues()).flatMap(g=>g.L),k=V.findIndex(x=>x.r===r),ON=(a,l)=>`<div class="aseg azon" role="group" aria-label="${l}"><button type="button" data-${a}="1" ${dis}>Oui</button><button type="button" data-${a}="0" ${dis}>Non</button></div>`;
  const NAV=V.length>1?`<div class="azpn"><button type="button" class="btn sm" data-azva="-1" aria-label="Activité précédente" ${k<1?'disabled':''}>‹</button><button type="button" class="btn sm" data-azva="1" ${k<0||k===V.length-1?'disabled':''}>Suivante ›</button></div>`:'';
  const T=m?`<div class="azft"><h4 tabindex="-1">${plur(m,'activité cochée','activités cochées')}</h4>${azCodes([...S].sort((a,b)=>String(a.code).localeCompare(String(b.code),'fr',{sensitivity:'base',numeric:true})))}<p class="muted">Ce que tu choisis ici vaut pour ${m>1?`les ${m} activités`:'cette activité'}. Touche d’autres noms dans la liste pour les ajouter.</p></div><button type="button" class="btn sm" data-azno>Tout décocher</button>`
    :neu?`<div class="azft"><h4 tabindex="-1">Nouvelle activité</h4><p class="muted">Vérifie bien le code : il ne se change plus après l’enregistrement.</p></div><button type="button" class="btn sm" data-azx="${i}">Retirer</button>`
    :`<div class="azft"><h4 tabindex="-1"><span class="chip" style="${azCoul(r)}">${esc(r.code)}</span> <span id="azFl">${esc(r.lib||'Sans libellé')}</span></h4><p class="muted">${U.some(Boolean)?U.map((n,j)=>`${j?nf(n):plur(n,'demi-journée encodée','demi-journées encodées')} en ${Y[j]}`).join(', '):`Jamais encodée en ${Y.join(' ni en ')}`}</p></div>${NAV}`;
  return `<button type="button" class="lnk azre" data-azre>‹ Toutes les activités</button><div class="azfh">${T}</div>
  ${azCarte(AZI.nom,m?'Catégorie':'Nom et catégorie',`<div class="azfg${neu?' neu':m?' un':''}">${neu?`<label class="plf"><span>Code</span><input data-azc="${i}" value="${esc(r.code||'')}" maxlength="40" autocomplete="off" placeholder="ex. ATELIER CV" ${dis}><small class="azw" aria-live="polite"></small></label>`:''}${m?'':`<label class="plf"><span>Libellé</span><input data-t="codes" data-i="${i}" data-k="lib" value="${esc(r.lib||'')}" maxlength="120" ${dis}></label>`}<label class="plf"><span${m?' class="sr"':''}>Catégorie</span><select data-azcf ${dis}>${fam===null?'<option value="" selected disabled>Catégories différentes</option>':fam?'':'<option value="" selected>Choisir…</option>'}${fam&&!F.includes(fam)?`<option value="${esc(fam)}" selected>${esc(fam)}</option>`:''}${F.map(f=>`<option ${f===fam?'selected':''}>${esc(f)}</option>`).join('')}</select></label></div>`,m||neu?'':'Le code ne se change pas : le planning l’utilise.')}
  ${azCarte(IC.clock,'Heures habituelles',`<div class="azts" role="group" aria-label="Heures habituelles">${crens(draft).map(c=>`<button type="button" class="aztu" data-azhr="${esc(c.id)}" title="${esc(c.nom||'')}" ${dis}>${AZC}<b>${esc(azType(c))}</b><small>${azHeur(c)}</small></button>`).join('')}${canA?'<button type="button" class="aztu plus" data-azhn><b>+ D’autres heures</b><small>à créer pour cette activité</small></button>'.replace('cette activité',m>1?'ces activités':'cette activité'):''}</div>`,`<button type="button" class="lnk" data-azhv>${canA?'Modifier':'Voir'} ces heures</button><span>Dans une case du planning, l’heure reste modifiable.</span>`,' azch')}
  <div class="azg2">${azCarte(AZI.ou,'Où',`<div class="azou">${[['cdm','CDM','À la CDM','sur place'],['tad','TAD','En TAD','télétravail']].map(([k,l,t,x])=>`<button type="button" class="aztu" data-azp="${k}" style="--lb:${lieuBg(l)}" ${dis}>${AZC}<b>${t}</b><small>${x}</small></button>`).join('')}</div>`,'Les remplaçants proposés en tiennent compte. Encodée ailleurs, l’activité est signalée.',m?' tt':'')}
  ${m?'':azCarte(AZI.but,'Objectif de l’équipe',`<div class="azob">${Y.map(y=>`<label class="plf"><span>${y}</span>${qIn('codes',i,'obj',y,r,`Objectif ${y} : ${r.code||'nouvelle activité'}`,dis)}</label>`).join('')}</div>`,'Le nombre d’activités visé sur l’année. Facultatif.')}
  ${azCarte(AZI.act,'Active, à encoder',ON('aza','Active, à encoder'),'Oui : proposée quand on remplit le planning. Non : plus proposée, mais ce qui est déjà encodé reste.')}
  ${azCarte(AZI.sv,'Suivie dans les bilans',ON('azv','Suivie dans les bilans'),'Oui : elle a sa ligne dans le Tableau de bord et le Bilan. Non : elle compte seulement dans l’objectif de sa catégorie.')}</div>${NAV&&`<div class="azbn">${NAV}</div>`}`}
/* les choix de la fiche suivent, sans la redessiner : rien ne bouge sous la main */
function azFiMaj(){const f=$('#azFi');if(!f||!f.querySelector('[data-azhr]'))return;const E=azEtats(),p=(b,v)=>b.setAttribute('aria-pressed',v===null?'mixed':String(!!v));
  f.querySelectorAll('[data-azhr]').forEach(b=>p(b,b.dataset.azhr===E.cr));f.querySelectorAll('[data-azp]').forEach(b=>p(b,E[b.dataset.azp]));
  for(const [a,v] of [['aza',E.ac],['azv',E.sv]])f.querySelectorAll(`[data-${a}]`).forEach(b=>{const o=v!==null&&v===(b.dataset[a]==='1');b.classList.toggle('on',o);p(b,o);b.closest('.azca').classList.toggle('mix',v===null)});f.querySelector('.azch').classList.toggle('mix',E.cr===null);
  f.querySelector('[data-azhv]').hidden=E.cr===null;const c=!azSel().length&&f.querySelector('h4 .chip');if(c)c.style.cssText=azCoul(azCur())}
/* en bas : annuler le dernier réglage groupé, ou (petit écran) régler les activités cochées */
function azBarre(){const n=azSel().length,u=AZ.un;return `${n?`<div class="azmh"><b>${plur(n,'activité cochée','activités cochées')}</b><button type="button" class="lnk" data-azno>Tout décocher</button><button type="button" class="btn pri" data-azregl>${n>1?'Les régler ensemble':'La régler'}</button></div>`:''}${u?`<div class="azmo"><b>${esc(u.t)}</b><button type="button" class="btn sm" data-azun>Annuler</button><button type="button" class="azmx" data-azferme aria-label="Fermer ce message">✕</button></div>`:''}`}
const azMini=()=>{const m=$('#azM');if(m)m.innerHTML=azBarre();azBas()};
/* la barre du bas se pose juste au-dessus de « Enregistrer » */
const azBas=()=>{const m=$('#azM'),h=m?.firstChild?document.querySelector('.psave')?.offsetHeight:0;if(h)m.style.setProperty('--azbas',h+'px')};
function azCoche(){const m=azSel().length,G=new Map(azGrp(azVues()).map(g=>[g.k,g.L]));document.querySelectorAll('#azL [data-azgs]').forEach(c=>{const L=G.get(c.dataset.azgs)||[],n=L.filter(x=>AZ.sel.has(x.r)).length;c.checked=n>0&&n===L.length;c.indeterminate=n>0&&n<L.length});
  document.querySelectorAll('#azL .azr').forEach(d=>{const r=draft.codes[+d.dataset.azr],b=d.querySelector('[data-azs]'),on=!m&&r===AZ.cur;if(b)b.checked=AZ.sel.has(r);d.classList.toggle('sel',AZ.sel.has(r));d.classList.toggle('on',on);d.querySelector('.azn').toggleAttribute('aria-current',on)})}
/* redessiner la liste ; ancre : l'élément qui garde le curseur */
function azListeP(ancre){const l=$('#azL');if(!l)return;const y=l.scrollTop;l.innerHTML=azListe();l.scrollTop=y;azCoche();if(ancre)document.querySelector(ancre)?.focus({preventScroll:true})}
function azPeint(ancre){if(!$('#azL'))return;azListeP(ancre);$('#azFi').innerHTML=azFiche();azFiMaj();azMini();$('#azp-act .az2').classList.toggle('fi',AZ.fi);pDirtySoon()}
const azMaj=()=>{azListeP();azFiMaj();azMini();pDirtySoon()};
const azPetit=k=>{const b=document.querySelector(`#azp-${k} .azre`);return !!b&&(b.offsetParent!==null||document.querySelector(`#azp-${k} .az2:not(.fi)>.fa-agp`)?.offsetParent===null)};
/* la ligne ouverte reste visible dans la liste */
function azEnVue(s){const l=$(s),e=l?.querySelector('.on');if(!e||l.scrollHeight<=l.clientHeight)return;const a=l.getBoundingClientRect(),b=e.getBoundingClientRect();if(b.top<a.top+50)l.scrollTop-=a.top+50-b.top;else if(b.bottom>a.bottom-8)l.scrollTop+=b.bottom-a.bottom+8}
function azHaut(k){const e=$('#azp-'+k)?.closest('.psb');if(e&&e.getBoundingClientRect().top<0)scrollBy(0,e.getBoundingClientRect().top-(innerWidth<=820?64:8))}
function azAller(r,ch){AZ.cur=r;AZ.sel.clear();AZ.fi=true;azOuvre(r);azPeint();azEnVue('#azL');if(azPetit('act'))azHaut('act');const f=$('#azFi');(ch&&f.querySelector(ch)||f.querySelector('h4'))?.focus({preventScroll:true});if(ch)f.querySelector(ch)?.select?.()}
function azVoisine(d,ch){const V=azGrp(azVues()).flatMap(g=>g.L),n=V[V.findIndex(x=>x.r===azCur())+d];if(n)azAller(n.r,ch)}
/* un réglage de la fiche : tout de suite, et annulable s'il touche des activités cochées */
const azPhoto=t=>({t:t.replace(/« /g,'«\u00a0').replace(/ »/g,'\u00a0»'),d:draft,L:(draft.codes||[]).map(r=>[r,JSON.stringify(r)]),sv:draft.suivis,cr:JSON.stringify(draft.creneaux)});
function azFaire(t,fn){const L=azCible(),n=azSel().length;if(!L.length)return;const u=n?azPhoto(`${plur(n,'activité','activités')} : ${t}.`):null;L.forEach(fn);AZ.un=u;azMaj()}
const azOubli=()=>{if(AZ.un){AZ.un=null;azMini()}};
function azAnnule(){const u=AZ.un;AZ.un=null;if(u?.d===draft){u.L.forEach(([r,j])=>{Object.keys(r).forEach(k=>delete r[k]);Object.assign(r,JSON.parse(j))});if(u.sv)draft.suivis=u.sv;else delete draft.suivis;draft.creneaux=JSON.parse(u.cr)}azPeint();azCrPeint()}
/* onglet Heures : chaque horaire, dessiné sur la journée, et les activités qui le suivent */
const azCrC=()=>{const L=crens(draft);return L.find(c=>c.id===AZ.cr)||L[0]},azCrL=id=>(draft.codes||[]).filter(r=>!r._new&&!azInac(r)&&crOf(r,draft)?.id===id),azCrFixe=id=>['perm','autre'].includes(id);
const azCrKo=(c,k)=>{const [s,f]=c[k]||['',''];return !s!==!f?'Indique le début et la fin.':s&&s>=f?'La fin doit venir après le début.':''};
function azFrise(c,g){const h=t=>+t.slice(0,2)+t.slice(3)/60,T=crens(draft).flatMap(c=>['M','A'].map(k=>plg(c[k]))).filter(Boolean),a=Math.min(8,...T.map(t=>Math.floor(h(t[0])))),b=Math.max(17,...T.map(t=>Math.ceil(h(t[1])))),x=v=>((v-a)/(b-a)*100).toFixed(2)+'%';
  return `<span class="azfr${g?' g':''}" aria-hidden="true">${['M','A'].map(k=>{const t=plg(c[k]);return t&&t[0]<t[1]?`<i style="left:${x(h(t[0]))};width:calc(${x(h(t[1]))} - ${x(h(t[0]))})"></i>`:''}).join('')}${g?Array.from({length:b-a+1},(_,j)=>`<em style="left:${x(a+j)}">${a+j}h</em>`).join(''):''}</span>`}
const azCrLi=c=>`<b>${esc(azType(c))}</b><small>${azHeur(c)}</small>${azFrise(c)}`;
const azCrListe=()=>crens(draft).map(c=>{const n=azCrL(c.id).length,o=c===azCrC();return `<button type="button" class="fa-agi azci${o?' on':''}" data-azcr="${esc(c.id)}" ${o?'aria-current="true"':''}><span class="fa-agt">${azCrLi(c)}</span><span class="fa-agb" title="${plur(n,'activité','activités')}">${n}</span></button>`}).join('');
function azCrAct(){const c=azCrC(),w=norm(AZ.crQ).split(/\s+/).filter(Boolean),V=(draft.codes||[]).map((r,i)=>({r,i})).filter(({r})=>!r._new&&!azInac(r)&&(w.length?w.every(z=>norm(r.code+' '+(r.lib||'')+' '+(r.fam||'')).includes(z)):AZ.crT||AZ.crG?.has(r))).sort((a,b)=>String(a.r.code).localeCompare(String(b.r.code),'fr',{sensitivity:'base',numeric:true}));
  return V.length?V.map(({r,i})=>{const x=crOf(r,draft),o=x===c,b=!canA||o&&c.id==='autre';return `<label class="azcp${o?' o':''}"><input type="checkbox" data-azca="${i}" ${o?'checked':''} ${b?'disabled':''}><span><span class="chip" style="${azCoul(r)}">${esc(r.code)}</span><span class="azl">${esc(r.lib||'Sans libellé')}</span>${o?'':`<small>${esc(azType(x))}</small>`}</span></label>`}).join(''):`<p class="muted">${w.length?'Aucune activité ne correspond.':'Aucune activité ne suit ces heures. Choisis « Toutes » pour en cocher.'}</p>`}
const azCrSeg=()=>{const n=azCrL(azCrC()?.id).length,a=(draft.codes||[]).filter(r=>!r._new&&!azInac(r)).length;return [['0','Celles-ci',n],['1','Toutes',a]].map(([k,t,n])=>`<button type="button" data-azct="${k}" class="${AZ.crT===(k==='1')?'on':''}" aria-pressed="${AZ.crT===(k==='1')}">${t} <i>${n}</i></button>`).join('')};
function azCrFiche(){const c=azCrC(),i=crens(draft).indexOf(c),dis=canA?'':'disabled',n=azSel().length;if(!AZ.crG||AZ.cr!==c.id||AZ.crD!==draft){AZ.cr=c.id;AZ.crD=draft;AZ.crG=new Set(azCrL(c.id))}
  const D=(k,t,a)=>{const p=c[k]||['',''],o=!!(p[0]||p[1]||c['_'+k]);return `<div class="azdj"><label class="fa-sw2"><input type="checkbox" data-azcs="${k}" ${o?'checked':''} ${dis}><i></i><b>${t}</b></label>${o?`<div class="azpl">${[0,1].map(j=>`<label><span>${j?'à':'de'}</span><input type="time" step="900" data-plg="${i}|${k}|${j}" value="${esc(p[j]||'')}" aria-label="${t}, ${j?'fin':'début'}" ${dis}></label>`).join('')}</div>`:`<p class="muted">N’a pas lieu ${a}.</p>`}<p class="azw" data-azko="${k}"></p></div>`};
  return `<button type="button" class="lnk azre" data-azre>‹ Toutes les heures</button>${AZ.ret&&azCur()?`<button type="button" class="lnk azrt" data-azrt>‹ Retour à ${n?plur(n,'activité cochée','activités cochées').replace(/^/,n>1?'mes ':'mon '):'« '+esc(azCur().code||'la nouvelle activité')+' »'}</button>`:''}
  <div class="azfh"><div class="azft"><h4 tabindex="-1" id="azCt">${esc(azType(c))}</h4><p class="muted" id="azCn"></p></div>${canA&&!azCrFixe(c.id)?'<button type="button" class="btn sm" data-azcx>Supprimer</button>':''}</div>
  ${azCarte(IC.clock,'Heures',`<div class="azfg un"><label class="plf"><span>Nom</span><input data-t="creneaux" data-i="${i}" data-k="nom" value="${esc(c.nom||'')}" maxlength="60" placeholder="ex. Ateliers du mercredi" ${dis}></label></div><div class="azdjs">${D('M','Le matin','le matin')}${D('A','L’après-midi','l’après-midi')}</div><div id="azFr">${azFrise(c,1)}</div>`,(c.id==='perm'?'C’est la demi-journée normale : dans les grilles, une heure ne s’affiche que si elle est différente de celle-ci.':c.id==='autre'?'Ces heures valent pour toutes les activités auxquelles tu n’en as pas donné d’autres.':'Un changement vaut pour toutes les activités cochées ci-dessous. Dans une case du planning, l’heure reste modifiable.'))}
  ${azCarte(AZI.l,'Activités qui suivent ces heures',`<div class="azcb2"><div class="aseg" id="azCs" role="group" aria-label="Activités affichées">${azCrSeg()}</div><label class="psf azq">${svg('<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',15)}<input type="search" id="azCq" value="${esc(AZ.crQ)}" placeholder="Chercher une activité" aria-label="Chercher une activité à cocher" autocomplete="off"></label></div><div class="azcpl" id="azCa">${azCrAct()}</div>`,c.id==='autre'?'Pour en sortir une activité, ouvre d’autres heures et coche-la là-bas.':canA?'Coche une activité pour lui donner ces heures. Décochée, elle passe dans « Autres activités ».':'')}`}
function azCrPeint(ancre){const l=$('#azCl');if(!l)return;const y=l.scrollTop;$('#azCf').innerHTML=azCrFiche();l.innerHTML=azCrListe();l.scrollTop=y;$('#azp-cr .az2').classList.toggle('fi',AZ.fc);azCrMaj();pDirtySoon();if(ancre)document.querySelector(ancre)?.focus({preventScroll:true})}
/* pendant la frappe : la liste, le dessin et les compteurs suivent */
function azCrMaj(){const f=$('#azCf');if(!f||!draft)return;const c=azCrC(),n=azCrL(c.id).length;$('#azCt').textContent=azType(c);$('#azCn').textContent=n?`${plur(n,'activité suit','activités suivent')} ces heures`:'Aucune activité pour l’instant';$('#azFr').innerHTML=azFrise(c,1);$('#azCs').innerHTML=azCrSeg();f.querySelectorAll('[data-azko]').forEach(e=>e.textContent=azCrKo(c,e.dataset.azko));
  document.querySelectorAll('#azCl [data-azcr]').forEach(b=>{const x=crens(draft).find(z=>z.id===b.dataset.azcr);if(!x)return;b.querySelector('.fa-agt').innerHTML=azCrLi(x);b.querySelector('.fa-agb').textContent=azCrL(x.id).length})}
function azCrOuvre(id,ch){AZ.cr=id;AZ.crD=draft;AZ.crG=new Set(azCrL(id));AZ.crT=!AZ.crG.size;AZ.crQ='';AZ.fc=true;azOnglet('cr');azEnVue('#azCl');if(azPetit('cr'))azHaut('cr');const e=$('#azCf').querySelector(ch||'h4');e?.focus({preventScroll:true});if(ch)e?.select?.()}
function azCrNeuf(nom,src){const c=TB.creneaux.add(),p=src||crens(draft).find(x=>x.id==='perm')||CREN0[0];c.nom=nom||'';c.M=[...(p.M||['',''])];c.A=[...(p.A||['',''])];draft.creneaux.push(c);return c}
/* onglet Catégories */
const AZNOM=['Accueil & permanences','Back-office & divers','Réunions','Formation & observation'];
function azCats(){const dis=canA?'':'disabled',Y=qYrs(),n={};(draft.codes||[]).forEach(c=>n[c.fam]=(n[c.fam]||0)+1);
  return `<div class="azcl"><div class="azce azce0"><span>Catégorie</span><span>Groupe et couleur</span><span>Activités</span>${Y.map(y=>`<span>Objectif<br>${y}</span>`).join('')}<span></span></div>
  ${(draft.familles||[]).map((f,i)=>`<div class="azce" style="--gc:${GRP[f.grp]?.[0]||'#e5e5e5'}"><label class="azc" data-l="Catégorie"><input data-t="familles" data-i="${i}" data-k="nom" data-o="${esc(f.nom||'')}" value="${esc(f.nom||'')}" maxlength="60" placeholder="Nom de la catégorie" aria-label="Nom de la catégorie" ${dis}>${AZNOM.includes(f.nom)?'<small>L’app reconnaît cette catégorie à son nom (« À qui transférer ? », remplacements) : mieux vaut le garder.</small>':''}</label>
   <label class="azc azcg" data-l="Groupe et couleur"><i></i><select data-t="familles" data-i="${i}" data-k="grp" aria-label="Groupe de ${esc(f.nom||'la nouvelle catégorie')}" ${dis}>${Object.entries(GRP).map(([g,x])=>`<option value="${g}" ${g===f.grp?'selected':''}>${esc(x[1])}</option>`).join('')}</select></label>
   <div class="azc" data-l="Activités">${n[f.nom]&&f.grp!=='A'?`<button type="button" class="lnk" data-azvoir="${esc(f.nom)}">${plur(n[f.nom],'activité','activités')}</button>`:`<span class="muted">${n[f.nom]?plur(n[f.nom],'activité','activités'):'aucune'}</span>`}</div>
   ${Y.map(y=>`<div class="azc azcy" data-l="Objectif ${y}">${f.grp==='A'?'<span class="muted">–</span>':qIn('familles',i,'obj',y,f,`Objectif ${y} : ${f.nom||''}`,dis)}</div>`).join('')}
   <div>${canA&&!n[f.nom]&&f.grp!=='A'?`<button type="button" class="btn sm" data-azfd="${i}" aria-label="Supprimer la catégorie ${esc(f.nom||'')}">✕</button>`:''}</div></div>`).join('')}</div>`}
/* le bloc et ses onglets */
const AZT=()=>({act:(draft.codes||[]).length,cr:crens(draft).length,cat:(draft.familles||[]).length,fav:fvList().length});
const azSegs=()=>{const C=(draft.codes||[]).filter(r=>!r._new),b=C.filter(azInac).length;return [['1','Actives',C.length-b],['0','Inactives',b],['','Toutes',C.length]].map(([k,l,n])=>`<button type="button" data-aze="${k}" class="${AZ.et===k?'on':''}" aria-pressed="${AZ.et===k}">${l} <i>${n}</i></button>`).join('')};
function azBloc(){const N=AZT();if(ui.favFocus)AZ.tab='fav';AZ.use=null;const P=k=>`id="azp-${k}" class="azp" role="tabpanel" aria-labelledby="azt-${k}" ${AZ.tab===k?'':'hidden'}`;
  return `<div class="azt" role="tablist" aria-label="Activités, heures et catégories">${[['act','Activités'],['cr','Heures'],['cat','Catégories'],['fav','Favoris<span> de l’équipe</span>']].map(([k,l])=>`<button type="button" role="tab" data-azt="${k}" id="azt-${k}" aria-controls="azp-${k}" aria-selected="${AZ.tab===k}">${l} <small>${N[k]}</small></button>`).join('')}</div>
  <div ${P('act')}><div class="az2${AZ.fi?' fi':''}"><aside class="fa-agl"><div class="fa-agtools"><label class="psf azq">${svg('<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',15)}<input type="search" id="azQ" value="${esc(AZ.q)}" placeholder="Chercher une activité" aria-label="Chercher une activité : code, libellé ou catégorie" autocomplete="off"></label>
    <div class="aseg" id="azS" role="group" aria-label="Afficher">${azSegs()}</div><label class="azra"><span>Ranger</span><select id="azR">${AZPAR.map(([k,l])=>`<option value="${k}" ${AZ.par===k?'selected':''}>${l}</option>`).join('')}</select></label></div>
    <div class="fa-agls azls" id="azL">${azListe()}</div>${canA?'<button type="button" class="btn" data-add="codes">+ Nouvelle activité</button>':''}</aside><section class="fa-agp" id="azFi" aria-label="Réglages">${azFiche()}</section></div><div id="azM" class="azbm" role="region" aria-label="Réglages groupés" aria-live="polite">${azBarre()}</div></div>
  <div ${P('cr')}><div class="az2${AZ.fc?' fi':''}"><aside class="fa-agl"><p class="muted azp0">Les heures habituelles, à donner aux activités.</p><div class="fa-agls" id="azCl">${azCrListe()}</div>${canA?'<button type="button" class="btn" data-azcn>+ D’autres heures</button>':''}</aside><section class="fa-agp" id="azCf" aria-label="Heures choisies">${azCrFiche()}</section></div></div>
  <div ${P('cat')}><p class="muted azp0">Une catégorie rassemble des activités. Son groupe donne leur couleur dans le planning ; son objectif, pour toute l’équipe, se suit dans le Tableau de bord et le Bilan.</p><div id="azC">${azCats()}</div>${canA?'<p class="azcb"><button type="button" class="btn sm" data-add="familles">+ Ajouter une catégorie</button></p>':''}</div>
  <div ${P('fav')}><div id="fvSec" tabindex="-1">${favEditor()}</div></div>`}
/* après un réglage ou une frappe : les textes de la liste et les compteurs suivent */
function azMarque(){if(!$('#azL')||!draft)return;azRefMaj();azBas();azFiMaj();document.querySelectorAll('#azL .azr').forEach(d=>{const r=draft.codes[+d.dataset.azr];if(!r)return;d.classList.toggle('mod',!r._new&&azMod(r));d.classList.toggle('off',azInac(r));d.querySelector('.chip').textContent=r.code||'Nouvelle activité';d.querySelector('.azl').textContent=r.lib||'Sans libellé';d.querySelector('.azu').textContent=azRes(r)});
  const c=azCur(),l=$('#azFl'),s=$('#azS'),h=azSegs();if(l&&c)l.textContent=c.lib||'Sans libellé';if(s&&s.innerHTML!==h&&!s.contains(document.activeElement))s.innerHTML=h;if(AZ.tab==='cr')azCrMaj();
  document.querySelectorAll('details[data-ps="activites"]>summary .psn,[data-psgo="activites"] small').forEach(x=>x.textContent=azCompte());const T=AZT();document.querySelectorAll('[data-azt]').forEach(b=>b.querySelector('small').textContent=T[b.dataset.azt])}
function azOnglet(k){AZ.tab=k;if(k!=='cr')AZ.ret=false;document.querySelectorAll('[data-azt]').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.azt===k)));document.querySelectorAll('.azp').forEach(p=>p.hidden=p.id!=='azp-'+k);if(k==='cat')$('#azC').innerHTML=azCats();if(k==='act')azPeint();if(k==='cr')azCrPeint()}
/* montrer une activité, ou des heures, à corriger avant d'enregistrer */
const azDeplie=()=>{const d=document.querySelector('details.pset[data-ps="activites"]');if(d)d.open=true};
function azVoir(r,champ){AZ.q='';if(azInac(r))AZ.garde.add(r);azDeplie();const q=$('#azQ');if(q)q.value='';AZ.tab='act';AZ.cur=r;azOnglet('act');azAller(r,champ||'[data-azc],[data-k="lib"]');$('#azFi').querySelector(champ||'[data-azc],[data-k="lib"]')?.scrollIntoView({block:'center'})}
function azCrVoir(c,champ){azDeplie();azCrOuvre(c.id,champ);$('#azCf').querySelector(champ)?.scrollIntoView({block:'center'})}
function azNouv(){const r=TB.codes.add();r._sv=true;(draft.codes=draft.codes||[]).push(r);AZ.un=null;AZ.sel.clear();AZ.cur=r;AZ.fi=true;azOnglet('act');$('#azL').scrollTop=0;const e=$('#azFi [data-azc]'),b=e.getBoundingClientRect();if(b.top<80||b.bottom>innerHeight-90)e.scrollIntoView({block:'center'});e.focus({preventScroll:true})}
document.addEventListener('click',e=>{if(route!=='parametres'||!draft)return;const t=e.target.closest?.('[data-azt],[data-azo],[data-azg],[data-aztout],[data-azvide],[data-aze],[data-azvoir],[data-azp],[data-azx],[data-azno],[data-azregl],[data-azun],[data-azferme],[data-azsv],[data-azfd],[data-azhr],[data-azhn],[data-azhv],[data-aza],[data-azv],[data-azva],[data-azre],[data-azrt],[data-azcr],[data-azcn],[data-azcx],[data-azct]');if(!t)return;const D=t.dataset,C=draft.codes||[];
  if(D.azt)return azOnglet(D.azt);
  if(D.azo!==undefined){const r=C[+D.azo];if(azSel().length&&!r._new){AZ.sel.has(r)?AZ.sel.delete(r):AZ.sel.add(r);AZ.der=r;return azCoches()}AZ.cur=r;AZ.sel.clear();AZ.fi=true;$('#azFi').innerHTML=azFiche();azFiMaj();azCoche();$('#azp-act .az2').classList.add('fi');azMini();if(azPetit('act')){azHaut('act');$('#azFi h4').focus({preventScroll:true})}return}
  if(D.azre!==undefined){const c=AZ.tab==='cr';if(c)AZ.fc=false;else AZ.fi=false;c?azCrPeint():azPeint();const e=$(c?'#azCl .on':'#azL .on')||$(c?'#azCl button':'#azL .azn');e?.scrollIntoView({block:'center'});(e?.matches('button')?e:e?.querySelector('.azn'))?.focus({preventScroll:true});return}
  if(D.azva!==undefined){azVoisine(+D.azva);$(`#azFi [data-azva="${D.azva}"]:not(:disabled)`)?.focus({preventScroll:true});return}
  if(D.azg!==undefined){const k=D.azg,S=azFil()?AZ.ferm:AZ.op;S.has(k)?S.delete(k):S.add(k);return azListeP(`[data-azg="${CSS.escape(k)}"]`)}
  if(D.aztout){AZ.op=new Set(D.aztout==='1'?azGrp(azVues()).map(g=>g.k):[]);return azListeP('[data-aztout]')}
  if(D.azvide!==undefined){AZ.q='';$('#azQ').value='';azOuvre(azCur());azListeP('#azQ');return}
  if(D.aze!==undefined){AZ.et=D.aze;AZ.q='';$('#azQ').value='';AZ.garde.clear();$('#azS').innerHTML=azSegs();$(`#azS [data-aze="${D.aze}"]`).focus({preventScroll:true});const V=azVues();if(!azSel().length&&!V.some(x=>x.r===AZ.cur)&&V.length&&!azPetit('act')){AZ.cur=azGrp(V)[0].L[0].r;azOuvre(AZ.cur);return azPeint(`#azS [data-aze="${D.aze}"]`)}return azListeP()}
  if(D.azvoir!==undefined){AZ.q='';$('#azQ').value='';AZ.par='fam';$('#azR').value='fam';AZ.op=new Set([D.azvoir]);AZ.et='';AZ.sel.clear();AZ.cur=azVues().find(x=>x.r.fam===D.azvoir)?.r||AZ.cur;AZ.fi=false;$('#azS').innerHTML=azSegs();azOnglet('act');const g=$(`#azL [data-azg="${CSS.escape(D.azvoir)}"]`);if(g){$('#azL').scrollTop=g.closest('.azg').offsetTop-$('#azL').offsetTop;g.focus({preventScroll:true})}return}
  if(D.azcr!==undefined){AZ.ret=false;return azCrOuvre(D.azcr)}
  if(D.azct!==undefined){AZ.crT=D.azct==='1';AZ.crQ='';$('#azCq').value='';AZ.crG=new Set(azCrL(azCrC().id));$('#azCs').innerHTML=azCrSeg();$('#azCa').innerHTML=azCrAct();$(`#azCs [data-azct="${D.azct}"]`).focus({preventScroll:true});return}
  if(D.azrt!==undefined){AZ.fi=true;azOnglet('act');azEnVue('#azL');if(azPetit('act'))azHaut('act');$('#azFi [data-azhv]:not([hidden])')?.focus({preventScroll:true});return}
  if(D.azhv!==undefined){azCrOuvre(azEtats().cr);AZ.ret=true;return azCrPeint('#azCf h4')}
  if(!canA)return;
  if(D.azhr!==undefined){const c=crens(draft).find(x=>x.id===D.azhr);return azFaire(`heures « ${azType(c)} »`,r=>azCrMet(r,c.id))}
  if(D.azp){const v=azEtats()[D.azp]!==true,o=D.azp==='cdm'?'tad':'cdm';return azFaire({cdmtrue:'possible à la CDM',cdmfalse:'plus à la CDM',tadtrue:'possible en TAD',tadfalse:'plus en TAD'}[D.azp+v].replace('possible',azSel().length>1?'possibles':'possible'),r=>{const s=siteOf(r);s[D.azp]=v;if(!s.cdm&&!s.tad)s[o]=true;azLieu(r,s)})}
  if(D.aza!==undefined){const o=D.aza==='1',m=azSel().length>1;return azFaire(o?m?'actives':'active':m?'inactives':'inactive',r=>{r.actif=o;AZ.garde.add(r)})}
  if(D.azv!==undefined){const o=D.azv==='1',m=azSel().length>1;return azFaire((o?'suivie':'plus suivie')+(m?'s':'')+' dans les bilans',r=>azSuit(r,o))}
  if(D.azhn!==undefined){const L=azCible(),c=azCrNeuf(L.length===1?L[0].lib||L[0].code:'',crens(draft).find(x=>x.id===azEtats().cr));L.forEach(r=>azCrMet(r,c.id));AZ.un=null;azCrOuvre(c.id);AZ.ret=true;azCrPeint();const e=$('#azCf [data-k="nom"]');e.focus({preventScroll:true});e.select();return}
  if(D.azcn!==undefined){const c=azCrNeuf();AZ.un=null;AZ.ret=false;return azCrOuvre(c.id,'[data-k="nom"]')}
  if(D.azcx!==undefined){const c=azCrC(),n=azCrL(c.id).length,u=azPhoto(`« ${azType(c)} » supprimé${n?` : ${n>1?`ses ${n} activités suivent`:'son activité suit'} maintenant « ${azType(crens(draft).find(x=>x.id==='autre'))} »`:''}.`);draft.creneaux=draft.creneaux.filter(x=>x!==c);AZ.un=u;AZ.fc=false;AZ.crG=null;AZ.cr='autre';azCrPeint();return azMini()}
  if(D.azx!==undefined){const r=C[+D.azx];if(r.code&&draft.suivis&&!C.some(c=>c!==r&&c.code===r.code))draft.suivis=draft.suivis.filter(c=>c!==r.code);C.splice(+D.azx,1);AZ.cur=null;AZ.fi=false;return azPeint()}
  if(D.azno!==undefined){AZ.sel.clear();AZ.fi=false;return azCoches()}
  if(D.azregl!==undefined){AZ.fi=true;azPeint();azHaut('act');$('#azFi h4')?.focus({preventScroll:true});return}
  if(D.azun!==undefined)return azAnnule();
  if(D.azferme!==undefined){AZ.un=null;return azMini()}
  if(D.azsv!==undefined){const u=azPhoto('Liste suivie de 2026 reprise.');draft.suivis=[...SUIVI_DEF];AZ.un=u;return azPeint()}
  if(D.azfd!==undefined){draft.familles.splice(+D.azfd,1);$('#azC').innerHTML=azCats();return pDirtySoon()}});
/* cocher ou décocher : la fiche passe d'une activité à plusieurs */
function azCoches(){const n=azSel().length;AZ.un=null;azCoche();$('#azFi').innerHTML=azFiche();azFiMaj();azMini();if(!n)$('#azp-act .az2').classList.toggle('fi',AZ.fi)}
document.addEventListener('input',e=>{const t=e.target;if(!draft||route!=='parametres')return;if(t.id==='azQ'){AZ.q=t.value;AZ.ferm.clear();clearTimeout(AZ.att);AZ.att=setTimeout(()=>{azListeP();$('#azL').scrollTop=0},90);return}
  if(t.id==='azCq'){AZ.crQ=t.value;$('#azCa').innerHTML=azCrAct();return}
  if(t.dataset?.azc!==undefined){const n=norm(t.value.trim()),r=draft.codes[+t.dataset.azc],x=n&&(draft.codes.find(c=>c!==r&&norm(c.code)===n)||(draft.absences||[]).find(a=>norm(a.nom)===n));t.parentElement.querySelector('.azw').textContent=x?x.nom?`« ${x.nom} » est déjà une absence.`:`« ${x.code} » existe déjà${x.lib?' : '+x.lib:''}${azInac(x)?' (inactive)':''}.`:''}
  if(t.closest?.('#azFi,#azCf')&&(t.dataset.t||t.dataset.qy||t.dataset.plg))azOubli()});
document.addEventListener('change',e=>{const t=e.target,D=t.dataset||{};if(!draft||route!=='parametres')return;const C=draft.codes||[];
  if(t.id==='azR'){AZ.par=t.value;AZ.ferm.clear();AZ.op=new Set([AZ.par==='mo'&&C.some(azMod)?'1':azCase(azCur())]);azListeP('#azR');$('#azL').scrollTop=0;return azEnVue('#azL')}
  if(!canA)return;
  if(D.azs!==undefined){const V=[...document.querySelectorAll('#azL [data-azs]')],r=C[+D.azs],a=V.findIndex(x=>C[+x.dataset.azs]===AZ.der),b=V.indexOf(t),L=AZ.maj&&a>=0?V.slice(Math.min(a,b),Math.max(a,b)+1).map(x=>C[+x.dataset.azs]):[r];L.forEach(x=>t.checked?AZ.sel.add(x):AZ.sel.delete(x));AZ.der=r;return azCoches()}
  if(D.azgs!==undefined){(azGrp(azVues()).find(g=>g.k===D.azgs)?.L||[]).forEach(x=>t.checked?AZ.sel.add(x.r):AZ.sel.delete(x.r));return azCoches()}
  if(D.azcf!==undefined){const f=t.value;azFaire(`catégorie « ${f} »`,r=>azFam(r,f));if(!azSel().length)azOuvre(azCur());return azListeP()}
  if(D.azcs){const c=azCrC(),k=D.azcs,m=c.id+k;if(t.checked)c[k]=[...(AZ.mem[m]||(crens(draft).find(x=>x.id==='perm')||CREN0[0])[k])];else{AZ.mem[m]=c[k];c[k]=['','']}if(t.checked&&!plg(c[k]))c[k]=[...CREN0[0][k]];AZ.un=null;return azCrPeint(`[data-azcs="${k}"]`)}
  if(D.azca!==undefined){azCrMet(C[+D.azca],t.checked?azCrC().id:'autre');AZ.crG.add(C[+D.azca]);AZ.un=null;$('#azCa').innerHTML=azCrAct();$(`#azCa [data-azca="${D.azca}"]:not(:disabled)`)?.focus({preventScroll:true});azCrMaj();return pDirtySoon()}
  if(D.azc!==undefined){const r=C[+D.azc],o=r.code||'',n=t.value.trim().replace(/\s+/g,' '),s=azSv(r);t.value=n;if(o&&!C.some(c=>c!==r&&c.code===o)&&draft.suivis)draft.suivis=draft.suivis.filter(c=>c!==o);r.code=n;if(C.some(c=>c!==r&&c.code===n)&&n)r._sv=s;else azSuit(r,s);return azFiMaj()}
  if(D.t==='familles'){const f=draft.familles[+D.i];if(D.k==='nom'){const o=D.o||'',n=t.value.trim(),x=n&&draft.familles.some(z=>z!==f&&norm(z.nom)===norm(n));
      if(!n&&o||x){t.value=f.nom=o;flash(x?`La catégorie « ${n} » existe déjà.`:'Une catégorie doit garder un nom.',true)}
      else{t.value=n;if(o&&o!==n)C.filter(c=>c.fam===o).forEach(c=>azFam(c,n));f.nom=n;t.dataset.o=n;if(AZ.op?.delete(o))AZ.op.add(n)}}
    else t.closest('.azce').style.setProperty('--gc',GRP[f.grp]?.[0]||'#e5e5e5');AZ.un=null;return pDirtySoon()}});
document.addEventListener('click',e=>{if(e.target.dataset?.azs!==undefined)AZ.maj=e.shiftKey},true);
/* clavier : Entrée dans un objectif passe à l'activité suivante, même année ; flèches dans la liste ; Entrée dans la recherche ouvre la première */
document.addEventListener('keydown',e=>{const t=e.target,q=t.dataset?.qy;if(route!=='parametres')return;const h=e.key==='ArrowUp'||e.key==='Enter'&&e.shiftKey?-1:['Enter','ArrowDown'].includes(e.key)?1:0;
  if(q&&h&&t.closest('#azFi')){e.preventDefault();if(!azCur()._new)azVoisine(h,`[data-qy$="|${q.split('|')[3]}"]`);return}
  if(q&&h&&t.closest('#azC')){e.preventDefault();const L=[...document.querySelectorAll(`#azC [data-qy$="|${q.split('|')[3]}"]`)].filter(x=>x.offsetParent),n=L[L.indexOf(t)+h];if(n){n.focus();n.select()}return}
  if(t.id==='azQ'&&e.key==='Enter'){e.preventDefault();clearTimeout(AZ.att);const g=azFil()&&azGrp(azVues())[0];if(g)azAller(g.L[0].r);return}
  if(['ArrowDown','ArrowUp'].includes(e.key)&&t.closest?.('#azL,#azCl')&&t.matches('button')){e.preventDefault();const L=[...t.closest('#azL,#azCl').querySelectorAll('.azn,[data-azg],[data-azcr]')],n=L[L.indexOf(t)+h];if(n){n.focus()}return}
  if((e.key==='ArrowRight'||e.key==='ArrowLeft')&&t.dataset?.azt){const L=[...document.querySelectorAll('[data-azt]')],n=L[(L.indexOf(t)+(e.key==='ArrowRight'?1:L.length-1))%L.length];azOnglet(n.dataset.azt);n.focus()}});
document.addEventListener('wheel',e=>{if(document.activeElement===e.target&&e.target.dataset?.qy)e.target.blur()},{passive:true});
/* favoris de l'équipe (Paramètres) */
const fvList=()=>Array.isArray(draft.favoris)?draft.favoris:[...FAV_DEF];
const fvKnown=c=>(draft.codes||[]).some(x=>x.code===c)||(draft.absences||[]).some(a=>a.nom===c);
function favEdInner(){const L=fvList(),dis=canA?'':'disabled';
  return `<ol class="fvl">${L.map((c,i)=>{const k=fvKnown(c),o=(draft.codes||[]).find(x=>x.code===c);return `<li class="fvi${k&&o?.actif!==false?'':' fvbad'}"><span class="fvn">${i+1}</span><span class="chip" style="${bgs(c)}">${esc(c)}</span><span class="pl">${esc(o?.lib||(k?'Absence':'code inconnu'))}${o?.actif===false?' · inactive':''}</span><span class="fvb"><button type="button" class="btn sm" data-fvmv="${i}|-1" ${i&&canA?'':'disabled'} aria-label="Monter ${esc(c)}">↑</button><button type="button" class="btn sm" data-fvmv="${i}|1" ${i<L.length-1&&canA?'':'disabled'} aria-label="Descendre ${esc(c)}">↓</button><button type="button" class="btn sm" data-fvdel="${i}" ${dis} aria-label="Retirer ${esc(c)} des favoris">✕</button></span></li>`}).join('')||'<li class="muted">Aucun favori : le bloc « Favoris » de la palette ne montrera que la gomme et les favoris personnels.</li>'}</ol>
  <div class="fvadd"><input class="cb" id="fvIn" data-nofav="1" role="combobox" aria-autocomplete="list" placeholder="Ajouter une activité : tape quelques lettres…" aria-label="Activité à ajouter aux favoris de l'équipe" autocomplete="off" ${dis}><button type="button" class="btn sm" id="fvAddGo" ${dis}>+ Ajouter</button><button type="button" class="btn sm" id="fvDef" ${dis} title="${esc(FAV_DEF.join(', '))}">Revenir à la liste conseillée</button></div>`}
function favEditor(){return `<p class="muted psh">Ces activités sont en tête de la palette d'encodage (touches 1 à 9 pour les neuf premières) et en tête des listes de codes, pour tous les contributeurs et administrateurs. La liste conseillée reprend les 12 activités les plus encodées en 2026. Chacun peut aussi ajouter ses propres favoris avec l'étoile, dans la palette.</p><div id="fvEd">${favEdInner()}</div>`}
function favFocusGo(){if(!ui.favFocus)return;ui.favFocus=false;const go=()=>{const el=$('#fvSec');if(!el)return;el.scrollIntoView({block:'start'});el.focus({preventScroll:true})};requestAnimationFrame(go);setTimeout(go,250)}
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
  if(!Array.isArray(draft.creneaux)||!draft.creneaux.length)draft.creneaux=JSON.parse(JSON.stringify(CREN0));
  const tbl=(t,o={})=>{const d=TB[t],list=draft[t]||[];
    return `<div class="psbar">${d.help&&!o.nohelp?`<p class="muted psh">${d.help}</p>`:'<span></span>'}<div class="psact">${canA?`<button class="btn sm" data-add="${t}">+ Ajouter</button>`:''}</div></div>
    <div class="wrap pswrap"><table class="t pt" data-ptab="${t}"><thead><tr>${d.cols.map(c=>`<th>${c[1]}</th>`).join('')}${(t==='feries'||t==='rappels')&&canA?'<th></th>':''}</tr></thead><tbody>${list.map((r,i)=>`<tr>${d.cols.map(c=>`<td>${field(t,i,c,r[c[0]],r)}</td>`).join('')}${(t==='feries'||t==='rappels')&&canA?`<td><button class="btn" data-del="${t}:${i}" aria-label="Supprimer">✕</button></td>`:''}</tr>`).join('')}</tbody></table></div>`};
  const sub=(t,x)=>`<h4 class="pssub">${t}</h4>${x}`;
  
  const S=[
   {k:'agents',t:'Agents',c:'#3fa9dc',i:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-3.5 3-6 7-6s7 2.5 7 6"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14c3 0 5 2 5 5"/>',d:'Prénom, compte, lieu habituel, horaire type, activités attribuées, congés',n:agN(),x:agEditor()},
   {k:'emp',t:'Opérateurs',c:'#7fb069',i:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 12h18"/>',d:'Pour chaque opérateur : ses collègues, ses congés, ses dispenses et ses activités',n:empN(),x:`<div id="empB">${empBloc()}</div>`},
   {k:'activites',t:'Activités, heures et catégories',c:'#a58cc4',i:'<path d="M4 6h16M4 12h10M4 18h7"/><circle cx="18" cy="16" r="3"/>',d:'Pour chaque activité : ses heures, où elle se fait, son objectif, sa catégorie',n:azCompte(),x:azBloc()},
   {k:'lieux',t:'Lieux et absences',c:'#5fc59e',i:'<path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',d:'Lieux de travail, motifs d\'absence et leurs couleurs',n:`${(draft.lieux||[]).length} lieux · ${(draft.absences||[]).length} absences`,x:`<div class="ps2"><div>${sub('Lieux',tbl('lieux'))}</div><div>${sub('Absences',tbl('absences'))}</div></div>`+sub('Règle de télétravail (TAD)',`<div class="pstad"><label>Maximum par semaine<span><input type="number" min="0" max="5" step="0.5" data-tad="tadW" value="${draft.tadW??''}" style="width:90px" ${canA?'':'disabled'}> jours</span></label><label>Maximum par mois<span><input type="number" min="0" max="23" step="0.5" data-tad="tadM" value="${draft.tadM??''}" style="width:90px" ${canA?'':'disabled'}> jours</span></label><p class="muted">Laisse vide s'il n'y a pas de limite. Une demi-journée en TAD compte 0,5 jour ; le TAD prévu par l'horaire type est compté. Au-delà, « À vérifier » (agenda de l'équipe, « Modifier ») et le Bilan (Lieux) le signalent.</p></div>`)},
   {k:'cal',t:'Jours fériés et fermetures',c:'#f39008',i:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4"/>',d:'Les jours fermés pour toute l’équipe',n:`${(draft.feries||[]).length} jours${(m=>m?` · ${m} à ajouter`:'')(canA?flEtat(draft.feries).manque.length:0)}`,x:`<p class="muted psh">Les mêmes pour toute l’équipe. Les congés que donne un opérateur se règlent dans « Opérateurs ».</p>`+flBloc()+tbl('feries',{nohelp:1})},
   {k:'rappels',t:'Rappels de l\'équipe',c:'#d4508b',i:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',d:'Anniversaires et dates à ne pas oublier pour des personnes hors planning (responsable, partenaires…)',n:`${(draft.rappels||[]).length} rappel(s)`,x:tbl('rappels',{nohelp:1})+`<p class="muted psh" style="margin-top:8px">Le jour venu (ou quelques jours avant, selon le choix), un bandeau le rappelle à tous à la connexion, et le rappel apparaît dans « Ma journée ». Pour un anniversaire, seuls le jour et le mois sont gardés. Pour les agents du planning, l'anniversaire se met plutôt dans leur fiche (Agents).</p>`},
   {k:'regles',t:'Règles des demandes',c:'#f39008',i:'<path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z"/><path d="M9 12l2 2 4-4"/>',d:'Maximum d\'absents, délai de prévenance et périodes bloquées pour les demandes d\'absence',n:(()=>{const g=draft.regles||{},n=[g.maxAbs&&'max '+g.maxAbs+' absent(s)',g.delai&&g.delai+' j de prévenance',(g.blocs||[]).length&&(g.blocs||[]).length+' période(s) bloquée(s)'].filter(Boolean);return n.join(' · ')||'aucune règle'})(),x:regEditor()},
   {k:'couv',t:'Couverture des besoins',c:'#e5484d',i:'<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1v-6h3zM3 19a2 2 0 0 0 2 2h1v-6H3z"/>',d:'Minimum de personnes par activité, jour par jour (matin / après-midi)',n:`${covRules(draft).length} besoin(s)`,x:covEditor()},
   {k:'acces',t:'Accès à l\'application',c:'#14233a',i:'<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',d:'Qui peut se connecter, et avec quel rôle',n:'',x:`<p class="muted psh"><b>Lecteur</b> : consulte. <b>Contributeur</b> : encode aussi. <b>Administrateur</b> : encode, règle les paramètres et les accès. Le compte (e-mail + mot de passe provisoire) se crée d'abord dans Supabase → Authentication → Add user. Les changements d'accès sont enregistrés tout de suite.</p><div id="acc" class="muted">Chargement…</div>`},
   {k:'sauv',t:'Sauvegarde et import Excel',c:'#55627a',i:'<path d="M12 3v12M7 10l5 5 5-5"/><path d="M5 21h14"/>',d:'Mettre à jour depuis l’Excel, télécharger ou restaurer une sauvegarde',n:'',x:`<div class="ps2"><div class="pscard imcard"><b>Mettre à jour depuis l’Excel de l’équipe</b><p class="muted">Pour le fichier Excel du planning (feuille « Prévisions »), tant qu’il continue à être rempli. Importe-le aussi souvent que tu veux : l’app reprend ce qui a changé dans l’Excel depuis la dernière fois, commentaires compris, et <b>garde ce qui a été modifié dans l’app</b>. Tu vois tout avant de confirmer.</p><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><input type="file" id="oFile" accept=".xlsx,.xlsm" aria-label="Fichier Excel de l’équipe" ${canA?'':'disabled'}><button class="btn pri" id="oGo" disabled>Voir les changements…</button></div><div id="oRes" style="font-size:14px;margin-top:6px" aria-live="polite"></div><p class="muted imder">${imDerns()}</p></div>
     <div class="pscard"><b>Sauvegarde</b><p class="muted">Tout le planning d’une année, tous les paramètres et les demandes d'absence dans un fichier Excel, que « Restaurer une sauvegarde » peut remettre en place. Les accès et l'Historique n'y sont pas. Conseil : une sauvegarde par semaine, rangée sur le serveur de l'équipe, à un endroit réservé aux administrateurs (le fichier contient des données personnelles).</p><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><label class="bky">Année <select id="bkY" ${canA?'':'disabled'}>${yrList().map(y=>`<option ${y===yNow()?'selected':''}>${y}</option>`).join('')}</select></label><button class="btn pri" id="bkGo" ${canA?'':'disabled'}>Télécharger une sauvegarde (.xlsx)</button><span id="bkRes" style="font-size:14px" aria-live="polite"></span></div></div>
     <div class="pscard"><b>Restaurer une sauvegarde</b><p class="muted">En cas de gros problème seulement, par exemple un planning effacé par erreur. L’app redevient comme elle était dans la sauvegarde choisie. <b>Rien ne change tant que tu n’as pas confirmé.</b><br>Fichier accepté : « Sauvegarde_planning_… » ou « Planning_${yNow()}….xlsx ».</p><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><input type="file" id="xFile" accept=".xlsx,.xlsm" aria-label="Fichier de sauvegarde" ${canA?'':'disabled'}><button class="btn pri" id="xGo" disabled>Restaurer…</button></div><div id="xRes" style="font-size:14px;margin-top:6px" aria-live="polite"></div></div>
     <div class="pscard wpcard"><b>Effacer les encodages${DEMO?' (espace DEMO)':''}</b><p class="muted">Vide toutes les demi-journées encodées sur une période, par exemple après des essais. Les paramètres et les horaires types restent. Une sauvegarde et une confirmation sont demandées avant.</p><div class="wprow"><label>Du <input type="date" id="wpDu" min="${calMin()}" max="${calMax()}" ${canA?'':'disabled'}></label><label>Au <input type="date" id="wpAu" min="${calMin()}" max="${calMax()}" ${canA?'':'disabled'}></label><button class="btn danger" id="wpOpen" ${canA?'':'disabled'}>Effacer…</button></div><div id="wpRes" style="font-size:14px;margin-top:6px" aria-live="polite"></div></div>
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
const PSK={regles:['regles'],acces:['valideur','valideurs'],agents:['agents','modeles'],activites:['codes','familles','favoris','suivis','creneaux'],lieux:['lieux','absences','tadW','tadM'],cal:['feries'],emp:['employeurs','conges','dispenses'],rappels:['rappels'],couv:['couv','couvJ']};
function pDirtyUpd(){if(route!=='parametres'||!draft||!cfg)return;let any=false;
  for(const [k,keys] of Object.entries(PSK)){const d=keys.some(x=>x==='couvJ'?JSON.stringify(covRules(draft))!==JSON.stringify(covRules(cfg)):x==='couv'?false:x==='creneaux'?JSON.stringify(crens(draft))!==JSON.stringify(crens(cfg)):JSON.stringify(draft[x]??null)!==JSON.stringify(cfg[x]??null));any=any||d;document.querySelector(`details.pset[data-ps="${k}"]`)?.classList.toggle('dirty',d)}
  const el=$('#pDirty');if(el)el.hidden=!any;azMarque()}
let pdT=0;const pDirtySoon=()=>{clearTimeout(pdT);pdT=setTimeout(pDirtyUpd,60)};
['input','change','click'].forEach(ev=>document.addEventListener(ev,()=>{if(route==='parametres')pDirtySoon()},true));
document.addEventListener('toggle',e=>{if(e.target.matches?.('details.pset')){ui.psOpen=ui.psOpen||{};ui.psOpen[e.target.dataset.ps]=e.target.open;prefSave()}},true);
document.addEventListener('click',e=>{
  const g=e.target.closest('[data-psgo]');if(g){const d=document.querySelector(`details.pset[data-ps="${g.dataset.psgo}"]`);if(d){d.open=true;d.scrollIntoView({behavior:'smooth',block:'start'})}document.querySelectorAll('[data-psgo]').forEach(b=>b.classList.toggle('on',b===g));return}
  const a=e.target.closest('[data-psall]');if(a){document.querySelectorAll('details.pset').forEach(d=>d.open=a.dataset.psall==='1')}});
document.addEventListener('change',e=>{const p=e.target;if(p.dataset?.plg&&draft&&canA){const [i,k,j]=p.dataset.plg.split('|'),r=draft.creneaux[+i];r[k]=[...(r[k]||['',''])];r[k][+j]=p.value;pDirtySoon()}});
V.parametres.ctl=()=>'';
const COVO=new WeakSet();
function covRowC(r,i){const ex=r.du!==undefined,dis=canA?'':'disabled';
  return `<tr class="cvcl ${ex?'cvx':''}" data-cvo="${i}" tabindex="0" aria-expanded="false" title="Déplier pour modifier"><td><span class="cvtl">${svg('<path d="M9 6l6 6-6 6"/>',14)} ${ex?`↳ <b>${esc(r.nom||'Exception')}</b> <small class="muted">${r.du?esc(fmt(r.du,{day:'numeric',month:'short'})):'?'} → ${r.au?esc(fmt(r.au,{day:'numeric',month:'short'})):'?'}</small>`:`<b>${esc(r.cible?covLab(r.cible)+(r.cible.startsWith('cat:')?' (catégorie)':''):'Nouvelle activité…')}</b>`}</span></td>${CJ.map(k=>`<td class="cvv">${r.v?.[k]??''}</td>`).join('')}<td>${canA?`<button type="button" class="btn sm" data-cvd="${i}" aria-label="Supprimer ce besoin">✕</button>`:''}</td></tr>`}
function covEditor(){if(!Array.isArray(draft.couvJ))draft.couvJ=JSON.parse(JSON.stringify(covRules(draft)));const L=draft.couvJ,dis=canA?'':'disabled';
  const FV=favCodes().filter(c=>info(c)&&!info(c).abs);const opts=cur=>`<option value="">Choisir…</option>${FV.length?`<optgroup label="★ Favoris (comme dans l'encodage)">${FV.map(c=>`<option value="code:${esc(c)}" ${cur==='code:'+c?'selected':''}>★ ${esc(c)}${info(c)?.lib?' – '+esc(info(c).lib):''}</option>`).join('')}</optgroup>`:''}<optgroup label="Catégories (plusieurs codes)">${COV.map(([k,tt])=>`<option value="cat:${k}" ${cur==='cat:'+k?'selected':''}>${tt}</option>`).join('')}</optgroup>${(cfg.familles||[]).filter(f=>f.grp!=='A').map(f=>{const C=(cfg.codes||[]).filter(c=>c.fam===f.nom&&c.actif!==false);return C.length?`<optgroup label="${esc(f.nom)}">${C.map(c=>`<option value="code:${esc(c.code)}" ${cur==='code:'+c.code&&!FV.includes(c.code)?'selected':''}>${esc(c.code)}${c.lib?' – '+esc(c.lib):''}</option>`).join('')}</optgroup>`:''}).join('')}`;
  return `<p class="muted psh">Pour chaque activité, indique le <b>minimum de personnes</b> souhaité chaque demi-journée. Case vide = pas de besoin ce jour-là. En dessous du minimum, une pastille orange (rouge s'il n'y a personne) apparaît dans « Aujourd’hui » et dans l’agenda de l’équipe.</p>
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
/* ---------- opérateurs : une fiche chacun (collègues, congés, activités) ; données décrites près de empIn et cgAg ---------- */
const empL=()=>draft?.employeurs||[],empM=()=>Object.fromEntries(empL().map(x=>[x.id,x])),yD=()=>+draft.annee,/* les réglages peuvent déjà être ceux de l'année prochaine : l'année en cours compte encore */yV=()=>Math.min(yD(),+TODAY.slice(0,4));
/* parcours d'un collègue (brouillon) : arrivée, dernier jour, opérateurs successifs */
/* un opérateur qui ne vaut qu'une année s'arrête tout seul : pas de ligne « Aucun » au 1er janvier suivant, qui couperait aussi l'opérateur d'après */
const sgOk=(M,L)=>{L=sgNet(L.map((g,i)=>{const n=+M[g.emp]?.an,f=L[i+1];return n&&(g.du>n+'-12-31'||f&&f.du<=n+'-01-01')?{du:g.du,emp:''}:g}));return sgNet(L.filter((g,i)=>{const n=i&&!g.emp?+M[L[i-1].emp]?.an:0;return !n||g.du!==(n+1)+'-01-01'}))};
const sgD=a=>{const M=empM();return sgOk(M,empSegs(M,a))},dMin=(a,b)=>a<b?a:b,dMax=(a,b)=>a>b?a:b,FINI='9999-12-31';
const empAD=(a,y)=>empIn(empM(),a,dMin(dMax(dRef(y||yD()),a?.du||''),a?.au||FINI));
const dCt=d=>fmt(d,{day:'numeric',month:'short',...(+d.slice(0,4)!==yD()?{year:'numeric'}:{})}).replace(/^1 /,'1er ');
/* un intervalle sans les interruptions entre deux contrats */
const sgTrou=(a,du,au)=>{let R=[[du,au]];for(const h of a.hors||[])R=R.flatMap(([p,q])=>h.au<p||h.du>q?[[p,q]]:[...(h.du>p?[[p,addD(h.du,-1)]]:[]),...(h.au<q?[[addD(h.au,1),q]]:[])]);return R};
/* périodes [{x|null,du,au}] à partir du 1er janvier de l'année y ; seul = cette année-là seulement */
/* seul : cette année-là seulement, ou jusqu'à la fin de l'année donnée */
function empTL(a,y,seul){const M=empM(),L=sgD(a),d1=(y||yV())+'-01-01',d2=seul?(seul===true?y||yV():seul)+'-12-31':FINI,R=[];
  L.forEach((g,i)=>{const u=dMax(g.du,a.du||''),v=dMin(L[i+1]?addD(L[i+1].du,-1):FINI,a.au||FINI);if(u<=v)sgTrou(a,u,v).forEach(([du,au])=>un(M[g.emp],du,au))});return R;
  function un(x,du,au){if(au<d1||du>d2)return;
    if(!x?.an)return R.push({x:x||null,du,au});const p=x.an+'-01-01',q=x.an+'-12-31',a1=dMax(du,p),b1=dMin(au,q);if(a1>b1)return R.push({x:null,du,au});
    if(du<p&&addD(p,-1)>=d1)R.push({x:null,du,au:addD(p,-1)});if(b1>=d1)R.push({x,du:a1,au:b1});if(au>q&&addD(q,1)<=d2)R.push({x:null,du:dMax(du,addD(q,1)),au})}}
const perT=(p,d1,d2)=>[p.du>d1?'dès le '+dCt(p.du):'',p.au<(d2||FINI)?'jusqu’au '+dCt(p.au):''].filter(Boolean).join(', ');
const empPer=(a,x)=>empTL(a,x.an,!!x.an).filter(p=>p.x===x),/* une vraie fin de contrat se note, même au 31 décembre */
  finC=(a,p)=>p.au===a.au||!!a.hors?.some(h=>addD(h.du,-1)===p.au),empT=(a,x)=>empPer(a,x).map(p=>perT(p,(x.an||yV())+'-01-01',x.an&&!finC(a,p)?x.an+'-12-31':'')).filter(Boolean).join(' ; ');
/* place d'un collègue chez cet opérateur, aujourd'hui : 'ici' ; 'nouveau' = arrive bientôt ; 'retour' = y a déjà été et revient bientôt ; 'ancien' = n'y est plus, à une date connue (départ ou autre opérateur) ; 'inactif' = désactivé, sans dernier jour */
const empAll=(a,x)=>empTL(a,'0000').filter(p=>p.x===x);
const empCl=(a,x)=>{const P=empAll(a,x);if(!P.length)return '';if(inac(a))return a.au?'ancien':'inactif';if(P.some(p=>p.du<=TODAY&&p.au>=TODAY||x.an&&p.du>TODAY&&p.du===x.an+'-01-01'&&a.du!==p.du))return 'ici';const f=P.some(p=>p.du>TODAY),v=P.some(p=>p.au<TODAY);return f?v?'retour':'nouveau':'ancien'};
const empGr=x=>{const G={ici:[],nouveau:[],retour:[],ancien:[],inactif:[]};for(const a of draft.agents||[]){const k=empCl(a,x);if(k)G[k].push(a)}return G},empAg=x=>(G=>[...G.ici,...G.nouveau,...G.retour])(empGr(x)),empOld=x=>(G=>[...G.ancien,...G.inactif])(empGr(x));
const empCount=G=>Object.values(G).reduce((s,L)=>s+L.length,0);
/* chez qui est-il maintenant ? */
const empNow=a=>empTL(a,'0000').find(p=>p.x&&p.du<=TODAY&&p.au>=TODAY)?.x?.nom||'';
const empOT=(a,x)=>[empAll(a,x).map(p=>perT(p,x.an?x.an+'-01-01':'',x.an&&!finC(a,p)?x.an+'-12-31':'')).filter(Boolean).join(' ; '),a.actif===false&&!a.au?'inactif, sans dernier jour':''].filter(Boolean).join(', ');
/* là toute l'année avec cet opérateur : son solde par an s'applique tel quel */
const empPlein=(a,x)=>{const y=x.an||yD(),P=empTL(a,y,true);return P.length===1&&P[0].x===x&&P[0].du<=y+'-01-01'&&P[0].au>=y+'-12-31'};
const empTrou=a=>empTL(a,yD(),true).filter(p=>!p.x),empSans=()=>(draft.agents||[]).filter(a=>!inac(a)&&empTrou(a).length);
function empSet(a,L){L=sgOk(empM(),sgNet(L));if(L[0].emp)a.emp=L[0].emp;else delete a.emp;if(L.length>1)a.empd=L.slice(1);else delete a.empd;delete a.emps}
/* rejoint cet opérateur à partir de du, jusqu'au prochain changement déjà noté ; sans date : comble l'année sans opérateur, sinon depuis toujours */
function empMet(a,x,du){{const D=x.an?dMax(du||'',x.an+'-01-01'):du;/* après son dernier jour : c'est un retour */
    if(du&&a.au&&D>a.au){const p=addD(a.au,1),q=addD(D,-1);if(p<=q)a.hors=[...(a.hors||[]),{du:p,au:q}];delete a.au;a.actif=true}}
  const L=sgD(a);if(x.an)return empSet(a,sgPut(L,x.id,dMax(du||'',x.an+'-01-01'),x.an+'-12-31'));
  if(!du){const p=empTrou(a)[0];if(!p)return empSet(a,[{du:'',emp:x.id}]);const g=sgAt(L,dMax(p.du,yD()+'-01-01'));du=g.emp?yD()+'-01-01':g.du}
  const n=L.find(g=>g.du>du);empSet(a,sgPut(L,x.id,du,n?addD(n.du,-1):''))}
const sgSans=(L,id)=>{let p='';return sgNet(L.map(g=>({du:g.du,emp:p=g.emp===id?p:g.emp})))};
/* n'est plus chez cet opérateur ; s'il y était déjà une année passée, cette année-là ne change pas */
function empOte(a,x){const L=sgD(a),d1=(x.an||(empTL(a,yD()).some(p=>p.x===x)?yD():yV()))+'-01-01',S=AG[a.id]?empSegs(EMP,AG[a.id]):[],vieux=!x.an&&(cfg.anneesData||[]).length&&S.some(g=>g.emp===x.id&&g.du<d1);
  empSet(a,vieux?sgNet(L.flatMap((g,i)=>g.emp!==x.id?[g]:g.du>=d1?[{du:g.du,emp:''}]:L[i+1]&&L[i+1].du<=d1?[g]:[g,{du:d1,emp:''}])):sgSans(L,x.id))}
/* l'opérateur ne vaut plus que pour une année, ou de nouveau pour toutes */
function empAn(x,y){const v=x.an,P=(draft.agents||[]).map(a=>({a,L:sgD(a),T:v?empPer(a,x):empAll(a,x)})).filter(o=>o.L.some(g=>g.emp===x.id));if(y)x.an=+y;else delete x.an;
  for(const {a,L,T} of P){if(y){let R=sgSans(L,x.id);const p=y+'-01-01',q=y+'-12-31',Z=T.filter(z=>z.du<=q&&z.au>=p);for(const z of Z.length?Z:v&&T.length?[{du:p,au:q}]:[])R=sgPut(R,x.id,dMax(z.du,p),dMin(z.au,q));empSet(a,R)}
    else{const R=L.filter((g,i)=>!(i&&g.du===(+v+1)+'-01-01'&&L[i-1].emp===x.id)),i=R.findIndex(g=>g.emp===x.id);if(i===1&&!R[0].emp&&R[1].du===v+'-01-01'){R.shift();R[0]={...R[0],du:''}}empSet(a,R)}}}
const emCg=(x,k)=>(draft[k||'conges']||[]).map((r,i)=>({r,i})).filter(({r})=>r.emp?.includes(x.id)),emDs=x=>emCg(x,'dispenses');
const emNew=(nom,an)=>{let id;do id='e'+Math.random().toString(36).slice(2,9);while(empL().some(x=>x.id===id));const x={id,nom:nom||'',...(an?{an:+an}:{})};(draft.employeurs=draft.employeurs||[]).push(x);return x};
const emIni=n=>{const w=String(n||'?').trim().split(/\s+/);return (w.length>1?w[0][0]+w[1][0]:w[0].slice(0,2)).toUpperCase()};
const emCur=()=>{const L=empL();return L.find(x=>x.id===ui.emSel)||L[0]||null};
function emList(){const C=emCur();return empL().map(x=>{const G=empGr(x),n=G.ici.length,o=empCount(G)-n,c=emCg(x).length,ds=emDs(x).length,k=(x.oui||[]).length+(x.non||[]).length;return `<button type="button" class="fa-agi${x===C?' on':''}" data-emsel="${esc(x.id)}"><span class="fa-agav emav">${esc(emIni(x.nom))}</span><span class="fa-agt"><b>${esc(x.nom||'Nouvel opérateur')}</b><span class="fa-agbs">${x.an?`<span class="fa-agb hor">${x.an} seulement</span>`:''}<span class="fa-agb${n?' g-ici':o?'':' warn'}">${n?plur(n,'collègue','collègues'):o?'personne pour le moment':'aucun collègue'}</span>${G.nouveau.length?`<span class="fa-agb g-nouveau">${plur(G.nouveau.length,'nouveau','nouveaux')}</span>`:''}${G.retour.length?`<span class="fa-agb g-retour">${plur(G.retour.length,'retour prévu','retours prévus')}</span>`:''}${G.ancien.length?`<span class="fa-agb g-ancien">${plur(G.ancien.length,'ancien','anciens')}</span>`:''}${G.inactif.length?`<span class="fa-agb g-inactif">${plur(G.inactif.length,'inactif','inactifs')}</span>`:''}</span>${c||ds||k?`<small class="emgv">${[c||ds?'Donne '+[c&&plur(c,'congé','congés'),ds&&plur(ds,'dispense','dispenses')].filter(Boolean).join(' et '):'',k?plur(k,'activité réglée','activités réglées').replace(/ /g,'\u00a0'):''].filter(Boolean).join(' · ')}</small>`:''}</span></button>`}).join('')}
/* une date sans effet se voit tout de suite */
const cgHint=r=>{const x=empM()[r.emp?.[0]];return !r.date?'':r.au&&r.au<r.date?'La fin est avant le début':x?.an&&r.date.slice(0,4)!==String(x.an)?`Opérateur valable en ${x.an} seulement`:r.au&&r.au>r.date?'':[0,6].includes(pd(r.date).getDay())?'Tombe un week-end':(draft.feries||[]).some(f=>f.date===r.date)?'Déjà un jour férié':''};
const quotaD=(a,x)=>+((x.an&&x.an!==yD()?a.quotas?.[x.an]:null)??a.quota)||0;
function emPanel(){const x=emCur();if(!x)return '';const i=empL().indexOf(x),dis=canA?'':'disabled',G=empGr(x),A=empAg(x),QA=A.filter(a=>empPlein(a,x)),QN=A.filter(a=>!empPlein(a,x)),CG=emCg(x),DS=emDs(x),b=+yrBase(),Y=[...new Set([b-1,b,b+1,...(x.an?[+x.an]:[])])].sort();
  const Q=[...new Set(QA.map(a=>quotaD(a,x)))],C=(draft.codes||[]).filter(c=>c.actif!==false),oui=C.filter(c=>empRule(x,c.code)==='oui'),non=C.filter(c=>empRule(x,c.code)==='non'),pq=L=>L.map(c=>`<span class="chip" style="background:${GRP[(draft.familles||[]).find(z=>z.nom===c.fam)?.grp]?.[0]||'#eee'}" title="${esc(c.lib||'')}">${esc(c.code)}</span>`).join('');
  return `<div class="fa-agph"><span class="fa-agav big emav">${esc(emIni(x.nom))}</span><div><h4>${esc(x.nom||'Nouvel opérateur')}</h4><span class="muted">${x.an?`En ${x.an} seulement`:'Chaque année'}</span></div>${canA?`<button type="button" class="btn sm" data-emdel style="margin-left:auto">Supprimer</button>`:''}</div>
  <div class="fa-agcard"><div class="fa-agg"><label class="plf"><span>Nom de l’opérateur</span><input data-t="employeurs" data-i="${i}" data-k="nom" value="${esc(x.nom||'')}" maxlength="60" ${dis}></label>
   <label class="plf"><span>Années où cet opérateur existe</span><select data-eman ${dis}><option value="">Chaque année</option>${Y.map(y=>`<option value="${y}" ${+x.an===y?'selected':''}>En ${y} seulement</option>`).join('')}</select></label></div>${x.an?`<p class="muted emh" style="margin-top:8px">Il ne compte qu’en ${x.an}. Pour un collègue qui arrive, part ou change d’opérateur en cours d’année, laisse « Chaque année » et note les dates en cliquant sur son prénom, ci-dessous.</p>`:''}</div>
  <div class="fa-agcard"><h5>${svg('<circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-3.5 3-6 7-6s7 2.5 7 6"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14c3 0 5 2 5 5"/>',16)} Collègues <small class="muted">${G.ici.length||''}</small>${canA?'<button type="button" class="btn sm" data-empc style="margin-left:auto">Choisir les collègues</button>':''}</h5>
   ${(ch=>`${G.ici.length?`<p class="emn g-ici">${G.ici.map(a=>ch(a,empT(a,x))).join('')}</p>`:`<p class="muted" style="margin:0">${empCount(G)?'Personne pour le moment.':'Aucun collègue pour l’instant.'}</p>`}${[['nouveau','Nouveau','Nouveaux','arrivée prévue',a=>empT(a,x)],['retour','Retour prévu','Retours prévus','pas chez cet opérateur pour le moment',a=>empT(a,x)],['ancien','Ancien','Anciens','plus chez cet opérateur',a=>[empOT(a,x),inac(a)?'plus dans l’équipe':(z=>z&&'maintenant '+z)(empNow(a))].filter(Boolean).join(', ')],['inactif','Inactif','Inactifs','sans dernier jour encodé',a=>empOT(a,x).replace(/(, )?inactif, sans dernier jour$/,'')]].map(([k,s,p,d,f])=>G[k].length?`<h6 class="emo g-${k}">${G[k].length>1?p:s} <small>${G[k].length} · ${d}</small></h6><p class="emn g-${k}${k==='nouveau'||k==='retour'?'':' old'}">${G[k].map(a=>ch(a,f(a))).join('')}</p>`:'').join('')}`)((a,T)=>{const h=esc(a.nom)+(T?` <small>${esc(T)}</small>`:'');return canA?`<button type="button" data-par="${draft.agents.indexOf(a)}" title="Arrivée, départ, retour, changement d’opérateur">${h}</button>`:`<span>${h}</span>`})}${canA&&empCount(G)?'<p class="muted emh" style="margin:10px 0 0">Quelqu’un arrive, part, revient ou change d’opérateur ? Clique sur son prénom.</p>':''}</div>
  <div class="fa-agcard"><h5>${svg('<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4"/>',16)} Congés donnés par cet opérateur</h5>
   <p class="muted emh">En plus des jours fériés, qui sont les mêmes pour toute l’équipe. Ces congés s’affichent chez ses collègues et <b>ne sont pas pris sur leur solde</b>.</p>
   ${CG.length?`<ul class="cgl">${CG.map(({r,i})=>`<li><label class="plf"><span>Date</span><input type="date" data-t="conges" data-i="${i}" data-k="date" value="${esc(r.date||'')}" ${dis}><small class="cgh" data-cgh="${i}">${cgHint(r)}</small></label><label class="plf"><span>Jusqu’au (facultatif)</span><input type="date" data-opt data-t="conges" data-i="${i}" data-k="au" value="${esc(r.au||'')}" ${dis}></label><label class="plf"><span>Moment</span><select data-t="conges" data-i="${i}" data-k="dj" ${dis}>${[['J','Journée'],['M','Matin'],['A','Après-midi']].map(([k,l])=>`<option value="${k}" ${(r.dj||'J')===k?'selected':''}>${l}</option>`).join('')}</select></label><label class="plf cgll"><span>Libellé</span><input data-t="conges" data-i="${i}" data-k="lib" value="${esc(r.lib||'')}" placeholder="ex. Pont de l’Ascension" maxlength="60" ${dis}></label>${canA?`<button type="button" class="btn" data-del="conges:${i}" aria-label="Supprimer ce congé">✕</button>`:''}</li>`).join('')}</ul>`:''}
   ${canA?`<p class="emb"><button type="button" class="btn sm" data-cgadd>+ Ajouter un congé</button>${CG.length&&empL().length>1?'<button type="button" class="btn sm" data-cgcp>Copier vers d’autres opérateurs…</button>':''}</p>`:''}
   ${QA.length?`<div class="emq"><span>Solde de congés en ${x.an||yD()} : ${Q.length===1?`<b>${nf(Q[0])} jours</b> pour ${QA.length>1?'tous':'cette personne'}`:esc(QA.map(a=>a.nom+' '+nf(quotaD(a,x))).join(', '))}</span>${canA?`<span class="emqa"><input type="number" id="emQ" min="0" max="99" step="0.5" value="${Q.length===1?Q[0]:''}" placeholder="jours" aria-label="Jours de congé en ${x.an||yD()}"><button type="button" class="btn sm" data-emq>Appliquer à ${QA.length>1?`ses ${QA.length} collègues`:'son collègue'}</button></span>`:''}</div>`:''}${QN.length?`<p class="muted emh" style="margin-top:8px">Pas chez cet opérateur toute l’année : ${esc(etL(QN.map(a=>a.nom)))}. Leur solde se règle un par un, dans « Agents ».</p>`:''}</div>
  <div class="fa-agcard" id="emDs"><h5>${svg(IC.clock,16)} Dispenses de service</h5>
   <p class="muted emh">Les jours où ses collègues <b>travaillent, mais peuvent terminer plus tôt</b>. Leurs activités et leur solde de congés ne changent pas.</p>
   ${DS.length?`<ul class="cgl">${DS.map(({r,i})=>`<li><label class="plf"><span>Date</span><input type="date" data-t="dispenses" data-i="${i}" data-k="date" value="${esc(r.date||'')}" ${dis}><small class="cgh" data-dsh="${i}">${cgHint(r)}</small></label><label class="plf"><span>Fin avancée de</span><select data-t="dispenses" data-i="${i}" data-k="h" ${dis}>${[...new Set([.5,1,1.5,2,3,+r.h||1])].sort((p,q)=>p-q).map(h=>`<option value="${h}" ${(+r.h||1)===h?'selected':''}>${dsH(h)}</option>`).join('')}</select></label><label class="plf cgll"><span>Libellé (facultatif)</span><input data-t="dispenses" data-i="${i}" data-k="lib" value="${esc(r.lib||'')}" placeholder="ex. Veille de Noël" maxlength="60" ${dis}></label>${canA?`<button type="button" class="btn" data-del="dispenses:${i}" aria-label="Supprimer cette dispense">✕</button>`:''}</li>`).join('')}</ul>
   <div class="fa-agg dsx">${[['dsp','Précision pour ceux qui sont sur place'],['dst','Précision pour ceux qui sont en télétravail']].map(([k,l])=>`<label class="plf"><span>${l} (facultatif)</span><textarea rows="4" data-t="employeurs" data-i="${i}" data-k="${k}" maxlength="300" ${dis}>${esc(x[k]||'')}</textarea></label>`).join('')}</div>`:''}
   ${canA?`<p class="emb"><button type="button" class="btn sm" data-dsadd>+ Ajouter une dispense</button><button type="button" class="btn sm" data-dsve>Proposer les veilles de fête…</button>${DS.length&&empL().length>1?'<button type="button" class="btn sm" data-dscp>Copier vers d’autres opérateurs…</button>':''}</p>`:''}</div>
  <div class="fa-agcard"><h5>${svg('<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',16)} Activités${canA?'<button type="button" class="btn sm" data-emact style="margin-left:auto">Régler les activités</button>':''}</h5>
   ${oui.length||non.length?`${oui.length?`<div class="ema"><b>Toujours</b><span>${pq(oui)}</span></div>`:''}${non.length?`<div class="ema"><b>Jamais</b><span>${pq(non)}</span></div>`:''}<p class="muted emh" style="margin-top:8px">Les ${C.length-oui.length-non.length} autres activités se règlent personne par personne, dans « Agents ».</p>`:'<p class="muted emh">Rien n’est réglé ici : tout se choisit personne par personne, dans « Agents ». Indique ici ce que ses collègues font toujours, ou jamais.</p>'}</div>`}
function empBloc(){const E=empL(),S=E.length?empSans():[],B=canA?`<p class="emb"><button type="button" class="btn sm" data-empadd>+ Ajouter un opérateur</button><button type="button" class="btn sm" data-emliste>Ajouter une liste…</button></p>`:'';
  if(!E.length)return `<p class="muted psh">Tes collègues n’ont pas tous le même opérateur ? Ajoute les opérateurs, puis règle pour chacun ses collègues, ses congés (en plus des jours fériés) et une partie de leurs activités.</p>${B}`;
  return `${cgBloc()}${S.length?`<p class="emqw"><b>Sans opérateur en ${yD()} :</b> ${esc(S.map(a=>{const T=empTrou(a).map(p=>perT(p,yD()+'-01-01',yD()+'-12-31')).filter(Boolean).join(' ; ');return a.nom+(T?' ('+T+')':'')}).join(', '))}.</p>`:''}<div class="fa-age"><aside class="fa-agl"><div class="fa-agls" id="emLs">${emList()}</div>${B}</aside><section class="fa-agp" id="emP">${emPanel()}</section></div>`}
const empN=()=>empL().length?`${plur(empL().length,'opérateur','opérateurs')} · ${[(draft.conges||[]).length||!(draft.dispenses||[]).length?plur((draft.conges||[]).length,'congé','congés'):'',(draft.dispenses||[]).length?plur(draft.dispenses.length,'dispense','dispenses'):''].filter(Boolean).join(' · ')}`:'à créer';
function emRepaint(){const b=$('#empB');if(!b)return;const y=$('#emLs')?.scrollTop||0;b.innerHTML=empBloc();if($('#emLs'))$('#emLs').scrollTop=y;document.querySelectorAll('details[data-ps="emp"] .psn,[data-psgo="emp"] small').forEach(x=>x.textContent=empN());pDirtySoon()}
const emDlg=(id,c)=>{let d=$('#'+id);if(!d){d=document.createElement('dialog');d.id=id;d.className='hrdlg fldlg'+(c?' '+c:'');document.body.append(d)}return d};
/* qui travaille pour cet opérateur ; quelqu'un qui vient d'un autre opérateur : à partir de quand */
function empOpen(){const x=emCur();if(!x||!canA)return;const d=emDlg('empDlg'),y=x.an||yD(),ici=a=>(inac(a)?empAll(a,x):empPer(a,x)).length>0,autre=a=>[...new Set(empTL(a,x.an||yV(),x.an?true:yD()).map(p=>p.x).filter(z=>z&&z!==x).map(z=>z.nom||'autre opérateur'))].join(', '),libre=a=>!ici(a)&&!autre(a);
  const L=(draft.agents||[]).map((a,j)=>({a,j})).sort((p,q)=>String(p.a.nom).localeCompare(q.a.nom,'fr'));
  /* quelqu'un qui part : à cocher à partir du lendemain de son dernier jour */
  const dDef=a=>a.au?dMax(addD(a.au,1),x.an?x.an+'-01-01':''):inac(a)?'':y+'-01-01',fin=a=>a.au?(inac(a)?'parti le ':'jusqu’au ')+dCt(a.au):a.actif===false?'inactif, sans dernier jour':'';
  const li=({a,j})=>{const o=autre(a)||(inac(a)?[...new Set(empTL(a,'0000').map(p=>p.x).filter(z=>z&&z!==x).map(z=>z.nom||'autre opérateur'))].join(', '):''),T=ici(a)?inac(a)?empOT(a,x):empT(a,x):[o,fin(a)].filter(Boolean).join(', ');return `<li><label><input type="checkbox" data-empa="${j}" ${ici(a)?'checked':''}><span>${esc(a.nom)}${T?` <small>${esc(T)}</small>`:''}</span></label>${o&&!ici(a)?`<label class="emdt" hidden>à partir du <input type="date" data-opt data-empj="${j}" value="${dDef(a)}" aria-label="Date du changement pour ${esc(a.nom)}"></label>`:''}</li>`},LA=L.filter(({a})=>!inac(a)),LI=L.filter(({a})=>inac(a));
  d.innerHTML=`<h3>${x.nom?'Collègues de l’opérateur « '+esc(x.nom)+' »':'Collègues de cet opérateur'}</h3><p class="muted">Un collègue n’a qu’un opérateur à la fois. Si tu coches quelqu’un d’un autre opérateur, indique la date du changement ; sans date, c’est ${x.an?`toute l’année ${x.an}`:'depuis toujours'}.</p>
   <ul class="flj emps">${LA.map(li).join('')}</ul>${LI.length?`<h4 class="emo">Anciens et inactifs</h4><ul class="flj emps">${LI.map(li).join('')}</ul>`:''}
   <div class="dact"><button type="button" class="btn" id="empNo">Annuler</button>${LA.some(({a})=>libre(a))?'<button type="button" class="btn" id="empSans">Cocher ceux sans opérateur</button>':''}<button type="button" class="btn pri" id="empOk">Valider</button></div>`;
  d.onchange=e=>{const k=e.target.dataset.empa;if(k===undefined)return;const z=d.querySelector(`[data-empj="${k}"]`);if(z)z.parentElement.hidden=!e.target.checked};
  d.onclick=e=>{if(e.target.closest('#empNo'))return d.close();
    if(e.target.closest('#empSans')){LA.forEach(({a,j})=>{if(libre(a))d.querySelector(`[data-empa="${j}"]`).checked=true});return}
    if(!e.target.closest('#empOk'))return;L.forEach(({a,j})=>{const on=d.querySelector(`[data-empa="${j}"]`).checked,z=d.querySelector(`[data-empj="${j}"]`);if(on&&!ici(a)){if(z&&!z.value)empSet(a,x.an?sgPut(sgD(a),x.id,x.an+'-01-01',x.an+'-12-31'):[{du:'',emp:x.id}]);else empMet(a,x,z?.value)}else if(!on&&ici(a))empOte(a,x)});d.close();emRepaint();agRepaint()};
  d.showModal()}
/* périodes d'un collègue dans l'équipe : une ligne par contrat ou par opérateur */
const perDe=a=>{const L=sgD(a),R=[];L.forEach((g,i)=>{const du=dMax(g.du,a.du||''),au=dMin(L[i+1]?addD(L[i+1].du,-1):FINI,a.au||FINI);if(du<=au)for(const [p,q] of sgTrou(a,du,au))R.push({emp:g.emp,du:p,au:q===FINI?'':q})});return R.length?R:[{emp:L[0].emp,du:a.du||'',au:a.au||''}]};
/* R trié ; une fin vide s'arrête la veille de la période suivante ; un trou entre deux périodes = pas dans l'équipe */
function perMet(a,R){R.forEach((r,i)=>{if(!r.au&&R[i+1])r.au=addD(R[i+1].du,-1)});const H=[],f=R[R.length-1].au;R.slice(1).forEach((r,i)=>{const p=addD(R[i].au,1);if(r.du>p)H.push({du:p,au:addD(r.du,-1)})});
  for(const [k,v] of [['du',R[0].du],['au',f],['hors',H.length?H:null]])if(v)a[k]=v;else delete a[k];empSet(a,[{du:'',emp:R[0].emp},...R.slice(1).map(r=>({du:r.du,emp:r.emp}))])}
function parOpen(j,fin){const a=draft?.agents?.[j];if(!a||!canA)return;const d=emDlg('parDlg'),E=empL(),R=perDe(a),n0=R.length,off=a.actif===false&&!a.au;
  const tri=()=>R.map(r=>({...r})).sort((p,q)=>p.du<q.du?-1:p.du>q.du?1:0),T=()=>{const z={};perMet(z,tri());return z};
  const err=()=>{if(R.some((r,i)=>i&&!r.du))return 'Indique la date de début de la nouvelle période.';if(R.some(r=>r.du&&r.au&&r.au<r.du))return 'Une période se termine avant de commencer.';const S=tri(),i=S.findIndex((r,i)=>i&&(r.du===S[i-1].du||S[i-1].au&&S[i-1].au>=r.du));return i>0?`Deux périodes se chevauchent le ${dLg(S[i].du)}.`:''};
  const res=()=>{d.querySelectorAll('[data-parz]').forEach(b=>{const [k,i]=b.dataset.parz.split('|');b.hidden=!R[i][k]});const k=err(),p=$('#parR');p.classList.toggle('err',!!k);if(k){p.textContent=k;return}const z=T();p.innerHTML=parTxt(z)+(off&&!z.au&&R.length<=n0?`<p class="muted">${z.du>TODAY?`Cette personne est « Inactive » : elle n’apparaîtra pas le ${dLg(z.du)}. Si elle arrive bien ce jour-là, mets son statut sur «\u00a0Actif\u00a0» dans sa fiche. Sinon, efface la date.`:'Cette personne est « Inactive » : indique la date dans « Au » pour que son planning réapparaisse jusqu’à ce jour-là.'}</p>`:'')};
  const dt=(i,k,n,l,v)=>`<div class="dtef"><label class="plf"><span>${l}</span><input type="date" data-opt data-${n}="${i}" value="${esc(v)}"></label><button type="button" class="dtex" data-parz="${k}|${i}" aria-label="Effacer la date « ${l} »">Effacer</button></div>`;
  const rows=()=>{$('#parL').innerHTML=R.map((r,i)=>`<li>${E.length?`<label class="plf"><span>Opérateur</span><select data-pars="${i}"><option value="">Aucun</option>${E.map(x=>`<option value="${esc(x.id)}" ${x.id===r.emp?'selected':''}>${esc(x.nom||'Nouvel opérateur')}${x.an?` (${x.an} seulement)`:''}</option>`).join('')}</select></label>`:''}${dt(i,'du','pard','Du',r.du)}${dt(i,'au','para','Au (dernier jour)',r.au)}${R.length>1?`<button type="button" class="btn" data-parx="${i}" aria-label="Retirer cette période">✕</button>`:''}</li>`).join('')};
  d.innerHTML=`<h3>Périodes dans l’équipe : ${esc(a.nom||'nouvel agent')}</h3><p class="muted">Une ligne par contrat${E.length?' ou par opérateur':''}. Laisse « Du » vide si cette personne était déjà là, et « Au » vide si aucun départ n’est prévu. En dehors de ces dates, elle n’est ni proposée, ni comptée.</p>
   <ul class="parl${E.length?'':' sop'}" id="parL"></ul><p class="emb"><button type="button" class="btn sm" id="parAdd">+ Ajouter une période</button></p>
   <div id="parR" class="parr" role="status"></div><div class="dact"><button type="button" class="btn" id="parNo">Annuler</button><button type="button" class="btn pri" id="parOk">Valider</button></div>`;
  rows();res();
  d.oninput=d.onchange=e=>{const z=e.target.dataset;if(z.pard)R[+z.pard].du=e.target.value;else if(z.para)R[+z.para].au=e.target.value;else if(z.pars)R[+z.pars].emp=e.target.value;else return;res()};
  d.onclick=e=>{const z=e.target.closest('button');if(!z)return;if(z.id==='parNo')return d.close();
    if(z.id==='parAdd'){const l=tri().pop();R.push({emp:'',du:l.au?addD(l.au,1):'',au:''});rows();res();d.querySelector(`[data-${E.length?'pars':'pard'}="${R.length-1}"]`)?.focus();return}
    if(z.dataset.parz){const [k,i]=z.dataset.parz.split('|'),f=d.querySelector(`[data-par${k==='du'?'d':'a'}="${i}"]`);R[i][k]=f.value='';res();f.focus();return}
    if(z.dataset.parx){R.splice(+z.dataset.parx,1);rows();res();return}
    if(z.id!=='parOk'||err())return;
    perMet(a,tri());if(a.au||R.length>n0)a.actif=true;d.close();emRepaint();agRepaint()};
  d.showModal();if(fin)d.querySelector(`[data-para="${R.length-1}"]`)?.focus()}
/* les périodes en clair, à partir de l'année affichée ; interruptions comprises */
const parTxt=a=>{const E=empL().length,d1=yV()+'-01-01',P=[...empTL(a).map(p=>({...p,l:p.x?p.x.nom||'Nouvel opérateur':E?'Sans opérateur':'Dans l’équipe',w:E&&!p.x,t:perT(p,d1)||'toute l’année'})),...(a.hors||[]).filter(h=>h.au>=d1).map(h=>({du:h.du,l:'Pas dans l’équipe',h:1,t:h.du===h.au?'le '+dCt(h.du):`du ${dCt(h.du)} au ${dCt(h.au)}`}))].sort((p,q)=>p.du<q.du?-1:1);
  const L=[a.du&&'Arrivée le '+dLg(a.du),a.au&&'Dernier jour le '+dLg(a.au)].filter(Boolean);
  return (L.length?`<p>${esc(L.join(' · '))}</p>`:'')+(P.length?`<ul class="parv">${P.map(p=>`<li${p.h?' class="parh"':''}><b${p.w?' class="nyw"':''}>${esc(p.l)}</b> <span>${esc(p.t)}</span></li>`).join('')}</ul>`:`<p>${esc(`Pas dans l’équipe en ${yD()}.`)}</p>`)};
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-par]');if(b&&draft){const [j,f]=b.dataset.par.split('|');parOpen(+j,!!f)}});
/* plusieurs opérateurs d'un coup : un par ligne ou séparés par des virgules, « Nom (2026) » pour une seule année */
const emParse=v=>{const V=new Set(empL().map(x=>norm(x.nom))),L=[];for(const s of String(v).split(/[\n,;]+/)){const m=s.match(/^(.*?)\s*\((?:en\s+)?(20\d\d)[^)]*\)\s*$/),n=(m?m[1]:s).trim().replace(/\s+/g,' ').slice(0,60);if(!n||V.has(norm(n)))continue;V.add(norm(n));L.push({n,an:m?+m[2]:0})}return L};
function emListe(){if(!canA)return;const d=emDlg('emlDlg');d.innerHTML=`<h3>Ajouter plusieurs opérateurs</h3><p class="muted">Un par ligne, ou séparés par des virgules. Pour un opérateur qui ne vaut qu’une année, ajoute-la entre parenthèses : « Nom (${+yrBase()-1}) ».</p><textarea id="emlT" rows="8" aria-label="Liste des opérateurs"></textarea><div class="dact"><button type="button" class="btn" id="emlNo">Annuler</button><button type="button" class="btn pri" id="emlOk" disabled>Ajouter</button></div>`;
  d.oninput=()=>{const n=emParse($('#emlT').value).length;$('#emlOk').disabled=!n;$('#emlOk').textContent=n?`Ajouter ${plur(n,'opérateur','opérateurs')}`:'Ajouter'};
  d.onclick=e=>{if(e.target.closest('#emlNo'))return d.close();if(!e.target.closest('#emlOk'))return;const L=emParse($('#emlT').value).map(x=>emNew(x.n,x.an));if(L[0])ui.emSel=L[0].id;d.close();body()};d.showModal();$('#emlT').focus()}
/* les mêmes congés, ou les mêmes dispenses, chez d'autres opérateurs */
function cgCopy(K='conges'){const x=emCur();if(!x||!canA)return;const D=K==='dispenses',W=D?['dispense','Quelles dispenses ?','dispense copiée','dispenses copiées']:['congé','Quels congés ?','congé copié','congés copiés'],CG=emCg(x,K).filter(({r})=>r.date),O=empL().filter(z=>z!==x),d=emDlg('cgcDlg');if(!CG.length)return flash(`Indique d’abord la date ${D?'de la dispense':'du congé'}.`,true);
  d.innerHTML=`<h3>Copier des ${W[0]}s de « ${esc(x.nom||'cet opérateur')} »</h3><h4>${W[1]}</h4><ul class="flj">${CG.map(({r,i})=>`<li><label><input type="checkbox" data-cgc="${i}" checked><span>${esc(r.lib||(D?'Dispense de service':'Congé'))} <small>${esc(flDate(r.date))}${D?', '+dsH(r.h):''}${r.au&&r.au>r.date?' au '+esc(flDate(r.au)):''}${r.dj&&r.dj!=='J'?', '+djT(r.dj):''}</small></span></label></li>`).join('')}</ul><h4>Vers quels opérateurs ?</h4><ul class="flj">${O.map(z=>`<li><label><input type="checkbox" data-cgv="${esc(z.id)}"><span>${esc(z.nom||'Nouvel opérateur')}</span></label></li>`).join('')}</ul><div class="dact"><button type="button" class="btn" id="cgcNo">Annuler</button><button type="button" class="btn pri" id="cgcOk">Copier</button></div>`;
  d.onclick=e=>{if(e.target.closest('#cgcNo'))return d.close();if(!e.target.closest('#cgcOk'))return;let n=0;const V=[...d.querySelectorAll('[data-cgv]:checked')].map(c=>c.dataset.cgv),R=[...d.querySelectorAll('[data-cgc]:checked')].map(c=>draft[K][+c.dataset.cgc]);
    for(const id of V)for(const r of R)if(!draft[K].some(z=>z.emp?.includes(id)&&z.date===r.date&&(z.au||'')===(r.au||'')&&(z.dj||'J')===(r.dj||'J'))){draft[K].push({...r,emp:[id]});n++}
    d.close();emRepaint();flash(n?`${plur(n,W[2],W[3])}. Pense à enregistrer les paramètres.`:`Rien à copier : ces ${W[0]}s y sont déjà.`)};d.showModal()}
/* les veilles de fête d'une année, à cocher */
const dsVeilles=y=>[[addD(easter(y),-2),'Vendredi avant Pâques'],[y+'-04-30','Veille du 1er mai'],[y+'-12-24','Veille de Noël'],[y+'-12-31','Veille du Nouvel An']].filter(([d])=>![0,6].includes(pd(d).getDay()));
function dsVe(y){const x=emCur();if(!x||!canA)return;const b=+yrBase(),Y=x.an?[+x.an]:[b,b+1];y=y||(dsVeilles(b).some(([d])=>d>=addD(TODAY,14))?b:Y[Y.length-1]);if(!Y.includes(y))y=Y[0];
  const d=emDlg('dsvDlg'),a=new Set(emDs(x).map(({r})=>r.date)),L=dsVeilles(y),n=L.filter(([k])=>!a.has(k)).length;
  d.innerHTML=`<h3>Veilles de fête : dispenses de « ${esc(x.nom||'cet opérateur')} »</h3><p class="muted">Garde celles que cet opérateur accorde. Tu pourras ensuite changer la durée ou en ajouter d’autres.</p>${Y.length>1?`<p><span class="aseg" role="group" aria-label="Année">${Y.map(k=>`<button type="button" data-dsy="${k}" class="${k===y?'on':''}" aria-pressed="${k===y}">${k}</button>`).join('')}</span></p>`:''}
   <ul class="flj">${L.map(([k,l])=>`<li><label><input type="checkbox" data-dsv="${k}" data-l="${esc(l)}" ${a.has(k)?'disabled':'checked'}><span>${esc(l)} <small>${esc(flDate(k,1))}${a.has(k)?', déjà notée':''}</small></span></label></li>`).join('')}</ul><div class="dact"><button type="button" class="btn" id="dsvNo">Annuler</button><button type="button" class="btn pri" id="dsvOk" ${n?'':'disabled'}>Ajouter</button></div>`;
  d.onclick=e=>{const g=e.target.closest('[data-dsy]');if(g)return dsVe(+g.dataset.dsy);if(e.target.closest('#dsvNo'))return d.close();if(!e.target.closest('#dsvOk'))return;
    draft.dispenses=draft.dispenses||[];d.querySelectorAll('[data-dsv]:checked:not(:disabled)').forEach(c=>draft.dispenses.push({date:c.dataset.dsv,h:1,lib:c.dataset.l,emp:[x.id]}));d.close();emRepaint()};if(!d.open)d.showModal()}
/* activités : toujours, jamais, ou personne par personne */
function emActs(){const x=emCur();if(!x||!canA)return;const d=emDlg('emaDlg','emadlg'),C=(draft.codes||[]).filter(c=>c.actif!==false),S={};let q='';C.forEach(c=>S[c.code]=empRule(x,c.code));
  const F=[...(draft.familles||[]).filter(f=>f.grp!=='A').map(f=>f.nom),...new Set(C.map(c=>c.fam).filter(f=>!(draft.familles||[]).some(z=>z.nom===f)))],V=[['oui','Toujours'],['non','Jamais'],['','Par personne']],seg=(a,k,v)=>`<span class="aseg" role="group">${V.map(([w,l])=>`<button type="button" data-${a}="${esc(k)}" data-v="${w}" class="${v===w?'on':''}" aria-pressed="${v===w}">${l}</button>`).join('')}</span>`,O=empL().filter(z=>z!==x&&((z.oui||[]).length||(z.non||[]).length));
  d.innerHTML=`<h3>Activités de « ${esc(x.nom||'cet opérateur')} »</h3><p class="muted"><b>Toujours</b> : tous ses collègues peuvent la recevoir. <b>Jamais</b> : aucun. <b>Par personne</b> : ça se règle dans la fiche de chaque agent, comme aujourd’hui.</p>
   <div class="actbar"><label class="psf actq">${svg('<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',15)}<input type="search" id="emaQ" placeholder="Tape : atelier, EI-ORI, santé…" aria-label="Chercher une activité" autocomplete="off"></label>${O.length?`<label class="muted emac">Reprendre les choix de <select id="emaC"><option value="">—</option>${O.map(z=>`<option value="${esc(z.id)}">${esc(z.nom)}</option>`).join('')}</select></label>`:''}</div><div id="emaB"></div>
   <div class="dact"><button type="button" class="btn" id="emaNo">Annuler</button><button type="button" class="btn pri" id="emaOk">Valider</button></div>`;
  const draw=()=>{const w=norm(q).split(/\s+/).filter(Boolean),hit=c=>w.every(z=>norm(c.code+' '+(c.lib||'')+' '+c.fam).includes(z));$('#emaB').innerHTML=F.map(f=>{const L=C.filter(c=>c.fam===f&&hit(c));if(!L.length)return '';const u=new Set(L.map(c=>S[c.code]));
    return `<section class="emaf"><div class="emah"><b>${esc(f||'Autres')}</b><span class="emat"><small class="muted">Toute la catégorie</small>${seg('emf',f,u.size===1?[...u][0]:null)}</span></div>${L.map(c=>`<div class="emar"><span class="chip" style="background:${GRP[(draft.familles||[]).find(z=>z.nom===c.fam)?.grp]?.[0]||'#eee'}">${esc(c.code)}</span><span class="muted">${esc(c.lib||'')}</span>${seg('emc',c.code,S[c.code])}</div>`).join('')}</section>`}).join('')||'<p class="muted">Aucune activité ne correspond.</p>'};
  draw();d.oninput=e=>{if(e.target.id==='emaQ'){q=e.target.value;draw()}};d.onchange=e=>{if(e.target.id==='emaC'){const z=empM()[e.target.value];if(z){C.forEach(c=>S[c.code]=empRule(z,c.code));draw()}}};
  d.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='emaNo')return d.close();
    if(b.id==='emaOk'){for(const k of ['oui','non']){const L=C.filter(c=>S[c.code]===k).map(c=>c.code);if(L.length)x[k]=L;else delete x[k]}d.close();emRepaint();agRepaint();return}
    const y=d.scrollTop;if(b.dataset.emc!==undefined)S[b.dataset.emc]=b.dataset.v;else if(b.dataset.emf!==undefined){const w=norm(q).split(/\s+/).filter(Boolean);C.filter(c=>c.fam===b.dataset.emf&&w.every(z=>norm(c.code+' '+(c.lib||'')+' '+c.fam).includes(z))).forEach(c=>S[c.code]=b.dataset.v)}else return;
    const k=b.dataset.emc!==undefined?'emc':'emf',id=b.dataset[k],v=b.dataset.v;draw();d.scrollTop=y;d.querySelector(`[data-${k}="${CSS.escape(id)}"][data-v="${v}"]`)?.focus({preventScroll:true})};
  d.showModal()}
document.addEventListener('click',async e=>{const b=e.target.closest?.('[data-empadd],[data-emliste],[data-emsel],[data-emdel],[data-empc],[data-cgadd],[data-cgcp],[data-dsadd],[data-dsve],[data-dscp],[data-emact],[data-emq]');if(!b||!draft)return;const D=b.dataset;
  if(D.emsel!==undefined){ui.emSel=D.emsel;emRepaint();if(innerWidth<981)$('#emP')?.scrollIntoView({block:'start'});return}
  if(!canA)return;
  if(D.empadd!==undefined){ui.emSel=emNew().id;body();setTimeout(()=>document.querySelector('#emP [data-k="nom"]')?.focus(),50);return}
  if(D.emliste!==undefined)return emListe();const x=emCur();if(!x)return;
  if(D.empc!==undefined)return empOpen();if(D.cgcp!==undefined)return cgCopy();if(D.dscp!==undefined)return cgCopy('dispenses');if(D.dsve!==undefined)return dsVe();
  if(D.dsadd!==undefined){(draft.dispenses=draft.dispenses||[]).push({date:'',h:1,lib:'',emp:[x.id]});emRepaint();document.querySelector(`[data-t="dispenses"][data-i="${draft.dispenses.length-1}"][data-k="date"]`)?.focus();return}
 if(D.emact!==undefined)return emActs();
  if(D.cgadd!==undefined){(draft.conges=draft.conges||[]).push({date:'',dj:'J',lib:'',emp:[x.id]});emRepaint();document.querySelector(`[data-t="conges"][data-i="${draft.conges.length-1}"][data-k="date"]`)?.focus();return}
  if(D.emq!==undefined){const v=$('#emQ').value,n=+v;if(v===''||!(n>=0))return flash('Indique d’abord le nombre de jours.',true);const A=empAg(x).filter(a=>empPlein(a,x));A.forEach(a=>{if(x.an&&x.an!==yD())a.quotas={...(a.quotas||{}),[x.an]:n};else a.quota=n});emRepaint();agRepaint();flash(`${nf(n)} jours en ${x.an||yD()} pour ${plur(A.length,'collègue','collègues')}. Pense à enregistrer les paramètres.`);return}
  if(D.emdel!==undefined){const n=empAg(x).length+empOld(x).length,c=emCg(x).length,ds=emDs(x).length;if((n||c||ds)&&!await askOk(`Supprimer « ${x.nom||'cet opérateur'} » ?`,[n&&`${plur(n,'collègue n’aura','collègues n’auront')} plus d’opérateur`,c&&`${plur(c,'congé sera retiré','congés seront retirés')}${ds?'':' de cette fiche'}`,ds&&`${plur(ds,'dispense sera retirée','dispenses seront retirées')} de cette fiche`].filter(Boolean).join(', ')+'. Le planning déjà encodé ne change pas.','Supprimer',true))return;
    draft.employeurs=empL().filter(z=>z!==x);(draft.agents||[]).forEach(a=>empSet(a,sgD(a).map(g=>g.emp===x.id?{du:g.du,emp:''}:g)));for(const k of ['conges','dispenses'])draft[k]=(draft[k]||[]).map(r=>({...r,emp:(r.emp||[]).filter(id=>id!==x.id)})).filter(r=>r.emp.length);ui.emSel=null;return body()}});
document.addEventListener('change',e=>{const d=e.target.dataset;if(!d||!draft)return;
  if(d.eman!==undefined){empAn(emCur(),e.target.value);emRepaint();agRepaint();return}
  if(d.t==='employeurs')setTimeout(()=>{const l=$('#emLs');if(l)l.innerHTML=emList();const x=emCur(),h=document.querySelector('#emP .fa-agph h4');if(h)h.textContent=x.nom||'Nouvel opérateur';agRepaint()},0);
  if((d.t==='conges'||d.t==='dispenses')&&/^Opérateur « /.test($('#pRes')?.textContent||''))$('#pRes').textContent='';
  if(d.t==='conges'||d.t==='dispenses'||d.t==='feries'&&d.k==='date')setTimeout(()=>document.querySelectorAll('[data-cgh],[data-dsh]').forEach(z=>{const r=z.dataset.dsh?draft?.dispenses?.[+z.dataset.dsh]:draft?.conges?.[+z.dataset.cgh];if(r)z.textContent=cgHint(r)}),0)});
/* « Congé » déjà encodés alors que l'opérateur donne ce congé : ils comptent dans les soldes, l'app propose de les effacer */
function cgEtat(){const G=new Map();for(const doc of plan.values()){const a=AG[doc.agent];if(!a)continue;for(const k in doc.cells||{}){const d=doc.mois+'-'+k.slice(0,2);if(!CGE[d]||!doc.cells[k]||!cgAg(a,d,k[2])||!acts(doc.cells[k]).some(x=>x.code===FL_C))continue;if(!G.has(d))G.set(d,{d,P:[]});G.get(d).P.push({ag:doc.agent,ym:doc.mois,k})}}return [...G.values()].sort((x,y)=>x.d<y.d?-1:1)}
/* activités à venir encodées pendant un de ces congés */
function cgActs(){const L=[];for(const s of Object.keys(CGE).sort())if(s>=TODAY)for(const dj of ['M','A'])for(const a of agAt(s)){const x=cgAg(a,s,dj)?acts(getCell(a.id,s,dj),dj).filter(z=>!info(z.code)?.abs):[];if(x.length)L.push(`<b>${esc(a.nom)}</b> ${esc(fmt(s,{weekday:'short',day:'numeric',month:'short'}))} ${djT(dj)} (${esc(x.map(z=>z.code).join(', '))})`)}return L}
function cgBloc(){const n=canA&&ready?flNb(cgEtat()):0,A=canA&&ready?cgActs():[];return `${n?`<div class="flb todo"><p><b>${plur(n,'demi-journée','demi-journées')} de « ${FL_C} »</b> ${n>1?'sont encodées':'est encodée'} à la main pendant ces congés et ${n>1?'comptent':'compte'} dans les soldes.</p><button type="button" class="btn pri" data-cgo>Voir et effacer</button></div>`:''}${A.length?`<div class="flb todo"><p>${A.length>1?`<b>${A.length} demi-journées ont une activité</b> alors que l’opérateur donne congé : à déplacer, ou à garder si la personne travaille quand même.`:'<b>1 demi-journée a une activité</b> alors que l’opérateur donne congé : à déplacer, ou à garder si la personne travaille quand même.'}<br>${A.slice(0,8).join(' · ')}${A.length>8?` · et ${plur(A.length-8,'autre','autres')}`:''}</p></div>`:''}`}
function cgOpen(){if(!canA||!ready)return;const E=cgEtat(),d=flDlg();if(!E.length)return;
  d.innerHTML=`<h3>« ${FL_C} » encodés en trop</h3><p class="muted">Leur opérateur donne déjà ce congé. Une fois effacés, ces congés ne comptent plus dans les soldes. Décoche un jour pour ne pas y toucher.</p>
   ${E.map(g=>`<label class="wpck"><input type="checkbox" data-flc="${g.d}" checked> <span>Effacer ceux du <b>${esc(flDate(g.d,1))}</b> (${esc(CGE[g.d].map(f=>f.lib).filter((x,i,L)=>L.indexOf(x)===i).join(' / '))}) : ${flNoms(g)}</span></label>`).join('')}
   <p id="flMsg" class="muted" aria-live="polite"></p><div class="dact"><button type="button" class="btn" id="flNo">Annuler</button><button type="button" class="btn pri" id="flGo"></button></div>`;
  const pris=()=>E.filter(g=>d.querySelector(`[data-flc="${g.d}"]`)?.checked),maj=()=>{const n=flNb(pris()),b=$('#flGo');b.disabled=!n;b.textContent=n?`Effacer ${plur(n,'demi-journée','demi-journées')}`:'Rien de coché'};
  maj();d.onchange=maj;d.onclick=async e=>{if(e.target.closest('#flNo'))return d.close();if(!e.target.closest('#flGo'))return;const C=pris(),n=flNb(C);
    $('#flGo').disabled=$('#flNo').disabled=true;d.querySelectorAll('input').forEach(i=>i.disabled=true);$('#flMsg').textContent='Enregistrement…';const bad=await flErase(C);
    if(bad){$('#flNo').disabled=false;$('#flNo').textContent='Fermer';$('#flMsg').innerHTML=`<b class="err">${plur(bad,'demi-journée n’a pas pu être effacée','demi-journées n’ont pas pu être effacées')}.</b> Ferme cette fenêtre et recommence.`;return}
    d.close();if(route==='parametres')body();flash(plur(n,'demi-journée de congé effacée','demi-journées de congé effacées')+'.')};
  d.showModal()}
document.addEventListener('click',e=>{if(e.target.closest('[data-cgo]'))cgOpen()});
/* ---------- jours fériés légaux (Belgique) : ce qui manque dans les Paramètres, et les « Congé » encodés ces jours-là ---------- */
const FL_C='Congé';
function flJours(y){const p=easter(y);return [[y+'-01-01','nouvelan'],[addD(p,1),'paques'],[y+'-05-01','mai'],[addD(p,39),'ascension'],[addD(p,50),'pentecote'],[y+'-07-21','nationale'],[y+'-08-15','ete'],[y+'-11-01','toussaint'],[y+'-11-11','armistice'],[y+'-12-25','noel']].map(([d,k])=>({d,nom:FETES[k][0],we:[0,6].includes(pd(d).getDay())}))}
const flDate=(d,an)=>fmt(d,{weekday:an?'long':'short',day:'numeric',month:'long',...(an?{year:'numeric'}:{})}).replace(/ 1 /,' 1er ');
/* état : jours légaux de l'année de base et de la suivante, plus le Noël d'avant s'il est récent ou à venir (les réglages peuvent déjà être ceux de l'année prochaine) ; congés encodés sur un jour légal seulement (un pont ou une fermeture peut être pris sur le solde) */
function flEtat(L){const b=+yrBase(),av=(b-1)+'-12-25'>=addD(TODAY,-60),F=new Set((L||cfg.feries||[]).filter(f=>f.date&&String(f.lib||'').trim()).map(f=>f.date)),J=[...(av?flJours(b-1).slice(-1):[]),...[b,b+1].flatMap(flJours)].map(j=>({...j,ok:F.has(j.d)})),
  G=new Map([b-1,b,b+1].flatMap(flJours).map(j=>[j.d,{...j,P:[],autres:0,X:new Map()}]));
  for(const doc of plan.values())for(const k in doc.cells||{}){const g=G.get(doc.mois+'-'+k.slice(0,2)),A=g&&doc.cells[k]?acts(doc.cells[k]):[];if(!A.length)continue;
    if(A.some(x=>x.code===FL_C))g.P.push({ag:doc.agent,ym:doc.mois,k});const R=A.filter(x=>x.code!==FL_C);if(R.length)g.autres++;R.forEach(x=>g.X.set(x.code,(g.X.get(x.code)||0)+1))}
  return {b,av,J,manque:J.filter(j=>!j.ok&&!j.we),we:J.filter(j=>!j.ok&&j.we),cong:[...G.values()].filter(g=>g.P.length).sort((x,y)=>x.d<y.d?-1:1),autres:[...G.values()].filter(g=>g.autres&&!g.we).sort((x,y)=>x.d<y.d?-1:1)}}
const flDlg=()=>{let d=$('#flDlg');if(!d){d=document.createElement('dialog');d.id='flDlg';d.className='hrdlg fldlg';document.body.append(d)}return d};
const flNoms=g=>{const N=new Map();g.P.forEach(x=>N.set(x.ag,(N.get(x.ag)||0)+1));return [...N].map(([a,n])=>esc(AG[a]?.nom||'(ancien agent)')+(n===1?' <small>(½ jour)</small>':'')).sort((a,b)=>a.localeCompare(b,'fr')).join(', ')};
/* efface les « Congé » choisis sans toucher au reste de la case ; renvoie le nombre d'échecs */
async function flErase(C){const M=new Map();let bad=0;
  for(const g of C)for(const x of g.P){const id=x.ag+'|'+x.ym;if(!M.has(id))M.set(id,{ag:x.ag,ym:x.ym,p:{}});const c=plan.get(docId(x.ag,x.ym))?.cells?.[x.k],a=(c?.a||[]).filter(y=>y?.[0]!==FL_C);M.get(id).p[x.k]=a.length?{...c,a}:null}
  await Promise.all([...M.values()].map(x=>saveCells(x.ag,x.ym,x.p).catch(()=>{bad+=Object.keys(x.p).length})));return bad}
const flNb=g=>g.reduce((t,x)=>t+x.P.length,0);
function flBloc(){if(!canA)return '';const E=flEtat(draft?.feries),m=E.manque.length,n=ready?flNb(E.cong):0;
  return `<div class="flb${m||n?' todo':''}"><p>${m?`<b>${m===1?'Il manque 1 jour férié légal':`Il manque ${m} jours fériés légaux`}</b> ${E.av?`entre décembre ${E.b-1} et fin ${E.b+1}`:`pour ${E.b} et ${E.b+1}`}.`:`<b>✓ Les jours fériés légaux y sont, ${E.av?`de décembre ${E.b-1} à fin ${E.b+1}`:`pour ${E.b} et ${E.b+1}`}.</b>`}${n?` <b>${plur(n,'demi-journée','demi-journées')} de « ${FL_C} »</b> ${n>1?'tombent':'tombe'} un jour férié et ${n>1?'comptent':'compte'} dans les soldes.`:''}</p><button type="button" class="btn${m||n?' pri':''}" data-flo>${m||n?'Voir et compléter':'Voir la liste'}</button></div>`}
function flOpen(){if(!canA)return;if(!ready)return flash('Le planning n’est pas encore chargé : réessaie dans un instant.',true);
  const E=flEtat(),d=flDlg();
  d.innerHTML=`<h3>Jours fériés légaux en Belgique</h3>
   ${[...(E.av?[E.b-1]:[]),E.b,E.b+1].map(y=>`<h4>${y<E.b?'Décembre '+y:y}</h4><ul class="flj">${E.J.filter(j=>j.d.startsWith(y)).map(j=>`${j.ok||j.we?`<li class="${j.ok?'ok':'we'}"><span aria-hidden="true">${j.ok?'✓':'–'}</span><span>${esc(j.nom)} <small>${esc(flDate(j.d))}${j.ok?'':' (week-end)'}</small></span></li>`:`<li class="no"><label><input type="checkbox" data-fla="${j.d}" checked><span>${esc(j.nom)} <small>${esc(flDate(j.d))}</small> <em>à ajouter</em></span></label></li>`}`).join('')}</ul>`).join('')}
   ${E.cong.length?`<h4>« ${FL_C} » encodés un jour férié</h4><p class="muted">Ils comptent dans les soldes. Décoche un jour pour ne pas y toucher.</p>${E.cong.map(g=>`<label class="wpck"><input type="checkbox" data-flc="${g.d}" checked> <span>Effacer ceux du <b>${esc(flDate(g.d,1))}</b> (${esc(g.nom)}) : ${flNoms(g)}</span></label>`).join('')}`:''}
   ${E.we.length?`<p class="muted">Un jour férié qui tombe un week-end est remplacé par un autre jour : ajoute ce jour de remplacement dans la liste dès qu’il est fixé.</p>`:''}
   ${E.autres.length?`<p class="muted">Autres encodages (activités, autres absences) laissés tels quels : ${E.autres.map(g=>esc(flDate(g.d,1))+` (${[...g.X].map(([c,n])=>esc(c)+' '+n).join(', ')})`).join(' ; ')}. Chiffres en demi-journées.</p>`:''}
   <p id="flMsg" class="muted" aria-live="polite"></p>
   <div class="dact"><button type="button" class="btn" id="flNo">${E.manque.length||E.cong.length?'Annuler':'Fermer'}</button>${E.manque.length||E.cong.length?'<button type="button" class="btn pri" id="flGo"></button>':''}</div>`;
  const pris=()=>({aj:E.manque.filter(j=>d.querySelector(`[data-fla="${j.d}"]`)?.checked),C:E.cong.filter(g=>d.querySelector(`[data-flc="${g.d}"]`)?.checked)}),
   maj=()=>{const b=$('#flGo');if(!b)return;const {aj,C}=pris(),n=flNb(C);b.disabled=!aj.length&&!n;b.textContent=[aj.length&&`Ajouter ${plur(aj.length,'jour','jours')}`,n&&`${aj.length?'effacer':'Effacer'} ${plur(n,'demi-journée','demi-journées')}`].filter(Boolean).join(' et ')||'Rien de coché'};
  maj();d.onchange=maj;d.onclick=async e=>{if(e.target.closest('#flNo'))return d.close();if(!e.target.closest('#flGo'))return;
    const {aj,C}=pris(),n=flNb(C);let ko='';$('#flGo').disabled=$('#flNo').disabled=true;d.querySelectorAll('input').forEach(i=>i.disabled=true);$('#flMsg').textContent='Enregistrement…';
    const bad=await flErase(C);
    if(aj.length&&!bad){const plus=L=>[...(L||[]).filter(f=>!aj.some(j=>j.d===f.date)),...aj.map(j=>({date:j.d,lib:j.nom}))].sort((x,y)=>x.date<y.date?-1:1);
      try{const x=cfgW();x.feries=plus(x.feries);await db.doc('config/main').set(x);if(draft)draft.feries=plus(draft.feries)}catch(er){ko=humanErr(er?.message||er?.code||'erreur')}}
    if(bad||ko){$('#flNo').disabled=false;$('#flNo').textContent='Fermer';$('#flMsg').innerHTML=`<b class="err">${[bad&&`${plur(bad,'demi-journée n’a pas pu être effacée','demi-journées n’ont pas pu être effacées')}`,ko&&`les jours fériés n’ont pas été ajoutés : ${esc(ko)}`,bad&&aj.length&&'les jours fériés n’ont pas encore été ajoutés'].filter(Boolean).join(' ; ')}.</b> Ferme cette fenêtre et recommence.`;return}
    d.close();if(route==='parametres')body();flash([aj.length&&plur(aj.length,'jour férié ajouté','jours fériés ajoutés'),n&&plur(n,'demi-journée de congé effacée','demi-journées de congé effacées')].filter(Boolean).join(', ')+'.')};
  d.showModal()}
document.addEventListener('click',e=>{if(e.target.closest('[data-flo]'))flOpen()});
async function pSave(){
  const r=$('#pRes'),d=draft;
  const dup=(l,k)=>{const s=new Set();for(const x of l){const v=(x[k]||'').trim();if(!v)return 'vide';if(s.has(v))return v;s.add(v)}return null};
  for(const [t,k] of [['agents','nom'],['codes','code'],['lieux','nom'],['absences','nom'],['familles','nom'],['employeurs','nom']]){const e=dup(d[t]||[],k);if(e){const v=x=>(x[k]||'').trim();if(t==='codes'){const L=d.codes.filter(x=>e==='vide'?!v(x):v(x)===e);azVoir(L.find(x=>x._new)||L[0])}else if(t==='familles'){azDeplie();azOnglet('cat')}$('#pRes').textContent=`${TB[t].t} : ${e==='vide'?'une ligne est vide':'« '+e+' » existe deux fois'}.`;return}}
  if(d.feries.some(f=>!f.date)){r.textContent='Un jour férié n\'a pas de date.';return}
  {const x=empL().length&&(d.dispenses||[]).find(f=>!f.date);if(x){const z=empM()[x.emp?.[0]];ui.emSel=z?.id;emRepaint();r.textContent=`Opérateur « ${z?.nom||'?'} » : une dispense de service n’a pas de date.`;return}}
  {const x=empL().length&&(d.conges||[]).find(f=>!f.date||f.au&&f.au<f.date);if(x){const z=empM()[x.emp?.[0]];ui.emSel=z?.id;emRepaint();r.textContent=`Opérateur « ${z?.nom||'?'} » : ${x.date?`le congé du ${flDate(x.date)} se termine avant de commencer`:'un congé n’a pas de date'}.`;return}}
  const rb=(d.rappels||[]).find(x=>!String(x.qui||'').trim()||(x.type==='event'?!x.date:!x.md));if(rb){r.textContent=`Rappel${rb.qui?' « '+rb.qui+' »':''} : indique ${!String(rb.qui||'').trim()?'pour qui ou quoi':'la date'}.`;return}
  {const a=d.agents.find(a=>a.du&&a.au&&a.au<a.du);if(a){r.textContent=`${a.nom} : le dernier jour est avant l’arrivée.`;return}}
  const nd=d.agents.find(a=>(a.hor||[]).some(h=>!h.du));if(nd){r.textContent=`Horaire type de ${nd.nom} : une période n'a pas de date de début.`;return}
  for(const c of d.creneaux||[]){if(!String(c.nom||'').trim()){azCrVoir(c,'[data-k="nom"]');r.textContent='Heures : donne un nom à ces heures.';return}for(const k of ['M','A']){const [s,f]=c[k]||['',''];if(!s!==!f||s&&s>=f){azCrVoir(c,`[data-plg*="|${k}|"]`);r.textContent=`Heures « ${c.nom} » : vérifie l’heure de début et l’heure de fin (${k==='M'?'matin':'après-midi'}).`;return}}}
  {const c=(d.codes||[]).find(x=>{const s=siteOf(x);return !s.cdm&&!s.tad});if(c){azVoir(c,'[data-azp]');$('#pRes').textContent=`Activité « ${c.code} » : choisis au moins « À la CDM » ou « En TAD ».`;return}}
  if(JSON.stringify(d.creneaux)===JSON.stringify(CREN0)&&!cfg.creneaux)delete d.creneaux;
  if(Array.isArray(d.couvJ)){const bx=d.couvJ.find(r=>r.du!==undefined&&(!r.du||!r.au||r.au<r.du));if(bx){r.textContent=`Couverture : l'exception${bx.nom?' « '+bx.nom+' »':''} (${covLab(bx.cible||'code:?')}) a besoin d'une date de début et de fin.`;return}
    const dup=new Set();for(const x of d.couvJ){if(!x.cible){x._x=1;continue}const key=x.cible+'|'+(x.du||'')+'|'+(x.au||'');if(dup.has(key)){x._x=1;continue}dup.add(key)}d.couvJ=d.couvJ.filter(x=>!x._x)}
  const out=JSON.parse(JSON.stringify(d));out.codes.forEach(c=>{delete c._new;delete c._sv});out.codes.sort((a,b)=>String(a.code).localeCompare(String(b.code),'fr',{sensitivity:'base'}));if(cfg.besoins)out.besoins=cfg.besoins;if(cfg.couvOk)out.couvOk=cfg.couvOk;else delete out.couvOk;if(cfg.impX)out.impX=cfg.impX;else delete out.impX;out.annee=+out.annee;
  {const E=new Set((out.employeurs||[]).map(x=>x.id)),K=new Set(out.codes.map(c=>c.code));if(!E.size)delete out.employeurs;
    (out.employeurs||[]).forEach(x=>{x.nom=x.nom.trim();for(const k of ['oui','non'])if(x[k]){x[k]=x[k].filter(c=>K.has(c));if(!x[k].length)delete x[k]}});
    {const M=Object.fromEntries((out.employeurs||[]).map(x=>[x.id,x]));out.agents.forEach(a=>{empSet(a,empSegs(M,a));for(const k of ['du','au'])if(!a[k])delete a[k];if(a.au)a.actif=true;if(a.hors){a.hors=a.hors.filter(h=>h.du&&h.au&&h.du<=h.au&&(!a.au||h.du<=a.au));if(!a.hors.length)delete a.hors}})}
    out.conges=(out.conges||[]).map(f=>({date:f.date,...(f.au&&f.au>f.date?{au:f.au}:{}),dj:f.dj||'J',lib:String(f.lib||'').trim(),emp:(f.emp||[]).filter(id=>E.has(id))})).filter(f=>f.date&&f.emp.length).sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:a.dj>b.dj?-1:1);if(!out.conges.length)delete out.conges;
    out.dispenses=(out.dispenses||[]).map(f=>({date:f.date,h:+f.h||1,lib:String(f.lib||'').trim(),emp:(f.emp||[]).filter(id=>E.has(id))})).filter(f=>f.date&&f.emp.length).sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:0);if(!out.dispenses.length)delete out.dispenses;
    (out.employeurs||[]).forEach(x=>{for(const k of ['dsp','dst']){x[k]=String(x[k]||'').trim();if(!x[k])delete x[k]}})}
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
    const wb=XLSX.read(await file.arrayBuffer(),{type:'array'});if(wb.Sheets['Prévisions']&&!wb.Sheets['Données'])throw new Error('ce fichier est l’Excel de l’équipe. Utilise « Mettre à jour depuis l’Excel de l’équipe »');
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
    /* année de base (quotas, objectifs) : celle de la copie exacte ; un ancien fichier ne la fait jamais reculer */
    const yB=+yrBase();out.annee=full?+full.cfg.annee:Math.max(annee,yB);
    {const Y=new Set((out.anneesData||[]).map(Number));[...(cfg.anneesData||[]).map(Number),yB,annee].forEach(y=>{if(y&&y!==out.annee&&y!==out.annee-1)Y.add(y)});if(Y.size)out.anneesData=[...Y].sort()}
    out.agents.forEach((a,i)=>{if(!a.id)a.id='a'+pad(i+1)+Date.now().toString(36).slice(-3)});
    /* dernier import de l'Excel : celui de la sauvegarde pour l'année restaurée, celui de l'app pour les autres */
    {const I={...(cfg.impX||{})},v=full?.cfg.impX?.[annee];if(v)I[annee]=v;else delete I[annee];if(Object.keys(I).length)out.impX=I;else delete out.impX}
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
    const fer=new Set(out.feries.map(f=>f.date)),known=new Set((base.agents||[]).map(a=>a.id)),sig=c=>JSON.stringify(acts(c).map(x=>[x.code,x.info,x.r]));let kept=0;
    for(const [id,d] of docs){const a=byId[d.agent];for(const k in d.cells){const c=d.cells[k],o=ref[id]?.cells[k],l1=L1[id]?.[k]||'';
      if(o&&sig(o)===sig(c)&&l1===(lx[id]?.[k]||'')){d.cells[k]=o;continue}
      for(const x of c.a){const y=(o?.a||[]).find(z=>z?.[0]===x[0]&&z[2]);if(y)x[2]=y[2]}
      const s=d.mois+'-'+k.slice(0,2),w=pd(s).getDay(),p=w>0&&w<6&&!fer.has(s)?horOf(a,s)?.[w+k[2]]||'':'';
      if(l1&&(l1!==a.lieu||p&&p!=='I'&&p!==l1&&!o?.x))c.l=l1;if(o?.x)c.x=true}}
    for(const id in ref){const o=ref[id];if(known.has(o.agent)&&!byId[o.agent])continue;
      for(const k in o.cells){if(acts(o.cells[k]).length&&known.has(o.agent))continue;if(!docs.has(id))docs.set(id,{agent:o.agent,mois:o.mois,cells:{}});const c=docs.get(id).cells;if(!c[k]){c[k]=o.cells[k];kept++}}}
    let dem=[];if(full&&!DEMO&&!full.demo&&(full.demandes||[]).length){const have=new Set((await xDem()).map(x=>x.id));dem=full.demandes.filter(x=>!have.has(x.id))}
    xData={cfg:out,docs,annee,dem,fait:full?.fait||'',demo:!!full?.demo,nom:file.name};
    r.innerHTML=`${full?.demo&&!DEMO?'<b style="color:#b4232a">Attention : ce fichier vient de l\'espace DEMO.</b> Le restaurer remplacerait le vrai planning par des exemples.<br>':''}<b>${full?'Sauvegarde complète':'Fichier sans copie exacte'}</b>${full?.fait?' du '+esc(new Date(full.fait).toLocaleString('fr-BE',{dateStyle:'long',timeStyle:'short'})):''} · planning ${annee} · ${out.agents.length} agents · ${out.codes.length} activités · ${n} activités et absences encodées${kept?` · ${kept} demi-journée(s) sans activité (lieu seul ou exception)`:''}.
      <br>${full?'Tous les réglages reviennent à leur état au moment de la sauvegarde.':'Les réglages que ce fichier ne contient pas (e-mails, anniversaires, règles, couverture, valideurs…) et les demi-journées sans activité restent comme ils sont dans l\'app.'}${out.annee!==yB?`<br><b>Les quotas de congés et les objectifs de ce fichier sont ceux de ${out.annee}.</b>`:''}
      ${dem.length?`<br><label class="svck"><input type="checkbox" id="xDemCk"> Remettre aussi ${dem.length} demande(s) d'absence présente(s) dans la sauvegarde mais plus dans l'app</label> <span class="muted">(coche si elles ont été perdues ; laisse vide si elles ont été annulées)</span>`:''}
      <br><b>Rien n’a encore changé.</b> « Restaurer… » montre ce qui serait remplacé, puis demande une confirmation.`;
    $('#xGo').disabled=false;
  }catch(e){r.textContent='Lecture impossible : '+(e?.message||e)}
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
    [{v:'STATS (TCD)',s:1},'Tableau croisé dynamique : code puis mois en lignes, agents en colonnes. Filtres en haut : Type (Activité, Absence, Lieu) et Catégorie. Il se met à jour à l\'ouverture ; sinon clic droit → Actualiser. Ne mélange pas les types : les activités sont en nombre, absences et lieux en jours.'],
    [{v:'Graphiques',s:1},'Activités par catégorie et par mois, et répartition des lieux par mois, avec leurs graphiques.'],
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
  const hdr=[{v:'Code',s:2},{v:'Libellé',s:2},{v:'Catégorie',s:2},...ags.map(n=>({v:n,s:2})),{v:'Total',s:2}];
  const blk=(t,titre)=>{const L=ord(t);if(!L.length)return;B.push([{v:titre,s:7},...Array(AN+3).fill({v:'',s:7})]);B.push(hdr);
    for(const it of L)B.push([{v:it.k,s:4},{v:it.lib,s:4},{v:it.fam,s:4},...it.v.map(x=>({v:R2(x),s:9})),{v:sum(it.v),s:10}]);
    const T=ags.map((_,i)=>R2(L.reduce((s,it)=>s+it.v[i],0)));B.push([{v:'Total '+titre.toLowerCase(),s:5},{v:'',s:5},{v:'',s:5},...T.map(x=>({v:x,s:10})),{v:sum(T),s:10}]);B.push([])};
  blk('c','Activités (nombre)');blk('a','Absences (jours)');blk('l','Lieux (jours)');
  if(M.cong){B.push([{v:'Congés (jours)',s:7},...Array(AN+3).fill({v:'',s:7})]);B.push(hdr);
    const row=(lab,f)=>{const v=M.cong.map(f);B.push([{v:lab,s:4},{v:'',s:4},{v:'',s:4},...v.map(x=>({v:R2(x),s:9})),{v:sum(v),s:10}])};
    row('Quota congés',c=>c.q);row('Congés pris',c=>c.cp);row('Congés planifiés',c=>c.cf);row('Congés restants',c=>c.q-c.cp-c.cf)}
  const sBil=sheet(B,{w:[18,38,24,...ags.map(()=>11),10],fr:[3,4]});
  /* ----- 3. Mensuel ----- */
  const Mn=[[{v:'Mensuel · '+M.periode,s:3}],[{v:'Activités en nombre ; absences et lieux en jours. Utilise les filtres de la ligne 4.',s:8}],[],[{v:'Mois',s:2},{v:'Type',s:2},{v:'Code',s:2},{v:'Libellé',s:2},{v:'Catégorie',s:2},...ags.map(n=>({v:n,s:2})),{v:'Total',s:2}]];
  for(const t of ['c','a','l'])for(const it of ord(t))for(let m=0;m<12;m++){const v=it.m[m];if(!v.some(x=>x))continue;Mn.push([{v:String(m+1).padStart(2,'0')+' - '+MOIS[m],s:4},{v:TYP[t],s:4},{v:it.k,s:4},{v:it.lib,s:4},{v:it.fam,s:4},...v.map(x=>({v:R2(x),s:9})),{v:sum(v),s:10}])}
  const sMen=sheet(Mn,{w:[15,10,18,36,24,...ags.map(()=>11),10],fr:[5,4],af:`A4:${col(5+AN)}${Math.max(Mn.length,5)}`});
  /* ----- 4. Données (table) ----- */
  const DH=['Date','Mois','Semaine','Jour','Moment','Agent','Type','Catégorie','Code','Libellé','Valeur','Unité','Info'];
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
  const fams=[...new Set(ord('c').map(x=>x.fam||'(sans catégorie)'))],lie=ord('l');
  const fm=fams.map(f=>Array.from({length:12},(_,m)=>R2([...items.values()].filter(x=>x.t==='c'&&(x.fam||'(sans catégorie)')===f).reduce((s,x)=>s+sum(x.m[m]),0))));
  const lm=lie.map(it=>Array.from({length:12},(_,m)=>sum(it.m[m])));
  const G=[[{v:'Graphiques · '+M.periode,s:3}],[],[{v:'Activités par catégorie et par mois (nombre)',s:11}],[{v:'Catégorie',s:2},...MC.map(m=>({v:m,s:2})),{v:'Total',s:2}]];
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
  const charts=[];if(fams.length)charts.push([chart('Activités par catégorie et par mois',g1,g1e,4,true),g1e,g1e+18]);if(lie.length)charts.push([chart('Lieux par mois (jours)',g2,g2e,g2-1,true),g2e,g2e+18]);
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
  const fams=(cfg.familles||[]).filter(f=>f.grp!=='A');
  const FR=fams.map(f=>{const p=act.filter(e=>e.fam===f.nom),done=p.filter(e=>e.d<=TODAY).length,ob=objOf(f)||null,n=p.length,k=objEtat(n,done,ob,y+'-12-31'<TODAY);return `<tr><td>${esc(f.nom)}</td><td class="n">${done}</td><td class="n">${n-done}</td><td class="n"><b>${n}</b></td><td class="n">${ob??'—'}</td><td class="n">${ob?Math.round(100*n/ob)+' %':'—'}</td><td>${k?`<span class="pace ${k.cl}">${k.t}</span>`:'—'}</td></tr>`}).join('');
  const CR=L.map(a=>{const c=congOf(a.id),q=quotaOf(a)||0,rest=q-c.cp-c.cf;return `<tr><td>${esc(a.nom)}</td><td class="n">${nf(q)}</td><td class="n">${nf(c.cp)}</td><td class="n">${nf(c.cf)}</td><td class="n"><b>${nf(rest)}</b></td><td>${rest<0?'<span class="pace p-late">dépassé</span>':q&&rest>10&&TODAY>y+'-10-01'?'<span class="pace p-low">à planifier</span>':''}</td></tr>`}).join('');
  const R=tadRule(),mons=[];for(let s=monday(y+'-01-04');s<=y+'-12-31';s=addD(s,7))mons.push(s);
  const TR=L.map(a=>{let tot=0,past=0;for(let s=y+'-01-01';s<=y+'-12-31';s=addD(s,1))if(isWork(s))for(const dj of ['M','A']){const v=tadHalf(a,s,dj);tot+=v;if(s<=TODAY)past+=v}
    const over=R.w?mons.filter(m=>tadWeek(a,m)>R.w).length:0,overM=R.m?[...Array(12)].filter((_,i)=>tadMonth(a,+y,i+1)>R.m).length:0;
    return `<tr><td>${esc(a.nom)}</td><td class="n">${nf(past)}</td><td class="n">${nf(tot-past)}</td><td class="n">${nf(tot)}</td>${R.w?`<td class="n">${over||''}</td>`:''}${R.m?`<td class="n">${overM||''}</td>`:''}</tr>`}).join('');
  const logo=document.querySelector('.sbrand img')?.src||'';
  let el=document.getElementById('prRep');if(!el){el=document.createElement('div');el.id='prRep';document.body.append(el)}
  el.innerHTML=`<header class="rph">${logo?`<img src="${logo}" alt="">`:''}<div><div class="rpt1">Planning d'équipe · synthèse ${y}</div><p>Cité des Métiers de Charleroi · édité le ${fmt(TODAY,{day:'numeric',month:'long',year:'numeric'})} · ${L.length} agents</p></div></header>
  <h2>Objectifs par catégorie</h2><p class="rpn">Activités en nombre. Total planifié = réalisé + encore prévu. Le pourcentage compare ce total à l’objectif de l’année.${fams.some(f=>objOf(f))?'':' Aucun objectif encodé.'}</p>
  <table class="rpt"><thead><tr><th>Catégorie</th><th>Réalisé</th><th>Encore prévu</th><th>Total planifié</th><th>Objectif</th><th>% objectif</th><th>Pour atteindre l’objectif</th></tr></thead><tbody>${FR}</tbody></table>
  ${(()=>{const MC=['janv','févr','mars','avr','mai','juin','juil','août','sept','oct','nov','déc'];let h='';for(const f of fams){const C=(cfg.codes||[]).filter(c=>c.fam===f.nom&&isSuivi(c.code));const rows=C.map(c=>{const m=[...Array(12)].map((_,i)=>E.filter(e=>e.code===c.code&&e.m===i+1).length),tt=m.reduce((x,z)=>x+z,0);return {c,m,tt}}).filter(x=>x.tt);if(!rows.length)continue;const sm=[...Array(12)].map((_,i)=>rows.reduce((s,x)=>s+x.m[i],0)),st=sm.reduce((x,z)=>x+z,0);
    h+=`<h3>${esc(f.nom)}</h3><table class="rpt rpa"><thead><tr><th>Code</th><th>Libellé</th>${MC.map(x=>`<th class="n">${x}</th>`).join('')}<th class="n">Total</th><th class="n">Objectif</th><th class="n">%</th></tr></thead><tbody>${rows.map(({c,m,tt})=>`<tr><td><b>${esc(c.code)}</b></td><td>${esc(c.lib||'')}</td>${m.map(v=>`<td class="n">${v||'<span class="z">0</span>'}</td>`).join('')}<td class="n"><b>${tt}</b></td><td class="n">${objOf(c)||'—'}</td><td class="n">${objOf(c)?Math.round(100*tt/objOf(c))+' %':'—'}</td></tr>`).join('')}<tr class="tot"><td colspan="2"><b>Total ${esc(f.nom)}</b></td>${sm.map(v=>`<td class="n"><b>${v}</b></td>`).join('')}<td class="n"><b>${st}</b></td><td class="n">${objOf(f)||'—'}</td><td class="n">${objOf(f)?Math.round(100*st/objOf(f))+' %':'—'}</td></tr></tbody></table>`}
    return h?`<section class="rpact"><h2>Résultats par activité</h2><p class="rpn">Nombre d'activités encodées par mois (codes suivis, réalisés et prévus), regroupées par catégorie.</p>${h}</section>`:''})()}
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
    if(e.abs){if(e.r===1)R.push({d:e.d,ag:nm,dj:e.dj,t:'a',k:e.code,lib:'Absence',fam:'Absences',v:.5,info:sansRdv(e.info)})}
    else{const i=info(e.code);R.push({d:e.d,ag:nm,dj:e.dj,t:'c',k:e.code,lib:i?.lib||'',fam:i?i.fam:'(code inconnu)',v:1,info:sansRdv(e.info)})}}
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
  return `<div class="regw"><label><span>Maximum d'absents <b>en même temps</b> (par demi-journée)</span><input type="number" min="0" max="50" data-rg="maxAbs" value="${g.maxAbs||''}" placeholder="aucun" ${dis}><small class="muted">Congés, récups, dispenses, maladies… (le temps partiel habituel n'est pas compté). Vide = pas de limite.</small></label>
  <label><span>Délai de prévenance : demander au moins</span><span><input type="number" min="0" max="90" data-rg="delai" value="${g.delai||''}" placeholder="0" ${dis}> jour(s) à l'avance</span><small class="muted">Pour les congés, récups et dispenses. Vide = pas de délai.</small></label>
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
function regWarn(r,forAgent){const g=REG(),W=[],T=DT[r.type];if(!T||T.k!=='a'&&T.k!=='inact'||r.type==='medical')return W;/* une maladie ne se prévoit pas : ni délai, ni période bloquée */const H=demHalf(r);
  if(T.k==='a'&&g.delai){const cr=(r.cree||new Date().toISOString()).slice(0,10);const lim2=addD(cr,g.delai);if(r.d1<lim2)W.push(`demandée moins de ${plur(g.delai,'jour','jours')} à l’avance (délai de prévenance)`)}
  if(T.k==='a')for(const b of (g.blocs||[]))if(b.du&&b.au&&r.d1<=b.au&&r.d2>=b.du)W.push(`tombe dans une période bloquée${b.nom?` : ${b.nom}`:''} (${fmt(b.du,{day:'numeric',month:'short'})} → ${fmt(b.au,{day:'numeric',month:'short'})})`);
  if(g.maxAbs){const over=[];for(const [s,dj] of H){let n=0;for(const a of agAt(s)){if(a.id===r.agent)continue;const v=eff(a.id,s,dj);if(v.ab&&!v.pI&&!isInact(v.x[0]?.code))n++}
      if(n+1>g.maxAbs)over.push([s,dj,n])}
    if(over.length)W.push(`${over.length} demi-journée(s) au-delà du maximum de ${g.maxAbs} absent(s) en même temps (ex. ${fmt(over[0][0],{weekday:'short',day:'numeric',month:'short'})} ${djT(over[0][1])} : déjà ${over[0][2]} absent(s))`)}
  return W}
/* ================= QUOI DE NEUF POUR TOI ================= */
const NW={list:null,loading:false,for:''};const seenK=()=>'cdm-vu-'+String(me.email||'').toLowerCase();
const seenGet=()=>{try{return localStorage.getItem(seenK())||''}catch{return ''}};
async function newsLoad(a){if(NW.loading||NW.for===a.id&&NW.list)return;NW.loading=true;NW.for=a.id;const since=seenGet()||new Date(Date.now()-14*864e5).toISOString(),L=[];
  if(!DEMok)await demLoad();for(const r of DEM)if(r.agent===a.id&&r.statut!=='attente'&&(r.maj||'')>=since&&String(r.par||'').toLowerCase()!==String(me.email||'').toLowerCase()&&r.decision?.mode!=='deja')
    {const ok=r.statut==='acceptee';L.push({at:r.maj,ok,t:`Ta demande « ${esc(DT[r.type]?.t.replace(/ \(.*$/,'').replace(/ en plus ou changée?$/,'')||r.type)} » est ${ok?'acceptée':'refusée'}`,sub:esc(dPer(r))+(r.motif?' · '+esc(r.motif):'')})}
  NW.list=L.sort((x,y)=>(y.at||'')<(x.at||'')?-1:1);NW.loading=false;if(route==='majournee')render(true);else if(route==='mapage')pgMaj();newsDot()}
const whoNm=e=>{e=String(e||'').toLowerCase();const a=(cfg?.agents||[]).find(x=>String(x.email||'').toLowerCase()===e);return a?a.nom:e.split('@')[0]||'?'};
function newsDot(){const a=document.querySelector('#nav a[data-sec="journee"]');if(!a)return;a.querySelector('.dbadge')?.remove();const n=NW.list?.length||0;if(n){const b=document.createElement('span');b.className='dbadge nwdot';b.textContent=n;b.title=n+' nouveauté(s)';a.append(b)}}
document.addEventListener('click',e=>{if(e.target.id!=='nwOk')return;try{localStorage.setItem(seenK(),new Date().toISOString())}catch{}NW.list=[];newsDot();render(true)});
/* ================= LA SEMAINE PROPOSÉE D'UN COUP : en pointillés dans la grille, rien n'est enregistré avant l'accord ================= */
const SP={w:'',M:new Map(),seed:0,bo:false,busy:false,vu:false,fait:null,vide:0,reste:0};
const spK=(ag,s,dj)=>ag+'|'+s+'|'+dj;
const spOn=()=>!!SP.w&&route==='equipe'&&ui.eq==='w'&&ui.week===SP.w;
const spJours=w=>[0,1,2,3,4].map(i=>addD(w,i)).filter(s=>s>=TODAY&&isWork(s));
/* l'habitude : ce que la personne fait d'ordinaire à ce moment de la semaine, sur les huit dernières semaines */
function spHab(a,s,dj,lieu,plein){const n={};let t=0;for(let i=1;i<=8;i++){const A=(getCell(a.id,addD(s,-7*i),dj)?.a||[]).map(x=>x?.[0]).filter(c=>c&&!info(c)?.abs);if(!A.length)continue;t++;for(const c of new Set(A))n[c]=(n[c]||0)+1}
  const L=Object.entries(n).filter(([c,k])=>k>=2&&k*3>=t&&CODE[c]&&!isOff(c)&&canDo(a.id,c,s)&&fits(c,lieu)&&!offH(c,dj)&&!plein(c)).sort((x,y)=>y[1]-x[1]);return L.length?{code:L[0][0],n:L[0][1]}:null}
function spCalc(){const M=SP.M=new Map(),D=spJours(SP.w),fin=D[D.length-1],pris=new Set(),L=canW?rgListe():[],T=L.filter(x=>x.t==='todo'&&x.rep);for(const x of T)pris.add(slot(x.rep,x.s,x.dj));
  const G=!SP.seed&&fin<=RG.fin?L.flatMap(x=>x.t==='trou'&&monday(x.s)===SP.w?[x.x]:x.t==='sem'&&x.w===SP.w?x.X:[]):gapProp(D,pris,{},T.map(x=>({s:x.s,dj:x.dj,code:x.o.t.code})),SP.seed);
  for(const g of G)if(g.rep){M.set(spK(g.rep,g.s,g.dj),{code:g.code,k:g.k,n:g.c?.q||0});pris.add(slot(g.rep,g.s,g.dj))}
  const K=covKeys();SP.vide=0;for(const s of D)for(const dj of ['M','A']){const n=covCount(s,dj);for(const [z,p] of M){const [,d,j]=z.split('|');if(d===s&&j===dj)for(const k of K)if(covTest(k)(p.code))n[k]++}
    const plein=c=>K.some(k=>covNeed(k,s,dj)&&covTest(k)(c)&&n[k]>=covNeed(k,s,dj));
    for(const a of agAt(s)){const e=eff(a.id,s,dj);if(e.ab||e.pI||e.x.length||pris.has(slot(a.id,s,dj))||demAtt(a.id,s,dj))continue;const h=spHab(a,s,dj,e.lieu,plein);let p=h&&{code:h.code,h:h.n};
      if(!p&&SP.bo){const C=gapCodes('cat:bo',dj).filter(c=>canDo(a.id,c,s)&&fits(c,e.lieu)),c=C.find(c=>/^back/i.test(c))||C[0];if(c)p={code:c,b:1}}
      if(!p){SP.vide++;continue}M.set(spK(a.id,s,dj),p);for(const k of K)if(covTest(k)(p.code))n[k]++}}}
/* le planning a bougé entre-temps : la proposition ne touche jamais à ce qui vient d'être encodé */
function spNet(){for(const [z] of SP.M){const [ag,s,dj]=z.split('|'),e=AG[ag]&&eff(ag,s,dj);if(!e||e.ab||e.pI||!e.x.every(x=>isBO(x.code)))SP.M.delete(z)}}
function semOpen(w,o={}){if(!canW)return;Object.assign(SP,{w,seed:0,bo:false,busy:false,fait:null});spCalc();document.getElementById('prepDlg')?.close();
  if(!SP.M.size&&!SP.vide){SP.w='';return flash('Rien à proposer : cette semaine est déjà remplie.')}
  ui.eq='w';ui.week=w;ui.wday=null;ui.sel=null;ui.grf=false;if(narrow()){const i=[0,1,2,3,4].find(i=>[...SP.M.keys()].some(z=>z.split('|')[1]===addD(w,i)));ui.wday=i??0}if(route==='equipe')render(true);else location.hash='equipe';scrollTo(0,0)}
/* écrire plusieurs activités d'un coup, en un seul retour en arrière possible */
async function spEcrit(L,e){const W=[],msg=[];for(const x of L){const v=AG[x.ag]&&eff(x.ag,x.s,x.dj);if(!v||v.ab||v.pI||!v.x.every(z=>isBO(z.code))||isBO(x.code)&&v.x.length)continue;const c=cellOf(x.ag,x.s,x.dj);c.a=isBO(x.code)?(c.a||[]).filter(z=>z?.[0]):[];c.a.push([x.code,'']);W.push({ag:x.ag,s:x.s,dj:x.dj,cell:c});msg.push({ag:x.ag,t:rgMsgT(x.s,x.dj,x.code)})}
  if(!W.length)throw new Error('le planning a changé, il n’y a plus rien à remplir');return rgDo({q:'',...e,n:W.length,t:e.t(W.length),msg},()=>demWrite(W))}
const spListe=()=>[...SP.M].map(([z,p])=>{const [ag,s,dj]=z.split('|');return {ag,s,dj,code:p.code}});
const spCase=(a,s,dj,e)=>{const p=SP.vu&&SP.M.get(spK(a.id,s,dj));return p?`<span class="chip spn" style="${bgs(p.code)}" title="${esc(`Proposition : ${p.code}, ${info(p.code)?.lib||''}`)}">${esc(p.code)}</span>${chips({...e,x:[]})}`:chips(e)};
/* le bandeau au-dessus de la grille */
function spBar(){if(!spOn())return '';const F=SP.fait,n=SP.M.size,dis=SP.busy?'disabled':'';if(F)return `<section class="rgh spb" role="status"><span class="spi">${svg(IC.check,24)}</span><div><h2>C’est enregistré</h2><p>${plur(F.n,'demi-journée remplie','demi-journées remplies')} dans la ${esc(wkNom(SP.w))}.</p></div><span class="spa"><button type="button" class="btn n" data-sp="annule" ${dis}>Annuler</button><button type="button" class="btn n" data-rzm="${esc(F.id)}">Prévenir</button>${canA&&cfg.publie&&cfg.publie<addD(SP.w,4)?'<button type="button" class="btn n" data-pubo>Publier</button>':''}<button type="button" class="btn w" data-sp="fin">Terminé</button></span></section>`;
  const I=covIssues(spJours(SP.w)),m=I.reduce((t,i)=>t+i.m-i.n,0),bo=SP.bo||SP.vide?`<label class="spk"><input type="checkbox" data-spbo ${SP.bo?'checked':''} ${dis}> ${SP.bo?'Le reste en back-office':`Mettre ${SP.vide>1?`les ${SP.vide} demi-journées restantes`:'la demi-journée restante'} en back-office`}</label>`:'';
  return `<section class="rgh spb" aria-label="Proposition"><div><h2>Proposition pour la ${esc(wkNom(SP.w))}</h2><p>${n?`${plur(n,'demi-journée remplie','demi-journées remplies')}, en pointillés`:'Rien à remplir d’office'}${covKeys().length?` · ${m?`${plur(m,'besoin reste','besoins restent')} sans personne de libre`:'tous les besoins sont couverts'}`:''}. Rien n’est encore enregistré.<span class="spx"> Touche une case pour changer la personne.</span></p>${bo}</div>
   <span class="spa"><button type="button" class="btn n" data-sp="fin" ${dis}>Fermer</button><button type="button" class="btn n" data-sp="autre" ${dis}>Autre proposition</button><button type="button" class="btn w" data-sp="tout" ${dis||!n?'disabled':''}>${SP.busy?'Enregistrement…':'Tout accepter'}</button></span></section>`}
const spBtn=()=>{const w=ui.week;if(!canW||spOn()||addD(w,4)<TODAY||!spJours(w).length)return '';return covIssues(spJours(w)).length||rgVides(w)?`<button type="button" class="btn sm pri" data-sem="${w}">Proposer la semaine</button>`:''};
/* une case proposée, dans le panneau de droite */
function spSelH(S,p){const a=AG[S.ag],i=info(p.code),t=usual(p.code,S.dj),e=eff(S.ag,S.s,S.dj),pris=new Set([...SP.M.keys()].map(z=>z.replaceAll('|',''))),L=p.k?gapRang(gapCands(S.s,S.dj,p.k,p.code).filter(c=>c.id!==S.ag),p.k,pris,{}).slice(0,5):[];
  return `<section class="esl"><header><small>${esc(capF(fmt(S.s,{weekday:'long',day:'numeric',month:'long'})))} · ${djT(S.dj)}</small><b>${esc(a.nom)}</b><span>Proposition, pas encore enregistrée</span></header><div class="esb"><div class="esa" style="${bgs(p.code)}"><small>${esc(p.code)}</small><b>${esc(i?.lib||p.code)}</b><small>${t?esc(hTxt(t)):'sans heure'}</small></div>
   <p class="esm"><small>Pourquoi</small>${esc(p.h?`Son habitude : ${p.h} fois sur les 8 dernières semaines`:p.b?'Demi-journée sans autre activité':p.m?'Ton choix':`Besoin à couvrir (${covWord(p.k)}) : ${p.n?p.n+' fois ce trimestre':'pas encore ce trimestre'}`)}${e.x.length?`. Remplace ${esc(e.x.map(x=>x.code).join(' + '))}`:''}</p>
   ${p.k?`<div class="spq"><small>Quelqu’un d’autre</small>${L.map(c=>`<button type="button" class="btn sm" data-sp="qui" data-ag="${esc(c.id)}">${av(c.id,'s')}<span>${esc(c.nom)}<small>${esc([c.bo?'en back-office':'libre',c.tad?'en télétravail':'',c.dem?'absence demandée':'',c.n+' × ce trimestre'].filter(Boolean).join(', '))}</small></span></button>`).join('')||'<p class="muted">Personne d’autre n’est libre à ce moment-là.</p>'}</div>`:''}
   <button type="button" class="btn pri" data-sp="un">${svg(IC.check,16)} Accepter celle-ci</button><button type="button" class="btn" data-sp="non">Retirer de la proposition</button></div></section>`}
document.addEventListener('click',async e=>{const q=e.target.closest('[data-sem]');if(q)return semOpen(q.dataset.sem);const b=e.target.closest('[data-sp]');if(!b||b.disabled||SP.busy)return;const k=b.dataset.sp,S=ui.sel,z=S&&spK(S.ag,S.s,S.dj),p=z&&SP.M.get(z),ferme=()=>document.getElementById('selDlg')?.close();
  if(k==='fin'){SP.w='';SP.fait=null;ferme();return render(true)}
  if(k==='autre'){SP.seed=(SP.seed+1)%4;const av=JSON.stringify(spListe());spCalc();ui.sel=null;render(true);return flash(JSON.stringify(spListe())===av?'Pas d’autre répartition possible cette semaine.':SP.seed?'Autre répartition des permanences.':'Retour à la première proposition.')}
  if(k==='non'&&p){SP.M.delete(z);SP.vide++;ferme();return render(true)}
  if(k==='qui'&&p){SP.M.delete(z);const n=spK(b.dataset.ag,S.s,S.dj),o=SP.M.get(n);SP.M.set(n,{...p,m:1});if(!o&&!eff(b.dataset.ag,S.s,S.dj).x.length)SP.vide--;if(!eff(S.ag,S.s,S.dj).x.length)SP.vide++;ui.sel={...S,ag:b.dataset.ag};ferme();render(true);return flash(`Proposition changée : ${AG[b.dataset.ag].nom}.`)}
  SP.busy=true;try{
    if(k==='un'&&p){ferme();await spEcrit([{ag:S.ag,s:S.s,dj:S.dj,code:p.code}],{q:rgJr(S.s,S.dj),code:p.code,t:()=>`confié à ${AG[S.ag].nom}`});SP.M.delete(z);flash('Enregistré.')}
    if(k==='tout'){render(true);const x=await spEcrit(spListe(),{q:capF(wkNom(SP.w)),t:n=>`${plur(n,'demi-journée remplie','demi-journées remplies')} d’un coup`});SP.fait={id:x.id,n:x.n};SP.M=new Map();ui.sel=null}
    if(k==='annule'&&SP.fait&&await rgAnnule(SP.fait.id)){SP.fait=null;SP.seed=0;build();spCalc()}
  }catch(x){flash('Pas enregistré : '+(x?.message||x),true)}SP.busy=false;render(true)});
document.addEventListener('change',e=>{if(e.target.matches?.('[data-spbo]')){SP.bo=e.target.checked;spCalc();render(true)}});

/* ================= À RÉGLER : une décision par ligne, la réponse déjà prête ================= */
const RG={v:0,done:[],busy:'',faire:'',L:[],ref:null,key:'',plus:new Set(),pct:0,dlg:null,vers:''};
/* ce qui vient d'être écrit, retenu pour pouvoir l'annuler : les demi-journées (avant, après) et l'état des demandes */
let REC=null;
async function rgDo(e,fn){const R=REC={C:[],D:[],B:[],fixe:false};let err=null;try{await fn()}catch(x){err=x}finally{if(REC===R)REC=null}
  if(R.C.length||R.D.length||R.B.length||!err){const x={...e,...R,id:'r'+Date.now()+Math.random().toString(36).slice(2,6)};if(err)x.t+=' (en partie)';RG.done.unshift(x);RG.v++;if(err)throw err;return x}
  RG.v++;throw err}
const rgCells=e=>{const M=new Map();for(const c of e.C){const k=docId(c.ag,c.ym)+c.k,o=M.get(k);if(o)o.now=c.now;else M.set(k,{...c})}return [...M.values()]};
async function rgAnnule(id){const e=RG.done.find(x=>x.id===id);if(!e||RG.busy)return false;const C=rgCells(e),D=new Map();for(const d of e.D)if(!D.has(d.r))D.set(d.r,d.prev);
  if(C.some(c=>JSON.stringify(plan.get(docId(c.ag,c.ym))?.cells?.[c.k]?.a||[])!==c.now)){flash('Le planning a changé entre-temps à cet endroit : corrige-le dans la grille.',true);return false}
  RG.busy=id;try{for(const [r,p] of D)await demUpd(r,{statut:p.statut,motif:p.motif||'',decision:p.decision||{}});
    const G=new Map();for(const c of C){const k=docId(c.ag,c.ym);if(!G.has(k))G.set(k,{ag:c.ag,ym:c.ym,p:{}});G.get(k).p[c.k]=c.prev}
    for(const g of G.values())await saveCells(g.ag,g.ym,g.p);if(e.B?.length)await covOkMaj(Object.assign({},...e.B.slice().reverse()));RG.done=RG.done.filter(x=>x!==e);flash('Annulé : tout est revenu comme avant.');return true}
  catch(x){flash('Annulation impossible : '+(x?.message||x),true);return false}finally{RG.busy='';RG.v++;if(route==='atraiter')render(true)}}

/* ---------- les propositions, calculées l'une après l'autre : personne deux fois au même moment, et les permanences bien partagées ---------- */
const slot=(id,s,dj)=>id+s+dj;
/* une absence demandée, pas encore acceptée : on ne compte pas sur cette personne si quelqu'un d'autre est libre */
const demAtt=(id,s,dj)=>DEM.some(r=>r.statut==='attente'&&r.agent===id&&r.d1<=s&&s<=r.d2&&(r.dj==='J'||r.dj===dj)&&['a','inact','c'].includes(DT[r.type]?.k));
/* d'abord les personnes disponibles, puis celle qui l'a le moins fait, propositions en cours comprises */
function gapRang(L,k,pris,plus){const p=plus?.[k]||{};return L.filter(c=>!pris.has(c.z)).map(c=>({...c,q:c.n+(p[c.id]||0)})).sort((x,y)=>x.dem-y.dem||x.trou-y.trou||x.bo-y.bo||x.q-y.q||x.load-y.load||x.nom.localeCompare(y.nom,'fr'))}
/* D = jours ; T = activités libérées qui vont être confiées : elles comblent déjà leur besoin */
function gapProp(D,pris,plus,T=[],alt=0){const aj={},K=covKeys(),out=[],I=covIssues(D).sort((x,y)=>x.s<y.s?-1:x.s>y.s?1:x.dj!==y.dj?(x.dj==='M'?-1:1):y.k.startsWith('code:')-x.k.startsWith('code:'));
  const add=(s,dj,c)=>{for(const k of K)if(covTest(k)(c))aj[s+dj+k]=(aj[s+dj+k]||0)+1};for(const t of T)add(t.s,t.dj,t.code);
  for(const i of I){for(let u=i.n+(aj[i.s+i.dj+i.k]||0),g=0;u<i.m&&g<9;u=i.n+(aj[i.s+i.dj+i.k]||0),g++){
      const C=gapCodes(i.k,i.dj);let code=C[0]||'',L=[];for(const c of C){const l=gapRang(gapCands(i.s,i.dj,i.k,c),i.k,pris,plus);if(l.length){code=c;L=l;break}}
      const eg=L.filter(z=>z.dem===L[0].dem&&z.trou===L[0].trou&&z.bo===L[0].bo).length,c=L[alt?alt%Math.min(eg,4)||0:0]||null;out.push({...i,u:g,code,rep:c?.id||'',c,L});
      if(!c){aj[i.s+i.dj+i.k]=(aj[i.s+i.dj+i.k]||0)+1;continue}
      pris.add(c.z);const p=plus[i.k]=plus[i.k]||{};p[c.id]=(p[c.id]||0)+1;add(i.s,i.dj,code)}}
  return out}
/* ce qu'une demande acceptée libère, avec un remplaçant proposé */
function rgLib(r,pris,plus){return demConf(r).map(t=>{const no=noRepl(t.code)||t.s<TODAY,k='code:'+t.code,L=no?[]:gapRang(gapCands(t.s,t.dj,k,t.code).filter(c=>c.id!==r.agent),k,pris,plus),c=L[0];
  if(c){pris.add(c.z);const p=plus[k]=plus[k]||{};p[c.id]=(p[c.id]||0)+1}return {...t,no,rep:c?.id||'',L}})}
/* télétravail demandé : si l'ajouter dépasse le maximum, l'échange avec le jour habituel de la même semaine */
function rgOpt(r){const T=DT[r.type];if(T.k!=='tad')return {};const R=tadRule(),a=AG[r.agent],H=demHalf(r),W=[...new Set(H.map(x=>monday(x[0])))];
  if(W.length!==1||!R.w||tadWeek(a,W[0])+H.length*.5<=R.w)return {};const by=new Map();for(const [s,dj] of demHab(r)){if(!by.has(s))by.set(s,[]);by.get(s).push([s,dj])}
  const L=[...by].find(([,l])=>l.length===H.length);return L?{swap:L[1],sw:L[0]}:{}}
/* l'ensemble : les activités libérées, puis les trous, puis les demandes comme si on les acceptait */
function rgListe(){const key=[TODAY,RG.v,DEM.length].join();if(RG.busy||RG.faire||RG.ref===ENTY&&RG.key===key)return RG.L;const L=[],pris=new Set(),plus={},val=isVal();
  const D=workFrom(TODAY,15),fin=D[D.length-1]||TODAY,T=val?todoPlan(pris):[],vieux=T.filter(o=>o.t.s<TODAY),sans=new Map();
  if(vieux.length)L.push({g:'d',t:'vieux',id:'vieux',O:vieux,ok:true});
  for(const o of T){if(o.t.s<TODAY)continue;if(noRepl(o.t.code)){if(!sans.has(o.r))sans.set(o.r,[]);sans.get(o.r).push(o);continue}L.push({g:o.t.s,t:'todo',id:'t|'+o.k,s:o.t.s,dj:o.t.dj,o,rep:o.rep,c:o.L.find(c=>c.id===o.rep),ok:!!o.rep})}
  for(const [r,O] of sans)L.push({g:O[0].t.s,t:'sans',id:'s|'+r.id,s:O[0].t.s,dj:O[0].t.dj,r,O,ok:true});
  const G=gapProp(D,pris,plus,T.filter(o=>o.t.s>=TODAY&&o.rep).map(o=>({s:o.t.s,dj:o.t.dj,code:o.t.code}))),wk=new Map();
  for(const x of G){const w=x.s===TODAY?'':monday(x.s);if(!wk.has(w))wk.set(w,[]);wk.get(w).push(x)}
  /* une semaine presque vide ne fait pas trente lignes : une seule, avec sa proposition complète */
  for(const [w,X] of wk)if(w&&(w===monday(TODAY)?X.length>8:X.length>4))L.push({g:X[0].s,t:'sem',id:'w|'+w,s:X[0].s,dj:'M',w,X,ok:X.some(z=>z.rep)});else for(const x of X)L.push({g:x.s,t:'trou',id:['g',x.s,x.dj,x.k,x.u].join('|'),s:x.s,dj:x.dj,x,rep:x.rep,c:x.c,ok:!!x.rep});
  if(val){const P=DEM.filter(r=>r.statut==='attente').sort((x,y)=>x.d1<y.d1?-1:x.d1>y.d1?1:0),deja=P.filter(demDone);
    if(deja.length)L.push({g:'d',t:'deja',id:'deja',R:deja,ok:true});
    for(const r of P){if(deja.includes(r))continue;const F=['a','inact','c'].includes(DT[r.type]?.k)?rgLib(r,pris,plus):[],o=rgOpt(r),man=F.filter(f=>!f.no&&!f.rep),W=demWarn(r,F,!!o.swap);
      L.push({g:'d',t:'dem',id:'d|'+r.id,s:r.d1,r,F,o,man,W,ok:!man.length&&!W.length})}}
  Object.assign(RG,{L,ref:ENTY,key,D,fin});return L}
/* la même personne sur une ligne : pourquoi elle */
const rgPq=(c,k)=>c?[c.bo?c.trou?'quitte le back-office, qui serait alors à découvert':'en back-office':'libre',c.tad?'en télétravail':'',c.dem?'a demandé une absence ce jour-là':'',c.q?`${c.q} fois ce trimestre`:'pas encore ce trimestre'].filter(Boolean).join(', '):'';
const rgJr=(s,dj,l)=>`${jUn(fmt(s,l?{weekday:'long',day:'numeric',month:'long'}:{weekday:'short',day:'numeric',month:'short'}))}${dj?(l?', ':' ')+djT(dj):''}`;
const DTQ={conge:'un congé',recup:'une récup',dispense:'une dispense',medical:'une absence pour maladie',formation:'une formation',tad:'un télétravail',inact:'une inactivité'};
const rgQui=r=>AG[r.agent]?.nom||'?';
const rgMsgT=(s,dj,code,de)=>`${rgJr(s,dj,1)} : ${covWord('code:'+code)}${info(code)?.lib&&info(code).lib!==code?` (${info(code).lib})`:''}${usual(code,dj)?', '+hTxt(usual(code,dj)):''}${de?`, à la place de ${pren(AG[de])}`:''}`;
/* agir : chaque réponse est retenue dans « Déjà réglé », avec de quoi l'annuler et prévenir */
async function gapPose(id,s,dj,code){const c=cellOf(id,s,dj);c.a=(c.a||[]).filter(x=>x?.[0]);if(!isBO(code)&&c.a.every(x=>isBO(x[0])))c.a=[];if(c.a.length>=4)throw new Error('cette demi-journée a déjà 4 activités');c.a.push([code,'']);await saveCells(id,s.slice(0,7),{[s.slice(8)+dj]:c})}
async function rgFait(x){const enl=async(r,I)=>demUpd(r,{decision:{...r.decision,todo:(r.decision?.todo||[]).filter((_,j)=>!I.includes(j))}});
  if(x.t==='trou'){const e=eff(x.rep,x.s,x.dj);if(e.ab||e.pI||!e.x.every(z=>isBO(z.code)))throw new Error(`${AG[x.rep]?.nom} n’est plus libre à ce moment-là`);
    return rgDo({q:rgJr(x.s,x.dj),code:x.x.code,t:`confié à ${AG[x.rep].nom}`,msg:[{ag:x.rep,t:rgMsgT(x.s,x.dj,x.x.code)}]},()=>gapPose(x.rep,x.s,x.dj,x.x.code))}
  if(x.t==='sem')return spEcrit(x.X.filter(z=>z.rep).map(z=>({ag:z.rep,s:z.s,dj:z.dj,code:z.code})),{q:capF(wkNom(x.w)),t:n=>plur(n,'besoin confié','besoins confiés')});
  if(x.t==='todo'){const {r,i,t}=x.o;return rgDo({q:rgJr(t.s,t.dj),code:t.code,t:`confié à ${AG[x.rep].nom}`,msg:[{ag:x.rep,t:rgMsgT(t.s,t.dj,t.code,t.ag)}]},async()=>{await todoPut({...x.o,rep:x.rep});await enl(r,[i])})}
  if(x.t==='sans'||x.t==='vieux')return rgDo({q:x.t==='sans'?rgJr(x.s):'',t:`${etL([...new Set(x.O.map(o=>o.t.code))])} : ${x.O.length>1?'retirées':'retirée'} de la liste`,msg:[]},async()=>{for(const r of new Set(x.O.map(o=>o.r)))await enl(r,x.O.filter(o=>o.r===r).map(o=>o.i))});
  if(x.t==='deja')return rgDo({q:'',t:plur(x.R.length,'demande marquée acceptée','demandes marquées acceptées'),msg:[]},async()=>{for(const r of x.R)await demUpd(r,{statut:'acceptee',decision:{par:me.email,at:new Date().toISOString(),mode:'deja'}})});
  if(x.t==='dem')return rgAcc(x.r,x.o,x.F)}
/* accepter une demande et confier tout de suite ce qu'elle libère ; F = [{s,dj,code,rep,no}] */
async function demConfie(r,todo,F){const reste=[],N=F.slice();for(const t of todo){const i=N.findIndex(f=>f.s===t.s&&f.dj===t.dj&&f.code===t.code),f=i<0?null:N.splice(i,1)[0];if(f?.rep)await demAddAct(f.rep,t.s,t.dj,t.code,t.info,t.h);else if(!f||!f.no)reste.push(t)}
  await demUpd(r,{decision:{...r.decision,todo:reste}});return reste}
const rgAccE=(r,F)=>({q:dPer(r),t:`${rgQui(r)} : ${dqNom(r.type).toLowerCase()} accepté${/^(conge|tad|echange)$/.test(r.type)?'':'e'}`.replace('maladie acceptée','maladie notée'),msg:[{ag:r.agent,t:`ta demande (${demNom(r)}) est acceptée.`,d:1},...(r.type==='echange'?[{ag:echOf(r).ag2,t:`l’échange avec ${pren(AG[r.agent])} est accepté : ${echMsg(r)}`,d:1}]:F.filter(f=>f.rep).map(f=>({ag:f.rep,t:rgMsgT(f.s,f.dj,f.code,r.agent)})))]});
const echMsg=r=>{const e=echOf(r);return `${e.c1} ${rgJr(r.d1,r.dj)}${e.c2?` contre ${e.c2} ${rgJr(e.s2,e.dj2)}`:''}.`};
const rgAcc=(r,o,F)=>rgDo(rgAccE(r,F),async()=>{const todo=await demAccept(r,o||{});if(todo.length)await demConfie(r,todo,F)});
/* une seule fenêtre pour regarder une ligne de plus près */
function rgVoir(id,ref){const x=rgListe().find(x=>x.id===id);if(!x)return;RG.dlg={id,ref};
  if(x.t==='trou'){GL.reg=rgListe().filter(z=>z.t==='trou').map(z=>z.x);return gapOpen(x.x,GL.reg)}
  if(x.t==='sem')return semOpen(x.w);rgDlgMaj()}
function rgDlgMaj(){const d=RG.dlg;if(!d)return;const x=rgListe().find(x=>x.id===d.id);if(!x){document.getElementById('rgDlg')?.close();return}
  if(x.t==='dem'){const c=dlg('rgDlg',`Demande ${deN(rgQui(x.r))}`,demCard(x.r,x.F,x.o),700);if(d.ref){d.ref=0;const f=c.querySelector('.dref');f.hidden=false;f.querySelector('input').focus()}return}
  if(x.t==='todo')return dlg('rgDlg','Activité à confier',`<ul class="dtodos">${demTodoHtml(x.o)}</ul><p class="muted rgn">« Déplacer » la garde pour la même personne à un autre moment ; « Supprimer » veut dire qu’elle n’aura pas lieu.</p>`,640);
  if(x.O)return dlg('rgDlg','Activités sans remplaçant',`<ul class="dtodos">${x.O.map(demTodoHtml).join('')}</ul>`,700);
  if(x.R)dlg('rgDlg','Déjà dans le planning',`<p class="muted">Ces demandes attendent encore une réponse, mais l’absence est déjà encodée. Les marquer acceptées ne change rien au planning.</p><ul class="ddl">${x.R.map(r=>`<li><b>${esc(rgQui(r))}</b> · ${esc(dqNom(r.type))} · ${esc(dPer(r))}</li>`).join('')}</ul>`,560)}
/* prévenir : un message par personne, qui reprend tout ce qui a été réglé pour elle */
function rgMsgs(id){const M=new Map();for(const e of RG.done.slice().reverse())if(id?e.id===id:!e.dit)for(const m of e.msg||[]){if(!AG[m.ag]||AG[m.ag]===myAgent()&&!id)continue;if(!M.has(m.ag))M.set(m.ag,[]);M.get(m.ag).push(m)}
  return [...M].map(([ag,L])=>{const A=L.filter(m=>m.d).map(m=>capF(m.t)),C=L.filter(m=>!m.d).map(m=>m.t);return {ag,t:msgTexte(pren(AG[ag]),[...A,C.length===1&&!A.length?`petit changement : ${C[0]}.`:C.length?`${A.length?'Il y a aussi':'voici'} ${C.length>1?'des changements':'un changement'} pour toi :\n${C.map(c=>'• '+capF(c)).join('\n')}`:''].filter(Boolean).join('\n\n')+(C.length?'\n\nMerci !':''))}})}
function rgPrev(id){const L=rgMsgs(id);RG.mots=L;RG.motsDe=id||'';RG.copie=RG.copie||new Set();if(!L.length)return flash('Personne à prévenir.');
  dlg('rgMsgDlg',L.length>1?`Prévenir ${L.length} collègues`:`Prévenir ${AG[L[0].ag].nom}`,`<p class="muted">${L.length>1?'Un message par personne, avec tout ce qui la concerne.':'Le message est prêt.'} Tu peux le modifier avant de le copier.</p>${L.map((m,i)=>`<section class="rgp">${av(m.ag)}<label><b>${esc(AG[m.ag].nom)}</b><textarea rows="${Math.min(12,m.t.split('\n').length+1)}" data-rzmt="${i}">${esc(m.t)}</textarea></label><button type="button" class="btn sm" data-rzmc="${i}">${svg(IC.copy,15)} Copier</button></section>`).join('')}<div class="mdf"><button type="button" class="btn" data-mdx>Fermer</button></div>`,620)}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-rzmc]');if(!b)return;const t=document.querySelector(`[data-rzmt="${b.dataset.rzmc}"]`);if(!await copier(t.value))return;b.innerHTML=svg(IC.check,15)+' Copié';b.classList.add('ok');
  const ag=RG.mots[+b.dataset.rzmc].ag;RG.copie.add(ag);for(const x of RG.done)if((!RG.motsDe||x.id===RG.motsDe)&&(x.msg||[]).every(m=>RG.copie.has(m.ag)||!AG[m.ag]||AG[m.ag]===myAgent()))x.dit=true;if(route==='atraiter')body()});

/* ---------- la page ---------- */
const rgAcs=(id,L)=>`<span class="rgb">${L.filter(Boolean).map(([k,t,c,l])=>`<button type="button" class="btn ${c||''}" data-rz="${k}" data-id="${esc(id)}" ${RG.busy||RG.faire?'disabled':''}${l?` aria-label="${esc(l)}"`:''}>${esc(t)}</button>`).join('')}</span>`;
const rgCh=c=>`<span class="chip" style="${bgs(c)}">${esc(c)}</span>`;
function rgLigne(x){const auj=x.s===TODAY,q=x.t==='dem'||!x.s?'':x.t==='sem'?`<b>Semaine</b><small>du ${esc(jUn(fmt(x.w,{day:'numeric',month:'long'})))}</small>`:`<b>${auj?capF(djT(x.dj)):esc(capF(fmt(x.s,{weekday:'short',day:'numeric'})))}</b><small>${auj?esc(usual(x.x?.code||x.o?.t.code,x.dj)?hTxt(usual(x.x?.code||x.o?.t.code,x.dj)):''):x.t==='sans'&&x.O.length>1?esc(fmt(x.s,{month:'long'})):djT(x.dj)}</small>`;
  let ic=x.dj&&x.t!=='sem'?dji(x.dj,18):svg(IC.cal,18),h='',s='',b=[],cl='';const w=x.x&&covWord(x.x.k),nom=x.rep&&AG[x.rep]?.nom;
  if(x.t==='trou'){cl=x.x.n?'mid':'ko';h=`${x.x.code&&covWord(x.x.k)!==x.x.code?rgCh(x.x.code)+' ':''}${esc(capF(w))} : ${x.x.n||x.x.u?'il manque une personne':'personne de prévu'}`;s=nom?`<b>${esc(nom)}</b> : ${esc(rgPq(x.c,x.x.k))}`:'Personne n’est libre : à voir ensemble';
    b=nom?[['ok','Confier à '+nom,'pri',`Confier ${w} à ${nom}, ${rgJr(x.s,x.dj,1)}`],['voir','Autre','',`Choisir quelqu’un d’autre pour ${w}, ${rgJr(x.s,x.dj,1)}`]]:[['voir','Chercher une solution','']];b.push(['bon','C’est bon ainsi','',`C’est bon ainsi, ${rgJr(x.s,x.dj,1)}. ${covBonT(x.x.k,rgBonN(x))}`])}
  else if(x.t==='todo'){const t=x.o.t;cl='mid';h=`${rgCh(t.code)} à confier, prévu pour ${esc(AG[t.ag]?.nom||'?')}`;s=nom?`<b>${esc(nom)}</b> : ${esc(x.c?rgPq(x.c):'ton choix')}`:'Personne n’est libre : déplacer ou supprimer';
    b=nom?[['ok','Confier à '+nom,'pri',`Confier ${t.code} à ${nom}, ${rgJr(t.s,t.dj,1)}`],['voir','Autre','',`Une autre solution pour ${t.code}, ${rgJr(t.s,t.dj,1)}`]]:[['voir','Chercher une solution','']]}
  else if(x.t==='sans'){h=`${[...new Set(x.O.map(o=>o.t.code))].map(rgCh).join(' ')} ${x.O.length>1?'prévus':'prévu'} pour ${esc(AG[x.O[0].t.ag]?.nom||'?')}`;s='Pas de remplaçant nécessaire pour ce genre d’activité';b=[['ok','Ne pas remplacer','pri'],['voir','Voir','']]}
  else if(x.t==='vieux'){h=`${plur(x.O.length,'activité à confier','activités à confier')}, mais la date est passée`;s=esc(x.O.slice(0,4).map(o=>`${o.t.code} ${rgJr(o.t.s,o.t.dj)}`).join(' · '))+(x.O.length>4?' …':'');b=[['ok','Retirer de la liste','pri'],['voir','Voir','']]}
  else if(x.t==='sem'){cl='ko';const n=x.X.length,m=x.X.filter(z=>z.rep).length;h=`${n} besoins à couvrir`;s=m===n?'Une proposition complète est prête':m?`Une proposition est prête pour ${m} d’entre eux`:'Personne n’est libre : à voir ensemble';b=[['voir','Voir la proposition','pri'],m&&['ok',m===n?`Confier les ${n}`:`En confier ${m}`,'']]}
  else if(x.t==='deja'){h=x.R.length>1?`${x.R.length} demandes sont déjà dans le planning`:`La demande ${esc(deN(rgQui(x.R[0])))} est déjà dans le planning`;s=esc(etL([...new Set(x.R.map(rgQui))].slice(0,6)));b=[['ok',x.R.length>1?'Les marquer acceptées':'La marquer acceptée','pri'],['voir','Voir','']]}
  else{const r=x.r,F=x.F.filter(f=>f.rep),P=[...new Set(F.map(f=>AG[f.rep].nom))],no=x.F.filter(f=>f.no),ech=r.type==='echange';
    ic=av(r.agent);cl=x.W.length||x.man.length?'mid':'';h=ech?`Échange entre ${esc(rgQui(r))} et ${esc(AG[echOf(r).ag2]?.nom||'?')}`:`${esc(rgQui(r))} demande ${DTQ[r.type]||esc(dqNom(r.type).toLowerCase())}`;
    const S=[];if(ech)S.push(echTxt(r).replace(/<\/?b>/g,''));if(r.note)S.push(`« ${esc(r.note)} »`);if(x.o.swap)S.push(`à la place du ${esc(fmt(x.o.sw,{weekday:'long',day:'numeric'}))}, pour rester dans le maximum`);
    if(F.length)S.push(F.length<3?F.map(f=>`${esc(f.code)} ${esc(rgJr(f.s,f.dj))} → <b>${esc(AG[f.rep].nom)}</b>`).join(', '):`${F.length} activités reprises par <b>${esc(etL(P))}</b>`);
    if(no.length&&!F.length&&!x.man.length)S.push('rien à remplacer');if(!x.F.length&&!ech&&!x.W.length)S.push('aucun effet sur l’équipe');
    s=S.join(' · ')+(x.man.length?`<em>Personne de libre pour ${esc(etL(x.man.slice(0,3).map(f=>`${f.code} ${rgJr(f.s,f.dj)}`)))}${x.man.length>3?` et ${plur(x.man.length-3,'autre','autres')}`:''}</em>`:'')+x.W.slice(0,2).map(w=>`<em>${esc(capF(w))}</em>`).join('')+(x.W.length>2?`<em>… et ${plur(x.W.length-2,'autre remarque','autres remarques')}</em>`:'');
    b=[['ok',F.length?'Accepter et remplacer':'Accepter',x.ok?'pri':'',`Accepter la demande ${deN(rgQui(r))}`],['voir','Voir','',`Voir la demande ${deN(rgQui(r))}`],['non','Refuser','',`Refuser la demande ${deN(rgQui(r))}`]];
    return `<li class="rgl dem ${cl}" data-l="${esc(x.id)}"><span class="rgq">${ic}<span><b>${esc(rgDate(r))}</b><small>${r.dj==='J'?(()=>{const n=demHalf(r).length/2;return plur(n,'jour','jours').replace('0,5','½')})():djT(r.dj)}</small></span></span><span class="rgt"><b>${h}</b><small>${s}</small></span>${rgAcs(x.id,b)}</li>`}
  return `<li class="rgl ${x.t} ${cl}" data-l="${esc(x.id)}"><span class="rgq">${ic}<span>${q||'<b>Déjà fait</b>'}</span></span><span class="rgt"><b>${h}</b><small>${s}</small></span>${rgAcs(x.id,b)}</li>`}
const rgDate=r=>{const o={day:'numeric',month:'short'};return r.d1===r.d2?capF(jUn(fmt(r.d1,{weekday:'short',...o}))):`${jUn(fmt(r.d1,r.d1.slice(0,7)===r.d2.slice(0,7)?{day:'numeric'}:o))} → ${jUn(fmt(r.d2,o))}`};
const rgFini=e=>`<li class="rgl ok"><span class="rgq">${svg(IC.check,18)}<span><b>${esc(capF(e.q||'Réglé'))}</b></span></span><span class="rgt"><b>${e.code?rgCh(e.code)+' ':''}${esc(e.t)}</b>${e.dit?'<small>Message copié</small>':''}</span><span class="rgb">${(e.msg||[]).length?`<button type="button" class="btn" data-rzm="${esc(e.id)}">Prévenir</button>`:''}${e.fixe?'':`<button type="button" class="btn" data-rzu="${esc(e.id)}" ${RG.busy||RG.faire?'disabled':''}>Annuler</button>`}</span></li>`;
/* la semaine en un coup d'œil : ce qui manque, demi-journée par demi-journée */
function rgSem(w){const D=[0,1,2,3,4].map(i=>addD(w,i)),n=covKeys().length;if(!n)return `<p class="muted">Aucun besoin n’est réglé : Paramètres → Couverture des besoins.</p>`;const I=covIssues(D);
  return `<div class="rgs"><span></span><span>Matin</span><span>Après-midi</span>${D.map(s=>`<span class="${s===TODAY?'auj':''}">${esc(fmt(s,{weekday:'short',day:'numeric'}))}</span>${!isWork(s)?`<i class="fer">${esc(FER[s]||'Fermé')}</i>`:['M','A'].map(dj=>{const L=I.filter(i=>i.s===s&&i.dj===dj),m=L.reduce((t,i)=>t+i.m-i.n,0),z=L.filter(i=>!i.n).length,t=L.map(i=>`${covLab(i.k)} ${i.n}/${i.m}`).join(', ');
    if(!m){const B=covKeys().filter(k=>covOkAt(k,s,dj)!=null);return B.length?`<i class="ok" title="${esc(B.map(k=>covBonT(k,covOkAt(k,s,dj))).join(' · '))}">bon ainsi</i>`:'<i class="ok">complet</i>'}
    return s<TODAY||!canW?`<i class="${z?'ko':'mid'}" title="${esc(t)}">manque ${m}</i>`:`<button type="button" class="${z?'ko':'mid'}" title="${esc(t)}" aria-label="${esc(`${rgJr(s,dj,1)} : il manque ${plur(m,'personne','personnes')} (${t})`)}" ${gapAttr(L.slice().sort((x,y)=>x.n-y.n)[0],'reg')}>manque ${m}</button>`}).join('')}`).join('')}</div>`}
const rgVides=w=>[0,1,2,3,4].map(i=>addD(w,i)).filter(s=>s>=TODAY&&isWork(s)).reduce((n,s)=>n+['M','A'].reduce((m,dj)=>m+agAt(s).filter(a=>{const v=eff(a.id,s,dj);return !v.ab&&!v.pI&&!v.x.length}).length,0),0);
/* pas des décisions, mais bon à savoir */
function rgOeil(D){const R=tadRule(),y=yNow(),tad=[],cong=[y,y+1].flatMap(k=>agSur(k).map(a=>{const c=congOf(a.id,k),q=quotaOf(a,k)||0,rest=q-c.cp-c.cf;return {a,k,rest,st:rest<0?'dépassé':k===y&&q&&rest>10&&TODAY>y+'-10-01'?'à planifier':''}})).filter(x=>x.st);
  if(R.w)for(const m of new Set(D.map(monday)))for(const a of agents(false,m,addD(m,4))){const n=tadWeek(a,m);if(n>R.w)tad.push(`<li><b>${esc(a.nom)}</b> : ${nf(n)} j de télétravail la ${esc(wkNom(m))} (maximum ${nf(R.w)})</li>`)}
  const L=[...tad,...cong.map(x=>`<li><b>${esc(x.a.nom)}</b> : ${x.st==='dépassé'?`congés ${x.k} dépassés de ${nf(-x.rest)} j`:`encore ${nf(x.rest)} j de congé ${x.k} à planifier`}</li>`)];
  return L.length?`<details class="atfull" data-atk="oeil" ${ATO.has('oeil')?'open':''}><summary><h3>À garder à l’œil</h3><span class="muted atsum">${plur(L.length,'point','points')}, rien d’urgent</span></summary><ul class="rgo">${L.join('')}</ul><a class="btn sm" href="#bilan">Ouvrir le bilan</a></details>`:''}
V.atraiter=()=>{if(!canA)return '<div class="empty">Réservé aux administrateurs.</div>';if(!DEMok){demLoad().then(()=>render(true));return '<div class="empty">Chargement…</div>'}
  const L=rgListe(),D=RG.D||[],N=L.filter(x=>x.ok),fait=RG.done.length,tot=L.length+fait,ven=addD(monday(TODAY),4),pc=tot?fait/tot:1,C=201,pas=L.length-N.length;
  const G=[];const grp=(k,t,s,X)=>{if(X.length)G.push({k,t,s,X})};const dt=L.filter(x=>x.g!=='d').sort((x,y)=>x.s<y.s?-1:x.s>y.s?1:x.dj===y.dj?0:x.dj==='M'?-1:1);
  grp('auj','Aujourd’hui',capF(rgJr(TODAY,'',1)),dt.filter(x=>x.s===TODAY));grp('sem','Cette semaine','',dt.filter(x=>x.s>TODAY&&x.s<=ven));
  for(const w of new Set(dt.filter(x=>x.s>ven).map(x=>monday(x.s))))grp(w,capF(wkNom(w)),'',dt.filter(x=>x.s>ven&&monday(x.s)===w));
  const dem=L.filter(x=>x.g==='d');grp('dem','Demandes de l’équipe',!valList(cfg).length&&isVal()?'Tous les administrateurs peuvent répondre':'',dem);
  const ag=[...new Set(dem.filter(x=>x.r).map(x=>x.r.agent))],nx=(()=>{let w=addD(monday(TODAY),7),g=0;while(!workFrom(w,1)[0]||monday(workFrom(w,1)[0])!==w){w=addD(w,7);if(g++>5)break}return w})(),cw=isWork(TODAY)||workFrom(TODAY,1)[0]<=ven?monday(TODAY):nx,v=rgVides(nx),tn=covKeys().length?covIssues([0,1,2,3,4].map(i=>addD(nx,i))).reduce((n,i)=>n+i.m-i.n,0):0;
  GL.reg=L.filter(x=>x.t==='trou').map(x=>x.x);const der=RG.pct;RG.pct=pc;if(der!==pc)requestAnimationFrame(()=>requestAnimationFrame(()=>{const c=$('#rgR');if(c)c.style.strokeDasharray=`${(pc*C).toFixed(1)} 999`}));
  RG.grp={};for(const g of G){const B=rgGrp(g);if(B.length>1)RG.grp[g.k]={t:g.t,L:B}}
  const nb=covBons().length,msgs=rgMsgs().length,acc=(k,ti,sum,h)=>`<details class="atfull" data-atk="${k}" ${ATO.has(k)?'open':''}><summary><h3>${ti}</h3><span class="muted atsum">${sum}</span></summary>${ATO.has(k)?h():'<p class="muted">Chargement…</p>'}</details>`;
  const lim=(g,X)=>{const n=g.k==='dem'?12:10,F=g.k==='dem'&&DQ.ag?X.filter(x=>x.r?.agent===DQ.ag):X,T=RG.plus.has(g.k)?F:F.slice(0,n);return `<ul class="rgu">${T.map(rgLigne).join('')}</ul>${F.length>T.length?`<button type="button" class="btn sm rgplus" data-rzplus="${esc(g.k)}">Voir les ${F.length-T.length} autres</button>`:''}`};
  return `<div class="rgw"><div class="rgm"><section class="rgh${L.length?'':' fin'}" aria-label="Où en es-tu ?"><span class="rgr" aria-hidden="true"><svg viewBox="0 0 76 76" width="76" height="76"><circle cx="38" cy="38" r="32"/><circle cx="38" cy="38" r="32" id="rgR" transform="rotate(-90 38 38)" style="stroke-dasharray:${(der*C).toFixed(1)} 999"/></svg><b>${L.length?`${fait}/${tot}`:svg(IC.check,30)}</b></span>
   <div><h2 id="rgT" tabindex="-1" role="status">${L.length?`${fait?'Encore ':''}${plur(L.length,'décision','décisions')}${fait?'':' à prendre'}`:'Tout est réglé'}</h2><p>${L.length?`${N.length?`${N.length>1?`${N.length} réponses sont prêtes`:'Une réponse est prête'}${pas?`, ${pas>1?pas+' demandent':'une demande'} ton choix`:''}.`:'Regarde-les une par une.'} Ensuite, le planning est en ordre jusqu’au ${esc(rgJr(RG.fin,'',1))}.`:`Le planning est en ordre jusqu’au ${esc(rgJr(RG.fin,'',1))}.`}</p></div>
   ${N.length>1?`<button type="button" class="btn rgtout" data-rztout ${RG.busy||RG.faire?'disabled':''}>${RG.faire?esc(RG.faire):`Accepter les ${N.length} propositions`}</button>`:!L.length&&msgs?`<button type="button" class="btn rgtout" data-rzm="">Prévenir ${msgs>1?msgs+' collègues':'un collègue'}</button>`:''}</section>
  ${DEMerr&&DEMerr!=='nosql'?`<p class="note">Les demandes n’ont pas pu être lues : ${esc(DEMerr)}.</p>`:''}
  ${G.map(g=>`<section class="rgg" id="rg-${esc(g.k)}"><h3>${esc(g.t)}${g.s?` <small>${esc(g.s)}</small>`:''}${g.k==='dem'&&ag.length>3?`<select id="dqAg" aria-label="Montrer les demandes de"><option value="">Toute l’équipe</option>${ag.map(i=>AG[i]).filter(Boolean).sort((x,y)=>x.nom.localeCompare(y.nom,'fr')).map(a=>`<option value="${esc(a.id)}" ${DQ.ag===a.id?'selected':''}>${esc(a.nom)}</option>`).join('')}</select>`:''}${RG.grp[g.k]?`<button type="button" class="btn sm" data-rzg="${esc(g.k)}" ${RG.busy||RG.faire?'disabled':''} aria-label="Tout est bon ainsi : ${esc(g.t)}">Tout est bon ainsi</button>`:''}</h3>${lim(g,g.X)}</section>`).join('')}
  ${fait?`<section class="rgg" id="rg-fait"><h3>Déjà réglé${msgs&&L.length?` <button type="button" class="btn sm" data-rzm="">${svg(IC.mail,15)} Prévenir ${msgs>1?msgs+' collègues':'un collègue'}</button>`:''}</h3><ul class="rgu">${(RG.plus.has('fait')?RG.done:RG.done.slice(0,5)).map(rgFini).join('')}</ul>${fait>5&&!RG.plus.has('fait')?`<button type="button" class="btn sm rgplus" data-rzplus="fait">Voir les ${fait-5} autres</button>`:''}</section>`:''}
  <div class="rgx">${nb?acc('bon','C’est bon ainsi',plur(nb,'besoin laissé ainsi','besoins laissés ainsi'),rgBons):''}${rgOeil(D)}${acc('vabs','Calendrier des absences','qui est absent, mois par mois',demCal)}${isVal()?acc('vdone','Demandes traitées','les 60 dernières réponses',demFaites):''}</div></div>
  <aside class="rga" aria-label="La semaine et les outils"><section class="crd rgc"><h3>${cw===monday(TODAY)?'Cette semaine':esc(capF(wkNom(cw)))}</h3>${rgSem(cw)}</section>
   ${nx!==cw?`<section class="crd rgc"><h3>${esc(capF(wkNom(nx)))}</h3><p>${tn||v?`${tn?plur(tn,'besoin à couvrir','besoins à couvrir'):'Tous les besoins sont couverts'}${v?` · ${plur(v,'demi-journée vide','demi-journées vides')}`:''}`:'Tout est rempli et couvert.'}</p>${tn||v?`<button type="button" class="btn pri" data-sem="${nx}">${svg(ICO.equipe,17)} Voir la proposition</button>`:''}<button type="button" class="btn" data-do="prep">${svg(IC.cal,17)} Préparer et publier</button></section>`:''}
   <section class="crd rgc"><h3>Un collègue est absent ?</h3><button type="button" class="btn" data-rem="">${svg(IC.swap,17)} Dire qui et quand</button></section>
   <h3 class="atsec">Outils</h3>${pubBox()}${eqBox()}${cpBox()}</aside></div>`};
const demFaites=()=>{const done=DEM.filter(r=>r.statut!=='attente').sort((x,y)=>(y.maj||'')<(x.maj||'')?-1:1).slice(0,60);return done.length?`<div class="wrap"><table class="t dlist"><thead><tr><th>Agent</th><th>Demande</th><th>Quand</th><th>Décision</th></tr></thead><tbody>${done.map(r=>`<tr><td>${esc(rgQui(r))}</td><td>${esc(DT[r.type]?.t||r.type)}</td><td>${esc(dPer(r))}</td><td><span class="dst ds-${r.statut}">${DST[r.statut]}</span>${r.decision?.mode==='echange'?' (échange)':''}${r.motif?` · ${esc(r.motif)}`:''}</td></tr>`).join('')}</tbody></table></div>`:'<p class="muted">Aucune demande traitée pour l’instant.</p>'};
/* après une réponse, le clavier continue sur la ligne suivante */
const rgLi=()=>[...document.querySelectorAll('#body .rgg:not(#rg-fait) .rgl')];
function rgOu(){const f=document.activeElement;if(f?.id==='rgT')return [-1];const l=f?.closest?.('#body .rgl'),i=l?rgLi().indexOf(l):-1;return i<0?null:[i,l.dataset.l,f.dataset.rz]}
function rgSuite(i,id,k){const B=rgLi(),l=i<0?null:B.find(x=>x.dataset.l===id)||B[Math.min(i,B.length-1)];(l?.querySelector(`[data-rz="${k}"]`)||l?.querySelector('.rgb .btn')||$('#rgT'))?.focus({preventScroll:true})}
const rgPlie=li=>new Promise(ok=>{if(!li||matchMedia('(prefers-reduced-motion:reduce)').matches)return ok();li.style.height=li.offsetHeight+'px';li.classList.add('part');requestAnimationFrame(()=>requestAnimationFrame(()=>{li.style.height='0px'}));setTimeout(ok,230)});
async function rgOk(id,li,fn=rgFait){const x=rgListe().find(x=>x.id===id);if(!x||RG.busy||RG.faire)return;const i=rgLi().indexOf(li);RG.busy=id;li?.setAttribute('aria-busy','true');li?.querySelectorAll('.btn').forEach(b=>b.disabled=true);
  let bon=false;try{await fn(x);bon=true}catch(e){flash('Pas enregistré : '+(e?.message||e),true)}if(bon)await rgPlie(li);RG.busy='';RG.v++;render(true);if(route==='atraiter')rgSuite(i)}
/* « C'est bon ainsi » : les personnes prévues suffisent ; si une personne est proposée sur une autre ligne du même besoin, elle reste proposée */
const rgBonN=x=>x.x.n+(x.rep?0:RG.L.filter(z=>z.t==='trou'&&z.rep&&gapSame(z.x,x.x)).length);
const rgBon=x=>covBon([{...x.x,n:rgBonN(x)}]);
/* un groupe entier (aujourd'hui, une semaine) : un seul nombre par besoin */
const rgGrp=g=>g.k==='dem'?[]:[...new Map(g.X.flatMap(x=>x.t==='trou'?[x.x]:x.t==='sem'&&g.k==='sem'?x.X:[]).map(x=>[x.s+x.dj+'|'+x.k,x])).values()];
async function rgBonG(k){const L=RG.grp?.[k]?.L;if(!L?.length||RG.busy||RG.faire)return;const t=RG.grp[k].t;
  if(!await askOk('C’est bon ainsi ?',`<span class="rgli">${L.map(x=>`<span>${esc(capF(rgJr(x.s,x.dj)))} · <b>${esc(covBonT(x.k,x.n))}</b></span>`).join('')}</span>Ces manques sortent de la liste. Si quelqu’un s’absente ensuite, le besoin revient.`,'C’est bon ainsi'))return;
  RG.busy='grp';render(true);try{await covBon(L,{q:t,t:`c’est bon ainsi pour ${plur(L.length,'besoin','besoins')}`,msg:[]})}catch(e){flash('Pas enregistré : '+(e?.message||e),true)}RG.busy='';RG.v++;render(true);$('#rgT')?.focus({preventScroll:true})}
async function rgRemet(c){if(RG.busy||RG.faire)return;RG.busy='bon';try{await covOkMaj({[c]:null});RG.done=RG.done.filter(e=>!(e.B?.length&&!e.C.length&&!e.D.length&&e.B.every(b=>Object.keys(b).every(z=>z===c))));flash('Le besoin habituel est remis.')}catch(e){flash('Pas enregistré : '+(e?.message||e),true)}RG.busy='';RG.v++;render(true)}
const rgBons=()=>`<p class="muted rgn">À ces moments-là, les personnes prévues suffisent : un administrateur l’a décidé. Si quelqu’un s’absente, le besoin revient tout seul dans la liste.</p><ul class="rgu">${covBons().map(x=>`<li class="rgl ok"><span class="rgq">${dji(x.dj,18)}<span><b>${esc(capF(fmt(x.s,{weekday:'short',day:'numeric',month:'short'})))}</b><small>${djT(x.dj)}</small></span></span><span class="rgt"><b>${esc(covBonT(x.k,covOkAt(x.k,x.s,x.dj)))}</b><small>d’habitude : ${covBase(x.k,x.s,x.dj)}</small></span><span class="rgb"><button type="button" class="btn" data-rzr="${esc(x.c)}" ${RG.busy||RG.faire?'disabled':''} aria-label="${esc(`Remettre le besoin habituel : ${covLab(x.k)}, ${rgJr(x.s,x.dj,1)}`)}">Remettre</button></span></li>`).join('')}</ul>`;
/* tout accepter : ce qui sera fait est d'abord montré */
async function rgTout(){const N=rgListe().filter(x=>x.ok);if(!N.length||RG.busy||RG.faire)return;const li=x=>x.t==='trou'?`${esc(x.x.code)} ${esc(rgJr(x.s,x.dj))} → <b>${esc(AG[x.rep].nom)}</b>`:x.t==='todo'?`${esc(x.o.t.code)} ${esc(rgJr(x.s,x.dj))} → <b>${esc(AG[x.rep].nom)}</b>`:x.t==='dem'?`<b>${esc(rgQui(x.r))}</b> : ${esc(dqNom(x.r.type).toLowerCase())} ${esc(dPer(x.r))}, à accepter`:x.t==='sem'?`${esc(capF(wkNom(x.w)))} : ${plur(x.X.filter(z=>z.rep).length,'besoin confié','besoins confiés')}`:x.t==='deja'?plur(x.R.length,'demande déjà dans le planning','demandes déjà dans le planning'):`${plur(x.O.length,'activité','activités')} sans remplaçant`;
  if(!await askOk(`Accepter les ${N.length} propositions ?`,`<span class="rgli">${N.slice(0,14).map(x=>`<span>${li(x)}</span>`).join('')}${N.length>14?`<span class="muted">… et ${plur(N.length-14,'autre','autres')}</span>`:''}</span>Tu pourras annuler chaque réponse ensuite.`,'Tout accepter'))return;
  let n=0;const rate=[];for(const x of N){RG.faire=`${n+rate.length+1} sur ${N.length}…`;const b=document.querySelector('[data-rztout]');if(b){b.disabled=true;b.textContent=RG.faire}try{await rgFait(x);n++}catch(e){rate.push(e?.message||String(e))}}
  RG.faire='';RG.v++;render(true);if(rate.length)flash(`${plur(n,'réponse enregistrée','réponses enregistrées')}, ${rate.length} à revoir : ${rate[0]}.`,true);else flash(`${plur(n,'réponse enregistrée','réponses enregistrées')}.`);$('#rgT')?.focus({preventScroll:true})}
document.addEventListener('click',e=>{const b=e.target.closest('[data-rz],[data-rzu],[data-rzm],[data-rzplus],[data-rztout],[data-rzg],[data-rzr]');if(!b||b.disabled)return;const d=b.dataset;
  if(d.rztout!==undefined)return rgTout();if(d.rzplus){RG.plus.add(d.rzplus);return body()}if(d.rzm!==undefined)return rgPrev(d.rzm);if(d.rzu)return rgAnnule(d.rzu);if(d.rzg)return rgBonG(d.rzg);if(d.rzr)return rgRemet(d.rzr);
  if(d.rz==='ok'||d.rz==='bon')return rgOk(d.id,b.closest('.rgl'),d.rz==='bon'?rgBon:rgFait);rgVoir(d.id,d.rz==='non')});
document.addEventListener('toggle',e=>{const k=e.target.dataset?.atk;if((k==='vabs'||k==='vdone'||k==='bon')&&e.target.open&&/Chargement/.test(e.target.lastElementChild?.textContent||'')){ATO.add(k);body()}},true);
V.atraiter.ctl=()=>'';
/* --- planning publié jusqu'au… --- */
const ATO=new Set(),ATC=new Set();document.addEventListener('toggle',e=>{const d=e.target,k=d.dataset?.atk;if(k){if(d.open){ATO.add(k);ATC.delete(k)}else{ATO.delete(k);ATC.add(k)}}},true);
function pubBox(){const p=cfg.publie,eom=x=>{const d=new Date(+x.slice(0,4),+x.slice(5,7),0);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`},nx=eom(addD(eom(TODAY),1));
  return `<details class="atfull" data-atk="pub" ${ATO.has('pub')?'open':''}><summary><h3>Publication du planning</h3><span class="muted atsum">${p?'lecteurs : jusqu\'au '+esc(fmt(p,{day:'numeric',month:'short'})):'tout est visible'}</span></summary><p class="muted">Les <b>lecteurs</b> ne voient le planning que jusqu'à la date publiée : tu peux préparer la suite tranquillement. Les contributeurs et administrateurs voient tout. Vide = tout est visible.</p>
  <div class="atrow"><label>Publié jusqu'au <input type="date" id="pubD" value="${p||''}"></label><button class="btn pri" id="pubGo">Enregistrer</button><button class="btn" data-pubq="${nx}">Publier jusqu'au ${esc(fmt(nx,{day:'numeric',month:'long'}))}</button>${p?'<button class="btn" data-pubq="">Tout rendre visible</button>':''}</div>
  ${p?`<p class="pubst">Actuellement : les lecteurs voient le planning jusqu'au <b>${esc(fmt(p,{weekday:'long',day:'numeric',month:'long',year:'numeric'}))}</b>.</p>`:'<p class="pubst">Actuellement : <b>tout le planning est visible</b> par tous.</p>'}</details>`}
async function pubSet(v){try{const x=cfgW();if(v)x.publie=v;else delete x.publie;await db.doc('config/main').set(x);flash(v?`Planning publié jusqu'au ${fmt(v,{day:'numeric',month:'long'})}.`:'Tout le planning est visible.')}catch(e){flash('Enregistrement impossible : '+(e?.message||e),true)}}
document.addEventListener('click',e=>{const b=e.target.closest('#pubGo,[data-pubq]');if(!b)return;pubSet(b.id==='pubGo'?$('#pubD').value:b.dataset.pubq)});
/* --- équité de répartition --- */
const EQ={per:'t',codes:null};
function eqBox(){const y=yNow(),q=Math.floor((+TODAY.slice(5,7)-1)/3);const R0=EQ.per==='t'?[`${y}-${String(q*3+1).padStart(2,'0')}-01`,addD(`${y}-${String(q*3+4).padStart(2,'0')}-01`.replace(`${y}-13`,`${y+1}-01`),-1)]:[y+'-01-01',y+'-12-31'];
  let K=EQ.codes;if(!K){K=[...new Set(covRules().map(r=>r.cible).filter(c=>c.startsWith('code:')).map(c=>c.slice(5)))];if(!K.length)K=['TEL','PERM','ACC'].filter(c=>info(c));EQ.codes=K}
  const L=agSur(y),E=entY(y).filter(e=>e.d>=R0[0]&&e.d<=R0[1]&&K.includes(e.code)),M=L.map(a=>({a,v:K.map(k=>E.filter(e=>e.ag===a.id&&e.code===k).length)})).map(x=>({...x,t:x.v.reduce((s,z)=>s+z,0)}));
  const act=M.filter(x=>x.t>0),avg=act.length?act.reduce((s,x)=>s+x.t,0)/act.length:0;
  return `<details class="atfull" data-atk="eq" ${ATO.has('eq')?'open':''}><summary><h3>Répartition des tâches</h3><span class="muted atsum">${esc(K.join(', '))} · ${EQ.per==='t'?'trimestre':'année'}</span></summary><p class="muted">Qui fait combien de chaque tâche, pour répartir équitablement les plus contraignantes. Moyenne : <b>${nf(Math.round(avg*10)/10)}</b> par agent concerné. <span class="eqhi">Orange</span> = 30 % de plus que la moyenne, <span class="eqlo">bleu</span> = 30 % de moins.</p>
  <div class="atrow"><select id="eqPer"><option value="t" ${EQ.per==='t'?'selected':''}>Trimestre en cours</option><option value="y" ${EQ.per==='y'?'selected':''}>Année ${y}</option></select><label>Tâches suivies <input id="eqK" value="${esc(K.join(', '))}" placeholder="TEL, PERM, ACC"></label><span class="muted">(${esc(fmt(R0[0],{day:'numeric',month:'short'}))} → ${esc(fmt(R0[1],{day:'numeric',month:'short'}))})</span></div>
  <div class="wrap"><table class="t eqt"><thead><tr><th>Agent</th>${K.map(k=>`<th class="n">${esc(k)}</th>`).join('')}<th class="n">Total</th></tr></thead><tbody>${M.sort((x,y)=>y.t-x.t).map(x=>`<tr><td>${esc(x.a.nom)}</td>${x.v.map(v=>`<td class="n">${v||'<span class="muted">0</span>'}</td>`).join('')}<td class="n ${avg&&x.t>avg*1.3?'eqhi':avg&&x.t>0&&x.t<avg*.7?'eqlo':''}"><b>${x.t}</b></td></tr>`).join('')}</tbody></table></div></details>`}
document.addEventListener('change',e=>{if(e.target.id==='eqPer'){EQ.per=e.target.value;render(true)}if(e.target.id==='eqK'){EQ.codes=e.target.value.split(/[,;]/).map(x=>x.trim()).filter(Boolean);render(true)}});
/* --- copier une semaine --- */
function cpBox(){const m0=monday(TODAY);
  return `<details class="atfull" data-atk="cp" ${ATO.has('cp')?'open':''}><summary><h3>Copier une semaine</h3><span class="muted atsum">recopier une semaine modèle</span></summary><p class="muted">Recopie les activités d'une semaine modèle sur les semaines suivantes. Les absences ne sont pas recopiées, et rien n'est mis sur un jour férié, une absence ou une demi-journée d'inactivité.</p>
  <div class="atrow"><label>Semaine modèle (un jour de la semaine) <input type="date" id="cpSrc" value="${addD(m0,-7)}"></label><label>Recopier à partir de la semaine du <input type="date" id="cpDst" value="${m0}"></label><label>Nombre de semaines <input type="number" id="cpN" value="1" min="1" max="26" style="width:80px"></label>
  <label>Agents <select id="cpAg"><option value="">Toute l'équipe</option>${agVenir().map(a=>`<option value="${esc(a.id)}">${esc(a.nom)}</option>`).join('')}</select></label>
  <label>Si la demi-journée est déjà remplie <select id="cpMode"><option value="vide">ne rien changer (remplir seulement les vides)</option><option value="rempl">remplacer par la semaine modèle</option></select></label></div>
  <div class="atrow"><button class="btn" id="cpPrev">Aperçu</button><button class="btn pri" id="cpGo" disabled>Copier</button><span id="cpRes" class="muted" aria-live="polite"></span></div></details>`}
let CP=null;
const cpPlan=()=>{const src=monday($('#cpSrc').value||TODAY),dst=monday($('#cpDst').value||TODAY),ag=$('#cpAg').value,n=Math.max(1,Math.min(26,+$('#cpN').value||1));return weekPlan(src,dst,n,ag?[AG[ag]]:agents(false,dst,addD(dst,7*n-3)),$('#cpMode').value)};
document.addEventListener('click',async e=>{const b=e.target.closest('#cpPrev,#cpGo');if(!b)return;
  if(b.id==='cpPrev'){if(monday($('#cpSrc').value)===monday($('#cpDst').value)){$('#cpRes').textContent='Choisis une semaine de destination différente.';return}CP=cpPlan();$('#cpRes').innerHTML=`<b>${CP.W.length}</b> demi-journée(s) à recopier sur ${CP.n} semaine(s) · ${CP.skip} laissée(s) telle(s) quelle(s) (déjà remplie, absence, inactivité) · ${CP.same} déjà identique(s).`;$('#cpGo').disabled=!CP.W.length;return}
  if(!CP||!CP.W.length)return;if(!await askOk('Copier la semaine ?',`${CP.W.length} demi-journée(s) vont être écrites. Tu pourras revenir en arrière depuis l'Historique.`,'Copier'))return;b.disabled=true;try{await demWrite(CP.W);flash(CP.W.length+' demi-journée(s) recopiée(s).');CP=null;$('#cpRes').textContent='Copie terminée.'}catch(x){flash('Copie interrompue : '+(x?.message||x),true);b.disabled=false}});
/* le menu annonce le nombre de décisions de la page « À régler », ni plus ni moins */
const nPend=()=>{if(!cfg||!canA||!ready)return 0;try{return rgListe().length}catch(e){return 0}};
function badge(a,n,t){if(!a)return;a.querySelector('.dbadge')?.remove();if(!n)return;const b=document.createElement('span');b.className='dbadge';b.textContent=n;b.title=t;a.append(b)}
function atBadge(){if(!cfg)return;const n=nPend();badge(document.querySelector('#nav a[data-sec="traiter"]'),n,plur(n,'décision à prendre','décisions à prendre'));badge(document.querySelector('#bnav a[href="#atraiter"]'),n,plur(n,'décision à prendre','décisions à prendre'));if(route==='bienvenue')citeMaj()}
/* ================= DEMANDES D'ABSENCE ET DE CHANGEMENT ================= */
let DEM=[],DEMok=false,DEMerr='';const DQ={open:null,todoOpen:null,mois:null,view:'cal',day:null};
const absN=(re,d)=>(cfg.absences||[]).find(a=>re.test(norm(String(a.nom))))?.nom||d;
const DT={conge:{t:'Congé',k:'a',v:()=>absN(/^conge/,'Congé'),l:'C'},recup:{t:'Récup',k:'a',v:()=>RECUP(),l:'R'},dispense:{t:'Dispense',k:'a',v:()=>absN(/dispense/,'Dispense'),l:'D'},medical:{t:'Maladie',k:'a',v:()=>absN(/^maladie/,'Maladie'),l:'M'},
  formation:{t:'Formation',k:'c',v:()=>'FORM',l:'F'},
  tad:{t:'Télétravail (TAD) en plus ou changé',k:'tad',l:'T'},echange:{t:'Échange d\'activité avec un collègue',k:'ech',l:'E'},inact:{t:'Inactivité (temps partiel) en plus ou changée',k:'inact',l:'I'}};
const DST={attente:'En attente',acceptee:'Acceptée',refusee:'Refusée'};
const valList=c=>(Array.isArray(c?.valideurs)?c.valideurs:c?.valideur?[c.valideur]:[]).map(x=>String(x).toLowerCase()).filter(Boolean);
const isVal=()=>{const L=valList(cfg);return canA&&(!L.length||L.includes(String(me.email||'').toLowerCase()))};
const djT=dj=>dj==='M'?'matin':dj==='A'?'après-midi':'journée';
const dPer=r=>r.d1===r.d2?`${fmt(r.d1,{weekday:'short',day:'numeric',month:'short',year:'numeric'})}${r.dj!=='J'?' · '+djT(r.dj):''}`:`du ${fmt(r.d1,{day:'numeric',month:'short'})} au ${fmt(r.d2,{day:'numeric',month:'short',year:'numeric'})}${r.dj!=='J'?' · '+djT(r.dj)+'s':''}`;
async function demLoad(){if(!sb){DEMok=true;return}if(DEMO){DEM=dGet(DKD())||[];DEMok=true;DEMerr='';demBadge();return}try{const r=await sb.from('demandes').select('*').order('d1');if(r.error)throw r.error;DEM=r.data||[];DEMok=true;DEMerr=''}catch(e){DEMok=true;DEMerr=/relation|does not exist|schema cache/i.test(e?.message||'')?'nosql':(e?.message||'erreur')}demBadge()}
function demBadge(){try{atBadge()}catch{}}
/* demi-journées ouvrées d'une demande, sans celles où l'opérateur donne déjà congé */
/* demi-journées demandées où l'opérateur donne déjà congé : elles ne comptent pas dans la demande */
function demCg(r){const L=[];if(r.type!=='echange')for(let s=r.d1;s<=r.d2;s=addD(s,1))for(const dj of ['M','A'])if((r.dj==='J'||r.dj===dj)&&cgAg(AG[r.agent],s,dj))L.push([s,dj]);return L}
function demHalf(r){if(r.type==='echange')return [[r.d1,r.dj]];const L=[];for(let s=r.d1;s<=r.d2;s=addD(s,1)){if(!isWork(s))continue;for(const dj of ['M','A'])if((r.dj==='J'||r.dj===dj)&&!cgAg(AG[r.agent],s,dj))L.push([s,dj])}return L}
/* déjà dans le planning ? */
function demDone(r){const T=DT[r.type];if(!T||T.k==='ech')return false;const H=demHalf(r);if(!H.length)return false;
  return H.every(([s,dj])=>{const v=eff(r.agent,s,dj);if(T.k==='a')return v.x[0]?.code===T.v();if(T.k==='c')return v.x.some(x=>x.code===T.v());if(T.k==='tad')return !v.ab&&v.lieu==='TAD';return v.pI||isInact(v.x[0]?.code)})}
/* ce qui est déjà prévu et serait remplacé */
function demConf(r){const T=DT[r.type];if(!T||T.k==='tad'||T.k==='ech')return [];const own=T.k==='inact'?INACT():T.v(),L=[];for(const [s,dj] of demHalf(r)){const v=eff(r.agent,s,dj);for(const x of v.x)if(!info(x.code)?.abs&&x.code!==own)L.push({s,dj,code:x.code,info:x.info||''})}return L}
/* jour habituel (TAD / inactivité) de la même semaine, pour un échange */
function demHab(r){const a=AG[r.agent];if(!a)return [];const want=DT[r.type].k==='tad'?'TAD':'I',S=new Set(demHalf(r).map(x=>x[0])),L=[];
  for(const s0 of new Set(demHalf(r).map(x=>monday(x[0])))){for(let i=0;i<5;i++){const s=addD(s0,i);if(!isWork(s)||S.has(s))continue;for(const dj of ['M','A'])if(pat(a,s,dj)===want&&!cgAg(a,s,dj)&&(r.dj==='J'||r.dj===dj))L.push([s,dj])}}return L}
/* jours demandés, par année : chacun compte sur le solde de l'année de sa date */
const demAns=r=>{const M=new Map();for(const [s] of demHalf(r))M.set(yOf(s),(M.get(yOf(s))||0)+.5);return [...M].sort((a,b)=>a[0]-b[0])};
/* solde de congés d'une année, demandes en attente comprises */
const cgSolde=(a,y)=>{const c=congOf(a.id,y),q=quotaOf(a,y),pend=DEM.filter(r=>r.agent===a.id&&r.statut==='attente'&&r.type==='conge').reduce((s,r)=>s+(demAns(r).find(x=>x[0]===y)?.[1]||0),0);return {y,q,c,pend,rest:q-c.cp-c.cf-pend}};
/* cette année, et la prochaine dès l'automne ou dès qu'il s'y passe quelque chose */
const cgAns=a=>[yNow(),yNow()+1].map(y=>cgSolde(a,y)).filter(x=>x.y===yNow()||TODAY.slice(5)>='10-01'||+yrBase()>=x.y||x.c.cp+x.c.cf+x.pend>0);
/* F = remplaçants prévus : un besoin repris n'est plus un problème ; sw = échange de jour : le maximum de télétravail ne bouge pas */
function demWarn(r,F,sw){const W=[...regWarn(r)],a=AG[r.agent],T=DT[r.type];if(!a||!T)return W;if(T.k==='ech')return echWarn(r);
  if(T.k==='tad')for(const c of new Set(demHalf(r).flatMap(([s,dj])=>eff(r.agent,s,dj).x.filter(x=>!info(x.code)?.abs&&!fits(x.code,'TAD')).map(x=>x.code))))W.push(`${misplTxt([c],'TAD')} : prévu ${etL(demHalf(r).filter(([s,dj])=>eff(r.agent,s,dj).x.some(x=>x.code===c)).slice(0,3).map(([s,dj])=>rgJr(s,dj)))}`);
  if(T.k==='tad'&&!sw){const R=tadRule(),H=demHalf(r);const wk=new Set(H.map(x=>monday(x[0])));for(const m of wk){const add=H.filter(x=>monday(x[0])===m).length*.5;if(R.w&&tadWeek(a,m)+add>R.w)W.push(`dépasse le maximum de ${R.w} j de télétravail la ${wkNom(m)} si le jour habituel reste`)}
    const ms=new Set(H.map(x=>x[0].slice(0,7)));for(const ym of ms){const add=H.filter(x=>x[0].startsWith(ym)).length*.5;if(R.m&&tadMonth(a,+ym.slice(0,4),+ym.slice(5))+add>R.m)W.push(`dépasse le maximum de ${R.m} j de télétravail en ${fmt(ym+'-01',{month:'long'})} si le jour habituel reste`)}}
  if(T.k!=='tad'){try{const K=covKeys();for(const [s,dj] of demHalf(r)){const v=eff(r.agent,s,dj);if(s<TODAY||!K.some(k=>covNeed(k,s,dj)))continue;const n=covCount(s,dj);
      for(const k of K){const m=covNeed(k,s,dj);if(!m)continue;const M=covTest(k);if(F&&v.x.filter(x=>M(x.code)).every(x=>F.some(f=>f.rep&&f.s===s&&f.dj===dj&&f.code===x.code)))continue;if(v.x.some(x=>M(x.code))&&n[k]-1<m)W.push(`Besoin « ${covLab(k)} » ${rgJr(s,dj)} : ${n[k]<2?'il ne resterait personne':n[k]===2?'il ne resterait qu’une personne':`il ne resterait que ${n[k]-1} personnes`} sur ${m}`)}}}catch{}}
  if(r.type==='conge')for(const [y,add] of demAns(r)){const c=congOf(r.agent,y),q=quotaOf(a,y),rest=q-c.cp-c.cf;if(q&&add>rest)W.push(`solde de congés ${y} insuffisant : il reste ${nf(rest)} j, ${nf(add)} j demandés`)}
  return W}
/* écrit une liste de cellules {ag,s,dj,cell} dans le planning */
async function demWrite(L){const G=new Map();for(const x of L){const k=x.ag+'|'+x.s.slice(0,7);if(!G.has(k))G.set(k,{});G.get(k)[x.s.slice(8)+x.dj]=x.cell}
  for(const [k,p] of G){const [ag,ym]=k.split('|');await saveCells(ag,ym,p)}}
const cellOf=(ag,s,dj)=>JSON.parse(JSON.stringify(getCell(ag,s,dj)||{l:'',a:[]}));
async function demAccept(r,o){const T=DT[r.type],W=[],todo=[];if(T.k==='ech'){await echApply(r);await demUpd(r,{statut:'acceptee',decision:{...(r.decision||{}),par:me.email,at:new Date().toISOString(),mode:'echange-coll',todo:[]}});return []}
  for(const [s,dj] of demHalf(r)){const c=cellOf(r.agent,s,dj);c.a=c.a||[];
    if(T.k==='a'||T.k==='inact'){for(const x of c.a)if(x[0]&&!info(x[0])?.abs)todo.push({ag:r.agent,s,dj,code:x[0],info:x[1]||'',...(x[2]?{h:x[2]}:{})});W.push({ag:r.agent,s,dj,cell:{l:'',a:[[T.k==='a'?T.v():INACT(),r.note||'']]}})}
    else if(T.k==='c'){if(o.keep){if(!c.a.some(x=>x[0]===T.v()))c.a=[...c.a.filter(x=>!info(x[0])?.abs),[T.v(),r.note||'']].slice(-4);W.push({ag:r.agent,s,dj,cell:c})}
      else{for(const x of c.a)if(x[0]&&!info(x[0])?.abs&&x[0]!==T.v())todo.push({ag:r.agent,s,dj,code:x[0],info:x[1]||'',...(x[2]?{h:x[2]}:{})});W.push({ag:r.agent,s,dj,cell:{l:c.l||'',a:[[T.v(),r.note||'']]}})}}
    else{c.a=c.a.filter(x=>!info(x[0])?.abs);W.push({ag:r.agent,s,dj,cell:{...c,l:'TAD'}})}}
  if(o.swap&&(T.k==='tad'||T.k==='inact'))for(const [s,dj] of o.swap){const c=cellOf(r.agent,s,dj);
    if(T.k==='tad')W.push({ag:r.agent,s,dj,cell:{...c,l:AG[r.agent]?.lieu&&AG[r.agent].lieu!=='TAD'?AG[r.agent].lieu:'CDM'}});else W.push({ag:r.agent,s,dj,cell:{...c,x:true}})}
  await demWrite(W);
  const dec={par:me.email,at:new Date().toISOString(),mode:o.swap?'echange':o.keep?'garder':'remplacer',swap:o.swap||null,todo};
  await demUpd(r,{statut:'acceptee',decision:dec});return todo}
const demRuns=(D,ag)=>{const L=[];for(const s of D.slice().sort()){const l=L[L.length-1];if(l){let g=addD(l[1],1);while(g<s&&(!isWork(g)||cgAg(ag,g)))g=addD(g,1);if(g===s){l[1]=s;continue}}L.push([s,s])}return L};
const newId=()=>crypto.randomUUID?crypto.randomUUID():'d'+Date.now()+Math.random().toString(36).slice(2);
async function demSplit(r,S){const D=[...new Set(demHalf(r).map(x=>x[0]))],U=D.filter(s=>!S.includes(s)),RU=demRuns(U,AG[r.agent]),RS=demRuns(S,AG[r.agent]);
  const base={agent:r.agent,email:r.email,type:r.type,dj:r.dj,note:r.note||'',source:r.source||'app',cree:r.cree};
  const ins=[...RU.slice(1).map(([a,b])=>({...base,id:newId(),d1:a,d2:b,statut:'attente'})),...RS.map(([a,b])=>({...base,id:newId(),d1:a,d2:b,statut:'attente'}))];
  if(REC)REC.fixe=true;/* la demande est coupée en deux : le retour en arrière se fait depuis l'Historique */
  if(ins.length){const x=await dbDem().insert(ins);if(x.error)throw x.error;DEM.push(...ins)}
  await demUpd(r,{d1:RU[0][0],d2:RU[0][1]});return ins.slice(RU.length-1)}
async function demUpd(r,p){const R=REC,prev={statut:r.statut,motif:r.motif,decision:r.decision};p.maj=new Date().toISOString();p.par=me.email;const x=await dbDem().update(p).eq('id',r.id);if(x.error)throw x.error;Object.assign(r,p);RG.v++;if(R)R.D.push({r,prev});demBadge()}
/* ---------- écran agent : ses congés, une demande en trois étapes, le résumé avant l'envoi, puis le suivi ---------- */
const DQI={conge:[IC.sun,'compté sur ton solde'],recup:[IC.clock,'heures à récupérer'],dispense:['<path d="M6 3h9l4 4v14H6z"/><path d="M9 14l2 2 4-4"/>','de service'],formation:['<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.500v4.500c2.500 2.200 9.500 2.200 12 0v-4.500"/>','précise laquelle'],
  medical:['<path d="M12 20.500s-8-4.800-8-10.700A4.600 4.600 0 0 1 12 7a4.600 4.600 0 0 1 8 2.800c0 5.900-8 10.700-8 10.700z"/><path d="M12 10.500v4M10 12.500h4"/>','ou soins médicaux'],tad:[IC.home,'en plus ou changé'],echange:[IC.swap,'tu lui donnes une activité, tu peux reprendre une des siennes'],inact:['<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4M9 15h6"/>','temps partiel changé']};
const dqNom=k=>String(DT[k]?.t||k).replace(/ \(.*$/,'').replace(/ en plus ou changée?$/,'').replace(/ d'activité avec un collègue$/,'');
const dqIc=(k,w=19)=>`<span class="dqi dqi-${esc(k)}" aria-hidden="true">${svg(DQI[k]?.[0]||IC.cal,w)}</span>`;
/* le brouillon survit à un rafraîchissement de l'écran ; p = 1 : le premier jour est choisi, on attend le dernier */
const dqF=()=>DQ.f=DQ.f||{t:'conge',d1:'',d2:'',dj:'J',n:'',p:0,m:TODAY.slice(0,7),eq:{}};
const dqYm=(m,n)=>{const d=new Date(+m.slice(0,4),+m.slice(5)-1+n,1);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`};
const jUn=s=>s.replace(/ 1(?= |$)/,' 1er');
function dqQuand(r){const o={weekday:'long',day:'numeric'},l={...o,month:'long',year:'numeric'};if(r.d1===r.d2)return capF(jUn(fmt(r.d1,l)))+(r.dj==='J'?'':', '+djT(r.dj));
  const c=r.d1.slice(0,7)===r.d2.slice(0,7)?o:yOf(r.d1)===yOf(r.d2)?{...o,month:'long'}:l;return `Du ${jUn(fmt(r.d1,c))} au ${jUn(fmt(r.d2,l))}${r.dj==='J'?'':r.dj==='M'?', les matins':', les après-midi'}`}
/* solde d'une année : grand chiffre, barre, et les dates derrière chaque nombre */
function dqSolde({y,q,c,pend,rest},a){const tot=c.cp+c.cf+pend,D=Math.max(q,tot)||1,w=n=>(100*n/D).toFixed(2)+'%',b=(v,x,l)=>v?`<button type="button" data-dz="${esc(JSON.stringify({k:'mot',v:'Congé',x,a:a.id,m:0,y}))}" title="Voir les dates">${nf(v)} ${l}</button>`:`<span>0 ${l}</span>`;
  return `<div class="dqy"><div class="dqn"><b class="${rest<0?'neg':''}">${nf(rest).replace('-','−')}</b><span>${rest<0?`solde ${y} dépassé`:`${rest<2?'jour':'jours'} de congé à prendre en ${y}`}</span></div>
   <div class="dqb" aria-hidden="true"><i style="width:${w(c.cp)}"></i><i class="f" style="width:${w(c.cf)}"></i><i class="w" style="width:${w(pend)}"></i>${tot>q?`<u style="left:${w(q)}"></u>`:''}</div>
   <div class="dql">${b(c.cp,'p','pris')}${b(c.cf,'f',c.cf<2?'planifié':'planifiés')}${pend?`<span class="w">${nf(pend)} en attente</span>`:''}<span class="q">sur ${nf(q)}</span></div></div>`}
function dqLi(r){const p=r.d1!==r.d2,at=r.statut==='attente';return `<li class="dqv${DQ.neuf===r.id?' neuf':''}"><span class="jsd" aria-hidden="true"><b>${+r.d1.slice(8)}</b><small>${esc(fmt(r.d1,{month:'short'}))}</small></span>
   <div><b>${esc(dqNom(r.type))}</b><span>${esc(p?dqQuand(r):capF(fmt(r.d1,{weekday:'long'}))+' '+jUn(fmt(r.d1,{day:'numeric',month:'long',...(yOf(r.d1)===yNow()?{}:{year:'numeric'})}))+(r.dj==='J'?'':', '+djT(r.dj)))}</span>${r.type==='echange'?`<span>${echTxt(r)}</span>`:''}${r.note?`<span><i>${esc(r.note)}</i></span>`:''}${r.statut==='refusee'&&r.motif?`<span class="mo">Motif : ${esc(r.motif)}</span>`:''}</div>
   <div class="dqz"><span class="dst ds-${r.statut}">${DST[r.statut]||r.statut}</span>${at?`<button type="button" class="btn sm" data-dqdel="${esc(r.id)}">Annuler</button>`:''}</div></li>`}
V.demandes=()=>{const a=myAgent();if(!a)return '<div class="empty">Ton compte n\'est relié à aucun agent : demande à un administrateur de mettre ton e-mail sur ta fiche agent.</div>';
  if(!DEMok){demLoad().then(()=>render(true));return '<div class="empty">Chargement…</div>'}
  if(DEMerr==='nosql')return '<div class="note">Les demandes ne sont pas encore activées : un administrateur doit d\'abord installer la table « demandes » dans Supabase.</div>';
  const F=dqF(),SO=cgAns(a).filter(x=>x.q),M=DEM.filter(r=>r.agent===a.id).sort((x,y)=>x.d1<y.d1?-1:1),pas=r=>r.statut!=='attente'&&r.d2<TODAY,
    A=M.filter(r=>r.statut==='attente'),V1=M.filter(r=>r.statut!=='attente'&&!pas(r)),O=M.filter(pas).reverse(),op=(k,t)=>`<option value="${k}" ${F.dj===k?'selected':''}>${t}</option>`;
  setTimeout(()=>{echRefresh();dqSync()});
  return `<div class="dqg">${SO.length?`<section class="dqsol" aria-label="Mes congés">${SO.map(x=>dqSolde(x,a)).join('')}</section>`:''}
  <section class="crd dqf" aria-label="Nouvelle demande">
   <div class="dqst"><i>1</i><h3>Que veux-tu demander ?</h3></div>
   <div class="dqk" role="group" aria-label="Je demande">${Object.keys(DT).filter(k=>k!=='echange').map(k=>`<button type="button" data-dqt="${k}">${dqIc(k)}<span><b>${esc(dqNom(k))}</b><small>${esc(DQI[k][1])}</small></span></button>`).join('')}</div>
   <div class="dqou" aria-hidden="true">ou</div>
   <div class="dqk dqkx"><button type="button" data-dqt="echange">${dqIc('echange')}<span><b>Échange avec un collègue</b><small>${esc(DQI.echange[1])}</small></span></button></div>
   <select id="dqT" hidden>${Object.entries(DT).map(([k,x])=>`<option value="${k}" ${F.t===k?'selected':''}>${esc(x.t)}</option>`).join('')}</select>
   <p class="dqh" id="dqH" hidden></p>
   <div class="dqst"><i>2</i><h3>Quand ?</h3><span id="dqP"></span></div>
   <div class="dqw"><label><span id="dqL">Du</span><input type="date" id="dqD1" value="${F.d1}" min="${calMin()}" max="${calMax()}"></label><label>Au<input type="date" id="dqD2" value="${F.d2}" min="${calMin()}" max="${calMax()}"></label>
    <div class="dqm"><span>Moment</span><div class="aseg" role="group" aria-label="Moment"><button type="button" data-dqj="J">Journée entière</button><button type="button" data-dqj="M">Matin</button><button type="button" data-dqj="A">Après-midi</button></div><select id="dqJ" hidden>${op('J','Journée entière')}${op('M','Matin')}${op('A','Après-midi')}</select></div></div>
   <div id="dqCal"></div>
   <div id="dqEch" class="dech2" hidden></div>
   <div class="dqst"><i>3</i><h3>Un commentaire ?</h3><span>facultatif</span></div>
   <input id="dqN" class="dqnt" maxlength="160" value="${esc(F.n)}" aria-label="Commentaire (facultatif)" placeholder="ex. à la place de mercredi, formation X…"></section>
  <aside class="crd dqa" aria-label="Résumé de ta demande"><h3>Ta demande</h3><div id="dqR" aria-live="polite"></div><div id="dqC"></div><div id="dqE"></div><div id="dqW"></div>
   <button type="button" class="btn pri" id="dqGo">${svg(IC.check,16)} Envoyer la demande</button><div id="dqRes" role="alert"></div><p class="dqpi">Elle entre dans le planning quand elle est acceptée.</p></aside>
  <section class="crd dqs2" aria-label="Mes demandes envoyées"><div class="dqst"><h3>Mes demandes envoyées</h3>${A.length?`<span>${A.length} en attente</span>`:''}</div>
   ${A.length+V1.length?`<ul class="mdl">${[...A,...V1].map(dqLi).join('')}</ul>`:`<p class="muted">${O.length?'Rien en cours.':'Aucune demande pour l’instant.'} Tu verras ici si ta demande est acceptée ou refusée.</p>`}
   ${O.length?`<details class="dqo" data-atk="dqo" ${ATO.has('dqo')?'open':''}><summary>${plur(O.length,'demande passée','demandes passées')}</summary><ul class="mdl">${O.map(dqLi).join('')}</ul></details>`:''}</section></div>`};
document.addEventListener('click',async e=>{const b=e.target.closest('#dqGo,[data-dqdel]');if(!b)return;const a=myAgent();if(!a)return;
  if(b.dataset.dqdel){if(!await askOk('Annuler la demande ?','La demande sera retirée.','Annuler la demande',true))return;const x=await dbDem().delete().eq('id',b.dataset.dqdel);if(x.error){flash('Annulation refusée : '+x.error.message,true);return}DEM=DEM.filter(r=>r.id!==b.dataset.dqdel);render(true);return}
  const r={id:(crypto.randomUUID?crypto.randomUUID():'d'+Date.now()+Math.random().toString(36).slice(2)),agent:a.id,email:String(me.email||'').toLowerCase(),type:$('#dqT').value,d1:$('#dqD1').value,d2:$('#dqD2').value||$('#dqD1').value,dj:$('#dqJ').value,note:$('#dqN').value.trim(),statut:'attente',source:'app',cree:new Date().toISOString()};
  if(r.type==='echange'){r.d2=r.d1;if(r.dj==='J')r.dj='M';const c1=$('#eqC1')?.value,ag2=$('#eqAg')?.value;if(!c1||!ag2){$('#dqRes').textContent='Choisis l\'activité que tu donnes et le collègue.';return}
    r.decision={ech:{ag2,c1,c2:$('#eqC2')?.value||'',s2:$('#eqD2')?.value||r.d1,dj2:$('#eqJ2')?.value||'M',ok:!!$('#eqOk')?.checked}};if(!r.decision.ech.ok&&!await askOk('Accord du collègue','Tu n\'as pas coché « J’ai l’accord de ce collègue ». Parle-lui-en d\'abord : c\'est plus simple pour tout le monde.','Envoyer quand même'))return}
  const res=$('#dqRes');if(!r.d1||r.d2<r.d1){res.textContent='Choisis des dates valides (du … au …).';return}if(!demHalf(r).length){res.textContent=demCg(r).length?'Ton opérateur te donne déjà congé à ce moment-là : aucune demande n’est nécessaire.':'Aucun jour ouvré dans cette période (week-end ou jour férié).';return}
  if(DEM.some(x=>x.agent===r.agent&&x.statut!=='refusee'&&x.type===r.type&&x.d1===r.d1&&x.d2===r.d2&&x.dj===r.dj)){res.textContent='Tu as déjà fait cette demande.';return}
  const RW=regWarn(r,true);if(RW.length&&!await askOk('Ta demande ne respecte pas une règle de l\'équipe',RW.map(w=>'• '+esc(w.charAt(0).toUpperCase()+w.slice(1))).join('<br>')+'<br><br>Tu peux l\'envoyer quand même : le valideur décidera.','Envoyer quand même'))return;
  b.disabled=true;const x=await dbDem().insert(r);b.disabled=false;if(x.error){res.textContent='Envoi refusé : '+x.error.message;return}DEM.push(r);DQ.f=null;DQ.neuf=r.id;flash('Demande envoyée.');render(true);document.querySelector('.dqv.neuf')?.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})});

/* ---------- échange d'activité entre collègues ---------- */
const echOf=r=>r.decision?.ech||{};
function echTxt(r){const e=echOf(r),A=AG[r.agent]?.nom||'?',B=AG[e.ag2]?.nom||'?',d=(s,dj)=>`${esc(fmt(s,{weekday:'short',day:'numeric',month:'short'}))} ${djT(dj)}`;
  return `<b>${esc(A)}</b> donne <b>${esc(e.c1||'?')}</b> (${d(r.d1,r.dj)}) à <b>${esc(B)}</b>${e.c2?` ⇄ et reprend <b>${esc(e.c2)}</b> (${d(e.s2,e.dj2)}) de ${esc(B)}`:' (sans contrepartie)'}${e.ok?' · <span class="muted">accord du collègue indiqué</span>':''}`}
function echWarn(r){const e=echOf(r),W=[];const va=eff(r.agent,r.d1,r.dj),vb=eff(e.ag2,r.d1,r.dj);
  if(!va.x.some(x=>x.code===e.c1))W.push(`${e.c1} n'est plus au planning de ${AG[r.agent]?.nom} ce jour-là`);
  if(vb.ab||vb.pI)W.push(`${AG[e.ag2]?.nom} est absent(e) ou en inactivité le ${fmt(r.d1,{day:'numeric',month:'short'})} ${djT(r.dj)}`);else if(vb.x.length)W.push(`${AG[e.ag2]?.nom} a déjà ${vb.x.map(x=>x.code).join(' + ')} ce ${djT(r.dj)}-là (l'activité s'y ajoutera)`);
  if(e.c2){const vb2=eff(e.ag2,e.s2,e.dj2),va2=eff(r.agent,e.s2,e.dj2);if(!vb2.x.some(x=>x.code===e.c2))W.push(`${e.c2} n'est plus au planning de ${AG[e.ag2]?.nom} le ${fmt(e.s2,{day:'numeric',month:'short'})}`);
    if(va2.ab||va2.pI)W.push(`${AG[r.agent]?.nom} est absent(e) ou en inactivité le ${fmt(e.s2,{day:'numeric',month:'short'})} ${djT(e.dj2)}`);else if(va2.x.length)W.push(`${AG[r.agent]?.nom} a déjà ${va2.x.map(x=>x.code).join(' + ')} le ${fmt(e.s2,{day:'numeric',month:'short'})} ${djT(e.dj2)}`)}
  if(!e.ok)W.push('l\'accord du collègue n\'a pas été indiqué');return W}
async function echApply(r){const e=echOf(r),W=[];const mv=(from,to,s,dj,code)=>{const cf=cellOf(from,s,dj),ct=cellOf(to,s,dj);const i=(cf.a||[]).findIndex(x=>x[0]===code);if(i<0)throw new Error(code+' introuvable au planning');const it=cf.a.splice(i,1)[0];ct.a=(ct.a||[]).filter(x=>!info(x[0])?.abs);if(ct.a.length>=4)throw new Error('trop d\'activités sur cette demi-journée');ct.a.push(it);W.push({ag:from,s,dj,cell:cf},{ag:to,s,dj,cell:ct})};
  mv(r.agent,e.ag2,r.d1,r.dj,e.c1);if(e.c2)mv(e.ag2,r.agent,e.s2,e.dj2,e.c2);await demWrite(W)}
function echForm(){const a=myAgent();if(!a)return '';const s=$('#dqD1')?.value||TODAY,dj=$('#dqJ')?.value==='A'?'A':'M',mine=eff(a.id,s,dj).x.filter(x=>!info(x.code)?.abs);
  const Q=dqF().eq,ag2=$('#eqAg')?.value??Q.ag2??'',s2=$('#eqD2')?.value||Q.s2||s,dj2=$('#eqJ2')?.value||Q.dj2||'M',theirs=ag2?eff(ag2,s2,dj2).x.filter(x=>!info(x.code)?.abs):[];
  return `<div class="eqb"><h4>Tu donnes</h4><label>Ton activité <select id="eqC1">${mine.length?mine.map(x=>`<option>${esc(x.code)}</option>`).join(''):`<option value="">${$('#dqD1')?.value?'(rien au planning à ce moment-là)':'(choisis d’abord le jour)'}</option>`}</select></label>
   <label>À qui <select id="eqAg"><option value="">Choisir…</option>${agAt(s).filter(x=>x.id!==a.id).map(x=>`<option value="${esc(x.id)}" ${x.id===ag2?'selected':''}>${esc(x.nom)}</option>`).join('')}</select></label>
   </div><span class="eqi" aria-hidden="true">${svg(IC.swap,20)}</span><div class="eqb"><h4>Tu reprends <small>facultatif</small></h4><label>Quand <span class="eqrow"><input type="date" id="eqD2" value="${s2}"><select id="eqJ2"><option value="M" ${dj2==='M'?'selected':''}>matin</option><option value="A" ${dj2==='A'?'selected':''}>après-midi</option></select></span></label>
   <label>Activité reprise <select id="eqC2"><option value="">rien (tu donnes seulement)</option>${theirs.map(x=>`<option>${esc(x.code)}</option>`).join('')}</select></label>
   </div><label class="eqok"><input type="checkbox" id="eqOk"> J’ai l’accord de ce collègue</label>`}
function echRefresh(){const b=$('#dqEch');if(!b)return;const on=$('#dqT')?.value==='echange';b.hidden=!on;const d2=$('#dqD2')?.closest('label'),jJ=$('#dqJ option[value="J"]');if(d2)d2.hidden=on;if(jJ){jJ.hidden=on;if(on&&$('#dqJ').value==='J')$('#dqJ').value='M'}if(on){const Q=dqF().eq,keep={c1:$('#eqC1')?.value??Q.c1,c2:$('#eqC2')?.value??Q.c2,ok:$('#eqOk')?.checked??Q.ok};b.innerHTML=echForm();if(keep.c1&&[...$('#eqC1').options].some(o=>o.value===keep.c1))$('#eqC1').value=keep.c1;if(keep.c2&&[...$('#eqC2').options].some(o=>o.value===keep.c2))$('#eqC2').value=keep.c2;if(keep.ok)$('#eqOk').checked=true}}
document.addEventListener('change',e=>{if(['dqT','dqD1','dqJ','eqAg','eqD2','eqJ2'].includes(e.target.id))echRefresh()});
/* ce que je suis censé faire une demi-journée donnée, pour le calendrier de la demande */
const DQC={Formation:'Form.','Inactivité':'Inact.',Dispense:'Disp.','Hors équipe':'Hors éq.'},dqLb=x=>DQC[x]?`<span class="dqll">${esc(x)}</span><span class="dqlc">${esc(DQC[x])}</span>`:x?`<span>${esc(x)}</span>`:'',dqDit=x=>x==='TAD'?'télétravail':x;
function dqEt(a,s,dj,P){const w=P.find(r=>r.d1<=s&&s<=r.d2&&(r.dj==='J'||r.dj===dj));if(w)return ['att',w.type==='tad'?'TAD':dqNom(w.type)];const e=eff(a.id,s,dj),c=k=>e.x.some(x=>x.code===k);
  /* FORM et RDV MED sont encodés comme des activités, mais on n'est pas là : ils se montrent comme une absence */
  if(c(DT.formation.v()))return ['abs','Formation'];if(c('RDV MED'))return ['abs',DT.medical.t];
  if(e.hp)return ['ina','Hors équipe'];if(e.cg)return ['abs',e.cg];if(e.pI||isInact(e.x[0]?.code))return ['ina',INACT()];if(e.ab)return ['abs',e.x[0].code];return e.lieu==='TAD'?['tad','TAD']:['','']}
/* les besoins qui ne seraient plus couverts sans moi (ou, en télétravail, ce qui ne se fait qu'à la CDM) */
function dqTrou(a,T,s,dj){if(T.k==='ech')return [];const v=eff(a.id,s,dj);if(T.k==='tad'){const L=v.x.filter(x=>!info(x.code)?.abs&&!fits(x.code,'TAD')).map(x=>x.code);return L.length?[misplTxt(L,'TAD')]:[]}
  if(v.ab||!v.x.length)return [];const K=covKeys().filter(k=>covNeed(k,s,dj)&&v.x.some(x=>{try{return covMatchK(k)(x.code)}catch{return false}}));if(!K.length)return [];
  const n=covCount(s,dj);return K.filter(k=>n[k]-1<covNeed(k,s,dj)).map(k=>`${covLab(k)} : ${n[k]-1}\u00a0sur\u00a0${covNeed(k,s,dj)}`)}
const dqVis=()=>innerWidth>820?2:1;
/* O = pour un autre écran (Remplacements) : { F : mois affiché, tout : le mois entier } ; les activités prévues s'y lisent dans les cases, le matin en haut, l'après-midi en bas */
function dqCal(a,r,bad,O){const F=O?O.F:dqF(),T=DT[r.type],n=O?1:dqVis(),P=O?[]:DEM.filter(x=>x.agent===a.id&&x.statut==='attente'&&x.type!=='echange'),V0=new Set();let plus=false,trou=false,demi=false,act=false,foc='';
  const vis=Array.from({length:n},(_,i)=>dqYm(F.m,i)),dans=s=>vis.includes(s.slice(0,7)),t0=r.d1&&dans(r.d1)?r.d1:'';
  const jour=d=>{const f=FER[d];if(f){V0.add('fer');return `<span class="dqd fer${!bad&&r.d1<=d&&d<=r.d2?' in':''}" title="${esc(f)}"><b>${+d.slice(8)}</b><small>Férié</small></span>`}
    const E=['M','A'].map(dj=>a?dqEt(a,d,dj,P):['','']),[m,p]=E,un=m[0]===p[0]&&m[1]===p[1],x=un?m:['',''];if(!un)demi=true;E.forEach(e=>{e[0]&&V0.add(e[0]);if(e[0]==='abs'&&e[1]==='Formation')V0.add('form')});
    const k=O?[]:d>=TODAY?[...new Set(['M','A'].filter(dj=>r.dj==='J'||r.dj===dj).flatMap(dj=>dqTrou(a,T,d,dj)))]:[];if(k.length)trou=true;
    const on=!bad&&r.d1<=d&&d<=r.d2,X=O&&a?E.map((e,i)=>e[0]&&e[0]!=='tad'?[]:grpX(eff(a.id,d,i?'A':'M').x.map(x=>({...x,dj:i?'A':'M'})))):[[],[]],pl=X.some(x=>x.length),et=[un?dqDit(m[1]):E.map((e,i)=>e[1]?`${dqDit(e[1])} ${i?'l’après-midi':'le matin'}`:'').filter(Boolean).join(', '),...X.map((L,i)=>L.length?`${i?'après-midi':'matin'} : ${L.map(g=>[g.code,...new Set(g.hs)].join(' ')).join(' + ')}`:'')].filter(Boolean).join(' · '),tit=[et,k.join(' · ')].filter(Boolean).join(' · ');
    if(!foc&&(t0?d===t0:d>=TODAY))foc=d;if(pl)act=true;
    const dans2=pl||(O&&!un)?E.map((e,i)=>`<span class="dqhb${e[0]?' e-'+e[0]:''}">${X[i].map(g=>`<span style="${bgs(g.code)}">${esc(g.code).replace(/\.(?=.)/g,'.<wbr>')}${g.n>1?' ×'+g.n:''}</span>`).join('')||(un?'':dqLb(e[1]))}</span>`).join(''):'';
    return `<button type="button" class="dqd${x[0]?' e-'+x[0]:''}${dans2?' dqac':!un&&m[0]&&p[0]?' dqdd':''}${on?' on':''}${on&&d===r.d1?' d1':''}${on&&d===r.d2?' d2':''}${d<TODAY?' pa':''}${d===TODAY?' auj':''}" data-dqc="${d}" aria-pressed="${on}" tabindex="${foc===d?0:-1}" aria-label="${esc(jUn(fmt(d,{weekday:'long',day:'numeric',month:'long',year:'numeric'}))+(tit?' : '+tit:''))}"${tit?` title="${esc(capF(tit))}"`:''}><b>${+d.slice(8)}${k.length?'<i class="tr"></i>':''}${dans2&&un&&x[1]?`<em>${esc(x[1])}</em>`:''}</b>${dans2||(un?`<small>${dqLb(x[1])}</small>`:`<span class="dqhf">${E.map((e,i)=>`<small class="${e[0]?'e-'+e[0]:''}${e[0]&&E[1-i][0]?' deux':''}">${dqLb(e[1])}</small>`).join('')}</span>`)}</button>`};
  const mois=vis.map(m=>{let h='',s0=monday(m+'-01');/* téléphone : pas les semaines déjà passées ; Remplacements : la semaine passée reste visible, les autres sur demande */
    if(n===1&&m===TODAY.slice(0,7)&&!O?.tout){const w=addD(monday(TODAY),O?-7:0);if(w>s0&&!(r.d1&&r.d1<w)){s0=w;plus=!!O}}
    for(let s=s0;s.slice(0,7)<=m;s=addD(s,7)){const W=[0,1,2,3,4].map(i=>addD(s,i));if(W.some(d=>d.startsWith(m)))h+=W.map(d=>d.startsWith(m)?jour(d):'<span></span>').join('')}
    return `<div class="dqmo"><h4>${esc(capF(fmt(m+'-01',{month:'long',year:'numeric'})))}</h4><div class="dqgr"><span>lun.</span><span>mar.</span><span>mer.</span><span>jeu.</span><span>ven.</span>${h}</div></div>`}).join('');
  const nav=(v,l,i,off)=>`<button type="button" class="btn dqnv ${v<0?'p':'s'}" data-dqnav="${v}" aria-label="${l}" ${off?'disabled':''}>${svg(i,18)}</button>`,lg=(k,c,x)=>V0.has(k)?`<span><i class="${c}"></i>${x}</span>`:'';
  return `<div class="dqcal">${nav(-1,'Mois précédent',IC.left,F.m<=calMin().slice(0,7))}${nav(1,'Mois suivant',IC.right,vis[n-1]>=calMax().slice(0,7))}${mois}</div>${plus?'<button type="button" class="lnk rxt" data-rx="tout">Voir tout le mois</button>':''}
   <div class="dqlg">${lg('tad','e-tad','Télétravail')}${lg('ina','e-ina','Inactivité')}${lg('abs','e-abs',V0.has('form')?'Absence ou formation':'Absence')}${lg('att','e-att','Demande en attente')}${O?act||demi?'<span><i class="dqmi h"></i>En haut le matin, en bas l’après-midi</span>':'':demi?'<span><i class="dqmi"></i>À gauche le matin, à droite l’après-midi</span>':''}${trou?`<span><i class="tr"></i>${T.k==='tad'?'Activité à faire à la CDM ce jour-là':'Sans toi, un besoin n’est plus couvert'}</span>`:''}</div>`}
/* résumé de la demande, redessiné à chaque choix */
function dqSync(){const t=$('#dqT');if(!t)return;const F=dqF(),ech=t.value==='echange',a=myAgent(),D1=$('#dqD1'),D2=$('#dqD2'),J=$('#dqJ');if(!a)return;if(ech&&J.value==='J')J.value='M';/* le moment choisi avant l'échange revient quand on quitte l'échange */if(ech&&F.t!=='echange')F.dj0=F.dj;if(!ech&&F.t==='echange'&&F.dj0)J.value=F.dj0;if(D1.value&&!D2.value)D2.value=D1.value;
  document.querySelectorAll('[data-dqt]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.dqt===t.value));
  document.querySelectorAll('[data-dqj]').forEach(b=>{b.setAttribute('aria-pressed',b.dataset.dqj===J.value);b.hidden=ech&&b.dataset.dqj==='J'});
  const d1=D1.value,d2=D2.value||d1;if(d1&&d1!==F.d1&&(d1.slice(0,7)<F.m||d1.slice(0,7)>dqYm(F.m,dqVis()-1)))F.m=d1.slice(0,7);
  Object.assign(F,{t:t.value,d1,d2:D2.value,dj:J.value,n:$('#dqN').value});if(ech&&$('#eqAg'))F.eq={c1:$('#eqC1').value,ag2:$('#eqAg').value,s2:$('#eqD2').value,dj2:$('#eqJ2').value,c2:$('#eqC2').value,ok:$('#eqOk').checked};
  const r={id:'',agent:a.id,type:t.value,d1,d2:ech?d1:d2,dj:J.value,statut:'attente'},T=DT[r.type],vide=!d1,bad=vide||r.d2<d1||r.d2>addD(d1,370),H=bad?[]:demHalf(r),CG=bad?[]:demCg(r),h0=$('#dqH'),R0=$('#dqR'),C=$('#dqC'),E=$('#dqE'),W=$('#dqW');
  const fo=document.activeElement?.dataset?.dqc;$('#dqCal').innerHTML=dqCal(a,r,bad);if(fo)document.querySelector(`[data-dqc="${fo}"]`)?.focus({preventScroll:true});
  h0.hidden=T.k!=='tad'&&T.k!=='inact';h0.innerHTML=T.k==='tad'?'<b>Ton télétravail habituel est déjà prévu</b>, tu le vois dans le calendrier : demande seulement les jours en plus ou changés.':'<b>Ton temps partiel habituel est déjà prévu</b>, tu le vois dans le calendrier : demande seulement les jours en plus ou changés.';
  $('#dqL').textContent=ech?'Jour':'Du';$('#dqP').textContent=ech?'touche le jour de l’activité que tu donnes':F.p&&d1?'touche le dernier jour, ou garde ce seul jour':vide?'touche le premier jour dans le calendrier':'';
  const Q=F.eq,dup=!bad&&DEM.some(x=>x.agent===a.id&&x.statut!=='refusee'&&x.type===r.type&&x.d1===r.d1&&x.d2===r.d2&&x.dj===r.dj),deja=H.length>0&&!ech&&demDone(r),
    fer=[];if(!bad&&!ech)for(let s=d1;s<=r.d2;s=addD(s,1))if(FER[s]&&pd(s).getDay()%6)fer.push(FER[s]);
  const nj=H.length/2;R0.innerHTML=vide?`<div class="dqv0">${dqIc(r.type,22)}<p><b>${esc(dqNom(r.type))}</b><span>${ech?'Choisis le jour de l’activité que tu donnes, puis le collègue.':'Choisis tes jours dans le calendrier : l’effet sur l’équipe s’affiche ici avant l’envoi.'}</span></p></div>`
    :`<div class="dqv0">${dqIc(r.type,22)}<p><b>${esc(dqNom(r.type))}</b><span class="q">${bad?'Dates à corriger':esc(dqQuand(r))}</span></p></div>${H.length&&!ech?`<div class="dqnj"><b>${nj===.5?'½':nf(nj)}</b><span>${nj<=1?'jour demandé':'jours demandés'}${fer.length?`<small>${plur(fer.length,'jour férié non compté','jours fériés non comptés')} : ${esc(fer.join(', '))}</small>`:''}</span></div>`:''}`;
  C.innerHTML=r.type==='conge'&&H.length?demAns(r).map(([y,n])=>{const x=cgSolde(a,y);return x.q?`<p class="dqsd"><span>Congés ${y} : </span><b>${nf(x.rest)} → <span class="${x.rest-n<0?'neg':''}">${nf(x.rest-n)}</span> j</b></p>`:''}).join(''):'';
  let h='';
  if(ech){if(!vide){const B=AG[Q.ag2],vb=B?eff(B.id,r.d1,r.dj):null;h=!Q.c1?'<p class="muted">Tu n’as pas d’activité au planning à ce moment-là : choisis un autre jour ou un autre moment.</p>':!B?'<p class="muted">Choisis l’activité que tu donnes et le collègue.</p>'
      :`<p class="dqec">Tu donnes <b>${esc(Q.c1)}</b> à <b>${esc(B.nom)}</b>${Q.c2?` et tu reprends <b>${esc(Q.c2)}</b> (${esc(jUn(fmt(Q.s2,{weekday:'short',day:'numeric',month:'short'})))} ${djT(Q.dj2)})`:''}.</p>`+(vb.ab||vb.pI?`<p class="dqko">${esc(B.nom)} n’est pas là à ce moment-là.</p>`:vb.x.length?`<p class="muted">${esc(B.nom)} a déjà ${esc(vb.x.map(x=>x.code).join(' + '))} à ce moment-là : l’activité s’y ajoutera.</p>`:`<p class="muted">${esc(B.nom)} n’a rien d’autre au planning à ce moment-là.</p>`)}}
  else if(vide)h='';
  else if(!H.length)h=`<p class="muted">${bad?'Choisis des dates valides (du … au …).':CG.length?'Ton opérateur te donne déjà congé à ce moment-là : aucune demande n’est nécessaire.':'Aucun jour ouvré dans cette période (week-end ou jour férié).'}</p>`;
  else{const R=H.map(([s,dj])=>{const m=dqTrou(a,T,s,dj);return {s,dj,ko:m.length>0,t:m.length?m.join(' · '):T.k==='tad'?'Possible en télétravail':'Couverture assurée'}}),L=[];
    for(const x of R){const p=L[L.length-1];if(p&&p.s===x.s&&p.t===x.t)p.dj='J';else L.push({...x})}
    /* ce qui pose problème, jour par jour ; le reste tient en une ligne */
    const K=L.filter(x=>x.ko),O=L.filter(x=>!x.ko),li=x=>`<li><span>${esc(capF(fmt(x.s,{weekday:'short',day:'numeric',month:'short'})))}${x.dj==='J'?'':x.dj==='M'?' matin':' ap.-midi'}</span><b class="${x.ko?'ko':'ok'}">${esc(x.t)}</b></li>`;
    h=`<h4>Effet sur l’équipe</h4><ul>${K.slice(0,8).map(li).join('')}${O.length===1?li(O[0]):O.length?`<li><span>${K.length?'Les autres jours':'Tous les jours'}</span><b class="ok">${esc(O[0].t)}</b></li>`:''}</ul>${K.length>8?`<p class="muted">… et ${plur(K.length-8,'autre ligne','autres lignes')}</p>`:''}`;
    const C2=[...new Set(demConf(r).map(x=>x.code))];if(C2.length)h+=`<p class="dqdj"><span>Déjà prévu pour toi à ce moment-là :</span> ${C2.map(c=>ch(c)).join(' ')}</p>`}
  if(H.length&&CG.length)h+=`<p class="muted">Déjà donné par ton opérateur, pas compté dans ta demande : ${esc([...new Set(CG.map(x=>x[0]))].map(s=>{const J=CG.filter(x=>x[0]===s);return fmt(s,{weekday:'short',day:'numeric',month:'short'})+(J.length>1||r.dj!=='J'?'':' '+djT(J[0][1]))+' ('+cgAg(a,s,J[0][1])+')'}).join(', '))}.</p>`;
  E.innerHTML=h;
  const w=bad||ech?[]:[...(deja?[T.k==='tad'?'tu es déjà en télétravail à ce moment-là : aucune demande n’est nécessaire':'c’est déjà dans ton planning']:[]),...(dup?['tu as déjà fait cette demande']:[]),...regWarn(r,true)];
  W.innerHTML=w.length?`<div class="dqr"><b>À savoir avant d’envoyer</b>${w.map(x=>`<span>• ${esc(capF(x))}</span>`).join('')}</div>`:'';$('#dqRes').textContent='';
  $('#dqGo').disabled=!H.length||(ech&&(!Q.c1||!Q.ag2))}
function dqPrend(s){const F=dqF(),D1=$('#dqD1'),D2=$('#dqD2'),ech=$('#dqT').value==='echange';if(!ech&&F.p&&s>=D1.value){D2.value=s;F.p=0}else{D1.value=D2.value=s;F.p=ech?0:1}echRefresh();dqSync()}
const dqK=()=>route==='remplacements'?{F:REM,n:1,prend:remPrend,maj:remDraw}:{F:dqF(),n:dqVis(),prend:dqPrend,maj:dqSync};
document.addEventListener('click',e=>{const c=e.target.closest('[data-dqc]'),n=e.target.closest('[data-dqnav]');if(!c&&!n)return;const K=dqK();if(c)return route==='remplacements'&&e.detail>1?undefined:K.prend(c.dataset.dqc);if(!n)return;const F=K.F,v=n.dataset.dqnav;F.m=dqYm(F.m,+v);K.maj();document.querySelector(`[data-dqnav="${v}"]:not(:disabled)`)?.focus({preventScroll:true})});
/* au clavier : les flèches passent d'un jour à l'autre, même d'un mois à l'autre */
document.addEventListener('keydown',e=>{const c=e.target.closest?.('[data-dqc]');if(!c)return;const v={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}[e.key];if(!v)return;e.preventDefault();let s=c.dataset.dqc,g=0;do s=addD(s,v);while(!isWork(s)&&g++<9);if(s<calMin()||s>calMax())return;
  const {F,n,maj}=dqK(),m=s.slice(0,7);if(m<F.m||m>dqYm(F.m,n-1)){F.m=m<F.m?m:dqYm(m,1-n);maj()}const b=document.querySelector(`[data-dqc="${s}"]`);if(b){document.querySelectorAll('[data-dqc][tabindex="0"]').forEach(x=>x.tabIndex=-1);b.tabIndex=0;b.focus()}});
/* le dernier jour reste à choisir : la période se dessine sous la souris */
document.addEventListener('mouseover',e=>{const F=route==='demandes'?DQ.f:route==='remplacements'?REM:null;if(!F?.p)return;const c=e.target.closest?.('[data-dqc]')?.dataset.dqc||'';document.querySelectorAll('[data-dqc]').forEach(b=>b.classList.toggle('pv',!!c&&b.dataset.dqc>F.d1&&b.dataset.dqc<=c))});
document.addEventListener('input',e=>{if(e.target.id==='dqN')dqF().n=e.target.value});
let dqLg=0;addEventListener('resize',()=>{if(route!=='demandes'||dqLg===dqVis())return;dqLg=dqVis();dqSync()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-dqt],[data-dqj]');if(!b)return;const s=b.dataset.dqt?$('#dqT'):$('#dqJ');s.value=b.dataset.dqt||b.dataset.dqj;s.dispatchEvent(new Event('change',{bubbles:true}))});
document.addEventListener('change',e=>{const k=e.target.id;if(!['dqT','dqD1','dqD2','dqJ','eqC1','eqAg','eqD2','eqJ2','eqC2','eqOk'].includes(k))return;const D1=$('#dqD1'),D2=$('#dqD2');if(k==='dqD1'||k==='dqD2')dqF().p=0;if(k==='dqD1'&&D1.value&&D2.value<D1.value)D2.value=D1.value;dqSync()});
/* ---------- écran du valideur ---------- */
/* ---------- activités à replacer : un remplaçant est proposé ---------- */
const TDL=()=>{const L=[];for(const r of DEM)(r.decision?.todo||[]).forEach((t,i)=>L.push({r,i,t,k:`${r.id}|${i}`}));return L};
/* propositions calculées l'une après l'autre : personne n'est proposé deux fois au même moment */
function todoPlan(pris=new Set()){const P=DQ.pick=DQ.pick||{};return TDL().map(o=>{const {t}=o,L=noRepl(t.code)||t.s<TODAY?[]:gapCands(t.s,t.dj,'code:'+t.code,t.code).filter(c=>c.id!==t.ag),z=c=>c.id+t.s+t.dj;
  const rep=o.k in P?P[o.k]:L.find(c=>!pris.has(z(c)))?.id||'';if(rep)pris.add(rep+t.s+t.dj);return {...o,L,rep}})}
function demTodoHtml(o){const {r,i,t,k,L,rep}=o,ag=AG[t.ag]?.nom||'',T=new Set(L.map(c=>c.id)),X=[];
  for(const a of agAt(t.s))if(a.id!==t.ag&&!T.has(a.id)){const v=eff(a.id,t.s,t.dj);if(v.ab||v.pI||v.x.length>=4||v.x.some(x=>x.code===t.code))continue;X.push([a,v.x.length?v.x.map(x=>x.code).join(' + '):'libre',canDo(a.id,t.code,t.s)?fits(t.code,v.lieu)?'':v.lieu==='TAD'?'en télétravail':'à la CDM':'activité non attribuée'])}
  const S=[];for(let s=addD(t.s,1),g=0;S.length<3&&g<40;s=addD(s,1),g++){if(!isWork(s))continue;for(const dj of ['M','A']){const v=eff(t.ag,s,dj);if(!v.ab&&!v.pI&&!v.x.length&&!offH(t.code,dj)&&S.length<3)S.push([s,dj])}}
  const op=DQ.todoOpen===k,opt=(id,n,s)=>`<option value="${esc(id)}" ${rep===id?'selected':''}>${esc(n)} (${esc(s)})</option>`;
  return `<li class="dtodo"><div class="dtt"><span class="chip" style="${bgs(t.code)}">${esc(t.code)}</span><span><b>${esc(capF(fmt(t.s,{weekday:'short',day:'numeric',month:'short'})))} ${djT(t.dj)}</b><small>prévu pour ${esc(ag)}${t.info?' · '+esc(t.info):''}</small></span></div>
  <div class="dta"><select data-tdrep="${esc(k)}" aria-label="Remplaçant pour ${esc(t.code)}"><option value="">${noRepl(t.code)?'Pas de remplaçant nécessaire':L.length?'Choisir…':'Personne de libre : choisir…'}</option>${L.length?`<optgroup label="Proposés">${L.map(c=>opt(c.id,c.nom,c.bo?'laisse le back-office':'libre')).join('')}</optgroup>`:''}${X.length?`<optgroup label="Autres personnes">${X.map(([a,n,w])=>opt(a.id,a.nom,[n,w].filter(Boolean).join(', '))).join('')}</optgroup>`:''}</select>
   <button type="button" class="btn sm pri" data-tdok="${esc(k)}" ${rep?'':'disabled'}>Confier</button><button class="btn sm" data-tdmv="${esc(k)}" aria-expanded="${op}">Déplacer</button><button class="btn sm" data-tddel="${esc(k)}">Supprimer</button></div>
  ${op?`<div class="dmv">${S.length?'Prochaines demi-journées libres de '+esc(ag)+' : '+S.map(([s,dj])=>`<button class="btn sm" data-tdgo="${esc(k)}|${s}|${dj}">${esc(fmt(s,{weekday:'short',day:'numeric',month:'short'}))} ${djT(dj)}</button>`).join(' '):'<span class="muted">Pas de demi-journée libre dans les 40 prochains jours.</span>'}
   <span class="dmvc">ou <input type="date" data-tdd="${esc(k)}" min="${calMin()}" max="${calMax()}"><select data-tdj="${esc(k)}"><option value="M">matin</option><option value="A">après-midi</option></select><button class="btn sm" data-tdgo2="${esc(k)}">Déplacer ici</button></span></div>`:''}</li>`}
function demTodos(only){return todoPlan().filter(o=>!only||only===o.r.id).map(demTodoHtml)}
const todoAll=only=>{const n=todoPlan().filter(o=>(!only||o.r.id===only)&&o.rep).length;return n>1?`<button type="button" class="btn pri" data-tdall="${esc(only||'')}">Confier les ${n} activités proposées</button>`:''};
const todoPut=o=>demAddAct(o.rep,o.t.s,o.t.dj,o.t.code,o.t.info,o.t.h);
document.addEventListener('change',e=>{const s=e.target;if(s.dataset?.tdrep===undefined)return;(DQ.pick=DQ.pick||{})[s.dataset.tdrep]=s.value;RG.v++;const b=s.closest('.dtodo')?.querySelector('[data-tdok]');if(b)b.disabled=!s.value});
document.addEventListener('click',async e=>{const b=e.target.closest('[data-tdok],[data-tdall]');if(!b||b.disabled)return;b.disabled=true;
  if(b.dataset.tdok){const o=todoPlan().find(x=>x.k===b.dataset.tdok);if(o?.rep){DQ.pick={};await demTodoDone(o.k,()=>todoPut(o),{q:rgJr(o.t.s,o.t.dj),code:o.t.code,t:`confié à ${AG[o.rep].nom}`,msg:[{ag:o.rep,t:rgMsgT(o.t.s,o.t.dj,o.t.code,o.t.ag)}]},()=>route!=='atraiter'&&msgOpen(o.rep,`${o.t.code} confié à ${AG[o.rep].nom}.`,`${covWord('code:'+o.t.code)} le ${fmt(o.t.s,{weekday:'long',day:'numeric',month:'long'})} ${djT(o.t.dj)}, c’est pour toi (à la place de ${pren(AG[o.t.ag])||'ton collègue'}). Merci !`,'petit changement : '))}return}
  const only=b.dataset.tdall,P=todoPlan().filter(o=>(!only||o.r.id===only)&&o.rep);let n=0;DQ.pick={};
  try{await rgDo({q:'',t:plur(P.length,'activité replacée','activités replacées'),msg:P.map(o=>({ag:o.rep,t:rgMsgT(o.t.s,o.t.dj,o.t.code,o.t.ag)}))},async()=>{for(const r of new Set(P.map(o=>o.r))){const Q=P.filter(o=>o.r===r),fait=[];try{for(const o of Q){await todoPut(o);fait.push(o.i);n++}}finally{if(fait.length)await demUpd(r,{decision:{...r.decision,todo:r.decision.todo.filter((_,j)=>!fait.includes(j))}})}}});flash(`${plur(n,'activité replacée','activités replacées')}.`)}
  catch(x){flash(`Arrêt après ${plur(n,'activité replacée','activités replacées')} : ${x?.message||x}`,true)}DQ.todoOpen=null;render(true)});
/* message prêt à copier pour la personne concernée */
/* message prêt à envoyer : salutation, texte et signature (le prénom de celui qui l'envoie), chacun sur sa ligne */
function msgTexte(qui,corps){const moi=pren(myAgent());return `Bonjour ${qui},\n\n${capF(corps)}${moi?`\n\nÀ bientôt,\n${moi}`:''}`}
/* une demi-journée en toutes lettres : [« PERM (salle 3) », « à la CDM »] */
function msgCase(a,s,dj,c){const x=acts(c),ab=!!info(x[0]?.code)?.abs;if(!x.length&&!c?.l)return ['',''];
  const l=ab?'':c?.l||(!c?.x&&isWork(s)&&(p=>p!=='I'&&p)(pat(a,s,dj)))||a?.lieu||'',u=l.trim().toUpperCase();
  return [x.map(z=>{const d=[z.h&&z.h!=='-'?hCourt(z.h.split('-')):'',sansNom(z.info)].filter(Boolean);return z.code+(d.length?` (${d.join(', ')})`:'')}).join(' + '),u==='CDM'?'à la CDM':u==='TAD'?'en télétravail':l]}
const djOrd=(x,y)=>x.slice(0,2)-y.slice(0,2)||(x[2]==='M'?-1:1);/* clés « 14M » : par date, le matin d'abord */
/* les changements d'un collègue, regroupés : journée entière, puis jours qui se suivent */
function msgChg(r){const a=AG[r.agent],D=new Map(),L=[],der={};
  for(const k of Object.keys(r.changes||{}).sort(djOrd)){const s=r.mois+'-'+k.slice(0,2),dj=k[2],c=r.changes[k],mt=z=>z.filter(Boolean).join(', '),N=msgCase(a,s,dj,c.n),O=msgCase(a,s,dj,c.o),n=mt(N)||(isWork(s)&&!hpAg(a,s)&&!cgAg(a,s,dj)&&pat(a,s,dj)==='I'?INACT():'plus rien de prévu'),o=mt(O);
    /* une activité qui laisse la place à une absence : « avant » n'apprend rien au collègue */
    const abs=y=>!!info(acts(y)[0]?.code)?.abs,/* et ce qui ne change pas (l'activité ou le lieu) n'est pas répété */
      av=!o||o===n||abs(c.n)&&!abs(c.o)?'':` (avant : ${O[0]&&O[1]===N[1]?O[0]:O[1]&&O[0]===N[0]?O[1]:o})`,t=(o===n?n+' (mis à jour)':n)+av;if(!D.has(s))D.set(s,{});D.get(s)[dj]=t}
  for(const [s,d] of D)for(const [q,t] of d.M&&d.M===d.A?[['J',d.M]]:Object.entries(d)){const p=der[q];let g=p&&addD(p.au,1);while(g&&g<s&&!isWork(g))g=addD(g,1);
    if(p&&p.t===t&&g===s){p.au=s;p.n++}else L.push(der[q]={q,t,du:s,au:s,n:1})}
  const an=+r.mois.slice(0,4)!==yNow()?{year:'numeric'}:{},j=(s,o)=>fmt(s,{weekday:'long',day:'numeric',...o}).replace(/ 1(?= |$)/,' 1er'),m={month:'long',...an};
  return L.map(x=>`• ${x.n<2?capF(j(x.du,m)):x.n<3?`${capF(j(x.du,{}))} et ${j(x.au,m)}`:`Du ${j(x.du,{})} au ${j(x.au,m)}`}${x.q==='J'?x.n<2?', toute la journée':'':x.q==='M'?x.n<2?', matin':', le matin':x.n<2?', après-midi':', l’après-midi'} : ${x.t}`).join('\n')}
function msgOpen(id,fait,corps,intro=''){const a=AG[id];if(!a)return;const t=msgTexte(pren(a),intro+corps);
  dlg('msgDlg',`Prévenir ${a.nom}`,`<div class="msg ok" role="status">${svg(IC.check,16)}<span>${esc(fait)}</span></div><label class="msg"><span>Message prêt à envoyer (Teams, e-mail)</span><textarea rows="4" id="msgT">${esc(t)}</textarea></label><p class="msgn">${myAgent()?'Le message est signé de ton prénom. ':''}Tu peux le modifier avant de le copier.</p><div class="mdf"><button type="button" class="btn" data-mdx>Fermer</button><button type="button" class="btn pri" data-msgc>${svg(IC.copy,16)} Copier le message</button></div>`,560);const x=$('#msgT');x.style.height=Math.min(x.scrollHeight+4,Math.max(160,innerHeight*.5))+'px';x.scrollTop=0}
document.addEventListener('click',e=>{if(e.target.closest('[data-msgc]'))copier($('#msgT').value)});
/* listes de trous : « Combler un par un » */
document.addEventListener('click',e=>{const b=e.target.closest('[data-gll]');if(b)gapOpen((GL[b.dataset.gll]||[])[0],GL[b.dataset.gll])});
async function demTodoDone(k,f,e,fin){const [id,i]=k.split('|');const r=DEM.find(x=>x.id===id);if(!r)return;const t=r.decision.todo[+i];try{await rgDo({q:rgJr(t.s,t.dj),code:t.code,msg:[],...e},async()=>{await f(t);await demUpd(r,{decision:{...r.decision,todo:r.decision.todo.filter((_,j)=>j!==+i)}})});DQ.todoOpen=null;DQ.pick={};render(true);rgDlgMaj();fin?.()}catch(e){flash('Action impossible : '+(e?.message||e),true)}}
const rgDepl=(k,s,dj)=>{const [id,i]=k.split('|'),t=DEM.find(x=>x.id===id)?.decision?.todo?.[+i];if(t)demTodoDone(k,x=>demAddAct(x.ag,s,dj,x.code,x.info,x.h),{t:`déplacé au ${rgJr(s,dj)}`,msg:[{ag:t.ag,t:`${t.code} prévu ${rgJr(t.s,t.dj)} passe au ${rgJr(s,dj,1)}`}]})};
async function demAddAct(ag,s,dj,code,inf,h){const c=cellOf(ag,s,dj);c.a=(c.a||[]).filter(x=>!info(x[0])?.abs);if(!isBO(code)&&c.a.every(x=>!x?.[0]||isBO(x[0])))c.a=[];if(c.a.length>=4)throw new Error('cette demi-journée a déjà 4 activités');c.a.push(mkA(code,inf,h));await demWrite([{ag,s,dj,cell:c}])}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-tdmv],[data-tddel],[data-tdgo],[data-tdgo2],[data-dqok],[data-dqno],[data-dqfold],[data-dqm]');if(!b)return;
  if(b.dataset.tdmv){DQ.todoOpen=DQ.todoOpen===b.dataset.tdmv?null:b.dataset.tdmv;if(b.closest('dialog'))rgDlgMaj();else render(true);return}
  if(b.dataset.tddel){if(!await askOk('Supprimer cette activité ?','Elle n\'aura pas lieu. Tu peux la rétablir depuis l\'Historique.','Supprimer',true))return;demTodoDone(b.dataset.tddel,async()=>{},{t:'supprimé'});return}
  if(b.dataset.tdgo){const p=b.dataset.tdgo.split('|');rgDepl(p[0]+'|'+p[1],p[2],p[3]);return}
  if(b.dataset.tdgo2){const k=b.dataset.tdgo2,d=document.querySelector(`[data-tdd="${CSS.escape(k)}"]`)?.value,j=document.querySelector(`[data-tdj="${CSS.escape(k)}"]`)?.value;if(!d||!isWork(d)){flash('Choisis un jour ouvré.',true);return}rgDepl(k,d,j);return}
  if(b.dataset.dqm){DQ.mois=b.dataset.dqm;render(true);return}
  const r=DEM.find(x=>x.id===(b.dataset.dqok||b.dataset.dqno));if(!r)return;const card=b.closest('.dcard'),fin=()=>{document.getElementById('rgDlg')?.close();render(true);if(route==='atraiter')$('#rgT')?.focus({preventScroll:true})};
  if(b.dataset.dqno){const rf=card.querySelector('.dref');if(rf.hidden){rf.hidden=false;rf.querySelector('input').focus();return}const m=rf.querySelector('[data-dqmot]').value.trim();if(!m){rf.querySelector('input').focus();flash('Indique le motif du refus.',true);return}
    b.disabled=true;try{await rgDo({q:dPer(r),t:`${rgQui(r)} : ${dqNom(r.type).toLowerCase()}, demande refusée`,msg:[{ag:r.agent,d:1,t:`je ne peux pas accepter ta demande (${demNom(r)}) : ${m.replace(/[.\s]+$/,'')}. Parlons-en si tu veux.`}]},()=>demUpd(r,{statut:'refusee',motif:m,decision:{...(r.decision?.ech?{ech:r.decision.ech}:{}),par:me.email,at:new Date().toISOString()}}));fin()}catch(x){flash('Refus impossible : '+(x?.message||x),true);b.disabled=false}return}
  const T=DT[r.type],o={};if(T.k==='tad'||T.k==='inact'){const v=card.querySelector('[data-dqx]')?.value;if(v&&v!=='add')o.swap=JSON.parse(v)}
  else if(T.k==='c'&&card.querySelector('[data-dqk]')?.value==='keep')o.keep=true;
  const F=o.keep?[]:[...card.querySelectorAll('[data-dqr]')].map(x=>{const [s,dj,...c]=x.dataset.dqr.split('|');return {s,dj,code:c.join('|'),rep:x.value==='-'?'':x.value,no:x.value==='-'}});
  const J=[...card.querySelectorAll('[data-dqj]')],S=J.filter(x=>x.checked).map(x=>x.dataset.dqj),part=J.length&&S.length<J.length;if(part&&!S.length){flash('Coche au moins un jour à accepter.',true);return}
  const X=F.filter(f=>!part||S.includes(f.s));b.disabled=true;
  try{if(part)await rgDo({...rgAccE(r,X),q:`${plur(S.length,'jour','jours')} sur ${J.length}`,t:`${rgQui(r)} : ${dqNom(r.type).toLowerCase()}, demande acceptée en partie`,msg:[{ag:r.agent,d:1,t:`ta demande (${demNom(r)}) est acceptée pour ${etL(S.map(s=>rgJr(s,'')))}. Le reste attend encore une réponse.`},...X.filter(f=>f.rep).map(f=>({ag:f.rep,t:rgMsgT(f.s,f.dj,f.code,r.agent)}))]},async()=>{for(const q of await demSplit(r,S)){const todo=await demAccept(q,o);if(todo.length)await demConfie(q,todo,X)}});
    else await rgAcc(r,o,X);fin()}catch(x){flash('Acceptation impossible : '+(x?.message||x),true);b.disabled=false;render(true)}});
const demNom=r=>`${String(DT[r.type]?.t||r.type).replace(/ \(.*$/,'').replace(/ en plus ou changée?$/,'').toLowerCase()}, ${dPer(r)}`;
/* les réponses possibles à « Qui reprend cette activité ? » */
function repOpt(c,L,rep,no,ag){const V=new Set(L.map(z=>z.id)),X=agAt(c.s).filter(z=>z.id!==ag&&!V.has(z.id)).map(z=>[z,eff(z.id,c.s,c.dj)]).filter(([z,v])=>!v.ab&&!v.pI&&v.x.length<4&&!v.x.some(x=>x.code===c.code));
  return `${no?'<option value="-">Pas de remplaçant nécessaire</option>':''}<option value="" ${!rep&&!no?'selected':''}>${no||L.length?'À confier plus tard':'Personne de libre : à confier plus tard'}</option>${L.length?`<optgroup label="Disponibles">${L.map(z=>`<option value="${esc(z.id)}" ${rep===z.id?'selected':''}>${esc(z.nom)} (${z.bo?'en back-office':'libre'}${z.tad?', en télétravail':''})</option>`).join('')}</optgroup>`:''}${X.length?`<optgroup label="Autres collègues">${X.map(([z,v])=>`<option value="${esc(z.id)}" ${rep===z.id?'selected':''}>${esc(z.nom)} (${esc([v.x.length?v.x.map(x=>x.code).join(' + '):'libre',canDo(z.id,c.code,c.s)?fits(c.code,v.lieu)?'':v.lieu==='TAD'?'en télétravail':'à la CDM':'activité non attribuée'].filter(Boolean).join(', '))})</option>`).join('')}</optgroup>`:''}`}
function demCard(r,F=[],o={}){const a=AG[r.agent],T=DT[r.type]||{t:r.type,k:''},C=demConf(r),W=demWarn(r,F,!!o.swap),H=T.k==='tad'||T.k==='inact'?demHab(r):[];
  const habG=[];if(H.length){const by=new Map();H.forEach(([s,dj])=>{if(!by.has(s))by.set(s,[]);by.get(s).push([s,dj])});for(const [s,l] of by)habG.push([s,l])}
  const per=r.d1===r.d2?fmt(r.d1,{weekday:'short',day:'numeric',month:'short'}):`${fmt(r.d1,{day:'numeric',month:'short'})} → ${fmt(r.d2,{day:'numeric',month:'short'})}`;
  const opt=T.k==='tad'||T.k==='inact'?`<label class="dsel">Inscrire comme <select data-dqx><option value="add">ajout (en plus du jour habituel)</option>${habG.map(([s,l])=>`<option value='${esc(JSON.stringify(l))}' ${o.sw===s?'selected':''}>échange avec ${esc(fmt(s,{weekday:'long',day:'numeric'}))}</option>`).join('')}</select></label>`
    :T.k==='c'&&C.length?`<label class="dsel">Activités prévues <select data-dqk><option value="rep">les remplacer</option><option value="keep">garder les deux</option></select></label>`:'';
  return `<article class="dcard dk-${esc(r.type)}">${av(r.agent)}<div class="dmain">
   <div class="dhd"><span class="dwho">${esc(a?.nom||'?')}</span><span class="dty">${esc(T.k==='ech'?'Échange':T.t.replace(/ \(.*$/,'').replace(' en plus ou changée','').replace(' en plus ou changé',''))}</span><b class="ddt">${esc(per)}</b><span class="dmo">${r.dj==='J'?(r.d1===r.d2?'journée entière':'journées entières'):r.dj==='M'?'matin seulement':'après-midi seulement'}</span>${r.source==='import'?'<span class="dsrc">Excel</span>':''}<span class="dwhen">demandé le ${esc(r.cree?new Date(r.cree).toLocaleDateString('fr-BE',{day:'numeric',month:'short',year:'numeric'}):'?')}${r.source==='import'?' (import)':''}</span></div>
   ${T.k==='ech'?`<div class="dech">${echTxt(r)}</div>`:''}${r.note?`<div class="dnt">« ${esc(r.note)} »</div>`:''}
   ${C.length?`<div class="dplan"><b>${T.k==='c'?'Ses activités prévues, et qui les reprend':'Qui reprend ses activités ?'}</b><ul class="drep">${C.map((c,i)=>{const f=F.find(f=>f.s===c.s&&f.dj===c.dj&&f.code===c.code)||{L:[]},no=noRepl(c.code),L=f.L.filter(z=>z.id!==r.agent);
     return `<li><span class="drq">${dji(c.dj,15)}<span>${esc(capF(rgJr(c.s,'')))} <small>${djT(c.dj)}</small></span></span><span class="chip" style="${bgs(c.code)}">${esc(c.code)}</span><select data-dqr="${esc([c.s,c.dj,c.code].join('|'))}" aria-label="${esc(`Qui reprend ${c.code} ${rgJr(c.s,c.dj,1)} ?`)}">${repOpt(c,L,f.rep,no,r.agent)}</select></li>`}).join('')}</ul></div>`:''}
   ${W.map(w=>`<div class="dwarn">${esc(capF(w))}</div>`).join('')}${C.length||W.length?'':'<div class="dwok">Aucun problème détecté</div>'}${opt}
   ${(()=>{const D=[...new Set(demHalf(r).map(x=>x[0]))];return D.length>1?`<details class="djours"><summary>Accepter seulement certains jours…</summary><div>${D.map(s=>`<label><input type="checkbox" data-dqj="${s}" checked> ${esc(fmt(s,{weekday:'short',day:'numeric',month:'short'}))}</label>`).join('')}</div><small class="muted">Décoche les jours à ne pas accepter maintenant : ils restent en attente comme une demande à part, que tu pourras refuser ensuite.</small></details>`:''})()}</div>
   <div class="dbtn"><button class="btn dok" data-dqok="${esc(r.id)}">${svg(IC.check,16)} Accepter</button><button class="btn dno" data-dqno="${esc(r.id)}">${svg(IC.x,16)} Refuser</button></div>
   <div class="dref" hidden><input data-dqmot placeholder="Motif du refus (obligatoire)" maxlength="160"><button class="btn danger" data-dqno="${esc(r.id)}">Confirmer le refus</button></div></article>`}
function demCal(){const m=DQ.mois||TODAY.slice(0,7);const N=new Date(+m.slice(0,4),+m.slice(5),0).getDate(),D=[];for(let i=1;i<=N;i++){const s=m+'-'+String(i).padStart(2,'0');if(pd(s).getDay()%6)D.push(s)}
  const P=DEM.filter(r=>r.statut==='attente');const pv=(ag,s,dj)=>P.find(r=>r.agent===ag&&r.d1<=s&&r.d2>=s&&(r.dj==='J'||r.dj===dj));
  const lt=(a,s,dj)=>{if(!isWork(s))return['fer',''];{const z=eff(a.id,s,dj);if(z.hp)return['',''];if(z.cg)return['ab','E']}const p=pv(a.id,s,dj);if(p)return['pen',DT[p.type]?.l||'?'];const v=eff(a.id,s,dj);if(v.pI||isInact(v.x[0]?.code))return['in','I'];if(v.ab){const n=norm(v.x[0]?.code||'');return['ab',n.startsWith('conge')?'C':n.startsWith('recup')?'R':n.startsWith('dispense')?'D':n.startsWith('maladie')?'M':(v.x[0]?.code||'?')[0]]}
    if(v.x.some(x=>x.code==='FORM'))return['fo','F'];if(v.x.some(x=>x.code==='RDV MED'))return['ab','M'];if(v.lieu==='TAD')return['td','T'];return['','']};
  const prv=addD(m+'-01',-1).slice(0,7),nxt=addD(m+'-28',7).slice(0,7);
  return `<div class="sec"><h3>Calendrier des absences · ${esc(fmt(m+'-01',{month:'long',year:'numeric'}))}</h3><span><button class="btn sm" data-dqm="${prv}" aria-label="Mois précédent">‹</button> <button class="btn sm" data-dqm="${nxt}" aria-label="Mois suivant">›</button></span></div>
  <p class="muted dleg"><span class="qc qc-ab">C</span> congé · <span class="qc qc-ab">R</span> récup · <span class="qc qc-ab">D</span> dispense · <span class="qc qc-ab">M</span> maladie · ${(cfg.conges||[]).length?'<span class="qc qc-ab">E</span> congé donné par l’opérateur · ':''}<span class="qc qc-fo">F</span> formation · <span class="qc qc-td">T</span> télétravail · <span class="qc qc-in">I</span> inactivité · <span class="qc qc-pen">C</span> demande en attente · ligne du haut = matin, du bas = après-midi</p>
  <div class="wrap dcalw"><table class="dcal"><thead><tr><th class="ag">Agent</th>${D.map(s=>`<th class="${isWork(s)?'':'fer'}">${esc(fmt(s,{weekday:'narrow'}))}<br>${+s.slice(8)}</th>`).join('')}</tr></thead><tbody>${agents(false,D[0],D[D.length-1]).map(a=>`<tr><th class="ag">${esc(a.nom)}</th>${D.map(s=>{const [c1,l1]=lt(a,s,'M'),[c2,l2]=lt(a,s,'A');return `<td><span class="qc qc-${c1||'no'}">${l1}</span><span class="qc qc-${c2||'no'}">${l2}</span></td>`}).join('')}</tr>`).join('')}</tbody></table></div>`}
V.demandes.ctl=()=>'';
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
        dc.forEach((s,j)=>{if(!s||!isWork(s)||cgAg(cur,s,dj))return;const v=String(R0[j]??'').trim().toUpperCase();const t=AXC[v];if(!t)return;if(t==='tad'&&pat(cur,s,dj)==='TAD')return;if(t==='inact'&&pat(cur,s,dj)==='I')return;H.push({ag:cur.id,s,dj,t})})}}
    /* regroupement : journées entières consécutives, sinon demi-journées */
    const by=new Map();for(const h of H){const k=h.ag+'|'+h.t;if(!by.has(k))by.set(k,new Map());const m=by.get(k);m.set(h.s,(m.get(h.s)||'')+h.dj)}
    const out=[];for(const [k,m] of by){const [ag,t]=k.split('|');const days=[...m.keys()].sort();let run=null;const flush=()=>{if(run){out.push(run);run=null}};
      for(const s of days){const v=m.get(s),full=['M','A'].every(h=>v.includes(h)||cgAg(AG[ag],s,h));
        if(full){if(run&&run.dj==='J'){let g=addD(run.d2,1);while(g<s&&(!isWork(g)||cgAg(AG[ag],g)))g=addD(g,1);if(g===s){run.d2=s;continue}}flush();run={agent:ag,type:t,d1:s,d2:s,dj:'J'}}
        else{flush();out.push({agent:ag,type:t,d1:s,d2:s,dj:v})}}flush()}
    const key=r=>[r.agent,r.type,r.d1,r.d2,r.dj].join('|'),ex=new Set(DEM.map(key));
    const rows=out.filter(r=>!ex.has(key(r))).map(r=>({...r,id:crypto.randomUUID?crypto.randomUUID():'d'+Date.now()+Math.random().toString(36).slice(2),email:(AG[r.agent]?.email||'').toLowerCase(),note:'',source:'import',cree:new Date().toISOString(),statut:demDone(r)?'acceptee':'attente'}));
    aData=rows;const acc=rows.filter(r=>r.statut==='acceptee').length;
    r.innerHTML=`${rows.length} demande(s) trouvée(s) : <b>${acc}</b> déjà dans le planning (marquées acceptées), <b>${rows.length-acc}</b> à valider par le valideur.${out.length>rows.length?` ${out.length-rows.length} déjà présente(s), ignorée(s).`:''}${skip.size?`<br>Noms non reconnus (ignorés) : ${esc([...skip].join(', '))}.`:''}<br>Le TAD et l'inactivité habituels (horaire type) ne sont pas repris.`;
    $('#aGo').disabled=!rows.length}catch(e){r.textContent='Lecture impossible : '+(e?.message||e)}}
async function aGo(){if(!aData)return;const r=$('#aRes');$('#aGo').disabled=true;try{for(let i=0;i<aData.length;i+=200){const x=await dbDem().insert(aData.slice(i,i+200));if(x.error)throw x.error;r.textContent=`Import : ${Math.min(i+200,aData.length)} / ${aData.length}…`}
  DEM.push(...aData);r.textContent=`Import terminé : ${aData.length} demande(s). Le valideur les retrouve dans « À régler ».`;aData=null;demBadge()}catch(e){r.textContent='Import interrompu : '+(e?.message||e);$('#aGo').disabled=false}}
document.addEventListener('change',e=>{if(e.target.id==='dqAg'){DQ.ag=e.target.value;render(true)}});
document.addEventListener('change',e=>{if(e.target.id==='aFile'&&e.target.files[0])aRead(e.target.files[0])});
document.addEventListener('click',e=>{if(e.target.id==='aGo')aGo()});
document.addEventListener('change',e=>{const c=e.target;if(c.dataset?.valck===undefined||!draft)return;const L=new Set(valList(draft)),m=c.dataset.valck.toLowerCase();c.checked?L.add(m):L.delete(m);draft.valideurs=[...L];delete draft.valideur;pDirtySoon()});
/* Remplacements : rappel des activités à replacer */
function demRemBlock(){if(!isVal()||!DEM.length)return '';const T=demTodos();return T.length?`<div class="dremb"><div class="drmh"><h4>Activités libérées par des demandes acceptées (${T.length})</h4>${todoAll()}</div><ul class="dtodos">${T.join('')}</ul></div>`:''}

/* ---------- mise à jour depuis l'Excel de l'équipe (feuille « Prévisions »), autant de fois qu'on veut ----------
   Chaque demi-journée est comparée dans trois états : l'Excel choisi, l'app, et l'Excel du dernier import (retenu dans cfg.impX).
   Changée dans l'Excel seulement : reprise. Dans l'app seulement : gardée. Des deux côtés : à choisir. Rien n'est écrit avant la confirmation.
   Les commentaires des cases suivent la même règle : ils vont dans l'info de l'activité. Du dernier import, on ne retient qu'une empreinte
   de quatre caractères, jamais le texte (cfg.impX[année].n). */
const OLDC={'SI-Armée':'Armée','SI-INFO CREA':'SI-CREA','SI-INFO COLL CREA':'SI-CREA'};/* anciens codes → codes actuels */
let IMP=null;
/* valeur d'une demi-journée de l'Excel : « lieu|code⏎code », vide si rien */
const imV=(l,c)=>l||c.length?l+'|'+c.join('\n'):'';
const imP=v=>{const i=v.indexOf('|');return {l:v.slice(0,Math.max(0,i)),c:i<0?[]:v.slice(i+1).split('\n').filter(Boolean)}};
const imTri=c=>[...c].sort().join('\n'),imSame=(p,q)=>p===q||imP(p).l===imP(q).l&&imTri(imP(p).c)===imTri(imP(q).c);
/* empreinte courte d'un texte, pour savoir s'il a changé sans le garder */
const imH=s=>{let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return ((h>>>0)%1679615).toString(36).padStart(4,'0')};
const imSig=c=>imH(acts(c).filter(x=>x.info).map(x=>x.code+'='+x.info).sort().join('\n'));
/* la bibliothèque rend les commentaires d'Excel 365 en octets bruts (« Ã© » pour « é ») et sans remplacer &amp; : on remet le texte d'origine */
function imTexte(q){const f=x=>{x=String(x||'');if(/[\x80-\xff]/.test(x)&&!/[^\x00-\xff]/.test(x))try{x=new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(x,c=>c.charCodeAt(0)))}catch{}return x},a=f(q.a);let t=f(q.t);
  if(q.T)t=t.replace(/&(amp|lt|gt|quot|apos|#\d+|#x[\da-f]+);/gi,(m,e)=>({amp:'&',lt:'<',gt:'>',quot:'"',apos:"'"})[e.toLowerCase()]||(e[0]==='#'?String.fromCodePoint(/^#x/i.test(e)?parseInt(e.slice(2),16):+e.slice(1)):m));
  t=t.replace(/_x000D_/g,'').normalize('NFC');return a&&t.startsWith(a+':')?t.slice(a.length+1):t}
/* commentaire d'une case → lignes : un rendez-vous (« 8h45 : Nom Prénom ») et ce qui le suit, ou une précision */
const IMR=/^(\d{1,2})\s*[h:]\s*(\d{2})?\s*[:\-–]\s*(?=\p{L})(.+)$/iu;
function imLignes(T){const R=[],vu=new Map();for(const c of T){let der=null;for(const z of String(c||'').split(/\r?\n/)){const s=z.replace(/\s+/g,' ').replace(/ · /g,' - ').trim();if(!s)continue;const m=IMR.exec(s);
    if(m&&+m[1]<24){const k=`${pad(+m[1])}h${m[2]||'00'} : ${m[3]}`;der=vu.get(k);if(!der){der={h:pad(+m[1])+':'+(m[2]||'00'),t:k};vu.set(k,der);R.push(der)}}
    else if(der){if(!der.t.includes(s))der.t+=' - '+s}else if(!vu.has(s)){const o={h:'',t:s};vu.set(s,o);R.push(o)}}}return R}
/* à quelle activité va chaque ligne ? Une seule activité : elle prend tout. Plusieurs : l'heure du rendez-vous décide ; sinon, à choisir */
function imPlace(L,codes,dj){const n={},q=[],met=(c,t)=>n[c]=n[c]?n[c]+' · '+t:t;if(codes.length<2){for(const z of L)codes.length?met(codes[0],z.t):q.push(z.t);return {n,q}}
  const R=L.filter(z=>z.h).sort((a,b)=>a.h<b.h?-1:1),ei=codes.filter(c=>/^EI\b/i.test(c)),C=(ei.length?ei:codes.filter(c=>!info(c)?.abs)).map(c=>({c,d:usual(c,dj)?.[0]||'',k:+(/(\d)(?!.*\d)/.exec(c)?.[1]||0)})).sort((a,b)=>a.d.localeCompare(b.d)||a.k-b.k),pris=new Set();
  const uni=new Set(C.map(x=>x.d)).size===C.length;let reste=[];
  for(const z of R){const P=uni?C.filter(x=>x.d&&!pris.has(x.c)&&Math.abs(mins(x.d)-mins(z.h))<=30).sort((a,b)=>Math.abs(mins(a.d)-mins(z.h))-Math.abs(mins(b.d)-mins(z.h))):[];if(P.length){pris.add(P[0].c);met(P[0].c,z.t)}else reste.push(z)}
  const lib=C.filter(x=>!pris.has(x.c));if(reste.length&&reste.length===lib.length){reste.forEach((z,i)=>met(lib[i].c,z.t));reste=[]}
  const libre=L.filter(z=>!z.h).map(z=>z.t).join(' · ');if(libre&&R.length===1&&!q.length&&!reste.length&&L[0].h){const k=Object.keys(n)[0];n[k]+=' · '+libre;return {n,q}}
  q.push(...reste.map(z=>z.t),...(libre?[libre]:[]));return {n,q}}
/* empreintes retenues : {agent:{mois:'05M' + commentaire (4) + infos de l'app juste après (4), à la suite}} */
const imNGet=(B,ag,s,dj)=>{const x=B?.n?.[ag]?.[s.slice(5,7)]||'',k=s.slice(8)+dj;for(let i=0;i<x.length;i+=11)if(x.startsWith(k,i))return [x.slice(i+3,i+7),x.slice(i+7,i+11)];return null};
function imNPack(L){const n={};for(const [ag,s,dj,r] of L)if(r){const a=n[ag]=n[ag]||{},m=s.slice(5,7);a[m]=(a[m]||'')+s.slice(8)+dj+r.join('')}return n}
/* ajoute à l'info de l'app ce que dit l'Excel ; un rendez-vous à la même heure est remplacé, le reste de l'info est gardé */
const imHr=x=>RDV.test(x)?x.split(/ ?: ?/)[0].replace(/\D/g,'').padStart(4,'0'):'';
function imFus(cur,neu){const N=infL(neu),h=new Set(N.map(imHr).filter(Boolean));return infD([...infL(cur).filter(x=>!N.includes(x)&&!h.has(imHr(x))),...N]).join(' · ')}
/* le commentaire d'une demi-journée face à l'app : null si rien à faire. t : info par activité ; q : textes à placer ; conf : l'app et l'Excel se contredisent */
function imCom(x,e,r){const sg=x.sg||'',A=acts(e.c);x.nr=r;x.nf=r;if(x.u||!sg&&!r||r&&r[0]===sg)return null;
  const seul=!!r&&r[1]!=='----'&&r[1]===imSig(e.c),t={},cur={},q=[];let conf=false;
  if(!sg){for(const z of A)if(z.info){const n=seul?'':sansRdv(z.info);if(n!==z.info){t[z.code]=n;cur[z.code]=z.info;if(!seul)conf=true}}}
  else{const n={...x.n};if(seul)for(const z of A)if(z.info&&!(z.code in n))n[z.code]='';
    for(const c in n){const z=A.find(y=>y.code===c),i=z?.info||'',v=seul?n[c]:imFus(i,n[c]);if(z&&(v===i||!seul&&infL(n[c]).every(y=>infL(i).includes(y))))continue;
      cur[c]=i;t[c]=v;if(!seul&&infL(i).some(y=>imHr(y)&&!infL(v).includes(y)))conf=true}
    const la=A.flatMap(z=>infL(z.info));for(const y of x.q||[])if(!infL(y).every(k=>la.includes(k)))q.push({t:y,c:null})}
  if(!Object.keys(t).length&&!q.length){x.nf=imNf(x,e.c,q);return null}
  return {t,cur,q,conf}}
/* ce qu'on retient : l'empreinte du commentaire, et celle des infos de l'app si elles ne viennent que de l'Excel */
function imNf(x,c,q){if(!x.sg)return null;const n={...x.n};for(const y of q)for(const k of y.c||[])n[k]=n[k]?n[k]+' · '+y.t:y.t;return [x.sg,acts(c).every(z=>(z.info||'')===(n[z.code]||''))?imSig(c):'----']}
/* la demi-journée après la mise à jour : activités de l'Excel si la ligne est prise, puis commentaires des activités qui s'y trouvent */
function imMet(c,z){if(!c||!z)return c;const a=(c.a||[]).map(cpA),P=(k,f)=>{const i=a.findIndex(y=>y[0]===k);if(i<0)return false;a[i]=mkA(k,f(a[i][1]||''),a[i][2]);return true};
  if(!z.conf||z.pick==='x')for(const k in z.t)if(z.t[k]||!z.q.some(y=>!y.c))P(k,()=>z.t[k]);for(const y of z.q)for(const k of y.c||[])P(k,i=>imFus(i,y.t));return {l:c.l||'',a,x:c.x?1:0}}
const imNOn=z=>z.on!==false&&(!z.conf||z.pick==='x')&&Object.keys(z.t).length>0||z.q.some(y=>y.c?.length);
/* version retenue d'une année : {le,par,nom,mod,d:[valeurs],m:{agent:{mois:'2 caractères par demi-journée'}}} */
const imGet=(B,ag,s,dj)=>{const x=(B?.m?.[ag]?.[s.slice(5,7)]||'').substr((+s.slice(8)-1)*4+(dj==='A'?2:0),2);return !x||x==='--'?null:B.d[parseInt(x,36)]??null};
function imPack(L,info){const d=[''],D=new Map([['',0]]),T={};
  for(const [ag,s,dj,v] of L){if(v==null)continue;let i=D.get(v);if(i===undefined){i=d.length;if(i>1295)continue;D.set(v,i);d.push(v)}
    const a=T[ag]=T[ag]||{},m=s.slice(5,7),z=a[m]=a[m]||Array(62).fill('--');z[(+s.slice(8)-1)*2+(dj==='A'?1:0)]=i.toString(36).padStart(2,'0')}
  const m={};for(const ag in T){m[ag]={};for(const k in T[ag])m[ag][k]=T[ag][k].join('').replace(/(--)+$/,'')}
  return {...info,d,m}}
/* l'app dit-elle la même chose que cette valeur ? On compare ce que l'équipe voit : lieu habituel et horaire type compris, sans les heures ni les infos */
function imEq(e,v){if(!v)return !e.x.length&&!e.c?.l;const f=imP(v),x=e.x.map(z=>z.code),a=x.length?x:e.pI&&!e.cg&&!e.hp?[INACT()]:[];
  if(imTri(a)!==imTri(f.c))return false;if(a.length)return !!info(a[0])?.abs||!f.l||f.l===e.lieu;return f.l?f.l===e.lieu:!e.c?.l}
/* l'app n'a rien à perdre : aucune activité ni absence, et pas un autre lieu */
function imLibre(e,v,hors){const f=imP(v);if(e.x.length||hors)return false;if(!f.c.length)return !e.c?.l&&!e.p;return !!info(f.c[0])?.abs||!f.l||f.l===e.lieu||!e.c?.l&&!e.pL}
/* l'Excel contredit l'horaire type (inactivité ou TAD réguliers) sur une demi-journée où rien n'est encodé : on ne passe jamais outre sans demander */
function imContre(e,v){if(!v||e.x.length||e.hp||e.cg||e.ign)return false;const f=imP(v);return e.p==='I'?f.c[0]!==INACT():!!e.pL&&!e.c?.l&&!!f.l&&f.l!==e.pL}
/* le lieu n'est écrit que s'il diffère du lieu prévu (horaire type, sinon lieu habituel) : un TAD régulier réglé plus tard s'appliquera aussi */
function imCell(e,v){if(!v)return null;const f=imP(v),c=e.c,ab=!!info(f.c[0])?.abs;
  const l=ab?'':f.l?(f.l===(e.pL||e.a?.lieu)?'':f.l):c?.l||'',x=!ab&&(c?.x||!f.c.length&&e.p==='I')?1:0,a=f.c.map(k=>{const o=(c?.a||[]).find(z=>z?.[0]===k);return o?[...o]:[k,'']});
  return l||x||a.length?{l,a,x}:null}
async function imRead(file){
  await loadXLSX();const wb=XLSX.read(await file.arrayBuffer(),{type:'array',cellDates:false}),ws=wb.Sheets['Prévisions'];if(!ws)throw new Error(wb.Sheets[XB]||wb.Sheets['Données']?'ce fichier est une sauvegarde de l’app. Utilise « Restaurer une sauvegarde »':'ce fichier n’a pas de feuille « Prévisions »');
  const rg=XLSX.utils.decode_range(ws['!ref']);rg.s.c=0;rg.s.r=0;const rows=XLSX.utils.sheet_to_json(ws,{header:1,raw:true,defval:null,range:rg});
  let h0=3;for(let i=0;i<10;i++)if(typeof rows[i+1]?.[5]==='number'&&(rows[i]||[]).slice(6).some(v=>typeof v==='string'&&v.trim())){h0=i;break}const H=rows[h0]||[];
  const N=s=>norm(String(s||'')).replace(/\s+/g,' ').trim(),txt=v=>v==null?'':String(v).trim(),ser=v=>typeof v==='number'?new Date(Date.UTC(1899,11,30)+Math.round(v)*864e5).toISOString().slice(0,10):'';
  const by={};agents(true).forEach(a=>{const k=N(a.nom);if(!by[k]||by[k].actif===false)by[k]=a});
  const blocks=[],absents=[],guess=[],miss=[],doubles=[];for(let c=6;c<H.length;c++){const v=txt(H[c]);if(!v)continue;const st=6+Math.floor((c-6)/4)*4,a=by[N(v)];if(!a)miss.push([st,v]);else if(blocks.some(b=>b.a===a))doubles.push(v);else blocks.push({st,a})}
  for(const [st,v] of miss){const used=new Set(blocks.map(b=>b.a.id)),C=Object.values(by).filter(a=>!used.has(a.id)&&N(a.nom).startsWith(N(v)));if(C.length===1){blocks.push({st,a:C[0]});guess.push(v+' → '+C[0].nom)}else absents.push(v)}
  const dates=[],Y={};for(let i=h0+1;i<rows.length;i++){const d=ser(rows[i]?.[5]);if(d){dates.push([d,rows[i],i]);const n=rows[i].slice(6).filter(v=>txt(v)).length;Y[d.slice(0,4)]=(Y[d.slice(0,4)]||0)+n}}
  const yr=Object.keys(Y).sort((a,b)=>Y[b]-Y[a])[0];if(!yr||!Y[yr])throw new Error('aucune demi-journée remplie dans la feuille « Prévisions »');
  if(!blocks.length)throw new Error('aucun nom de la feuille « Prévisions » ne correspond à un collègue de l’app');
  /* une colonne remplie mais sans nom lisible serait ignorée en silence : on le dit */
  const named=new Set();for(let c=6;c<H.length;c++)if(txt(H[c]))named.add(6+Math.floor((c-6)/4)*4);
  const large=Math.max(...dates.map(x=>x[1].length)),anonymes=[];for(let c=6;c+3<large;c+=4)if(!named.has(c)){const n=dates.filter(([d,r])=>d.startsWith(yr)&&[0,1,2,3].some(k=>txt(r[c+k]))).length;if(n)anonymes.push(XLSX.utils.encode_col(c))}
  const K=new Map([...(cfg.codes||[]).map(c=>c.code),...(cfg.absences||[]).map(a=>a.nom)].map(c=>[N(c),c])),LI=new Map((cfg.lieux||[]).map(l=>[N(l.nom),l.nom])),unk=new Map(),lx=new Set(),L=[],perdus=[];
  const com=(i,c)=>(ws[XLSX.utils.encode_cell({r:i,c})]?.c||[]).map(imTexte);
  for(const [s,r,ri] of dates)if(s.startsWith(yr))for(const {st,a} of blocks)for(const [k,dj] of [[0,'M'],[2,'A']]){
    const l0=txt(r[st+k]),l=LI.get(N(l0))||'';if(l0&&!l)lx.add(l0);let u=0;
    const c=[...new Set(txt(r[st+k+1]).split(/\r?\n/).map(x=>x.trim()).filter(Boolean).map(x=>{const y=OLDC[x]||x,z=info(y)?y:K.get(N(y));if(z)return z;u=1;unk.set(y,(unk.get(y)||0)+1);return y}))].slice(0,4);
    const x={ag:a.id,s,dj,v:imV(info(c[0])?.abs?'':l,c),u:u||(l0&&!l&&!c.length?2:0)},Z=imLignes([...com(ri,st+k),...com(ri,st+k+1)]);
    if(Z.length){if(!c.length)perdus.push([a.nom,s,dj,Z.map(z=>z.t).join(' · ')]);else if(!u){Object.assign(x,imPlace(Z,c,dj));x.sg=imH(c.join('+')+'|'+Z.map(z=>z.t).join('\n'))}}
    L.push(x)}/* u : 1 code inconnu, 2 seulement un lieu inconnu → laissée de côté */
  const mod=wb.Props?.ModifiedDate?new Date(wb.Props.ModifiedDate):null;
  return {yr:+yr,nom:file.name,mod:mod&&!isNaN(mod)?mod.toISOString():'',L,perdus,nA:blocks.length,absents,doubles,guess,anonymes,unk:[...unk.keys()],lx:[...lx]}}
/* classe chaque demi-journée */
function imCmp(F){
  const B=cfg.impX?.[F.yr]||null,M={...F,B,A:[],Q:[],C:[],K:[],P:[],nh:0,same:0,fer:0,inc:0,vid:0};
  /* premier import : l'Historique dit si l'app avait la valeur de l'Excel avant d'être modifiée */
  const J=new Map();if(!B&&JR.ok)for(const r of JR.rows)if(String(r.mois).startsWith(String(F.yr)))for(const k in r.changes||{}){const o=r.changes[k]?.o;if(o){const q=r.agent+'|'+r.mois+'-'+k;J.has(q)?J.get(q).push(o):J.set(q,[o])}}
  for(const x of F.L){const {ag,s,dj,v}=x,a=AG[ag],e=eff(ag,s,dj),f=imP(v),b=imGet(B,ag,s,dj),hors=hpAg(a,s)||cgAg(a,s,dj),act=f.c.some(c=>!info(c)?.abs);
    x.b=b;x.fin=v;
    if(x.u){if(x.u===1)M.inc++;x.fin=b;continue}
    if(imEq(e,v)){if(v)M.same++;continue}/* les demi-journées vides des deux côtés ne sont pas comptées */
    if((FER[s]||hors)&&!act){if(f.c.includes(FL_C)&&!(b!==null&&imSame(b,v)))M.fer++;continue}
    const row={x,ag,s,dj,v,e,nom:a.nom};
    const contre=imContre(e,v)&&!(b&&imEq(e,b)&&!imSame(b,v));/* sauf si l'Excel disait déjà la même chose que l'horaire type : c'est alors un changement voulu */
    if(contre)(f.c.length&&!(b!==null&&imSame(b,v))?M.Q:M.C).push(row);
    else if(b!==null){if(imSame(b,v))M.C.push(row);else if(imEq(e,b)||imLibre(e,v,hors)){M.A.push(row);if(!v)M.vid++}else M.Q.push(row)}
    else if(!v||!f.c.length&&(e.x.length||e.pI))M.C.push(row);
    else if(imLibre(e,v,hors))M.A.push(row);
    else if((J.get(ag+'|'+s+dj)||[]).some(o=>imEq({c:o,x:acts(o),lieu:o.l||a.lieu||''},v)))M.C.push(row);
    else M.Q.push(row)}
  /* commentaires : K à reprendre, P à décider ; laissés de côté si leur activité n'est pas dans l'app et ne va pas y être */
  const RW=new Map(['A','Q','C'].flatMap(k=>M[k].map(q=>[q.x,[k,q]])));
  for(const x of F.L){const [k,w]=RW.get(x)||[],e=w?.e||eff(x.ag,x.s,x.dj),z=imCom(x,e,imNGet(B,x.ag,x.s,x.dj));if(!z)continue;
    const app=acts(e.c).map(y=>y.code),xls=imP(x.v).c,la=c=>k==='A'?xls.includes(c):app.includes(c)||k==='Q'&&xls.includes(c);
    for(const c in z.t)if(!la(c))delete z.t[c];if(!xls.some(la))z.q=[];
    if(!Object.keys(z.t).length&&!z.q.length){if(x.sg)M.nh++;continue}
    if(!Object.keys(z.t).some(c=>infL(z.cur[c]).some(y=>!infL(z.t[c]).includes(y))))z.conf=false;
    (z.conf||z.q.length?M.P:M.K).push({x,ag:x.ag,s:x.s,dj:x.dj,v:x.v,e,nom:AG[x.ag].nom,...z,on:true,att:false,pick:''})}
  const tri=(p,q)=>p.s<q.s?-1:p.s>q.s?1:q.dj.localeCompare(p.dj)||p.nom.localeCompare(q.nom,'fr');
  M.A.sort(tri);M.Q.sort((p,q)=>p.nom.localeCompare(q.nom,'fr')||tri(p,q));M.C.sort(tri);M.K.sort(tri);M.P.sort((p,q)=>p.nom.localeCompare(q.nom,'fr')||tri(p,q));
  /* beaucoup de cases vidées d'un coup : peut-être pas le bon fichier, on ne les coche pas d'office */
  M.gros=M.vid>40;M.A.forEach(r=>{r.on=!(M.gros&&!r.v);r.att=!r.on});M.Q.forEach(r=>r.pick='');M.C.forEach(r=>r.on=false);
  {const V=M.K.filter(z=>!z.x.sg);if(M.gros||V.length>40)V.forEach(z=>{z.on=false;z.att=true})}
  M.lim={A:IM_PAS,Q:IM_PAS,C:IM_PAS,K:IM_PAS,P:IM_PAS};M.vieux=!!(B?.mod&&F.mod&&F.mod<B.mod);return M}
const imQuand=t=>{const d=new Date(t);return fmt(iso(d),{day:'numeric',month:'long',...(d.getFullYear()!==yNow()?{year:'numeric'}:{})}).replace(/^1 /,'1er ')+' à '+pad(d.getHours())+':'+pad(d.getMinutes())};
const imApp=e=>e.x.length||e.c?.l?cellChips({...e.c,l:e.ab?'':e.lieu}):e.cg?'<span class="muted">congé donné par l’opérateur</span>':e.hp?`<span class="muted">${HPQ[e.hp]}</span>`:e.p?`<span class="muted">${esc(e.p==='I'?INACT():e.p)} (horaire type)</span>`:'<span class="muted">vide</span>';
const imXls=v=>{const f=imP(v);return cellChips(v?{l:f.l,a:f.c.map(c=>[c,''])}:null)};
const imJour=r=>`${fmt(r.s,{weekday:'short',day:'numeric',month:'short'}).replace(/ 1 /,' 1er ')} · ${r.dj==='M'?'matin':'après-midi'}`;
const IM_PAS=200;
/* une des trois listes : A à reprendre, Q à choisir, C gardées de l'app */
function imListe(k){const M=IMP,L=M[k],n=M.lim[k],t=r=>`<span class="imj"><b>${esc(r.nom)}</b> ${esc(imJour(r))}</span>`;
  if(k==='K'||k==='P')return L.slice(0,n).map((r,i)=>k==='K'?imLK(r,i,t):imLP(r,i)).join('')+imPlus(k);
  return L.slice(0,n).map((r,i)=>k==='Q'?`<fieldset class="imr imq"><legend><b>${esc(r.nom)}</b> ${esc(imJour(r))}</legend><label><input type="radio" name="imq${i}" data-imq="${i}" value="a" ${r.pick==='a'?'checked':''}><span>App</span>${imApp(r.e)}</label><label><input type="radio" name="imq${i}" data-imq="${i}" value="x" ${r.pick==='x'?'checked':''}><span>Excel</span>${imXls(r.v)}</label></fieldset>`
    :`<label class="imr"><input type="checkbox" data-imk="${k}" data-imi="${i}" ${r.on?'checked':''}>${t(r)}<span class="imv">${imApp(r.e)}${k==='A'?'<i aria-label="devient">→</i>':'<small class="muted">Excel :</small>'}${imXls(r.v)}</span></label>`).join('')+imPlus(k)}
const imPlus=k=>{const n=IMP.lim[k],L=IMP[k].length;return L>n?`<button type="button" class="btn sm implus" data-implus="${k}">Voir ${nf(Math.min(IM_PAS,L-n))} de plus (${nf(L-n)} non affichées)</button>`:''};
/* une ligne de commentaires : l'activité et son info, avant (barrée si elle change) et après */
const imTx=s=>s?`<span class="imtx">${infHL(infL(s))}</span>`:'<span class="muted">sans info</span>';
const imLK=(r,i,t)=>`<label class="imr"><input type="checkbox" data-imk="K" data-imi="${i}" ${r.on?'checked':''}>${t(r)}<span class="imv">${Object.keys(r.t).map(c=>`${ch(c)}${r.cur[c]?imTx(r.cur[c])+'<i aria-label="devient">→</i>':''}${imTx(r.t[c])}`).join('')}</span></label>`;
const imLP=(r,i)=>`<fieldset class="imr imq"><legend><b>${esc(r.nom)}</b> ${esc(imJour(r))}</legend>${r.conf?`<label><input type="radio" name="imp${i}" data-imp="${i}" value="a" ${r.pick==='a'?'checked':''}><span>App</span>${Object.keys(r.t).map(c=>ch(c)+imTx(r.cur[c])).join('')}</label><label><input type="radio" name="imp${i}" data-imp="${i}" value="x" ${r.pick==='x'?'checked':''}><span>Excel</span>${Object.keys(r.t).map(c=>ch(c)+imTx(r.t[c])).join('')}</label>`:''}${!r.conf&&Object.keys(r.t).length?`<div class="impl">${Object.keys(r.t).filter(c=>r.t[c]).map(c=>ch(c)+imTx(r.t[c])).join('')}<small class="muted">repris d’office</small></div>`:''}${r.q.map((y,j)=>`<div class="impl" role="group" aria-label="Activités pour ce commentaire">${imTx(y.t)}<div class="imos">${imP(r.v).c.map(c=>`<button type="button" class="imo" data-impl="${i}|${j}" data-c="${esc(c)}" aria-pressed="${!!y.c?.includes(c)}">${ch(c)}</button>`).join('')}<button type="button" class="imo" data-impl="${i}|${j}" data-c="" aria-pressed="${!!y.c&&!y.c.length}">Ne pas reprendre</button></div></div>`).join('')}</fieldset>`;
const imChoix=M=>[...M.A.filter(r=>r.on),...M.Q.filter(r=>r.pick==='x'),...M.C.filter(r=>r.on)];
/* tout ce qui sera écrit : une ligne par demi-journée, activités et commentaires ensemble */
function imTout(M){const R=new Map(imChoix(M).map(r=>[r.x,{r}]));for(const z of [...M.K,...M.P])if(imNOn(z)){const o=R.get(z.x);o?o.z=z:R.set(z.x,{z})}
  const W=[];for(const [x,{r,z}] of R){const q=r||z,b=r?imCell(q.e,r.v):q.e.c||null,c=imMet(b,z),nc=!!z&&xCs(c)!==xCs(b);if(!r&&!nc)continue;W.push({x,ag:q.ag,s:q.s,dj:q.dj,v:q.v,e:q.e,nom:q.nom,c,avant:q.e.c||null,r:!!r,nc})}return W}
const imN=()=>imTout(IMP).length;
function imBtn(){const b=$('#imOk');if(!b)return;const r=$('#imRest');if(r){const k=IMP.P.filter(z=>z.conf&&!z.pick||z.q.some(y=>!y.c)).length;r.textContent=k===IMP.P.length?'':k?`encore ${nf(k)}`:'tout est décidé'}const n=imN();b.textContent=n?`Mettre à jour ${plur(n,'demi-journée','demi-journées')}`:'Terminer sans rien changer'}
const imDern=y=>{const B=cfg?.impX?.[y];return B?`Dernier import ${y} : le ${imQuand(B.le)}${B.par?' par '+esc(whoName(B.par)):''}.`:''};
const imDerns=()=>Object.keys(cfg?.impX||{}).sort().map(imDern).filter(Boolean).join('<br>');
const imMaj=()=>{const x=document.querySelector('.imder');if(x)x.innerHTML=imDerns()};
function imShow(){
  const M=IMP,d=emDlg('imDlg','imdlg'),dj=(n,s,p)=>`<b>${plur(n,'demi-journée','demi-journées')}</b> ${n<2?s:p}`,J=M.L.map(x=>x.s),w=[];d.setAttribute('aria-labelledby','imT');
  if(M.vieux)w.push(`Ce fichier est <b>plus ancien</b> que celui du dernier import (enregistré le ${imQuand(M.mod)}, l’autre le ${imQuand(M.B.mod)}). Vérifie que c’est le bon.`);
  if(M.gros)w.push(`L’Excel ne contient plus <b>${plur(M.vid,'demi-journée','demi-journées')}</b> du dernier import. Elles ne sont pas cochées : vérifie que c’est le bon fichier.`);
  if(M.anonymes.length)w.push(`${M.anonymes.length>1?'Des colonnes n’ont':'Une colonne n’a'} pas de nom lisible dans l’Excel (${esc(M.anonymes.join(', '))}) : ${M.anonymes.length>1?'elles sont ignorées':'elle est ignorée'}.`);
  if(M.doubles.length)w.push(`En double dans l’Excel, seule la première colonne est lue : ${esc(M.doubles.join(', '))}.`);
  if(M.absents.length)w.push(`Pas dans l’app, donc ignoré : ${esc(M.absents.join(', '))}.`);
  if(M.guess.length&&!M.B)w.push(`Nom rapproché : ${esc(M.guess.join(', '))}. Vérifie que c’est la bonne personne.`);
  if(M.lx.length)w.push(`Lieu inconnu dans l’app, ignoré : ${esc(M.lx.join(', '))}. Si c’est un vrai lieu, ajoute-le dans « Lieux et absences », puis importe à nouveau.`);
  if(M.inc)w.push(`${dj(M.inc,'a','ont')} un code que l’app ne connaît pas (${esc(M.unk.slice(0,8).join(', '))}${M.unk.length>8?'…':''}) : ${M.inc<2?'elle est laissée':'elles sont laissées'} de côté. Ajoute le code dans « Activités, heures et catégories », puis importe à nouveau.`);
  d.innerHTML=`<h3 id="imT">Mettre à jour le planning ${M.yr} depuis l’Excel</h3>
   <p class="muted">« ${esc(M.nom)} »${M.mod?`, enregistré le ${imQuand(M.mod)}`:''} · ${plur(M.nA,'collègue','collègues')}, du ${esc(flDate(J[0]).replace(/^\S+ /,''))} au ${esc(flDate(J[J.length-1]).replace(/^\S+ /,''))}.<br>${M.B?imDern(M.yr):'Premier import avec suivi : tout le fichier est comparé avec l’app. Les prochains ne montreront que les changements.'}</p>
   ${w.length?`<ul class="imw">${w.map(x=>`<li>${x}</li>`).join('')}</ul>`:''}
   <dl class="rsc"><dt>À reprendre</dt><dd>${M.A.length?dj(M.A.length,M.B?'changée dans l’Excel.':'remplie dans l’Excel et pas encore dans l’app.',M.B?'changées dans l’Excel.':'remplies dans l’Excel et pas encore dans l’app.'):'Rien de nouveau dans l’Excel.'}</dd>
   ${M.Q.length?`<dt>À choisir</dt><dd>${dj(M.Q.length,'différente','différentes')} dans l’app et dans l’Excel. Sans choix, l’app ne bouge pas et la question reviendra au prochain import.</dd>`:''}
   ${M.C.length?`<dt>Gardées</dt><dd>${dj(M.C.length,'modifiée ou complétée dans l’app : elle ne bouge pas.','modifiées ou complétées dans l’app : elles ne bougent pas.')}</dd>`:''}
   <dt>Identiques</dt><dd>${plur(M.same,'demi-journée','demi-journées')}.</dd>
   ${M.K.length||M.P.length?`<dt>Commentaires</dt><dd>${M.K.length?`<b>${plur(M.K.length,'commentaire','commentaires')}</b> de l’Excel ${M.K.length<2?'nouveau ou changé : il ira':'nouveaux ou changés : ils iront'} dans l’info de l’activité (rendez-vous, précisions).`:''}${M.P.length?` <b>${nf(M.P.length)}</b> à décider.`:''}</dd>`:''}
   ${M.fer?`<dt>Laissés de côté</dt><dd>${plur(M.fer,'« Congé » encodé','« Congé » encodés')} un jour férié ou déjà donné par l’opérateur : ${M.fer<2?'il ne doit':'ils ne doivent'} pas compter dans les soldes.</dd>`:''}</dl>
   ${M.Q.length?`<details class="ims" open><summary>À choisir <b>${nf(M.Q.length)}</b></summary><div class="imb"><button type="button" class="btn sm" data-imall="a">Tout garder de l’app</button> <button type="button" class="btn sm" data-imall="x">Tout prendre de l’Excel</button></div><div data-iml="Q">${imListe('Q')}</div></details>`:''}
   ${M.A.length?`<details class="ims" ${M.A.length<=30?'open':''}><summary>À reprendre de l’Excel <b>${nf(M.A.length)}</b></summary><div class="imb"><button type="button" class="btn sm" data-imtout="1">Tout cocher</button> <button type="button" class="btn sm" data-imtout="">Tout décocher</button> <span class="muted">Si tu décoches une ligne, l’app garde sa version.</span></div><div data-iml="A">${imListe('A')}</div></details>`:''}
   ${M.C.length?`<details class="ims"><summary>Gardées de l’app <b>${nf(M.C.length)}</b></summary><div class="imb"><button type="button" class="btn sm" data-imcop>Copier la liste</button> <span class="muted">Pour corriger aussi l’Excel. Coche une ligne pour prendre quand même l’Excel.</span></div><div data-iml="C">${imListe('C')}</div></details>`:''}
   ${M.P.length?`<details class="ims" open><summary>Commentaires à décider <b>${nf(M.P.length)}</b> <span class="muted" id="imRest" aria-live="polite"></span></summary><p class="muted imnp">${M.P.some(z=>z.q.length)?'Il y a plusieurs activités dans la demi-journée : touche celle que le commentaire concerne, ou plusieurs. ':''}${M.P.some(z=>z.conf)?'L’info est différente dans l’app et dans l’Excel : choisis laquelle garder. ':''}Sans choix, la question reviendra au prochain import.</p><div data-iml="P">${imListe('P')}</div></details>`:''}
   ${M.K.length?`<details class="ims" ${M.K.length<=30?'open':''}><summary>Commentaires à reprendre <b>${nf(M.K.length)}</b></summary><div class="imb"><button type="button" class="btn sm" data-imcom="1">Tout cocher</button> <button type="button" class="btn sm" data-imcom="">Pas maintenant</button>${M.K.some(r=>r.s<TODAY)&&M.K.some(r=>r.s>=TODAY)?' <button type="button" class="btn sm" data-imcom="f">Seulement à partir d’aujourd’hui</button>':''} <span class="muted">« Pas maintenant » : ils seront proposés de nouveau au prochain import.</span></div><div data-iml="K">${imListe('K')}</div></details>`:''}
   ${M.perdus.length?`<details class="ims"><summary>Commentaires sans activité <b>${nf(M.perdus.length)}</b></summary><p class="muted imnp">La case de l’Excel n’a pas d’activité : l’app n’a pas d’endroit où les mettre. À noter à la main si c’est utile.</p>${M.perdus.map(([n,s,dj,x])=>`<div class="imr"><span class="imj"><b>${esc(n)}</b> ${esc(imJour({s,dj}))}</span><span class="imv">${imTx(x)}</span></div>`).join('')}</details>`:''}
   ${M.nh?`<p class="muted imnp">${plur(M.nh,'commentaire laissé','commentaires laissés')} de côté : ${M.nh<2?'son activité n’est':'leur activité n’est'} pas dans l’app.</p>`:''}
   <div class="prog" id="imProg" hidden><i></i></div><p id="imMsg" class="muted" aria-live="polite"></p>
   <div class="dact"><button type="button" class="btn" id="imNo">Annuler</button><button type="button" class="btn pri" id="imOk"></button></div>`;
  imBtn();let run=false;d.oncancel=e=>{if(run)e.preventDefault()};
  d.onchange=e=>{const c=e.target;if(c.dataset.imk){const r=M[c.dataset.imk][+c.dataset.imi];r.on=c.checked;r.att=false}if(c.dataset.imq!==undefined)M.Q[+c.dataset.imq].pick=c.value;if(c.dataset.imp!==undefined)M.P[+c.dataset.imp].pick=c.value;imBtn()};
  d.onclick=async e=>{const al=e.target.closest('[data-imall]');
    const to=e.target.closest('[data-imtout]'),pl=e.target.closest('[data-implus]'),re=k=>d.querySelector(`[data-iml="${k}"]`).innerHTML=imListe(k);
    if(al){M.Q.forEach(r=>r.pick=al.dataset.imall);re('Q');return imBtn()}
    if(to){M.A.forEach(r=>{r.on=!!to.dataset.imtout;r.att=false});re('A');return imBtn()}
    /* une ou plusieurs activités pour un commentaire ; toucher de nouveau retire le choix */
    const o=e.target.closest('[data-impl]');if(o){const [i,j]=o.dataset.impl.split('|'),y=M.P[+i].q[+j],c=o.dataset.c;if(c){const L=(y.c||[]).includes(c)?y.c.filter(k=>k!==c):[...(y.c||[]),c];y.c=L.length?L:null}else y.c=y.c&&!y.c.length?null:[];
      o.parentNode.querySelectorAll('.imo').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c?!!y.c?.includes(b.dataset.c):!!y.c&&!y.c.length));return imBtn()}
    const co=e.target.closest('[data-imcom]');if(co){const v=co.dataset.imcom;M.K.forEach(r=>{r.on=v==='f'?r.s>=TODAY:!!v;r.att=!v});re('K');return imBtn()}
    if(pl){const k=pl.dataset.implus,n=M.lim[k];M.lim[k]+=IM_PAS;re(k);d.querySelectorAll(`[data-iml="${k}"]>.imr`)[n]?.querySelector('input')?.focus();return}
    if(e.target.closest('[data-imcop]')){const tx=c=>cellTxt(c)||'vide';copier(M.C.map(r=>{const f=imP(r.v);return `${r.nom}, ${imJour(r)} : ${r.e.x.length||r.e.c?.l?tx(r.e.c):r.e.p==='I'?INACT():r.e.lieu||'vide'} (dans l’Excel : ${tx(r.v?{l:f.l,a:f.c.map(c=>[c,''])}:null)})`}).join('\n'));return}
    if(e.target.closest('#imNo')){if(!run)d.close();return}
    if(e.target.closest('#imOk')&&!run){run=true;$('#imOk').disabled=$('#imNo').disabled=true;d.querySelectorAll('input,.imo,.imb button,.implus').forEach(x=>x.disabled=true);await imGo(d);run=false}};
  if(!d.open)d.showModal();d.scrollTop=0;$('#imNo').focus({preventScroll:true})}
/* écrit une liste de demi-journées, un mois d'agent à la fois ; renvoie celles qui ont échoué */
async function imWrite(L){const G=new Map(),bad=[];L.forEach(r=>{const k=r.ag+'|'+r.s.slice(0,7);G.has(k)?G.get(k).push(r):G.set(k,[r])});let i=0;const pr=$('#imProg');if(pr)pr.hidden=false;
  for(const [k,R] of G){const [ag,ym]=k.split('|'),p={};R.forEach(r=>p[r.s.slice(8)+r.dj]=r.c);try{await saveCells(ag,ym,p)}catch{bad.push(...R)}i++;if(pr)pr.firstChild.style.width=Math.round(100*i/G.size)+'%';const m=$('#imMsg');if(m)m.textContent=`${i} / ${G.size} mois d’agent…`}
  if(pr)pr.hidden=true;return bad}
const imBase=async(y,B)=>{const x=cfgW(),I={...(x.impX||{})};if(B)I[y]=B;else delete I[y];x.impX=I;if(y<+yrBase()&&!(x.anneesData||[]).map(Number).includes(y))x.anneesData=[...(x.anneesData||[]),y];await db.doc('config/main').set(x);if(draft){draft.impX=I;if(x.anneesData)draft.anneesData=x.anneesData}};
/* encodages effacés : l'app oublie aussi ce que l'Excel disait sur ces dates, pour pouvoir les reprendre au prochain import */
async function imOubli(du,au){const I=cfg?.impX;if(!I||!Object.keys(I).some(y=>y>=du.slice(0,4)&&y<=au.slice(0,4)))return;
  const x=cfgW(),N={...I};for(const y in I){const m={};for(const ag in I[y].m){m[ag]={};for(const k in I[y].m[ag])m[ag][k]=I[y].m[ag][k].replace(/.{2}/g,(v,i)=>{const s=`${y}-${k}-${pad(Math.floor(i/4)+1)}`;return s>=du&&s<=au?'--':v}).replace(/(--)+$/,'')}const n={};for(const ag in I[y].n||{}){n[ag]={};for(const k in I[y].n[ag])n[ag][k]=I[y].n[ag][k].replace(/(\d\d)[MA].{8}/g,(v,j)=>{const s=`${y}-${k}-${j}`;return s>=du&&s<=au?'':v})}N[y]={...I[y],m,...(I[y].n?{n}:{})}}
  x.impX=N;await db.doc('config/main').set(x);if(draft)draft.impX=N}
async function imGo(d){
  const M=IMP,T=imTout(M),bouge=new Set(T.filter(r=>xCs(getCell(r.ag,r.s,r.dj))!==xCs(r.e.c)).map(r=>r.x));/* modifiées dans l'app depuis l'affichage : on n'y touche pas */
  const W=T.filter(r=>!bouge.has(r.x)),bad=new Set((await imWrite(W)).map(r=>r.x));
  /* ce qui n'est pas décidé (sans choix, décoché d'office, modifié entre-temps, refusé) garde l'ancienne version : la question reviendra */
  const att=[...M.Q.filter(r=>!r.pick),...M.A.filter(r=>r.att),...T.filter(r=>bouge.has(r.x))];[...att.map(r=>r.x),...bad].forEach(x=>x.fin=x.b);
  /* même règle pour les commentaires, retenus sous forme d'empreintes */
  const fini=new Map(W.map(r=>[r.x,r.c]));let nd=0;
  for(const z of [...M.K,...M.P]){const x=z.x,c=fini.has(x)?fini.get(x):z.e.c,la=k=>acts(c).some(y=>y.code===k);
    if(bouge.has(x)||bad.has(x)||z.att){x.nf=x.nr;continue}
    if(z.conf&&!z.pick||z.q.some(y=>!y.c)){nd++;x.nf=x.nr;continue}
    x.nf=z.on&&(!z.conf||z.pick==='x')&&![...Object.keys(x.n||{}),...z.q.flatMap(y=>y.c||[])].every(la)?x.nr:imNf(x,c,z.q)}
  const vus=new Set(M.L.map(x=>x.ag+'|'+x.s+x.dj)),L=M.L.map(x=>[x.ag,x.s,x.dj,x.fin]),LN=M.L.map(x=>[x.ag,x.s,x.dj,x.nf]);
  for(const ag in M.B?.m||{})for(const m in M.B.m[ag])for(let j=1;j<32;j++)for(const dj of ['M','A']){const s=`${M.yr}-${m}-${pad(j)}`;if(!vus.has(ag+'|'+s+dj)){const v=imGet(M.B,ag,s,dj);if(v!=null)L.push([ag,s,dj,v]);const h=imNGet(M.B,ag,s,dj);if(h)LN.push([ag,s,dj,h])}}
  let ko='';try{await imBase(M.yr,{...imPack(L,{le:new Date().toISOString(),par:me.email||'',nom:M.nom,mod:M.mod}),n:imNPack(LN)})}catch(e){ko=humanErr(e?.message||e?.code||'erreur')}
  const fait=W.filter(r=>!bad.has(r.x)),nc=fait.filter(r=>r.nc).length;IMP=null;
  d.innerHTML=`<h3 id="imT">Planning ${M.yr} : ${fait.length?`${plur(fait.length,'demi-journée mise','demi-journées mises')} à jour`:'rien à changer'}</h3>
   <p>${fait.length?`L’app a repris les changements de l’Excel${nc?`, dont ${plur(nc,'commentaire','commentaires')}`:''}. Le reste n’a pas bougé.`:'L’app n’a pas bougé.'} ${ko?'':'Au prochain import, elle ne montrera que ce qui aura changé depuis.'}</p>
   ${bouge.size?`<p>${plur(bouge.size,'demi-journée a été modifiée','demi-journées ont été modifiées')} dans l’app pendant que tu regardais : ${bouge.size<2?'elle n’a':'elles n’ont'} pas été touchée${bouge.size<2?'':'s'}.</p>`:''}
   ${att.length?`<p>${plur(att.length,'demi-journée reste','demi-journées restent')} à décider : la question reviendra au prochain import.</p>`:''}
   ${nd?`<p>${plur(nd,'commentaire reste','commentaires restent')} à décider : la question reviendra au prochain import.</p>`:''}
   ${bad.size?`<p><b class="err">${plur(bad.size,'demi-journée n’a pas pu être enregistrée','demi-journées n’ont pas pu être enregistrées')}.</b> Importe à nouveau le fichier pour les terminer.</p>`:''}
   ${ko?`<p><b class="err">L’app n’a pas pu retenir cette version de l’Excel : ${esc(ko)}.</b> Le planning est bon, mais le prochain import comparera de nouveau tout le fichier.</p>`:''}
   <div class="prog" id="imProg" hidden><i></i></div><p id="imMsg" class="muted" aria-live="polite"></p>
   <div class="dact">${fait.length?'<button type="button" class="btn" id="imUndo">Annuler cette mise à jour</button>':''}<button type="button" class="btn pri" id="imNo">Fermer</button></div>`;
  d.scrollTop=0;$('#imNo').focus();flash(fait.length?`${plur(fait.length,'demi-journée mise','demi-journées mises')} à jour depuis l’Excel.`:'Version de l’Excel retenue.');const o=$('#oRes');if(o)o.innerHTML='';const g=$('#oGo');if(g)g.disabled=true;imMaj();
  d.onclick=async e=>{if(e.target.closest('#imNo')){d.close();if(route==='parametres')body();return}const u=e.target.closest('#imUndo');if(!u)return;u.disabled=$('#imNo').disabled=true;
    /* on ne remet que ce qui n'a pas été modifié entre-temps */
    const R=fait.filter(r=>xCs(getCell(r.ag,r.s,r.dj))===xCs(r.c)).map(r=>({...r,c:r.avant})),b=await imWrite(R);let k2='';try{await imBase(M.yr,M.B);imMaj()}catch(er){k2=' L’app compare encore avec la version annulée.'}
    $('#imNo').disabled=false;u.remove();$('#imT').textContent=`Planning ${M.yr} : mise à jour annulée`;$('#imMsg').textContent=`${plur(R.length-b.length,'demi-journée remise','demi-journées remises')} comme avant${fait.length-R.length?`, ${plur(fait.length-R.length,'gardée','gardées')} car modifiée${fait.length-R.length>1?'s':''} entre-temps`:''}${b.length?`, ${plur(b.length,'non remise','non remises')} : recommence depuis l’Historique`:''}.${k2}`;flash('Mise à jour annulée.')}}
async function imOpen(file){const r=$('#oRes'),g=$('#oGo');r.textContent='Lecture et comparaison…';g.disabled=true;IMP=null;
  try{const F=await imRead(file);await planDe(F.yr);if(JR.ok===null&&!DEMO&&!cfg.impX?.[F.yr])await Promise.race([jrLoad(),new Promise(z=>setTimeout(z,6000))]).catch(()=>{});
    IMP=imCmp(F);const o=$('#oRes');if(o)o.innerHTML=`<b>Rien n’a encore changé.</b> ${plur(IMP.A.length,'demi-journée','demi-journées')} à reprendre${IMP.Q.length?`, ${nf(IMP.Q.length)} à choisir`:''}${IMP.K.length+IMP.P.length?`, ${plur(IMP.K.length+IMP.P.length,'commentaire','commentaires')}`:''}.`;const b=$('#oGo');if(b)b.disabled=false;imShow()}
  catch(e){const o=$('#oRes');if(o)o.textContent='Lecture impossible : '+(e?.message||e)+'.'}}
/* le même fichier peut être choisi deux fois de suite : on vide le champ avant */
document.addEventListener('click',e=>{if(e.target.id==='oFile')e.target.value='';if(e.target.id==='oGo'&&IMP){IMP=imCmp(IMP);imShow()}});
document.addEventListener('change',e=>{if(e.target.id==='oFile'&&e.target.files[0])imOpen(e.target.files[0])});
/* ce qu'une restauration changerait par rapport à l'app maintenant : demi-journées de l'année et rubriques des Paramètres */
const XSEC=[['Agents',['agents']],['Opérateurs',['employeurs','conges','dispenses']],['Activités, heures et catégories',['codes','familles','modeles','favoris','suivis','creneaux']],['Lieux et absences',['lieux','absences','tadW','tadM']],['Jours fériés et fermetures',['feries']],['Rappels de l’équipe',['rappels']],['Règles des demandes',['regles','valideur','valideurs']],['Couverture des besoins',['couvJ','besoins','couvOk']]];
const xSt=v=>v==null||v===''||typeof v==='object'&&!Object.keys(v).length?'':JSON.stringify(v,(k,x)=>x&&typeof x==='object'&&!Array.isArray(x)?Object.fromEntries(Object.entries(x).filter(e=>e[1]!=null&&e[1]!=='').sort((a,b)=>a[0]<b[0]?-1:1)):x);
const xCs=c=>{const a=acts(c);return a.length||c?.l||c?.x?JSON.stringify([c.l||'',c.x?1:0,a.map(x=>[x.code,x.info,x.r,x.h])]):''};
function xCmp(X){const now=xDocs(plan,X.annee),fic=Object.fromEntries(X.docs),n={plus:0,modif:0,moins:0};
  for(const id of new Set([...Object.keys(now),...Object.keys(fic)])){const A=now[id]?.cells||{},B=fic[id]?.cells||{};for(const k of new Set([...Object.keys(A),...Object.keys(B)])){const a=xCs(A[k]),b=xCs(B[k]);if(a!==b)n[!a?'plus':!b?'moins':'modif']++}}
  const C=cfgW(),D=new Set([...Object.keys(C),...Object.keys(X.cfg)].filter(k=>!['annee','anneeBase','anneesData','impX'].includes(k)&&xSt(C[k])!==xSt(X.cfg[k]))),S=XSEC.filter(([,K])=>K.some(k=>D.delete(k))&&(K.forEach(k=>D.delete(k)),true)).map(x=>x[0]);
  if(D.size)S.push(S.length?'autres réglages':'Autres réglages');return {n,tot:n.plus+n.modif+n.moins,S}}
async function xGo(){
  if(!xData)return;const X=xData,y=X.annee,r=$('#xRes'),b=$('#xGo');b.disabled=true;
  try{await planDe(y)}catch(e){r.textContent='Réessaie dans un instant : '+e.message+'.';return}finally{b.disabled=false}
  const dem=$('#xDemCk')?.checked?X.dem:[],{n,tot,S}=xCmp(X),f=X.fait?new Date(X.fait):null;
  const quand=f?`le <b>${esc(fmt(iso(f),{day:'numeric',month:'long',year:'numeric'}).replace(/^1 /,'1er '))} à ${pad(f.getHours())}:${pad(f.getMinutes())}</b>`:'';
  const det=[[n.plus,'remise','remises'],[n.modif,'modifiée','modifiées'],[n.moins,'vidée','vidées']].filter(x=>x[0]).map(x=>plur(...x).replace(' ','\u00a0'));
  let d=$('#rsDlg');if(!d){d=document.createElement('dialog');d.id='rsDlg';d.className='hrdlg wpdlg';d.setAttribute('aria-labelledby','rsT');document.body.append(d)}
  d.innerHTML=`<h3 id="rsT">Restaurer cette sauvegarde ?</h3>
   ${X.demo&&!DEMO?'<p><b style="color:#b4232a">Attention : ce fichier vient de l’espace DEMO.</b> Le vrai planning serait remplacé par des exemples.</p>':''}
   <p>${DEMO?'Dans l’<b>espace DEMO</b>, l':'L'}’app ${f?'redevient comme elle était '+quand:`prend le contenu du fichier « ${esc(X.nom)} »`}${DEMO?'':', pour toute l’équipe'}.</p>
   <dl class="rsc"><dt>Planning ${y}</dt><dd>${tot?`<b>${plur(tot,'demi-journée change','demi-journées changent')}</b> : ${det.join(', ')}.`:'Aucun changement.'}</dd>
   <dt>Paramètres</dt><dd>${S.length?`${f?'Tout ce qui a été réglé depuis est <b>perdu</b> dans ces rubriques':'Ces rubriques sont <b>remplacées</b>'} : ${esc(S.join(' · '))}.`:'Aucun changement.'}</dd>
   ${dem.length?`<dt>Demandes</dt><dd>${plur(dem.length,'demande d’absence remise','demandes d’absence remises')}.</dd>`:''}
   <dt>Ne change pas</dt><dd>Le planning des autres années${dem.length?'':', les demandes d’absence'} et les accès.</dd></dl>
   ${DEMO?'':`<div class="rsa"><p><b>Télécharge d’abord une sauvegarde à jour</b> : c’est ta seule façon de revenir en arrière d’un coup.</p><div><button type="button" class="btn sm" id="rsBk">Télécharger une sauvegarde (.xlsx)</button> <span id="rsBkR" class="muted" aria-live="polite"></span></div>
   <label class="wpck"><input type="checkbox" id="rsOk"> J’ai une sauvegarde à jour.</label></div>`}
   <div class="prog" id="rsProg" hidden><i></i></div><p id="rsMsg" class="muted" aria-live="polite"></p>
   <div class="dact"><button type="button" class="btn" id="rsNo">Annuler</button><button type="button" class="btn danger" id="rsGo" ${DEMO?'':'disabled'}>Restaurer la sauvegarde</button></div>`;
  let run=false;const go=$('#rsGo'),no=$('#rsNo'),ck=$('#rsOk'),chk=()=>{go.disabled=run||!!ck&&!ck.checked};
  d.onchange=chk;d.oncancel=e=>{if(run)e.preventDefault()};
  d.onclick=async e=>{
    if(e.target.closest('#rsNo')){if(!run)d.close();return}
    if(e.target.closest('#rsBk')){const q=$('#rsBkR'),bk=$('#rsBk');q.textContent='Préparation…';bk.disabled=true;const ok=await backup(y);bk.disabled=false;q.textContent=ok?'✓ Sauvegarde téléchargée.':'La sauvegarde a échoué.';if(ok){ck.checked=true;chk()}return}
    if(e.target.closest('#rsGo')&&!go.disabled){run=true;chk();no.disabled=true;if(ck)ck.disabled=$('#rsBk').disabled=true;
      const err=await xRun(X,dem,$('#rsMsg'),$('#rsProg'));run=false;no.disabled=false;if(!err)return d.close();
      if(ck)ck.disabled=$('#rsBk').disabled=false;$('#rsMsg').innerHTML=`<b style="color:#b4232a">Restauration interrompue : ${esc(err)}.</b> Une partie est peut-être déjà remplacée : relance pour la terminer.`;go.textContent='Relancer';chk()}};
  d.showModal();no.focus()}
/* écrit la sauvegarde ; renvoie un texte seulement en cas d'erreur */
async function xRun(X,dem,r,pr){
  pr.hidden=false;
  try{
    await db.doc('config/main').set(X.cfg);
    const y=String(X.annee);
    const prev=await db.collection('planning').where('mois','>=',y+'-01').where('mois','<=',y+'-12').get();
    const all=[...X.docs.entries()];prev.docs.forEach(d=>{if(!X.docs.has(d.id))all.push([d.id,null])});
    let i=0;
    for(const [id,doc] of all){
      await retry(()=>doc?db.collection('planning').doc(id).set(doc):db.collection('planning').doc(id).delete());
      i++;pr.firstChild.style.width=(100*i/all.length)+'%';r.textContent=`Restauration : ${i} / ${all.length} mois d’agent…`;
    }
    for(let j=0;j<dem.length;j+=200){const x=await dbDem().insert(dem.slice(j,j+200));if(x.error)throw x.error}
    if(dem.length)await demLoad();
    const msg=`Sauvegarde restaurée : planning ${y} et paramètres${dem.length?', '+plur(dem.length,'demande remise','demandes remises'):''}.`;draft=null;xData=null;render(true);flash(msg);const xr=$('#xRes');if(xr)xr.textContent=msg;return '';
  }catch(e){pr.hidden=true;return String(e?.message||e?.code||'erreur')}
}
/* le planning d'une année (celle d'aujourd'hui si rien n'est dit), avec tous les réglages */
async function backup(y){
  y=+y||yNow();const r=$('#bkRes');r.textContent='Préparation…';
  try{
    await planDe(y);await loadXLSX();
    const serial=s=>(Date.UTC(+s.slice(0,4),+s.slice(5,7)-1,+s.slice(8,10))-Date.UTC(1899,11,30))/864e5;
    const P=[['PARAMÈTRES','Année',y],['Sauvegarde du planning d\'équipe – Cité des Métiers de Charleroi – '+new Date().toLocaleString('fr-BE')],[],[],
      ['Libellés','Code','Catégorie','Objectif annuel',null,'Lieu','Couleur',null,'Absence','Couleur',null,'Nom','Lieu habituel','Quota congés','Actif',null,'Catégorie','Couleur','Objectif annuel équipe',null,'Date','Libellé']];
    const cols=[(cfg.codes||[]).map(c=>[c.lib,c.code,c.fam,c.obj??null]),(cfg.lieux||[]).map(l=>[l.nom,l.coul]),(cfg.absences||[]).map(a=>[a.nom,a.coul]),
      (cfg.agents||[]).map(a=>[a.nom,a.lieu,a.quota,a.actif===false?'Non':'Oui']),(cfg.familles||[]).map(f=>[f.nom,f.grp,f.obj??null]),(cfg.feries||[]).map(f=>[serial(f.date),f.lib])];
    const start=[0,5,8,11,16,20],n=Math.max(...cols.map(c=>c.length));
    for(let i=0;i<n;i++){const row=Array(22).fill(null);cols.forEach((c,k)=>(c[i]||[]).forEach((v,j)=>row[start[k]+j]=v));P.push(row)}
    const D=[['Date','Mois','Semaine','Agent','Demi-journée','Lieu','Code','Libellé','Catégorie','Type','Rang','Unités','Jours','Info','Réf. agent']];
    const wk=s=>{const d=new Date(Date.UTC(+s.slice(0,4),+s.slice(5,7)-1,+s.slice(8,10)));const day=d.getUTCDay()||7;d.setUTCDate(d.getUTCDate()+4-day);const y0=new Date(Date.UTC(d.getUTCFullYear(),0,1));return Math.ceil(((d-y0)/864e5+1)/7)};
    entY(y).filter(e=>!e.virt).sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:(AG[a.ag]?.nom||'').localeCompare(AG[b.ag]?.nom||'','fr')||a.dj.localeCompare(b.dj)*-1||a.r-b.r)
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
  const id=docId(ag,ym),ref=db.collection('planning').doc(id),R=REC,av=R&&JSON.parse(JSON.stringify(Object.fromEntries(Object.keys(patch).map(k=>[k,plan.get(id)?.cells?.[k]||null]))));
  const prev=pending.get(id)||Promise.resolve();
  const job=prev.catch(()=>{}).then(()=>retry(()=>plan.has(id)?ref.update({cells:patch}):ref.set({agent:ag,mois:ym,cells:{...(plan.get(id)?.cells||{}),...patch}})));
  pending.set(id,job);
  try{await job}catch(e){flash('Modification non enregistrée : '+(e?.code==='invalid_argument'?'tu n\'as pas le droit de modifier':e?.message||'erreur'),true);if(e?.code==='invalid_argument'){canW=false;render(true)}throw e}
  if(R)for(const k in patch)R.C.push({ag,ym,k,prev:av[k],now:JSON.stringify(patch[k]?.a||[])});
}

/* ---------- petite fenêtre de confirmation ---------- */
function askOk(title,html,ok,danger){return new Promise(res=>{let d=$('#askDlg');if(!d){d=document.createElement('dialog');d.id='askDlg';d.className='hrdlg';document.body.append(d)}
  d.innerHTML=`<h3>${esc(title)}</h3><p>${html}</p><div class="dact"><button type="button" class="btn" data-ask="0">Annuler</button><button type="button" class="btn ${danger?'danger':'pri'}" data-ask="1">${esc(ok)}</button></div>`;
  const done=v=>{d.close();res(v)};d.onclick=e=>{const b=e.target.closest('[data-ask]');if(b)done(b.dataset.ask==='1')};d.oncancel=()=>res(false);d.showModal();d.querySelector('[data-ask="0"]').focus()})}
/* ---------- effacer les encodages d'une période (administrateur) ---------- */
function wipeList(du,au){const L=[];for(const [id,d] of plan){if(!d||d.mois<du.slice(0,7)||d.mois>au.slice(0,7))continue;const ks=Object.keys(d.cells||{}).filter(k=>{const s=d.mois+'-'+k.slice(0,2);return s>=du&&s<=au&&d.cells[k]});if(ks.length)L.push({ag:d.agent,ym:d.mois,ks})}return L}
async function wipeOpen(){const du=$('#wpDu').value,au=$('#wpAu').value,r=$('#wpRes');if(!du||!au||au<du){r.textContent='Choisis une période valide (du … au …).';return}
  try{await planDe(yOf(du))}catch(e){r.textContent='Réessaie dans un instant : '+e.message+'.';return}
  const wY=[];for(let y=yOf(du);y<=yOf(au);y++)wY.push(y);
  const L=wipeList(du,au),n=L.reduce((t,x)=>t+x.ks.length,0),nag=new Set(L.map(x=>x.ag)).size;if(!n){r.textContent='Rien à effacer sur cette période : aucune demi-journée encodée.';return}r.textContent='';
  let d=$('#wpDlg');if(!d){d=document.createElement('dialog');d.id='wpDlg';d.className='hrdlg wpdlg';document.body.append(d)}const word='EFFACER';
  d.innerHTML=`<h3>Effacer ${n} demi-journée(s) encodée(s) ?</h3>
   <p>${DEMO?'Dans l\'<b>espace DEMO</b>, ':''}Du <b>${esc(fmt(du,{day:'numeric',month:'long',year:'numeric'}))}</b> au <b>${esc(fmt(au,{day:'numeric',month:'long',year:'numeric'}))}</b>, pour <b>${nag} agent(s)</b> : activités, absences, lieux et exceptions encodés seront vidés. Les paramètres (agents, activités, horaires types, favoris, rappels) ne bougent pas, et les horaires types (TAD, temps partiel) restent appliqués.</p>
   ${DEMO?'':`<ol class="wpst"><li><b>Télécharge d'abord une sauvegarde</b> : c'est ta seule façon de tout récupérer d'un coup. <button type="button" class="btn sm" id="wpBk">${wY.length>1?`Télécharger les sauvegardes ${etL(wY)}`:'Télécharger une sauvegarde'} (.xlsx)</button> <span id="wpBkR" class="muted"></span></li>
   <li><label class="wpck"><input type="checkbox" id="wpOk"> J'ai une sauvegarde récente du planning.</label></li></ol>`}
   <label class="wpw"><span>Pour confirmer, tape <b>${word}</b> :</span><input id="wpWord" autocomplete="off" spellcheck="false" aria-label="Tape ${word} pour confirmer"></label>
   <div class="prog" id="wpProg" hidden><i></i></div><p id="wpMsg" class="muted" aria-live="polite"></p>
   <div class="dact"><button type="button" class="btn" id="wpNo">Annuler</button><button type="button" class="btn danger" id="wpGo" disabled>Effacer ${n} demi-journée(s)</button></div>`;
  const chk=()=>{$('#wpGo').disabled=$('#wpWord').value.trim().toUpperCase()!==word||(!DEMO&&!$('#wpOk').checked)};
  d.oninput=chk;d.onchange=chk;d.onclick=async e=>{
    if(e.target.closest('#wpNo'))return d.close();
    if(e.target.closest('#wpBk')){$('#wpBkR').textContent='Préparation…';try{for(const y of wY)if(!await backup(y))throw 0;$('#wpBkR').textContent=wY.length>1?'✓ Sauvegardes téléchargées.':'✓ Sauvegarde téléchargée.';$('#wpOk').checked=true;chk()}catch{$('#wpBkR').textContent='La sauvegarde a échoué.'}return}
    if(e.target.closest('#wpGo')){const b=$('#wpGo');b.disabled=true;$('#wpNo').disabled=true;const pg=$('#wpProg');pg.hidden=false;let i=0,bad=0;
      for(const x of L){const patch={};x.ks.forEach(k=>patch[k]=null);try{await saveCells(x.ag,x.ym,patch)}catch{bad++}i++;pg.firstChild.style.width=Math.round(i/L.length*100)+'%';$('#wpMsg').textContent=`${i} / ${L.length} mois d'agent traités…`}
      try{await imOubli(du,au)}catch{}
      $('#wpNo').disabled=false;$('#wpNo').textContent='Fermer';
      $('#wpMsg').innerHTML=bad?`<b style="color:#b4232a">${bad} mois d'agent n'ont pas pu être effacés.</b> Recharge la page et recommence pour les terminer.`:`✓ ${n} demi-journée(s) effacée(s).${DEMO?'':' Chaque changement est noté dans l\'Historique : tu peux encore le rétablir de là, ou restaurer ta sauvegarde.'}`;
      flash(`${n} demi-journée(s) effacée(s).`)}};
  d.showModal();$('#wpWord').focus()}

/* ---------- éditeur de demi-journée ---------- */
let ed=null;
function eRowHtml(i,c,inf,show){return `<div class="ec" id="eR${i}" ${show?'':'hidden'}><span class="ecn" aria-hidden="true">${i+1}</span><div class="ecm"><input class="cb" role="combobox" aria-autocomplete="list" id="eC${i}" value="${esc(c)}" placeholder="${i?'Code d\'une autre activité':'Code : ACC, EI-ORI1, Congé…'}" autocomplete="off" aria-label="Activité ${i+1}" aria-describedby="eL${i}"><span class="ecl" id="eL${i}"></span></div><input class="eci" id="eI${i}" placeholder="Info : salle, 8h45 : Nom Prénom…" value="${esc(inf)}" aria-label="Info ${i+1}" autocomplete="off"><div class="ech" id="eH${i}" hidden><span>de</span><input type="time" id="eS${i}" aria-label="Heure de début ${i+1}"><span>à</span><input type="time" id="eF${i}" aria-label="Heure de fin ${i+1}"><button type="button" class="lnk" data-ehb="${i}" hidden>Heure habituelle</button></div><button type="button" class="ecx" data-erm="${i}" aria-label="Retirer l'activité ${i+1}" title="Retirer">✕</button></div>`}
function eLook(i){const r=$('#eR'+i);if(!r)return;const c=$('#eC'+i).value.trim(),o=c&&info(c),l=$('#eL'+i);
  r.style.setProperty('--ec',o?bg(c):'var(--line)');r.classList.toggle('ecok',!!o);r.classList.toggle('ecab',!!o?.abs);
  l.className='ecl'+(c&&!o?' bad':'');l.textContent=!c?'':!o?'Code inconnu : choisis-le dans la liste':o.abs?'Absence':(o.lib||'')+(!canDo(ed.ag,c,ed.s)?' · non attribué à '+AG[ed.ag].nom:'')+(isOff(c)?' · inactive':'');
  const H=$('#eH'+i),on=!!o&&!o.abs;H.hidden=!on;if(on){const u=usual(c,ed.dj),v=[$('#eS'+i).value,$('#eF'+i).value];H.querySelector('[data-ehb]').hidden=(u?.[0]||'')===v[0]&&(u?.[1]||'')===v[1]}}
/* une ligne change de code : elle reprend l'heure habituelle de ce code */
function eHeure(i,h){const c=$('#eC'+i).value.trim(),t=h?h==='-'?['','']:h.split('-'):usual(c,ed.dj)||['',''];$('#eS'+i).value=t[0];$('#eF'+i).value=t[1];$('#eR'+i).dataset.c=c}
function eLieuNow(){const v=$('#eLieu').value;return v||(!$('#eX').checked&&ed.pl)||AG[ed.ag].lieu||''}
function eWarn(){const p=$('#eWarn');if(!p)return;const R=[0,1,2,3].filter(i=>!$('#eR'+i).hidden).map(i=>({c:$('#eC'+i).value.trim(),s:$('#eS'+i).value,f:$('#eF'+i).value})).filter(r=>CODE[r.c]),l=eLieuNow();
  const T=[],fe=cgAg(AG[ed.ag],ed.s,ed.dj),bad=R.filter(r=>!fits(r.c,l)).map(r=>r.c),of=R.find(r=>offH(r.c,ed.dj)&&!r.s),S=R.filter(r=>r.s&&r.f&&r.s<r.f).sort((x,y)=>x.s.localeCompare(y.s)),k=S.findIndex((r,i)=>i&&r.s<S[i-1].f);
  if(fe&&[0,1,2,3].some(i=>!$('#eR'+i).hidden&&ABS[$('#eC'+i).value.trim()]))T.push(`Son opérateur lui donne congé (${fe}) : une absence n’est pas nécessaire, et un congé encodé compterait dans son solde.`);else if(fe&&R.length)T.push(`Son opérateur lui donne congé (${fe}). Enregistre seulement si cette personne travaille quand même.`);
  {const k=hpAg(AG[ed.ag],ed.s);if(k&&R.length)T.push(`${hpT(AG[ed.ag],k,ed.s)} : cette demi-journée est ${HPQ[k]}.`)}
  if(of)T.push(offTxt(of.c,ed.dj)+'. Si c’est une exception, écris l’heure de début et l’heure de fin.');if(bad.length)T.push(`Demi-journée ${l.toUpperCase()==='TAD'?'en télétravail':'à la CDM'} : ${misplTxt(bad,l)}.`);if(k>0)T.push(`${S[k-1].c} (${hTxt([S[k-1].s,S[k-1].f])}) et ${S[k].c} (${hTxt([S[k].s,S[k].f])}) se chevauchent.`);
  p.textContent=T.join(' ');p.hidden=!T.length}
function eVis(){const n=[0,1,2,3].filter(i=>!$('#eR'+i).hidden).length;$('#eAdd').hidden=!canW||n>=4;[0,1,2,3].forEach(i=>{const b=document.querySelector(`[data-erm="${i}"]`);if(b)b.hidden=!canW||(n===1&&!$('#eC0').value&&!$('#eI0').value)})}
function eFill(c){let k=[0,1,2,3].find(i=>!$('#eR'+i).hidden&&!$('#eC'+i).value.trim());if(k===undefined){k=[0,1,2,3].find(i=>$('#eR'+i).hidden);if(k===undefined){$('#eErr').textContent='Les 4 lignes sont remplies : retire une activité d\'abord.';return}$('#eR'+k).hidden=false}
  const inp=$('#eC'+k);inp.value=c;eHeure(k);eLook(k);eVis();eWarn();$('#eErr').textContent='';$('#eI'+k).focus()}
function openEd(ag,s,dj){
  const a=AG[ag];if(!a)return;const c=getCell(ag,s,dj);ed={ag,s,dj};
  const p=isWork(s)?pat(a,s,dj):'',pl=p&&p!=='I'?p:'';ed.pl=pl;
  $('#eHead').className='eh '+(dj==='M'?'ehm':'eha');$('#eIco').innerHTML=dji(dj,26);
  $('#eTitle').textContent=a.nom;$('#eDate').textContent=`${fmt(s,{weekday:'long',day:'numeric',month:'long',year:'numeric'})} · ${dj==='M'?'matin':'après-midi'}${FER[s]?' · '+FER[s]:''}`;
  $('#eSub').innerHTML=`<span class="ehpl">Lieu habituel : <b>${lieuIco(a.lieu)}${esc(a.lieu)}</b></span>`+(k=>k?`<span class="ehpl">Équipe : <b>${esc(hpT(a,k,s))}</b></span>`:'')(hpAg(a,s))+(cgAg(a,s,ed.dj)?`<span class="ehpl">Congé donné par l’opérateur : <b>${esc(cgAg(a,s,ed.dj))}</b></span>`:'')+(d=>d?`<span class="ehpl">Dispense de service : <b>${esc(dsT(d))}</b></span>`:'')(dsAg(a,s,ed.dj))+(p?`<span class="ehpl">Horaire type : <b>${esc(p==='I'?INACT()+' (temps partiel)':p)}</b></span>`:'')+(canW?'':'<span class="ehpl">Lecture seule</span>');
  const cur=c?.l||'',L=(cfg.lieux||[]).filter(l=>pl||l.nom!==a.lieu);
  const opt=(v,t,sw)=>`<label class="elp"><input type="radio" name="eLq" value="${esc(v)}" ${cur===v?'checked':''}><span>${sw?`<i style="background:${sw}"></i>`:''}${t}</span></label>`;
  $('#eLq').innerHTML=opt('',pl?`Selon l'horaire type <b>(${lieuIco(pl)}${esc(pl)})</b>`:`Lieu habituel <b>(${lieuIco(a.lieu)}${esc(a.lieu)})</b>`,'')+L.map(l=>opt(l.nom,lieuIco(l.nom)+esc(l.nom),lieuBg(l.nom))).join('');
  if(!$('#eLq').querySelector('input:checked'))$('#eLq').querySelector('input').checked=true;
  $('#eLieu').value=$('#eLq').querySelector('input:checked').value;
  $('#eXw').hidden=!p;$('#eX').checked=!!c?.x;$('#eXh').textContent=p==='I'?'(l\'agent travaille exceptionnellement ; encoder une activité suffit aussi)':'(l\'agent reste à son lieu habituel)';
  const x=c?.a||[];let n=1;x.forEach((r,i)=>{if(r&&(r[0]||r[1]))n=Math.max(n,i+1)});
  $('#eRows').innerHTML=[0,1,2,3].map(i=>eRowHtml(i,x[i]?.[0]||'',infD(infL(x[i]?.[1])).join(' · '),i<n)).join('');
  [0,1,2,3].forEach(i=>{eHeure(i,x[i]?.[2]);eLook(i)});
  const F=canW?favCodes().filter(f=>canDo(ag,f,s)&&!offH(f,dj)).slice(0,12):[];
  $('#eFav').innerHTML=F.length?`<span class="efl">Favoris</span>${F.map(f=>`<button type="button" class="efc" data-efav="${esc(f)}" title="${esc(info(f)?.lib||'')}" style="--ec:${bg(f)}">${esc(f)}</button>`).join('')}`:'';
  $('#eErr').textContent='';['eSave','eClear'].forEach(b=>$('#'+b).disabled=!canW);
  $('#eForm').querySelectorAll('input,select,[data-ehb]').forEach(el=>el.disabled=!canW);eVis();eWarn();
  $('#dlg').showModal();setTimeout(()=>(canW?$('#eC0'):$('#eX0')).focus(),30);
}
document.addEventListener('input',e=>{const m=e.target.id?.match(/^eC(\d)$/);if(m){const i=+m[1];if($('#eR'+i).dataset.c!==e.target.value.trim())eHeure(i);eLook(i);eVis();eWarn()}const t=e.target.id?.match(/^e[SF](\d)$/);if(t){eLook(+t[1]);eWarn()}});
document.addEventListener('change',e=>{if(e.target.name==='eLq')$('#eLieu').value=e.target.value;if(e.target.closest?.('#eForm'))eWarn()});
document.addEventListener('click',e=>{if(!e.target.closest?.('#dlg'))return;
  const f=e.target.closest('[data-efav]');if(f)return eFill(f.dataset.efav);
  const hb=e.target.closest('[data-ehb]');if(hb){eHeure(+hb.dataset.ehb);eLook(+hb.dataset.ehb);eWarn();return}
  if(e.target.closest('#eX0'))return $('#dlg').close();
  if(e.target.closest('#eAdd')){const k=[0,1,2,3].find(i=>$('#eR'+i).hidden);if(k!==undefined){$('#eR'+k).hidden=false;eVis();$('#eC'+k).focus()}return}
  const r=e.target.closest('[data-erm]');if(r){const i=+r.dataset.erm,V=[0,1,2,3].map(k=>[$('#eC'+k).value,$('#eI'+k).value,$('#eS'+k).value,$('#eF'+k).value]);V.splice(i,1);V.push(['','','','']);
    const n=Math.max(1,[0,1,2,3].filter(k=>!$('#eR'+k).hidden).length-1);V.forEach(([c,t,s,f],k)=>{$('#eC'+k).value=c;$('#eI'+k).value=t;$('#eS'+k).value=s;$('#eF'+k).value=f;$('#eR'+k).dataset.c=c.trim();$('#eR'+k).hidden=k>=n;eLook(k)});eVis();eWarn();$('#eC'+Math.min(i,n-1)).focus()}});
async function saveEd(clear){
  const a=AG[ed.ag];let cell=null;
  if(!clear){
    const rows=[0,1,2,3].map(i=>[$('#eC'+i).value.trim(),$('#eI'+i).value.trim()]);
    for(const [i,[c]] of rows.entries()){if(!c)continue;if(!info(c)){$('#eErr').textContent=`Code inconnu : « ${c} ». Choisis-le dans la liste.`;return}if(info(c).abs&&i>0){$('#eErr').textContent='Une absence va toujours sur la ligne 1.';return}if(isOff(c)){$('#eErr').textContent=`« ${c} » est une activité inactive (Paramètres → Activités). Elle reste visible dans le planning mais ne s'encode plus.`;return}if(!canDo(ed.ag,c)){$('#eErr').textContent=`« ${c} » n'est pas attribué à ${a.nom} (Paramètres → Agents → Activités attribuées).`;return}}
    /* on ne garde dans la case que les heures qui diffèrent de l'habitude */
    for(const [i,r] of rows.entries()){const c=r[0];if(!CODE[c])continue;const s=$('#eS'+i).value,f=$('#eF'+i).value,u=usual(c,ed.dj)||['',''];
      if(!s!==!f){$('#eErr').textContent=`« ${c} » : écris l’heure de début et l’heure de fin, ou vide les deux.`;return}
      if(s&&s>=f){$('#eErr').textContent=`« ${c} » : l’heure de fin doit suivre l’heure de début.`;return}
      if(!s&&offH(c,ed.dj)){$('#eErr').textContent=offTxt(c,ed.dj)+'. Si c’est une exception, écris l’heure de début et l’heure de fin.';return}
      if(s!==u[0]||f!==u[1])r[2]=s?s+'-'+f:'-'}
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
  const v=$('#view'),dess=window.CITE_DESSIN||{};
  const ecran=h=>{document.body.classList.remove('boot');document.body.classList.add('nolog');$('#phead').innerHTML='';
    v.innerHTML=`<div class="lgw"><section class="lgl"><div class="lgb"><img src="${$('.sbrand img').src}" alt="La Cité des Métiers de Charleroi"><span>La Cité des Métiers<br>de Charleroi</span></div>
     <div class="lgm"><h1>Qui fait quoi,<br>où et quand.</h1><p>Le planning de l’équipe, à jour pour tout le monde : permanences, entretiens, ateliers, télétravail et absences.</p></div>
     <div class="cite mini" aria-hidden="true">${dess.mini||''}</div></section><section class="lgr">${h}</section></div>`};
  const mot=(t,b='')=>ecran(`<div class="login"><h2>${t}</h2>${b}</div>`);
  if(!/^https:\/\/.+/.test(SB_URL)||SB_KEY.startsWith('COLLER')){mot('Configuration','<p>Application pas encore reliée à sa base de données : renseigne SB_URL et SB_KEY dans index.html.</p>');$('#status').textContent='Configuration requise';return}
  if(!window.supabase){mot('Hors ligne','<p>La connexion à la base de données n’a pas pu se charger. Vérifie la connexion internet puis recharge la page.</p>');$('#status').textContent='Hors ligne';return}
  sb=supabase.createClient(SB_URL,SB_KEY);
  const go=async session=>{
    me.email=(session.user.email||'').toLowerCase();me.id=session.user.id||'';me.page=session.user.user_metadata?.page;
    const r=await sb.rpc('my_role');me.role=r.data||null;acct();demLoad();
    if(!me.role){mot(r.error?'Connexion impossible':'Accès en attente',r.error?`<p>Le serveur ne répond pas pour l’instant (${esc(humanErr(r.error.message||'erreur'))}). Réessaie dans un moment.</p><button type="button" class="btn pri" data-alr="reload">Recharger la page</button>`:`<p>Tu es connecté·e avec <b>${esc(me.email)}</b>, mais ce compte n’a pas encore accès au planning. Demande à l’administrateur de t’ajouter.</p><button type="button" class="btn" id="aOut">Se déconnecter</button>`);$('#status').textContent=r.error?'Hors ligne':'Accès en attente';return}
    document.body.classList.remove('boot','nolog');v.innerHTML='';
    ok();
  };
  const {data}=await sb.auth.getSession();if(data.session)return go(data.session);
  if(location.hash||location.search)history.replaceState(null,'',location.pathname);
  $('#status').textContent='Connexion requise';
  ecran(`<form class="login" id="lForm"><h2>Connexion</h2>
   <label>Adresse e-mail<input type="email" id="lMail" autocomplete="username" placeholder="prenom@exemple.be" required></label>
   <label>Mot de passe<input type="password" id="lPw" autocomplete="current-password" required></label>
   <div class="err" id="lErr" role="alert"></div><button class="btn pri" type="submit">Se connecter</button>
   <details class="lgh"><summary>Pas de compte ou mot de passe oublié ?</summary><p>Adresse-toi à l’administrateur du planning : il te donnera un accès ou un nouveau mot de passe.</p></details></form>`);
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
  $('#acct').innerHTML=`<button type="button" class="achip" id="aChip" aria-haspopup="true" aria-expanded="false" aria-controls="aMenu" aria-label="${esc(name)} : ton compte" title="${esc(name)}"><span class="av">${esc(ini)}</span><span class="who"><b>${esc(pr||name)}</b><small>${me.role?(v!==me.role?'Aperçu · '+RLN[v]:RLN[me.role]||esc(me.role)):esc(me.email)}</small></span></button>
  <div class="amenu" id="aMenu" hidden role="menu">
   <div class="ahead"><span class="av">${esc(ini)}</span><div class="aid"><b>${esc(name)}</b><small>${esc(me.email)}</small>${me.role?`<span class="rpill r-${me.role}">${svg(RLI[me.role]||'',14)}${RLN[me.role]||esc(me.role)}</span>${v!==me.role?`<span class="rpill r-${v} prev">Aperçu ${RLN[v]}</span>`:''}`:''}</div></div>
   ${me.role==='admin'?`<div class="asec"><p class="ast">Voir l'app comme</p><div class="rseg" role="group" aria-label="Voir l'app comme">${['lecteur','encodeur','admin'].map(k=>`<button type="button" data-view="${k}" class="r-${k}${v===k?' on':''}" aria-pressed="${v===k}">${svg(RLI[k],18)}<span>${k==='admin'?'Admin':RLN[k]}</span></button>`).join('')}</div><p class="rdesc">${RLD[v]}${v!==me.role?' Tes droits réels ne changent pas.':''}</p></div>`:''}
   <div id="aHor" class="asec ahor"></div>
   <div class="asec"><p class="ast">Affichage</p>
    <div class="adrow"><span>Densité</span><div class="aseg"><button type="button" data-dens="comf">Confortable</button><button type="button" data-dens="comp">Compact</button></div></div>
    <div class="adrow"><span>Thème</span><div class="aseg"><button type="button" data-thm="auto" title="Suit l'appareil">Auto</button><button type="button" data-thm="light">Clair</button><button type="button" data-thm="dark">Sombre</button></div></div>
    <div class="adrow"><span>Taille</span><div class="aseg"><button type="button" data-zm="-0.1" aria-label="Plus petit">A−</button><button type="button" data-zm="0" id="zmV" title="Taille normale">100 %</button><button type="button" data-zm="0.1" aria-label="Plus grand">A+</button></div></div>
    <div class="adrow adrh"><span>À l'ouverture</span><div class="aseg"><button type="button" data-home="cite">Page d’accueil</button><button type="button" data-home="mj">Ma journée</button><button type="button" data-home="page">Ma page</button><button type="button" data-home="last">Dernière page</button></div></div></div>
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
  if(e.target.closest('[data-thm]')){const k=e.target.closest('[data-thm]').dataset.thm;thm=k;try{localStorage.setItem('cdm-theme',thm)}catch{}applyThm();return}
  if($('#aMenu')&&!$('#aMenu').hidden&&(!e.target.closest('#aMenu')||e.target.closest('a,#aPw,#aOut,#aMine,#aIcs,#aTour,#aKb,#aDemo')))aMenu(false);
});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.classList?.contains('sbrand')){e.preventDefault();e.target.click()}});
document.addEventListener('click',e=>{const b=e.target.closest('.sbrand');if(!b)return;e.preventDefault();CT.calme=true;location.hash='bienvenue'});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#aMenu')&&!$('#aMenu').hidden){aMenu(false);$('#aChip').focus()}});
document.addEventListener('click',async e=>{
  const t=e.target;
  /* déconnexion : menu du compte, bas du menu ou page de bienvenue */
  if(t.closest?.('#aOut,#sideOut,#ctOut')){try{sessionStorage.removeItem('cdm-demo');Object.keys(localStorage).filter(k=>k.startsWith('cdm-demo-')).forEach(k=>localStorage.removeItem(k))}catch{}await sb.auth.signOut();location.replace(location.origin+location.pathname);return}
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
  <fieldset class="dval"><legend>Valideurs des demandes d'absence</legend>${r.data.filter(x=>x.role==='admin').map(x=>`<label><input type="checkbox" data-valck="${esc(x.email)}" ${valList(draft||cfg).includes(x.email.toLowerCase())?'checked':''} ${canA&&draft?'':'disabled'}> ${esc(x.email)}</label>`).join('')}<small class="muted">Seuls les administrateurs cochés voient « Demandes de l’équipe » dans À régler (aucun coché = tous). Enregistre les paramètres après le choix.</small></fieldset>`;
}
const RT={lost:false,t:0};
function mkShim(){
  const snap=(id,data)=>({id,exists:!!data,data:()=>data||undefined,metadata:{fromCache:false,hasPendingWrites:false}});
  const E=e=>({code:e?.code==='42501'||/row-level|permission/i.test(e?.message||'')?'invalid_argument':'unavailable',message:e?.message||String(e)});
  const chk=r=>{if(r.error)throw E(r.error);return r.data};
  const cfgSubs=[];const P={rows:new Map(),subs:[],range:null,ok:false,mod:null};
  const emit=()=>{const [lo,hi]=P.range||['','~'];const docs=[...P.rows.values()].filter(r=>r.mois>=lo&&r.mois<=hi).map(r=>snap(r.id,{agent:r.agent,mois:r.mois,cells:r.cells||{}}));P.subs.forEach(f=>f({docs,size:docs.length,empty:!docs.length,metadata:{fromCache:!P.ok}}))};
  /* une fiche changée ; pendant une lecture complète, elle est aussi gardée de côté : la réponse de la lecture peut être plus ancienne */
  const put=(id,r)=>{r?P.rows.set(id,r):P.rows.delete(id);P.mod?.set(id,r)};
  /* le serveur ne renvoie que 1000 lignes à la fois ; un compte rond plus petit peut être une limite plus basse : on demande la suite */
  const lire=async fl=>{const L=[];for(let n=0;;){let x=sb.from('planning').select('id,agent,mois,cells');for(const [f,o,v] of fl)x=o==='>='?x.gte(f,v):x.lte(f,v);const R=chk(await x.order('id').range(n,n+999))||[];L.push(...R);n+=R.length;if(!R.length||R.length<1000&&R.length%100)return L}};
  const tout=async fl=>{const M=P.mod=new Map(),k=P.tour=(P.tour||0)+1,L=await lire(fl);if(k!==P.tour)return;P.rows=new Map(L.map(r=>[r.id,r]));for(const [id,r] of M)r?P.rows.set(id,r):P.rows.delete(id);P.mod=null;P.ok=true;emit()};
  const cfgDoc={
    onSnapshot(next,onErr){cfgSubs.push(next);sb.from('config').select('data').eq('id','main').maybeSingle().then(r=>r.error?onErr?.(E(r.error)):next(snap('main',r.data?.data||null)));return()=>{}},
    async set(d){chk(await sb.from('config').upsert({id:'main',data:d,updated_at:new Date().toISOString()}));cfgSubs.forEach(f=>f(snap('main',d)))}
  };
  const pdoc=id=>({
    async set(d){const row={id,agent:d.agent,mois:d.mois,cells:d.cells||{}};chk(await sb.from('planning').upsert({...row,updated_at:new Date().toISOString()}));put(id,row);emit()},
    async update(d){const [ym,ag]=id.split('~');const r=chk(await sb.rpc('set_cells',{p_id:id,p_agent:ag,p_mois:ym,p_patch:d.cells||{}}));const row=Array.isArray(r)?r[0]:r;if(row)put(id,row);emit()},
    async delete(){chk(await sb.from('planning').delete().eq('id',id));put(id,null);emit()}
  });
  const q=fl=>({
    where:(f,o,v)=>q([...fl,[f,o,v]]),
    async get(){const docs=(await lire(fl)).map(r=>snap(r.id,r));return{docs,size:docs.length,empty:!docs.length,metadata:{fromCache:false}}},
    onSnapshot(next,onErr){P.range=[fl.find(x=>x[1]==='>=')?.[2]||'',fl.find(x=>x[1]==='<=')?.[2]||'~'];P.subs=[next];P.ok=false;
      tout(fl).catch(e=>onErr?.(e));return()=>{P.subs=[]}},
    doc:pdoc
  });
  sb.channel('planning-cdm')
    .on('postgres_changes',{event:'*',schema:'public',table:'planning'},p=>{if(p.eventType==='DELETE')put(p.old?.id,null);else if(p.new?.id)put(p.new.id,p.new);emit()})
    .on('postgres_changes',{event:'*',schema:'public',table:'config'},p=>{if(p.new?.data)cfgSubs.forEach(f=>f(snap('main',p.new.data)))})
    .subscribe(st=>{
      if(st==='SUBSCRIBED'){if(RT.lost){RT.lost=false;alertHide('rt');alertShow('ok','Connexion en direct rétablie.',{auto:4000,kind:'ok'});resync()}return}
      if(st==='CHANNEL_ERROR'||st==='TIMED_OUT'||st==='CLOSED'){if(!RT.lost&&loggedIn){RT.lost=true;clearTimeout(RT.t);RT.t=setTimeout(()=>{if(RT.lost)alertShow('rt','Connexion en direct au serveur interrompue : les changements des collègues n\'apparaissent plus automatiquement. Nouvelle tentative en cours…',{reload:true})},8000)}}
    });
  const resyncFn=async()=>{try{const r=await sb.from('config').select('data').eq('id','main').maybeSingle();if(!r.error&&r.data?.data)cfgSubs.forEach(f=>f(snap('main',r.data.data)));
      if(P.subs.length){const [lo,hi]=P.range||['','~'];await tout([['mois','>=',lo],['mois','<=',hi]])}
    }catch(e){alertShow('net','Le serveur ne répond pas : '+humanErr(e?.message||'erreur')+'.',{reload:true})}};
  return{doc:p=>cfgDoc,collection:()=>q([]),resync:resyncFn};
}

/* ---------- espace DEMO : tout reste dans ce navigateur, rien n'est écrit sur le serveur ---------- */
let DEMO=false;try{DEMO=sessionStorage.getItem('cdm-demo')==='1'}catch{}
const DKC=()=>'cdm-demo-cfg:'+(me.email||''),DKP=()=>'cdm-demo-plan:'+(me.email||''),DKD=()=>'cdm-demo-dem:'+(me.email||'');
const dGet=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch{return null}};
function dPut(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch{flash('Démo : la mémoire du navigateur est pleine. Utilise « Recommencer la démo ».',true);return false}}
/* les demandes d'essai restent, elles aussi, dans ce navigateur */
const demoDem={mets(f){return Promise.resolve({error:dPut(DKD(),f(dGet(DKD())||[]))?null:{message:'mémoire pleine'}})},
  insert:r=>demoDem.mets(L=>L.concat(r)),update:p=>({eq:(k,v)=>demoDem.mets(L=>L.map(r=>r[k]===v?{...r,...p}:r))}),delete:()=>({eq:(k,v)=>demoDem.mets(L=>L.filter(r=>r[k]!==v))})};
const dbDem=()=>DEMO?demoDem:sb.from('demandes');
/* planning d'exemple : activités tirées au sort parmi les favoris attribués, quelques congés */
function demoSeed(c){const out={},fer=new Set((c.feries||[]).map(f=>f.date)),abs=new Set((c.absences||[]).map(a=>a.nom));
  const act=new Set((c.codes||[]).filter(x=>x.actif!==false).map(x=>x.code));const fav=(Array.isArray(c.favoris)&&c.favoris.length?c.favoris:FAV_DEF).filter(x=>act.has(x));
  const pool=fav.length?fav:[...act].slice(0,12),conge=abs.has('Congé')?'Congé':[...abs][0];
  const o={};mSet(o,TODAY);const months=[mStr(o)];mGo(o,1);months.push(mStr(o));let rnd=7;const R=()=>{rnd=(rnd*9301+49297)%233280;return rnd/233280};
  for(const a of (c.agents||[]).filter(a=>a.actif!==false)){const ok=pool.filter(x=>!(a.no||[]).includes(x));if(!ok.length)continue;
    for(const m0 of months){const y=yOf(m0),m=+m0.slice(5,7),ym=m0.slice(0,7),n=new Date(y,m,0).getDate(),cells={};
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
  try{localStorage.removeItem(DKP());localStorage.removeItem(DKC());localStorage.removeItem(DKD())}catch{}const r=await sb.from('config').select('data').eq('id','main').maybeSingle();if(r.data?.data)dPut(DKC(),r.data.data);location.reload()}
function demoBar(){if(!DEMO||$('#demoBar'))return;const b=document.createElement('div');b.id='demoBar';b.className='demobar';b.setAttribute('role','status');
  b.innerHTML=`<span class="dmt"><b>ESPACE DEMO</b><span class="dml"> · entraînement : rien n'est enregistré dans le vrai planning, les collègues ne voient pas tes essais.</span></span><span class="dma"><button type="button" class="btn sm" id="dmReset">Recommencer<span class="dml"> la démo</span></button><button type="button" class="btn sm pri" id="dmLeave">Quitter<span class="dml"> la démo</span></button></span>`;
  $('#phead').before(b);document.body.classList.add('isdemo');requestAnimationFrame(()=>scrollTo(0,0));
  const tag=()=>{const t=document.createElement('span');t.className='demotag';t.textContent='DEMO';t.setAttribute('aria-label','Espace DEMO');return t};
  const sb2=document.querySelector('.sbrand');if(sb2)sb2.append(tag());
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
  if(e.ab){if(!o.abs||!e.x[0])return null;const c=e.x[0].code;return {t:c,loc:'',d:[c+(e.x[0].info?' — '+sansNom(e.x[0].info):'')],busy:'OOF'}}
  if(!e.x.length&&(e.pI||!o.lieu||!e.lieu||e.lieu===a.lieu))return null;
  const other=e.lieu&&e.lieu!==a.lieu;
  const G=grpX(e.x);
  const t=(other?(G.length?'['+e.lieu+'] ':e.lieu):'')+G.map(g=>g.code+(g.n>1?' ×'+g.n:'')).join(' + ');
  const d=e.x.map(z=>{const i=info(z.code);return z.code+(i&&i.lib&&i.lib!==z.code?' — '+i.lib:'')+(z.info?' ('+sansNom(z.info)+')':'')});
  if(e.lieu)d.push('Lieu : '+e.lieu);
  const R={t,loc:e.lieu||'',d,busy:/^tad$/i.test(e.lieu)?'WORKINGELSEWHERE':'BUSY'};
  /* une activité dont l'heure sort de la demi-journée normale a son propre rendez-vous */
  if(o.heures&&e.x.length){const S=hSort(e.x,dj);if(S.some(z=>hSpec(z.x,dj)))R.parts=S.map(z=>{const i=info(z.x.code),n=z.x.code+(i&&i.lib&&i.lib!==z.x.code?' — '+i.lib:'')+(z.x.info?' ('+sansNom(z.x.info)+')':'');return {t:(other?'['+e.lieu+'] ':'')+z.x.code,loc:R.loc,busy:R.busy,d:[n,...(e.lieu?['Lieu : '+e.lieu]:[])],h:z.t&&hSpec(z.x,dj)?z.t:null}})}
  return R;
}
function icsBuild(id,dates,o){
  const a=AG[id],stamp=new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d+/,'');
  const L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Cite des Metiers de Charleroi//Planning equipe//FR','CALSCALE:GREGORIAN','METHOD:PUBLISH','X-WR-CALNAME:'+icsEsc('Planning CDM – '+a.nom),'X-WR-TIMEZONE:Europe/Brussels',...ICS_TZ];
  const T=(s,h)=>s.replace(/-/g,'')+'T'+h.replace(':','')+'00';let n=0;
  const ev=(s,uid,x,h1,h2)=>{n++;L.push('BEGIN:VEVENT','UID:'+uid,'DTSTAMP:'+stamp,'DTSTART;TZID=Europe/Brussels:'+T(s,h1),'DTEND;TZID=Europe/Brussels:'+T(s,h2),'SUMMARY:'+icsEsc((DEMO?'[DEMO] ':'')+x.t),...(x.loc?['LOCATION:'+icsEsc(x.loc)]:[]),'DESCRIPTION:'+icsEsc(x.d.join('\n')+'\n\nPlanning d\'équipe – Cité des Métiers de Charleroi'),'CATEGORIES:Planning CDM','TRANSP:OPAQUE','X-MICROSOFT-CDO-BUSYSTATUS:'+x.busy,'X-MICROSOFT-CDO-INTENDEDSTATUS:'+x.busy,'END:VEVENT')};
  for(const s of dates){
    if(!isWork(s))continue;const M=o.dj.includes('M')?icsHalf(id,s,'M',o):null,A=o.dj.includes('A')?icsHalf(id,s,'A',o):null,base=`cdm-${icsSlug(id)}-${s.replace(/-/g,'')}`;
    const half=(x,k,h1,h2)=>{if(!x)return;if(!x.parts)return ev(s,base+'-'+k+'@planning-cdm',x,h1,h2);x.parts.forEach((p,i)=>ev(s,base+'-'+k+(i?i+1:'')+'@planning-cdm',p,p.h?p.h[0]:h1,p.h?p.h[1]:h2))};
    if(M&&A&&!M.parts&&!A.parts&&JSON.stringify(M)===JSON.stringify(A))ev(s,base+'-J@planning-cdm',M,o.m1,o.a2);
    else{half(M,'M',o.m1,o.m2);half(A,'A',o.a1,o.a2)}
  }
  L.push('END:VCALENDAR');return {txt:L.map(icsFold).join('\r\n')+'\r\n',n};
}
const icsS={per:'w',day:null,week:null,month:null,mY:null,from:null,to:null,days:[],wd:[1,2,3,4,5],dj:'MA'};
const rangeD=(f,t)=>{const r=[];for(let s=f;s<=t;s=addD(s,1))r.push(s);return r};
function icsDates(){
  const S=icsS,y=yNow(),t=TODAY,end=y+'-12-31';
  const wdf=L=>L.filter(s=>S.wd.includes(pd(s).getDay()));
  let r,lab;
  switch(S.per){
    case 'j':r=S.day?[S.day]:[];lab=S.day?fmt(S.day,{weekday:'long',day:'numeric',month:'long'}):'';break;
    case 'w':r=S.week?wdf(rangeD(S.week,addD(S.week,4))):[];lab=S.week?'semaine du '+fmt(S.week,{day:'numeric',month:'long'}):'';break;
    case 'm':r=wdf(moDays(S));lab=MOIS[S.month-1].toLowerCase()+' '+S.mY;break;
    case 'd':r=S.days.slice().sort();lab=r.length+' jour(s) choisi(s)';break;
    case 'p':r=S.from&&S.to&&S.from<=S.to?wdf(rangeD(S.from,S.to)):[];lab=r.length?'du '+fmt(S.from,{day:'numeric',month:'short'})+' au '+fmt(S.to,{day:'numeric',month:'short'}):'';break;
    case '3':{const d=pd(t),e=iso(new Date(d.getFullYear(),d.getMonth()+3,0));r=wdf(rangeD(t.slice(0,8)+'01',e));lab='3 prochains mois';break}
    case 'y':r=wdf(rangeD(t,end));lab='jusqu\'au 31 décembre '+y;break;
    default:{const z=S.per==='n'?y+1:y;r=wdf(rangeD(z+'-01-01',z+'-12-31'));lab='année '+z}
  }
  return {dates:r,lab};
}
const icsOpt=()=>({m1:$('#icsM1').value||'08:30',m2:$('#icsM2').value||'12:00',a1:$('#icsA1').value||'13:30',a2:$('#icsA2').value||'16:00',heures:$('#icsH')?$('#icsH').checked:true,abs:$('#icsAbs').checked,lieu:$('#icsLieu').checked,dj:icsS.dj});
function icsPanel(){
  const S=icsS,mn=calMin(),mx=calMax(),el=$('#icsPx');
  for(const [v,x] of [['a','Toute l’année '+yNow()],['n','Toute l’année '+(yNow()+1)]])$(`#icsPer option[value="${v}"]`).textContent=x;
  $('#icsPer').value=S.per;
  el.innerHTML=S.per==='j'?`<label>Jour<input type="date" id="icsDay" min="${mn}" max="${mx}" value="${S.day||''}"></label>`
   :S.per==='w'?`<div class="icnav"><button type="button" class="btn" data-icsw="-1" aria-label="Semaine précédente">‹</button><label>Semaine du<input type="date" id="icsWeek" data-dpm="w" min="${mn}" max="${mx}" value="${S.week||''}"></label><button type="button" class="btn" data-icsw="1" aria-label="Semaine suivante">›</button></div>`
   :S.per==='m'?`<label>Mois<select id="icsMonth">${[...new Set([yNow(),yNow()+1,S.mY])].sort().map(y=>`<optgroup label="${y}">${MOIS.map((m,i)=>`<option value="${y}-${pad(i+1)}-01" ${S.month===i+1&&S.mY===y?'selected':''}>${m} ${y}</option>`).join('')}</optgroup>`).join('')}</select></label>`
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
  const sel=$('#icsAg');sel.innerHTML=agSur(yNow(),yNow()+1,+cfg.annee).map(x=>`<option value="${esc(x.id)}">${esc(x.nom)}</option>`).join('');
  sel.value=id&&AG[id]?id:(myAgent()?.id||sel.options[0]?.value||'');
  try{const o=JSON.parse(localStorage.getItem('cdm-ics')||'{}');['M1','M2','A1','A2'].forEach(k=>{if(o[k])$('#ics'+k).value=o[k]})}catch{}
  const S=icsS,d=TODAY;
  if(route==='agenda'&&ui.ag){S.per=ui.ag.mode==='m'?'m':'w';S.week=ui.ag.week||monday(d);if(ui.ag.mY)Object.assign(S,{month:ui.ag.month,mY:ui.ag.mY});else mSet(S,d)}
  else{S.per='w';S.week=monday(d);mSet(S,d)}
  S.day=d;S.from=d;S.to=addD(d,13);
  icsPanel();$('#icsDlg').showModal();
}
document.addEventListener('change',e=>{
  const t=e.target,S=icsS;if(!t.closest?.('#icsDlg'))return;
  if(t.id==='icsPer'){S.per=t.value;return icsPanel()}
  if(t.id==='icsDay')S.day=t.value||null;
  if(t.id==='icsWeek'&&t.value){S.week=monday(t.value);t.value=S.week}
  if(t.id==='icsMonth')mSet(S,t.value);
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
 document.querySelectorAll('.aseg [data-thm]').forEach(b=>{const on=b.dataset.thm===thm;b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on))});
 const t=$('#thSw');if(t){const l=ef==='dark'?'Passer en thème clair':'Passer en thème sombre';t.dataset.thm=ef==='dark'?'light':'dark';t.innerHTML=svg(ef==='dark'?IC.sun:IC.moon,17);t.title=l;t.setAttribute('aria-label',l)}}
mqD.addEventListener?.('change',()=>{if(thm==='auto')applyThm()});
applyThm();
let sideC=false;try{sideC=localStorage.getItem('cdm-side')==='c'}catch{}
document.body.classList.toggle('side-c',sideC);
$('#sideTog').addEventListener('click',()=>{sideC=!sideC;document.body.classList.toggle('side-c',sideC);const b=$('#sideTog');b.title=b.ariaLabel=sideC?'Déplier le menu':'Replier le menu';b.querySelector('.lbl').textContent=sideC?'Déplier le menu':'Replier le menu';try{localStorage.setItem('cdm-side',sideC?'c':'o')}catch{}});
$('#burger').addEventListener('click',()=>{document.body.classList.add('side-o');$('#scrim').hidden=false;$('#side nav a[aria-current]')?.focus()});
$('#scrim').addEventListener('click',()=>{document.body.classList.remove('side-o');$('#scrim').hidden=true});
addEventListener('beforeprint',()=>{HLP.imp=true});addEventListener('afterprint',()=>{HLP.imp=false});
matchMedia('(max-width:820px)').addEventListener('change',()=>{if(!HLP.imp&&!matchMedia('print').matches&&(route==='equipe'||route==='aide'))body()});
ui.hr=null;
const ch=(code,txt)=>`<span class="chip" style="${bgs(code)}">${esc(txt||code)}</span>`;
const lieuEx=l=>`<span class="lieu" style="background:${lieuBg(l)}">${lieuIco(l)}${esc(l)}</span>`;
const TAGC={lecteur:'#68c8f1',encodeur:'#5fc59e',admin:'#f39008'};
const tag=r=>`<span class="tag" style="background:${TAGC[r]}">${r==='lecteur'?'Tout le monde':r==='encodeur'?'Contributeurs et administrateurs':'Administrateurs'}</span>`;
const GUIDES={lecteur:['tutos/guide-lecteur-0d195c2452b1.pdf','Guide Lecteur','37 pages'],encodeur:['tutos/guide-contributeur-e3a8cc220cd1.pdf','Guide Contributeur','51 pages'],admin:['tutos/guide-administrateur-264227679576.pdf','Guide Administrateur','86 pages']};
/* vidéos de formation, un programme par rôle : [épisode, titre, durée en secondes, empreinte du fichier, chapitres] */
/*VIDS*/const VIDS={lecteur:[
 ["depart","Premiers pas dans l’app",184,"c7eaf333bc",[[14,"Se connecter"],[37,"La page de bienvenue"],[81,"Se repérer dans les pages"],[115,"Ton compte, tes réglages"],[152,"À toi de jouer"]]],
 ["journee","Qui fait quoi aujourd’hui",237,"415ae33346",[[19,"Ma journée"],[57,"Ma semaine, mes congés"],[78,"Qui est là ?"],[105,"Remplacer l’accueil"],[182,"Le grand écran"],[203,"À toi de jouer"]]],
 ["agenda","Lire l’agenda de l’équipe",153,"d1558279e9",[[16,"Lire la grille"],[42,"Comprendre une case"],[74,"Changer de date"],[102,"Mon agenda, et les autres"],[125,"À toi de jouer"]]],
 ["suivi","Suivre les changements",156,"8ded84f606",[[18,"Ce qui a changé"],[43,"Y a-t-il assez de monde ?"],[70,"Imprimer le planning"],[91,"Ton planning dans Outlook"],[124,"À toi de jouer"]]],
 ["aide","Chercher, s’entraîner, trouver de l’aide",199,"fa8864cf6a",[[17,"Poser une question"],[45,"Trouver de l’aide"],[72,"S’entraîner sans risque"],[100,"Installer l’app"],[151,"Sur ton téléphone"],[170,"À toi de jouer"]]],
 ["demandes","Demander un congé ou un échange",190,"688f139ab7",[[17,"Choisir la bonne demande"],[54,"Choisir les jours"],[83,"Vérifier, puis envoyer"],[111,"Suivre ta demande"],[132,"Échanger avec un collègue"],[162,"À toi de jouer"]]],
 ["chiffres","Lire les chiffres",123,"e3187d8c28",[[18,"Le tableau de bord"],[48,"Les dates derrière un chiffre"],[66,"Faire un bilan"],[90,"À toi de jouer"]]]],
encodeur:[
 ["depart","Premiers pas dans l’app",184,"555594c82a",[[14,"Se connecter"],[37,"La page de bienvenue"],[81,"Se repérer dans les pages"],[116,"Ton compte, tes réglages"],[152,"À toi de jouer"]]],
 ["journee","Qui fait quoi aujourd’hui",224,"c47f2a0c4b",[[19,"Ma journée"],[54,"Ma semaine, mes congés"],[75,"Transférer un appel"],[148,"Qui est là ?"],[170,"Le grand écran"],[192,"À toi de jouer"]]],
 ["agenda","Lire l’agenda de l’équipe",153,"367f48a6df",[[16,"Lire la grille"],[42,"Comprendre une case"],[75,"Changer de date"],[102,"Mon agenda, et les autres"],[125,"À toi de jouer"]]],
 ["suivi","Suivre les changements",157,"7e07afd5b3",[[18,"Ce qui a changé"],[43,"Y a-t-il assez de monde ?"],[71,"Imprimer le planning"],[92,"Ton planning dans Outlook"],[126,"À toi de jouer"]]],
 ["aide","Chercher, s’entraîner, trouver de l’aide",196,"fd474c851a",[[17,"Poser une question"],[45,"Trouver de l’aide"],[72,"S’entraîner sans risque"],[97,"Installer l’app"],[149,"Sur ton téléphone"],[167,"À toi de jouer"]]],
 ["demandes","Demander un congé ou un échange",192,"76a3fc8ff7",[[17,"Choisir la bonne demande"],[54,"Choisir les jours"],[83,"Vérifier, puis envoyer"],[110,"Suivre ta demande"],[132,"Échanger avec un collègue"],[162,"À toi de jouer"]]],
 ["modifier","Modifier une case, combler un trou",199,"57d5bbb57d",[[18,"Modifier une case"],[56,"Ajouter, ou vider"],[84,"Écrire une phrase"],[132,"Combler un trou"],[167,"À toi de jouer"]]],
 ["absence","Remplacer une personne absente",159,"3c51fff7b7",[[17,"Noter l’absence"],[58,"Qui reprend ?"],[91,"Une semaine presque vide"],[129,"À toi de jouer"]]],
 ["vite","Encoder plus vite",202,"7425f3d1c6",[[18,"Écrire dans la grille"],[57,"Choisir, puis toucher les cases"],[91,"Copier et coller"],[115,"Une activité qui se répète"],[146,"Copier une semaine"],[168,"À toi de jouer"]]],
 ["controle","Contrôler, prévenir, revenir en arrière",144,"c5d0a65ae9",[[19,"À vérifier"],[55,"Qui a changé quoi ?"],[84,"Revenir en arrière"],[115,"À toi de jouer"]]],
 ["chiffres","Lire les chiffres",123,"dda6a54c08",[[18,"Le tableau de bord"],[48,"Les dates derrière un chiffre"],[66,"Faire un bilan"],[90,"À toi de jouer"]]]],
admin:[
 ["depart","Premiers pas dans l’app",189,"5076db14a5",[[14,"Se connecter"],[37,"La page de bienvenue"],[81,"Se repérer dans les pages"],[117,"Ton compte, tes réglages"],[154,"À toi de jouer"]]],
 ["journee","Qui fait quoi aujourd’hui",223,"89a2d4dc76",[[19,"Ma journée"],[54,"Ma semaine, mes congés"],[75,"Transférer un appel"],[147,"Qui est là ?"],[169,"Le grand écran"],[191,"À toi de jouer"]]],
 ["agenda","Lire l’agenda de l’équipe",153,"70b9b82bcc",[[16,"Lire la grille"],[42,"Comprendre une case"],[75,"Changer de date"],[102,"Mon agenda, et les autres"],[125,"À toi de jouer"]]],
 ["suivi","Suivre les changements",157,"c7ac87243a",[[18,"Ce qui a changé"],[43,"Y a-t-il assez de monde ?"],[71,"Imprimer le planning"],[92,"Ton planning dans Outlook"],[126,"À toi de jouer"]]],
 ["aide","Chercher, s’entraîner, trouver de l’aide",196,"0e98134efb",[[17,"Poser une question"],[45,"Trouver de l’aide"],[72,"S’entraîner sans risque"],[97,"Installer l’app"],[149,"Sur ton téléphone"],[168,"À toi de jouer"]]],
 ["demandes","Demander un congé ou un échange",191,"31b39656f6",[[17,"Choisir la bonne demande"],[54,"Choisir les jours"],[83,"Vérifier, puis envoyer"],[110,"Suivre ta demande"],[132,"Échanger avec un collègue"],[161,"À toi de jouer"]]],
 ["modifier","Modifier une case, combler un trou",199,"71db919c94",[[18,"Modifier une case"],[56,"Ajouter, ou vider"],[84,"Écrire une phrase"],[132,"Combler un trou"],[167,"À toi de jouer"]]],
 ["absence","Remplacer une personne absente",159,"c42ddc1d37",[[17,"Noter l’absence"],[58,"Qui reprend ?"],[91,"Une semaine presque vide"],[129,"À toi de jouer"]]],
 ["vite","Encoder plus vite",202,"76ee459469",[[18,"Écrire dans la grille"],[57,"Choisir, puis toucher les cases"],[91,"Copier et coller"],[115,"Une activité qui se répète"],[146,"Copier une semaine"],[168,"À toi de jouer"]]],
 ["controle","Contrôler, prévenir, revenir en arrière",145,"4fffcbecff",[[19,"À vérifier"],[55,"Qui a changé quoi ?"],[84,"Revenir en arrière"],[115,"À toi de jouer"]]],
 ["regler","À régler : décider vite",147,"95f3008f3d",[[17,"Une ligne, une décision"],[50,"Répondre à une demande"],[81,"Une activité à confier"],[96,"Tout accepter, annuler, prévenir"],[119,"À toi de jouer"]]],
 ["preparer","Préparer et publier la semaine",140,"2e5b118cdd",[[16,"Les quatre étapes"],[44,"Le message pour l’équipe"],[56,"Publier"],[79,"Les outils de À régler"],[111,"À toi de jouer"]]],
 ["planifier","Planifier à l’avance",144,"1c8820adc7",[[18,"Dire ce qu’il faut"],[46,"Choisir la répartition"],[59,"Choisir, puis inscrire"],[95,"Voir l’app comme un autre rôle"],[116,"À toi de jouer"]]],
 ["chiffres","Lire les chiffres",144,"3570e2d9fe",[[18,"Le tableau de bord"],[48,"Les dates derrière un chiffre"],[66,"Faire un bilan"],[90,"Comparer les agents"],[114,"À toi de jouer"]]],
 ["equipe","Paramètres : les agents",177,"29c65bb25f",[[18,"Se repérer, et enregistrer"],[41,"La fiche d’une personne"],[68,"L’horaire type"],[95,"Qui peut faire quoi"],[114,"Arrivée, départ, changement"],[145,"À toi de jouer"]]],
 ["operateurs","Paramètres : les opérateurs et leurs congés",153,"195d4bb68d",[[18,"La fiche d’un opérateur"],[35,"Ses collègues"],[54,"Les congés qu’il donne"],[86,"Les dispenses de service"],[109,"Ses activités"],[123,"À toi de jouer"]]],
 ["activites","Paramètres : les activités",140,"4854a2d2a9",[[17,"La fiche d’une activité"],[48,"Plusieurs à la fois"],[68,"Les heures"],[91,"Catégories et favoris"],[108,"À toi de jouer"]]],
 ["regles","Paramètres : les règles de l’équipe",152,"172a8b596a",[[18,"Lieux et télétravail"],[36,"Les jours fériés"],[54,"Les rappels"],[67,"Les règles des demandes"],[87,"Les besoins"],[122,"À toi de jouer"]]],
 ["donnees","Accès, Excel et sauvegardes",171,"dce2c965f7",[[17,"Donner un accès"],[50,"Reprendre l’Excel"],[81,"Sauvegarder"],[100,"Deux outils rares"],[115,"Préparer la nouvelle année"],[139,"À toi de jouer"]]]]};/*FIN VIDS*/
const VIDG={depart:'Les bases',modifier:'Modifier le planning',regler:'Décider et publier',chiffres:'Les chiffres',equipe:'Les Paramètres'};
const vidF=(k,v,x)=>`tutos/${k==='encodeur'?'contributeur':k==='admin'?'administrateur':k}-${v[0]}-${v[3]}.${x}`;
const vidD=s=>`${Math.floor(s/60)} min ${String(Math.floor(s%60)).padStart(2,'0')}`;
let VUS=[];try{VUS=JSON.parse(localStorage.getItem('cdm-vus')||'[]')}catch{}if(!Array.isArray(VUS))VUS=[];
const vidVu=(k,v)=>VUS.includes(k+':'+v[0]);
function vidBox(k,lvl){const L=VIDS[k],n=L.length,vu=L.filter(v=>vidVu(k,v)).length,i=Math.max(0,L.findIndex(v=>!vidVu(k,v))),a=L[i],moi=k===(me.view||me.role),R={lecteur:'Lecteur',encodeur:'Contributeur',admin:'Administrateur'};
  const G=[];L.forEach((v,j)=>{if(!j||VIDG[v[0]])G.push([VIDG[v[0]]||'',[]]);G[G.length-1][1].push([v,j])});
  return `<div class="hform r-${k}" role="region" aria-label="Formation et guides">${n?`<div class="hfh"><h2 id="hvT">${svg('<rect x="2" y="5" width="15" height="14" rx="2"/><path d="M17 10l5-3v10l-5-3z"/>',22)} ${moi?'Ta formation en vidéo':`Formation ${R[k]} en vidéo`}</h2><p class="muted">${n} épisodes courts · ${Math.round(L.reduce((t,v)=>t+v[2],0)/60)} min en tout, à ton rythme</p><div class="hfp"><span class="hfb"><i style="width:${vu/n*100}%"></i></span><b>${vu} vu${vu>1?'s':''} sur ${n}</b></div></div>
  <div class="hfc"><button type="button" class="hfn" data-vid="${k}:${a[0]}"><span class="hvi"><img src="${vidF(k,a,'jpg')}" alt="" width="640" height="360"><span class="hvp" aria-hidden="true">${svg('<path d="M8 5v14l11-7z"/>',26)}</span><span class="hvd">${vidD(a[2])}</span></span><span class="hfx"><small>${vu===n?'Tout est vu · à revoir quand tu veux':vu?`À suivre · épisode ${i+1}`:'Pour commencer · épisode 1'}</small><b>${esc(a[1])}</b></span></button>
  <div class="hfl">${G.map(g=>`<div class="hfg">${G.length>1?`<h3>${g[0]}</h3>`:''}<ol>${g[1].map(([v,j])=>{const w=vidVu(k,v);return `<li><button type="button" data-vid="${k}:${v[0]}"${w?' class="vu"':''}><span class="hfnb">${w?svg('<path d="M20 6L9 17l-5-5"/>',14)+'<span class="sr">vu</span>':j+1}</span><span class="hft">${esc(v[1])}</span><small>${vidD(v[2])}</small></button></li>`}).join('')}</ol></div>`).join('')}</div></div>`:''}
  <div class="hfd"><h3>${lvl===2?'Guides à imprimer':'Guide à imprimer'}</h3>${['admin','encodeur','lecteur'].slice(2-lvl,lvl===2?3:3-lvl).map((g,j)=>{const d=GUIDES[g];return `<a class="hgd" href="${d[0]}" download="${d[1].replace(/ /g,'_')}_Planning_CDM.pdf" target="_blank" rel="noopener">${svg('<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',18)}<span><b>${d[1]}</b><small>PDF · ${d[2]}${j?' · pour former un '+R[g].toLowerCase():''}</small></span></a>`}).join('')}</div></div>`}
function vidOpen(q){const [k,id]=q.split(':'),L=VIDS[k]||[],i=L.findIndex(v=>v[0]===id),v=L[i];if(!v)return;let d=document.getElementById('vidDlg');
  if(!d){d=document.createElement('dialog');d.id='vidDlg';d.className='viddlg';d.setAttribute('aria-labelledby','vidT');document.body.append(d);
    d.addEventListener('close',()=>{const x=d.querySelector('video');if(x){x.pause();x.removeAttribute('src');x.load()}const h=document.querySelector('.hform');if(h&&route==='aide'){const r=ui.hr||me.view||me.role||'lecteur';h.outerHTML=vidBox(r,{lecteur:0,encodeur:1,admin:2}[r]);document.querySelector('.hfn')?.focus({preventScroll:true})}});
    d.addEventListener('click',e=>{const t=e.target.closest('[data-vt]');if(e.target===d||e.target.closest('#vidX'))d.close();else if(t){const x=d.querySelector('video');x.currentTime=+t.dataset.vt;x.play().catch(()=>{})}})}
  const p=L[i-1],s=L[i+1];
  d.innerHTML=`<div class="vidh r-${k}"><h3 id="vidT"><span class="muted">Épisode ${i+1} sur ${L.length} ·</span> ${esc(v[1])}</h3><button type="button" class="btn" id="vidX" aria-label="Fermer">✕</button></div><video controls playsinline preload="metadata" poster="${vidF(k,v,'jpg')}" src="${vidF(k,v,'mp4')}"></video><p class="vidm" hidden>La vidéo n'a pas pu se charger. Vérifie ta connexion, puis réessaie.</p>
  <div class="vidf"><div class="vidc" role="group" aria-label="Aller directement à">${v[4].map(c=>`<button type="button" data-vt="${c[0]}">${esc(c[1])}</button>`).join('')}</div><div class="vidn">${p?`<button type="button" class="btn" data-vid="${k}:${p[0]}">‹ Précédent</button>`:''}${s?`<button type="button" class="btn pri" data-vid="${k}:${s[0]}">Épisode suivant ›</button>`:''}</div></div><p class="vidl muted">Voix de synthèse, créée avec VoxCPM2. Noms et plannings fictifs.</p>`;
  const x=d.querySelector('video'),B=[...d.querySelectorAll('[data-vt]')],vu=()=>{if(!vidVu(k,v)){VUS.push(k+':'+v[0]);try{localStorage.setItem('cdm-vus',JSON.stringify(VUS))}catch{}}};
  x.addEventListener('error',()=>{if(x.getAttribute('src'))d.querySelector('.vidm').hidden=false});
  x.addEventListener('timeupdate',()=>{const t=x.currentTime;let n=-1;v[4].forEach((c,j)=>{if(t>=c[0]-.3)n=j});B.forEach((b,j)=>j===n?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));if(x.duration&&t>x.duration-12)vu()});
  x.addEventListener('ended',()=>{vu();d.querySelector('.vidn .pri')?.focus()});
  if(!d.open)d.showModal();x.play().catch(()=>{})}
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-vid]');if(b)vidOpen(b.dataset.vid)});
/* ---------- aide : mode d'emploi par rôle ---------- */
const HART=[
 ["admin","Tout décider sur une page : « À régler »","Une décision par ligne, avec une réponse déjà prête : un besoin à couvrir (et la personne proposée), une demande de congé, une activité à confier. « Confier » ou « Accepter » suffit ; sinon, choisis quelqu’un d’autre ou regarde le détail. Si les personnes prévues suffisent, « C’est bon ainsi » : le manque disparaît partout, et il revient seulement si quelqu’un s’absente ensuite. « Tout est bon ainsi » le fait pour toute la journée ou la semaine, après confirmation ; pour changer d’avis plus tard, ouvre « C’est bon ainsi », sous la liste. « Accepter les … propositions » montre d’abord la liste complète. Une semaine presque vide tient en une seule ligne : « Voir la proposition ». Ce que tu viens de régler reste affiché : « Annuler » remet tout comme avant, « Prévenir » prépare un seul message par collègue. À droite : la semaine en un coup d’œil, la préparation de la suivante, la publication, la répartition des tâches et la copie d’une semaine.","atraiter"],
 ["admin","Répondre aux demandes","À régler → « Demandes de l’équipe ». La ligne dit ce que la demande change et qui reprend les activités. « Accepter et remplacer » fait les deux d’un coup. « Voir » montre le détail : ce qui coince (délai, trop d’absents, besoin découvert, télétravail), le choix des remplaçants et la possibilité d’accepter seulement certains jours. « Refuser » demande un motif. Une activité laissée « à confier plus tard » revient ensuite dans À régler.","atraiter"],
 ["admin","Préparer la semaine prochaine","Depuis Ma journée ou À régler : une seule fenêtre, quatre étapes. Reprendre une semaine modèle (tu la choisis), regarder les absences, combler les trous, publier. Les étapes se cochent toutes seules. Le message pour l’équipe est prêt : modifie-le si tu veux, puis copie-le.","atraiter"],
 ["admin","Publier le planning","Agenda de l’équipe → « Publier » : trois choix, un clic (fin de la semaine affichée, semaine suivante ou tout). Aussi dans « Préparer la semaine » et dans À régler → Publication pour une date précise. Les lecteurs voient la suite vide, avec un bandeau.","equipe"],
 ["admin","Planification assistée","Dis ce qu’il faut (activité répétée ou atelier en plusieurs séances), puis « Proposer un planning ». L’app ne propose que des personnes présentes, libres ou en back-office, à qui l’activité est attribuée, et là où elle peut se faire. Dispatching équilibré ou habitués d’abord. Rien n’est écrit avant « Inscrire », et tout s’annule.","planif"],
 ["admin","Se repérer dans les Paramètres","Des blocs de couleur qui se déplient d’un clic : Agents, Opérateurs, Activités, heures et catégories, Lieux et absences, Jours fériés et fermetures, Couverture des besoins, Règles des demandes, Rappels de l’équipe, Accès à l’application, Sauvegarde et import. La colonne de droite ouvre directement un bloc. Un bloc modifié porte l’étiquette orange « modifié » tant que tu n’as pas cliqué sur « Enregistrer les paramètres » (les accès, eux, sont enregistrés tout de suite).","parametres"],
 ["admin","Paramètres : les grandes règles","Un agent ne se supprime pas : note son dernier jour dans sa fiche. Il reste visible jusqu’à cette date, puis passe tout seul dans « Inactifs ». L’horaire type s’applique à partir de sa date. Un code existant ne se renomme pas. Rien n’est appliqué avant « Enregistrer les paramètres ».","parametres"],
 ["admin","Agents : horaire type et activités attribuées","Paramètres → Agents. Horaire type : pour chaque demi-journée, Normal, un autre lieu ou Inactivité (temps partiel), à partir d’une date, avec une semaine sur deux si besoin. Activités attribuées : coche ce que chacun peut recevoir, reprends les choix d’un collègue ou applique un modèle. Une activité non attribuée ne peut pas être encodée (case hachurée) et n’est jamais proposée. Le quota de congés et l’anniversaire se règlent au même endroit.","parametres"],
 ["admin","Régler une activité","Paramètres → Activités, heures et catégories. Choisis l’activité dans la liste, ou cherche-la : sa fiche s’ouvre avec sa catégorie, ses heures, où elle se fait, son objectif, et si elle est active et suivie. « Suivante » passe à la suivante. « Ranger » présente la liste par heures, par lieu ou par objectif : c’est pratique pour voir ce qui reste à régler. Les activités inactives ont leur propre liste.","parametres"],
 ["admin","Changer les heures des activités","Paramètres → Activités, heures et catégories → onglet « Heures ». Choisis des heures dans la liste : règle le matin et l’après-midi, puis coche les activités qui les suivent. « + D’autres heures » en ajoute, par exemple pour un atelier du mercredi. Un changement vaut pour toutes ces activités, aussi pour ce qui est déjà encodé, sauf les cases où l’heure a été changée à la main.","parametres"],
 ["admin","À la CDM ou en télétravail","Paramètres → Activités, heures et catégories. Dans la fiche de l’activité, « Où » dit si elle peut se faire à la CDM, en TAD ou les deux. Les remplaçants proposés et la planification assistée en tiennent compte. Encodée ailleurs à la main, elle reste possible mais elle est signalée. Quand un télétravail est accepté, les activités qui demandent d’être à la CDM sont à confier à quelqu’un d’autre : elles apparaissent dans « À régler ». En mode « Modifier », un petit bâtiment marque les activités réservées à la CDM.","parametres"],
 ["admin","Régler plusieurs activités à la fois","Paramètres → Activités, heures et catégories : coche les activités voulues, ou tout un groupe d’un coup. La fiche les règle alors ensemble : chaque choix (catégorie, heures, lieu, active, suivie) vaut tout de suite pour toutes. « Annuler », en bas, remet le dernier choix comme avant. Pour retrouver celles qui n’ont jamais été encodées, choisis « Ranger selon qu’elles sont encodées ou non ».","parametres"],
 ["admin","Activité « active » et activité « suivie »","Paramètres → Activités, heures et catégories, dans la fiche de l’activité. Active : elle est proposée quand on remplit le planning. Inactive, elle n’est plus proposée, mais ce qui est déjà encodé reste dans le planning et les bilans ; « Oui » la réactive. Suivie : elle a sa ligne dans le détail des chiffres (Tableau de bord, Bilan). Non suivie, elle s’encode normalement et compte toujours dans l’objectif de sa catégorie.","parametres"],
 ["admin","Favoris de l’équipe","Paramètres → Activités, heures et catégories → Favoris de l’équipe : choisis les activités montrées en tête de la palette et des listes de codes, et leur ordre. Sur ordinateur, les neuf premières ont un raccourci clavier.","parametres"],
 ["admin","Couverture des besoins et historique","Paramètres → Couverture des besoins : le minimum de personnes par activité ou par catégorie, chaque demi-journée, avec des exceptions pour certaines périodes. La permanence téléphonique, l’accueil téléphonique, l’accueil (présentiel) et la permanence (présentiel) se comptent chacun à part ; « Accueil et permanence (présentiel) » compte les deux ensemble. En dessous, une pastille orange (rouge s’il n’y a personne) apparaît. L’historique s’active une seule fois dans Supabase (journal-setup.sql).","parametres"],
 ["admin","Règles des demandes et du télétravail","Paramètres → Règles des demandes : maximum d’absents en même temps, délai de prévenance, périodes bloquées. Paramètres → Lieux et absences : maximum de télétravail par semaine et par mois. La personne est prévenue dès sa demande, qui reste possible ; le valideur voit la même alerte.","parametres"],
 ["admin","Rappels et anniversaires","Paramètres → Rappels de l’équipe : anniversaires et dates pour des personnes hors planning (responsable, partenaires…), avec le moment du rappel et la règle des week-ends. Pour un collègue du planning, l’anniversaire se met dans sa fiche (Agents).","parametres"],
 ["admin","Qui valide les demandes","Paramètres → Accès à l’application : coche les administrateurs qui valident. Aucun coché = tous.","parametres"],
 ["admin","Donner un accès à un collègue","Crée le compte dans Supabase (Authentication → Add user) avec un mot de passe provisoire, puis ajoute le même e-mail et son rôle dans Paramètres → Accès à l’application. Communique le mot de passe de vive voix.","parametres"],
 ["admin","Un collègue arrive, part, revient ou change d’opérateur","Paramètres → Agents → sa fiche → « Périodes dans l’équipe et opérateur » → « Modifier » (ou clique sur son prénom dans la fiche de son opérateur). Il y a une ligne par contrat ou par opérateur, avec « Du » et « Au (dernier jour) ». Pour un départ, remplis « Au ». Pour un changement d’opérateur ou un retour après une interruption, clique sur « + Ajouter une période ». Pour annuler une date, clique dessus, puis sur « Effacer la date ». L’app applique ensuite, jour par jour, les congés, les dispenses et les activités du bon opérateur. Avant l’arrivée, après le départ et entre deux contrats, la personne n’est ni proposée, ni comptée. Son planning déjà encodé reste. Pense à adapter son quota de congés si l’année n’est pas complète.","parametres"],
 ["admin","Où sont les collègues partis ou inactifs","Paramètres → Agents → « Inactifs » (la recherche, elle, porte toujours sur tout le monde). Ils figurent aussi dans la fiche de leur opérateur, sous « Anciens » si leur dernier jour est encodé, sous « Inactifs » sinon. Un collègue parti reste dans le planning et dans les bilans jusqu’à son dernier jour. S’il est « Inactif » sans dernier jour, son planning de l’année est caché : indique la date et tout réapparaît.","parametres"],
 ["admin","Opérateurs : collègues, congés, dispenses et activités","Paramètres → Opérateurs : chaque opérateur a sa fiche. « + Ajouter un opérateur », ou « Ajouter une liste… » pour en créer plusieurs d’un coup ; « Années où cet opérateur existe » permet de le limiter à une seule année. Dans la fiche : ses collègues (clique sur un prénom pour noter une arrivée, un départ, un retour ou un changement d’opérateur ; la fiche sépare les collègues présents, les nouveaux qui arrivent bientôt, les anciens (partis, ou passés chez un autre opérateur) et les inactifs sans dernier jour) ; les congés qu’il donne en plus des jours fériés (une date ou une période ; journée, matin ou après-midi), à copier vers d’autres opérateurs si besoin ; les dispenses de service, quand ses collègues travaillent mais peuvent terminer plus tôt (« Proposer les veilles de fête… » trouve les dates) ; le solde de congés par an ; et ses activités : « Toujours », « Jamais » ou « Par personne ». Les congés donnés par l’opérateur s’affichent « Congé, opérateur » : ils ne sont pas pris sur le solde, les demandes n’en tiennent pas compte et l’app ne propose pas ces collègues pour combler un trou. Une dispense de service s’affiche « fin −1 h » et ne change ni les activités, ni les besoins, ni les soldes. Les jours fériés, eux, sont les mêmes pour toute l’équipe.","parametres"],
 ["admin","Compléter les jours fériés","Paramètres → Jours fériés et fermetures → « Voir et compléter ». L’app compare ta liste aux dix jours fériés légaux belges de l’année et de la suivante, et ajoute ceux qui manquent. Elle montre aussi les « Congé » encodés un jour férié, qui comptent dans les soldes : tu choisis lesquels effacer, puis tu confirmes. Les ponts, les fermetures et les jours de remplacement s’ajoutent à la main.","parametres"],
 ["admin","Sauvegarde et import","Télécharge une sauvegarde chaque semaine (Paramètres → Sauvegarde et import Excel), en choisissant l’année : un fichier par année. En fin d’année, pense aussi à l’année suivante. En cas de gros problème, « Restaurer une sauvegarde » remet le planning de l’année du fichier et les paramètres comme ils étaient : l’app montre d’abord ce qui va changer, propose une sauvegarde à jour et demande une confirmation. Le tableau des absences s’importe aussi.","parametres"],
 ["admin","Mettre à jour depuis l’Excel de l’équipe","Tant que l’Excel est encore utilisé : Paramètres → Sauvegarde et import Excel → « Mettre à jour depuis l’Excel de l’équipe ». Choisis le fichier, aussi souvent que tu veux. L’app compare chaque demi-journée avec le dernier import : ce qui a changé dans l’Excel est repris, ce qui a été modifié dans l’app est gardé, et si les deux ont changé, tu choisis. Les commentaires des cases sont repris aussi, dans l’info de l’activité : « 08h45 : Nom Prénom » pour un rendez-vous. Ces noms se voient dans l’app, mais jamais sur le grand écran, dans les impressions, les chiffres, Outlook ou les messages. Les heures et les infos ajoutées dans l’app restent, l’horaire type des collègues (TAD, inactivité) n’est jamais modifié, et les « Congé » un jour férié sont laissés de côté. Rien n’est écrit avant ta confirmation, et « Annuler cette mise à jour » remet tout comme avant.","parametres"],
 ["admin","Une nouvelle année commence","Rien à ouvrir : tu peux déjà encoder l’année suivante, avance simplement jusqu’à la bonne date. Le 1er janvier, les quotas de congés et les objectifs de l’année finie sont gardés pour ses bilans, et ceux de la nouvelle année prennent le relais tout seuls. À préparer avant, dans les Paramètres : les jours fériés, les quotas (fiche de l’agent) et les objectifs (Activités, heures et catégories), qui se notent pour les deux années ; sans chiffre, ceux de l’année en cours sont repris. Pense aussi aux congés et aux dispenses des opérateurs.","parametres"],
 ["admin","Effacer les encodages d’une période","Paramètres → Sauvegarde et import Excel : choisis la période, puis « Effacer… ». L’app compte les demi-journées concernées, propose une sauvegarde et demande de taper EFFACER. Seuls les encodages sont vidés ; chaque changement peut être rétabli dans l’Historique.","parametres"],
 ["admin","Voir l’app comme un autre rôle","Clique sur ton nom, en bas du menu, puis « Voir l’app comme » : Lecteur, Contributeur ou Admin. Un bandeau de la couleur du rôle rappelle que tu es en aperçu. Tes droits réels ne changent pas.",""],
 ["encodeur","Écrire une phrase","« Rechercher », en haut de chaque page (Ctrl K sur ordinateur), ou le champ de Ma journée. Écris comme tu le dirais : « Untel malade demain », « Untel congé du 4 au 8 janvier », « Untel TEL jeudi matin », « Untel en télétravail mardi », « Untel et Untel échangent lundi », « Untel remplace Untel vendredi », « annule TEL d’Untel jeudi matin ». L’app montre ce qu’elle a compris, propose qui reprend les activités, et signale les mots qu’elle ne comprend pas. Rien n’est enregistré avant ta confirmation ; ensuite, « Annuler » et « Prévenir » sont sous la main. Sur téléphone, tu peux dicter la phrase avec le micro du clavier.",""],
 ["encodeur","Une semaine proposée d’un coup","Agenda de l’équipe, en vue Semaine → « Proposer la semaine ». Les propositions apparaissent en pointillé dans la grille : d’abord les besoins à couvrir, avec les permanences bien partagées, puis les habitudes de chacun. Touche une proposition pour savoir pourquoi, choisir quelqu’un d’autre ou la retirer. « Autre proposition » répartit autrement. Une case à cocher met les demi-journées restantes en back-office. Rien n’est enregistré avant « Tout accepter », et tout s’annule d’un clic.","equipe"],
 ["encodeur","Encoder une demi-journée","Dans Aujourd’hui ou dans l’agenda d’une personne, touche la case ; dans l’agenda de toute l’équipe, touche la case puis « Modifier cette case ». Choisis l’activité (4 au maximum), ajoute une info, ajuste les heures si elles changent ce jour-là, change le lieu seulement s’il diffère du lieu habituel, puis Enregistrer. Une activité qui ne peut pas se faire à cet endroit est signalée.","aujourdhui"],
 ["encodeur","Écrire dans la grille, comme dans Excel","Sur ordinateur : Agenda de l’équipe → « Modifier ». Clique sur une case et écris le début d’une activité, d’une absence ou d’un lieu : la liste complète. Entrée valide et descend, Tab va à droite, les flèches déplacent. Commence par « + » pour ajouter au lieu de remplacer. Glisse, ou garde Maj enfoncée, pour choisir plusieurs cases et les remplir ensemble ; Suppr les vide. Ctrl C, Ctrl X et Ctrl V marchent dans la grille, et aussi depuis Excel et vers Excel : un code inconnu est signalé et n’est pas collé, une case vide venue d’Excel n’efface rien. Un second clic sur la case ouvre le détail. Ctrl Z annule.","equipe"],
 ["encodeur","Remplir avec une activité choisie","Agenda de l’équipe → « Modifier ». Choisis une activité (à droite, ou au-dessus sur téléphone), puis touche ou glisse sur les demi-journées. Une date, « M », « AM » ou un nom remplit d’un coup. Quand tu as fini : « Terminé ». Raccourcis sur ordinateur : 1 à 9 favoris, 0 ou G gomme, A / R ajouter ou remplacer, Ctrl Z annuler.","equipe"],
 ["encodeur","Encodage répétitif","Agenda de l’équipe → « Modifier » → « Encodage répétitif », par exemple pour chaque mardi : agents, dates, moment, ligne. Le nombre de demi-journées concernées s’affiche avant d’encoder ; week-ends et fériés sont sautés.","equipe"],
 ["encodeur","Copier une semaine","Agenda de l’équipe → « Modifier » → « Copier une semaine » : semaine modèle, période visée, agents. Par défaut, seules les demi-journées vides sont complétées, et les absences ne sont ni copiées ni écrasées.","equipe"],
 ["encodeur","Combler un trou","Depuis Aujourd’hui (« À qui transférer ? »), Agenda ou À régler (Ma journée pour les contributeurs) : jusqu’à trois personnes disponibles là où l’activité peut se faire, les libres avant le back-office, puis qui l’a le moins fait. Si personne n’est libre, l’app propose d’ajouter la permanence à quelqu’un déjà en permanence. Après ton choix, un message est prêt à copier et « Annuler » revient en arrière.","equipe"],
 ["encodeur","Remplacements","Planifier → « Remplacements » : touche la personne absente et le motif, puis le premier et le dernier jour dans le calendrier (ou « Aujourd’hui », « Demain »…). « La semaine prochaine » avance d’une semaine à chaque clic. Le calendrier montre les activités déjà prévues pour cette personne : le matin en haut, l’après-midi en bas. Un jour choisi par erreur ? « Effacer les dates », ou touche-le une seconde fois. Pour chaque activité, l’app propose jusqu’à trois collègues libres ou en back-office, là où l’activité peut se faire : garde la proposition ou choisis quelqu’un d’autre. « Enregistrer l’absence » écrit tout dans le planning, prépare un message pour chaque collègue qui reprend une activité et un récapitulatif à copier. « Tout annuler » remet le planning comme avant.","remplacements"],
 ["admin","Activités à replacer","Quand une demande acceptée libère des activités, elles attendent dans À régler, et en haut de Remplacements sous « Activités libérées par des demandes acceptées » : « Confier » à quelqu’un, « Déplacer » à un autre moment ou « Supprimer ». Le bouton qui confie toutes les activités proposées prépare aussi le message pour l’équipe.","remplacements"],
 ["encodeur","Alertes « À vérifier »","Dans l’agenda de l’équipe, en mode « Modifier », « À vérifier » se déplie : permanences sous le minimum (avec « Choisir quelqu’un »), activité sur une demi-journée non prestée, au mauvais endroit (CDM ou télétravail), à la mauvaise heure ou non attribuée à la personne, et télétravail au-delà du maximum.","equipe"],
 ["encodeur","Historique","Chaque modification, d’où qu’elle vienne : qui, quand, avant → après. « Prévenir » copie un message pour la personne. « Rétablir » remet les demi-journées comme avant ; une confirmation signale celles modifiées depuis et permet d’en décocher.","historique"],
 ["lecteur","Se connecter et s’installer","Entre ton e-mail et ton mot de passe. Change le mot de passe provisoire dès la première fois. Tu peux aussi mettre l’app sur ton téléphone et sur le bureau de ton PC : le QR code et les étapes sont en haut de cette page. Sans connexion, elle s’ouvre mais le planning n’est pas gardé sur l’appareil, par confidentialité.",""],
 ["lecteur","S’entraîner : l’espace DEMO","Clique sur ton nom, en bas du menu, puis « Espace DEMO ». Toute l’app sur un planning d’exemple : rien n’est enregistré dans le vrai planning, et les demandes que tu y envoies ne partent chez personne. Tu peux donc tout essayer, même modifier des cases. Un bandeau rayé orange le rappelle partout ; « Quitter la démo » revient au vrai planning.",""],
 ["lecteur","La page de bienvenue","Après la connexion, Charleroi se dessine d’un seul trait : chaque bâtiment est une porte vers une partie de l’app. De gauche à droite : le Bois du Casier de Marcinelle ouvre « Ma journée » ; la Gare centrale, « Mes demandes » ; le Palais des Beaux-Arts, « Agenda » (ou « Planifier » pour un contributeur, « À régler » pour un administrateur) ; la Maison communale et son beffroi, « Chiffres » ; la Cité des Métiers de Charleroi, « L’équipe » ; la Tour Bleue (la tour de police), « Aide ». À la Cité des Métiers de Charleroi, une fenêtre allumée = une personne présente. Sous le bonjour, l’app compte les personnes au bureau (à la CDM) et en télétravail. Les fenêtres sont jaunes le matin et orange l’après-midi ; le soir, elles sont toutes bleues, car elle est fermée. Un jour férié, et dès le dernier jour ouvrable avant, la page l’annonce et la ville prend un décor de fête : sapin et neige à Noël (à partir du 15 décembre), feux d’artifice au Nouvel An… L’animation se joue à la première ouverture du jour ; « Passer » ou un clic à côté du dessin la saute. Pour revoir la ville : le logo, en haut du menu. Pour quitter l’app depuis cette page : « Déconnexion », en haut à droite (sur téléphone, l’icône avec une flèche). Pour ouvrir directement Ma journée ou Ma page : clique sur ton nom, puis « À l’ouverture ».","bienvenue"],
 ["lecteur","Ma journée","Les boutons « Que veux-tu faire ? » mènent droit au but. En dessous : où tu es et ce que tu fais, avec qui, ta semaine, ce qui arrive. Un encadré « Depuis ta dernière visite » montre les changements faits par les collègues.","majournee"],
 ["lecteur","Ma page : tes widgets","Ta page à toi : tu choisis ce que tu veux y voir. « Personnaliser » ouvre le tiroir des widgets : glisse celui que tu veux à sa place, ou touche-le pour l’ajouter. Sur la page, glisse un widget pour le déplacer (au doigt, par son titre). Les petits dessins changent sa largeur, la croix le retire, « Annuler » revient en arrière. « Modèles » propose des pages toutes faites, à arranger ensuite. « Mes raccourcis » et « Mes collègues » se règlent avec « Choisir ». Coche « Ouvrir l’app sur Ma page » pour commencer par elle. Personne d’autre ne voit ta page, et tu la retrouves sur ton ordinateur comme sur ton téléphone. Retirer un widget n’efface rien dans le planning.","mapage"],
 ["lecteur","Demander un congé, un télétravail ou un échange","« Mes demandes » : choisis ce que tu demandes, puis touche le premier et le dernier jour dans le calendrier (il montre déjà ton télétravail, tes absences, tes formations et les jours fériés). Le résumé « Ta demande » montre l’effet sur l’équipe, tes congés restants et ce qui pose problème, puis « Envoyer la demande ». La demande entre dans le planning quand elle est acceptée ; tant qu’elle est en attente, tu peux l’annuler. Ton télétravail et ton temps partiel habituels sont déjà prévus : ne demande que les changements. Pour un échange d’activité, prends le choix à part « Échange avec un collègue » : mettez-vous d’abord d’accord tous les deux.","demandes"],
 ["lecteur","Lire une case du planning","Une case = une personne, un jour, une demi-journée, jusqu’à 4 activités. La couleur donne la catégorie ; « ⌂ TAD » signale le télétravail. Une pastille en pointillé vient de l’horaire type. La petite ligne grise est l’info : salle, partenaire… Une absence affiche son motif, visible par toute l’équipe.","equipe"],
 ["lecteur","Les vues","Le menu regroupe les pages voisines, affichées en onglets en haut. L’équipe : « Aujourd’hui » (à qui transférer un appel, qui est là, avec le « Grand écran » pour l’accueil) et « Agenda » (semaine ou mois). En haut de l’agenda, choisis « Toute l’équipe », « Moi » ou « Autres agents », puis touche les prénoms à afficher. À partir de deux personnes, « Détail » et « Grille » changent la présentation. Sur téléphone, le bouton « ⋯ » contient le reste : imprimer, Outlook, Grand écran… Chiffres : Tableau de bord et Bilan.","aujourdhui"],
 ["lecteur","Changer de semaine, de mois ou d’année","Le planning ne s’arrête pas au 31 décembre : les flèches passent de décembre à janvier, et un clic sur la date ouvre le calendrier pour aller plus loin. L’app s’ouvre toujours sur aujourd’hui. Seuls les Chiffres (Tableau de bord et Bilan) se lisent par année : choisis-la en haut de la page. Un congé compte sur le solde de l’année de sa date.","equipe"],
 ["lecteur","Les heures des activités","Chaque activité reprend une heure habituelle. Les contributeurs peuvent la changer ou la vider pour un jour donné. Une activité réglée pour une seule demi-journée (EI-ORI2 le matin ; MITI et réunions l’après-midi) ne peut pas être encodée à l’autre moment. Dans les grilles, une heure n’apparaît que si elle sort de la demi-journée normale. Ce sont des heures prévues, pas un pointage.","equipe"],
 ["lecteur","Accueil ou permanence, au téléphone ou en présentiel","Quatre lignes séparées dans « À qui transférer ? » et sur le « Grand écran ». « Accueil téléphonique » : la personne qui reçoit l’appel, le plus souvent un agent support. « Permanence téléphonique » : l’agent conseiller qui prend l’appel, celui à qui le transférer. « Accueil (présentiel) » et « Permanence (présentiel) » : les personnes à la CDM pour les visiteurs. Chaque notion se compte à part : l’accueil téléphonique ne remplace pas la permanence téléphonique. Si un seul chiffre est placé entre deux lignes, avec « les deux », le besoin réunit l’accueil et la permanence en présentiel.","aujourdhui"],
 ["lecteur","Couverture des permanences","Une pastille indique s’il y a assez de monde : 2/2 assez, 1/2 sous le minimum, 0/2 personne. Dans l’agenda de l’équipe, la ligne « À couvrir » montre une coche ou le nombre de besoins non couverts.","aujourdhui"],
 ["lecteur","Recherche et affichage","« Rechercher », en haut de chaque page, propose les gestes courants et trouve un nom, un code, un lieu ou une date. Tu peux aussi poser une question : « qui est là demain ? », « qui est libre jeudi après-midi ? », « qui fait TEL lundi ? », ou écrire « congé vendredi » pour préparer ta demande. « Comment faire ? » explique la page en trois points. Clique sur ton nom, en bas du menu, pour régler la taille du texte, la densité, le thème et la page d’ouverture. Sur ordinateur seulement : Ctrl K pour chercher, ← → pour avancer ou reculer, T pour aujourd’hui, ? pour la liste.",""],
 ["lecteur","Imprimer et exporter","Agenda → bouton imprimante (sur téléphone : « ⋯ », puis « Imprimer ») : avec « Toute l’équipe », la semaine en grille, avec ou sans le motif des absences ; avec « Moi » ou « Autres agents », les personnes affichées à l’écran. Tableau de bord → « Rapport PDF ». Bilan → « Copier pour Excel », « PDF / Imprimer » ou « Rapport Excel ».","equipe"],
 ["lecteur","Ajouter mon planning dans Outlook","Bouton « Outlook » sur Ma journée ou dans l’agenda d’une personne, ou clic sur ton nom, en bas du menu, puis « Mon planning dans Outlook » : choisis la période, les jours et le moment, puis télécharge le fichier .ics et importe-le dans un calendrier séparé. Il ne se met pas à jour tout seul.","agenda"],
 ["lecteur","Comprendre les chiffres","Une activité compte pour 1. Une demi-journée d’absence vaut 0,5 jour. Taux de présence = activités ÷ (activités + absences). Dans les tableaux, touche un nombre pour voir les dates qui le composent. Chacun voit les chiffres de l’équipe et les siens ; le détail par collègue est réservé aux administrateurs.","tableau"]];
const HFAQ=[
 ["Où sont passés « Accueil · dispatch » et « Agenda par agent » ?","Tout est encore là, en deux écrans au lieu de quatre. « À qui transférer ? » est en haut d’« Aujourd’hui ». L’agenda d’une personne est dans « Agenda » : choisis « Moi », ou « Autres agents » puis les prénoms."],
 ["Où sont passés « À traiter » et « Demandes à valider » ?","Tout est réuni dans « À régler » : les demandes sont sous « Demandes de l’équipe », les réponses déjà données sous « Demandes traitées »."],
 ["Je ne trouve plus « Encoder ».","L’encodage se fait dans l’Agenda : touche « Modifier », puis « Terminé » quand tu as fini."],
 ["Que sont devenues les « familles » d’activités ?","Elles s’appellent désormais « catégories »."],
 ["Je ne peux pas modifier les cases.","Ton rôle est « Lecteur ». Demande à un administrateur si tu dois encoder."],
 ["La page reste sur « Chargement… » ou affiche « Hors ligne ».","Vérifie la connexion internet et recharge. Si cela continue, la base est peut-être en pause : préviens l’administrateur."],
 ["Dans Teams ou SharePoint, l’app ne s’affiche pas.","L’app ne s’ouvre dans un autre site que depuis Teams, SharePoint ou Microsoft 365. Sinon, un bouton l’ouvre dans un nouvel onglet."],
 ["Je ne vois pas mon anniversaire.","L’administrateur doit saisir le jour et le mois dans ta fiche et cocher « Afficher à l’équipe »."],
 ["Mon compte « n’a pas encore accès au planning ».","Aucun rôle ne lui est attribué : l’administrateur doit ajouter ton e-mail dans Paramètres → Accès à l’application."],
 ["J’ai oublié mon mot de passe.","L’administrateur te donnera un nouveau mot de passe provisoire."],
 ["Un code n’existe pas dans la liste.","Seuls les administrateurs peuvent créer un code (Paramètres → Activités, heures et catégories)."],
 ["Sur téléphone, la grille du mois est trop large.","Fais glisser le tableau, ou passe en Semaine, qui s’affiche jour par jour."]];
const HNEWS=[
 ["lecteur","L’icône de l’app suit les saisons et les fêtes : flocon en hiver, soleil en été, feu d’artifice au Nouvel An…"],
 ["lecteur","Ma page : choisis tes widgets et glisse-les où tu veux. Tu la trouves dans le menu, sous « Ma journée »."],
 ["admin","À régler : « C’est bon ainsi », quand les personnes prévues suffisent. Le besoin ne revient que si quelqu’un s’absente."],
 ["lecteur","« À qui transférer ? » sépare l’accueil téléphonique, la permanence téléphonique, l’accueil (présentiel) et la permanence (présentiel)."],
 ["lecteur","L’app sur ton téléphone et sur ton bureau : le QR code et les étapes sont juste au-dessus."],
 ["lecteur","L’équipe en deux écrans au lieu de quatre : « Aujourd’hui » (à qui transférer, qui est là) et « Agenda » (toute l’équipe, toi ou d’autres agents)."],
 ["admin","« À traiter » devient « À régler » : une décision par ligne, la réponse est déjà prête, et tout s’annule."],
 ["encodeur","La semaine proposée d’un coup : « Proposer la semaine », dans l’Agenda de l’équipe."],
 ["encodeur","Sur ordinateur, écris directement dans la grille, copie et colle, même depuis Excel."],
 ["encodeur","Écris une phrase : « Untel malade demain ». L’app prépare les remplacements, tu confirmes."],
 ["lecteur","« Rechercher » répond aux questions : « qui est là demain ? », « qui est libre jeudi ? »"],
 ["lecteur","Une page de bienvenue : la Cité des Métiers de Charleroi s’éveille."],
 ["lecteur","Menu plus court : les pages voisines sont des onglets."],
 ["lecteur","Ma journée : « Que veux-tu faire ? » mène droit au but."],
 ["lecteur","« Comment faire ? » explique chaque page en trois points."],
 ["lecteur","Des heures pour les activités."],
 ["lecteur","Les « familles » d’activités s’appellent « catégories »."],
 ["lecteur","Un « Grand écran » pour l’accueil."],
 ["encodeur","« Encoder » a rejoint l’Agenda : bouton « Modifier »."],
 ["encodeur","Combler un trou en un clic, avec des personnes proposées."],
 ["encodeur","Chaque activité indique si elle se fait à la CDM, en télétravail ou les deux."],
 ["admin","Préparer la semaine en quatre étapes."]];
/* précisions ajoutées sous certaines rubriques */
const HPLUS={
 'Ajouter mon planning dans Outlook':()=>`<ol><li>Nouvel Outlook ou Outlook sur le web : Calendrier → Ajouter un calendrier → Charger à partir d’un fichier.</li><li>Outlook classique : Fichier → Ouvrir et exporter → Importer/Exporter → fichier iCalendar → « Ouvrir en tant que nouveau calendrier ».</li></ol><p>Chaque demi-journée devient un rendez-vous, avec le code, le lieu, les infos et les heures. Les jours d’inactivité d’un temps partiel ne sont pas exportés. Si le planning change, supprime ce calendrier et importe un nouveau fichier.</p>`,
 'Lire une case du planning':()=>`<div class="ex">${legend().replace('class="legend"','class="legend" style="margin:0"')}</div><p>Touche un élément de la légende ou du résumé pour ne garder que les cases concernées ; « Effacer le filtre » revient à tout le planning.</p>`,
 'Encoder une demi-journée':()=>`<p><b>Exceptions à l’horaire type</b> : pour un TAD déplacé du jeudi au mardi, choisis le lieu CDM le jeudi et TAD le mardi. Pour un jour d’inactivité travaillé, encode simplement l’activité. « Vider la demi-journée » remet la case selon l’horaire type. Une absence se met toujours sur la première ligne.</p>`,
 'Comprendre les chiffres':()=>`<dl><dt>Planifié / dont réalisé</dt><dd>Tout ce qui est encodé sur la période / la partie qui tombe jusqu’à aujourd’hui inclus.</dd><dt>Objectif équipe</dt><dd>L’objectif annuel de la catégorie, ramené à la période (un mois = 1/12).</dd><dt>Encore … pour atteindre l’objectif</dt><dd>L’objectif moins tout ce qui est planifié, réalisé ou à venir. « Objectif couvert par le planning » : ce qui est planifié suffit. « Objectif atteint » : c’est réalisé.</dd><dt>Jours d’absence</dt><dd>Chaque demi-journée dont la première ligne est une absence compte 0,5 jour. Les week-ends, les fériés et les demi-journées vides ne comptent pas.</dd><dt>Congés pris / quota</dt><dd>Les jours encodés avec « Congé », comparés au quota annuel.</dd><dt>Inactivité (temps partiel)</dt><dd>Comptée à part : elle n’entre ni dans les absences ni dans le taux de présence.</dd></dl>`,
 'Donner un accès à un collègue':()=>`<p><b>Dans Supabase</b> : Authentication → Users → Add user → Create new user, coche « Auto Confirm User ». <b>Mot de passe oublié</b> : supprime l’utilisateur dans Supabase, puis recrée-le avec un nouveau mot de passe provisoire ; son rôle est conservé, car il est lié à son e-mail. <b>Départ</b> : « Retirer » dans la liste des accès, puis supprime son compte dans Supabase.</p>`,
 'Sauvegarde et import':()=>`<p>Supabase (version gratuite) met en pause un projet inutilisé pendant 7 jours. Si tu reçois son e-mail d’avertissement, ouvre le projet dans Supabase pour l’éviter. Un projet en pause se relance depuis le tableau de bord Supabase, sans perte de données.</p>`
};
/* ---------- Aide : l'app sur le téléphone (code à viser) et sur le bureau du PC ---------- */
const APPU='https://cdmetierscharleroi.github.io/planning-equipe-cdm/';
const APPQ='M0 0.5h7m3 0h1m1 0h1m1 0h1m1 0h6m1 0h1m2 0h7M0 1.5h1m5 0h1m2 0h3m3 0h2m5 0h1m1 0h1m1 0h1m5 0h1M0 2.5h1m1 0h3m1 0h1m1 0h2m1 0h1m2 0h2m3 0h1m1 0h2m3 0h1m1 0h3m1 0h1M0 3.5h1m1 0h3m1 0h1m1 0h2m1 0h1m5 0h1m6 0h1m1 0h1m1 0h3m1 0h1M0 4.5h1m1 0h3m1 0h1m1 0h1m2 0h2m1 0h6m3 0h1m2 0h1m1 0h3m1 0h1M0 5.5h1m5 0h1m1 0h5m1 0h1m5 0h2m2 0h1m1 0h1m5 0h1M0 6.5h7m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h7M8 7.5h2m1 0h1m4 0h1m1 0h1m1 0h4M0 8.5h1m1 0h5m2 0h1m3 0h2m2 0h1m2 0h1m1 0h2m2 0h5M3 9.5h1m1 0h1m1 0h2m1 0h2m1 0h1m2 0h1m1 0h3m2 0h1m2 0h2m1 0h2m1 0h1M0 10.5h1m2 0h1m1 0h5m3 0h6m1 0h3m2 0h2m1 0h1m1 0h1M0 11.5h3m2 0h1m3 0h2m2 0h1m2 0h1m4 0h2m5 0h3m1 0h1M3 12.5h5m1 0h3m2 0h4m4 0h1m1 0h2m1 0h3M0 13.5h1m2 0h3m1 0h3m2 0h1m2 0h1m2 0h4m1 0h1m2 0h1m2 0h1m1 0h2M0 14.5h1m3 0h5m2 0h1m1 0h1m1 0h2m4 0h2m2 0h3m3 0h1M0 15.5h4m3 0h3m1 0h1m3 0h1m5 0h2m1 0h4m1 0h2M1 16.5h1m3 0h2m2 0h1m2 0h4m1 0h1m4 0h4m1 0h2m3 0h1M2 17.5h3m3 0h2m3 0h2m1 0h1m2 0h5m2 0h2m1 0h2m1 0h1M1 18.5h1m2 0h1m1 0h3m1 0h1m4 0h1m5 0h2m4 0h2m1 0h2M0 19.5h1m8 0h2m3 0h1m1 0h1m1 0h1m2 0h2m2 0h1m1 0h5M0 20.5h1m1 0h3m1 0h5m2 0h2m2 0h1m1 0h2m1 0h4m2 0h2m1 0h1M0 21.5h1m1 0h4m3 0h2m3 0h3m1 0h6m2 0h1m5 0h1M0 22.5h1m1 0h2m1 0h2m3 0h4m3 0h2m1 0h1m3 0h1m3 0h4M0 23.5h1m1 0h2m1 0h1m3 0h4m1 0h1m1 0h1m1 0h1m2 0h1m1 0h1m1 0h2m1 0h4M0 24.5h1m3 0h1m1 0h3m1 0h3m1 0h1m2 0h1m1 0h1m2 0h7m3 0h1M8 25.5h1m1 0h1m1 0h1m4 0h6m1 0h1m3 0h1m1 0h3M0 26.5h7m2 0h2m1 0h2m1 0h2m3 0h2m1 0h2m1 0h1m1 0h1m1 0h2M0 27.5h1m5 0h1m1 0h1m1 0h2m3 0h1m3 0h1m1 0h4m3 0h3M0 28.5h1m1 0h3m1 0h1m1 0h1m1 0h3m4 0h2m3 0h1m1 0h6m2 0h1M0 29.5h1m1 0h3m1 0h1m1 0h2m4 0h2m1 0h6m1 0h2m2 0h2m1 0h2M0 30.5h1m1 0h3m1 0h1m1 0h1m1 0h3m1 0h4m2 0h1m2 0h2m1 0h2m1 0h1M0 31.5h1m5 0h1m2 0h5m2 0h1m3 0h3m2 0h2m1 0h1m1 0h1M0 32.5h7m1 0h1m1 0h2m2 0h1m2 0h1m4 0h3m1 0h2m3 0h1';
let BIP=null;
const appIci=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
/* l'icône du moment (icone.js) : le même motif dans l'onglet et dans l'app installée */
const icoNom=n=>({...FETE_ARRIVE,hiver:'l’hiver',printemps:'le printemps',ete:'l’été',automne:'l’automne'})[n]||'';
const icoDu=()=>window.CDM_ICONE?.nom(new Date())||'';
function appIco(){const n=icoDu();if(!n)return '';const i=window.CDM_ICONE.ios,ok=appIci();
  const ip=!i?'<b>iPhone</b> : elle garde son dessin d’origine. Pour la changer, ouvre l’Aide depuis l’iPhone.':'Un iPhone ne change jamais une icône tout seul. Garde celle d’origine, ou mets celle du moment : c’est à refaire à chaque saison, et l’app te le rappelle.';
  const bt=!i?'':ok?`<button type="button" class="btn sm" data-ico="copie">Copier le lien</button><span class="haj">Colle-le ensuite dans Safari.</span>`:`<a class="btn sm" href="icones/${n}.html">Mettre l’icône du moment</a>`;
  return `<div class="hai" id="hai"><img src="icones/${n}.svg" alt="" width="44" height="44"><div><h3>L’icône suit les saisons et les fêtes : en ce moment, ${icoNom(n)}</h3>${i?`<p>${ip}</p><p class="hak">${bt}</p>`:`<p><b>PC</b> : dans l’onglet, et sur l’app installée dès que tu l’ouvres. <b>Android</b> : pendant que le téléphone charge en Wi-Fi. ${ip}</p>`}</div></div>`}
/* iPhone : rappel pour qui a choisi l'icône du moment (l'app installée sait quelle icône elle porte) */
function icoRap(){const n=icoDu();let k='',z='';try{k=localStorage.getItem('cdm-icone')||'';z=localStorage.getItem('cdm-icone-non')||''}catch{}
  if(!n||!icoNom(k)||k===n||z===n||!appIci()||!window.CDM_ICONE.ios)return '';
  return `<div class="icr" role="note"><img src="icones/${n}.svg" alt="" width="40" height="40"><p>Ton icône montre encore ${icoNom(k)}. Tu peux mettre celle du moment : ${icoNom(n)}.</p><div><button type="button" class="btn sm pri" data-ico="voir">Changer l’icône</button><button type="button" class="btn sm" data-ico="non">Pas cette fois</button></div></div>`}
document.addEventListener('click',async e=>{const b=e.target.closest?.('[data-ico]');if(!b)return;const n=icoDu();
  if(b.dataset.ico==='copie'){try{await navigator.clipboard.writeText(APPU+'icones/'+n+'.html');flash('Lien copié. Colle-le dans Safari.')}catch{flash('Copie impossible ici. Le lien : '+APPU+'icones/'+n+'.html',true)}}
  else if(b.dataset.ico==='non'){try{localStorage.setItem('cdm-icone-non',n)}catch{}b.closest('.icr')?.remove()}
  else{location.hash='aide';setTimeout(()=>$('#hai')?.scrollIntoView({block:'center'}),160)}});
function appBox(){const u=navigator.userAgent,tel=/iPhone|iPad|iPod|Android/.test(u),ok=appIci();
  const qr=`<div class="haq"><svg viewBox="0 0 33 33" shape-rendering="crispEdges" role="img" aria-label="QR code qui ouvre l’app"><path fill="#fff" d="M0 0h33v33H0z"/><path stroke="#14233a" d="${APPQ}"/></svg><p>${tel?'<b>Pour un collègue</b>Montre-lui ce code : il ouvre l’app sur son téléphone.':'<b>Vise ce code</b>Ouvre l’appareil photo de ton téléphone, vise le code, puis touche le lien : l’app s’ouvre.'}</p></div>`;
  const go=`<dl class="hao"><dt>iPhone</dt><dd>Dans Safari, touche <b>Partager</b> (parfois caché sous ⋯), puis <b>Sur l’écran d’accueil</b>.</dd><dt>Android</dt><dd>Dans Chrome, touche <b>⋮</b>, puis <b>Ajouter à l’écran d’accueil</b>.</dd></dl>`;
  const bt=BIP&&!ok?`<button type="button" class="btn pri" id="appInst">${svg('<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',18)} Installer l’app sur ${tel?'ce téléphone':'cet ordinateur'}</button>`:'';
  const tl=`<div class="hat"><h3>${svg('<rect x="7" y="2" width="10" height="20" rx="2.5"/><path d="M11 18h2"/>',18)} Sur ton téléphone</h3>${tel?bt+go+qr:qr+'<p class="hap">Pour l’ouvrir ensuite d’un seul geste :</p>'+go}</div>`;
  const pc=`<div class="hab"><h3>${svg('<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',18)} Sur le bureau de ton PC</h3>${tel?'':bt}<ol><li>Ouvre l’app dans <b>Edge</b> ou <b>Chrome</b>.</li><li>Tout à droite de l’adresse, clique sur l’icône d’installation, puis sur <b>Installer</b>.<span class="hadr" aria-hidden="true"><i>${svg('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',13)}</i><span>cdmetierscharleroi.github.io</span><em>${svg('<path d="M12 4H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-3M8 21h8M17 3v7M14 7.5l3 3 3-3"/>',17)}</em></span></li><li>Si la question s’affiche, coche le <b>raccourci sur le bureau</b>.</li></ol><p class="hax"><b>L’installation est bloquée ?</b> Copie l’adresse. Sur le bureau de Windows, clic droit : <b>Nouveau</b>, <b>Raccourci</b>, puis colle l’adresse.</p><button type="button" class="btn sm" id="appCopy">${svg('<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/>',16)} Copier l’adresse</button></div>`;
  return `<div class="happ" id="happ" role="region" aria-labelledby="happT"><h2 id="happT">L’app sur ton téléphone et sur ton bureau</h2><p class="muted">La même app et le même compte, partout.</p>${ok?`<p class="haok">${svg('<path d="M20 6L9 17l-5-5"/>',16)} Ici, tu utilises déjà l’app installée.</p>`:''}<div class="hac">${tl}${pc}</div>${appIco()}</div>`}
function appRe(){const h=$('#happ');if(h&&route==='aide')h.outerHTML=appBox()}
addEventListener('beforeinstallprompt',e=>{e.preventDefault();BIP=e;appRe()});
addEventListener('appinstalled',()=>{BIP=null;appRe();flash('L’app est installée.')});
document.addEventListener('click',async e=>{
  if(e.target.closest?.('#appCopy')){try{await navigator.clipboard.writeText(APPU);flash('Adresse copiée.')}catch{flash('Copie impossible ici. L’adresse : '+APPU,true)}return}
  if(e.target.closest?.('#appInst')&&BIP){const b=BIP;BIP=null;try{await b.prompt();await b.userChoice}catch{}appRe()}});
function appVoir(){const f=()=>setTimeout(()=>$('#happ')?.scrollIntoView({block:'start'}),60);if(route==='aide')f();else{location.hash='aide';setTimeout(f,120)}}
V.aide=()=>{
  const r=ui.hr||me.view||me.role||'lecteur',LV={lecteur:0,encodeur:1,admin:2},lvl=LV[r];
  const it=(ti,tx,to,k)=>`<details class="hsec"${k?` data-hk="${k}"`:''}><summary><h3>${esc(ti)}</h3><span class="hchev" aria-hidden="true">${svg(IC.down,18)}</span></summary><div class="hsb"><p>${esc(tx)}</p>${HPLUS[ti]?HPLUS[ti]():''}${to&&visR(to)?`<a class="btn sm" href="#${to}">Voir l’écran</a>`:''}</div></details>`;
  const grp=(k,t)=>`<div class="hgrp r-${k}"><h2 class="hgt2">${t}</h2><div class="hcol">${HART.filter(x=>x[0]===k).map(x=>it(x[1],x[2],x[3])).join('')}</div></div>`;
  let nw=true;try{nw=localStorage.getItem('cdm-news2')!=='0'}catch{}
  const h=`<div class="help hv2" style="--hc:${TAGC[r]}">
  <div class="hro"><div class="grp" role="group" aria-label="Aide pour le rôle">${Object.keys(LV).map(k=>`<button type="button" class="btn${k===r?' pri':''}" data-hr="${k}" aria-pressed="${k===r}"><i style="background:${TAGC[k]}"></i>${k==='admin'?'Administrateur':RLN[k]}${k===me.role?'<small> · ton rôle</small>':''}</button>`).join('')}</div><span class="muted">${{lecteur:'Consulter le planning.',encodeur:'Encoder et remplacer, plus tout ce que voient les lecteurs.',admin:'Paramétrer, gérer les accès et les sauvegardes, et tout le reste.'}[r]}</span></div>
  ${vidBox(r,lvl)}
  ${appBox()}
  <details class="hnews" id="hNews" ${nw?'open':''}><summary><h2>Ce qui change avec la nouvelle version</h2><span class="hchev" aria-hidden="true">${svg(IC.down,18)}</span></summary><ul>${HNEWS.filter(x=>LV[x[0]]<=lvl).map(x=>`<li>${esc(x[1]).replace(/« /g,'« ').replace(/ ([»:?!])/g,' $1')}</li>`).join('')}</ul></details>
  <div class="htools"><input type="search" id="hQ" placeholder="Chercher dans l’aide (ex. Outlook, congé, mot de passe…)" aria-label="Chercher dans l’aide" autocomplete="off"><button type="button" class="btn sm" id="hOpen">Tout déplier</button><button type="button" class="btn sm" id="hClose">Tout replier</button></div><p id="hNone" class="muted" hidden>Aucune rubrique ne correspond à ta recherche.</p>
  ${lvl===2?grp('admin','Propre aux administrateurs'):''}${lvl>=1?grp('encodeur',lvl===2?'Commun aux contributeurs et aux administrateurs':'Pour les contributeurs'):''}${grp('lecteur','Pour tout le monde')}
  <div class="hgrp hfaq"><h2 class="hgt2">Questions fréquentes</h2><div class="hcol">${HFAQ.map(x=>it(x[0],x[1])).join('')}</div></div></div>`;
  return h};
/* liste « À vérifier » : reste dans la fenêtre, même quand le bouton est à droite */
document.addEventListener('toggle',e=>{const u=e.target.matches?.('.eqo .pzal')&&e.target.open&&e.target.querySelector('ul');if(!u)return;u.style.left='0px';const d=u.getBoundingClientRect().right-document.documentElement.clientWidth+12;if(d>0)u.style.left=-d+'px'},true);
document.addEventListener('toggle',e=>{if(e.target.id==='hNews')try{localStorage.setItem('cdm-news2',e.target.open?'1':'0')}catch{}},true);

/* ---------- « Comment faire ? » : trois gestes par écran ---------- */
const HOWTO={
 mapage:['« Personnaliser », puis glisse un widget du tiroir à la place voulue, ou touche-le pour l’ajouter.','Glisse un widget de ta page pour le déplacer. Les petits dessins changent sa largeur, la croix le retire.','« Terminé » : ta page est enregistrée, et tu la retrouves sur tes autres appareils.'],
 majournee:[['Écris ce qui change, ou choisis un bouton sous « Que veux-tu faire ? ».','Pose ta question, ou choisis un bouton sous « Que veux-tu faire ? ».'],'Les cartes « Matin » et « Après-midi » disent ce que tu fais et avec qui.','Touche un jour de « Ma semaine » pour le voir en détail.'],
 aujourdhui:[['En haut, à qui transférer : « Permanence téléphonique » pour un appel, les lignes « présentiel » pour un visiteur. Il manque quelqu’un ? « Choisir quelqu’un ».','En haut, à qui transférer : « Permanence téléphonique » pour un appel, les lignes « présentiel » pour un visiteur.'],['En dessous, qui est là, matin et après-midi : touche une case pour la modifier.','En dessous, qui est là, matin et après-midi : touche une case pour le détail.'],'« Absents », « En télétravail »… : touche pour ne voir que ces personnes.'],
 equipe:[['« Proposer la semaine » remplit les cases vides en pointillé : tu gardes ce que tu veux.','La ligne « À couvrir » montre ce qui manque, demi-journée par demi-journée.'],['La ligne « À couvrir » montre ce qui manque. Touche un chiffre pour ajouter quelqu’un.','Touche une case pour voir le détail.'],['Pour changer le planning : « Modifier ». Rien ne change avant.','« Moi » montre ton agenda, « Autres agents » celui des collègues que tu choisis.']],
 encoder:['Sur ordinateur, clique sur une case et écris : « tel », « cong »… Ctrl C et Ctrl V marchent aussi, même avec Excel.','Ou choisis une activité, puis touche les cases à remplir. Une erreur ? « Annuler ».','Fini ? « Terminé ». Tout est enregistré immédiatement.'],
 agenda:['Touche « Autres agents », puis les prénoms à afficher : une ou plusieurs personnes.','« Moi », ou un nouveau clic sur « Autres agents », remet ton agenda seul.','« Toute l’équipe » revient à la grille complète ; « Outlook » met ce planning dans ton agenda.'],
 demandes:['Choisis ce que tu demandes.','Touche le premier et le dernier jour dans le calendrier.','Vérifie le résumé « Ta demande », puis « Envoyer la demande ». La réponse s’affiche dans « Mes demandes envoyées ».'],
 remplacements:['Touche la personne absente et le motif, puis le ou les jours dans le calendrier : ses activités y sont affichées.','Vérifie les remplaçants proposés : un clic suffit pour en changer.','« Enregistrer l’absence », puis préviens les collègues concernés.'],
 planif:['Ajoute ce qu’il faut planifier.','« Proposer un planning » : rien n’est encore écrit.','Garde ce qui te convient, puis inscris-le.'],
 historique:['Chaque changement : qui, quand, avant et après.',['« Rétablir » annule un changement, « Prévenir » prépare un message.','Filtre par agent, par personne ou par période.'],['Coche plusieurs lignes pour les annuler d’un coup.','Le plus récent est en haut.']],
 atraiter:['Une ligne = une décision, avec la réponse déjà prête : « Confier » ou « Accepter » suffit.','Une hésitation ? « Autre » ou « Voir ». Les personnes prévues suffisent ? « C’est bon ainsi ». Une erreur ? « Annuler », plus bas.','À la fin, « Prévenir » prépare un message par collègue.'],
 tableau:['Choisis la période et les personnes.','Les chiffres se recalculent tout seuls.','Touche un nombre dans un tableau : ses dates s’affichent.'],
 bilan:['Choisis la période, le contenu et les personnes.','Touche une ligne pour voir le détail mois par mois.','Exporte avec les boutons au-dessus du tableau.'],
 parametres:['Touche une rubrique pour l’ouvrir.','Rien n’est appliqué avant « Enregistrer les paramètres » (sauf les accès).','Pense à la sauvegarde avant un gros changement.'],
 aide:['Choisis ton rôle en haut.','Cherche un mot : « congé », « Outlook »…','Ta formation en vidéo et ton guide à imprimer sont en haut de la page.']
};
function howOpen(){const L=(HOWTO[route]||HOWTO.majournee).map(x=>Array.isArray(x)?x[canW?0:1]:x),t=route==='encoder'?'Modifier le planning':route==='equipe'||route==='agenda'?agTit():(ROUTES.find(x=>x[0]===route)||['',''])[1];
  dlg('howDlg','Comment faire ?',`<p class="hwt">${esc(t)}</p><ol class="hw3">${L.map((x,i)=>`<li><b aria-hidden="true">${i+1}</b><span>${esc(x)}</span></li>`).join('')}</ol><div class="mdf hwf">${matchMedia('(hover:hover)').matches?'<button type="button" class="btn" data-how="keys">Raccourcis clavier</button>':''}<button type="button" class="btn" data-how="tour">Visite guidée</button><button type="button" class="btn" data-how="aide">Toute l’aide</button><button type="button" class="btn pri" data-mdx>C’est compris</button></div>`,480)}
$('#howBtn').addEventListener('click',()=>{if(cfg&&loggedIn)howOpen()});
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-how]');if(!b)return;$('#howDlg').close();const k=b.dataset.how;if(k==='keys')$('#kbDlg').showModal();else if(k==='tour')tourOpen();else location.hash='aide'});
/* gestes courants proposés par « Rechercher » : titre, mots-clés, page ou action, visible si */
const QACT=[
 ['Demander un congé ou une absence','conge absence demander recup teletravail vacances dispense formation maladie',()=>{location.hash='demandes'},()=>visR('demandes'),IC.calplus],
 ['Quelqu’un est absent : le remplacer','remplacer remplacement malade maladie absent',()=>{location.hash='remplacements'},()=>canW,IC.swap],
 ['Modifier le planning','modifier encoder encodage pinceau planning copier semaine repetitif',()=>{location.hash='encoder'},()=>canW,ICO.encoder],
 ['Tout ce qu’il y a à régler','regler decider decision traiter a faire',()=>{location.hash='atraiter'},()=>canA,IC.check],
 ['Laisser l’app proposer la semaine','proposer semaine proposition automatique remplir',()=>semOpen(addD(monday(TODAY),7)),()=>canW,ICO.equipe],
 ['Combler les trous du planning','trous combler manque couvrir besoins',()=>{GL.quinze=gapList();gapOpen(GL.quinze[0],GL.quinze)},()=>canW&&covKeys().length,IC.alert],
 ['Préparer la semaine prochaine','preparer semaine prochaine publier publication copier',()=>prepOpen(),()=>canA,IC.cal],
 ['Répondre aux demandes','valider demandes accepter refuser',()=>{location.hash='validation'},()=>isVal(),IC.check],
 ['Voir qui est là aujourd’hui','qui present aujourd hui equipe accueil',()=>{ui.day=defDay();ui.af='';location.hash='aujourdhui';render(true)},()=>true,ICO.aujourdhui],
 ['À qui transférer un appel','transferer appel telephone telephonique visiteur dispatch accueil permanence presentiel',()=>{ui.day=defDay();ui.af='';location.hash='aujourdhui';render(true);scrollTo(0,0)},()=>true,ICO.accueil],
 ['Voir mon agenda','mon agenda par agent semaine mois',()=>{ui.ag.id=agxMoi();if(route==='agenda')render(true);else location.hash='agenda'},()=>!!agxMoi(),ICO.agenda],
 ['Voir l’agenda d’un ou plusieurs collègues','agenda par agent collegue autres personnes comparer',()=>{agState();ui.ag.ch=true;if(route==='agenda')render(true);else location.hash='agenda'},()=>true,ICO.agenda],
 ['Mettre l’app sur mon téléphone ou mon bureau','installer installation telephone portable gsm smartphone iphone android qr code bureau raccourci icone ordinateur pc application',()=>appVoir(),()=>true,'<rect x="7" y="2" width="10" height="20" rx="2.5"/><path d="M11 18h2"/>'],
 ['Grand écran pour l’accueil','grand ecran accueil television salle dispatch',()=>{location.hash='ecran'},()=>true,ICO.accueil]];
V.aide.ctl=()=>'';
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
addEventListener('beforeprint',()=>{HLP.all=true;document.querySelectorAll('.hsec').forEach(d=>{d.hidden=false;d.open=true})});
document.addEventListener('click',e=>{const b=e.target.closest('[data-hr]');if(b){ui.hr=b.dataset.hr;body()}});
function linkAct(t){
  if(t.dataset.af!==undefined){ui.af=ui.af===t.dataset.af?'':t.dataset.af;return body()}
  if(t.dataset.tf!==undefined){ui.tb.f=ui.tb.f===t.dataset.tf?'':t.dataset.tf;body();return}
  if(t.dataset.tag!==undefined){const id=t.dataset.tag;if(!canA&&id!=='*'&&id!==myAgent()?.id)return;ui.tb.ags=id==='*'||(ui.tb.ags.length===1&&ui.tb.ags[0]===id)?[]:[id];render(true);return}
  if(t.dataset.fam!==undefined){ui.tb.fam=t.dataset.fam;ui.tb.v='code';ui.tb.f='';body();return}
  if(t.dataset.day){document.getElementById('dzDlg')?.close();ui.day=t.dataset.day;ui.af='';location.hash='aujourdhui';render(true)}
}
document.addEventListener('click',e=>{const t=e.target.closest('[data-af],[data-tf],[data-tag],[data-fam],[data-day]');if(!t||t.matches('tr')&&(dzCase(e)||t.matches('table.ta [data-tag]')&&!e.target.closest('.tcc')))return;linkAct(t)});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches?.('tr.rk')){e.preventDefault();linkAct(e.target)}});

/* ---------- page de bienvenue : Charleroi d'un seul trait ; une fenêtre allumée = une personne présente ---------- */
const CT={ouverte:false,calme:false,intro:false,t:0};
const ctMoment=()=>{const d=new Date(),h=d.getHours()+d.getMinutes()/60;return h<6||h>=17?'soir':h<12.75?'matin':'midi'};
const ctCalme=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
/* sur place : une activité encodée, à la Cité des Métiers, sans absence */
const surPlace=(a,s,dj)=>{const e=eff(a.id,s,dj);return !e.ab&&!e.pI&&e.x.length>0&&String(e.lieu||'').trim().toUpperCase()==='CDM'};
/* en télétravail : la même règle que dans « Aujourd’hui » */
const enTad=(a,s,dj)=>{const e=eff(a.id,s,dj);return !e.ab&&!e.pI&&String(e.lieu||'').trim().toUpperCase()==='TAD'};
/* une fenêtre par collègue : trois étages de cinq travées, divisées quand l'équipe est plus grande */
function ctVitres(n){const {x:X,y:Y}=window.CITE_DESSIN.baies,C=X.length-1,k=Math.max(1,Math.ceil(n/(C*Y.length))),o=[],f=v=>v.toFixed(1);
  for(const [h,b] of Y)for(let i=0;i<C;i++){const g=X[i]+2.6,l=(X[i+1]-2.6-g-(k-1)*3)/k;for(let j=0;j<k;j++){const a=g+j*(l+3);o.push(`<path class="w" d="M${f(a)} ${h+2.6}H${f(a+l)}V${b-2.6}H${f(a)}Z"/>`)}}
  return o.join('')}
function ctFetes(){const s=TODAY,L=[],nx=nextWork(s,1),q=d=>d===addD(s,1)?'Demain':capF(fmt(d,{weekday:'long'}));if(!cfg)return L;
  const f=d=>agAt(d).filter(o=>bdOn(o,d)).map(o=>String(o.nom).split(/\s+/)[0]).join(' et ');
  const a=f(s),b=f(nx);if(a)L.push('Aujourd’hui, on fête '+a);if(b)L.push(q(nx)+', on fête '+b);
  for(const x of rpDue(s))L.push(rpTxt(x));return L.slice(0,2)}
/* jour de fête : [nom affiché, vœu, décor]. La date d'abord (Pâques est calculé), puis le libellé du jour férié encodé dans les Paramètres */
const FETES={nouvelan:['Nouvel An','Bonne année {an} !'],paques:['Lundi de Pâques','Joyeuses Pâques !'],mai:['Fête du Travail','Bon 1er mai !'],ascension:['Ascension','Bon jeudi de l’Ascension !'],pentecote:['Lundi de Pentecôte','Bon lundi de Pentecôte !'],nationale:['Fête nationale','Bonne fête nationale !'],ete:['Assomption','Bon 15 août !'],federation:['Fête de la Fédération Wallonie-Bruxelles','Bonne fête !'],toussaint:['Toussaint',''],armistice:['Armistice','Jour de mémoire'],noel:['Noël','Joyeux Noël !']};
const FETE_J={'01-01':'nouvelan','05-01':'mai','07-21':'nationale','08-15':'ete','11-01':'toussaint','11-11':'armistice','12-25':'noel'};
const FETE_L=[[/no[ëe]l/i,'noel'],[/nouvel\s*an|jour de l.an/i,'nouvelan'],[/p[âa]ques/i,'paques'],[/1er mai|f[êe]te du travail/i,'mai'],[/ascension/i,'ascension'],[/pentec[ôo]te/i,'pentecote'],[/f[êe]te nationale|21 juillet/i,'nationale'],[/assomption|15 ao[ûu]t/i,'ete'],[/toussaint/i,'toussaint'],[/armistice|11 novembre/i,'armistice'],[/f[ée]d[ée]ration|wallonie|communaut[ée] fran[çc]aise|27 septembre/i,'federation']];
function easter(y){const a=y%19,b=y/100|0,c=y%100,d=b>>2,e=b%4,g=(8*b+13)/25|0,h=(19*a+b-d-g+15)%30,i=c>>2,k=c%4,l=(32+2*e+2*i-h-k)%7,m=(a+11*h+22*l)/451|0,n=h+l-7*m+114;return y+'-'+String(n/31|0).padStart(2,'0')+'-'+String(n%31+1).padStart(2,'0')}
const FETE_ARRIVE={nouvelan:'le Nouvel An',paques:'Pâques',mai:'le 1er mai',ascension:'l’Ascension',pentecote:'la Pentecôte',nationale:'la fête nationale',ete:'le 15 août',federation:'la fête de la Fédération',toussaint:'la Toussaint',armistice:'l’Armistice',noel:'Noël'};
const FIN_ANNEE='Joyeuses fêtes !';
/* la fête d'une date précise, sans tenir compte des simples fermetures */
function feteDu(s){const p=easter(+s.slice(0,4)),mob={[p]:'paques',[addD(p,1)]:'paques',[addD(p,39)]:'ascension',[addD(p,49)]:'pentecote',[addD(p,50)]:'pentecote'};
  return FETE_J[s.slice(5)]||mob[s]||(FER[s]&&s.slice(5)==='09-27'?'federation':'')}
/* un peu avant : dès le dernier jour ouvrable qui précède la fête ; à partir du 15 décembre pour Noël, jusqu'au Nouvel An */
function feteAvant(s){const n=nextWork(s,1),md=s.slice(5);
  for(let f=addD(s,1),i=0;i<10&&f<=n;i++,f=addD(f,1)){const k=feteDu(f);if(!k)continue;if(k==='noel')break;
    return {k,annee:f.slice(0,4),nom:'',voeu:k==='nouvelan'?'Bonne fin d’année !':(f===addD(s,1)?'Demain':capF(fmt(f,{weekday:'long'})))+', c’est '+FETE_ARRIVE[k]}}
  if(md<'12-15')return null;const j=25-+md.slice(3);return {k:'noel',annee:s.slice(0,4),nom:j>1?`Noël dans\u00a0${j}\u00a0jours`:j===1?'Noël, c’est demain':'',voeu:FIN_ANNEE}}
function ctFete(s){const lib=String(FER[s]||'').trim(),vrai=feteDu(s),p=easter(+s.slice(0,4));
  if(vrai){const F=FETES[vrai];return {k:vrai,annee:s.slice(0,4),nom:lib||(s===p?'Pâques':s===addD(p,49)?'Pentecôte':F[0]),voeu:s===addD(p,49)?'Bonne Pentecôte !':F[1].replace('{an}',s.slice(0,4))}}
  const av=feteAvant(s);if(!lib)return av;
  const k=FETE_L.find(x=>x[0].test(lib))?.[1]||'';return {k:k||av?.k||'',annee:av?.annee||s.slice(0,4),nom:lib,voeu:k?'':av?.voeu||''}}
function ctDecor(F){const C=$('#cite'),petit=matchMedia('(max-width:760px)').matches,sig=(F?.k||'')+(F?.k==='nouvelan'?F.annee:'')+(petit?'·p':'');if(C.dataset.fete===sig)return;C.dataset.fete=sig;
  C.querySelectorAll('.tombe,.fete').forEach(e=>e.remove());const D=F?.k&&window.CITE_FETE?.(F.k,{petit,annee:F.annee});if(!D)return;
  C.insertAdjacentHTML('afterbegin',D.fond);C.querySelector('.dessin svg')?.insertAdjacentHTML('beforeend',`<g class="fete">${D.scene}</g>`)}
/* ce qui tombe s'arrête au pied des bâtiments */
function ctSol(){const C=$('#cite'),t=C.querySelector('.tombe'),d=C.querySelector('.dessin');if(t&&d)t.style.setProperty('--sol',Math.round(d.getBoundingClientRect().bottom-C.getBoundingClientRect().top)+'px')}
addEventListener('resize',()=>{if(CT.ouverte){ctDecor(ctFete(TODAY));ctSol()}});
/* ---------- la phrase d'accueil parle à la personne : sa journée, ses visites, le calendrier ; {n} = son prénom ----------
   L'humour reste léger, et jamais sur une absence autre qu'un congé ou une récup : dans ce cas, la phrase reste simplement gentille. */
const MOT={matin:['Un café et c’est parti, {n} ?','On s’y met, {n} ?','Belle journée en vue, {n}','Quoi de neuf, {n} ?','Le café d’abord, {n} ?'],midi:['On continue, {n} ?','Un deuxième café, {n} ?','Tout roule, {n} ?','Plus que l’après-midi, {n} !'],repas:['Bon appétit, {n} !','C’est l’heure de la pause, {n} !'],
  soir:['Belle fin de journée, {n}','Un dernier coup d’œil, {n} ?','La journée a été bonne, {n} ?'],tard:['Encore là, {n} ?','Le planning ne va pas s’envoler, {n}','Il se fait tard, {n}…'],nuit:['Même le café dort encore, {n}','Déjà debout, {n} ?'],
  re:['Te revoilà, {n} !','Encore toi, {n} ? Tant mieux !','Rebonjour, {n}','On ne se quitte plus, {n}'],lundi:['Bonne semaine, {n}','C’est reparti pour une semaine, {n} !','Lundi, {n}… double café ?'],mercredi:['Déjà mi-chemin, {n} !'],vendredi:['C’est vendredi, {n} !','Le week-end se rapproche, {n}'],
  ferie:['Le planning peut attendre, {n}','Même un jour férié, {n} ?'],sobre:['Ça fait plaisir de te voir, {n}']};
/* clin d'œil à une date (mois-jour) */
const MOT_J={'02-02':'C’est la Chandeleur, {n} : des crêpes ?','02-29':'Un 29 février, {n} : ça se fête !','03-20':'C’est le printemps, {n} !','04-01':'Promis, {n} : ton planning est vrai','06-21':'C’est l’été, {n} !','09-23':'C’est l’automne, {n}','10-31':'Même pas peur du planning, {n} ?','12-06':'Saint-Nicolas est passé, {n} ?','12-22':'C’est l’hiver, {n} : gants et café'};
const MOT_F={nouvelan:['Première page de {an}, {n}'],paques:['As-tu trouvé tous les œufs, {n} ?'],mai:['Fête du Travail, {n}… donc repos !'],noel:['Le père Noël est bien passé, {n} ?']};
/* 'c' = congé ou récup, 'x' = toute autre absence, 'i' = jour non presté, '' = au travail */
function ctEtat(a,s,dj){const e=eff(a.id,s,dj);return e.cg||e.ab&&/^(conges?|recup\w*)( (annuels?|legal|legaux|payes?))?$/.test(norm(e.x[0]?.code||'').trim())?'c':e.ab&&e.x.length?'x':e.pI?'i':''}
const ctJour=(a,s)=>{const m=ctEtat(a,s,'M'),p=ctEtat(a,s,'A');return !m||!p?'':m==='x'||p==='x'?'x':m==='c'||p==='c'?'c':'i'};
/* combien de jours ouvrables d'absence juste avant aujourd'hui ; les jours non prestés ne comptent pas */
function ctRetour(a){let n=0,c=true;for(let d=nextWork(TODAY,-1),g=0;g++<40;d=nextWork(d,-1)){const e=ctJour(a,d);if(!e)break;if(e==='i')continue;n++;if(e!=='c')c=false}return n<3?'':c?'c':'x'}
/* v = visite précédente, n = combientième visite du jour, neuf = jamais venu sur cet appareil. [les phrases du moment fort, les autres avec leur poids] */
function ctMots({m,h,ouvre,F,a,v,n,neuf}){const j=pd(TODAY).getDay(),md=TODAY.slice(5),an=TODAY.slice(0,4),fete=feteDu(TODAY),G=[],add=(p,L)=>G.push([p,L]),we=j===0||j===6,nx=nextWork(TODAY,1),dj=m==='midi'?'A':'M',q=dj==='A'?'cet après-midi':'ce matin',voeu=/!$/.test(F?.voeu||'')?F.voeu.replace(/\s*!$/,'')+', {n} !':'';
  const su=!!(ready&&cfg&&a),e0=su?ctEtat(a,TODAY,m==='soir'?'A':dj):'',jour=su?ctJour(a,TODAY):'',nais=su&&a.annivOk!==false&&a.anniv&&!hpAg(a,TODAY)?an+'-'+a.anniv:'';let fort=null;const f=(c,...L)=>{if(c&&!fort)fort=L};
  f(nais===TODAY,'Joyeux anniversaire, {n} !');f(su&&bdOn(a,TODAY),'Joyeux anniversaire en avance, {n} !');if(nais===TODAY)add(6,['C’est toujours ta journée, {n} !','Il reste du gâteau, {n} ?']);
  /* Toussaint, Armistice : rien de léger */
  if(fete==='toussaint'||fete==='armistice'){f(true,'Jour férié aujourd’hui, {n}');if(!G.length)add(1,[...MOT.sobre,'Jour férié aujourd’hui, {n}']);return [fort,G]}
  if(fete){f(voeu,voeu);if(!ouvre)add(4,[...MOT.ferie,...(MOT_F[fete]||[]).map(x=>x.replace('{an}',an))])}
  if(jour==='x'||jour==='i'||su&&['M','A'].some(d=>ctEtat(a,TODAY,d)==='x')){f(!fete,...MOT.sobre);if(!G.length)add(1,MOT.sobre);return [fort,G]}
  f(md<='01-15'&&v&&v<an+'-01-01','Bonne année, {n} !');
  if(jour==='c'){const L=['Le planning tiendra sans toi, {n}','Psst, {n} : tu es en congé !','Et ce congé, {n} ?'];f(true,...L);add(6,L);return [fort,G]}
  f(neuf&&su&&a.du&&a.du<=TODAY&&a.du>=addD(TODAY,-21),'Bienvenue dans l’équipe, {n} !');f(neuf,'Bienvenue, {n} !');
  const ret=su&&ouvre?ctRetour(a):'';f(ret,'Ça fait plaisir de te revoir, {n}',...(ret==='c'?['Déjà de retour, {n} ?']:[]));f(v&&v<=addD(TODAY,-10),'Ça faisait longtemps, {n} !','Tu as manqué au planning, {n}');
  if(su&&ouvre&&ctJour(a,nx)==='c'){const t=(nx===addD(TODAY,1)?'Demain':capF(fmt(nx,{weekday:'long'})))+', c’est congé, {n} !';f(true,t);add(4,[t,'Dernière ligne droite, {n} !'])}
  if(MOT_J[md]){f(true,MOT_J[md]);add(3,[MOT_J[md]])}
  if(n>1)add(3,MOT.re);if(!fete&&voeu)add(2,[voeu]);
  if(h<6){add(6,MOT.nuit);return [fort,G]}
  if(!ouvre){if(!fete)add(5,we?m==='soir'&&j===0?['Bonne fin de week-end, {n}',...(nx===addD(TODAY,1)?['Demain, on s’y remet, {n} ?']:[])]:['Bon week-end, {n}',`Un ${fmt(TODAY,{weekday:'long'})}, {n} ? Quelle motivation !`,'Le planning aussi se repose, {n}']:['C’est fermé, {n} : profites-en !']);return [fort,G]}
  if(m==='soir'){add(5,nx>addD(TODAY,1)&&j===5?['Bon week-end, {n} !','Vive le week-end, {n} !']:h>=20?MOT.tard:MOT.soir);return [fort,G]}
  /* la journée elle-même */
  if(su&&e0==='c')add(8,['À toi le congé, {n} !']);
  else if(su){const e=eff(a.id,TODAY,dj),t=e.x.map(x=>norm((info(x.code)?.fam||'')+' '+(info(x.code)?.lib||x.code))),a1=r=>t.some(x=>r.test(x)),nb=e.x.length+eff(a.id,TODAY,dj==='M'?'A':'M').x.length,tad=enTad(a,TODAY,dj);
    if(dj==='M'&&ctEtat(a,TODAY,'A')==='c')add(8,['Une matinée, et c’est congé, {n} !']);
    if(tad)add(5,['Bon télétravail, {n}','En pantoufles, {n} ?','Le café est meilleur chez toi, {n} ?']);
    if(nb>=5)add(4,['Grosse journée, {n} : on respire !']);
    if(a1(/reunion/))add(4,[`Réunion ${q}, {n} : des biscuits ?`]);else if(a1(/telephon/))add(4,['Le téléphone n’attend que toi, {n}']);else if(a1(/permanence|accueil/))add(4,[tad?'Bonne permanence, {n}':'Un sourire à l’accueil, {n} !']);
    else if(a1(/atelier|seance|collecti/))add(4,['Place au groupe, {n} !',`Ton public t’attend, {n}`]);else if(a1(/entretien/))add(4,[`Bons entretiens, {n}`,'Oreilles grandes ouvertes, {n} ?']);else if(a1(/^formation/))add(4,['Bonne formation, {n}']);else if(t.length&&e.x.every(x=>isBO(x.code)))add(4,['Back-office, {n} : au calme… en théorie']);
    const la=agAt(TODAY).filter(o=>surPlace(o,TODAY,dj));if(la.length===1&&la[0].id===a.id)add(4,['Le bureau est à toi, {n} !']);
    if(agAt(TODAY).some(o=>o.id!==a.id&&bdOn(o,TODAY)))add(5,['Il y a du gâteau dans l’air, {n}'])}
  if(ready&&canA&&nPend())add(1.5,['On t’attendait pour trancher, {n}','Un café, puis les décisions, {n} ?']);
  if(j===1&&m==='matin')add(4,MOT.lundi);if(j===3)add(1,MOT.mercredi);if(j===5)add(3,MOT.vendredi);
  if(h>=11.8&&h<13.3)add(5,MOT.repas);add(G.length?1:3,MOT[m]);return [fort,G]}
/* ce que cet appareil retient, par personne : jour de la dernière visite, visites du jour, empreinte des dernières phrases */
function ctVisite(id){const t=Date.now();let J={};try{J=JSON.parse(localStorage.getItem('cdm-accueil')||'{}')||{}}catch{}const x=J[id]||{},neuf=!x.j&&!CT.vu;
  if(x.j!==TODAY)Object.assign(x,{v:x.j||CT.vu||'',j:TODAY,n:1,neuf});else if(t-(x.t||0)>12e5)x.n++;x.t=t;J[id]=x;return {id,x,garde(){try{localStorage.setItem('cdm-accueil',JSON.stringify(J))}catch{}}}}
/* une phrase par ouverture (et par moment de la journée) : elle ne change pas sous les yeux, et évite les dernières déjà lues */
function ctPhrase(m,ouvre,F,a){const cle=[TODAY,m,ouvre].join(),id=a?.id||'x';if(CT.dit?.cle===cle)return CT.dit.p;
  const d=new Date(),M=CT.mem?.id===id?CT.mem:CT.mem=ctVisite(id),{x}=M,[fort,G]=ctMots({m,h:d.getHours()+d.getMinutes()/60,ouvre,F,a,v:x.v,n:x.n,neuf:!!x.neuf}),sig=s=>{let h=0;for(const c of s)h=h*31+c.charCodeAt(0)|0;return h},vus=x.p||[],hasard=L=>L[Math.floor(Math.random()*L.length)];let p='';
  if(fort&&x.n===1)p=hasard(fort);
  else{const N=G.map(([w,L])=>[w,L.filter(s=>!vus.includes(sig(s)))]).filter(g=>g[1].length),R=N.length?N:G;let r=Math.random()*R.reduce((s,g)=>s+g[0],0);p=hasard((R.find(g=>(r-=g[0])<0)||R[0])[1])}
  x.p=[sig(p),...vus.filter(k=>k!==sig(p))].slice(0,6);M.garde();CT.dit={cle,p};return p}
function citeOpen(){const C=$('#cite');document.body.classList.remove('boot');
  if(CT.ouverte)return citeMaj();CT.ouverte=true;
  const D=window.CITE_DESSIN||{zones:{},scene:'',allume:3.4},porte=k=>{const z=D.zones[k]||[0,15,0];return `<a class="porte p-${k}" data-ctp="${k}" style="left:${z[0]}%;width:${z[1]}%" hidden><span class="enseigne" style="animation-delay:${z[2]}s"><b></b><span></span></span></a>`};
  C.innerHTML=`<header class="haut"><span class="marque"><img src="${$('.sbrand img').src}" alt="La Cité des Métiers de Charleroi"><span>Planning<br>d’équipe</span></span>
   <button type="button" class="bouton" id="ctMv" ${ctCalme()?'hidden':''}></button><button type="button" class="bouton" id="ctOut" title="Déconnexion" aria-label="Déconnexion">${svg('<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',16)}<span>Déconnexion</span></button><a class="bouton plein" id="ctGo" href="#majournee"><span><span class="ctlg2">Aller à </span>Ma journée</span> ${svg(IC.right,16)}</a></header>
   <div class="accroche"><p class="sur" id="ctD"></p><h1 tabindex="-1"><span id="ctS"></span><b id="ctN"></b><span id="ctE"></span></h1><p class="voeu" id="ctV" hidden></p><p class="moment" id="ctM"></p><div class="faits" id="ctF"></div></div>
   <main class="milieu-page" aria-label="Les portes de la Cité des Métiers de Charleroi"><div class="scene"><div class="dessin">${D.scene}</div><div class="rang"></div>${Object.keys(D.zones).map(porte).join('')}</div></main>
   <footer class="pied"><span class="aide" id="ctL"></span></footer>`;
  C.hidden=false;document.body.classList.add('cite-on');
  let vu='';try{vu=localStorage.getItem('cdm-cite')||''}catch{}CT.vu=vu;CT.mem=CT.dit=null;CT.t0=Date.now();setTimeout(citeMaj,4100);
  if(CT.calme||ctCalme()||vu===TODAY)citeFige();else citeJoue();
  CT.calme=false;try{localStorage.setItem('cdm-cite',TODAY)}catch{}
  citeMaj();scrollTo(0,0)}
function citeClose(){if(!CT.ouverte)return;CT.ouverte=false;clearTimeout(CT.t);const C=$('#cite');C.hidden=true;C.innerHTML='';delete C.dataset.fete;document.body.classList.remove('cite-on');if(!PREF.tour?.[me.role])tourMaybe()}
function citeBtn(){const b=$('#ctMv');if(!b)return;b.innerHTML=CT.intro?'Passer':'<span>Revoir<span class="ctlg"> l’animation</span></span>';b.setAttribute('aria-label',b.textContent)}
function citeJoue(){clearTimeout(CT.t);const C=$('#cite');C.classList.remove('calme');CT.intro=true;citeBtn();CT.t=setTimeout(()=>{CT.intro=false;citeBtn()},5400)}
function citeFige(){clearTimeout(CT.t);$('#cite').classList.add('calme');CT.intro=false;citeBtn()}
/* ouvert ce jour-là ? Un jour férié légal compte comme fermé même s'il manque dans les Paramètres, sauf si quelqu'un est encodé à la CDM */
const ctOuvre=s=>isWork(s)&&(!feteDu(s)||!!(ready&&cfg)&&agAt(s).some(o=>surPlace(o,s,'M')||surPlace(o,s,'A')));
const ctSuiv=s=>{let d=nextWork(s,1),g=0;while(!ctOuvre(d)&&g++<9)d=nextWork(d,1);return d};
function citeMaj(){if(!CT.ouverte)return;const C=$('#cite'),m=ctMoment(),ouvre=ctOuvre(TODAY),soir=m==='soir'||!ouvre,nx=ctSuiv(TODAY),dem=nx===addD(TODAY,1)?'demain':fmt(nx,{weekday:'long'});
  const avant=new Date().getHours()<6,s=soir&&!(avant&&ouvre)?nx:TODAY,dj=soir?'M':m==='midi'?'A':'M',quand=soir?(s===TODAY?'ce matin':dem+' matin'):m==='midi'?'cet après-midi':'ce matin';
  C.className='cite ciel-'+(soir?'soir':m)+(C.classList.contains('calme')?' calme':'')+(document.documentElement.dataset.theme==='dark'||!document.documentElement.dataset.theme&&mqD.matches?' nuit':'');
  const T=(id,t)=>{const e=$(id);if(e&&e.textContent!==t)e.textContent=t},a=cfg?myAgent():null,mail=me.email.split('@')[0].split(/[._-]+/)[0]||'';
  const F=ctFete(TODAY);T('#ctD',capF(fmt(TODAY,{weekday:'long',day:'numeric',month:'long'})).replace(/ 1 /,' 1er ')+(F?.nom?' · '+F.nom:''));ctDecor(F);
  /* la phrase attend le planning (4 s au plus), pour ne pas changer juste après l'ouverture */
  let vo=F?.voeu||'';if(ready&&cfg||Date.now()-CT.t0>4000){const nom=a?pren(a):capF(mail),p=ctPhrase(m,ouvre,F,a),[p1,p2]=(nom?p:p.replace(/,? ?\{n\}/,'')).split('{n}'),i=s=>String(s||'').replace(/ ([?!:])/g,'\u00a0$1');
    T('#ctS',i(p1));T('#ctN',p2===undefined?'':nom);T('#ctE',i(p2));C.querySelector('h1').classList.add('dit');if(vo&&p.startsWith(vo.replace(/\s*!$/,'')))vo=''}T('#ctV',vo);$('#ctV').hidden=!vo;
  const su=ready&&cfg,qui=f=>su&&!soir?agAt(s).filter(o=>f(o,s,dj)):[],ici=qui(surPlace),loin=qui(enTad),n=ici.length,tl=loin.length,
    /* personne au bureau, mais des collègues au travail : on le dit, plutôt que « 0 personne » */
    nb=n?`${plur(n,'personne','personnes')} au bureau ${quand}`:tl?`${plur(tl,'personne','personnes')} en télétravail ${quand}`:'Personne au bureau '+quand;
  T('#ctM',!ouvre?`La Cité des Métiers de Charleroi est fermée aujourd’hui. À\u00a0${dem}.`:avant?'La Cité des Métiers de Charleroi dort encore.':m==='soir'?`La Cité des Métiers de Charleroi ferme ses portes. À\u00a0${dem}.`:!n&&tl?'La Cité des Métiers de Charleroi travaille à distance.':m==='midi'?'La Cité des Métiers de Charleroi bat son plein.':'La Cité des Métiers de Charleroi s’éveille.');
  T('#ctL','Chaque bâtiment est une porte. '+(soir?'La Cité des Métiers de Charleroi est fermée : ses fenêtres passent au bleu nuit.':su&&!n?`Personne au bureau ${quand} : les fenêtres de la Cité des Métiers de Charleroi restent éteintes.`:'À la Cité des Métiers de Charleroi, une fenêtre allumée = une personne présente.'));
  $('#ctF').innerHTML=(su&&!soir?`<a class="fait" href="#aujourdhui">${svg(!n&&tl?IC.home:IC.equipe,16)}<span>${esc(nb)}</span></a>${n&&tl?`<a class="fait" href="#aujourdhui">${svg(IC.home,16)}<span>${tl} en télétravail</span></a>`:''}`:'')+(su?ctFetes():[]).map(t=>`<span class="fait">${svg(IC.cake,16)}<span>${esc(t)}</span></span>`).join('');
  const V0=C.querySelector('.vitres'),N=su?agAt(s).length:10,sig=N+'';if(V0.dataset.n!==sig){V0.dataset.n=sig;V0.innerHTML=ctVitres(N)}
  const W=[...V0.children],C0=window.CITE_DESSIN.baies.x.length-1,R0=window.CITE_DESSIN.baies.y.length,k=W.length/(C0*R0),ordre=i=>((i/k|0)%C0)*R0+((i/k|0)/C0|0)+(i%k)/k;
  /* les fenêtres s'allument une à une, de gauche à droite, quand le trait a fini le bâtiment ; elles sont réparties sur les étages, comme dans la réalité */
  const lit=W.map((w,i)=>i).sort((x,y)=>(x%k)-(y%k)||(x/k|0)*7%15-(y/k|0)*7%15).slice(0,n);
  W.forEach((w,i)=>{const on=lit.includes(i);if(w.classList.contains('on')!==on)w.classList.toggle('on',on);w.style.animationDelay=(CT.intro?(+window.CITE_DESSIN.allume+.11*ordre(i)).toFixed(2):0)+'s'});
  let act='rien de prévu';if(a&&su){const e=eff(a.id,s,dj);act=e.cg?'congé ('+e.cg+')':e.pI?'jour non presté':e.x.length?(info(e.x[0].code)?.lib||e.x[0].code):e.lieu==='TAD'?'en télétravail':e.lieu==='CDM'?'au bureau':e.lieu?'à '+e.lieu:act}
  const nt=nPend(),P={journee:a||!cfg?['Ma journée','majournee',su&&a?`${quand} : ${act}`:'ta journée']:['Aujourd’hui','aujourdhui','qui est là'],demandes:!cfg||a?['Mes demandes','demandes','congé, télétravail']:null,
    /* le Palais des Beaux-Arts : la rubrique propre à chaque rôle */
    traiter:canA?['À régler','atraiter',!ready?'demandes, trous':nt?plur(nt,'décision','décisions'):'tout est réglé']:canW?['Planifier','remplacements','remplacer, historique']:!cfg||a?['Agenda','equipe','la semaine, le mois']:null,chiffres:['Chiffres','tableau','tableau de bord, bilan'],
    equipe:['L’équipe',a||!cfg?'aujourdhui':'equipe',soir||!su?'qui est là, semaine':n?n+' au bureau '+quand:tl?tl+' en télétravail '+quand:'personne au bureau '+quand],aide:['Aide','aide','mode d’emploi']};
  const noms=(n?ici:loin).map(o=>o.nom).join(', ');
  C.querySelectorAll('[data-ctp]').forEach(el=>{const p=P[el.dataset.ctp];el.hidden=!p;if(!p)return;el.setAttribute('href','#'+p[1]);el.setAttribute('aria-label',p[0]+' : '+p[2]+(el.dataset.ctp==='equipe'&&noms?' ('+noms+')':''));if(el.dataset.ctp==='equipe'&&noms)el.title=noms;else el.removeAttribute('title');
    const h=esc(p[0])+(el.dataset.ctp==='traiter'&&nt?` <em>${nt}</em>`:''),b=el.querySelector('b'),t=el.querySelector('.enseigne>span');if(b.innerHTML!==h)b.innerHTML=h;if(t.textContent!==p[2])t.textContent=p[2]});
  const go=$('#ctGo');go.hidden=!!cfg&&!a;ctSol()}
document.addEventListener('click',e=>{if(!CT.ouverte)return;
  if(e.target.closest('#ctMv')){if(CT.intro)citeFige();else{const D=$('#cite .scene');citeFige();CT.intro=true;citeMaj();setTimeout(citeJoue,60);void D}return}
  if(CT.intro&&e.target.closest('#cite')&&!e.target.closest('a,button'))citeFige()});
setInterval(()=>{if(CT.ouverte&&!CT.intro)citeMaj()},60000);

/* ---------- titres des pages, onglets ---------- */
const TABN={atraiter:'À régler',aujourdhui:'Aujourd’hui',equipe:'Agenda',remplacements:'Remplacements',planif:'Planification assistée',historique:'Historique',tableau:'Tableau de bord',bilan:'Bilan'};
const wkTxt=w=>{const z=addD(w,4),J=(s,o)=>fmt(s,{day:'numeric',...o}).replace(/^1\b/,'1er');return `semaine du ${J(w,w.slice(0,7)===z.slice(0,7)?{}:{month:'long',...(yOf(w)!==yOf(z)?{year:'numeric'}:{})})} au ${J(z,{month:'long',year:'numeric'})}`};
const dLongT=s=>fmt(s,{weekday:'long',day:'numeric',month:'long',year:'numeric'});
const PGT={
  mapage:()=>['Ma page',PG.ed?'Glisse tes widgets où tu veux':'Tes widgets, rangés comme tu veux'],
  majournee:()=>{const a=myAgent(),p=a?String(a.nom).split(/\s+/)[0]:'',s=ui.mj||defDay();return [!a?'Ma journée':s===TODAY||!ui.mj?(new Date().getHours()>=18?'Bonsoir ':'Bonjour ')+p:capF(fmt(s,{weekday:'long',day:'numeric'})),'Planning d’équipe · Cité des Métiers de Charleroi']},
  aujourdhui:()=>[ui.day===TODAY?'Aujourd’hui':capF(fmt(ui.day,{weekday:'long',day:'numeric',month:'long'})),'Qui est là, à qui transférer'],
  equipe:()=>[agTit(),ui.grf?'':planOk()?plur((D=>shown(D[0],D[D.length-1]))(eqDays()).length,'collègue','collègues'):'Chargement du planning…'],
  agenda:()=>{const g=agState();return [agTit(),g.mode==='w'?capF(wkTxt(g.week)):`${MOIS[g.month-1]} ${g.mY}`]},
  tableau:()=>['Tableau de bord '+cfg.annee,canA?'Les chiffres de l’équipe':'Les chiffres de l’équipe et les tiens'],
  bilan:()=>[canA?'Bilan à la carte':'Bilan · équipe et moi','Période, contenu, agents : le tableau se recalcule'],
  demandes:()=>['Mes demandes','Congé, télétravail, échange : demander et suivre'],
  encoder:()=>[agTit(),'Mode Modifier'],
  remplacements:()=>['Remplacements','Remplacer un collègue indisponible'],
  historique:()=>['Historique des modifications','Qui a changé quoi, avant et après'],
  atraiter:()=>['À régler','Une décision par ligne, la réponse est déjà préparée'],
  planif:()=>['Planification assistée','Dire ce qu’il faut, laisser l’app proposer, garder la main'],
  parametres:()=>['Paramètres','Réservé aux administrateurs'],
  aide:()=>['Aide','Le mode d’emploi, par rôle']};

/* ---------- shell ---------- */
let route='',loggedIn=false;
function render(full){
  if(!loggedIn){return}
  queueMicrotask(demBadge);queueMicrotask(newsDot);queueMicrotask(atBadge);
  let r=(location.hash.slice(1)||homeRoute());if(r==='validation'){r='atraiter';RG.vers='dem';history.replaceState(null,'','#atraiter')}/* ancienne page des demandes */if(r==='accueil'||r==='dispatch'){r='aujourdhui';history.replaceState(null,'','#aujourdhui')}/* ancien dispatch */if(r==='semaine'||r==='mois'){ui.eq=r==='mois'?'m':'w';r='equipe';history.replaceState(null,'','#equipe')}
  if(r==='ecran'&&cfg){prefLoad();route='ecran';citeClose();return tvOpen()}
  tvClose();const vis=visR;prefLoad();if(PG.dr?.go&&r==='mapage'){PG.tard=true;return}
  const rt=r==='bienvenue'||V[r]&&ROUTES.some(x=>x[0]===r)&&vis(r)?r:homeRoute();if(r!==rt&&location.hash)history.replaceState(null,'','#'+rt);
  document.body.classList.remove('side-o');$('#scrim').hidden=true;
  if(rt!=='mapage'&&PG.ed){PG.ed=false;PG.un=[];mpEnvoi(0)}
  yrCtx(rt);
  if(rt==='bienvenue'){route=rt;return citeOpen()}
  citeClose();
  const sec=secOf(rt),fo=rt==='atraiter'&&route===rt?rgOu():null;/* le clavier garde sa ligne */
  $('#nav').innerHTML=SECS.map(([k,t,s,i,p])=>{const L=p.filter(vis);return L.length?`<a href="#${L[0]}" data-sec="${k}" title="${t} : ${s}" ${k===sec[0]?'aria-current="page"':''}>${svg(i,19)}<span class="lbl"><b>${t}</b><small>${s}</small></span></a>`:''}).join('');
  const tabs=sec[4].filter(vis),withTabs=tabs.length>1;
  document.body.classList.toggle('notabs',!withTabs);
  if(!cfg){$('#view').innerHTML=cfgLoaded?`<div class="empty">Le planning n'est pas encore configuré.${canA?'':' Demande à l\'administrateur de l\'initialiser.'}</div>`:'<div class="empty">Chargement…</div>';return}
  if(rt!=='encoder'&&XL.b){XL.a=XL.b=null;xlFerme()}if(rt==='encoder'&&route!=='encoder'){PZ.msg='';PZ.scope=ui.eq==='m'?'m':narrow()?'d':'w';if(PZ.scope==='d')ui.day=monday(ui.day)===ui.week&&isWork(ui.day)?ui.day:workFrom(ui.week,1)[0]||ui.day}
  if(rt!=='encoder'&&route==='encoder')ui.eq=PZ.scope==='m'?'m':'w';
  /* « Modifier » garde les personnes affichées ; ailleurs, la grille montre toute l'équipe */
  if(rt==='encoder'&&route!=='encoder'){ui.encDe=route;ui.grf=route==='agenda'||route==='equipe'&&ui.grf}
  if(rt==='equipe'&&route!=='equipe'){if(!ui.grK&&(route!=='encoder'||ui.ag.ids.length<2))ui.grf=false;ui.grK=false}
  /* une autre page s'ouvre en haut ; passer en « Modifier » garde l'endroit */
  const haut=route&&rt!==route&&!['equipe','encoder'].every(x=>x===rt||x===route);
  if(rt!==route||full){route=rt;const [ti,su]=PGT[rt](),hd=`<div class="ctl" id="ctl"><div class="pgh"><h1 id="pgTitle">${esc(ti)}</h1>${su?`<p class="pgsub">${esc(su)}</p>`:''}</div>${V[rt].ctl()}</div>`;
    $('#phead').innerHTML=withTabs?`<nav class="ptabs" aria-label="Pages de cette rubrique">${tabs.map(k=>`<a href="#${k}" ${k===rt||k==='equipe'&&['encoder','agenda'].includes(rt)?'aria-current="page"':''}>${esc(TABN[k])}</a>`).join('')}</nav>`:hd;
    document.body.dataset.rt=rt;const tb=$('#phead .ptabs'),ton=tb?.querySelector('[aria-current]');if(ton&&tb.scrollWidth>tb.clientWidth)tb.scrollLeft=ton.offsetLeft-(tb.clientWidth-ton.offsetWidth)/2;
    $('#view').innerHTML=(withTabs?hd:'')+'<div id="body"></div>'}
  else if(rt==='encoder'||rt==='parametres'||rt==='remplacements'){if(rt==='encoder'){fPreview();pzRefresh()}return}
  else ptUpd();
  $('#body').innerHTML=V[rt]();if(fo)rgSuite(...fo);if(rt==='mapage')mpSuit();itApply();chgApply();
  if(rt==='encoder'){fPreview();xlVue()}
  if(rt==='remplacements')remInit(true);
  if(haut)scrollTo(0,0);
  if(rt==='atraiter'&&RG.vers&&DEMok&&$('#body .rgw')){const g=$('#rg-'+RG.vers);RG.vers='';g?.scrollIntoView({block:'start'})}
  if(rt==='parametres'){loadAcc();pDirtySoon();agMount();favFocusGo()}
  bnav(rt);prefSave();
}
const SCK=['#agLs','#agP','#body','#view','main',null];
const scGet=()=>SCK.map(s=>{const e=s?document.querySelector(s):document.scrollingElement;return e?e.scrollTop:0});
const scSet=v=>SCK.forEach((s,i)=>{const e=s?document.querySelector(s):document.scrollingElement;if(e&&v[i])e.scrollTop=v[i]});
/* le titre suit ce qui est affiché, sans redessiner l'en-tête */
function ptUpd(){const [ti,su]=PGT[route]?.()||[],h=$('#pgTitle'),s=h?.parentElement.querySelector('.pgsub');if(h&&h.textContent!==ti)h.textContent=ti;if(s&&su&&s.textContent!==su)s.textContent=su}
const body=()=>{if(route==='ecran')return tvDraw();if(route==='mapage'&&PG.dr?.go){PG.tard=true;return}if(cfg&&$('#body')){yrCtx();ptUpd();const keep=route==='parametres'&&!ui.favFocus?scGet():null,fo=route==='atraiter'?rgOu():null;$('#body').innerHTML=V[route]();if(fo)rgSuite(...fo);if(route==='mapage')mpSuit();if(route==='parametres'){loadAcc();pDirtySoon();agMount();favFocusGo();if(keep){scSet(keep);requestAnimationFrame(()=>scSet(keep))}}itApply();chgApply()}};
/* full : un planning vient d'arriver en entier, l'en-tête (titre, années, agents) suit aussi */
const libre=()=>!['parametres','encoder','planif','remplacements'].includes(route);
let rq=0,rqF=false;function schedule(full){rqF=rqF||!!full;cancelAnimationFrame(rq);rq=requestAnimationFrame(()=>{build();const f=rqF&&libre();rqF=false;render(f)})}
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
function status(){const s=$('#status');s.classList.remove('err');s.textContent=!db?'Connexion requise':DEMO?'Espace DEMO : rien n’est enregistré':ready&&planVu<=planLo?`Synchronisé · ${canA?'tu peux encoder et régler les paramètres':canW?'tu peux encoder':'consultation seule'}`:'Chargement du planning…'}

addEventListener('hashchange',()=>{fDone=false;render(true)});
document.addEventListener('click',e=>{
  const t=e.target.closest('[data-go],[data-copy],[data-add],[data-del],td.cell,#fGo,#fErase,#pSave,#pReset,#xGo,#bkGo,#wpOpen,#eCancel,#eClear');if(!t)return;
  if(t.matches('td.cell')){if(route==='equipe'&&eqPick(t))return;return openEd(t.dataset.ag,t.dataset.d,t.dataset.dj)}
  if(t.dataset.go){const [k,v]=t.dataset.go.split(':');const n=+v;
    if(k==='day')ui.day=dGo(ui.day,n);
    if(k==='week'){ui.week=wGo(ui.week,n/7);ui.wday=n?0:null}
    if(k==='wday'){ui.wday=n;return body()}
    if(k==='month')mGo(ui,n);
    return render(true)}
  if(t.dataset.copy){const tb=document.getElementById(t.dataset.copy);const txt=[...tb.rows].filter(r=>!r.matches('.tcz')).sort((a,b)=>a.matches('.tcr')-b.matches('.tcr')).map(r=>[...r.cells].filter(c=>!c.matches('.tcb')).map(c=>c.dataset.cp??c.textContent.trim()).join('\t')).join('\n');
    navigator.clipboard.writeText(txt).then(()=>flash('Tableau copié : colle-le dans Excel.'),()=>flash('Copie refusée par le navigateur.',true));return}
  if(t.dataset.add==='codes')return azNouv();if(t.dataset.add){const row=TB[t.dataset.add].add();if(t.dataset.add==='agents'){const m=(draft.modeles||[]).find(x=>x.def);if(m){const ok=new Set(m.ok);row.no=(draft.codes||[]).map(c=>c.code).filter(c=>!ok.has(c))}}const L=(draft[t.dataset.add]=draft[t.dataset.add]||[]);L.push(row);body();if(t.dataset.add==='familles')document.querySelector('#azC .azce:last-child [data-k="nom"]')?.focus();return}
  if(t.dataset.del){const [k,i]=t.dataset.del.split(':');draft[k].splice(+i,1);return body()}
  if(t.id==='fGo'||t.id==='fErase'){e.preventDefault();t.disabled=true;fApply(t.id==='fErase').finally(()=>t.disabled=!canW);return}
  if(t.id==='pSave')return pSave();
  if(t.id==='pReset'){draft=null;return render(true)}
  if(t.id==='xGo')return xGo();
  if(t.id==='bkGo')return backup($('#bkY')?.value);
  if(t.id==='wpOpen')return wipeOpen();
  if(t.id==='eCancel')return $('#dlg').close();
  if(t.id==='eClear')return saveEd(true);
});
$('#eForm').addEventListener('submit',e=>{e.preventDefault();saveEd(false)});
document.addEventListener('input',e=>{
  const t=e.target;
  if(t.dataset.f){fDone=false;F[t.dataset.f]=t.value;if(t.dataset.f==='code'){const sm=t.parentElement.querySelector('small');if(sm)sm.textContent=F.code?(info(F.code)?.lib||'Code inconnu')+(info(F.code)?.abs?' · absence':''):''}fPreview();return}
  if(t.dataset.tad){draft[t.dataset.tad]=t.value===''?null:Math.max(0,+t.value);return}
  if(t.dataset.cvn!==undefined){draft.couvJ[+t.dataset.cvn].nom=t.value;return}
  if(t.dataset.cvdu!==undefined){draft.couvJ[+t.dataset.cvdu].du=t.value;return}
  if(t.dataset.cvau!==undefined){draft.couvJ[+t.dataset.cvau].au=t.value;return}
  if(t.dataset.cvr!==undefined){const r=draft.couvJ[+t.dataset.cvr];r.v=r.v||{};if(t.value==='')delete r.v[t.dataset.cvk];else r.v[t.dataset.cvk]=Math.max(0,Math.round(+t.value||0));return}
  if(t.dataset.t){const row=draft[t.dataset.t][+t.dataset.i],k=t.dataset.k;row[k]=k==='actif'?t.value==='1':['quota','obj','coul','avant'].includes(k)?(t.value===''?null:+t.value):t.value;if(k==='coul')t.previousElementSibling.style.background=PAL[t.value]}
});
document.addEventListener('change',e=>{
  const t=e.target;
  if(t.dataset.f){fDone=false;F[t.dataset.f]=t.value;if(t.dataset.f==='line'){render(true)}else fPreview();return}
  if(t.dataset.t==='lieux'&&t.dataset.k==='nom')return body();
  const map={dDay:()=>ui.day=t.value||defDay(),mSel:()=>ui.month=+t.value,tbPer:()=>ui.tb.per=+t.value,tbFam:()=>ui.tb.fam=t.value,biPq:()=>{ui.bi.pq=t.value;ui.bi.open=[]},biD1:()=>ui.bi.d1=t.value,biD2:()=>ui.bi.d2=t.value,biWhat:()=>{ui.bi.what=t.value;ui.bi.open=[];ui.bi.codes=[]},biLay:()=>ui.bi.lay=t.value,biZero:()=>ui.bi.zero=t.checked};
  if(map[t.id]){map[t.id]();if(t.id==='dDay'||t.id==='mSel'||t.id==='biPq'||t.id==='biWhat'||t.id==='biLay')render(true);else body();return}
  if(t.id==='xFile'&&t.files[0])xRead(t.files[0]);
});

/* un seul planning, chargé d'un tenant : de l'année passée à la fin de l'année prochaine ; une année plus ancienne s'ajoute quand on la demande */
function subPlan(y){
  const lo=Math.min(y||9999,yNow()-1,planLo||9999),hi=(yrMax()+1)+'-01';
  if(planLo&&lo>=planLo&&hi<=planHi)return;planLo=lo;if(hi>planHi)planHi=hi;unsubPlan?.();status();
  const tm=setTimeout(()=>{if(planVu>lo){flash('Le planning ne répond pas encore : les données affichées peuvent être incomplètes.',true);alertShow('load','Le planning met du temps à répondre : les données affichées peuvent être incomplètes.',{reload:true})}},10000);
  unsubPlan=db.collection('planning').where('mois','>=',(lo-1)+'-12').where('mois','<=',planHi).onSnapshot(s=>{
    plan=new Map(s.docs.map(d=>[d.id,d.data()]));let neuf=false;
    if(!s.metadata.fromCache&&planVu!==lo){neuf=true;planVu=lo;clearTimeout(tm);const un=!ready;ready=true;status();alertHide('load');if(un)setTimeout(bdGreet,1200)}
    schedule(neuf);jrSoon();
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
    yrRoule(cfg);cfg.anneeBase=+cfg.annee;
    indexCfg();
    {const nn=(myAgent()?.nc||'').trim();if(me.email&&nn!==acct.nc){acct.nc=nn;acct()}}
    if(first){ui.day=defDay();ui.week=monday(ui.day);mSet(ui,ui.day);const d=ui.day;F.du=F.du||d;F.au=F.au||d}
    if(!PL.dirty)PL.bs=null;
    subPlan();build();render(libre()||first);if(first&&route!=='bienvenue')tourMaybe();
    if(!first&&route==='encoder'){const pl=$('#palList');if(pl)pl.innerHTML=palList();const pf=document.querySelector('.pfav');if(pf){const t=document.createElement('div');t.innerHTML=V.encoder();const n=t.querySelector('.pfav');if(n)pf.replaceWith(n)}}
  },e=>{clearTimeout(tm);flash('Paramètres illisibles ('+(e?.code||'erreur')+').',true);alertShow('load','Les paramètres de l\'app n\'ont pas pu être chargés : '+humanErr(e?.message||e?.code||'erreur')+'. Réessaie dans un instant.',{reload:true})});
})();
}

/* ---------- texte coupé (« … ») : le texte entier s'affiche au survol ---------- */
function ttCut(el){if(!(el instanceof HTMLElement)||el.matches('.wrap,main,#view,body,html,dialog,details,table,tbody,tr,ul,ol,.sr,.vh,.odo,.odo *')||el.querySelector('.odo'))return false;   // chiffres qui tournent et textes pour lecteurs d'écran : pas du texte coupé

  const cs=getComputedStyle(el);if(cs.overflowX==='visible'&&cs.overflowY==='visible'&&cs.textOverflow!=='ellipsis'&&cs.webkitLineClamp==='none')return false;
  if(cs.overflowX==='auto'||cs.overflowX==='scroll'||cs.overflowY==='auto'||cs.overflowY==='scroll')return false;
  return el.scrollWidth>el.clientWidth+1||el.scrollHeight>el.clientHeight+2}
function ttFull(el){const t=el.tagName==='SELECT'?el.selectedOptions?.[0]?.textContent:el.tagName==='INPUT'||el.tagName==='TEXTAREA'?el.value:el.innerText||el.textContent;return alClean(t)}
document.addEventListener('mouseover',e=>{let el=e.target;if(el.closest?.('#cite'))return;   // la page de bienvenue déborde exprès (neige, décors) : rien n'y est coupé
  for(let i=0;i<4&&el&&el!==document.body;i++,el=el.parentElement){
    if(el.title&&el.dataset.tt!=='auto')return;               // titre déjà prévu (ex. code + libellé)
    if(!ttCut(el))continue;
    const full=ttFull(el);if(!full||full.length>600)return;
    if(el.title!==full){el.title=full;el.dataset.tt='auto'}return}
  const t=e.target;if(t instanceof HTMLElement&&(!t.title||t.dataset.tt==='auto')&&t.children.length&&t.children.length<8&&[...t.children].some(ttCut)){const full=ttFull(t);if(full&&full.length<=600&&t.title!==full){t.title=full;t.dataset.tt='auto'}}
},{passive:true});

/* ---------- accessibilité : nom lisible pour chaque champ sans libellé ---------- */
const alClean=t=>String(t||'').replace(/[▲▼↕⇅]/g,'').replace(/\s+/g,' ').trim();
function alHas(el){return el.getAttribute('aria-label')||el.getAttribute('aria-labelledby')||el.title||(el.labels&&el.labels.length)/* le plus lent en dernier */}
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
  return el.placeholder||alText(el)||{quota:'Quota de congés',lieu:'Lieu',nom:'Nom',email:'E-mail',obj:'Objectif',fam:'Catégorie',coul:'Couleur',date:'Date',lib:'Libellé',code:'Code',actif:'Actif'}[el.dataset.k]||''}
function alScan(){document.querySelectorAll('.mainc input:not([type=hidden]),.mainc select,.mainc textarea,dialog input:not([type=hidden]),dialog select,dialog textarea').forEach(el=>{if(alHas(el))return;const t=alName(el);if(t)el.setAttribute('aria-label',t.slice(0,120))})}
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
