// VIDEO LAB — cœur de l'atelier de racks (sans affichage, testable dans Node)
// Un rack posé sur le plan est « déplié » en ses vrais appareils avant la simulation : même moteur, mêmes règles.
import {simulate,SIG,SDI,REF,HDMI,FIB,HDBT,IP,USB,SMPTE,TC,COM,PWR,DP,LED,MUX,XLR,SPK,MHF,VIDEO,fname} from './sim.js';

// Encombrement : U, largeur en sixièmes de 19 pouces (6 = pleine largeur, 3 = demi-rack, 2 = tiers sur tablette), poids kg, consommation W (ordres de grandeur).
export const SPEC=new Map(`media 1 6 4 40|bars 1 3 1.5 15|testbox 1 2 .4 6|hdcu3500 3 3 6.3 250|hxcufb80 2 6 6.2 120|akucu600 2 6 8.9 500
syncgen 1 3 1.5 15|da_ref 1 3 1.2 10|spg8000a 1 6 5 60|nanosyncs 1 6 2.5 20
h2s 1 2 .3 5|h2s12 1 2 .3 5|s2h 1 2 .3 5|s2h12 1 2 .3 5|crossconv 1 2 .5 10|scaler 1 3 1.5 20|frame_sync 1 3 1.5 15|fib_tx 1 2 .3 5|fib_rx 1 2 .3 5|hdbt_tx 1 2 .5 12|hdbt_rx 1 2 .5 12|ndi_enc 1 2 .4 10|ndi_dec 1 2 .4 10|mdhx 1 2 .4 8|mdcross 1 2 .4 8|dec12gcross 1 2 .4 8|bmdbidir12g 1 2 .3 5|bmdfiber12g 1 2 .4 5|bmdudc 1 2 .4 5|ajahi5 1 2 .3 5|ajaha5 1 2 .3 5|ajafs4 1 6 3.9 90|imagepro4k 1 6 6.8 125|imageproii 1 6 5.5 100|kiloviewn60 1 2 .5 12|kiloviewn50 1 2 .5 12|thinklogictx 1 2 .5 10|thinklogicrx 1 2 .5 10|ubextx 1 3 1.5 30|ubexrx 1 3 1.5 30|mdlx 1 2 .3 5|lumantekhs 1 2 .3 5|kramerhdbttx 1 2 .5 12|kramerhdbtrx 1 2 .5 12|cvt10tx 1 3 2.1 22|cvt10rx 1 3 2.1 22|vio4k 1 6 4.5 45|aja3gama 1 2 .5 10|txau2sdi 1 2 .6 15|txsdi2au 1 2 .6 15|mlinkhtx 1 2 .4 8|mlinkhrx 1 2 .4 8|mlinkstx 1 2 .4 8|mlinksrx 1 2 .4 8|avprohtx 1 2 .5 10|avprohrx 1 2 .5 10|bridgemhh 1 2 .4 8
da_sdi 1 2 .4 6|da_12g 1 3 1 15|split_hdmi 1 2 .4 6|sw_hdmi 1 2 .4 6|router 1 6 2.5 20|router16 1 6 3 28|netswitch 1 3 1 10|vh40 2 6 6 47|vh20 1 6 3.5 28|vh12 1 6 3 21|lwmx2 1 6 3.3 75|micron 1 6 5 90|mncompact 3 6 8 120|multidynetx 1 2 .4 6|multidynerx 1 2 .4 6|barnfindmux 1 6 4.5 60|barnfinddemux 1 6 4.5 60|broamanmux 1 6 3.5 40|broamandemux 1 6 3.5 40|muxlana 1 6 3 30|muxlanb 1 6 3 30|gc10 1 3 2.8 20|gc14r 1 6 4.5 40|gc16xt 1 6 5 40|gc26i 1 6 5 50|gc30i 1 6 6 70|gc20t 1 6 6 60|gc10t 1 3 3.4 40|ls10 1 3 1.5 20|aja12gda 1 2 .5 10|bmdda12g 1 2 .8 20|extronmatrix 2 6 5.5 100|kramervs88 1 6 4 60|sdirepeater 1 2 .3 5|fusionda4 1 2 .5 10|fusionda8 1 3 .9 15|kramerhdbtda 1 3 1.2 35|kramervm4 1 2 .6 10|ciscosg300 1 6 4 40|gs710up 1 3 1.4 20|gs516up 1 6 3.5 35|xs508m 1 3 1.9 30|hpcudy 1 3 1.2 15|mlinkfiber 1 2 .3 5|hp162024 1 6 2.6 20|fss1900 1 3 1.3 12|sg30010mpp 1 3 1.4 20|sg30010sfp 1 3 1.4 20|ethdmx4 1 3 1.5 10|luminode4 1 3 2 15|luminode12 1 6 3.5 25|lumicore 1 3 2 20|netronen12 1 6 3.5 25|elcnode8 1 6 3 20
atem_sdi 1 6 4 60|multiviewer 1 2 .7 15|atem8k 2 6 8 250|atem4me 2 6 7.5 255|atem2me 1 6 5 140|avhs6000 3 6 13.5 110|carbonultra 1 6 5.9 114|carbonblack 2 6 7 120|xvs6000 6 6 47 900|mvs3000a 4 6 19 350|atemchd 1 6 4.5 52|bmdmv4 1 2 .7 12|bmdmv16 1 6 3 40
hyperdeck 1 6 3.5 60|hyperdeck_mini 1 2 1 30|hdstudiohdpro 1 6 3.5 50|hdstudio4kpro 1 6 3.7 60|hdstudiohdplus 1 3 1.8 40|shogunstudio2 3 6 5.5 80|kiproultra 2 3 2.6 60|kiprogo 2 3 2.3 55|evsxt 6 6 45 700|evsxs 4 6 25 500|vmix 4 6 17 600|vmixcall 4 6 17 600|pc_obs 4 6 14 350|streamer 1 3 1 15|linkpi 1 2 .5 10
mctrl4k 2 6 4.6 30|vx1000 2 6 6.2 95|vx600 1 6 4 28|novaprouhdjr 3 6 6.3 70|novah 5 6 15 210|tesserasx40 2 6 8 140|tesseras8 1 6 5 90|mx40pro 2 6 7.5 70|mx30 2 6 7.2 55|mctrlr5 1 6 3.5 40|mctrl660 1 6 4.1 20
aquilonrs1 4 6 20 500|aquilonrs2 4 6 22 600|aquilonrs4 5 6 28 900|aquiloncplus 5 6 28 900|ascender48 4 6 19 285|ascender32 4 6 18 270|pulse2 2 6 6.2 70|pulse4k 2 6 7.6 80|quickvu 2 6 6.2 70|e2gen2 4 6 31 1100|s34k 3 6 24 826|pds4k 2 6 6.2 151|pds902 1 6 5.7 100|vp440 1 6 2.7 40
d3gx2c 4 6 22 1400|d3vx4 4 6 21 1200|d3ex2 2 6 11 800|watchout 4 6 18 700|modulokinetic 4 6 18 900|moduloplayer 4 6 15 600|millumin 3 3 4 300|resolume 4 6 16 600|xpresscue 1 6 2 60|brightsign 1 2 .5 15|wavessystem 1 6 2.5 40|pcregie 4 6 14 180|picturallpro 4 6 20 700|vnode6 4 6 17 700|moduloplayernano 1 3 2.5 150
artist 2 6 6.5 150|riedel1000 1 6 2.5 25|riedel2000 1 6 2.6 35|fs2base 1 6 4 60|helixms 1 6 3 60
true1dist 1 6 3 0|ur4d 1 6 4.8 20|ad4d 1 6 4.8 26|psm1000 1 6 4.8 30|dt168 4 6 4.5 30|la_p1 1 6 4.5 40|rio1608 3 6 9 90|rio3224 5 6 15.5 120|ri8 1 6 3 25|ro8 1 6 3 25|sqone8 2 6 4.5 35|dn1248 3 6 7.4 75|kickbox4x4r 1 6 3.3 20|ds201 1 6 3.4 9|dl241 1 6 3.2 9
la4x 2 6 11.3 700|la8 2 6 12.2 1200|la12x 2 6 14.5 1600|nxamp 2 6 15.7 700`.split(/[|\n]/).map(l=>{const [id,u,w,kg,W]=l.trim().split(' ');return [id,{u:+u,w:+w,kg:+kg,W:+W}];}));
// Accessoires de rack : aucun signal, mais un vrai rack en a toujours
export const ACC=new Map([['_blank1',{n:'Obturateur 1U',u:1,w:6,kg:.4,W:0,b:'Plaque pleine : l’air chaud ne revient plus en façade'}],['_blank2',{n:'Obturateur 2U',u:2,w:6,kg:.7,W:0,b:'Plaque pleine, deux unités'}],['_vent1',{n:'Grille d’aération 1U',u:1,w:6,kg:.4,W:0,b:'Laisse respirer un appareil qui chauffe'}],['_brush1',{n:'Passe-câbles à brosse 1U',u:1,w:6,kg:.5,W:0,b:'Fait passer des câbles vers la façade, proprement'}],['_drawer2',{n:'Tiroir 2U',u:2,w:6,kg:4.5,W:0,b:'Adaptateurs, piles, gaffer et tournevis'}]]);
export const SIZES=[4,6,8,10,12,16,20,24,30,42];
export const spec=t=>SPEC.get(t)||ACC.get(t);
export const isAcc=t=>ACC.has(t);
export const known=(t,CAT)=>ACC.has(t)||(SPEC.has(t)&&CAT.has(t));
const BASE=1e7, K=1e3;
export const fid=(r,i)=>BASE+r*K+i;
const clone=o=>JSON.parse(JSON.stringify(o));

