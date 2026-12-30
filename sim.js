// VIDEO LAB — moteur de simulation (sans affichage, testable dans Node)
export const SIG=[
 ['SDI','#4a94ff'],['Synchro (REF)','#ff8a3c'],['HDMI','#dfe3ee'],['Fibre optique','#ffd23c'],['HDBaseT','#3ddc84'],['Réseau IP','#25c4b8'],['USB','#a98bff'],['Liaison HF','#ff6bd0'],['Fibre hybride SMPTE','#e6294b'],['Viseur','#94a0b8'],['Monture B4','#e07b00'],['Monture E','#5aa80a'],['Support caméra','#a3a3a3'],['Timecode (LTC)','#39b8f0'],['Intercom filaire','#ffa6d8'],['Intercom sans fil','#d944f0'],['Électricité','#84cc16'],['DisplayPort','#f5a3a3'],['Data LED','#ffb870'],['Fibre multiplexée','#eab308'],['Audio (XLR)','#f472b6'],['Enceinte (speakON)','#c08457'],['Micro HF','#8bd450']];
export const [SDI,REF,HDMI,FIB,HDBT,IP,USB,RF,SMPTE,VF,B4,EM,SUP,TC,COM,DECT,PWR,DP,LED,MUX,XLR,SPK,MHF]=SIG.keys();
export const VIDEO=new Set([SDI,HDMI,FIB,HDBT,USB,RF,DP]);
const MOUNT=new Set([B4,EM,SUP]);
export const FMT={'720p50':[1,'HD'],'1080i50':[1,'HD'],'1080p25':[1,'HD'],'1080p50':[2,'HD'],'1080p60':[2,'HD'],'2160p25':[3,'4K'],'2160p50':[4,'4K'],'2160p60':[4,'4K']};
export const tier=f=>FMT[f]?.[0]??2, fname=f=>`${FMT[f]?.[1]??''} ${f}`.trim(), hz=f=>+/[pi](\d+)/.exec(f)?.[1]||50;
const fam60=f=>hz(f)===60, NORM=['','HD-SDI 1,5G','3G-SDI','6G-SDI','12G-SDI'], CAPN=['','HD (1,5G)','1080p 60 (3G)','4K 30p (6G)','4K 60p (12G)'];
const hd=f=>({'2160p25':'1080p25','2160p50':'1080p50','2160p60':'1080p60'}[f]||f);

// Types de câbles : [id, nom, capacité max (1..4), longueurs max par palier]. Ordres de grandeur.
export const CABLES={
 [SDI]:[['12g','Coax 12G (Belden 4794R)',4,[200,120,100,70]],['klotz','Touret 12G Klotz / Schill (BNC)',4,[200,120,100,70]],['neutrik','Câble 12G Neutrik (BNC)',4,[200,120,100,70]],['3g','Coax 3G (Belden 1694A)',2,[180,110]]],
 [HDMI]:[['','HDMI 2.1 blindé (cuivre)',4,[15,15,7,7]],['aoc','HDMI optique actif (AOC)',4,[50,50,50,50]]],
 [FIB]:[['','Touret opticalCON DUO (Neutrik, monomode)',4,[1e4,1e4,1e4,1e4]],['4','Touret opticalCON QUAD (Neutrik)',4,[1e4,1e4,1e4,1e4]],['12','Touret 12 brins',4,[1e4,1e4,1e4,1e4]],['sc6','Touret 6 brins SC (300 m)',4,[300,300,300,300]],['jar','Jarretière optique LC / SC (brassage)',4,[20,20,20,20]]],
 [HDBT]:[['','Cat 6A blindé (Kramer / AVPro)',4,[100,100,70,70]]],
 [IP]:[['','Câble RJ45 Cat 6 / etherCON',4,[100,100,100,100]],['c5e','Touret etherCON Cat 5e',4,[100,100,100,100]],['c6a','Touret etherCON Cat 6A (10 Gb/s)',4,[100,100,100,100]],['jar','Jarretière RJ45 (brassage)',4,[10,10,10,10]]],
 [USB]:[['','USB',4,[5,5,5,5]]],[SMPTE]:[['','Hybride SMPTE (Lemo 3K.93C)',4,[2000,2000,2000,2000]]],[REF]:[['','Coax synchro (BNC)',4,[300,300,300,300]]],
 [DP]:[['','DisplayPort cuivre',4,[5,5,3,3]],['aoc','DisplayPort optique actif',4,[50,50,50,50]]],[PWR]:[['','Rallonge TRUE1 (3G2,5 mm²)',4,[50,50,50,50]]],[LED]:[['','Cat 6 data LED (etherCON)',4,[100,100,100,100]]],
 [TC]:[['','Câble timecode (BNC)',4,[100,100,100,100]]],[COM]:[['','Câble intercom',4,[300,300,300,300]]],[DECT]:[['','Liaison DECT',4,[100,100,100,100]]],[MUX]:[['','Touret opticalCON DUO (monomode)',4,[1e4,1e4,1e4,1e4]]],[XLR]:[['','Câble XLR symétrique',4,[150,150,150,150]],['multi','Multipaire de scène',4,[100,100,100,100]]],[SPK]:[['','Câble HP speakON 2 × 2,5 mm²',4,[50,50,50,50]],['4mm','Câble HP speakON 4 × 4 mm²',4,[80,80,80,80]]],[MHF]:[['','Liaison micro HF',4,[100,100,100,100]]],[VF]:[['','Câble viseur',4,[5,5,5,5]]]};
const ADV={[SDI]:"Pour aller plus loin : un distributeur au milieu régénère le signal, ou passe en fibre optique.",[HDMI]:"Le HDMI est fait pour les courtes distances : convertis en SDI, prends un câble HDMI optique (actif) ou un kit HDBaseT.",[REF]:"Rapproche le générateur ou ajoute un distributeur de synchro.",[HDBT]:"HDBaseT : ~100 m en HD, ~70 m en 4K, sur du câble Cat6.",[IP]:"Ethernet cuivre : 100 m maximum entre deux équipements. Ajoute un switch au milieu ou passe en fibre.",[USB]:"L'USB ne tient que quelques mètres.",[RF]:"Rapproche le récepteur, prends un émetteur à plus longue portée, ou passe en filaire / fibre.",[DP]:"Le DisplayPort passif ne tient que quelques mètres : passe en fibre ou convertis.",[PWR]:"Une rallonge trop longue fait chuter la tension : rapproche le répartiteur.",[SPK]:"Un câble d'enceinte trop long perd de la puissance et du grave : rapproche l'ampli, ou prends une plus grosse section.",[XLR]:"Passe par un boîtier de scène numérique (Dante).",[MHF]:"Rapproche les antennes de la scène.",[LED]:"Un câble data LED (Cat6) tient 100 m ; au-delà, passe en fibre avec une paire de CVT."};

export function cableMax(sig,ht,t,range){ if(MOUNT.has(sig))return 1e9; if(sig===RF)return range||150; const L=CABLES[sig]; if(!L)return 100; const c=L.find(x=>x[0]===(ht||''))||L[0]; return c[3][Math.min(Math.max(t,1),c[3].length)-1]; }

// Pourquoi deux prises ne vont pas ensemble
export function whyNot(o,i){ if(o===i)return '';
 if(o===SDI&&i===REF)return "Tu envoies une image SDI dans une entrée Genlock/REF. Même prise BNC, mais l'entrée REF attend un signal de synchro venant d'un générateur de synchro, pas une image.";
 if(o===REF&&i===SDI)return "Un signal de synchro n'est pas une image : branché dans une entrée SDI, il ne donne rien. La synchro va dans les entrées REF / Genlock.";
 if(o===TC&&(i===SDI||i===REF))return "Un timecode (LTC) n'est ni une image ni une synchro : même prise BNC, mais il va dans une entrée « TC in ».";
 if(i===TC&&(o===SDI||o===REF))return "Cette entrée « TC in » attend un timecode (LTC), pas une image ni une synchro, même si la prise BNC est la même.";
 if((o===IP&&i===HDBT)||(o===HDBT&&i===IP))return "HDBaseT et réseau Ethernet utilisent la même prise RJ45, mais ce ne sont pas les mêmes signaux. HDBaseT relie un émetteur directement à SON récepteur, sans switch réseau.";
 if(o===LED||i===LED)return "Le câble data LED ne transporte que le protocole du processeur LED vers les dalles : ce n'est ni du réseau, ni du HDBaseT.";
 if((o===FIB&&i===MUX)||(o===MUX&&i===FIB))return "Même fibre, mais un signal multiplexé ne se lit qu'avec le boîtier multiplexeur de la même marque.";
 if((o===B4&&i===EM)||(o===EM&&i===B4))return "Une optique B4 ne se monte pas sur une monture E (et inversement).";
 if((o===HDMI&&i===SDI)||(o===SDI&&i===HDMI))return "Ça ne rentre pas : HDMI d'un côté, BNC de l'autre. Il te faut un convertisseur HDMI → SDI ou SDI → HDMI.";
 if((o===DP&&i===HDMI)||(o===HDMI&&i===DP))return "DisplayPort et HDMI n'ont ni la même prise ni le même signal : passe par un appareil qui a les deux.";
 if(o===XLR&&i===SPK)return "Une enceinte passive a besoin de puissance : la console sort un niveau ligne. Il faut un amplificateur entre les deux.";
 if(o===SPK&&i===XLR)return "La sortie d'un ampli envoie de la puissance : dans une entrée XLR, tu la détruirais. Le speakON va uniquement vers une enceinte passive.";
 if((o===XLR&&i===COM)||(o===COM&&i===XLR))return "Même prise XLR, mais une ligne d'intercom transporte aussi du courant : elle ne va pas dans un circuit audio.";
 if(o===MHF||i===MHF)return "Un émetteur micro HF ne parle qu'à son récepteur HF.";
 if(o===USB)return "La sortie USB d'un mélangeur ou d'un encodeur va vers un ordinateur.";
 if(o===RF||i===RF)return "Une antenne HF ne communique qu'avec un émetteur/récepteur HF.";
 if(o===FIB||i===FIB)return "La fibre se branche sur un émetteur/récepteur fibre.";
 return `Ça ne rentre pas : ${SIG[o][0]} d'un côté, ${SIG[i][0]} de l'autre.`; }

const MIX=new Set(['switcher','atem_sdi','mix_sdi4','atem_mini']);
const HDCP_NO=new Set(['h2s','h2s12','scaler','atem_mini','rec_hdmi','capture_usb','rf_tx','rf_tx_pro','ndi_enc','ndi_bidir','hyperdeck','hyperdeck_mini','multirec','bonding','paths','switcher']);

