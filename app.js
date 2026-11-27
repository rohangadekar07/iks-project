
/* =====================================================================
   Swarajya historical sketchbook.
   The original Sketchbook strip-curl renderer is adapted to local SVG spreads.  The leaf that turns is a real curved surface: a chain of
   nested strips whose tangent sweeps through an arc, so the page bends
   the way paper bends instead of pivoting like a flat door.
   ===================================================================== */
function __threeuiStorageImage(){ return new Image(); }
const Q=new URLSearchParams(location.search);
const DIR='assets/';
const PAGES=[
  {file:"plate-01.svg",title:"The geography of Swarajya",place:"Terrain & movement",photo:{"url": "https://commons.wikimedia.org/wiki/Special:FilePath/Rajgad_Fort_in_Pune%2C_Maharashtra.jpg?width=1600", "x": 944.0, "y": 286.0, "w": 720.0, "h": 510.0, "alt": "Modern photograph of Rajgad Fort"}},
  {file:"plate-02.svg",title:"Forts as working institutions",place:"Defence & command",photo:{"url": "https://commons.wikimedia.org/wiki/Special:FilePath/RaigadFort.jpg?width=1600", "x": 944.0, "y": 286.0, "w": 720.0, "h": 510.0, "alt": "Modern photograph of Raigad Fort"}},
  {file:"plate-03.svg",title:"Bahirji Naik: memory & evidence",place:"Intelligence tradition",photo:{"url": "https://commons.wikimedia.org/wiki/Special:FilePath/Pratapgad_fort_in_Maharashtra.jpg?width=1600", "x": 944.0, "y": 286.0, "w": 720.0, "h": 510.0, "alt": "Modern photograph of Pratapgad Fort"}},
  {file:"plate-04.svg",title:"Scouts, informants & couriers",place:"People in the network",photo:{"url": "https://commons.wikimedia.org/wiki/Special:FilePath/Sinhgad_Fort_pune.jpg?width=1400", "x": 968.0, "y": 278.0, "w": 672.0, "h": 560.0, "alt": "Modern photograph of Sinhagad Fort"}},
  {file:"plate-05.svg",title:"Letters & reports",place:"Written information",photo:{"url": "https://commons.wikimedia.org/wiki/Special:FilePath/Panhala_Fort.jpg?width=1400", "x": 944.0, "y": 286.0, "w": 720.0, "h": 510.0, "alt": "Modern photograph of Panhala Fort"}},
  {file:"plate-06.svg",title:"The journey of a message",place:"Illustrative reconstruction",photo:{"url": "https://commons.wikimedia.org/wiki/Special:FilePath/TornaFort.jpg?width=1600", "x": 944.0, "y": 286.0, "w": 720.0, "h": 510.0, "alt": "Modern photograph of Torna Fort"}},
  {file:"plate-07.svg",title:"The fort office",place:"Administration",photo:{"url": "https://commons.wikimedia.org/wiki/Special:FilePath/View_of_Shivneri_Fort.jpg?width=1600", "x": 968.0, "y": 278.0, "w": 672.0, "h": 560.0, "alt": "Modern photograph of Shivneri Fort"}},
  {file:"plate-08.svg",title:"Three moments under pressure",place:"Case studies",photo:{"url": "https://commons.wikimedia.org/wiki/Special:FilePath/Vijaydurg_Fort_08.jpg?width=1600", "x": 944.0, "y": 300.0, "w": 720.0, "h": 470.0, "alt": "Modern photograph of Vijaydurg Fort"}},
  {file:"plate-09.svg",title:"What the evidence allows",place:"Research findings",photo:{"url": "https://commons.wikimedia.org/wiki/Special:FilePath/SINDHUDURG_FORT.jpg?width=1600", "x": 944.0, "y": 285.0, "w": 720.0, "h": 520.0, "alt": "Modern photograph of Sindhudurg Fort"}}
]
PAGES.forEach(p=>p.url=DIR+p.file);
const M=PAGES.length, LAND=0;

const wrap=document.getElementById('sbWrap');
const stage=document.getElementById('sbStage');
const sb3d=document.getElementById('sb3d');
const book=document.getElementById('sbBook');
const capBox=document.getElementById('sbCaptions');
const hint=document.getElementById('sbHint');
const REDUCED=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ------------------------------------------------ the turning leaf */
const N=18;            /* strips — enough for a smooth curve          */
const SPAN=0.449;      /* gutter → outer page edge, as a fraction     */
const BETA=0.60;       /* peak curl of the arc, radians              */
let idx=0, turn=null;  /* turn = {dir, from, to, t}                   */
let strips=[];         /* the chain, kept for per-frame lighting       */

function el(t,c){const e=document.createElement(t);if(c)e.className=c;return e}
function imgEl(i,side){
  const im=new __threeuiStorageImage();im.className='sb-half-img '+side;
  im.draggable=false;im.alt='';im.src=PAGES[i].url;return im;
}
function photoLayer(i,side){
  const p=PAGES[i],spec=p.photo;if(!spec)return null;
  const layer=el('div','sb-photo-layer');
  const image=new __threeuiStorageImage();image.className='sb-photo-image';image.src=spec.url;image.alt=spec.alt;image.draggable=false;
  layer.appendChild(image);
  const left=side==='right'?(spec.x-880)/880*100:spec.x/1760*100;
  const width=side==='right'?spec.w/880*100:spec.w/1760*100;
  layer.style.left=left+'%';layer.style.top=spec.y/1240*100+'%';
  layer.style.width=width+'%';layer.style.height=spec.h/1240*100+'%';
  return layer;
}
function halfEl(pos,i){
  const d=el('div','sb-half '+pos);
  d.appendChild(imgEl(i,pos));
  if(pos==='right'){const photo=photoLayer(i,'right');if(photo)d.appendChild(photo);}
  d.appendChild(el('div','gutter-shade '+pos));
  return d;
}
/* build the strip chain once per turn; background offsets are pure
   geometry, so they never need touching again while it animates */