// ---------- Montage ----------
const cross=(a0,a1,b0,b1)=>a0<b1&&b0<a1;
export const hitsAt=(R,t,u,c,skip)=>{ const s=spec(t); return R.items.filter(o=>{ if(o.id===skip)return false; const q=spec(o.t); return cross(u,u+s.u,o.u,o.u+q.u)&&cross(c,c+s.w,o.c,o.c+q.w); }); };
export const fits=(R,t,u,c,skip)=>{ const s=spec(t); return u>=0&&c>=0&&u+s.u<=R.u&&c+s.w<=6&&!hitsAt(R,t,u,c,skip).length; };
// Première place libre : le lourd part du bas, le reste du haut ; les petits boîtiers complètent d'abord une tablette entamée
export function freeSpot(R,t){ const s=spec(t), L=[], us=Array.from({length:R.u-s.u+1},(_,i)=>i); if(s.kg<10)us.reverse(); for(const u of us)for(let c=0;c+s.w<=6;c+=s.w)if(fits(R,t,u,c))L.push([u,c]); if(s.w<6){ const p=L.find(([u,c])=>c>0); if(p)return p; } return L[0]||null; }
export const newRack=(name,u=12)=>({id:'rk'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),name,u,items:[],cables:[],hide:[],n:1,stars:0});
export function place(R,t,u,c,CAT){ const it={id:R.n++,t,u,c,p:{}}; if(!isAcc(t)){ const T=CAT.get(t), k=R.items.filter(o=>o.t===t).length; it.label=(T.short||T.name)+(k?' '+(k+1):''); } R.items.push(it); return it; }
export function drop(R,id){ R.items=R.items.filter(o=>o.id!==id); R.cables=R.cables.filter(c=>c.a.d!==id&&c.b.d!==id); R.hide=R.hide.filter(h=>+h.slice(1).split('.')[0]!==id); }
export function fillBlanks(R){ let n=0; for(let u=0;u<R.u;u++){ if(R.items.some(o=>o.u<=u&&u<o.u+spec(o.t).u))continue; const two=u+1<R.u&&!R.items.some(o=>o.u<=u+1&&u+1<o.u+spec(o.t).u); R.items.push({id:R.n++,t:two?'_blank2':'_blank1',u,c:0,p:{}}); n++; if(two)u++; } return n; }
export const freeU=R=>{ let n=0; for(let u=0;u<R.u;u++)if(!R.items.some(o=>o.u<=u&&u<o.u+spec(o.t).u))n++; return n; };
export const devsOf=R=>R.items.filter(o=>!isAcc(o.t));
const wattsOf=(o,CAT)=>CAT.get(o.t)?.specs?.consoW||spec(o.t).W;
export function weigh(R,CAT){ let kg=0,m=0,W=0; for(const o of R.items){ const s=spec(o.t); kg+=s.kg; m+=s.kg*(o.u+s.u/2); if(!isAcc(o.t))W+=wattsOf(o,CAT); } return {kg:kg+(R.u*1.1+8), gear:kg, W, cg:kg?m/kg/R.u:0}; }