export function simulate(S,CAT){
 const dev=new Map(S.devs.map(d=>[d.id,d])), T=d=>CAT.get(d.t), issues=[], cst=new Map(), inC=new Map(), outC=new Map(), memo=new Map(), busy=new Set(), seen=new Set();
 for(const c of S.cables){ inC.set(c.b.d+':'+c.b.p,c); outC.set(c.a.d+':'+c.a.p,c); }
 const P=(d,k)=>d.p[k]??T(d).set.find(s=>s.key===k)?.default;
 const add=(lvl,txt,ids,key)=>{ key=key||txt; if(seen.has(key))return; seen.add(key); issues.push({lvl,txt,ids}); };
 const port=(d,io,p)=>T(d)[io].find(x=>x[0]===p);
 const has=(d,p)=>T(d).in.some(x=>x[0]===p);
 const L=d=>d.label;
 const src=(d,fmt,x={})=>({v:1,fmt,src:L(d),id:d.id,t:d.t,hue:d.hue,sync:null,via:[d.id],cab:[],...x});
 const thru=(s,d,x={})=>s&&s.v?{...s,via:[...s.via,d.id],...x}:null;
 const ref=d=>has(d,'ref')?I(d,'ref'):null;
 const syncOf=(d,fmt)=>{ const r=ref(d); if(!r)return null; if(fam60(fmt)){ add('warn',`${L(d)} : Genlock impossible : la synchro est en 50 Hz mais le format ${fmt} est en ${hz(fmt)} Hz.`,[d.id]); return null; } return r.gen; };

 // Réseau : un RJ45 travaille dans les deux sens. On construit le graphe des câbles, puis chaque appareil voit tout ce qui est joignable.
 const isSw=d=>/^netswitch/.test(T(d).kind), bridge=d=>isSw(d)||(['console','stagebox'].includes(T(d).kind)&&T(d).in.some(x=>x[2]===IP)&&T(d).out.some(x=>x[2]===IP));
 const netCab=c=>{ const a=dev.get(c.a.d), b=dev.get(c.b.d), pa=a&&port(a,'out',c.a.p), pb=b&&port(b,'in',c.b.p); return pa&&pb&&pa[2]===pb[2]&&(pa[2]===IP||([FIB,RF].includes(pa[2])&&isSw(a)&&isSw(b)))?[a,b,pa[2]]:null; };
 const edges=new Map(), edge=new Map(), reachM=new Map(), sigM=new Map(); // appareil -> liaisons ; câble -> liaison
 { const up=new Map(), root=x=>{ while(up.has(x))x=up.get(x); return x; };
  for(const c of S.cables){ const n=netCab(c); if(!n)continue; const [a,b,k]=n, pair=[a.id,b.id], st={st:'idle',sig:null,raw:null}; cst.set(c.id,st);
   const max=st.max=cableMax(k,c.ht,1,k===RF?T(a).specs?.porteeM:0), cap=1000*Math.min(...[a,b].map(d=>isSw(d)?T(d).specs?.gbpsParPort||1:k===IP?1:99));
   if(c.len>max){ st.st='err'; add('err',`${k===RF?'Liaison radio':k===FIB?'Fibre':'Câble réseau'} de ${c.len} m : trop long (≈ ${max} m max). ${ADV[k]||''}`,pair,'l'+c.id); continue; }
   const e={c,a:a.id,b:b.id,k,cap,load:0,flows:new Set(),ctl:new Set()}; edge.set(c.id,e); for(const x of pair){ if(!edges.has(x))edges.set(x,[]); edges.get(x).push(e); }
   if(isSw(a)&&isSw(b)){ const x=root(a.id), y=root(b.id); if(x===y)add('warn',`Boucle réseau : ${L(a)} et ${L(b)} sont déjà reliés par un autre chemin. Sans protocole anti-boucle (RSTP) bien réglé, les données tournent en rond et tout le réseau s'écroule. Retire un des câbles.`,pair,'nl'+c.id); else up.set(x,y); } } }
 const reach=d=>{ if(reachM.has(d.id))return reachM.get(d.id); const M=new Map([[d.id,[]]]), q=[d.id]; while(q.length){ const x=q.shift(); if(x!==d.id&&!bridge(dev.get(x)))continue; for(const e of edges.get(x)||[]){ const y=e.a===x?e.b:e.a; if(M.has(y))continue; M.set(y,[...M.get(x),e]); q.push(y); } } reachM.set(d.id,M); return M; };
 const onNet=d=>!!edges.get(d.id)?.length;
 const feedsNet=(e,k)=>{ const t=T(e), K=t.kind, ip=t.out.some(x=>x[2]===IP);
  if(k==='ndi')return ip&&(['camcorder','ptz','ptz_pro'].includes(K)||(K==='ndi_enc'||K==='ndi_bidir'&&P(e,'mode')!=='dec')&&vins(e).some(x=>inC.has(e.id+':'+x[0])));
  if(k==='stream')return ['atem_mini','streamer','bonding','pc_obs'].includes(K);
  return ip&&['console','stagebox','hf_rx'].includes(K)&&chansN(e); };
 const chansN=e=>T(e).in.some(x=>x[2]===XLR||x[2]===MHF);
 // Ce qu'un appareil envoie sur le réseau (calculé à la demande)
 function netSig(e,k,local){ const key=e.id+k+(local?'L':''); if(sigM.has(key))return sigM.get(key); if(busy.has(key))return null; busy.add(key); let r=null; try{ const t=T(e);
   if(k==='ndi'){ let s; if(t.kind.startsWith('ndi'))s=first(e); else if(lens(e)){ const f=P(e,'fmt'), op=t.out.find(x=>x[2]===IP); s=src(e,op[3]<tier(f)?hd(f):f); } r=s?thru(s,e,{sync:null,ndi:1}):null; }
   else if(k==='stream'){ const s=t.kind==='atem_mini'?mixOut(e,'pgm'):t.kind==='pc_obs'?pcSrc(e):first(e); r=s&&P(e,'stream')?thru(s,e):null; }
   else r=t.kind==='hf_rx'?joinA([1,2].map(j=>hfIn(e,j))):t.kind==='console'&&!local?amix(e):t.kind==='console'?joinA([...apre(e),...dflows(e,1).map(f=>f.sig)]):joinA(apre(e));
   if(r?.a)r={...r,dan:1,via:[...(r.via||[]),e.id]}; } finally{ busy.delete(key); } sigM.set(key,r); return r; }
 function flows(d,k,local){ const out=[]; for(const [id,path] of reach(d)){ if(id===d.id)continue; const e=dev.get(id); if(!feedsNet(e,k)||(local&&T(e).kind==='console'))continue;
   out.push({key:(k==='stream'?'st':k==='dante'?'da':'ndi')+id,kind:k,dev:id,name:L(e),plat:P(e,'plat')||'YouTube',path,enc:T(e).kind.startsWith('ndi')?1:0,
    get sig(){ const s=netSig(e,k,k==='dante'&&T(d).kind==='console'); if(!s)return null; const br=path.slice(0,-1).map((x,i)=>{ const y=path[i+1]; return x.a===y.a||x.a===y.b?x.a:x.b; }); return {...s,via:[...s.via,...br],cab:[...s.cab,...path.map(x=>[x.k,x.c.len])]}; }}); }
  return out.sort((a,b)=>a.enc-b.enc||a.dev-b.dev); }
 const mbps=(k,s,e)=>k==='ndi'?(tier(s.fmt)>2?250:125):k==='stream'?+(P(e,'br')||6):12;
 const use=f=>{ const s=f.sig; if(!s)return; const m=mbps(f.kind,s,dev.get(f.dev)); for(const e of f.path){ e.flows.add(f.key); e.load+=m; } };
 // Pupitres : à quoi chacun sait parler
 const ROLE={ccu:'rcp',ptz_pro:'ptz',switcher:'mix',screen_mgr:'scr'}, roleP=t=>/^(rcp|akhrp|cyrcp)/.test(t.id)?'rcp':/^(awrp|rmip)/.test(t.id)?'ptz':/^atempanel/.test(t.id)?'mix':t.id==='streamdeckxl'?'any':'scr';
 const speaks=(p,d)=>{ const a=T(p), t=T(d), x=roleP(a), y=ROLE[t.kind]; if(!y)return false; const fam=a.family==='*'||t.family===a.family||t.kind==='ccu'&&!!t.family?.startsWith(a.family); return fam&&(x==='any'?y!=='rcp':x===y||x==='rcp'&&y==='ptz'); };
 const ctlOf=d=>{ for(const [id,path] of reach(d)){ const p=dev.get(id); if(id!==d.id&&T(p).kind==='ctl_panel'&&speaks(p,d)&&!(T(d).kind==='ptz_pro'&&roleP(T(p))==='rcp'&&T(p).family!=='*')){ path.forEach(e=>e.ctl.add(id)); return id; } } return undefined; };
 const med=d=>{ const t=T(d), v=[...t.in,...t.out].filter(x=>VIDEO.has(x[2])&&x[2]!==FIB); return isSw(d)?'net':v.some(x=>x[2]===SDI)?'sdi':d.t.replace(/[tr]x$/,''); };

 // Électricité : d'abord les charges, pour savoir ce qui a disjoncté
 const load=new Map(), line=new Map(), trip=new Set(), chain=d=>['pwr','pwr2'].filter(p=>has(d,p)&&I(d,p)).map(p=>{ const L=[]; let c=inC.get(d.id+':'+p); while(c){ L.push(c.a.d+':'+c.a.p,'#'+c.a.d); c=T(dev.get(c.a.d)).kind==='pwr_dist'?inC.get(c.a.d+':in'):null; } return L; });

 function I(d,p){ const c=inC.get(d.id+':'+p); return c?wire(c):null; }
 function wire(c){ if(cst.has(c.id))return cst.get(c.id).sig; const a=dev.get(c.a.d), b=dev.get(c.b.d), pa=a&&port(a,'out',c.a.p), pb=b&&port(b,'in',c.b.p);
  if(!pa||!pb||pa[2]!==pb[2]){ cst.set(c.id,{st:'err',sig:null}); return null; }
  if(pa[2]===FIB&&med(a)!==med(b)){ cst.set(c.id,{st:'err',sig:null}); const n=[a,b].some(isSw); add('err',n?`${L(isSw(a)?a:b)} envoie du réseau sur sa fibre, ${L(isSw(a)?b:a)} attend de la vidéo : même connecteur, mais les deux ne se comprennent pas.`:`${L(a)} et ${L(b)} : ces boîtiers fibre n'utilisent pas le même procédé. Un émetteur HDMI sur fibre ne se lit qu'avec le récepteur du même kit ; seuls les boîtiers SDI sur fibre sont compatibles entre eux.`,[a.id,b.id],'fm'+c.id); return null; }
  if(pa[2]===RF&&isSw(a)!==isSw(b)){ cst.set(c.id,{st:'err',sig:null}); add('err',`${L(a)} et ${L(b)} : un pont Wi-Fi et une liaison vidéo HF ne se comprennent pas.`,[a.id,b.id],'fm'+c.id); return null; }
  const s=O(a,c.a.p); if(cst.has(c.id))return cst.get(c.id).sig;
  const st={st:s?'ok':'idle',sig:null,raw:s}; cst.set(c.id,st); if(!s)return null;
  const k=pa[2], isV=VIDEO.has(k)&&s.v, t=isV?tier(s.fmt):2, max=cableMax(k,c.ht,t,s.range), nm=SIG[k][0], pair=[a.id,b.id];
  st.max=max;
  const ct=(CABLES[k]||[]).find(x=>x[0]===(c.ht||''));
  if(isV&&k===SDI&&ct&&ct[2]<t){ st.st='err'; add('err',`Câble « ${ct[1]} » : il ne tient pas le ${NORM[t]}. Prends un câble 12G.`,pair,'ct'+c.id); return null; }
  if(isV&&pa[3]<t&&k!==RF){ st.st='err'; add('err',`${L(a)} : la sortie « ${pa[1]} » est limitée à ${CAPN[pa[3]]}, impossible d'y sortir du ${fname(s.fmt)}. Choisis un format plus léger.`,pair,'o'+c.id); return null; }
  if(c.len>max){ st.st='err'; const w=isV&&k===SDI?NORM[t]:nm; add('err',`Câble ${nm} de ${c.len} m : trop long pour du ${w} (≈ ${max} m max). Le signal arrive trop affaibli. ${ADV[k]||''}`,pair,'l'+c.id); return null; }
  if(isV&&pb[3]<t&&k!==FIB){ st.st='err'; add('err',`Le signal ${fname(s.fmt)} de « ${s.src} » demande du ${CAPN[t]}, mais l'entrée « ${pb[1]} » de ${L(b)} ne va que jusqu'à ${CAPN[pb[3]]}. Il faut un appareil plus costaud, ou un convertisseur de format pour alléger le signal.`,pair,'i'+c.id); return null; }
  if(isV&&s.hdcp&&(HDCP_NO.has(T(b).kind)&&!(T(b).kind==='paths'&&k!==HDMI))){ st.st='err'; add('err',`${L(b)} : signal HDMI protégé par HDCP (anti-copie). Convertisseurs SDI, mélangeurs, enregistreurs et liaisons HF le refusent : écran noir. Sur l'ordinateur, désactive la lecture protégée (ou ferme la vidéo protégée).`,pair,'h'+c.id); return null; }
  if(isV&&s.hdcp&&[SDI,RF,USB].includes(k)){ st.st='err'; add('err',`${L(a)} : la source est protégée par HDCP (anti-copie), elle n'a pas le droit de sortir en ${nm} : écran noir. Désactive la lecture protégée sur l'ordinateur, ou reste en HDMI.`,pair,'h'+c.id); return null; }
  if(c.len>max*.9&&max<1e4){ st.st='warn'; add('warn',`Câble ${nm} de ${c.len} m proche de la limite (≈ ${max} m) : risque de décrochages avec un câble moyen.`,pair,'w'+c.id); }
  if(s.unstable)st.st='warn';
  st.sig=(isV||s.a)?{...s,cab:[...s.cab,[k,c.len]]}:s; return st.sig; }

 function O(d,p){ const key=d.id+':'+p; if(memo.has(key))return memo.get(key);
  if(busy.has(key)){ if(port(d,'out',p)?.[2]!==MUX)add('err',`Boucle détectée autour de ${L(d)} : un signal ne peut pas revenir sur lui-même.`,[d.id],'loop'+d.id); return null; }
  busy.add(key); let r=null; try{ r=calc(d,p)||null; if(r?.a)r={...r,via:[...(r.via||[]),d.id]}; } finally{ busy.delete(key); } memo.set(key,r); return r; }
 const vins=d=>T(d).in.filter(x=>VIDEO.has(x[2]));
 const first=d=>{ for(const x of vins(d)){ const s=I(d,x[0]); if(s&&s.v)return s; } return null; };
 const pick=(d)=>{ const m=P(d,'inp')||'auto'; if(m==='auto')return first(d); const id=has(d,m)?m:has(d,'h'+m)?'h'+m:m; return has(d,id)?I(d,id):null; };
 const conv=(d,s)=>{ if(!s)return null; const t=P(d,'tgt')||'same', f=t==='same'?s.fmt:t, r=ref(d);
   return thru(s,d,{fmt:f,sync:r&&!fam60(f)?r.gen:(f===s.fmt?s.sync:null),osd:s.osd}); };
 const pgm=d=>+(d.p.pgm??1), pvw=d=>+(d.p.pvw??2);
 const minis=d=>T(d).kind==='atem_mini'; const resync=d=>minis(d)||P(d,'resync');
 function mixIn(d,n){ const p=(minis(d)?'h':'s')+n; if(!has(d,p))return null; const s=I(d,p); if(!s)return null; const f=P(d,'fmt');
   if((minis(d)||T(d).scal)&&fam60(s.fmt)!==fam60(f)&&!s.fmt.includes('p25'))add('info',`${L(d)}, entrée ${n} (${s.src}) : la source est en ${hz(s.fmt)} Hz, le mélangeur en ${hz(f)} Hz. Il convertit tout seul, mais les mouvements peuvent saccader un peu. Mieux vaut régler la source en ${hz(f)} Hz.`,[d.id],'mx'+d.id+n);
   if(minis(d)){ if(tier(s.fmt)>2){ add('err',`${L(d)}, entrée ${n} : la 4K (${s.fmt}) n'est pas acceptée par ce mélangeur HD. Règle la source en 1080, ou passe par un convertisseur de format.`,[d.id],'mx'+d.id+n); return null; } }
   else if(s.fmt!==f&&!T(d).scal){ add('err',`${L(d)}, entrée ${n} (${s.src}) : arrive en ${s.fmt} alors que le mélangeur est en ${f}. Un mélangeur broadcast exige le même format partout : règle la source en ${f} ou passe par un convertisseur de format.`,[d.id],'mx'+d.id+n); return null; }
   return s; }
 const nIn=d=>T(d).in.filter(x=>VIDEO.has(x[2])).length;
 const mv=d=>({v:1,mv:1,fmt:P(d,'fmt')||'1080p50',src:L(d)+' multiview',id:d.id,t:d.t,hue:205,sync:null,via:[d.id],cab:[],tiles:Array.from({length:Math.min(nIn(d),16)},(_,i)=>MIX.has(T(d).kind)?mixIn(d,i+1):I(d,vins(d)[i][0])),pg:pgm(d),pv:pvw(d)});
 function mixOut(d,w){ const f=P(d,'fmt'); if(w==='mv')return mv(d); const n=w==='pgm'?pgm(d):w==='pvw'?pvw(d):+w; const s=mixIn(d,n); return s?thru(s,d,{fmt:f,sync:ref(d)?.gen||null,pgmOf:w==='pgm'?d.id:undefined}):null; }
 const powered=d=>!has(d,'pwr')||!watts(d)||chain(d).some(L=>!L.some(x=>trip.has(x)));
 function watts(d){ const t=T(d); return t.led?t.led.watts*P(d,'cols')*P(d,'rows'):t.specs?.consoW||0; }
 const lens=d=>has(d,'lens')?I(d,'lens'):{ok:1};
 const ndiSel=d=>{ const L=flows(d,'ndi'); return {list:L,cur:L.find(f=>f.key===d.p.sel)||(d.p.sel?null:L[0])||null,on:onNet(d)}; };
 const pcSrc=d=>P(d,'srcin')==='ndi'?ndiSel(d).cur?.sig||null:I(d,'usb');
 const hfIn=(d,j)=>{ const x=I(d,'r'+j); return x?.a&&x.rf===T(d).family?{...x,rf:undefined,lvl:'line'}:null; };
 function muxSigs(d){ const own=vins(d).map(x=>({key:d.id+':'+x[0],s:I(d,x[0])})); const m=has(d,'min')?I(d,'min'):null; return [...own,...(m?.fam==='mediornet'?m.sigs.filter(x=>!own.some(o=>o.key===x.key)):[])]; }
 const mapN=(d,i,n)=>{ const m=d.p.map; const v=Array.isArray(m)?m[i]:m?.['o'+(i+1)]; return v===undefined||v===null?(i<n?i+1:0):+v; };

 // Audio
 const joinA=L=>{ L=L.filter(Boolean); if(!L.length)return null; const m=new Map(); L.forEach(s=>s.src.forEach(x=>m.set(x.id,x))); return {a:1,lvl:'line',src:[...m.values()],cab:L.flatMap(s=>s.cab),via:L.flatMap(s=>s.via||[]),dan:L.some(s=>s.dan)}; };
 // Son transporté dans l'image : celui qu'on a inséré, sinon celui de la machine qui lit la vidéo
 const SOUND=new Set(['laptop','media','media_server','replay']);
 const soundOf=v=>v.aud||(SOUND.has(CAT.get(v.t)?.kind)&&!v.mv?{a:1,lvl:'line',src:[{id:v.id,t:v.t,n:v.src,music:1}],cab:[]}:null);
 const dflows=(d,local)=>flows(d,'dante',local).filter(f=>f.sig);
 const chans=d=>T(d).in.filter(x=>x[2]===XLR);
 function apre(d){ return chans(d).map(x=>{ if(d.p.mute?.includes(x[0]))return null; const s=I(d,x[0]); if(!s?.a)return null; if(T(d).line&&s.lvl==='mic'){ add('warn',`${L(d)} : c'est une entrée ligne, sans préampli. Un micro branché dessus est presque inaudible : passe par une console ou un boîtier de scène.`,[d.id]); return null; } const mu=s.src.filter(z=>z.ph&&s.lvl==='mic'); if(mu.length&&!P(d,'p48')){ add('warn',`${mu[0].n} : micro statique sans alimentation, la voie reste muette. Active le 48 V sur ${L(d)}.`,[mu[0].id,d.id]); return null; } return {...s,lvl:'line',src:s.src.map(z=>({...z,ph:false}))}; }); }
 // Splitter actif : quelle entrée alimente la sortie i (voies liées des boîtiers de presse), et d'où vient le 48 V
 const splitIn=(d,i)=>{ const m=P(d,'mode'); return 'c'+(1+(m==='16'?0:m==='8'?i&2:m==='12'?(i<3?0:3):i)); };
 const p48In=(d,i)=>P(d,'inp')!=='line'&&(P(d,'p48')||(T(d).sense&&['oa','ob'].some(g=>{ const x=dev.get(outC.get(d.id+':'+g+(i+1))?.b.d); return x&&['console','stagebox'].includes(T(x).kind)&&!T(x).line&&P(x,'p48'); })));
 const noPh=(s,z)=>s.lvl==='mic'&&!z&&s.src.some(x=>x.ph);
 const amix=d=>joinA([...apre(d),...dflows(d).map(f=>f.sig)]);

 function calc(d,p){ const t=T(d), k=t.kind, op=port(d,'out',p), ot=op?.[2], i=+(/\d+$/.exec(p)?.[0]||1)-1;
  switch(k){
   case 'cam_broadcast':{ const f=P(d,'fmt'); return src(d,p==='o2'?hd(f):f,{sync:syncOf(d,f)}); }
   case 'cam_cine':case 'pmw300':case 'media':case 'bars':{ const f=P(d,'fmt'); return src(d,f,{sync:syncOf(d,f)}); }
   case 'a6400':case 'laptop':case 'webcam':return src(d,P(d,'fmt'),{hdcp:!!P(d,'hdcp'),osd:!!P(d,'osd')});
   case 'camcorder':case 'ptz':case 'ptz_pro':{ if(!lens(d))return null; const f=P(d,'fmt'); const s=src(d,op[3]<tier(f)?hd(f):f,{sync:syncOf(d,f)}); return s; }
   case 'cam_head': return ot===VF?{vf:1,fam:t.family,s:lens(d)?src(d,P(d,'fmt')):null}:{smpte:1,d,fam:t.family,fmt:P(d,'fmt'),lens:!!lens(d)};
   case 'ccu':{ const h=I(d,'smpte'); if(!h||h.fam!==t.family||!h.lens)return null; const s=src(h.d,h.fmt,{sync:syncOf(d,h.fmt)}); return thru(s,d,{fmt:p==='o3'?hd(h.fmt):h.fmt}); }
   case 'lens':return {lens:1,ok:1,d}; case 'support':return {sup:1,d};
   case 'syncgen':return {gen:d.id}; case 'sync_pro':return ot===TC?{tc:d.id}:{gen:d.id};
   case 'da_ref':return I(d,'in');
   case 'tc_box':return {tc:I(d,'jam')?.tc||d.id};
   case 'da':case 'da_sdi':case 'da_12g':case 'split_hdmi':case 'pass_all':case 'fib_tx':case 'fib_rx':case 'hdbt_tx':case 'hdbt_rx':case 'h2s':case 'h2s12':case 's2h':case 's2h12':return thru(first(d),d);
   case 't_bnc':return thru(first(d),d,{unstable:d.id});
   case 'paths':{ const g=x=>has(d,x)?I(d,x):null; if(p==='loop')return thru(g('sdi')||g('hdmi'),d); if(ot===HDMI||ot===FIB)return thru(g('sdi'),d); return thru(g('hdmi')||g('fib'),d); }
   case 'crossconv':case 'scaler':return conv(d,k==='scaler'?pick(d):first(d));
   case 'frame_sync':{ const s=I(d,'in'), r=ref(d); return thru(s,d,{sync:r?.gen||s?.sync||null}); }
   case 'fs4':return conv(d,I(d,'i'+(i+1)));
   case 'rf_tx':case 'rf_tx_pro':{ const s=first(d); return s?thru(s,d,{sync:null,fam:t.family||'gen',range:t.specs?.porteeM}):null; }
   case 'rf_rx':case 'rf_rx_pro':{ const s=I(d,'rf'); return s&&s.fam===(t.family||'gen')?thru(s,d):null; }
   case 'ndi_dec':{ const f=ndiSel(d).cur; return f?thru(f.sig,d):null; }
   case 'ndi_bidir':{ if(P(d,'mode')==='dec'){ const f=ndiSel(d).cur; return f&&ot!==IP?thru(f.sig,d):null; } return null; }
   case 'capture_usb':{ const s=first(d); return s?thru(s,d,{fmt:hd(s.fmt)}):null; }
   case 'sw_hdmi':return thru(pick(d),d);
   case 'router':case 'router16':{ const n=mapN(d,i,t.in.length); return n?thru(I(d,'i'+n),d):null; }
   case 'atem_mini':return ot===IP?null:mixOut(d,ot===HDMI?P(d,'out'):'pgm');
   case 'switcher':case 'atem_sdi':case 'mix_sdi4':{ if(/^pgm/.test(p))return mixOut(d,'pgm'); if(p==='pvw')return mixOut(d,'pvw'); if(p==='aux')return mixOut(d,P(d,'aux')||'pgm'); if(ot===USB)return mixOut(d,'pgm'); const m=mv(d); return {...m,fmt:tier(m.fmt)>op[3]?hd(m.fmt):m.fmt}; }
   case 'multiviewer':return mv(d);
   case 'screen_mgr':{ if(p==='mv')return mv(d); const n=Array.isArray(d.p.map)?+d.p.map[i]:NaN; const s=n===0?null:n>0?I(d,'i'+n):first(d); if(!s)return null; const o=conv(d,s); const q=+P(d,'pip'); if(q&&has(d,'i'+q)){ const z=I(d,'i'+q); if(z&&z!==s)o.pip=z; } return o; }
   case 'hyperdeck':case 'hyperdeck_mini':return thru(I(d,P(d,'inp')),d);
   case 'rec_hdmi':return thru(I(d,'in'),d);
   case 'multirec':return mv(d);
   case 'replay':{ const s=I(d,'s'+(P(d,'src')||1)); return s?thru(s,d,{sync:ref(d)?.gen||null,replay:P(d,'speed')}):null; }
   case 'streamer':return ot===IP?null:thru(first(d),d);
   case 'mon_sdi':case 'mon_12g':case 'mon_field':case 'monitor':return thru(I(d,'in'),d);
   case 'mux':return {fam:t.family,sigs:vins(d).map(x=>({key:d.id+':'+x[0],s:thru(I(d,x[0]),d)}))};
   case 'demux':{ const m=I(d,'m'); if(!m||m.fam!==t.family)return null; const s=m.sigs[i]?.s; const c=inC.get(d.id+':m'); return s?thru(s,d,{cab:[...s.cab,[MUX,c.len]]}):null; }
   case 'mediornet':{ if(ot===MUX)return {fam:'mediornet',sigs:muxSigs(d)}; const L=muxSigs(d), r=d.p.route?.[p]; const x=r==='-'?null:r?L.find(z=>z.key===r):L[i]; return x?.s?thru(x.s,d):null; }
   case 'media_server':{ if(!powered(d))return null; const f=P(d,'fmt'), c=P(d,'content')||'clip'; if(c!=='clip'&&has(d,c)){ const s=I(d,c); return s?thru(s,d,{fmt:f,sync:syncOf(d,f)}):null; } const s=src(d,op[3]<tier(f)?hd(f):f,{sync:syncOf(d,f)}); return s; }
   case 'cvt_tx':return {fam:t.family,led:t.in.map(x=>I(d,x[0]))};
   case 'cvt_rx':{ const m=I(d,'m'); return m?.led&&m.fam===t.family?m.led[i]||null:null; }
   case 'embed':{ const s=I(d,'sdi'), v=s?.v?s:null; if(ot===XLR)return v?soundOf(v):null; const a=joinA(chans(d).map(x=>I(d,x[0])).filter(x=>x?.a&&x.lvl!=='mic')); return v?thru(v,d,a?{aud:a}:{}):null; }
   case 'led_proc':{ const x={data:1,proc:d.id,px:t.specs?.pixelsParPort||65e4,sig:thru(pick(d),d)}; return ot===MUX?{fam:'nova',led:Array(10).fill(x)}:x; }
   case 'com_matrix':return {com:t.family}; case 'com_antenna':{ const c=I(d,'com'); return c&&c.com===t.family?c:null; }
   case 'pwr_in':return {pw:[d.id]}; case 'pwr_dist':{ const s=I(d,'in'); return s?{pw:[...s.pw,d.id]}:null; }
   case 'mic':return {a:1,lvl:'mic',src:[{id:d.id,t:d.t,n:L(d),ph:!!t.phantom}],cab:[]};
   case 'player':return {a:1,lvl:'line',src:[{id:d.id,t:d.t,n:L(d),music:1}],cab:[]};
   case 'hf_tx':return {a:1,rf:t.family,lvl:'mic',src:[{id:d.id,t:d.t,n:L(d)}],cab:[]};
   case 'hf_rx':return ot===IP?null:hfIn(d,i+1);
   case 'console':case 'djmix':return ot===IP?null:amix(d);
   case 'stagebox':return ot===IP?null:joinA(dflows(d).map(f=>f.sig));
   case 'asplit':{ const c=splitIn(d,i), s=I(d,c), z=p48In(d,+c.slice(1)-1); if(!s?.a||noPh(s,z))return null; const up=t.sense?P(d,'gain')==='40'&&p[1]!=='c':P(d,'inp')==='mic'; return {...s,lvl:s.lvl==='mic'&&!up?'mic':'line',src:s.src.map(x=>({...x,ph:false}))}; }
   case 'adyn':{ const s=I(d,'c'+(i+1)); return s?.a&&!noPh(s,0)?s:null; }
   case 'aproc':return I(d,'in'+(i%2+1))||I(d,'in1');
   case 'amp':{ if(!powered(d))return null; const s=I(d,'i'+(i+1)); return s?.a?{...s,lvl:'hp',amp:t.family,ampId:d.id}:null; }
   case 'iem_tx':{ const s=I(d,'in'); return s?.a?{...s,rf:t.family}:null; }
  } return null; }

 for(const d of S.devs){ const w=watts(d), C=w?chain(d):[]; for(const c of C)for(const x of c){ const M=x[0]==='#'?load:line, k=x[0]==='#'?+x.slice(1):x; M.set(k,(M.get(k)||0)+w/C.length); } }
 for(const [k,w] of line)if(w>3680)trip.add(k); for(const [k,w] of load)if(w>(T(dev.get(k)).specs?.puissanceMaxW||1e9))trip.add('#'+k);

 const used=new Set(S.cables.flatMap(c=>[c.a.d,c.b.d]));
 // Passe 2 : état de chaque appareil
 const info=new Map();
 for(const d of S.devs){ const t=T(d), k=t.kind, r={st:'idle',msg:'',scr:undefined}; info.set(d.id,r); const f=P(d,'fmt');
  const ok=(m,s='ok')=>{r.st=s;r.msg=m;}; const bad=vins(d).some(x=>{const c=inC.get(d.id+':'+x[0]);return c&&(wire(c),cst.get(c.id).st==='err');});
  t.in.forEach(x=>I(d,x[0])); t.out.forEach(x=>O(d,x[0]));
  const tcWarn=(what)=>{ if(has(d,'tc')&&!I(d,'tc'))add('warn',what,[d.id]); };
  const show=s=>{ if(s&&!s.v)s=null; r.scr=s||null; if(s){ ok(`${fname(s.fmt)} · ${s.src}`,s.unstable?'warn':'ok'); if(s.osd)add('warn',`${s.src} : les infos de l'appareil (batterie, réglages…) sont incrustées dans l'image HDMI. Désactive-les avant le direct.`,[s.id]); } else r.msg=bad?'Signal refusé':'Aucun signal'; };
  const need=()=>{ if(!powered(d)){ r.st='pwr'; if(chain(d).length){ r.msg='Hors tension : le disjoncteur a sauté'; r.off=1; r.scr=null; return true; } r.msg='Hors tension : branche le secteur'; r.off=1; r.scr=null; if(used.has(d.id))add('warn',`${L(d)} n'est pas alimenté : branche-le sur une prise ou un répartiteur powerCON TRUE1 (il consomme environ ${watts(d).toLocaleString('fr-FR')} W).`,[d.id]); return true; } return false; };
  if(['cam_broadcast','cam_cine','pmw300','media','bars'].includes(k)){ const y=syncOf(d,f); ok(fname(f)+(y?' · genlock':'')); }
  else if(['a6400','laptop','webcam','ptz'].includes(k))ok(fname(f)+(P(d,'hdcp')?' · HDCP':''));
  else if(['camcorder','ptz_pro','cam_head'].includes(k)){ const l=lens(d); if(!l){ ok(fname(f),'warn'); add('warn',`${L(d)} : aucune optique montée sur la monture : pas d'image (noir). Monte une optique compatible.`,[d.id]); } else { ok(fname(f)+(has(d,'ref')&&syncOf(d,f)?' · genlock':''));
     if(l.d&&T(l.d).tags?.includes('HD')&&tier(f)>2){ r.st='warn'; add('warn',`${L(l.d)} : optique HD sur une caméra qui tourne en 4K : l'image manque de piqué. Prends une optique « UHD ».`,[d.id,l.d.id]); } }
     const m=has(d,'mount')&&I(d,'mount'); if(m){ const lw=l?.d?T(l.d).specs?.poidsKg||0:0, w=(t.specs?.poidsKg||0)+lw, mx=T(m.d).specs?.chargeMaxKg||1e9; if(w>mx){ r.st='err'; add('err',`${L(m.d)} : caméra + optique = ${w.toFixed(1).replace('.',',')} kg, mais ${T(m.d).name} ne porte que ${String(mx).replace('.',',')} kg. La tête ne tient plus l'équilibre : prends un support plus costaud.`,[d.id,m.d.id]); } else if(lw>20&&mx<45){ r.st='err'; add('err',`${L(d)} : une optique box de plus de 20 kg doit être posée sur une tête lourde (Vision 250, Cine 30).`,[d.id,m.d.id]); } }
     if(k==='ptz_pro'){ r.ctl=ctlOf(d); if(r.ctl)r.msg+=' · piloté par '+L(dev.get(r.ctl)); if(inC.has(d.id+':ctl')&&outC.has(d.id+':ip'))add('info',`${L(d)} n'a qu'une seule prise RJ45 en vrai : le même câble vers le switch porte l'image NDI et le pilotage. Le deuxième câble ne sert à rien.`,[d.id]); } }
  else if(k==='ccu'){ const h=I(d,'smpte'); if(!h)r.msg='En attente de la tête (SMPTE)'; else if(h.fam!==t.family){ ok('Tête incompatible','err'); add('err',`${L(d)} : cette CCU ne parle qu'aux têtes de sa famille. La tête branchée n'est pas compatible : la liaison SMPTE ne s'établit pas.`,[d.id,h.d.id]); } else if(!h.lens)ok('Tête sans optique','warn'); else { const y=syncOf(d,h.fmt); r.ctl=ctlOf(d); ok(fname(h.fmt)+(y?' · genlock':'')+(r.ctl?' · RCP : '+L(dev.get(r.ctl)):' · sans RCP')); } }
  else if(k==='ctl_panel'){ const X=[...reach(d).keys()].filter(i=>i!==d.id).map(i=>dev.get(i)).filter(x=>ROLE[T(x).kind]), G=X.filter(x=>speaks(d,x)); if(!X.length)ok(onNet(d)?'Sur le réseau, rien à piloter':'Télécommande prête'); else if(G.length)ok(`Pilote ${G.map(L).join(', ')}`); else { ok('Aucun appareil compatible','warn'); add('warn',`${L(d)} ne sait pas piloter ${L(X[0])} : ce n'est pas la bonne marque ou pas le bon type de pupitre. Prends celui de la même gamme.`,[d.id]); } }
  else if(k==='lens')ok(`${String(t.specs?.poidsKg??'')} kg · ${(t.tags||[]).slice(0,1)}`.replace('.',','));
  else if(k==='support')ok(`Charge max ${String(t.specs?.chargeMaxKg??'?').replace('.',',')} kg`);
  else if(k==='syncgen'||k==='sync_pro')ok((P(d,'type')==='bb'?'Black burst':'Tri-level')+' 50 Hz'+(k==='sync_pro'?' · TC maître':''));
  else if(k==='da_ref'){ if(I(d,'in'))ok('Synchro distribuée'); else r.msg='Pas de synchro en entrée'; }
  else if(k==='tc_box'){ const j=I(d,'jam'); ok(j?'Calé sur '+L(dev.get(j.tc)):'Libre (non calé sur un maître)'); }
  else if(MIX.has(k)){ const n=nIn(d), good=[]; for(let i=1;i<=n;i++)if(mixIn(d,i))good.push(i); const any=good.length; const g=ref(d)?.gen; r.good=good;
     if(!resync(d)&&any){ if(!g){ r.st='warn'; add('warn',`${L(d)} n'a pas de synchro sur son entrée REF : ni lui ni les sources ne sont calés sur le même rythme. Ajoute un générateur de synchro.`,[d.id]); } else for(const i of good){ const s=mixIn(d,i); if(s.sync!==g){ r.st='warn'; add('warn',`${L(d)}, entrée ${i} (${s.src}) n'est pas synchronisée sur la même synchro que le mélangeur : à la coupe, l'image va sauter. Branche la synchro sur la source (genlock), ou fais-la passer par un convertisseur/scaler avec REF (frame sync).`,[d.id]); } } }
     if(k==='switcher')r.ctl=ctlOf(d);
     const p=mixOut(d,'pgm'); r.msg=`PGM 1 : ${p?p.src:'noir'} · ${f}`; if(r.st!=='warn')r.st='ok'; if(bad||(!any&&vins(d).some(x=>I(d,x[0]))))r.st='err'; if(!any&&r.st==='ok')r.st='idle';
     if(k==='atem_mini'&&P(d,'stream')&&p&&onNet(d))r.msg+=' · STREAM'; }
  else if(['hyperdeck','hyperdeck_mini','rec_hdmi'].includes(k)){ const s=O(d,k==='rec_hdmi'?'out':'sdi'); if(d.p.rec){ if(s){ ok('● REC '+fname(s.fmt),'rec'); } else { ok('● REC (noir)','err'); add('err',`${L(d)} enregistre… du noir : aucun signal valide sur l'entrée ${String(P(d,'inp')||'HDMI').toUpperCase()}.`,[d.id]); } } else if(s)ok('Prêt · '+s.src); else r.msg='En attente'; r.scr=s; r.rec=!!(d.p.rec&&s); }
  else if(k==='multirec'){ const four=t.id==='kiproultra'; let ch=[]; const used=new Set(); for(const x of vins(d)){ const s=I(d,x[0]); const n=x[0].slice(-1); if(s&&!used.has(n)){ used.add(n); ch.push({n,s}); } } if(four&&ch.length>1&&ch.some(c=>tier(c.s.fmt)>2)){ add('warn',`${L(d)} : en 4K, cette machine n'enregistre qu'un seul canal. Les autres entrées sont ignorées : passe-les en HD ou prends un deuxième enregistreur.`,[d.id]); ch=ch.filter(c=>tier(c.s.fmt)>2).slice(0,1); }
     r.ch=ch; r.scr=ch.length?mv(d):null; if(d.p.rec){ if(!ch.length){ ok('● REC (noir)','err'); add('err',`${L(d)} enregistre… du noir : aucun canal n'a de signal.`,[d.id]); } else { ok(`● REC · ${ch.length} canal(aux)`+(I(d,'tc')?' · TC ext.':''),'rec'); r.rec=true; tcWarn(`${L(d)} : pas de timecode externe sur l'entrée TC : les canaux auront le timecode interne de la machine. Pour caler plusieurs machines, branche un timecode commun.`); } } else if(ch.length)ok(`Prêt · ${ch.length} canal(aux)`); else r.msg='En attente'; }
  else if(k==='replay'){ const n=vins(d).filter(x=>I(d,x[0])).length; r.scr=O(d,'r1'); if(n){ ok(`${n} caméra(s) enregistrée(s) · replay Rec ${P(d,'src')} à ${P(d,'speed')} %`); if(!ref(d)){ r.st='warn'; add('warn',`${L(d)} : un serveur de replay doit être genlocké sur la synchro de la régie, sinon ses replays sautent à la coupe.`,[d.id]); } if(!I(d,'tc')){ r.st='warn'; tcWarn(`${L(d)} : pas de timecode sur l'entrée TC : impossible de retrouver un moment précis du direct. Branche le timecode maître.`); } } else r.msg='Rien à rejouer'; }
  else if(['streamer','bonding','pc_obs'].includes(k)){ const s=k==='pc_obs'?pcSrc(d):first(d); if(k==='pc_obs'&&P(d,'srcin')==='ndi'){ const n=ndiSel(d); r.ndi=n.list; if(n.cur)use(n.cur); } r.scr=k==='pc_obs'?s||null:undefined; if(s)ok(P(d,'stream')?`${P(d,'plat')} · ${P(d,'br')||6} Mb/s`:'Prêt, diffusion coupée'); else r.msg='Pas de source'; r.live=!!(s&&P(d,'stream')); }
  else if(k==='internet'){ const F=flows(d,'stream').filter(f=>f.sig), s=F[0]&&{...F[0],sig:F[0].sig}; F.forEach(use); if(s){ r.scr=s.sig; r.live=s; r.aud=soundOf(s.sig); ok('EN DIRECT · '+s.plat+(r.aud?' · avec son':' · muet')); } else { r.scr=null; r.msg='Hors ligne'; if(flows(d,'ndi').length){ r.st='err'; r.msg='Flux NDI : pas un stream'; add('err',"Des flux NDI arrivent jusqu'à Internet, mais le NDI ne sort pas du réseau local. Il faut un encodeur de streaming (RTMP) pour diffuser.",[d.id]); } } }
  else if(['mon_sdi','mon_12g','mon_field','tv'].includes(k))show(I(d,'in'));
  else if(['projo','led','monitor','flat','display'].includes(k)){ if(!need())show(pick(d)); }
  else if(k==='projector'){ if(!need()){ const s=pick(d); show(s); const w=P(d,'dist')/P(d,'ratio'), lx=Math.round((t.specs?.lumens||1e4)/(w*w*9/16)); r.lux=lx; r.w=w; if(s){ r.msg+=` · ${w.toFixed(1).replace('.',',')} m · ${lx} lux`; if(lx<300){ r.st='warn'; add('warn',`${L(d)} : image de ${w.toFixed(1).replace('.',',')} m de base pour ${t.specs.lumens.toLocaleString('fr-FR')} lumens, soit environ ${lx} lux : l'image sera pâle dans une salle éclairée. Rapproche le projecteur, prends une optique plus longue ou un projecteur plus puissant.`,[d.id]); } } } }
  else if(k==='viewfinder'){ const s=I(d,'in'); r.scr=null; if(!s)r.msg='Aucun signal'; else if(s.fam.split('_')[0]!==t.family.split('_')[0]){ ok('Viseur incompatible','err'); add('err',`${L(d)} : le connecteur viseur est propriétaire, ce viseur ne va pas sur cette tête de caméra.`,[d.id]); } else show(s.s); }
  else if(k==='led_wall'){ const a=I(d,'da'),b=I(d,'db'), px=t.led.px[0]*P(d,'cols')*t.led.px[1]*P(d,'rows'); r.scr=null; r.px=px; if(!need()){ const s=(a||b)?.sig; if(!a&&!b)r.msg='Aucune data'; else if(!s)r.msg='Processeur sans image'; else { const cap=(a?.px||0)+(b?.px||0); show(s); r.msg=`${t.led.px[0]*P(d,'cols')} × ${t.led.px[1]*P(d,'rows')} px · ${s.src}`; if(px>cap){ r.st='err'; r.part=cap/px; add('err',`${L(d)} : ${px.toLocaleString('fr-FR')} pixels à piloter, mais ${+!!a+ +!!b} port(s) data ne pilotent qu'environ ${cap.toLocaleString('fr-FR')} pixels. Une partie du mur reste noire : ajoute une boucle data (Data B) ou réduis le nombre de dalles.`,[d.id]); } } } }
  else if(k==='led_proc'){ const s=pick(d); if(s)ok(`${fname(s.fmt)} · ${(t.specs?.pixelsParPort||65e4).toLocaleString('fr-FR')} px par port`); else r.msg="En attente d'image"; }
  else if(k==='media_server'){ if(!need())ok(fname(f)+(syncOf(d,f)?' · genlock':'')); }
  else if(k==='com_matrix')ok(`${t.brand} · ${t.out.length} ports`);
  else if(['com_antenna','com_panel','com_beltpack'].includes(k)){ const c=I(d,k==='com_beltpack'?'dect':'com'); if(!c)r.msg='Pas relié aux ordres'; else if(c.com!==t.family){ ok('Incompatible','err'); add('err',`${L(d)} ne se connecte qu'aux systèmes de sa gamme : pas d'ordres possibles avec ce système.`,[d.id]); } else { ok('Relié aux ordres'); r.com=1; } }
  else if(k==='rf_rx'||k==='rf_rx_pro'){ const s=I(d,'rf'); if(!s)r.msg='Pas de liaison'; else if(s.fam!==(t.family||'gen')){ ok('Émetteur incompatible','err'); add('err',`${L(d)} : ce récepteur ne parle qu'aux émetteurs de sa gamme. L'émetteur en face n'est pas compatible : pas d'image.`,[d.id]); } else ok(`${fname(s.fmt)} · ~1 image de latence`); }
  else if(k==='cvt_tx'){ const n=t.in.filter(x=>I(d,x[0])).length; n?ok(`${n} port(s) data sur la fibre`):r.msg='En attente data LED'; }
  else if(k==='cvt_rx'){ const m=I(d,'m'); if(!m)r.msg='En attente fibre'; else if(!m.led||m.fam!==t.family){ ok('Fibre illisible','err'); add('err',`${L(d)} : cette fibre ne transporte pas de data LED. Il faut un CVT ou une sortie OPT de processeur Novastar en face.`,[d.id]); } else ok(`${m.led.filter(Boolean).length} port(s) data reçu(s)`); }
  else if(k==='embed'){ const s=I(d,'sdi'), A=chans(d).map(x=>I(d,x[0])).filter(x=>x?.a), v=s?.v?soundOf(s):null; r.vu=A.length||(v?1:0); if(A.some(x=>x.lvl==='mic'))add('warn',`${L(d)} : niveau micro sur une entrée ligne, on n'entendrait presque rien. Passe par une console.`,[d.id]); if(!s?.v)r.msg=A.length?"Son présent, pas d'image":'En attente SDI'; else ok(`${fname(s.fmt)} · `+(A.length?'♪ '+(joinA(A).src.map(x=>x.n).join(', '))+' inséré':v?'♪ '+v.src.map(x=>x.n).join(', '):'pas de son dans ce signal')); }
  else if(k==='mux'){ const n=vins(d).filter(x=>I(d,x[0])).length; n?ok(`${n} signal(aux) sur la fibre`):r.msg='En attente SDI'; }
  else if(k==='demux'){ const m=I(d,'m'); if(!m)r.msg='En attente fibre'; else if(m.fam!==t.family){ ok('Fibre illisible','err'); add('err',`${L(d)} : cette fibre vient d'un multiplexeur d'une autre marque. Un démultiplexeur ${t.brand} ne sait pas la lire.`,[d.id]); } else ok(`${m.sigs.filter(x=>x.s).length} signal(aux) reçu(s)`); }
  else if(k==='mediornet'){ const m=I(d,'min'); if(m&&m.fam!=='mediornet'){ ok('Fibre illisible','err'); add('err',`${L(d)} : la fibre reçue ne vient pas d'un autre MediorNet : impossible de la lire.`,[d.id]); } else ok(`${muxSigs(d).filter(x=>x.s).length} signal(aux) sur le réseau MediorNet`); r.routes=muxSigs(d).filter(x=>x.s); }
  else if(isSw(d)){ const n=['ndi','dante','stream'].flatMap(x=>flows(d,x)).filter(f=>f.kind!=='stream'||f.sig).length; r.net=n; if(onNet(d))ok(`${n} flux`); else r.msg='Rien de branché'; }
  else if(k==='ndi_dec'||k==='ndi_bidir'){ const enc=k==='ndi_bidir'&&P(d,'mode')!=='dec'; if(enc){ const s=first(d); s?ok('Encodeur · flux NDI '+L(d)):r.msg="Encodeur · en attente d'image"; } else { const n=ndiSel(d); r.ndi=n.list; if(n.cur)use(n.cur); if(!n.on)r.msg='Pas de réseau'; else if(!n.cur)r.msg='Aucun flux NDI'; else ok('Reçoit : '+n.cur.name); } }
  else if(k==='mic')ok(t.phantom?'Statique · 48 V requis':'Dynamique');
  else if(k==='hf_tx')ok((t.tags||[]).join(' · '));
  else if(k==='player')ok('Sortie ligne');
  else if(k==='hf_rx'){ let n=0; for(const x of ['r1','r2']){ const s=I(d,x); if(!s)continue; if(s.rf!==t.family){ r.st='err'; add('err',`${L(d)} : ce récepteur ne parle qu'aux émetteurs de sa gamme. « ${s.src[0].n} » n'est pas compatible : pas de son.`,[d.id]); } else n++; } r.vu=n; if(n)ok(`${n} micro(s) reçu(s)`,r.st==='err'?'err':'ok'); else r.msg=r.st==='err'?'Émetteur incompatible':'Pas de micro HF'; }
  else if(k==='console'||k==='djmix'||k==='stagebox'){ const L=chans(d).filter(x=>I(d,x[0])).length, D=dflows(d); if(k!=='stagebox'||t.out.some(x=>x[2]===XLR&&outC.has(d.id+':'+x[0])))D.forEach(use); const m=k==='stagebox'?joinA(apre(d)):amix(d); r.vu=m?m.src.length:0; r.srcs=m?.src||[]; if(L||D.length)ok(`${L} voie(s)`+(D.length?` · ${D.length} flux Dante`:'')+(P(d,'p48')?' · 48 V':''),m||k==='stagebox'?'ok':'warn'); else r.msg='Aucune source'; }
  else if(k==='asplit'){ const A=chans(d).filter(x=>I(d,x[0])?.a); r.vu=A.length; let bad=0;
     for(const x of A){ const s=I(d,x[0]), i=+x[0].slice(1)-1, z=p48In(d,i); if(noPh(s,z)){ bad++; const m=s.src.find(q=>q.ph); add('warn',`${m.n} : micro statique sans alimentation, il reste muet sur toutes les sorties. ${P(d,'inp')==='line'?`Passe les entrées de ${L(d)} sur « Micro », puis active le 48 V.`:`Active le 48 V sur ${L(d)}${t.sense?', ou sur la console branchée en sortie A ou B':' : celui des consoles ne traverse pas ce splitter'}.`}`,[m.id,d.id]); } else if(P(d,'inp')==='line'&&s.lvl==='mic'){ bad++; add('warn',`${L(d)} : un micro sur une entrée réglée en ligne, le son est presque inaudible. Passe les entrées sur « Micro ».`,[d.id]); } }
     const idle=A.filter(x=>t.out.every((o,i)=>splitIn(d,+/\d+$/.exec(o[0])[0]-1)!==x[0])); if(idle.length){ bad++; add('warn',`${L(d)} : ${idle.map(x=>x[1]).join(', ')} ne sort nulle part avec cette répartition. Change la répartition ou l'entrée utilisée.`,[d.id]); }
     if(A.length)ok(`${A.length} entrée(s) · ${t.out.filter(o=>outC.has(d.id+':'+o[0])).length} sortie(s)`+(A.some(x=>p48In(d,+x[0].slice(1)-1))?' · 48 V':''),bad?'warn':'ok'); else r.msg='En attente audio'; }
  else if(k==='adyn'){ const A=chans(d).map(x=>I(d,x[0])).filter(s=>s?.a); r.vu=A.length; if(!A.length)r.msg='En attente audio'; else { const mic=A.some(s=>s.lvl==='mic'), same=A.length===2&&!P(d,'link')&&A[0].src.map(x=>x.id).sort().join()===A[1].src.map(x=>x.id).sort().join(); ok(`${t.fx} · ${A.length} canal(aux)`+(P(d,'link')?' liés':''),mic||same?'warn':'ok');
     if(mic)add('warn',`${L(d)} : niveau micro sur une entrée ligne. Il n'a ni préampli ni 48 V : place-le après une console ou un récepteur HF.`,[d.id]); else if(same)add('warn',`${L(d)} : les deux canaux traitent le même son stéréo sans être liés, l'image peut se déplacer d'un côté à l'autre. Active « Lier les deux canaux ».`,[d.id]); } }
  else if(k==='aproc'){ I(d,'in1')||I(d,'in2')?ok('Signal traité'):r.msg='En attente audio'; }
  else if(k==='amp'){ if(!need()){ const n=t.in.filter(x=>x[2]===XLR&&I(d,x[0])).length; r.vu=n; for(const x of t.in){ const s=x[2]===XLR&&I(d,x[0]); if(s&&s.lvl==='mic'){ r.st='warn'; add('warn',`${L(d)} : niveau micro sur une entrée ligne, le son est presque inaudible. Passe par une console.`,[d.id]); } } n?ok(`${n} canal(aux) actif(s)`,r.st==='warn'?'warn':'ok'):r.msg='En attente audio'; } }
  else if(k==='speaker'){ const s=I(d,'in'); if(s?.a){ r.play=s; ok('♪ '+s.src.map(x=>x.n).join(', ')); if(t.amps&&!t.amps.includes(dev.get(s.ampId)?.t)){ r.st='warn'; add('warn',`${L(d)} : le ${T(dev.get(s.ampId)).name} n'a ni le preset ni la puissance pour cette enceinte. Il lui faut un ${t.amps.map(x=>CAT.get(x).name).join(' ou ')}.`,[d.id]); } if(s.amp!==t.family){ r.st='warn'; add('warn',`${L(d)} : l'ampli n'est pas de la même marque, il n'a pas le preset de cette enceinte. Le son est mal corrigé et l'enceinte moins bien protégée.`,[d.id]); } } else r.msg='Silence'; }
  else if(k==='speaker_act'){ if(!need()){ const s=I(d,'in'); if(s?.a){ if(s.src.some(x=>x.ph)){ ok('Micro muet','warn'); add('warn',`${L(d)} : micro statique branché en direct, il n'a pas de 48 V. Passe par une console.`,[d.id]); } else { r.play=s; ok('♪ '+s.src.map(x=>x.n).join(', ')+(s.lvl==='mic'&&t.micin?' · entrée en MIC':''),s.lvl==='mic'&&!t.micin?'warn':'ok'); if(s.lvl==='mic'&&!t.micin)add('warn',`${L(d)} : niveau micro sur une entrée ligne, le son est très faible. Passe par une console.`,[d.id]); } } else r.msg='Silence'; } }
  else if(k==='iem_tx'||k==='iem_rx'){ const s=I(d,'in'); if(s?.a){ ok('♪ '+s.src.map(x=>x.n).join(', ')); r.play=k==='iem_rx'?s:0; } else r.msg='En attente audio'; }
  else if(k==='pwr_in'||k==='pwr_dist')r.msg=k==='pwr_dist'&&!I(d,'in')?"Pas d'arrivée électrique":'';
  else if(k==='net_end')onNet(d)?ok('Sur le réseau'):r.msg='Pas relié au réseau';
  else if(k==='accessory')ok(t.blurb);
  else if(k==='t_bnc'){ if(first(d)){ ok('Dédoublé… mais instable','warn'); add('warn',`${L(d)} : un T BNC ne respecte plus l'impédance de 75 Ω. Le signal se réfléchit dans les câbles : images qui sautent, décrochages au pire moment. Remplace-le par un distributeur (DA).`,[d.id]); } else r.msg='En attente SDI'; }
  else if(k==='router'||k==='router16'){ const n=vins(d).filter(x=>I(d,x[0])).length; n?ok(`${n} entrée(s) active(s)`):r.msg='Aucune entrée'; }
  else if(k==='screen_mgr'){ const n=vins(d).filter(x=>I(d,x[0])).length; r.ctl=ctlOf(d); n?ok(`${n} source(s) · sorties ${P(d,'tgt')}`):r.msg='0 source'; }
  else if(k==='multiviewer'){ const n=vins(d).filter(x=>I(d,x[0])).length; n?ok(`${n} / ${vins(d).length} sources`):r.msg='En attente'; }
  else { const s=['scaler','crossconv'].includes(k)?(k==='scaler'?pick(d):first(d)):first(d); if(s){ const o=['scaler','crossconv','fs4'].includes(k)?conv(d,s):s; ok(o.fmt!==s.fmt?`${s.fmt} → ${o.fmt}${ref(d)?' · frame sync':''}`:fname(s.fmt)+(has(d,'ref')?(ref(d)?' · recalé':' · sans REF'):''));
      if(k==='frame_sync'&&!ref(d)){ r.st='warn'; add('warn',`${L(d)} : aucune synchro sur l'entrée REF, l'image passe sans être recalée.`,[d.id]); }
      if(o!==s&&fam60(o.fmt)!==fam60(s.fmt)&&!s.fmt.includes('p25'))add('info',`${L(d)} : conversion de cadence ${hz(s.fmt)} Hz → ${hz(o.fmt)} Hz. Ça marche, mais les mouvements peuvent saccader un peu.`,[d.id]); } else r.msg='En attente '+(vins(d).length===1?SIG[vins(d)[0][2]][0]:'de signal'); }
  if(bad&&r.st!=='rec'&&!MIX.has(k)&&r.st!=='warn')r.st=r.st==='ok'?'ok':'err';
 }
 // Réseau : ce qui passe vraiment dans chaque câble
 for(const e of edge.values()){ const st=cst.get(e.c.id), F=[...e.flows], near=[e.a,e.b].some(i=>{ const d=dev.get(i), K=T(d).kind; return !isSw(d)&&(K==='ctl_panel'||['ndi','stream','dante'].some(x=>feedsNet(d,x)&&netSig(d,x))); });
  st.raw={net:1,flows:F,ctl:[...e.ctl],mbps:e.load,cap:e.cap}; if(F.length||e.ctl.size||near)st.st='ok';
  const nm=[L(dev.get(e.a)),L(dev.get(e.b))].join(' ↔ '), v=`${Math.round(e.load)} Mb/s pour ${e.cap.toLocaleString('fr-FR')} Mb/s`;
  if(e.load>e.cap){ st.st='err'; add('err',`Réseau saturé entre ${nm} : ${v}. Les images gèlent. Passe sur des ports 10 Gb/s ou répartis les flux.`,[e.a,e.b],'nb'+e.c.id); } else if(e.load>e.cap*.75){ st.st='warn'; add('warn',`Réseau très chargé entre ${nm} : ${v}. Garde 25 % de marge, sinon les images finissent par geler.`,[e.a,e.b],'nb'+e.c.id); } }
 for(const d of S.devs)if(isSw(d)){ const r=info.get(d.id), mx=Math.max(0,...(edges.get(d.id)||[]).map(e=>e.load)); if(r.net!==undefined&&onNet(d))r.msg+=` · ${Math.round(mx)} Mb/s max par port`; }
 for(const [k,w] of line)if(w>3680){ const [id,p]=k.split(':'), d=dev.get(+id); add('err',`${L(d)} : le départ « ${port(d,'out',p)[1]} » alimente ${Math.round(w).toLocaleString('fr-FR')} W, plus que les 16 A (3 680 W) d'une ligne TRUE1.`,[d.id]); info.get(d.id).st='err'; }
 for(const d of S.devs){ const k=T(d).kind; if(k!=='pwr_in'&&k!=='pwr_dist')continue; const w=Math.round(load.get(d.id)||0), mx=T(d).specs.puissanceMaxW, r=info.get(d.id); if(r.msg)continue; r.msg=`Charge ${w.toLocaleString('fr-FR')} W / ${mx.toLocaleString('fr-FR')} W`; if(r.st!=='err')r.st='ok'; if(w>mx){ r.st='err'; r.msg='DISJONCTÉ · '+r.msg; add('err',`${L(d)} : ${w.toLocaleString('fr-FR')} W branchés pour ${mx.toLocaleString('fr-FR')} W disponibles. Le disjoncteur saute : tout ce qui est derrière s'éteint. Répartis les appareils sur d'autres arrivées.`,[d.id]); } else if(w>mx*.9){ r.st='warn'; add('warn',`${L(d)} : ${w.toLocaleString('fr-FR')} W sur ${mx.toLocaleString('fr-FR')} W : c'est limite, un appel de courant au démarrage peut faire sauter le disjoncteur.`,[d.id]); } }
 S.cables.forEach(wire); for(const c of S.cables){ const x=dev.get(c.a.d); if(x&&/^pwr_/.test(T(x).kind)&&(trip.has(c.a.d+':'+c.a.p)||trip.has('#'+c.a.d))&&cst.get(c.id))cst.get(c.id).st='err'; }
 for(const i of issues)if(i.lvl==='err'||i.lvl==='warn'){ const r=info.get(i.ids[i.ids.length-1]); if(r&&i.lvl==='err'&&r.st!=='rec'&&r.st!=='pwr')r.st='err'; }
 issues.sort((a,b)=>'err warn info'.indexOf(a.lvl)-'err warn info'.indexOf(b.lvl));
 return {issues,info,cst,I,O,P,T,dev,mixIn,mixOut,resync,ref,inC,outC,watts,errs:issues.filter(x=>x.lvl==='err').length,warns:issues.filter(x=>x.lvl==='warn').length};
}