function buildCurl(dir,from,to){
  strips=[];
  const c=el('div','curl '+dir);
  c.style.setProperty('--n',N);
  c.style.setProperty('--span',SPAN);
  let host=c;
  for(let i=0;i<N;i++){
    const s=el('div','strip');
    s.style.setProperty('--i',i);
    const gut='calc(var(--bw) * 0.5)';
    const sw='calc(var(--bw) * '+SPAN+' / '+N+')';
    const A='calc(-1 * ('+gut+' + '+i+' * '+sw+'))';         /* faces the from-page  */
    const B='calc('+(i+1)+' * '+sw+' - '+gut+')';            /* faces the to-page    */
    const f=el('div','face front'), b=el('div','face back');
    const scale=book.clientWidth/1760;
    const globalFrontX=dir==='next'?(book.clientWidth*.5+i*book.clientWidth*SPAN/N):(book.clientWidth*.5-(i+1)*book.clientWidth*SPAN/N);
    const globalBackX=dir==='next'?(book.clientWidth*.5-(i+1)*book.clientWidth*SPAN/N):(book.clientWidth*.5+i*book.clientWidth*SPAN/N);
    const dress=(e,pageIndex,px,globalStripX)=>{
      const p=PAGES[pageIndex],layers=[`url("${p.url}")`],sizes=['var(--bw) auto'],positions=[`${px} center`];
      if(p.photo && p.photo.image && p.photo.image.naturalWidth){
        const spec=p.photo,photoW=spec.w*scale,photoH=spec.h*scale;
        const cover=Math.max(photoW/p.photo.image.naturalWidth,photoH/p.photo.image.naturalHeight);
        const drawnW=p.photo.image.naturalWidth*cover,drawnH=p.photo.image.naturalHeight*cover;
        const cropX=(photoW-drawnW)/2,cropY=(photoH-drawnH)/2;
        layers.unshift(`url("${spec.url}")`);
        sizes.unshift(`${drawnW}px ${drawnH}px`);
        positions.unshift(`${(spec.x*scale-globalStripX)+cropX}px ${spec.y*scale+cropY}px`);
      }
      e.style.backgroundImage=layers.join(',');
      e.style.backgroundSize=sizes.join(',');
      e.style.backgroundPosition=positions.join(',');
      e.style.backgroundRepeat=layers.map(()=> 'no-repeat').join(',');
    };
    dress(f,from,dir==='next'?A:B,globalFrontX);
    dress(b,to,dir==='next'?B:A,globalBackX);
    f.appendChild(el('div','sh'));f.appendChild(el('div','gl'));
    b.appendChild(el('div','sh'));b.appendChild(el('div','gl'));
    s.appendChild(f);s.appendChild(b);
    if(i===N-1)s.classList.add('edge');
    host.appendChild(s);host=s;
    strips.push(s);
  }
  return c;
}
function applyTurn(t){
  const th=Math.PI*t;                       /* how far the leaf has swung */
  const beta=BETA*Math.sin(Math.PI*t);      /* it is flat at both ends    */
  const D=180/Math.PI;
  const tt=th+beta, td=2*beta/N;
  sb3d.style.setProperty('--tt',(tt*D).toFixed(2)+'deg');
  sb3d.style.setProperty('--td',(td*D).toFixed(3)+'deg');
  sb3d.style.setProperty('--shade',Math.sin(Math.PI*t).toFixed(3));
  fadeCaption(t);
  for(let i=0;i<strips.length;i++){
    const l1=Math.abs(Math.cos(tt-i*td));        /* facing at this strip's near edge */
    const l2=Math.abs(Math.cos(tt-(i+1)*td));    /* ...and at its far edge           */
    const st=strips[i].style;
    st.setProperty('--lit',l1.toFixed(3));
    st.setProperty('--a1',((1-l1)*.62).toFixed(3));
    st.setProperty('--a2',((1-l2)*.62).toFixed(3));
  }
}
function paint(){
  book.classList.toggle('turning',Boolean(turn));
  book.textContent='';
  if(!turn){
    const f=el('div','sb-full');
    const im=new __threeuiStorageImage();im.src=PAGES[idx].url;im.alt=PAGES[idx].title;
    im.draggable=false;
    f.appendChild(im);
    const photo=photoLayer(idx,'full');if(photo)f.appendChild(photo);
    book.appendChild(f);
    sb3d.style.setProperty('--shade','0');
  }else{
    const next=turn.dir==='next';
    book.appendChild(halfEl('left', next?turn.from:turn.to));
    book.appendChild(halfEl('right',next?turn.to:turn.from));
    book.appendChild(buildCurl(turn.dir,turn.from,turn.to));
    applyTurn(turn.t);
  }
  const a=el('button','sb-zone sb-prev'),b=el('button','sb-zone sb-next');
  a.setAttribute('aria-label','previous page');b.setAttribute('aria-label','next page');
  book.appendChild(a);book.appendChild(b);
  layout();
  caption();
  marks();
  if(typeof syncZoomLayer==='function')syncZoomLayer();
  if(typeof placeLoupe==='function')placeLoupe();
}
function caption(){
  capBox.textContent='';
  capOut=capIn=null;
  if(turn){
    capOut=el('p','sb-caption live');capOut.textContent=PAGES[turn.from].title;capBox.appendChild(capOut);
    capIn=el('p','sb-caption live');capIn.textContent=PAGES[turn.to].title;capBox.appendChild(capIn);
    fadeCaption(turn.t);
  }else{
    const p=el('p','sb-caption');p.textContent=PAGES[idx].title;capBox.appendChild(p);
  }
}
let capOut=null,capIn=null;
function fadeCaption(t){
  if(!capOut||!capIn)return;
  /* the old title is gone before the new one arrives, so they never
     sit on top of each other mid-drag */
  const out=1-Math.max(0,Math.min(1,(t-0.10)/0.28));
  const inn=Math.max(0,Math.min(1,(t-0.56)/0.30));
  capOut.style.opacity=out.toFixed(3);
  capIn.style.opacity=inn.toFixed(3);
}
function layout(){
  sb3d.style.setProperty('--bw',book.clientWidth+'px');
}
addEventListener('resize',layout);

/* ------------------------------------------------------ spring loop */
let spring=null;
function animateTo(target,onDone,stiff,damp){
  spring={kind:'spring',v:0,target:target,done:onDone,k:stiff||150,c:damp||22};
  kick();
}
/* the riffle wants a fixed tempo, not a spring settling time */
function tweenTo(target,dur,onDone){
  spring={kind:'tween',from:turn?turn.t:0,target:target,dur:dur,e:0,done:onDone};
  kick();
}
let raf=null,last=0;
function tick(now){
  raf=null;
  const dt=Math.min(0.032,(now-last)/1000||0.016);last=now;
  if(spring&&turn){
    const s=spring;
    if(s.kind==='tween'){
      s.e+=dt;
      const k=Math.min(1,s.e/s.dur);
      turn.t=s.from+(s.target-s.from)*k;
      applyTurn(turn.t);
      if(k>=1){spring=null;const d=s.done;d&&d();}
    }else{
      const x=turn.t-s.target;
      s.v+= (-s.k*x - s.c*s.v)*dt;
      turn.t+=s.v*dt;
      if(Math.abs(turn.t-s.target)<0.002&&Math.abs(s.v)<0.02){
        turn.t=s.target;spring=null;
        applyTurn(turn.t);
        const d=s.done;d&&d();
      }else applyTurn(turn.t);
    }
  }
  viewSpring();
  const lmoved=loupeEase();
  /* kick() may already have queued the next frame from a done-callback */
  if((spring||viewActive||lmoved)&&raf===null) raf=requestAnimationFrame(tick);
}
function kick(){ if(raf===null){last=performance.now();raf=requestAnimationFrame(tick);} }

