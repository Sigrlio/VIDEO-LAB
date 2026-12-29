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
 [USB]:[['','USB',4,[5,5,5,5]]],[SMPTE]:[['','Hybride SMPTE (Lemo 3K.93C)',4,[300,300,300,300]]],[REF]:[['','Coax synchro (BNC)',4,[300,300,300,300]]],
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

 function I(d,p){ const c=inC.get(d.id+':'+p); return c?wire(c):null; }
 function wire(c){ if(cst.has(c.id))return cst.get(c.id).sig; const a=dev.get(c.a.d), b=dev.get(c.b.d), pa=a&&port(a,'out',c.a.p), pb=b&&port(b,'in',c.b.p);
  if(!pa||!pb||pa[2]!==pb[2]){ cst.set(c.id,{st:'err',sig:null}); return null; }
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
  if(c.len>max*.9&&max<1e4){ st.st='warn'; add('warn',`Câble ${nm} de ${c.len} m proche de la limite (≈ ${max} m) : risque de décrochages avec un câble moyen.`,pair,'w'+c.id); }
  if(s.unstable)st.st='warn';
  st.sig=(isV||s.a)?{...s,cab:[...s.cab,[k,c.len]]}:s.net?{...s,cab:[...(s.cab||[]),[k,c.len]]}:s; return st.sig; }

 function O(d,p){ const key=d.id+':'+p; if(memo.has(key))return memo.get(key);
  if(busy.has(key)){ if(![IP,MUX].includes(port(d,'out',p)?.[2]))add('err',`Boucle détectée autour de ${L(d)} : un signal ne peut pas revenir sur lui-même.`,[d.id],'loop'+d.id); return null; }
  busy.add(key); let r=null; try{ r=calc(d,p)||null; } finally{ busy.delete(key); } memo.set(key,r); return r; }
 const vins=d=>T(d).in.filter(x=>VIDEO.has(x[2]));
 const first=d=>{ for(const x of vins(d)){ const s=I(d,x[0]); if(s&&s.v)return s; } return null; };
 const pick=(d)=>{ const m=P(d,'inp')||'auto'; if(m==='auto')return first(d); const id=has(d,m)?m:has(d,'h'+m)?'h'+m:m; return has(d,id)?I(d,id):null; };
 const conv=(d,s)=>{ if(!s)return null; const t=P(d,'tgt')||'same', f=t==='same'?s.fmt:t, r=ref(d);
   return thru(s,d,{fmt:f,sync:r&&!fam60(f)?r.gen:(f===s.fmt?s.sync:null),osd:s.osd}); };
 const pgm=d=>+(d.p.pgm??1), pvw=d=>+(d.p.pvw??2);
 const minis=d=>T(d).kind==='atem_mini'; const resync=d=>minis(d)||P(d,'resync');
 function mixIn(d,n){ const p=(minis(d)?'h':'s')+n; if(!has(d,p))return null; const s=I(d,p); if(!s)return null; const f=P(d,'fmt');
   if(minis(d)){ if(fam60(s.fmt)!==fam60(f)){ add('err',`${L(d)}, entrée ${n} (${s.src}) : la source est en ${hz(s.fmt)} Hz et le mélangeur en ${hz(f)} Hz. Il convertit la résolution mais pas la cadence : règle la source en ${hz(f)} Hz.`,[d.id],'mx'+d.id+n); return null; } 
     if(tier(s.fmt)>2){ add('err',`${L(d)}, entrée ${n} : la 4K (${s.fmt}) n'est pas acceptée par ce mélangeur HD. Règle la source en 1080, ou passe par un convertisseur de format.`,[d.id],'mx'+d.id+n); return null; } }
   else if(s.fmt!==f&&!T(d).scal){ add('err',`${L(d)}, entrée ${n} (${s.src}) : arrive en ${s.fmt} alors que le mélangeur est en ${f}. Un mélangeur broadcast exige le même format partout : règle la source en ${f} ou passe par un convertisseur de format.`,[d.id],'mx'+d.id+n); return null; }
   return s; }
 const nIn=d=>T(d).in.filter(x=>VIDEO.has(x[2])).length;
 const mv=d=>({v:1,mv:1,fmt:P(d,'fmt')||'1080p50',src:L(d)+' multiview',id:d.id,t:d.t,hue:205,sync:null,via:[d.id],cab:[],tiles:Array.from({length:Math.min(nIn(d),16)},(_,i)=>MIX.has(T(d).kind)?mixIn(d,i+1):I(d,vins(d)[i][0])),pg:pgm(d),pv:pvw(d)});
 function mixOut(d,w){ const f=P(d,'fmt'); if(w==='mv')return mv(d); const n=w==='pgm'?pgm(d):w==='pvw'?pvw(d):+w; const s=mixIn(d,n); return s?thru(s,d,{fmt:f,sync:ref(d)?.gen||null,pgmOf:w==='pgm'?d.id:undefined}):null; }
 const powered=d=>!has(d,'pwr')||!watts(d)||!!I(d,'pwr')||(has(d,'pwr2')&&!!I(d,'pwr2'));
 function watts(d){ const t=T(d); return t.led?t.led.watts*P(d,'cols')*P(d,'rows'):t.specs?.consoW||0; }
 const lens=d=>has(d,'lens')?I(d,'lens'):{ok:1};
 function flows(d,ps){ const F=new Map(),C=new Map(),cab=[]; for(const p of ps){ const s=I(d,p); if(!s||!s.net)continue; cab.push(...(s.cab||[])); s.flows.forEach(f=>F.set(f.key,f)); s.ctl.forEach(c=>C.set(c.id,c)); } return {net:1,flows:[...F.values()],ctl:[...C.values()],cab}; }
 const ndi=(d,s)=>({net:1,ctl:[],flows:s?[{key:'ndi'+d.id,kind:'ndi',name:L(d),mbps:tier(s.fmt)>2?250:125,sig:thru(s,d,{sync:null,ndi:1})}]:[]});
 const str=(d,s)=>({net:1,ctl:[],flows:s&&P(d,'stream')?[{key:'st'+d.id,kind:'stream',name:L(d),plat:P(d,'plat')||'YouTube',mbps:+(P(d,'br')||6),sig:thru(s,d)}]:[]});
 const ndiSel=(d,p='ip')=>{ const s=I(d,p); const L=(s?.flows||[]).filter(f=>f.kind==='ndi'); return {list:L,cur:L.find(f=>f.key===d.p.sel)||(d.p.sel?null:L[0])||null,on:!!s}; };
 function muxSigs(d){ const own=vins(d).map(x=>({key:d.id+':'+x[0],s:I(d,x[0])})); const m=has(d,'min')?I(d,'min'):null; return [...own,...(m?.fam==='mediornet'?m.sigs.filter(x=>!own.some(o=>o.key===x.key)):[])]; }
 const mapN=(d,i,n)=>{ const m=d.p.map; const v=Array.isArray(m)?m[i]:m?.['o'+(i+1)]; return v===undefined||v===null?(i<n?i+1:0):+v; };

 // Audio
 const joinA=L=>{ L=L.filter(Boolean); if(!L.length)return null; const m=new Map(); L.forEach(s=>s.src.forEach(x=>m.set(x.id,x))); return {a:1,lvl:'line',src:[...m.values()],cab:L.flatMap(s=>s.cab),dan:L.some(s=>s.dan)}; };
 // Son transporté dans l'image : celui qu'on a inséré, sinon celui de la machine qui lit la vidéo
 const SOUND=new Set(['laptop','media','media_server','replay']);
 const soundOf=v=>v.aud||(SOUND.has(CAT.get(v.t)?.kind)&&!v.mv?{a:1,lvl:'line',src:[{id:v.id,t:v.t,n:v.src,music:1}],cab:[]}:null);
 const dante=(d,L)=>{ const s=joinA(L); return {net:1,ctl:[],flows:s?[{key:'da'+d.id,kind:'dante',dev:d.id,name:L_(d),mbps:12,sig:{...s,dan:1}}]:[]}; }, L_=d=>d.label;
 const dflows=d=>{ const n=has(d,'ip')?I(d,'ip'):null; return (n?.flows||[]).filter(f=>f.kind==='dante'&&f.dev!==d.id).map(f=>({...f,sig:{...f.sig,cab:[...f.sig.cab,...(n.cab||[])]}})); };
 const chans=d=>T(d).in.filter(x=>x[2]===XLR);
 function apre(d){ return chans(d).map(x=>{ if(d.p.mute?.includes(x[0]))return null; const s=I(d,x[0]); if(!s?.a)return null; const mu=s.src.filter(z=>z.ph&&s.lvl==='mic'); if(mu.length&&!P(d,'p48')){ add('warn',`${mu[0].n} : micro statique sans alimentation, la voie reste muette. Active le 48 V sur ${L(d)}.`,[mu[0].id,d.id]); return null; } return {...s,lvl:'line',src:s.src.map(z=>({...z,ph:false}))}; }); }
 const amix=d=>joinA([...apre(d),...dflows(d).map(f=>f.sig)]);

 function calc(d,p){ const t=T(d), k=t.kind, op=port(d,'out',p), ot=op?.[2], i=+(/\d+$/.exec(p)?.[0]||1)-1;
  switch(k){
   case 'cam_broadcast':{ const f=P(d,'fmt'); return src(d,p==='o2'?hd(f):f,{sync:syncOf(d,f)}); }
   case 'cam_cine':case 'pmw300':case 'media':case 'bars':{ const f=P(d,'fmt'); return src(d,f,{sync:syncOf(d,f)}); }
   case 'a6400':case 'laptop':case 'webcam':return src(d,P(d,'fmt'),{hdcp:!!P(d,'hdcp'),osd:!!P(d,'osd')});
   case 'camcorder':case 'ptz':case 'ptz_pro':{ if(!lens(d))return null; const f=P(d,'fmt'); const s=src(d,op[3]<tier(f)?hd(f):f,{sync:syncOf(d,f)}); return ot===IP?ndi(d,s):s; }
   case 'cam_head': return ot===VF?{vf:1,fam:t.family,s:lens(d)?src(d,P(d,'fmt')):null}:{smpte:1,d,fam:t.family,fmt:P(d,'fmt'),lens:!!lens(d)};
   case 'ccu':{ const h=I(d,'smpte'); if(!h||h.fam!==t.family||!h.lens)return null; const s=src(h.d,h.fmt,{sync:syncOf(d,h.fmt)}); return thru(s,d,{fmt:p==='o3'?hd(h.fmt):h.fmt}); }
   case 'ctl_panel':return {net:1,flows:[],ctl:[{id:d.id,fam:t.family}]};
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
   case 'ndi_enc':return ndi(d,first(d));
   case 'ndi_dec':{ const f=ndiSel(d).cur; return f?thru(f.sig,d):null; }
   case 'ndi_bidir':{ if(P(d,'mode')==='dec'){ if(ot===IP)return null; const f=ndiSel(d,'ipin').cur; return f?thru(f.sig,d):null; } return ot===IP?ndi(d,first(d)):null; }
   case 'capture_usb':{ const s=first(d); return s?thru(s,d,{fmt:hd(s.fmt)}):null; }
   case 'sw_hdmi':return thru(pick(d),d);
   case 'router':case 'router16':{ const n=mapN(d,i,t.in.length); return n?thru(I(d,'i'+n),d):null; }
   case 'netswitch':case 'netswitch_pro':{ if(ot===RF){ return {...flows(d,t.in.filter(x=>x[2]===IP).map(x=>x[0])),range:t.specs?.porteeM}; } return flows(d,t.in.map(x=>x[0])); }
   case 'atem_mini':return ot===IP?str(d,mixOut(d,'pgm')):mixOut(d,ot===HDMI?P(d,'out'):'pgm');
   case 'switcher':case 'atem_sdi':case 'mix_sdi4':{ if(/^pgm/.test(p))return mixOut(d,'pgm'); if(p==='pvw')return mixOut(d,'pvw'); if(p==='aux')return mixOut(d,P(d,'aux')||'pgm'); if(ot===USB)return mixOut(d,'pgm'); const m=mv(d); return {...m,fmt:tier(m.fmt)>op[3]?hd(m.fmt):m.fmt}; }
   case 'multiviewer':return mv(d);
   case 'screen_mgr':{ if(p==='mv')return mv(d); const n=Array.isArray(d.p.map)?+d.p.map[i]:NaN; const s=n===0?null:n>0?I(d,'i'+n):first(d); if(!s)return null; const o=conv(d,s); const q=+P(d,'pip'); if(q&&has(d,'i'+q)){ const z=I(d,'i'+q); if(z&&z!==s)o.pip=z; } return o; }
   case 'hyperdeck':case 'hyperdeck_mini':return thru(I(d,P(d,'inp')),d);
   case 'rec_hdmi':return thru(I(d,'in'),d);
   case 'multirec':return mv(d);
   case 'replay':{ const s=I(d,'s'+(P(d,'src')||1)); return s?thru(s,d,{sync:ref(d)?.gen||null,replay:P(d,'speed')}):null; }
   case 'streamer':return ot===IP?str(d,first(d)):thru(first(d),d);
   case 'bonding':return str(d,first(d));
   case 'pc_obs':{ const s=P(d,'srcin')==='ndi'?ndiSel(d).cur?.sig:I(d,'usb'); return str(d,s); }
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
   case 'hf_rx':{ const g=j=>{ const x=I(d,'r'+j); return x?.a&&x.rf===t.family?{...x,rf:undefined,lvl:'line'}:null; }; if(ot===IP)return dante(d,[g(1),g(2)]); return g(i+1); }
   case 'console':case 'djmix':{ const m=amix(d); return ot===IP?dante(d,[m]):m; }
   case 'stagebox':{ if(ot===IP)return dante(d,apre(d)); return joinA(dflows(d).filter(f=>f.dev!==d.id).map(f=>f.sig)); }
   case 'aproc':return I(d,'in'+(i%2+1))||I(d,'in1');
   case 'amp':{ if(!powered(d))return null; const s=I(d,'i'+(i+1)); return s?.a?{...s,lvl:'hp',amp:t.family,ampId:d.id}:null; }
   case 'iem_tx':{ const s=I(d,'in'); return s?.a?{...s,rf:t.family}:null; }
   case 'net_end':return {net:1,flows:[],ctl:[]};
  } return null; }

 // Passe 2 : état de chaque appareil
 const info=new Map();
 for(const d of S.devs){ const t=T(d), k=t.kind, r={st:'idle',msg:'',scr:undefined}; info.set(d.id,r); const f=P(d,'fmt');
  const ok=(m,s='ok')=>{r.st=s;r.msg=m;}; const bad=vins(d).some(x=>{const c=inC.get(d.id+':'+x[0]);return c&&(wire(c),cst.get(c.id).st==='err');});
  t.in.forEach(x=>I(d,x[0])); t.out.forEach(x=>O(d,x[0]));
  const tcWarn=(what)=>{ if(has(d,'tc')&&!I(d,'tc'))add('warn',what,[d.id]); };
  const show=s=>{ if(s&&!s.v)s=null; r.scr=s||null; if(s){ ok(`${fname(s.fmt)} · ${s.src}`,s.unstable?'warn':'ok'); if(s.osd)add('warn',`${s.src} : les infos de l'appareil (batterie, réglages…) sont incrustées dans l'image HDMI. Désactive-les avant le direct.`,[s.id]); } else r.msg=bad?'Signal refusé':'Aucun signal'; };
  const need=()=>{ if(!powered(d)){ r.st='pwr'; r.msg='Hors tension : branche le secteur'; r.off=1; r.scr=null; add('warn',`${L(d)} n'est pas alimenté : branche-le sur une prise ou un répartiteur powerCON TRUE1 (il consomme environ ${watts(d).toLocaleString('fr-FR')} W).`,[d.id]); return true; } return false; };
  if(['cam_broadcast','cam_cine','pmw300','media','bars'].includes(k)){ const y=syncOf(d,f); ok(fname(f)+(y?' · genlock':'')); }
  else if(['a6400','laptop','webcam','ptz'].includes(k))ok(fname(f)+(P(d,'hdcp')?' · HDCP':''));
  else if(['camcorder','ptz_pro','cam_head'].includes(k)){ const l=lens(d); if(!l){ ok(fname(f),'warn'); add('warn',`${L(d)} : aucune optique montée sur la monture : pas d'image (noir). Monte une optique compatible.`,[d.id]); } else { ok(fname(f)+(has(d,'ref')&&syncOf(d,f)?' · genlock':''));
     if(l.d&&T(l.d).tags?.includes('HD')&&tier(f)>2){ r.st='warn'; add('warn',`${L(l.d)} : optique HD sur une caméra qui tourne en 4K : l'image manque de piqué. Prends une optique « UHD ».`,[d.id,l.d.id]); } }
     const m=has(d,'mount')&&I(d,'mount'); if(m){ const lw=l?.d?T(l.d).specs?.poidsKg||0:0, w=(t.specs?.poidsKg||0)+lw, mx=T(m.d).specs?.chargeMaxKg||1e9; if(w>mx){ r.st='err'; add('err',`${L(m.d)} : caméra + optique = ${w.toFixed(1).replace('.',',')} kg, mais ${T(m.d).name} ne porte que ${String(mx).replace('.',',')} kg. La tête ne tient plus l'équilibre : prends un support plus costaud.`,[d.id,m.d.id]); } else if(lw>20&&mx<45){ r.st='err'; add('err',`${L(d)} : une optique box de plus de 20 kg doit être posée sur une tête lourde (Vision 250, Cine 30).`,[d.id,m.d.id]); } }
     if(k==='ptz_pro'){ const c=I(d,'ctl')?.ctl||[]; const g=c.find(x=>x.fam==='*'||x.fam===t.family); r.ctl=g?.id; if(g)r.msg+=' · piloté par '+L(dev.get(g.id)); else if(c.length){ r.st='warn'; add('warn',`${L(d)} : le pupitre relié (${L(dev.get(c[0].id))}) est d'une autre marque, il ne sait pas piloter cet appareil. Prends le pupitre de la même marque.`,[d.id]); } } }
  else if(k==='ccu'){ const h=I(d,'smpte'); if(!h)r.msg='En attente de la tête (SMPTE)'; else if(h.fam!==t.family){ ok('Tête incompatible','err'); add('err',`${L(d)} : cette CCU ne parle qu'aux têtes de sa famille. La tête branchée n'est pas compatible : la liaison SMPTE ne s'établit pas.`,[d.id,h.d.id]); } else if(!h.lens)ok('Tête sans optique','warn'); else { const y=syncOf(d,h.fmt), c=I(d,'ctl')?.ctl||[], g=c.find(x=>x.fam==='*'||t.family.startsWith(x.fam)); r.ctl=g?.id; ok(fname(h.fmt)+(y?' · genlock':'')+(g?' · RCP : '+L(dev.get(g.id)):' · sans RCP')); if(c.length&&!g){ r.st='warn'; add('warn',`${L(d)} : le pupitre relié (${L(dev.get(c[0].id))}) est d'une autre marque, il ne sait pas piloter cet appareil.`,[d.id]); } } }
  else if(['ctl_panel'].includes(k))ok('Télécommande prête');
  else if(k==='lens')ok(`${String(t.specs?.poidsKg??'')} kg · ${(t.tags||[]).slice(0,1)}`.replace('.',','));
  else if(k==='support')ok(`Charge max ${String(t.specs?.chargeMaxKg??'?').replace('.',',')} kg`);
  else if(k==='syncgen'||k==='sync_pro')ok((P(d,'type')==='bb'?'Black burst':'Tri-level')+' 50 Hz'+(k==='sync_pro'?' · TC maître':''));
  else if(k==='da_ref'){ if(I(d,'in'))ok('Synchro distribuée'); else r.msg='Pas de synchro en entrée'; }
  else if(k==='tc_box'){ const j=I(d,'jam'); ok(j?'Calé sur '+L(dev.get(j.tc)):'Libre (non calé sur un maître)'); }
  else if(MIX.has(k)){ const n=nIn(d), good=[]; for(let i=1;i<=n;i++)if(mixIn(d,i))good.push(i); const any=good.length; const g=ref(d)?.gen; r.good=good;
     if(!resync(d)&&any){ if(!g){ r.st='warn'; add('warn',`${L(d)} n'a pas de synchro sur son entrée REF : ni lui ni les sources ne sont calés sur le même rythme. Ajoute un générateur de synchro.`,[d.id]); } else for(const i of good){ const s=mixIn(d,i); if(s.sync!==g){ r.st='warn'; add('warn',`${L(d)}, entrée ${i} (${s.src}) n'est pas synchronisée sur la même synchro que le mélangeur : à la coupe, l'image va sauter. Branche la synchro sur la source (genlock), ou fais-la passer par un convertisseur/scaler avec REF (frame sync).`,[d.id]); } } }
     const p=mixOut(d,'pgm'); r.msg=`PGM 1 : ${p?p.src:'noir'} · ${f}`; if(r.st!=='warn')r.st='ok'; if(bad||(!any&&vins(d).some(x=>I(d,x[0]))))r.st='err'; if(!any&&r.st==='ok')r.st='idle';
     if(k==='atem_mini'&&P(d,'stream')&&p&&outC.get(d.id+':ip'))r.msg+=' · STREAM'; }
  else if(['hyperdeck','hyperdeck_mini','rec_hdmi'].includes(k)){ const s=O(d,k==='rec_hdmi'?'out':'sdi'); if(d.p.rec){ if(s){ ok('● REC '+fname(s.fmt),'rec'); } else { ok('● REC (noir)','err'); add('err',`${L(d)} enregistre… du noir : aucun signal valide sur l'entrée ${String(P(d,'inp')||'HDMI').toUpperCase()}.`,[d.id]); } } else if(s)ok('Prêt · '+s.src); else r.msg='En attente'; r.scr=s; r.rec=!!(d.p.rec&&s); }
  else if(k==='multirec'){ const four=t.id==='kiproultra'; let ch=[]; const used=new Set(); for(const x of vins(d)){ const s=I(d,x[0]); const n=x[0].slice(-1); if(s&&!used.has(n)){ used.add(n); ch.push({n,s}); } } if(four&&ch.length>1&&ch.some(c=>tier(c.s.fmt)>2)){ add('warn',`${L(d)} : en 4K, cette machine n'enregistre qu'un seul canal. Les autres entrées sont ignorées : passe-les en HD ou prends un deuxième enregistreur.`,[d.id]); ch=ch.filter(c=>tier(c.s.fmt)>2).slice(0,1); }
     r.ch=ch; r.scr=ch.length?mv(d):null; if(d.p.rec){ if(!ch.length){ ok('● REC (noir)','err'); add('err',`${L(d)} enregistre… du noir : aucun canal n'a de signal.`,[d.id]); } else { ok(`● REC · ${ch.length} canal(aux)`+(I(d,'tc')?' · TC ext.':''),'rec'); r.rec=true; tcWarn(`${L(d)} : pas de timecode externe sur l'entrée TC : les canaux auront le timecode interne de la machine. Pour caler plusieurs machines, branche un timecode commun.`); } } else if(ch.length)ok(`Prêt · ${ch.length} canal(aux)`); else r.msg='En attente'; }
  else if(k==='replay'){ const n=vins(d).filter(x=>I(d,x[0])).length; r.scr=O(d,'r1'); if(n){ ok(`${n} caméra(s) enregistrée(s) · replay Rec ${P(d,'src')} à ${P(d,'speed')} %`); if(!ref(d)){ r.st='warn'; add('warn',`${L(d)} : un serveur de replay doit être genlocké sur la synchro de la régie, sinon ses replays sautent à la coupe.`,[d.id]); } if(!I(d,'tc')){ r.st='warn'; tcWarn(`${L(d)} : pas de timecode sur l'entrée TC : impossible de retrouver un moment précis du direct. Branche le timecode maître.`); } } else r.msg='Rien à rejouer'; }
  else if(['streamer','bonding','pc_obs'].includes(k)){ const o=O(d,'ip'), s=k==='pc_obs'?(P(d,'srcin')==='ndi'?ndiSel(d).cur?.sig:I(d,'usb')):first(d); r.scr=k==='pc_obs'?s||null:undefined; if(s)ok(P(d,'stream')?`${P(d,'plat')} · ${P(d,'br')||6} Mb/s`:'Prêt, diffusion coupée'); else r.msg='Pas de source'; r.live=!!o?.flows.length; }
  else if(k==='internet'){ const n=I(d,'ip'), s=n?.flows.find(x=>x.kind==='stream'); if(s){ r.scr=s.sig; r.live=s; r.aud=soundOf(s.sig); ok('EN DIRECT · '+s.plat+(r.aud?' · avec son':' · muet')); } else { r.scr=null; r.msg='Hors ligne'; if(n?.flows.length){ r.st='err'; r.msg='Flux NDI : pas un stream'; add('err',"Des flux NDI arrivent jusqu'à Internet, mais le NDI ne sort pas du réseau local. Il faut un encodeur de streaming (RTMP) pour diffuser.",[d.id]); } } }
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
  else if(k==='netswitch'||k==='netswitch_pro'){ const n=flows(d,t.in.map(x=>x[0])), mb=n.flows.reduce((a,x)=>a+x.mbps,0), cap=(t.specs?.gbpsParPort||1)*1000; r.st=n.flows.length||n.ctl.length?'ok':'idle'; r.msg=`${n.flows.length} flux · ${mb} Mb/s`; if(mb>cap){ r.st='err'; add('err',`${L(d)} : ${mb} Mb/s de flux pour des ports à ${cap} Mb/s : le réseau sature (images qui gèlent). Passe sur des ports 10 Gb/s ou répartis les flux.`,[d.id]); } }
  else if(k==='ndi_dec'||k==='ndi_bidir'){ const enc=k==='ndi_bidir'&&P(d,'mode')!=='dec'; if(enc){ const s=first(d); s?ok('Encodeur · flux NDI '+L(d)):r.msg="Encodeur · en attente d'image"; } else { const n=ndiSel(d,k==='ndi_dec'?'ip':'ipin'); r.ndi=n.list; if(!n.on)r.msg='Pas de réseau'; else if(!n.cur)r.msg='Aucun flux NDI'; else ok('Reçoit : '+n.cur.name); } }
  else if(k==='mic')ok(t.phantom?'Statique · 48 V requis':'Dynamique');
  else if(k==='hf_tx')ok((t.tags||[]).join(' · '));
  else if(k==='player')ok('Sortie ligne');
  else if(k==='hf_rx'){ let n=0; for(const x of ['r1','r2']){ const s=I(d,x); if(!s)continue; if(s.rf!==t.family){ r.st='err'; add('err',`${L(d)} : ce récepteur ne parle qu'aux émetteurs de sa gamme. « ${s.src[0].n} » n'est pas compatible : pas de son.`,[d.id]); } else n++; } r.vu=n; if(n)ok(`${n} micro(s) reçu(s)`,r.st==='err'?'err':'ok'); else r.msg=r.st==='err'?'Émetteur incompatible':'Pas de micro HF'; }
  else if(k==='console'||k==='djmix'||k==='stagebox'){ const L=chans(d).filter(x=>I(d,x[0])).length, D=dflows(d); const m=k==='stagebox'?joinA(apre(d)):amix(d); r.vu=m?m.src.length:0; r.srcs=m?.src||[]; if(L||D.length)ok(`${L} voie(s)`+(D.length?` · ${D.length} flux Dante`:'')+(P(d,'p48')?' · 48 V':''),m||k==='stagebox'?'ok':'warn'); else r.msg='Aucune source'; }
  else if(k==='aproc'){ I(d,'in1')||I(d,'in2')?ok('Signal traité'):r.msg='En attente audio'; }
  else if(k==='amp'){ if(!need()){ const n=t.in.filter(x=>x[2]===XLR&&I(d,x[0])).length; r.vu=n; for(const x of t.in){ const s=x[2]===XLR&&I(d,x[0]); if(s&&s.lvl==='mic'){ r.st='warn'; add('warn',`${L(d)} : niveau micro sur une entrée ligne, le son est presque inaudible. Passe par une console.`,[d.id]); } } n?ok(`${n} canal(aux) actif(s)`,r.st==='warn'?'warn':'ok'):r.msg='En attente audio'; } }
  else if(k==='speaker'){ const s=I(d,'in'); if(s?.a){ r.play=s; ok('♪ '+s.src.map(x=>x.n).join(', ')); if(s.amp!==t.family){ r.st='warn'; add('warn',`${L(d)} : l'ampli n'est pas de la même marque, il n'a pas le preset de cette enceinte. Le son est mal corrigé et l'enceinte moins bien protégée.`,[d.id]); } } else r.msg='Silence'; }
  else if(k==='speaker_act'){ if(!need()){ const s=I(d,'in'); if(s?.a){ if(s.src.some(x=>x.ph)){ ok('Micro muet','warn'); add('warn',`${L(d)} : micro statique branché en direct, il n'a pas de 48 V. Passe par une console.`,[d.id]); } else { r.play=s; ok('♪ '+s.src.map(x=>x.n).join(', '),s.lvl==='mic'?'warn':'ok'); if(s.lvl==='mic')add('warn',`${L(d)} : niveau micro sur une entrée ligne, le son est très faible. Passe par une console.`,[d.id]); } } else r.msg='Silence'; } }
  else if(k==='iem_tx'||k==='iem_rx'){ const s=I(d,'in'); if(s?.a){ ok('♪ '+s.src.map(x=>x.n).join(', ')); r.play=k==='iem_rx'?s:0; } else r.msg='En attente audio'; }
  else if(k==='pwr_in'||k==='pwr_dist')r.msg=k==='pwr_dist'&&!I(d,'in')?"Pas d'arrivée électrique":'';
  else if(k==='net_end')outC.get(d.id+':ip')||outC.get(d.id+':ip2')?ok('Sur le réseau'):r.msg='Pas relié au réseau';
  else if(k==='accessory')ok(t.blurb);
  else if(k==='t_bnc'){ if(first(d)){ ok('Dédoublé… mais instable','warn'); add('warn',`${L(d)} : un T BNC ne respecte plus l'impédance de 75 Ω. Le signal se réfléchit dans les câbles : images qui sautent, décrochages au pire moment. Remplace-le par un distributeur (DA).`,[d.id]); } else r.msg='En attente SDI'; }
  else if(k==='router'||k==='router16'){ const n=vins(d).filter(x=>I(d,x[0])).length; n?ok(`${n} entrée(s) active(s)`):r.msg='Aucune entrée'; }
  else if(k==='screen_mgr'){ const n=vins(d).filter(x=>I(d,x[0])).length; n?ok(`${n} source(s) · sorties ${P(d,'tgt')}`):r.msg='0 source'; }
  else if(k==='multiviewer'){ const n=vins(d).filter(x=>I(d,x[0])).length; n?ok(`${n} / ${vins(d).length} sources`):r.msg='En attente'; }
  else { const s=['scaler','crossconv'].includes(k)?(k==='scaler'?pick(d):first(d)):first(d); if(s){ const o=['scaler','crossconv','fs4'].includes(k)?conv(d,s):s; ok(o.fmt!==s.fmt?`${s.fmt} → ${o.fmt}${ref(d)?' · frame sync':''}`:fname(s.fmt)+(has(d,'ref')?(ref(d)?' · recalé':' · sans REF'):''));
      if(k==='frame_sync'&&!ref(d)){ r.st='warn'; add('warn',`${L(d)} : aucune synchro sur l'entrée REF, l'image passe sans être recalée.`,[d.id]); }
      if(o!==s&&fam60(o.fmt)!==fam60(s.fmt)&&!s.fmt.includes('p25'))add('info',`${L(d)} : conversion de cadence ${hz(s.fmt)} Hz → ${hz(o.fmt)} Hz. Ça marche, mais les mouvements peuvent saccader un peu.`,[d.id]); } else r.msg='En attente '+(vins(d).length===1?SIG[vins(d)[0][2]][0]:'de signal'); }
  if(bad&&r.st!=='rec'&&!MIX.has(k)&&r.st!=='warn')r.st=r.st==='ok'?'ok':'err';
 }
 // Électricité
 const load=new Map(), line=new Map(), feeds=d=>['pwr','pwr2'].filter(p=>has(d,p)&&I(d,p));
 for(const d of S.devs){ const w=watts(d), F=feeds(d); if(!w||!F.length)continue; for(const p of F){ const c=inC.get(d.id+':'+p), s=I(d,p), part=w/F.length; let lk=c.a.d+':'+c.a.p; line.set(lk,(line.get(lk)||0)+part); for(const x of s.pw)load.set(x,(load.get(x)||0)+part);
   let up=dev.get(c.a.d); while(up&&T(up).kind==='pwr_dist'){ const u=inC.get(up.id+':in'); if(!u)break; line.set(u.a.d+':'+u.a.p,(line.get(u.a.d+':'+u.a.p)||0)+part); up=dev.get(u.a.d); } } }
 for(const [k,w] of line)if(w>3680){ const [id,p]=k.split(':'), d=dev.get(+id); add('err',`${L(d)} : le départ « ${port(d,'out',p)[1]} » alimente ${Math.round(w).toLocaleString('fr-FR')} W, plus que les 16 A (3 680 W) d'une ligne TRUE1.`,[d.id]); info.get(d.id).st='err'; }
 for(const d of S.devs){ const k=T(d).kind; if(k!=='pwr_in'&&k!=='pwr_dist')continue; const w=Math.round(load.get(d.id)||0), mx=T(d).specs.puissanceMaxW, r=info.get(d.id); if(r.msg)continue; r.msg=`Charge ${w.toLocaleString('fr-FR')} W / ${mx.toLocaleString('fr-FR')} W`; if(r.st!=='err')r.st='ok'; if(w>mx){ r.st='err'; r.msg='DISJONCTÉ · '+r.msg; add('err',`${L(d)} : ${w.toLocaleString('fr-FR')} W branchés pour ${mx.toLocaleString('fr-FR')} W disponibles. Le disjoncteur saute : tout ce qui est derrière s'éteint. Répartis les appareils sur d'autres arrivées.`,[d.id]); } else if(w>mx*.9){ r.st='warn'; add('warn',`${L(d)} : ${w.toLocaleString('fr-FR')} W sur ${mx.toLocaleString('fr-FR')} W : c'est limite, un appel de courant au démarrage peut faire sauter le disjoncteur.`,[d.id]); } }
 S.cables.forEach(wire);
 for(const i of issues)if(i.lvl==='err'||i.lvl==='warn'){ const r=info.get(i.ids[i.ids.length-1]); if(r&&i.lvl==='err'&&r.st!=='rec'&&r.st!=='pwr')r.st='err'; }
 issues.sort((a,b)=>'err warn info'.indexOf(a.lvl)-'err warn info'.indexOf(b.lvl));
 return {issues,info,cst,I,O,P,T,dev,mixIn,mixOut,resync,ref,inC,outC,watts,errs:issues.filter(x=>x.lvl==='err').length,warns:issues.filter(x=>x.lvl==='warn').length};
}