// ---------- Contrôle d'un rack lu dans une sauvegarde ----------
export function cleanRack(o,CAT){ if(!o||!Array.isArray(o.items)||!Array.isArray(o.cables)||!/^rk[a-z0-9]{4,24}$/.test(o.id))return null; const R={id:o.id,name:String(o.name||'Rack').slice(0,40),u:Math.max(2,Math.min(42,Math.round(+o.u)||12)),items:[],cables:[],hide:[],n:1,stars:Math.max(0,Math.min(3,+o.stars|0))}, ids=new Set();
 for(const i of o.items){ const id=+i?.id,u=+i?.u,c=+i?.c; if(!Number.isInteger(id)||id<1||id>=K||ids.has(id)||!Number.isInteger(u)||!Number.isInteger(c)||!known(i.t,CAT)||!fits(R,i.t,u,c))continue; ids.add(id); const x={id,t:i.t,u,c,p:i.p&&typeof i.p==='object'&&!Array.isArray(i.p)?i.p:{}}; if(!isAcc(i.t))x.label=String(i.label||CAT.get(i.t).short||CAT.get(i.t).name).slice(0,40); R.items.push(x); }
 const it=new Map(R.items.map(x=>[x.id,x])), used=new Set(), cid=new Set(); for(const c of o.cables){ const a=it.get(+c?.a?.d),b=it.get(+c?.b?.d),id=+c?.id; if(!a||!b||a===b||isAcc(a.t)||isAcc(b.t)||!Number.isInteger(id)||id<1||id>=K||cid.has(id))continue; const pa=CAT.get(a.t).out.find(p=>p[0]===c.a.p),pb=CAT.get(b.t).in.find(p=>p[0]===c.b.p),k1='o'+a.id+'.'+c.a.p,k2='i'+b.id+'.'+c.b.p; if(!pa||!pb||pa[2]!==pb[2]||used.has(k1)||used.has(k2))continue; used.add(k1).add(k2); cid.add(id); R.cables.push({id,a:{d:a.id,p:pa[0]},b:{d:b.id,p:pb[0]},len:Math.max(1,Math.min(5,+c.len||1)),ht:typeof c.ht==='string'?c.ht:''}); }
 R.hide=(Array.isArray(o.hide)?o.hide:[]).filter(h=>typeof h==='string'&&/^[io]\d+\./.test(h)&&it.has(+h.slice(1).split('.')[0])); R.n=Math.max(0,...ids,...cid)+1; if(o.del)R.del=1; return R; }

// ---------- Le rack comme appareil ----------
const wired=R=>{ const w=new Set(); for(const c of R.cables)w.add('o'+c.a.d+'.'+c.a.p).add('i'+c.b.d+'.'+c.b.p); return w; };
export const top=R=>[...devsOf(R)].sort((a,b)=>b.u-a.u||a.c-b.c);
export function freePorts(R,CAT){ const w=wired(R), L=[]; for(const o of top(R)){ const T=CAT.get(o.t); for(const io of ['i','o'])for(const p of T[io==='i'?'in':'out']){ const key=io+o.id+'.'+p[0]; if(!w.has(key))L.push({key,io,o,p,on:!R.hide.includes(key)}); } } return L; }
export function typeOf(R,CAT){ const F=freePorts(R,CAT).filter(x=>x.on), w=weigh(R,CAT), D=devsOf(R), nm=x=>[x.o.id+'.'+x.p[0],`${x.o.label} · ${x.p[1]}`,x.p[2],x.p[3]]; const names=top(R).map(o=>o.label);
 const H=R.u*44+40, s=Math.min(276/532,230/H);
 return {id:R.id,kind:'rack',cat:'rack',name:R.name,short:R.name,blurb:`${R.u}U · ${D.length} appareil${D.length>1?'s':''} · ${names.slice(0,3).join(', ')}${names.length>3?'…':''}`,desc:`Rack monté dans l'atelier. À l'intérieur : ${names.join(', ')||'rien pour le moment'}. Chaque appareil garde son vrai comportement : le signal suit exactement le câblage que tu as fait.`,tip:`Compte environ ${Math.round(w.kg)} kg avec la caisse${w.kg>100?' : à quatre, ou sur rampe':w.kg>45?' : à deux au minimum':''}. Consommation cumulée d'environ ${Math.round(w.W).toLocaleString('fr-FR')} W.`,icon:0,in:F.filter(x=>x.io==='i').map(nm),out:F.filter(x=>x.io==='o').map(nm),set:[],tags:[R.u+'U',Math.round(w.kg)+' kg',...(R.stars?['★'.repeat(R.stars)]:[])],largeurCarte:300,ecran:[Math.round(532*s),Math.round(H*s)],rack:R}; }