/* ------------------------------------------- tilt + zoom of the book */
const TILT_X=4.5, TILT_Y=7;      /* degrees — deliberately restrained   */
const ZOOM_MIN=0.9, ZOOM_MAX=1.5;
const view={rx:0,ry:0,z:1, trx:0,try_:0,tz:1};
let viewActive=false;
let lastZ=1;
function applyView(){
  sb3d.style.setProperty('--rx',view.rx.toFixed(2)+'deg');
  sb3d.style.setProperty('--ry',view.ry.toFixed(2)+'deg');
  sb3d.style.setProperty('--zoom',view.z.toFixed(3));
  /* the glass stays put, but the page under it has moved */
  if(view.z!==lastZ){lastZ=view.z;if(typeof placeLoupe==='function')placeLoupe();}
}
function viewSpring(){
  const e=0.14;
  let moved=false;
  for(const [k,t] of [['rx','trx'],['ry','try_'],['z','tz']]){
    const d=view[t]-view[k];
    if(Math.abs(d)>0.0006){view[k]+=d*e;moved=true;}
    else view[k]=view[t];
  }
  if(moved)applyView();
  viewActive=moved;
  return moved;
}
function setView(rx,ry,z){
  view.trx=Math.max(-TILT_X,Math.min(TILT_X,rx));
  view.try_=Math.max(-TILT_Y,Math.min(TILT_Y,ry));
  view.tz=Math.max(ZOOM_MIN,Math.min(ZOOM_MAX,z));
  viewActive=true;kick();
  if(typeof syncZoom==='function')syncZoom();
}
/* the book leans toward the cursor — no dragging, and never far */
function tiltTo(cx,cy){
  if(drag)return;                       /* hold still while a page is being turned */
  const r=book.getBoundingClientRect();
  if(!r.width)return;
  const nx=Math.max(-1,Math.min(1,(cx-(r.left+r.width/2))/(r.width*0.62)));
  const ny=Math.max(-1,Math.min(1,(cy-(r.top+r.height/2))/(r.height*0.9)));
  setView(-ny*TILT_X, nx*TILT_Y, view.tz);
}
addEventListener('pointermove',e=>{
  if(e.pointerType==='touch')return;
  tiltTo(e.clientX,e.clientY);
},{passive:true});
addEventListener('pointerout',e=>{if(!e.relatedTarget)setView(0,0,view.tz)});
addEventListener('blur',()=>setView(0,0,view.tz));
/* the wheel belongs to the page — zoom is on the toolbar, or a double click
   to come back to 100% */
stage.addEventListener('dblclick',()=>setView(view.trx,view.try_,1));

/* ------------------------------------------------------- pointer work */
let drag=null;
function bookRect(){return book.getBoundingClientRect()}
function hideHint(){hint.classList.add('gone')}

stage.addEventListener('pointerdown',e=>{
  if(e.button!==0)return;
  e.preventDefault();                     /* no text selection, no image drag */
  const onBook=e.target.closest('.sb-zone');
  stage.setPointerCapture(e.pointerId);
  hideHint();
  if(!onBook||introOn)return;
  const r=bookRect();
  const dir=(e.clientX-r.left)/r.width>0.5?'next':'prev';
  startTurn(dir,0);
  drag={dir:dir,x0:e.clientX,w:r.width,moved:0,vel:0,tPrev:performance.now()};
});
stage.addEventListener('pointermove',e=>{
  if(!drag)return;
  const dx=e.clientX-drag.x0;
  drag.moved=Math.max(drag.moved,Math.abs(dx));
  const raw=(drag.dir==='next'? -dx : dx)/(drag.w*0.62);
  const t=Math.max(0,Math.min(1,raw));
  const now=performance.now();
  drag.vel=(t-(turn?turn.t:0))/Math.max(0.001,(now-drag.tPrev)/1000);
  drag.tPrev=now;
  if(turn){turn.t=t;applyTurn(t);}
});
function endDrag(e){
  if(!drag)return;
  const d=drag;drag=null;
  if(!turn)return;
  if(d.moved<6){                              /* a tap, not a drag */
    commit();return;
  }
  const go = turn.t>0.42 || d.vel>1.1;
  if(go)commit(); else cancel();
}
stage.addEventListener('dragstart',e=>e.preventDefault());
stage.addEventListener('selectstart',e=>e.preventDefault());
stage.addEventListener('pointerup',endDrag);
stage.addEventListener('pointercancel',endDrag);

/* ------------------------------------------------------ turn control */
function startTurn(dir,t){
  spring=null;
  if(turn){idx=turn.to;turn=null;}      /* settle anything still in flight */
  if(typeof shoveLoupe==='function')shoveLoupe(dir);
  const from=idx;
  turn={dir:dir,from:from,to:dir==='next'?(from+1)%M:(from-1+M)%M,t:t||0};
  paint();
}
function commit(){
  if(!turn)return;
  if(REDUCED){idx=turn.to;turn=null;paint();return;}
  animateTo(1,()=>{idx=turn.to;turn=null;paint();},170,26);
  kick();
}
function cancel(){
  if(!turn)return;
  animateTo(0,()=>{turn=null;paint();},150,24);
  kick();
}
function step(dir){
  if(introOn)endIntro();
  if(turn){ /* finish whatever is in flight first */ idx=turn.to;turn=null; }
  startTurn(dir,0);commit();
}
function goTo(i){
  if(introOn)endIntro();
  if(i===idx)return;
  if(turn){idx=turn.to;turn=null;}
  const fwd=(i-idx+M)%M, back=(idx-i+M)%M;
  if(Math.min(fwd,back)===1){step(fwd===1?'next':'prev');return;}
  idx=i;paint();
}
document.getElementById('sbLeft').onclick=()=>step('prev');
document.getElementById('sbRight').onclick=()=>step('next');
addEventListener('keydown',e=>{
  if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
  if(e.metaKey||e.ctrlKey||e.altKey)return;
  const t=e.target;
  if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.isContentEditable))return;
  e.preventDefault();hideHint();
  step(e.key==='ArrowRight'?'next':'prev');
});
document.getElementById('heroDown').onclick=()=>{
  document.getElementById('about').scrollIntoView({behavior:'smooth',block:'start'});
};