// Conditions de réussite des missions (1 à 24 : écrites d'après l'objectif affiché dans l'original)
export function missionDone(n,S,R){
 const by=t=>S.devs.filter(d=>d.t===t), kind=(...k)=>S.devs.filter(d=>k.includes(R.T(d).kind)), scr=d=>R.info.get(d.id)?.scr, inf=d=>R.info.get(d.id)||{};
 const shows=(d,t)=>{const s=scr(d);return !!s&&!s.mv&&s.t===t;}, any=(L,f)=>L.some(f), all=(L,f)=>L.length>0&&L.every(f);
 const mixs=()=>kind('switcher','atem_sdi','mix_sdi4','atem_mini'), ins=m=>(inf(m).good||[]).map(i=>R.mixIn(m,i));
 const via=(s,k)=>s.via.some(id=>R.dev.get(id)&&k.includes(R.T(R.dev.get(id)).kind)), len=(s,k,m)=>s.cab.some(c=>k.includes(c[0])&&c[1]>=m);
 const uniq=(L,t)=>new Set(L.filter(s=>!t||s.t===t).map(s=>s.id)).size;
 const lock=m=>{const g=R.ref(m)?.gen;return g&&ins(m).length&&ins(m).every(s=>s.sync===g)?g:null;};
 const live=()=>kind('internet').map(d=>inf(d).live).filter(Boolean), clean=R.errs===0&&R.warns===0;
 const aby=(p,k)=>!!p?.via?.some(id=>R.dev.get(id)&&k.includes(R.T(R.dev.get(id)).kind)), hears=(p,...t)=>!!p&&t.every(z=>p.src.some(x=>x.t===z)), nsrc=(p,t)=>p?p.src.filter(x=>x.t===t).length:0, on=(d,p)=>R.dev.get(R.inC.get(d.id+':'+p)?.a.d), e0=R.errs===0, wired=()=>S.cables.filter(c=>{const a=R.dev.get(c.a.d);return a&&R.T(a).out.find(x=>x[0]===c.a.p)?.[2]===IP;});
 const recPgm=(m)=>any(kind('hyperdeck','hyperdeck_mini','rec_hdmi'),d=>inf(d).rec&&(scr(d).via.includes(m.id)&&!scr(d).mv));
 switch(n){
  case 1:return any(by('tv'),d=>shows(d,'a6400'));
  case 2:return any(by('mon_sdi'),d=>shows(d,'a6400')&&scr(d).cab.some(c=>c[1]>=40));
  case 3:return by('mon_sdi').filter(d=>shows(d,'pmw300')&&!scr(d).unstable).length>=4;
  case 4:return any(by('a6400'),d=>R.P(d,'fmt')==='2160p25')&&any(by('mon_sdi'),d=>shows(d,'a6400'));
  case 5:return any(by('atem_mini'),m=>uniq(ins(m))>=3&&recPgm(m)&&any(by('tv'),d=>scr(d)?.via.includes(m.id)));
  case 6:return any(by('mon_sdi'),d=>shows(d,'pmw300')&&len(scr(d),[FIB,MUX,SDI],350));
  case 7:return any(by('atem_sdi'),m=>!R.resync(m)&&uniq(ins(m),'cam_broadcast')>=3&&lock(m));
  case 8:return any(by('atem_sdi'),m=>{const g=R.ref(m)?.gen;return g&&ins(m).some(s=>s.t==='laptop'&&s.sync===g);});
  case 9:return any(by('projo'),d=>shows(d,'laptop')&&len(scr(d),[HDBT],60));
  case 10:return any(by('atem_sdi'),m=>uniq(ins(m),'cam_broadcast')>=2&&lock(m)&&live().some(l=>l.sig.via.includes(m.id))&&recPgm(m)&&any(by('tv'),d=>scr(d)?.mv));
  case 11:{const L=by('mon_sdi').map(scr).filter(s=>s&&via(s,['router','router16']));return L.length>=3&&uniq(L)>=3;}
  case 12:return any(by('mon_sdi'),d=>shows(d,'a6400')&&len(scr(d),[RF],80));
  case 13:return live().some(l=>l.sig.t==='laptop'&&via(l.sig,['pc_obs']));
  case 14:return by('mon_sdi').filter(d=>shows(d,'bars')).length>=2&&clean;
  case 15:return any(by('pvmx2400'),d=>shows(d,'hdc3500')&&scr(d).sync)&&any(by('hdcu3500'),c=>inf(c).ctl)&&any(by('hdc3500'),h=>R.I(h,'mount'))&&R.errs===0;
  case 16:return any(by('roebp2'),d=>shows(d,'d3vx4')&&+R.P(d,'cols')*+R.P(d,'rows')>=24)&&R.errs===0;
  case 17:return by('bolerobp').filter(d=>inf(d).com).length>=2&&any(kind('com_panel'),d=>inf(d).com);
  case 18:return by('ptrq25k').filter(d=>shows(d,'laptop')&&via(scr(d),['screen_mgr'])&&len(scr(d),[HDBT],60)).length>=2&&any(by('roedm26'),d=>shows(d,'laptop')&&+R.P(d,'cols')*+R.P(d,'rows')>=24)&&R.errs===0;
  case 19:return any(by('atem2me'),m=>{const g=R.ref(m)?.gen;return g&&new Set(ins(m).filter(s=>s.t==='cam_broadcast'&&s.sync===g).map(s=>s.id)).size>=4&&live().some(l=>l.sig.via.includes(m.id));})&&any(by('kiproultra'),d=>inf(d).rec&&inf(d).ch.length>=4&&by('spg8000a').some(g=>R.I(d,'tc')?.tc===g.id));
  case 20:return any(by('atemtvs4k'),m=>!R.resync(m)&&lock(m)&&ins(m).some(s=>s.t==='fx6'&&via(s,['fs4','frame_sync'])&&via(s,['rf_rx_pro'])))&&any(by('fx6'),d=>R.I(d,'mount'))&&clean;
  case 21:return any(by('atem_sdi'),m=>lock(m)&&uniq(ins(m).filter(s=>via(s,['demux'])&&via(s,['router','router16'])&&len(s,[MUX],400)))>=3);
  case 22:return any(by('atem_mini'),m=>uniq(ins(m).filter(s=>s.ndi),'awue100')>=2&&live().some(l=>l.sig.via.includes(m.id)))&&by('awue100').filter(d=>inf(d).ctl).length>=2;
  case 23:return by('bolerobp').filter(d=>inf(d).com).length>=4&&kind('com_panel').filter(d=>inf(d).com).length>=3;
  case 24:return any(by('atem_sdi'),m=>lock(m)&&uniq(ins(m).filter(s=>!s.replay),'cam_broadcast')>=2&&ins(m).some(s=>s.replay))&&any(by('evsxt'),d=>[1,2,3,4,5,6].filter(i=>R.I(d,'s'+i)?.v).length>=2&&by('spg8000a').some(g=>R.I(d,'tc')?.tc===g.id))&&clean;
 
  case 25:case 26:{const t=n===25?'e845':'c414';return any(by('k12'),d=>inf(d).play?.src.some(x=>x.t===t)&&aby(inf(d).play,['console']))&&R.errs===0;}
  case 27:return by('k12').filter(d=>{const p=inf(d).play?.src||[];return p.some(x=>x.t==='ur1')&&p.some(x=>x.t==='ur2');}).length>=2&&R.errs===0;
  case 28:return by('x12').filter(d=>inf(d).play?.src.some(x=>x.t==='qlab')).length>=2&&any(by('ks21'),d=>inf(d).play?.src.some(x=>x.t==='qlab'))&&R.errs===0;
  case 29:return any(by('k12'),d=>{const p=inf(d).play;return p?.dan&&['e845','md421','c414'].every(t=>p.src.some(x=>x.t===t))&&p.cab.some(c=>c[0]===IP&&c[1]>=80);})&&R.errs===0;
  case 30:return by('syva').filter(d=>inf(d).play?.src.some(x=>x.t==='ur1')).length>=2&&any(by('ptrq25k'),d=>shows(d,'laptop'))&&R.errs===0;
  case 31:return by('absenpl25').some(d=>shows(d,'laptop'))&&R.errs===0&&by('cvt10rx').some(d=>(R.inC.get(d.id+':m')?.len||0)>=180);
  case 32:return live().some(f=>f.sig?.t==='cam_broadcast'&&f.sig.aud?.src.some(x=>x.t==='ur1'))&&R.errs===0;
  case 33:return by('k12').filter(d=>inf(d).play?.src.some(x=>x.t==='laptop')).length>=2&&by('ebpu2220').some(d=>shows(d,'laptop'))&&R.errs===0;
 
  case 34:return e0&&any(by('pvmx2400'),d=>shows(d,'akuc4000'))&&any(by('akucu600'),c=>R.dev.get(inf(c).ctl)?.t==='akhrp1000')&&any(by('akhvf100'),d=>scr(d))&&any(by('akuc4000'),h=>R.I(h,'mount'));
  case 35:return e0&&any(by('pvmx2400'),d=>shows(d,'fr7'))&&any(by('fr7'),d=>inf(d).ctl);
  case 36:return e0&&any(by('pvmx2400'),d=>shows(d,'hdc3500'))&&any(by('hdc3500'),h=>on(h,'lens')?.t==='ua80'&&R.I(h,'mount'))&&any(by('hdcu3500'),c=>(R.inC.get(c.id+':smpte')?.len||0)>=400);
  case 37:return e0&&any(by('mon_sdi'),d=>shows(d,'hdc3100'))&&any(by('mon_sdi'),d=>shows(d,'fx6'))&&[...by('hdc3100'),...by('fx6')].every(d=>R.I(d,'mount'));
  case 38:return clean&&any(by('atem_sdi'),m=>!R.resync(m)&&lock(m)&&uniq(ins(m),'cam_broadcast')>=2);
  case 39:{const g=by('spg8000a').map(d=>d.id),tc=d=>g.includes(R.I(d,'tc')?.tc);return e0&&any(by('kiproultra'),d=>inf(d).rec&&tc(d)&&inf(d).ch.some(c=>c.s.t==='fx6'))&&any(by('fx6'),tc);}
  case 40:return e0&&any(by('tv'),d=>shows(d,'laptop')&&len(scr(d),[FIB],300));
  case 41:return e0&&any(by('mon_12g'),d=>shows(d,'cam_cine')&&scr(d).fmt==='2160p50')&&any(by('mon_sdi'),d=>shows(d,'cam_cine'));
  case 42:return e0&&any(by('tv'),d=>shows(d,'awue100')&&scr(d).ndi)&&any(by('awue100'),d=>inf(d).ctl&&!R.inC.has(d.id+':ctl'));
  case 43:return e0&&any(by('pvmx2400'),d=>shows(d,'awue100')&&scr(d).ndi&&len(scr(d),[FIB],250));
  case 44:return e0&&live().some(l=>l.sig.t==='cam_broadcast'&&len(l.sig,[RF],3000));
  case 45:return clean&&any(by('tv'),d=>{const T=(scr(d)?.mv&&scr(d).tiles||[]).filter(s=>s?.t==='awue150'&&s.ndi&&tier(s.fmt)>2);return new Set(T.map(s=>s.id)).size>=4;});
  case 46:return e0&&any(by('atem2me'),m=>inf(m).ctl&&uniq(ins(m),'cam_broadcast')>=2&&any(by('pvmx2400'),d=>shows(d,'laptop')&&scr(d).via.includes(m.id))&&any(by('hyperdeck'),d=>inf(d).rec&&shows(d,'cam_broadcast')&&scr(d).via.includes(m.id)));
  case 47:return e0&&any(by('atem_mini'),m=>['laptop','a6400','pmw300'].every(t=>ins(m).some(s=>s.t===t))&&any(by('tv'),d=>scr(d)?.mv&&scr(d).via.includes(m.id)));
  case 48:{const L=by('tv'),ok=(d,t)=>d&&shows(d,t)&&via(scr(d),['screen_mgr']);return e0&&L.length>=3&&ok(L[0],'laptop')&&ok(L[1],'cam_broadcast')&&ok(L[2],'laptop')&&any(by('s34k'),d=>inf(d).ctl);}
  case 49:return clean&&any(by('ptrz990'),d=>shows(d,'laptop')&&scr(d).pip?.t==='cam_broadcast'&&len(scr(d),[HDBT],40));
  case 50:return e0&&any(by('absenpl25'),d=>shows(d,'cam_broadcast')&&via(scr(d),['media_server']))&&any(by('d3vx4'),v=>{const g=R.ref(v)?.gen;return g&&any(by('cam_broadcast'),c=>R.ref(c)?.gen===g);});
  case 51:return e0&&by('eq2_55').filter(d=>shows(d,'brightsign')).length>=3;
  case 52:return e0&&any(by('atemtvs4k'),m=>{const by1=s=>s&&!s.mv&&s.via.includes(m.id);return uniq(ins(m),'cam_broadcast')>=2&&any(by('hyperdeck'),d=>inf(d).rec&&by1(scr(d)))&&any(by('pixe7'),d=>inf(d).rec&&inf(d).ch.some(c=>by1(c.s)))&&live().some(l=>by1(l.sig));});
  case 53:{const p=by('awue100')[1];return e0&&!!p&&any(kind('pc_obs'),d=>(inf(d).ndi||[]).filter(f=>R.dev.get(f.dev)?.t==='awue100').length>=2)&&live().some(l=>l.sig.id===p.id&&via(l.sig,['pc_obs']));}
  case 54:return e0&&any(kind('projector'),d=>shows(d,'laptop')&&inf(d).w>=8&&inf(d).lux>=450);
  case 55:return e0&&by('absenpl25').filter(d=>shows(d,'laptop')&&+R.P(d,'cols')*+R.P(d,'rows')>=12).length>=2;
  case 56:{const h=d=>{const p=R.I(d,'in');return hears(p,'ur2','md421')&&aby(p,['console']);};return clean&&any(by('psm1000'),h)&&any(by('p9hw'),h)&&any(by('k12'),d=>hears(inf(d).play,'ur2','md421'));}
  case 57:return e0&&any(by('k12'),d=>inf(d).play?.dan&&nsrc(inf(d).play,'ad3')>=2&&aby(inf(d).play,['console']));
  case 58:return e0&&by('k12').filter(d=>nsrc(inf(d).play,'cdj3000')>=2&&hears(inf(d).play,'e845')).length>=2;
  case 59:{const W=wired();return clean&&W.length===1&&W[0].len>=80&&any(by('k12'),d=>hears(inf(d).play,'e845','c414')&&aby(inf(d).play,['console'])&&on(d,'in')?.t==='rio1608');}
  case 60:return clean&&by('kara2').filter(d=>hears(inf(d).play,'qlab')).length>=2&&any(by('ks28'),d=>hears(inf(d).play,'qlab'));
  case 61:return clean&&by('ps8').filter(d=>hears(inf(d).play,'e845')).length>=2&&any(by('x12'),d=>hears(inf(d).play,'e845'));
  case 62:return e0&&by('fs2bp').filter(d=>inf(d).com).length>=2&&any(by('helixbp'),d=>inf(d).com);
  case 63:return clean&&any(by('ptrz21k'),d=>shows(d,'laptop'))&&any(by('absenpl25'),d=>shows(d,'laptop')&&+R.P(d,'cols')*+R.P(d,'rows')>=12)&&any(by('la4x'),d=>R.inC.has(d.id+':pwr')&&!inf(d).off);
  case 64:return clean&&by('ptrz21k').filter(d=>shows(d,'millumin')).length>=2;
 } return false; }
export const PREWIRE={38:[[1,'r1',3,'in',5],[3,'o1',4,'ref',20],[3,'o2',5,'ref',20],[2,'r1',6,'ref',5],[4,'o1',6,'s1',20],[5,'o1',6,'s2',20],[6,'pgm1',7,'in',5]],
 45:[...[1,2,3,4].flatMap(i=>[[i,'ip',5,'n'+i,20],[7,'o'+(i+4),8+i,'ip',5],[8+i,'sdi',13,'s'+i,2]]),[5,'g2',7,'f1',150],[13,'hdmi',14,'in',3]],
 63:[[1,'hdmi',2,'in',2],[2,'o1',7,'hdmi',10],[2,'o2',4,'hdmi',2],[4,'d1',8,'da',20],[3,'p1',5,'in',5],[5,'p1',7,'pwr',10],[5,'p2',8,'pwr',10],[5,'p3',9,'pwr',10]],
 26:[[1,'o1',2,'c1',10],[2,'l',3,'in',10],[4,'p1',3,'pwr',10]],14:[[1,'s1',2,'in',5],[2,'o1',3,'in',10],[2,'o2',4,'in',10]]};