export function patchCat(CAT,DATA,racks){ for(let i=DATA.dev.length-1;i>=0;i--)if(DATA.dev[i].kind==='rack')DATA.dev.splice(i,1); for(const r of racks){ const t=typeOf(r,CAT); CAT.set(r.id,t); if(!r.del)DATA.dev.push(t); } }

// Réglages d'un appareil du rack : ceux de l'atelier, sauf s'ils ont été changés sur le plan
export const innerP=(d,o)=>d.p.r?.[o.id]||o.p;
export const editP=(d,o)=>{ d.p.r??={}; return d.p.r[o.id]??=clone(o.p); };

export function expand(S,CAT){ const devs=[],cables=[],own=new Map(); const rk=new Map(); for(const d of S.devs){ const t=CAT.get(d.t); if(t.kind!=='rack'){ devs.push(d); continue; } rk.set(d.id,t); for(const o of devsOf(t.rack)){ const id=fid(d.id,o.id); own.set(id,d.id); devs.push({id,t:o.t,x:d.x,y:d.y,label:`${d.label} › ${o.label}`,hue:d.hue,p:innerP(d,o)}); } for(const c of t.rack.cables)cables.push({id:fid(d.id,c.id),a:{d:fid(d.id,c.a.d),p:c.a.p},b:{d:fid(d.id,c.b.d),p:c.b.p},len:c.len,ht:c.ht||''}); }
 const end=e=>{ if(!rk.has(e.d))return e; const i=e.p.indexOf('.'); return {d:fid(e.d,+e.p.slice(0,i)),p:e.p.slice(i+1)}; };
 for(const c of S.cables)cables.push({id:c.id,a:end(c.a),b:end(c.b),len:c.len,ht:c.ht}); return {F:{devs,cables,n:S.n},own,rk,end}; }

const RANK=['err','pwr','warn','rec','ok','idle'];
export function simulateR(S,CAT){ if(!S.devs.some(d=>CAT.get(d.t)?.kind==='rack')){ const r=simulate(S,CAT); r.F=S; r.F0=r; return r; }
 const {F,own,rk,end}=expand(S,CAT), r=simulate(F,CAT), byId=new Map(S.devs.map(d=>[d.id,d])), dev=new Map(r.dev); for(const id of rk.keys())dev.set(id,byId.get(id));
 const info=new Map(r.info), inC=new Map(r.inC), outC=new Map(r.outC), inner=new Map(); for(const c of S.cables){ inC.set(c.b.d+':'+c.b.p,c); outC.set(c.a.d+':'+c.a.p,c); }
 for(const [id,t] of rk){ const L=devsOf(t.rack).map(o=>({o,i:r.info.get(fid(id,o.id))})); inner.set(id,L); const w=L.reduce((a,b)=>RANK.indexOf(b.i.st)<RANK.indexOf(a.i.st)?b:a,L[0]||{i:{st:'idle',msg:'Rack vide'}}); const active=L.filter(x=>['ok','rec','warn'].includes(x.i.st)).length; info.set(id,{st:w.i.st,msg:['err','pwr','warn','rec'].includes(w.i.st)?`${w.o.label} : ${w.i.msg}`:L.length?`${active} / ${L.length} appareils actifs`:'Rack vide',scr:null,inner:L}); }
 const issues=r.issues.map(x=>({...x,ids:[...new Set(x.ids.map(i=>own.get(i)??i))]}));
 const via=(f)=>(d,p)=>{ if(!rk.has(d.id))return f(d,p); const e=end({d:d.id,p}), q=r.dev.get(e.d); return q?f(q,e.p):null; };
 return {...r,dev,info,inC,outC,issues,I:via(r.I),O:via(r.O),P:(d,k)=>rk.has(d.id)?d.p[k]:r.P(d,k),watts:d=>rk.has(d.id)?weigh(rk.get(d.id).rack,CAT).W:r.watts(d),F,F0:r,inner}; }

// Racks utilisés par une installation (à joindre au texte de sauvegarde)
export const usedRacks=(S,CAT)=>[...new Set(S.devs.map(d=>d.t))].map(t=>CAT.get(t)).filter(t=>t?.kind==='rack').map(t=>t.rack);