/* --------------------------------------------------- loupe + controls */
const loupe=document.getElementById('loupe');
const lens=document.getElementById('loupeLens');
const mag=document.getElementById('loupeMag');
const zRead=document.getElementById('zRead');
const loupeBtn=document.getElementById('loupeBtn');
const zInBtn=document.getElementById('zIn'), zOutBtn=document.getElementById('zOut');
const MAG=2.3;
const DESK=getComputedStyle(document.documentElement).getPropertyValue('--paper').trim()||'#ece7dc';
let loupeOn=true, lx=null, ly=null, lgrab=null, lTarget=null;

function loupeSize(){return Math.round(Math.max(165,Math.min(262,book.clientWidth*0.235)));}
/* the loupe's own coordinate space: stage pixels in live mode (it sits
   outside the book's transform), book pixels otherwise */
function bookBox(){
  return {x:0,y:0,w:book.clientWidth,h:book.clientHeight};
}
/* park it on the desk at the lower right, half off the book */
function restLoupe(){
  const b=bookBox();
  lx=b.x+b.w*0.88; ly=b.y+b.h*0.855;
  placeLoupe();
}
/* The glass sits above the tilt, in the book's untransformed pixels, so the
   lean of the page never nudges it.  What the tilt does change is which part
   of the paper is under the glass, and only the scale matters enough to
   correct for: the book is drawn about its own centre. */
const zoomWrap=document.getElementById('zoomWrap');
const zoomInner=document.getElementById('zoomInner');
/* mirror whatever the book is currently showing into the magnified copy */
function syncZoomLayer(){
  zoomInner.textContent='';
  for(const c of book.children){
    if(c.classList.contains('sb-zone'))continue;      /* hit targets need no copy */
    zoomInner.appendChild(c.cloneNode(true));
  }
}
function placeLoupe(){
  if(lx===null)return;
  const B=bookBox(), bw=B.w, bh=B.h;
  if(!bw)return;
  const R=loupeSize()/2, bez=R*2*0.058;
  loupe.style.setProperty('--lr',R*2+'px');
  loupe.style.transform='translate3d('+(lx-R).toFixed(1)+'px,'+(ly-R).toFixed(1)+'px,0)';
  if(loupeOn)loupe.classList.add('on');

  /* where the paper's edges actually land once the book is scaled */
  const z=view.z, cx=bw/2, cy=bh/2;
  const x0=cx+(bw*.051-cx)*z, x1=cx+(bw*.949-cx)*z;
  const y0=cy+(bh*.218-cy)*z, y1=cy+(bh*.782-cy)*z;
  /* How far the glass's own centre is inside the paper.  The copy fades out
     as it wanders off the sheet, so you are left looking through plain
     glass rather than at a sliver of page on flat desk. */
  const nx=Math.max(x0,Math.min(lx,x1));
  const ny=Math.max(y0,Math.min(ly,y1));
  const inside=(lx>x0&&lx<x1&&ly>y0&&ly<y1)
    ? Math.min(lx-x0, x1-lx, ly-y0, y1-ly)
    : -Math.hypot(lx-nx,ly-ny);
  const k=Math.max(0,Math.min(1,(inside+R*0.30)/(R*0.55)));

  zoomWrap.style.opacity=(loupeOn?k:0).toFixed(3);
  if(k<=0.002)return;
  const r=(R-bez).toFixed(1);
  const mask='radial-gradient(circle '+r+'px at '+lx.toFixed(1)+'px '+ly.toFixed(1)+'px,'
    +'#000 calc(100% - 1px),transparent 100%)';
  zoomWrap.style.webkitMaskImage=mask;
  zoomWrap.style.maskImage=mask;
  /* the page point beneath the glass, magnified about that same spot so the
     lens keeps showing MAG times whatever is on screen */
  const px=cx+(lx-cx)/z, py=cy+(ly-cy)/z, s=MAG*z;
  zoomInner.style.transform='translate('+(lx-px*s).toFixed(1)+'px,'+(ly-py*s).toFixed(1)+'px) '
    +'scale('+s.toFixed(4)+')';
}
/* the leaf shoves the glass aside as it sweeps past */
function shoveLoupe(dir){
  if(!loupeOn||lx===null||lgrab)return;
  const b=bookBox();
  /* which page point the glass covers, once the book's scale is undone */
  const nx=(b.w/2+(lx-b.x-b.w/2)/view.z)/b.w, ny=(b.h/2+(ly-b.y-b.h/2)/view.z)/b.h;
  if(nx<0.02||nx>0.98||ny<0.17||ny>0.83)return;      /* already clear of the page */
  lTarget={x:b.x+b.w*(dir==='next'?0.12:0.88), y:b.y+b.h*0.855};
  kick();
}
function loupeEase(){
  if(!lTarget)return false;
  if(lgrab){lTarget=null;return false;}
  const dx=lTarget.x-lx, dy=lTarget.y-ly;
  if(Math.abs(dx)<0.5&&Math.abs(dy)<0.5){lx=lTarget.x;ly=lTarget.y;lTarget=null;placeLoupe();return false;}
  lx+=dx*0.17;ly+=dy*0.17;placeLoupe();
  return true;
}
loupe.addEventListener('pointerdown',e=>{
  if(!loupeOn||e.button!==0)return;
  e.preventDefault();e.stopPropagation();     /* never starts a page turn */
  lTarget=null;
  lgrab={cx:e.clientX,cy:e.clientY,lx0:lx,ly0:ly};
  loupe.classList.add('held');
  loupe.setPointerCapture(e.pointerId);
  hideHint();
});
loupe.addEventListener('pointermove',e=>{
  if(!lgrab)return;
  const b=bookBox(), R=loupeSize()/2;
  /* the glass carries none of the book's transform, so the cursor maps 1:1 */
  lx=Math.max(b.x-R*0.7,Math.min(b.x+b.w+R*0.7, lgrab.lx0+(e.clientX-lgrab.cx)));
  ly=Math.max(b.y-R*0.7,Math.min(b.y+b.h+R*1.0, lgrab.ly0+(e.clientY-lgrab.cy)));
  placeLoupe();
});
function dropLoupe(){lgrab=null;loupe.classList.remove('held');}
loupe.addEventListener('pointerup',dropLoupe);
loupe.addEventListener('pointercancel',dropLoupe);
loupeBtn.onclick=()=>{
  loupeOn=!loupeOn;
  loupeBtn.setAttribute('aria-pressed',String(loupeOn));
  loupe.classList.toggle('on',loupeOn);
  if(loupeOn&&lx===null)restLoupe();
};
addEventListener('resize',()=>{lx=null;restLoupe();});