// Conditions de réussite des 24 missions (écrites d'après l'objectif affiché dans l'original)
export function missionDone(n,S,R){
 const by=t=>S.devs.filter(d=>d.t===t), kind=(...k)=>S.devs.filter(d=>k.includes(R.T(d).kind)), scr=d=>R.info.get(d.id)?.scr, inf=d=>R.info.get(d.id)||{};
 const shows=(d,t)=>{const s=scr(d);return !!s&&!s.mv&&s.t===t;}, any=(L,f)=>L.some(f), all=(L,f)=>L.length>0&&L.every(f);
 const mixs=()=>kind('switcher','atem_sdi','mix_sdi4','atem_mini'), ins=m=>(inf(m).good||[]).map(i=>R.mixIn(m,i));
 const via=(s,k)=>s.via.some(id=>R.dev.get(id)&&k.includes(R.T(R.dev.get(id)).kind)), len=(s,k,m)=>s.cab.some(c=>k.includes(c[0])&&c[1]>=m);
 const uniq=(L,t)=>new Set(L.filter(s=>!t||s.t===t).map(s=>s.id)).size;
 const lock=m=>{const g=R.ref(m)?.gen;return g&&ins(m).length&&ins(m).every(s=>s.sync===g)?g:null;};
 const live=()=>kind('internet').map(d=>inf(d).live).filter(Boolean), clean=R.errs===0&&R.warns===0;
 const recPgm=(m)=>any(kind('hyperdeck','hyperdeck_mini','rec_hdmi'),d=>inf(d).rec&&(scr(d).via.includes(m.id)&&!scr(d).mv));
 switch(n){
  case 1:return any(by('tv'),d=>shows(d,'a6400'));
  case 2:return any(by('mon_sdi'),d=>shows(d,'a6400')&&scr(d).cab.some(c=>c[1]>=40));
  case 3:return by('mon_sdi').filter(d=>shows(d,'pmw300')).length>=4;
  case 4:return any(by('a6400'),d=>R.P(d,'fmt')==='2160p25')&&any(by('mon_sdi'),d=>shows(d,'a6400'));
  case 5:return any(by('atem_mini'),m=>uniq(ins(m))>=3&&recPgm(m)&&any(by('tv'),d=>scr(d)?.via.includes(m.id)));
  case 6:return any(by('mon_sdi'),d=>shows(d,'pmw300')&&len(scr(d),[FIB,MUX,SDI],350));
  case 7:return any(by('atem_sdi'),m=>!R.resync(m)&&uniq(ins(m),'cam_broadcast')>=3&&lock(m));
  case 8:return any(by('atem_sdi'),m=>{const g=R.ref(m)?.gen;return g&&ins(m).some(s=>s.t==='laptop'&&s.sync===g);});
  case 9:return any(by('projo'),d=>shows(d,'laptop')&&len(scr(d),[HDBT],60));
  case 10:return any(by('atem_sdi'),m=>live().some(l=>l.sig.via.includes(m.id))&&recPgm(m)&&any(by('tv'),d=>scr(d)?.mv));
  case 11:{const L=by('mon_sdi').map(scr).filter(s=>s&&via(s,['router','router16']));return L.length>=3&&uniq(L)>=3;}
  case 12:return any(by('mon_sdi'),d=>shows(d,'a6400')&&len(scr(d),[RF],1));
  case 13:return live().some(l=>l.sig.t==='laptop'&&via(l.sig,['pc_obs']));
  case 14:return by('mon_sdi').filter(d=>shows(d,'bars')).length>=2&&clean;
  case 15:return any(by('pvmx2400'),d=>shows(d,'hdc3500')&&scr(d).sync)&&any(by('hdcu3500'),c=>inf(c).ctl)&&any(by('hdc3500'),h=>R.I(h,'mount'))&&R.errs===0;
  case 16:return any(by('roebp2'),d=>shows(d,'d3vx4')&&+R.P(d,'cols')*+R.P(d,'rows')>=24)&&R.errs===0;
  case 17:return by('bolerobp').filter(d=>inf(d).com).length>=2&&any(kind('com_panel'),d=>inf(d).com);
  case 18:return by('ptrq25k').filter(d=>shows(d,'laptop')&&via(scr(d),['screen_mgr'])&&len(scr(d),[HDBT],60)).length>=2&&any(by('roedm26'),d=>shows(d,'laptop')&&+R.P(d,'cols')*+R.P(d,'rows')>=24)&&R.errs===0;
  case 19:return any(by('atem2me'),m=>{const g=R.ref(m)?.gen;return g&&new Set(ins(m).filter(s=>s.t==='cam_broadcast'&&s.sync===g).map(s=>s.id)).size>=4&&live().some(l=>l.sig.via.includes(m.id));})&&any(by('kiproultra'),d=>inf(d).rec&&inf(d).ch.length>=4&&R.I(d,'tc'));
  case 20:return any(by('atemtvs4k'),m=>!R.resync(m)&&lock(m)&&ins(m).some(s=>s.t==='fx6'&&via(s,['fs4','frame_sync'])&&via(s,['rf_rx_pro'])))&&any(by('fx6'),d=>R.I(d,'mount'))&&clean;
  case 21:return any(by('atem_sdi'),m=>lock(m)&&uniq(ins(m).filter(s=>via(s,['demux'])&&via(s,['router','router16'])&&len(s,[MUX],400)))>=3);
  case 22:return any(by('atem_mini'),m=>uniq(ins(m).filter(s=>s.ndi),'awue100')>=2&&live().some(l=>l.sig.via.includes(m.id)))&&by('awue100').filter(d=>inf(d).ctl).length>=2;
  case 23:return by('bolerobp').filter(d=>inf(d).com).length>=4&&kind('com_panel').filter(d=>inf(d).com).length>=3;
  case 24:return any(by('atem_sdi'),m=>lock(m)&&uniq(ins(m).filter(s=>!s.replay),'cam_broadcast')>=2&&ins(m).some(s=>s.replay))&&any(by('evsxt'),d=>R.I(d,'tc'))&&clean;
 
  case 25:case 26:{const t=n===25?'e845':'c414';return any(by('k12'),d=>inf(d).play?.src.some(x=>x.t===t)&&inf(d).play.lvl==='line')&&R.errs===0;}
  case 27:return by('k12').filter(d=>{const p=inf(d).play?.src||[];return p.some(x=>x.t==='ur1')&&p.some(x=>x.t==='ur2');}).length>=2&&R.errs===0;
  case 28:return by('x12').filter(d=>inf(d).play?.src.some(x=>x.t==='qlab')).length>=2&&any(by('ks21'),d=>inf(d).play?.src.some(x=>x.t==='qlab'))&&R.errs===0;
  case 29:return any(by('k12'),d=>{const p=inf(d).play;return p?.dan&&['e845','md421','c414'].every(t=>p.src.some(x=>x.t===t))&&p.cab.some(c=>c[0]===IP&&c[1]>=80);})&&R.errs===0;
  case 30:return by('syva').filter(d=>inf(d).play?.src.some(x=>x.t==='ur1')).length>=2&&any(by('ptrq25k'),d=>shows(d,'laptop'))&&R.errs===0;
  case 31:return by('absenpl25').some(d=>shows(d,'laptop'))&&R.errs===0&&by('cvt10rx').some(d=>(R.inC.get(d.id+':m')?.len||0)>=180);
  case 32:return live().some(f=>f.sig?.t==='cam_broadcast'&&f.sig.aud?.src.some(x=>x.t==='ur1'))&&R.errs===0;
  case 33:return by('k12').filter(d=>inf(d).play?.src.some(x=>x.t==='laptop')).length>=2&&by('ebpu2220').some(d=>shows(d,'laptop'))&&R.errs===0;
 } return false; }
export const PREWIRE={26:[[1,'o1',2,'c1',10],[2,'l',3,'in',10],[4,'p1',3,'pwr',10]],14:[[1,'s1',2,'in',5],[2,'o1',3,'in',10],[2,'o2',4,'in',10]]};