// ---------- Banc de test ----------
// Branche une vraie source d'essai sur chaque prise d'entrée du rack, puis lit ce qui sort.
export function bench(R,CAT,o={}){ const off=new Set(o.off||[]), typ=typeOf(R,CAT), CAT2=new Map(CAT).set('rk_test',{...typ,id:'rk_test'}), S={devs:[{id:1,t:'rk_test',x:0,y:0,label:R.name,hue:205,p:{}}],cables:[],n:2}; const inner=new Map(devsOf(R).map(x=>[x.id,x]));
 const HU=[205,18,140,280,48,330,95,170,240,60]; let nc=0,np=0,nm=0; const A=(t,label,p={},hue=205)=>{ if(!CAT.has(t))return 0; const d={id:S.n++,t,x:0,y:0,label,hue,p}; S.devs.push(d); return d.id; }, C=(a,ap,b,bp,len=2)=>S.cables.push({id:S.n++,a:{d:a,p:ap},b:{d:b,p:bp},len,ht:''});
 const val=(it,k)=>it.p[k]??CAT.get(it.t).set.find(s=>s.key===k)?.default, mix=devsOf(R).find(x=>['switcher','atem_sdi'].includes(CAT.get(x.t).kind)), fmt=o.fmt||(mix?val(mix,'fmt'):'1080p50'); const fm=(t,f)=>{ const O=CAT.get(t).set.find(s=>s.key==='fmt')?.options.map(x=>x[0])||[]; return O.includes(f)?f:O.includes('1080p50')?'1080p50':O[0]; };
 // Synchro d'essai : une seule pour tout le monde, prise sur le rack s'il la fournit
 const hasRefIn=typ.in.some(p=>p[2]===REF&&!off.has('i'+p[0])), rackRef=typ.out.find(p=>p[2]===REF); let feed=null; const refOut=()=>{ if(!feed){ if(rackRef&&!hasRefIn)feed={d:1,p:rackRef[0],da:0,k:0}; else { const g=A('syncgen','Synchro d’essai'); feed={d:g,p:'r1',da:0,k:0}; } const x=A('da_ref','Synchro d’essai'); C(feed.d,feed.p,x,'in'); feed.da=x; } if(feed.k===5){ const x=A('da_ref','Synchro d’essai'); C(feed.da,'o6',x,'in'); feed.da=x; feed.k=0; } return [feed.da,'o'+(++feed.k)]; };
 const locked=hasRefIn||(rackRef&&!o.noref);
 const fam=(kind,f)=>[...CAT.values()].find(t=>t.kind===kind&&t.family===f)?.id;
 const cam=(cap)=>{ let f=fm('cam_broadcast',fmt); if(cap<2&&f!=='720p50')f='1080i50'; if(cap<4&&f==='2160p50')f=cap<3?'1080p50':'2160p25'; const n=++nc, d=A('cam_broadcast','Caméra '+n,{fmt:f},HU[(n-1)%HU.length]); if(locked)C(...refOut(),d,'ref'); return d; };
 const pc=(cap)=>{ const n=++np, f=cap>=4&&fmt==='2160p50'?'2160p50':fmt==='720p50'?'720p50':'1080p50'; return A('laptop','Ordinateur '+n,{fmt:f,hdcp:false},HU[(n+2)%HU.length]); };
 let net=0, power=0, pk=0; const src=[]; 
 const make=(p,dv)=>{ const k=p[2], T=CAT.get(dv.t); 
  switch(k){ case SDI:{const d=cam(p[3]);return [d,'o1',d];} case HDMI:{const d=pc(p[3]);return [d,'hdmi',d];}
   case FIB:{ if(isNet(T))return null; const kit=CAT.get(T.id.replace(/rx$/,'tx')); if(T.id.endsWith('rx')&&T.kind==='pass_all'&&kit&&kit!==T){ const q=kit.in[0], v=q[2]===HDMI, c=v?pc(q[3]):cam(q[3]), x=A(kit.id,'Émetteur du kit'); C(c,v?'hdmi':'o1',x,q[0]); return [x,kit.out.find(z=>z[2]===FIB)[0],c]; } const c=cam(4),x=A('fib_tx','Émetteur fibre d’essai');C(c,'o1',x,'in');return [x,'fib',c];} case HDBT:{const c=pc(3),x=A('hdbt_tx','Émetteur HDBaseT d’essai');C(c,'hdmi',x,'in');return [x,'rj',c];}
   case USB:{const c=pc(4),x=A('capture_usb','Acquisition d’essai');C(c,'hdmi',x,'in');return [x,'usb',c];}
   case DP:{const e=A('socket16','Prise d’essai'),t=[...CAT.values()].find(t=>t.kind==='media_server'&&t.out.some(q=>q[2]===DP));if(!t)return null;const x=A(t.id,'Serveur média d’essai',{fmt:fm(t.id,'1080p50')},280);if(t.in.some(q=>q[0]==='pwr'))C(e,'p1',x,'pwr');return [x,t.out.find(q=>q[2]===DP)[0],x];}
   case REF:return [...refOut(),0]; case TC:{const x=A('spg8000a','Timecode d’essai');return [x,'t1',x];}
   case PWR:{ if(!power||pk===6){power=A('p17tri32','Arrivée 32 A d’essai');pk=0;} return [power,'p'+(++pk),power]; }
   case XLR:{ const n=++nm; if(['console','stagebox','asplit'].includes(T.kind)){const x=A('e845','Micro '+n);return x&&[x,'o1',x];} const x=A('qlab','Musique '+n);return x&&[x,'o1',x]; }
   case MHF:{ const f=fam('hf_tx',T.family); if(!f)return null; const x=A(f,'Micro HF '+(++nm)); return [x,'rf',x]; }
   case SMPTE:{ const f=fam('cam_head',T.family); if(!f)return null; const n=++nc,x=A(f,'Tête caméra '+n,{fmt:fm(f,fmt)},HU[(n-1)%HU.length]),l=A('cj20','Optique'); C(l,'m',x,'lens'); return [x,'smpte',x]; }
   case COM:{ const f=fam('com_matrix',T.family); if(!f)return null; const x=A(f,'Matrice d’essai'); return [x,CAT.get(f).out.find(q=>q[2]===COM)[0],x]; }
   case LED:{ const c=pc(2),e=A('socket16','Prise d’essai'),x=A('mctrl660','Processeur LED d’essai'); C(c,'hdmi',x,'hdmi'); if(CAT.get('mctrl660').in.some(q=>q[0]==='pwr'))C(e,'p1',x,'pwr'); return [x,'d1',c]; }
   case MUX:{ const m=[...CAT.values()].find(t=>t.kind==='mux'&&t.family===T.family); if(m){ const x=A(m.id,'Multiplexeur d’essai'); m.in.filter(q=>q[2]===SDI).slice(0,4).forEach(q=>C(cam(4),'o1',x,q[0])); return [x,m.out.find(q=>q[2]===MUX)[0],x]; } if(T.kind==='cvt_rx'){ const c=pc(2),e=A('socket16','Prise d’essai'),x=A('mctrl660','Processeur LED d’essai'),v=A('cvt10tx','Convertisseur fibre d’essai'); C(c,'hdmi',x,'hdmi'); if(CAT.get('mctrl660').in.some(q=>q[0]==='pwr'))C(e,'p1',x,'pwr'); [1,2,3,4].forEach(i=>C(x,'d'+i,v,'d'+i)); return [v,'m',c]; } return null; }
   case IP:{ if(net||p[0]!==netPort)return null; const s=A('netswitch','Réseau d’essai'),c=A('awue100','Caméra NDI',{fmt:'1080p50'},330),m=A('e845','Micro Dante'),b=A('dt168','Boîtier de scène'); C(c,'ip',s,'n1'); C(m,'o1',b,'c1'); C(b,'ipo',s,'n2'); net=s; return [s,'o5',s]; } }
  return null; };
 const NP=['netswitch','netswitch_pro','ndi_dec','ndi_bidir','stagebox','console','pc_obs','amp'], ipIn=typ.in.filter(p=>p[2]===IP&&!off.has('i'+p[0])), rank=p=>{const i=NP.indexOf(CAT.get(inner.get(+p[0].split('.')[0]).t).kind);return i<0?99:i;}, netPort=ipIn.sort((a,b)=>rank(a)-rank(b))[0]?.[0];
 for(const p of typ.in){ const key='i'+p[0], it=inner.get(+p[0].split('.')[0]); const e={key,label:p[1],k:p[2],on:!off.has(key),name:'',ok:true}; src.push(e); if(!e.on){ e.name='Débranché'; continue; } const m=make(p,it); if(!m||!m[0]){ e.ok=false; e.name=p[2]===IP?'Un seul câble réseau d’essai suffit':p[2]===FIB?'Fibre réseau : à relier à un autre switch':'À essayer sur le plan'; continue; } C(m[0],m[1],1,p[0]); e.name=S.devs.find(d=>d.id===(m[2]||m[0])).label; }
 const probe=new Map(); for(const p of typ.out)if(p[2]===IP){ const x=A('netswitch','Testeur réseau'); C(1,p[0],x,'n1'); probe.set(p[0],x); }
 const Z=simulateR(S,CAT2), rackDev=S.devs[0], outs=typ.out.map(p=>{ const T=CAT.get(inner.get(+p[0].split('.')[0]).t); if(probe.has(p[0])){ const n=Z.info.get(probe.get(p[0])).net||0, feeds=/^(console|stagebox|hf_rx|streamer|atem_mini|pc_obs|bonding|ndi_enc|ndi_bidir)$/.test(T.kind); return {key:'o'+p[0],label:p[1],k:p[2],s:null,live:n>0||!feeds,aux:feeds?0:1,txt:n?`${n} flux sur le réseau`:feeds?'Aucun flux':'Réseau relié'}; } if(p[2]===FIB&&isNet(T))return {key:'o'+p[0],label:p[1],k:p[2],s:null,live:true,aux:1,txt:'Fibre réseau prête'}; const s=Z.O(rackDev,p[0]); return {key:'o'+p[0],label:p[1],k:p[2],s,...tell(s,p[2],Z)}; });
 const mine=new Set([1]); const issues=Z.issues.filter(x=>x.ids.some(i=>mine.has(i)));
 return {R:Z,S,src,outs,issues,inner:Z.inner.get(1)||[],dev:rackDev,fmt,typ}; }