function syncZoom(){
  zRead.textContent=Math.round(view.tz*100)+'%';
  zOutBtn.disabled=view.tz<=ZOOM_MIN+0.001;
  zInBtn.disabled=view.tz>=ZOOM_MAX-0.001;
}
zInBtn.onclick=()=>{setView(view.trx,view.try_,view.tz*1.16);hideHint();};
zOutBtn.onclick=()=>{setView(view.trx,view.try_,view.tz/1.16);hideHint();};

/* --------------------------------------------------------- the index */
const plateList=document.getElementById('plateList');
PAGES.forEach((p,i)=>{
  const li=el('li');
  const b=el('button','plate');
  b.innerHTML='<span class="n">'+String(i+1).padStart(2,'0')+'</span>'+
              '<span class="t"></span><span class="p"></span>';
  b.querySelector('.t').textContent=p.title;
  b.querySelector('.p').textContent=p.place;
  b.onclick=()=>{goTo(i);document.getElementById('sketchbook').scrollIntoView({behavior:'smooth',block:'center'});};
  li.appendChild(b);plateList.appendChild(li);
});
function marks(){
  const cur=turn?turn.to:idx;
  plateList.querySelectorAll('.plate').forEach((b,i)=>b.setAttribute('aria-current',i===cur?'true':'false'));
}

/* ---------------------------------------------------------- the riffle */
let riffle=null,riffleAt=0,introOn=false;
function endIntro(){
  introOn=false;wrap.classList.remove('intro','b2');
}
function riffleStep(){
  const s=riffle[riffleAt];
  wrap.classList.toggle('b2',s.bell>0.55);
  startTurn('next',0);
  tweenTo(1,s.dur,()=>{
    idx=turn.to;turn=null;
    riffleAt++;
    if(introOn&&riffleAt<riffle.length){paint();riffleStep();}
    else{endIntro();paint();}
  });
}
function startIntro(){
  const coarse=matchMedia('(max-width: 640px), (pointer: coarse)').matches;
  if(coarse||REDUCED||Q.has('nointro')){idx=LAND;paint();return;}
  const steps=M+LAND;
  riffle=[];
  for(let r=0;r<steps;r++){
    const bell=Math.sin(Math.PI*(r/(steps-1)));
    riffle.push({bell:bell,dur:0.26-0.19*bell});
  }
  riffleAt=0;introOn=true;wrap.classList.add('intro');
  riffleStep();
}

/* ------------------------------------------------------------- boot */
(async function boot(){
  idx=Q.has('shot')?(parseInt(Q.get('shot'),10)||0)%M:0;
  paint();applyView();
  await Promise.all(PAGES.map(async p=>{
    const tasks=[];
    const spread=new __threeuiStorageImage();spread.src=p.url;
    tasks.push(spread.decode?spread.decode().catch(()=>{}):new Promise(r=>{spread.onload=spread.onerror=r}));
    if(p.photo){
      const photo=new __threeuiStorageImage();photo.src=p.photo.url;p.photo.image=photo;
      tasks.push(photo.decode?photo.decode().catch(()=>{}):new Promise(r=>{photo.onload=photo.onerror=r}));
    }
    await Promise.all(tasks);
  }));
  if(document.fonts&&document.fonts.ready)await document.fonts.ready.catch(()=>{});
  syncZoom();restLoupe();
  document.body.dataset.ready='1';
  if(Q.has('shot')){
    if(Q.has('t')){startTurn(Q.get('dir')||'next',parseFloat(Q.get('t')));}
    return;
  }
  setTimeout(startIntro,220);
})();


/* ------------------------------------------------------------------
   Academic interactions: six-stage demonstration, fort map and timeline.
------------------------------------------------------------------- */
const journeyData = [
  {label:'Stage 01 · Observation',title:'A scout notices unusual movement',text:'A person familiar with a road or pass observes a change in traffic near an enemy position. The report begins as an observation, not as a verified conclusion about the enemy’s intention.'},
  {label:'Stage 02 · Record or memory',title:'The detail is preserved',text:'The information may be written down or carried orally. A written note can preserve names and quantities; an oral report avoids a readable paper but depends on the messenger’s memory. This is a conceptual contrast, not a claim about a single documented procedure.'},
  {label:'Stage 03 · Trusted intermediary',title:'A bearer is selected',text:'A person trusted by the sender carries the report. In this reconstruction, the bearer’s identity and exact official title are deliberately left unspecified because the evidence used here does not identify one for this scenario.'},
  {label:'Stage 04 · Movement',title:'The report crosses difficult terrain',text:'The messenger moves toward a chosen administrative or military authority. Passes, weather, patrols, fatigue and the risk of interception affect the journey. The route shown on the map is illustrative, not a verified 17th-century itinerary.'},
  {label:'Stage 05 · Receipt',title:'An authority receives the information',text:'Delivery is not the same as verification. The recipient must identify the sender, understand what was observed and determine whether the report has enough detail to act upon.'},
  {label:'Stage 06 · Assessment',title:'The report is weighed before action',text:'The authority compares the report with other information, local conditions and available forces. A decision may follow, but the example does not assign a historical order, battle outcome or specific fort-to-fort transmission.'}
];
let journeyIndex = 0;
const stepButtons = [...document.querySelectorAll('.journey-step')];
const journeyLabel = document.getElementById('journeyLabel');
const journeyTitle = document.getElementById('journeyTitle');
const journeyText = document.getElementById('journeyText');
const journeyProgress = document.getElementById('journeyProgress');
const journeyPrev = document.getElementById('journeyPrev');
const journeyNext = document.getElementById('journeyNext');
function renderJourney(){
  const step = journeyData[journeyIndex];
  journeyLabel.textContent = step.label;
  journeyTitle.textContent = step.title;
  journeyText.textContent = step.text;
  journeyProgress.style.width = `${((journeyIndex+1)/journeyData.length)*100}%`;
  journeyPrev.disabled = journeyIndex === 0;
  journeyNext.disabled = journeyIndex === journeyData.length-1;
  stepButtons.forEach((button,i)=>{
    button.classList.toggle('active',i===journeyIndex);
    button.setAttribute('aria-current',i===journeyIndex?'step':'false');
  });
}
stepButtons.forEach((button)=>button.addEventListener('click',()=>{
  journeyIndex = Number(button.dataset.step);
  renderJourney();
}));
journeyPrev.addEventListener('click',()=>{journeyIndex=Math.max(0,journeyIndex-1);renderJourney();});
journeyNext.addEventListener('click',()=>{journeyIndex=Math.min(journeyData.length-1,journeyIndex+1);renderJourney();});
renderJourney();

