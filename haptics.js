// Retour haptique : un vocabulaire court, le même geste donne toujours la même sensation.
// APK Android : moteur haptique natif (VLNative.haptic). Navigateur Android : navigator.vibrate.
// iPhone : aucune API web ; seul un interrupteur natif touché par le doigt fait vibrer (iOS 17.4 et plus).
// nom : [motif en ms, priorité]
const H={tick:[6,1],click:[8,1],open:[8,1],snap:[7,1],grab:[12,2],drop:[[10,24,6],2],pop:[14,2],cut:[16,2],hold:[20,3],rec:[[12,50,12],3],delete:[[18,30,8],3],connect:[[9,34,20],4],fail:[[22,44,22,44,30],5],success:[[16,50,16,50,22,70,38],6]};
const nat=window.VLNative?.haptic?n=>window.VLNative.haptic(n):null, vib=navigator.vibrate?.bind(navigator);
export const IOS=!nat&&!vib&&'switch' in HTMLInputElement.prototype&&matchMedia('(pointer:coarse)').matches;
export const canHaptic=!!nat||(!!vib&&matchMedia('(pointer:coarse)').matches)||IOS;
let on=true, until=0, prio=0, lab=null;
export const hapticOn=v=>{ on=v; if(!v)vib?.(0); if(IOS)cover(v); };
export function haptic(n){ const h=H[n]; if(!on||!h||!canHaptic||navigator.userActivation?.hasBeenActive===false)return false; const t=performance.now();
  if(t<until&&h[1]<=prio)return false; // un effet fort n'est jamais coupé par un effet plus faible
  const p=[].concat(h[0]); until=t+p.reduce((a,b)=>a+b,0)+25; prio=h[1];
  try{ if(nat)nat(n); else if(vib)vib(h[0]); else tap(); }catch{} return true; }
// iOS 17.4 à 26.4 : basculer l'interrupteur par script suffit encore. Sans effet (et sans risque) au-delà.
function tap(){ if(window.event?.target?.classList?.contains('hx'))return; if(!lab){ lab=document.createElement('label'); lab.ariaHidden='true'; lab.style.cssText='position:fixed;left:-99px;opacity:0;pointer-events:none'; lab.innerHTML='<input type="checkbox" switch tabindex="-1">'; document.body.append(lab); lab.addEventListener('click',e=>e.stopPropagation()); } lab.click(); }
// iOS 26.5 et plus : le doigt doit toucher lui-même l'interrupteur. On en pose un, invisible, sur les barres fixes seulement (jamais dans une liste qui défile).
const BARS='#top button,#bottom button,#zoom button,#modes button,#misbar button';
let mo=null; function cover(v){ mo?.disconnect(); mo=null; document.querySelectorAll('.hx').forEach(e=>e.remove()); if(!v)return;
  const put=()=>document.querySelectorAll(BARS).forEach(b=>{ if(b.querySelector('.hx'))return; const i=document.createElement('input'); i.type='checkbox'; i.setAttribute('switch',''); i.className='hx'; i.tabIndex=-1; i.ariaHidden='true'; b.append(i); });
  put(); mo=new MutationObserver(put); for(const s of ['#top','#bottom','#zoom','#modes','#misbar']){const e=document.querySelector(s);if(e)mo.observe(e,{childList:true,subtree:true});} }