const isNet=T=>/^netswitch/.test(T.kind);
const nameOf=(R,id)=>R.dev.get(id)?.label||'';
export function tell(s,k,R){ if(!s)return {live:false,txt:'Rien ne sort'}; if(s.v)return {live:true,video:s,txt:s.mv?`Multiview · ${s.tiles.filter(Boolean).length} source(s)`:`${s.src} · ${fname(s.fmt)}`}; if(s.a)return {live:true,audio:s,txt:`♪ ${s.src.map(x=>x.n).join(', ')}${s.lvl==='hp'?' · amplifié':''}`};
 if(s.net){ const n=s.flows.length; return {live:true,txt:n?`${n} flux : ${s.flows.map(f=>(f.name||f.kind||'').split(' › ').pop()).join(', ')}`:'Réseau relié'}; } if(s.gen)return {live:true,aux:1,txt:'Synchro de '+nameOf(R,s.gen).split(' › ').pop()}; if(s.tc)return {live:true,aux:1,txt:'Timecode de '+nameOf(R,s.tc).split(' › ').pop()}; if(s.pw)return {live:true,aux:1,txt:'230 V'}; if(s.led){ const n=s.led.filter(x=>x?.sig).length; return {live:n>0,txt:n?`${n} ligne(s) LED avec image`:'Fibre sans image'}; } if(s.data)return {live:!!s.sig,txt:s.sig?`Data LED · ${s.sig.src}`:'Data LED sans image'}; if(s.sigs){ const n=s.sigs.filter(x=>x.s).length; return {live:n>0,txt:`${n} signal(aux) sur la fibre`}; } if(s.com)return {live:true,txt:'Ligne d’ordres'}; if(s.smpte)return {live:true,txt:'Tête de caméra'}; return {live:true,aux:1,txt:'Présent'}; }