const fortData = [
  {id:'raigad',name:'Raigad',type:'Hill fort · Political centre',district:'Raigad district',lat:18.2361,lon:73.4444,coord:'18.236° N, 73.444° E',approx:true,desc:'A major hill stronghold associated with Shivaji Maharaj’s capital and the 1674 coronation. Its role makes it central to the project’s discussion of administration, but the pin is not evidence of a particular intelligence relay.',refs:["src1", "src3", "src4"],photo:"https://commons.wikimedia.org/wiki/Special:FilePath/RaigadFort.jpg?width=1600",photoPage:"https://commons.wikimedia.org/wiki/File:RaigadFort.jpg",photoCredit:"Raigad Fort · Sonu Singh Bhati · CC BY-SA 4.0"},
  {id:'rajgad',name:'Rajgad',type:'Hill fort · Early stronghold',district:'Pune district',lat:18.2461,lon:73.6825,coord:'18.246° N, 73.683° E',approx:true,desc:'A prominent Sahyadri hill fort in the Maval region and one of the important strongholds in the early expansion of Swarajya. UNESCO lists it among the inscribed components; the plotted point is approximate.',refs:["src1", "src4"],photo:"https://commons.wikimedia.org/wiki/Special:FilePath/Rajgad_Fort_in_Pune%2C_Maharashtra.jpg?width=1600",photoPage:"https://commons.wikimedia.org/wiki/File:Rajgad_Fort_in_Pune,_Maharashtra.jpg",photoCredit:"Rajgad Fort · Daniel Romanson · CC0 1.0"},
  {id:'torna',name:'Torna',type:'Hill fort · High ridge',district:'Pune district',lat:18.277,lon:73.621,coord:'18.277° N, 73.621° E',approx:true,desc:'A high hill fort south-west of Pune, associated with the early phase of Shivaji Maharaj’s expansion. The location is approximate; the pin does not imply an enduring period of control.',refs:["src1", "src3"],photo:"https://commons.wikimedia.org/wiki/Special:FilePath/TornaFort.jpg?width=1600",photoPage:"https://commons.wikimedia.org/wiki/File:TornaFort.jpg",photoCredit:"Torna Fort · Bhuppigraphy · CC BY-SA 4.0"},
  {id:'sinhagad',name:'Sinhagad',type:'Hill fort · Pune approaches',district:'Pune district',lat:18.366,lon:73.755,coord:'18.366° N, 73.755° E',approx:true,desc:'A strategic fort above the Pune region. Sen’s account discusses a dated 1663 report of revolt at Sinhagad, demonstrating how information about a fort’s internal condition could affect wider military plans.',refs:["src3", "src6"],photo:"https://commons.wikimedia.org/wiki/Special:FilePath/Sinhgad_Fort_pune.jpg?width=1400",photoPage:"https://commons.wikimedia.org/wiki/File:Sinhgad_Fort_pune.jpg",photoCredit:"Sinhagad Fort · Apurvadahare1999 · CC BY-SA 3.0"},
  {id:'shivneri',name:'Shivneri',type:'Hill fort · Birthplace',district:'Pune district',lat:19.1978,lon:73.8583,coord:'19.197° N, 73.858° E',approx:true,desc:'A hill fort near Junnar associated with Shivaji Maharaj’s birth in 1630. It is one of the UNESCO-inscribed components of the Maratha Military Landscapes.',refs:["src1", "src4"],photo:"https://commons.wikimedia.org/wiki/Special:FilePath/View_of_Shivneri_Fort.jpg?width=1600",photoPage:"https://commons.wikimedia.org/wiki/File:View_of_Shivneri_Fort.jpg",photoCredit:"Shivneri Fort · भाविका राका · CC BY-SA 4.0"},
  {id:'pratapgad',name:'Pratapgad',type:'Hill-forest fort · 1656',district:'Satara district',lat:17.9358,lon:73.5786,coord:'17.936° N, 73.579° E',approx:true,desc:'A hill-forest fort completed in 1656 under Moropant Pingle, according to a Maharashtra Government schedule. The encounter with Afzal Khan is dated 10 November 1659 in the same document.',refs:["src5", "src6"],photo:"https://commons.wikimedia.org/wiki/Special:FilePath/Pratapgad_fort_in_Maharashtra.jpg?width=1600",photoPage:"https://commons.wikimedia.org/wiki/File:Pratapgad_fort_in_Maharashtra.jpg",photoCredit:"Pratapgad Fort · Subodh Kulkarni · CC BY-SA 4.0"},
  {id:'purandar',name:'Purandar',type:'Hill fort · Treaty context',district:'Pune district',lat:18.278,lon:73.975,coord:'18.278° N, 73.975° E',approx:true,desc:'A major fort south-east of Pune, important in the political and military contest with the Mughals, including the treaty settlement of 1665. The plotted coordinate is approximate.',refs:["src1", "src6", "src9"],photo:"https://commons.wikimedia.org/wiki/Special:FilePath/Purandar_Fort_-_AB.jpg?width=1400",photoPage:"https://commons.wikimedia.org/wiki/File:Purandar_Fort_-_AB.jpg",photoCredit:"Purandar Fort · Ashwin Baindur · CC BY-SA 4.0"},
  {id:'panhala',name:'Panhala',type:'Hill-plateau fort',district:'Kolhapur district',lat:16.8111,lon:74.1081,coord:'16.811° N, 74.108° E',approx:true,desc:'A large hill-plateau fort in the Kolhapur region. Its topography differs from the steep Sahyadri hill forts. Sen also preserves a narrative about strict gate rules at Panhala, which is useful for discussing fort security.',refs:["src3", "src4", "src6"],photo:"https://commons.wikimedia.org/wiki/Special:FilePath/Panhala_Fort.jpg?width=1400",photoPage:"https://commons.wikimedia.org/wiki/File:Panhala_Fort.jpg",photoCredit:"Panhala Fort · Sandeep · CC BY-SA 4.0"},
  {id:'vijaydurg',name:'Vijaydurg',type:'Coastal fort',district:'Sindhudurg district',lat:16.5608,lon:73.3333,coord:'16.561° N, 73.333° E',approx:true,desc:'A coastal fort on the Konkan coast, included in the 2025 UNESCO property. Its position illustrates the maritime dimension of the wider Maratha military landscape, which developed beyond Shivaji Maharaj’s lifetime.',refs:["src4", "src6", "src9"],photo:"https://commons.wikimedia.org/wiki/Special:FilePath/Vijaydurg_Fort_08.jpg?width=1600",photoPage:"https://commons.wikimedia.org/wiki/File:Vijaydurg_Fort_08.jpg",photoCredit:"Vijaydurg Fort · Rehansarang · CC BY-SA 4.0"},
  {id:'sindhudurg',name:'Sindhudurg',type:'Island fort',district:'Sindhudurg district',lat:16.0425,lon:73.4597,coord:'16.043° N, 73.460° E',approx:true,desc:'An island fort off Malvan and one of the UNESCO-inscribed components. It demonstrates the coastal and island-fort typology; the map does not invent a specific courier connection to inland forts.',refs:["src4", "src6", "src9"],photo:"https://commons.wikimedia.org/wiki/Special:FilePath/SINDHUDURG_FORT.jpg?width=1600",photoPage:"https://commons.wikimedia.org/wiki/File:SINDHUDURG_FORT.jpg",photoCredit:"Sindhudurg Fort · Sanjaybhagwat · CC BY-SA 4.0"}
];
const mapStage = document.getElementById('mapStage');
const mapPins = document.getElementById('mapPins');
const fortName = document.getElementById('fortName');
const fortType = document.getElementById('fortType');
const fortDescription = document.getElementById('fortDescription');
const fortMeta = document.getElementById('fortMeta');
const fortPreview = document.getElementById('fortPreview');
const routePath = document.getElementById('routePath');
const courier = document.getElementById('courier');
const routeFrom = document.getElementById('routeFrom');
const routeTo = document.getElementById('routeTo');
const routeStatus = document.getElementById('routeStatus');
const showAllButton = document.getElementById('showAll');
let activeFort = 'raigad';
let showAll = true;
const mapBounds = {minLon:72.5,maxLon:81.0,minLat:15.6,maxLat:22.1};
function fortPoint(f){
  const x = 82 + ((f.lon-mapBounds.minLon)/(mapBounds.maxLon-mapBounds.minLon))*575;
  const y = 48 + ((mapBounds.maxLat-f.lat)/(mapBounds.maxLat-mapBounds.minLat))*500;
  return {x,y};
}
function renderFortPins(){
  mapPins.innerHTML='';
  fortData.forEach((fort)=>{
    const p=fortPoint(fort);
    const btn=document.createElement('button');
    btn.className=`map-pin f-${fort.id}`;
    btn.type='button';
    btn.dataset.id=fort.id;
    btn.style.left=`${p.x/760*100}%`;
    btn.style.top=`${p.y/600*100}%`;
    btn.setAttribute('aria-label',`${fort.name}: show fort information`);
    btn.title=fort.name;
    const dot=document.createElement('span');dot.className='dot';
    const label=document.createElement('span');label.className='pin-label';label.textContent=fort.name;
    btn.append(dot,label);
    btn.addEventListener('click',()=>selectFort(fort.id));
    btn.addEventListener('pointerenter',()=>selectFort(fort.id));
    btn.addEventListener('focus',()=>selectFort(fort.id));
    mapPins.appendChild(btn);
  });
}
function selectFort(id){
  const fort=fortData.find(f=>f.id===id);if(!fort)return;
  activeFort=id;
  mapPins.querySelectorAll('.map-pin').forEach(pin=>pin.classList.toggle('active',pin.dataset.id===id));
  fortName.textContent=fort.name;
  fortType.textContent=fort.type;
  fortDescription.textContent=fort.desc;
  fortPreview.src = fort.photo;
  fortPreview.alt = `Modern photograph of ${fort.name} Fort`;
  fortPreview.classList.remove('image-unavailable');
  const credit = document.getElementById('fortPhotoCredit');
  if (credit) credit.innerHTML = `<a href="${fort.photoPage}" target="_blank" rel="noopener">${fort.photoCredit} · image record ↗</a>`;
  fortMeta.innerHTML=`${fort.district}<br>${fort.coord} · approximate location<br>Source note: ${fort.refs.map(ref=>`<a href="#${ref}">[${ref.replace('src','')}]</a>`).join(' ')}`;
}
renderFortPins();selectFort('raigad');
function animateRoute(){
  const from=fortData.find(f=>f.id===routeFrom.value);
  const to=fortData.find(f=>f.id===routeTo.value);
  if(!from||!to||from.id===to.id){routeStatus.textContent='Choose two different forts to draw a route.';return;}
  const a=fortPoint(from),b=fortPoint(to);
  const midx=(a.x+b.x)/2, midy=(a.y+b.y)/2- Math.min(80,Math.abs(b.x-a.x)*.12);
  routePath.setAttribute('d',`M ${a.x} ${a.y} Q ${midx} ${midy} ${b.x} ${b.y}`);
  routePath.classList.add('active');
  routeStatus.textContent=`Illustrative link: ${from.name} → ${to.name}. The line is a schematic connection between map points, not a documented historical route or a travel-time estimate.`;
  const pathLength=routePath.getTotalLength();
  const start=performance.now();
  const duration=window.matchMedia('(prefers-reduced-motion: reduce)').matches?0:1900;
  courier.classList.add('run');
  function frame(now){
    const t=duration===0?1:Math.min(1,(now-start)/duration);
    const point=routePath.getPointAtLength(pathLength*t);
    const rect=mapStage.getBoundingClientRect();
    courier.style.left=`${point.x/760*rect.width}px`;
    courier.style.top=`${point.y/600*rect.height}px`;
    if(t<1){requestAnimationFrame(frame);} else {setTimeout(()=>courier.classList.remove('run'),650);}
  }
  requestAnimationFrame(frame);
}
document.getElementById('drawRoute').addEventListener('click',animateRoute);
document.getElementById('showNetwork').addEventListener('click',()=>{
  const pairs=[['raigad','rajgad'],['rajgad','torna'],['rajgad','sinhagad'],['raigad','pratapgad'],['shivneri','purandar'],['panhala','vijaydurg'],['vijaydurg','sindhudurg']];
  const commands=pairs.map(([fromId,toId])=>{
    const a=fortPoint(fortData.find(f=>f.id===fromId));
    const b=fortPoint(fortData.find(f=>f.id===toId));
    const mx=(a.x+b.x)/2, my=(a.y+b.y)/2-Math.min(52,Math.abs(b.x-a.x)*.1);
    return `M ${a.x} ${a.y} Q ${mx} ${my} ${b.x} ${b.y}`;
  });
  routePath.setAttribute('d',commands.join(' '));
  routePath.classList.add('active');
  courier.classList.remove('run');
  routeStatus.textContent='Schematic network view: the dashed links are editorial examples to show relative geography only. They are not proven 17th-century communication routes or evidence that every fort was held at the same time.';
});
showAllButton.addEventListener('click',()=>{
  routePath.classList.remove('active');routePath.setAttribute('d','');courier.classList.remove('run');
  selectFort('raigad');
  routeStatus.textContent='All ten fort locations are visible. Select a pin for its note, or draw a single schematic link.';
});
routeFrom.addEventListener('change',()=>{routePath.classList.remove('active');courier.classList.remove('run');});
routeTo.addEventListener('change',()=>{routePath.classList.remove('active');courier.classList.remove('run');});

