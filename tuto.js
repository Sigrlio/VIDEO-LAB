// Didacticiel de lancement : on apprend en faisant, sur un plan à part. Le plan du joueur n'est jamais touché.
// L'étape affichée est recalculée en continu depuis l'état réel de l'app : si on se trompe ou qu'on efface, il revient au bon endroit.
export function initTuto(A){
  const {$}=A, calm=matchMedia('(prefers-reduced-motion: reduce)').matches; let keep=null, L=null, key='', raf=0, spot, coach, hand, tvAt=0, v0=null, lost=0, pos=null;
  const t={on:false,start,stop,welcome,seen(){A.store.set('tuto',1);}};
  const q=s=>[...document.querySelectorAll(s)].find(e=>e.offsetParent!==null||e.getClientRects().length)||null;
  function welcome(){ A.modal(`<h2 style="font-size:22px">Bienvenue dans ta régie</h2><p style="margin-top:10px">Ici, tu poses du vrai matériel, tu tires les câbles, et l'app te dit si ça marcherait sur le terrain.</p><p class="dim" style="margin-top:8px">Première image à l'écran en une minute, en faisant tout toi-même.</p><div class="row" style="margin-top:18px"><button class="gold" data-act="tuto">Apprendre en 1 minute</button><button data-act="closeM">Explorer seul</button></div>`); }
  function start(){ if(t.on)return; keep=A.begin(); t.on=true; L={}; key=''; pos=null; v0=null; tvAt=0; A.store.set('tuto',1);
    spot=Object.assign(document.createElement('div'),{id:'spot',className:'off'}); hand=Object.assign(document.createElement('div'),{id:'hand',hidden:true}); coach=Object.assign(document.createElement('div'),{id:'coach'}); coach.setAttribute('role','dialog'); coach.setAttribute('aria-live','polite'); document.body.append(spot,hand,coach);
    coach.addEventListener('click',e=>{ const g=e.target.closest('[data-g]')?.dataset.g; if(!g)return; A.play('click'); if(g==='next')L.seen=true; else if(g==='diag')L.read=true; else if(g==='mis'){stop();A.startMission(0);} else stop(); }); raf=requestAnimationFrame(loop); }
  function stop(){ if(!t.on)return; t.on=false; cancelAnimationFrame(raf); spot.remove(); hand.remove(); coach.remove(); A.end(keep); keep=null; }
  const NB=6, fitT=()=>A.fit(null,!A.mob()?null:innerWidth<innerHeight?[0,coach.offsetHeight?185:0]:[290,0]);
  // Renvoie {n: étape, h: titre, p: texte, el|r: cible, b: boutons}
  function step(now){ const m=A.mob(), S=A.S, cam=S.devs.find(d=>d.t==='a6400'), tv=S.devs.find(d=>d.t==='tv'), cab=cam&&tv&&S.cables.find(c=>c.a.d===cam.id&&c.b.d===tv.id);
    if(!cam){ L.seen=L.broke=L.saw=L.read=L.fixed=false;
      if(!A.open('L')||A.tab!=='lib')return {n:0,h:'Pose ta première caméra',p:m?'Touche « Matériel » : tout ce que tu peux poser est là.':'Clique sur « Matériel » : tout ce que tu peux poser est là.',el:q(m?'#bottom [data-act=lib]':A.open('L')?'[data-tab=lib]':'#railL [data-act=lib]')||q('#bottom [data-act=none]')};
      if(A.q){ const e=q('[data-add=a6400]'); return {n:0,h:'Choisis la caméra',p:e?'C’est elle : l’hybride Sony α6400.':'Efface ta recherche pour revoir toutes les familles.',el:e||q('#libq')}; }
      if(!A.libCat)return {n:0,h:'Le matériel est rangé par famille',p:'Ouvre « Caméras & sources ».',el:q('#lbody [data-cat=src]'),scroll:1};
      if(A.libCat!=='src')return {n:0,h:'Une autre famille',p:'Reviens en arrière avec la flèche.',el:q('.crumb button'),scroll:1};
      const e=q('.item[data-add=a6400]'); return {n:0,h:'Choisis la caméra',p:(m?'Touche':'Clique sur')+' « Hybride Sony α6400 » : elle arrive sur le plan.',el:e||q('#lbody [data-brand=""]'),scroll:1}; }
    if(!tv){ tvAt||=now+550; if(now>tvAt){ tvAt=0; { const a=A.area(), tall=a.h>a.w; A.place('tv',cam.x+(tall?150:300),cam.y+(tall?190:40)); } if(m){A.fold('L',true);A.fold('R',true);} fitT(); } return {n:1,h:'Bien joué !',p:'Je t’ajoute un téléviseur.'}; }
    if(!cab){ L.seen=L.broke=L.saw=L.read=L.fixed=false; if(m&&(A.open('L')||A.open('R'))){A.fold('L',true);A.fold('R',true);fitT();} if(cam.id&&S.cables.length)return {n:1,h:'Presque',p:'Ce câble ne relie pas la caméra au téléviseur. Annule et recommence.',el:q('[data-act=undo]')};
      return {n:1,h:'Tire le câble',p:`Les sorties sont à droite, les entrées à gauche. ${m?'Pose ton doigt sur':'Attrape'} la prise HDMI de la caméra et tire jusqu’au téléviseur.`,ports:[A.xy(cam,'o','hdmi'),A.xy(tv,'i','in')],dv:[cam,tv]}; }
    if(!L.seen)return {n:2,h:'L’image arrive !',p:'Les flèches montrent le sens du signal. La couleur du câble dit son type : blanc, c’est du HDMI.',dv:[cam,tv],b:[['next','Continuer']]};
    const bad=A.R.cst.get(cab.id)?.st==='err'; if(bad)L.broke=true;
    if(!L.broke){ if(A.selC!==cab.id){ if(m&&(A.open('L')||A.open('R'))){A.fold('L',true);A.fold('R',true);} return {n:3,h:'Provoque une panne',p:(m?'Touche':'Clique sur')+' le câble pour voir ses réglages.',at:A.mid(cab)}; }
      if(!A.open('R'))return {n:3,h:'Provoque une panne',p:'Ouvre ses réglages.',el:q('#bottom [data-act=insp]')||q('#railR button')};
      return {n:3,h:'Trop long, volontairement',p:'Le HDMI cuivre tient environ 15 m. Choisis 50 m, pour voir.',el:q('[data-len="50"]'),scroll:1}; }
    if(!L.read&&bad&&L.saw&&(A.selC||A.sel.size||!A.open('R')))L.read=true;
    if(!L.read&&bad){ if(A.selC||A.sel.size||!A.open('R'))return {n:4,h:'Plus d’image',p:'Le voyant passe au rouge. Touche-le : c’est ton diagnostic, toujours en haut.',el:q('#pill')};
      L.saw=true; return {n:4,h:'Il te dit quoi, et pourquoi',p:'Chaque ligne explique la panne comme sur le terrain. '+(m?'Touche':'Clique sur')+' une ligne pour aller droit au câble en cause.',el:q('#rbody .iss')||q('#pill'),b:[['diag','Compris']]}; }
    if(bad)return {n:4,h:'Répare',p:'Une erreur n’est jamais grave : « Annuler » revient en arrière, autant de fois que tu veux.',el:q('[data-act=undo]')};
    if(!L.fixed){ L.fixed=true; L.at=now+700; if(m){A.fold('L',true);A.fold('R',true);} A.fit(); v0=null; }
    if(!L.moved){ if(!v0&&now>L.at&&!A.moving)v0={...A.view}; const v=A.view; if(v0&&!A.moving&&(Math.hypot(v.x-v0.x,v.y-v0.y)>50||Math.abs(v.z/v0.z-1)>.12)){L.moved=true;A.haptic('connect');}
      return {n:5,h:'Promène-toi sur le plan',p:m?'Glisse un doigt sur le fond pour bouger, écarte deux doigts pour zoomer.':'Molette pour zoomer, clic droit maintenu pour bouger. « Tout voir » recadre.'}; }
    return {n:NB,h:'Tu sais tout faire',p:`Les missions t’apprennent le métier pas à pas, le mémo garde les règles d’or${A.racks()?', et l’atelier te laisse monter tes racks':''}. Ce didacticiel reste dans « ${m?'Plus':'Menu'} ».`,b:[['mis','Première mission'],['end','Mon plan']]}; }
  function loop(now){ if(!t.on)return; raf=requestAnimationFrame(loop); const s=step(now); if(!t.on||!s)return;
    const k=s.n+s.h+s.p; if(k!==key){ const n0=key?+key[0]:-1; if(key&&s.n>n0)A.haptic('tick'); key=k; coach.innerHTML=`<h3>${s.h}</h3><p>${s.p}</p><div class="row">${s.b?s.b.map((b,i)=>`<button data-g="${b[0]}" class="${i?'':'gold'}">${b[1]}</button>`).join(''):`<span class="steps" aria-label="Étape ${s.n+1} sur ${NB}">${Array.from({length:NB},(_,i)=>`<i class="${i<s.n?'ok':i===s.n?'on':''}"></i>`).join('')}</span>`}${s.n<NB?'<button class="skip" data-g="end">Passer</button>':''}</div>`; if(s.scroll&&s.el)s.el.scrollIntoView({block:'center',behavior:calm?'auto':'smooth'}); }
    let r=null; if($('#modal.on')||$('#quick.on')){} else if(s.el){const b=s.el.getBoundingClientRect(); r=[b.left-5,b.top-5,b.width+10,b.height+10];} else if(s.at)r=[s.at[0]-26,s.at[1]-22,52,44]; else if(s.dv){const [a,b]=s.dv.map(A.box),x=Math.min(a[0],b[0]),y=Math.min(a[1],b[1]); r=[x-14,y-14,Math.max(a[0]+a[2],b[0]+b[2])-x+28,Math.max(a[1]+a[3],b[1]+b[3])-y+28];
      const z=A.area(), out=[a,b].some(q=>q[0]<z.x-8||q[1]<z.y-8||q[0]+q[2]>z.x+z.w+8||q[1]+q[3]>z.y+z.h+8); if(!out||A.moving||A.busy())lost=now; else if(now-lost>1200){lost=now;fitT();} }
    spot.classList.toggle('off',!r); if(r)Object.assign(spot.style,{left:r[0]+'px',top:r[1]+'px',width:r[2]+'px',height:r[3]+'px'});
    const mv=s.ports&&s.ports[0]&&s.ports[1]&&!A.moving&&!A.busy(); coach.dataset.path=s.ports?s.ports.join():''; hand.hidden=!mv; if(mv){ const [a,b]=s.ports, u=calm?1:Math.min(1,(now/1700%1)*1.35), e=u*u*(3-2*u); hand.style.transform=`translate(${a[0]+(b[0]-a[0])*e}px,${a[1]+(b[1]-a[1])*e}px)`; hand.style.opacity=u>=1?.5:1; }
    // la bulle se met là où elle ne cache ni la cible ni le chemin
    coach.style.opacity=A.moving&&s.dv?0:1;
    const W=innerWidth,H=innerHeight,w=coach.offsetWidth,h=coach.offsetHeight,g=16, cx=(W-w)/2, bot=H-h-(A.mob()&&W<H?90:20), cl=(v,m)=>Math.max(8,Math.min(m-8,v)); let C=[[cx,s.n===5&&A.mob()?74:bot]];
    if(r){ const [X,Y,RW,RH]=r, mx=X+RW/2-w/2, my=Y+RH/2-h/2; C=[[X+RW+g,my],[X-w-g,my],[mx,Y+RH+g],[mx,Y-h-g],[cx,bot],[cx,70],[8,bot],[W-w-8,bot],[8,70],[W-w-8,70]].map(([a,b])=>[cl(a,W-w),cl(b,H-h)]); const ov=([a,b])=>Math.max(0,Math.min(a+w,X+RW+4)-Math.max(a,X-4))*Math.max(0,Math.min(b+h,Y+RH+4)-Math.max(b,Y-4)); C.sort((a,b)=>ov(a)-ov(b)); }
    const [x,y]=pos=C[0]; coach.style.left=Math.round(x)+'px'; coach.style.top=Math.round(y)+'px'; }
  return t; }