// Contrôle final : 3 étoiles, comme un vrai retour d'atelier
export function review(R,CAT,B){ B??=bench(R,CAT); const D=devsOf(R), w=weigh(R,CAT), nf=freeU(R), L=[], add=(g,ok,t,d)=>L.push({g,ok,t,d});
 const sig=B.outs.filter(o=>!o.aux), live=B.outs.filter(o=>o.live&&(!o.aux||!sig.length)), errs=B.issues.filter(i=>i.lvl==='err'), warns=B.issues.filter(i=>i.lvl==='warn'), pwr=B.inner.filter(x=>x.i.st==='pwr'), sinks=B.inner.filter(x=>x.i.scr||x.i.play||x.i.com||x.i.rec);
 const strip=t=>t.split(R.name+' › ').join('');
 add(1,D.length>0&&B.typ.in.length+B.typ.out.length>0,'Le rack a des prises vers l’extérieur',!D.length?'Monte au moins un appareil.':B.typ.in.length+B.typ.out.length?`${B.typ.in.length} entrée(s), ${B.typ.out.length} sortie(s)`:'Toutes les prises sont cachées : laisse sortir celles dont tu as besoin.');
 add(1,!pwr.length,'Tout est alimenté',pwr.length?`Sans secteur : ${pwr.map(x=>x.o.label).join(', ')}. Relie-les au répartiteur, ou laisse leur prise secteur accessible et branchée.`:`≈ ${Math.round(w.W).toLocaleString('fr-FR')} W au total${w.W>3680?', à répartir sur plusieurs lignes 16 A':w.W?', une ligne 16 A suffit':''}`);
 add(1,!errs.length,'Aucune erreur de signal',errs.length?strip(errs[0].txt):warns.length?`À surveiller : ${strip(warns[0].txt)}`:'Tout est compatible.');
 add(1,D.length>0&&(live.length>0||(!sig.length&&sinks.length>0)),'Le signal traverse le rack',live.length?`${live.length} sortie(s) active(s) sur ${sig.length||B.outs.length}`:sinks.length&&!sig.length?'Les appareils du rack reçoivent bien leur signal.':'Aucune sortie n’est active : vérifie le câblage arrière et les sources d’essai.');
 add(2,D.length>0&&w.cg<=.55,'Le lourd est en bas',!D.length?'':w.cg<=.55?`Centre de gravité à ${Math.round(w.cg*100)} % de la hauteur : stable au roulage.`:`Centre de gravité à ${Math.round(w.cg*100)} % de la hauteur : il basculerait sur une rampe. Descends les appareils lourds.`);
 add(3,D.length>0&&nf===0,'La façade est finie',nf?`${nf}U vide(s) : pose des obturateurs, sinon l’air chaud revient en façade.`:'Aucun trou : l’air circule de l’avant vers l’arrière.');
 const g=n=>L.filter(x=>x.g===n).every(x=>x.ok), stars=g(1)?1+(g(2)?1:0)+(g(3)?1:0):0; return {L,stars,w,nf,B}; }