/* Expand one timeline record at a time. */
document.querySelectorAll('.timeline-button').forEach((button)=>{
  button.addEventListener('click',()=>{
    const item=button.closest('.timeline-item');
    const wasOpen=item.classList.contains('open');
    document.querySelectorAll('.timeline-item').forEach((node)=>node.classList.remove('open'));
    if(!wasOpen)item.classList.add('open');
  });
});

/* Folio navigation: keep the active chapter marked and bring its tab into view. */
const siteHeader=document.getElementById('siteHeader');
const chapterRail=document.getElementById('chapterRail');
const chapterLinks=[...document.querySelectorAll('.chapter-rail .chapter-link')];
const quickLinks=[...document.querySelectorAll('.top-quick-nav a')];
const chapterTargets=chapterLinks.map(link=>document.querySelector(link.getAttribute('href'))).filter(Boolean);
const reducedNavMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let activeNavId='';
function setActiveFolio(id,bringIntoView=true){
  if(!id)return;
  activeNavId=id;
  chapterLinks.forEach(link=>{
    if(link.getAttribute('href')===`#${id}`)link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
  quickLinks.forEach(link=>{
    if(link.getAttribute('href')===`#${id}`)link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
  if(bringIntoView&&chapterRail){
    const active=chapterLinks.find(link=>link.getAttribute('href')===`#${id}`);
    if(active){
      const targetLeft=active.offsetLeft-(chapterRail.clientWidth-active.clientWidth)/2;
      if(Math.abs(chapterRail.scrollLeft-targetLeft)>Math.max(70,active.clientWidth*.65)){
        chapterRail.scrollTo({left:Math.max(0,targetLeft),behavior:reducedNavMotion?'auto':'smooth'});
      }
    }
  }
}
if('IntersectionObserver' in window&&chapterTargets.length){
  const chapterObserver=new IntersectionObserver((entries)=>{
    const visible=entries.filter(entry=>entry.isIntersecting)
      .sort((a,b)=>b.intersectionRatio-a.intersectionRatio);
    if(visible.length)setActiveFolio(visible[0].target.id,true);
  },{rootMargin:'-18% 0px -68% 0px',threshold:[0,.08,.2,.4]});
  chapterTargets.forEach(section=>chapterObserver.observe(section));
}
setActiveFolio('sketchbook',false);
if(siteHeader){
  const updateHeader=()=>siteHeader.classList.toggle('scrolled',window.scrollY>28);
  updateHeader();window.addEventListener('scroll',updateHeader,{passive:true});
}
/* Clicking a chapter should update immediately; the observer confirms it as the page settles. */
chapterLinks.forEach(link=>link.addEventListener('click',()=>{
  const id=link.getAttribute('href').slice(1);setActiveFolio(id,false);
}));


/* Photographs stay honest: if an external Commons image is unavailable,
   show a restrained unavailable state rather than swapping in an unrelated drawing. */
document.querySelectorAll('img[data-fallback]').forEach((img)=>{
  img.addEventListener('error',()=>{
    img.classList.add('image-unavailable');
    img.alt = `${img.alt || 'Photograph'} — image unavailable; open the source record below`;
    img.removeAttribute('src');
  },{once:true});
});
document.querySelectorAll('#fortPreview').forEach((img)=>img.addEventListener('error',()=>{
  img.classList.add('image-unavailable');
  img.removeAttribute('src');
},{once:true}));

/* Lightweight scroll reveals. Without JavaScript the content remains visible. */
const revealTargets=[...document.querySelectorAll('.section-shell, .about, .index-shell, .plates')];
if('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  const revealObserver=new IntersectionObserver((entries,observer)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}
    });
  },{threshold:.08,rootMargin:'0px 0px -35px 0px'});
  revealTargets.forEach(el=>{el.classList.add('reveal-init');revealObserver.observe(el);});
}


/* Atmospheric motion: gentle parallax on the photo stage and staggered reveal. */
if (!REDUCED && matchMedia('(pointer:fine)').matches) {
  const hero = document.querySelector('.hero');
  let raf = 0;
  hero?.addEventListener('pointermove', (event) => {
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      const rect = hero.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - .5;
      const py = (event.clientY - rect.top) / rect.height - .5;
      hero.style.setProperty('--photo-x', `${px * 12}px`);
      hero.style.setProperty('--photo-y', `${py * 10}px`);
    });
  }, {passive:true});
  hero?.addEventListener('pointerleave', () => {
    hero.style.setProperty('--photo-x','0px'); hero.style.setProperty('--photo-y','0px');
  }, {passive:true});
}
if ('IntersectionObserver' in window && !REDUCED) {
  const motionObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('motion-visible');
        observer.unobserve(entry.target);
      }
    });
  }, {threshold:.12, rootMargin:'0px 0px -45px 0px'});
  document.querySelectorAll('.figure, .case-card, .method-card, .timeline-item, .role, .stat, .journey-stage, .map-layout, .finding-card')
    .forEach((node, i) => { node.style.setProperty('--motion-order', i % 6); node.classList.add('motion-in'); motionObserver.observe(node); });
}


/* Global reading progress and ambient pointer light. */
const progressBar = document.querySelector('#readingProgress span');
let progressFrame = 0;
function updateReadingProgress(){
  progressFrame = 0;
  const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
  const amount = Math.max(0, Math.min(1, scrollY / max));
  if(progressBar) progressBar.style.transform = `scaleX(${amount})`;
}
addEventListener('scroll', () => { if(!progressFrame) progressFrame = requestAnimationFrame(updateReadingProgress); }, {passive:true});
addEventListener('resize', updateReadingProgress, {passive:true});
updateReadingProgress();

const cursorGlow = document.getElementById('cursorGlow');
if(cursorGlow && !REDUCED && matchMedia('(pointer:fine)').matches){
  let cursorFrame = 0, cursorX = innerWidth/2, cursorY = innerHeight/2;
  addEventListener('pointermove', e => {
    cursorX=e.clientX; cursorY=e.clientY;
    if(!cursorFrame) cursorFrame=requestAnimationFrame(()=>{
      cursorFrame=0; cursorGlow.style.transform=`translate3d(${cursorX}px,${cursorY}px,0)`;
      cursorGlow.classList.add('is-active');
    });
  }, {passive:true});
  addEventListener('pointerout', e=>{if(!e.relatedTarget)cursorGlow.classList.remove('is-active');},{passive:true});
}