// ---------- Commandes d'atelier ----------
const kinds=(R,CAT,...k)=>devsOf(R).filter(o=>k.includes(CAT.get(o.t).kind));
export const ORDERS=[
 {id:'fly',t:'Flypack de tournage',u:6,s:'Une équipe part en captation demain. Elle veut un mélangeur et un enregistreur dans une petite caisse.',g:'6U maximum. Au moins 4 entrées SDI accessibles, le programme enregistré dans le rack, et une sortie programme disponible.',h:'Une sortie PGM du mélangeur va dans l’entrée SDI de l’enregistreur, l’autre reste libre. Pense au générateur de synchro si ton mélangeur en réclame une.',
  ok:(R,CAT,B)=>{ const m=kinds(R,CAT,'switcher','atem_sdi'); return m.some(x=>B.typ.in.filter(p=>p[2]===SDI&&+p[0].split('.')[0]===x.id).length>=4&&B.outs.some(o=>o.live&&/^o\d+\.pgm/.test(o.key)&&+o.key.slice(1).split('.')[0]===x.id)&&B.inner.some(z=>['hyperdeck','hyperdeck_mini'].includes(CAT.get(z.o.t).kind)&&z.i.scr?.via?.includes(fid(1,x.id)))); }},
 {id:'hf',t:'Quatre micros sans fil',u:4,s:'Un plateau télé demande quatre micros HF, prêts à brancher sur n’importe quelle console.',g:'4U maximum. Quatre micros HF reçus, et quatre sorties son accessibles.',h:'Un récepteur double tient dans 1U et reçoit deux micros. Il t’en faut deux.',
  ok:(R,CAT,B)=>B.outs.filter(o=>o.k===XLR&&o.audio&&kinds(R,CAT,'hf_rx').some(x=>x.id===+o.key.slice(1).split('.')[0])).length>=4},
 {id:'amp',t:'Rack de puissance',u:8,s:'Le système son part en tournée. Il faut deux amplis dans la même caisse, avec une seule arrivée électrique.',g:'8U maximum. Au moins deux amplis alimentés par un répartiteur monté dans le rack, et 8 sorties enceintes actives.',h:'Le répartiteur TRUE1 alimente les amplis à l’arrière. Une ligne de 16 A donne 3 680 W : choisis des amplis qui tiennent dedans.',
  ok:(R,CAT,B)=>{ const a=kinds(R,CAT,'amp'), P=kinds(R,CAT,'pwr_dist').map(x=>x.id); return a.length>=2&&a.every(x=>R.cables.some(c=>c.b.d===x.id&&/^pwr/.test(c.b.p)&&P.includes(c.a.d)))&&B.outs.filter(o=>o.k===SPK&&o.live).length>=8; }},
 {id:'led',t:'Mur LED à 200 mètres',u:6,s:'Le mur LED est au bout du site. Le câble data s’arrête à 100 m : il faut partir en fibre.',g:'6U maximum. Une image entre dans un processeur LED, et ressort du rack sur une fibre avec au moins 4 lignes de data.',h:'Les sorties Data du processeur vont dans le convertisseur fibre Novastar côté processeur.',
  ok:(R,CAT,B)=>B.outs.some(o=>o.k===MUX&&o.s?.led?.filter(x=>x?.sig).length>=4)},
 {id:'com',t:'Les ordres du spectacle',u:6,s:'Le régisseur veut parler à tout le monde. Il lui faut la matrice d’intercom et son panneau au même endroit.',g:'6U maximum. Une matrice, un panneau relié à elle dans le rack, et au moins 4 lignes d’ordres accessibles.',h:'Matrice et panneau doivent être de la même marque. Un port de la matrice va dans l’entrée intercom du panneau.',
  ok:(R,CAT,B)=>B.inner.some(x=>CAT.get(x.o.t).kind==='com_panel'&&x.i.com&&R.cables.some(c=>c.b.d===x.o.id))&&B.outs.filter(o=>o.k===COM&&o.live).length>=4},
 {id:'media',t:'Régie projection complète',u:16,s:'Un grand événement : un serveur média envoie son contenu dans un processeur d’écrans, tout part du même rack.',g:'16U maximum. Serveur média et processeur d’écrans dans le rack, le serveur alimenté par un répartiteur du rack, une synchro commune aux deux, et l’image du serveur sur une sortie du processeur.',h:'Vérifie les prises : si le serveur sort en DisplayPort, choisis un processeur qui a cette entrée. Le générateur de synchro alimente l’entrée Genlock de chacun quand elle existe.',
  ok:(R,CAT,B)=>{ B=bench(R,CAT,{off:B.typ.in.filter(p=>VIDEO.has(p[2])).map(p=>'i'+p[0])}); const M=kinds(R,CAT,'media_server'), E=kinds(R,CAT,'screen_mgr'), P=kinds(R,CAT,'pwr_dist').map(x=>x.id), G=kinds(R,CAT,'syncgen','sync_pro','da_ref').map(x=>x.id), ref=x=>R.cables.some(c=>c.b.d===x.id&&c.b.p==='ref'&&G.includes(c.a.d)); return M.some(m=>ref(m)&&R.cables.some(c=>c.b.d===m.id&&c.b.p==='pwr'&&P.includes(c.a.d))&&E.some(e=>ref(e)&&B.outs.some(o=>+o.key.slice(1).split('.')[0]===e.id&&o.video&&!o.video.mv&&o.video.via.includes(fid(1,m.id))))); }} ];
export const orderDone=(o,R,CAT,B,V)=>R.u<=o.u&&V.stars>=1&&!!o.ok(R,CAT,B);

// Modèles prêts à l'emploi : [nom, U, appareils [type,u,c], câbles [a,prise,b,prise], réglages]
const TPL=[
 ['Flypack SDI',6,[['atem2me',4,0],['hdstudiohdpro',3,0],['spg8000a',2,0],['bmdmv4',5,0],['true1dist',0,0],['_brush1',1,0]],[[1,'pgm1',2,'sdi'],[3,'r1',1,'ref'],[3,'r2',2,'ref'],[3,'t1',2,'tc'],[1,'pvw',4,'s1']],{}],
 ['Rack amplis',6,[['la4x',0,0],['la4x',2,0],['true1dist',4,0],['la_p1',5,0]],[[3,'p1',1,'pwr'],[3,'p2',2,'pwr']],{}],
 ['Départ LED fibre',4,[['vx600',2,0],['cvt10tx',1,0],['true1dist',0,0]],[[1,'d1',2,'d1'],[1,'d2',2,'d2'],[1,'d3',2,'d3'],[1,'d4',2,'d4'],[3,'p1',1,'pwr']],{}]];
export const TEMPLATES=TPL.map(t=>({name:t[0],u:t[1],n:t[2].length}));
export function fromTemplate(i,CAT){ const [name,u,it,ca,ps]=TPL[i], R=newRack(name,u); it.forEach(([t,a,c])=>{ if(known(t,CAT)&&fits(R,t,a,c))place(R,t,a,c,CAT); else R.n++; }); Object.entries(ps).forEach(([k,p])=>{const o=R.items.find(x=>x.id===+k);if(o)Object.assign(o.p,p);}); ca.forEach(([a,ap,b,bp])=>wire(R,CAT,a,ap,b,bp)); fillBlanks(R); return cleanRack(R,CAT); }
export function wire(R,CAT,a,ap,b,bp){ const A=R.items.find(o=>o.id===a),B=R.items.find(o=>o.id===b); if(!A||!B||a===b)return null; const pa=CAT.get(A.t).out.find(p=>p[0]===ap),pb=CAT.get(B.t).in.find(p=>p[0]===bp); if(!pa||!pb||pa[2]!==pb[2]||R.cables.some(c=>c.a.d===a&&c.a.p===ap))return null; R.cables=R.cables.filter(c=>!(c.b.d===b&&c.b.p===bp)); const c={id:R.n++,a:{d:a,p:ap},b:{d:b,p:bp},len:1,ht:''}; R.cables.push(c); return c; }
