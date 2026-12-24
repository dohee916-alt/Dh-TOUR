// Block-tower physics: Cannon ES (MIT), rendered with Three.js (MIT).
// Reference: https://github.com/pmndrs/cannon-es/blob/master/examples/threejs.html
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
import * as CANNON from 'https://cdn.jsdelivr.net/npm/cannon-es@0.20.0/dist/cannon-es.js';

export function createJenga(host, status) {
  const L=3, W=.976, H=.59, P=1.002, STEP=H+.003, ROWS=12;
  const scene=new THREE.Scene();
  const camera=new THREE.OrthographicCamera(-5,5,5,-5,.1,100);
  const renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.6));
  renderer.setClearColor(0x000000,0);
  renderer.outputColorSpace=THREE.SRGBColorSpace;
  renderer.shadowMap.enabled=true; renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  host.replaceChildren(renderer.domElement);
  const canvas=renderer.domElement; canvas.style.touchAction='none'; canvas.style.display='block'; canvas.setAttribute('aria-label','젠가 블록 타워');
  const ambient=new THREE.HemisphereLight(0xfff3d9,0x6c594b,2.0); scene.add(ambient);
  const key=new THREE.DirectionalLight(0xfff0d6,2.5); key.position.set(-4,12,7); key.castShadow=true;
  Object.assign(key.shadow.camera,{left:-8,right:8,top:10,bottom:-10,near:.1,far:30});
  key.shadow.mapSize.set(1024,1024); key.shadow.normalBias=.025; scene.add(key);
  const rim=new THREE.DirectionalLight(0xc5d9ff,.7); rim.position.set(6,6,-6); scene.add(rim);
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(200,200),new THREE.ShadowMaterial({opacity:.30}));
  floor.rotation.x=-Math.PI/2; floor.position.y=-.035; floor.receiveShadow=true; scene.add(floor);
  const geo=new THREE.BoxGeometry(L,H,W);
  function wood(end=false){
    const c=document.createElement('canvas');c.width=256;c.height=128;
    const x=c.getContext('2d');x.fillStyle='#cda677';x.fillRect(0,0,256,128);
    let seed=end?147:32;const rand=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296);
    for(let i=0;i<180;i++){
      const y=rand()*128; x.strokeStyle='rgba(105,61,30,'+(rand()*.12+.018)+')';x.lineWidth=rand()*.8+.2;
      x.beginPath();x.moveTo(-8,y);x.bezierCurveTo(75,y+rand()*9-4,178,y+rand()*9-4,264,y+rand()*4-2);x.stroke();
    }
    if(end){x.fillStyle='rgba(94,51,24,.07)';x.fillRect(0,0,256,128);}
    const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=2;return t;
  }
  const grain=wood(), ends=wood(true);
  const palette=[0xffe5c9,0xf2cda1,0xe9c29c,0xffdfb7,0xe7bb8e,0xffd5a6];
  const materials=palette.map(color=>{
    const face=new THREE.MeshStandardMaterial({map:grain,color,roughness:.82});
    const end=new THREE.MeshStandardMaterial({map:ends,color,roughness:.86});
    return [end,end,face,face,face,face];
  });
  const highlight=new THREE.LineSegments(new THREE.EdgesGeometry(geo),new THREE.LineBasicMaterial({color:0xffe7ac,transparent:true,opacity:.95}));highlight.visible=false;scene.add(highlight);
  let world,woodPhysics,slidePhysics,blocks=[],player=0,moves=0,top=ROWS,slot=0,ended=false,placement=null,drag=null,selected=null,settling=0;
  let az=.65,elev=.16,targetAz=az,targetElev=elev,viewHeight=10.3,center=3.65,frame=0,last=0,active=false,age=0,unstable=0;
  const ray=new THREE.Raycaster(),pointer=new THREE.Vector2();
  function makeWorld(){
    world=new CANNON.World({gravity:new CANNON.Vec3(0,-9.82,0),allowSleep:true});
    world.broadphase=new CANNON.SAPBroadphase(world);world.solver.iterations=28;world.solver.tolerance=.001;
    Object.assign(world.defaultContactMaterial,{friction:.40,restitution:0,contactEquationStiffness:1e8,contactEquationRelaxation:5,frictionEquationStiffness:1e7,frictionEquationRelaxation:5});
    woodPhysics=new CANNON.Material('wood');slidePhysics=new CANNON.Material('sliding');world.addContactMaterial(new CANNON.ContactMaterial(woodPhysics,slidePhysics,{friction:.055,restitution:0,contactEquationStiffness:1e8,contactEquationRelaxation:5}));
    const ground=new CANNON.Body({mass:0,shape:new CANNON.Plane()});ground.quaternion.setFromEuler(-Math.PI/2,0,0);world.addBody(ground);
  }
  const location=(row,i)=>new THREE.Vector3(row%2?(i-1)*P:0,(row+.5)*STEP,row%2?0:(i-1)*P);
  function setBody(b,pos,q){
    b.body.position.copy(pos);b.body.quaternion.copy(q);b.body.velocity.setZero();b.body.angularVelocity.setZero();b.body.aabbNeedsUpdate=true;
    b.mesh.position.copy(pos);b.mesh.quaternion.copy(q);
  }
  function addBlock(row,i){
    const mesh=new THREE.Mesh(geo,materials[(row*7+i*3)%materials.length]);mesh.castShadow=true;mesh.receiveShadow=true;scene.add(mesh);
    const body=new CANNON.Body({mass:.45,material:woodPhysics,shape:new CANNON.Box(new CANNON.Vec3(L/2,H/2,W/2)),linearDamping:.24,angularDamping:.36,sleepSpeedLimit:.055,sleepTimeLimit:.7});
    const thickness=1+Math.sin(row*17+i*29)*.012;mesh.scale.y=thickness;body.shapes[0].halfExtents.y=H*thickness/2;body.shapes[0].updateConvexPolyhedronRepresentation();body.shapes[0].updateBoundingSphereRadius();body.updateBoundingRadius();body.updateMassProperties();const b={body,mesh,row,i};mesh.userData.block=b;blocks.push(b);
    const q=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),row%2?Math.PI/2:0);
    setBody(b,location(row,i),q);world.addBody(body);
    return b;
  }
  function say(){status.textContent=ended?'Player '+(player+1)+' 패배 · '+moves+'개 성공':placement?'Player '+(player+1)+' · 타워 위로 옮겨 손 떼기':settling?'Player '+(player+1)+' · 균형 확인':'Player '+(player+1)+' · '+moves+'개 성공';}
  function select(b){selected=b;highlight.visible=!!b&&!ended;if(b){highlight.position.copy(b.mesh.position);highlight.quaternion.copy(b.mesh.quaternion);}}
  function reset(){
    for(const b of blocks)scene.remove(b.mesh);
    blocks=[];makeWorld();player=0;moves=0;top=ROWS;slot=0;ended=false;placement=null;drag=null;settling=0;select(null);age=0;unstable=0;
    az=targetAz=.65;elev=targetElev=.16;center=3.65;viewHeight=10.3;
    for(let l=0;l<ROWS;l++)for(let i=0;i<3;i++)addBlock(l,i);
    // Give contacts a steady start before allowing any input.
    for(let n=0;n<150;n++)world.step(1/120);
    for(const b of blocks){b.body.sleep();b.mesh.position.copy(b.body.position);b.mesh.quaternion.copy(b.body.quaternion);}
    say();resize();draw();
  }
  function resize(){
    const w=host.clientWidth,h=host.clientHeight;if(w<2||h<2)return;
    renderer.setSize(w,h,false);canvas.style.width=w+'px';canvas.style.height=h+'px';
  }
  function draw(){
    const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;
    const newHeight=Math.max(9.8,top*STEP+2.9);viewHeight+=(newHeight-viewHeight)*.09;center+=((top*STEP)/2-center)*.09;
    az+=(targetAz-az)*.16;elev+=(targetElev-elev)*.16;
    const aspect=w/h,half=Math.max(viewHeight/2,3.55/aspect);
    Object.assign(camera,{left:-half*aspect,right:half*aspect,top:half,bottom:-half});camera.updateProjectionMatrix();
    camera.position.set(Math.sin(az)*20,center+Math.tan(elev)*20,Math.cos(az)*20);camera.lookAt(0,center,0);camera.updateMatrixWorld();
    if(selected){highlight.position.copy(selected.mesh.position);highlight.quaternion.copy(selected.mesh.quaternion);}
    renderer.render(scene,camera);
  }
  function canPull(b){return b&&b.row<top-1&&!ended&&!placement&&!settling;}
  function rotate(delta){if(placement){placement.destQ.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),delta/4));return;}targetAz+=delta;select(null);}
  function hit(e){
    const r=canvas.getBoundingClientRect();pointer.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);
    ray.setFromCamera(pointer,camera);return ray.intersectObjects(blocks.map(b=>b.mesh),false)[0]?.object.userData.block;
  }
  function start(e){
    if(drag||!e.isPrimary)return;
    if(placement&&!ended){canvas.setPointerCapture(e.pointerId);drag={mode:'place',id:e.pointerId,x:e.clientX,y:e.clientY,origin:placement.goal.clone()};return;}
    const b=hit(e);
    canvas.setPointerCapture(e.pointerId);
    if(!canPull(b)){drag={mode:'orbit',id:e.pointerId,x:e.clientX,y:e.clientY,az:targetAz,el:targetElev};select(null);return;}
    select(b);
    const axis=new THREE.Vector3(1,0,0).applyQuaternion(b.mesh.quaternion).normalize();
    const p=b.mesh.position.clone(),a=p.clone().project(camera),z=p.clone().add(axis).project(camera),r=canvas.getBoundingClientRect();
    const screen=new THREE.Vector2((z.x-a.x)*r.width/2,-(z.y-a.y)*r.height/2);
    // The long axis is nearly head-on at some camera angles. Rotate the view instead of teleporting a block.
    
    drag={mode:'block',id:e.pointerId,b,x:e.clientX,y:e.clientY,axis,screen,p,goal:0,side:new THREE.Vector3(),moving:false};
  }
  function move(e){
    const d=drag;if(!d||d.id!==e.pointerId)return;
    const dx=e.clientX-d.x,dy=e.clientY-d.y;
    if(d.released)return;
    if(d.mode==='place'){
      const p=placement,r=canvas.getBoundingClientRect();
      pointer.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);
      ray.setFromCamera(pointer,camera);
      const plane=new THREE.Plane(new THREE.Vector3(0,1,0),-p.to.y);
      const target=new THREE.Vector3();
      const topScreen=p.to.clone().project(camera);
      const sx=(topScreen.x+1)*r.width/2+r.left,sy=(1-topScreen.y)*r.height/2+r.top;
      const scale=(camera.top-camera.bottom)/r.height;
      const near=Math.abs(e.clientX-sx)<3.8/scale&&e.clientY<sy+1.6/scale;
      if(near){if(!ray.ray.intersectPlane(plane,target))target.copy(p.to);
        const offset=target.clone().sub(p.to);offset.y=0;if(offset.length()>.45)offset.setLength(.45);p.goal.copy(p.to).addScaledVector(offset,.65);p.goal.y=p.to.y+.06;p.ready=true;
      }else{
        const right=new THREE.Vector3(1,0,0).applyQuaternion(camera.quaternion);
        p.goal.copy(d.origin).addScaledVector(right,dx*scale);
        p.goal.y=Math.max(H/2,Math.min(p.to.y+1.5,d.origin.y-dy*scale));p.ready=false;
      }
      return;
    }
    if(d.mode==='orbit'){targetAz=d.az-dx*.009;targetElev=Math.max(.06,Math.min(.48,d.el+dy*.004));return;}
    const along=(dx*d.screen.x+dy*d.screen.y)/Math.max(64,d.screen.lengthSq());
    if(!d.moving){
      if(Math.hypot(dx,dy)<5)return;
      d.moving=true;d.b.body.material=slidePhysics;d.b.body.type=CANNON.Body.KINEMATIC;d.b.body.updateMassProperties();d.b.body.wakeUp();
      for(const b of blocks)if(b.row>=d.b.row-1)b.body.wakeUp();
    }
    d.goal=Math.max(-5.5,Math.min(5.5,along*1.45));const scale=(camera.top-camera.bottom)/canvas.clientHeight;const right=new THREE.Vector3(1,0,0).applyQuaternion(camera.quaternion),up=new THREE.Vector3(0,1,0).applyQuaternion(camera.quaternion);d.side.copy(right.multiplyScalar(dx*scale).addScaledVector(up,-dy*scale));d.side.addScaledVector(d.axis,-d.side.dot(d.axis));if(d.side.length()>.065)d.side.setLength(.065);
  }
  function release(){
    const d=drag;drag=null;
    if(d?.mode==='block'&&d.moving&&d.b.body.type===CANNON.Body.KINEMATIC&&!placement){
      d.b.body.material=woodPhysics;d.b.body.type=CANNON.Body.DYNAMIC;d.b.body.updateMassProperties();d.b.body.velocity.setZero();d.b.body.angularVelocity.setZero();d.b.body.wakeUp();
    }
  }
  function finish(e){if(drag?.id!==e.pointerId)return;const d=drag;if(d.mode==='place'){drag=null;if(e.type==='pointerup'&&placement?.ready)dropBlock();return;}if(e.type==='pointerup'&&d.mode==='block'&&d.moving){d.released=true;d.until=performance.now()+450;return;}if(d.released&&e.type==='lostpointercapture')return;if(d.released&&e.type==='lostpointercapture')return;release();}
  function pullStep(dt){
    const d=drag;if(!d||d.mode!=='block'||!d.moving||ended)return;
    
    const b=d.b,body=b.body;
    const target=d.p.clone().addScaledVector(d.axis,d.goal).add(d.side);
    const delta=target.sub(new THREE.Vector3(body.position.x,body.position.y,body.position.z));if(d.released&&delta.length()<.025){release();return;}
    const speed=3.8+((b.row*7+b.i*3)%5)*.8;if(delta.length()>speed*dt)delta.setLength(speed*dt);body.velocity.set(delta.x/dt,delta.y/dt,delta.z/dt);body.angularVelocity.setZero();
    const nominal=location(b.row,b.i);
    const offset=new THREE.Vector3(body.position.x,body.position.y,body.position.z).sub(nominal);
    if(Math.abs(offset.dot(d.axis))>L+.12)beginPlacement(b);
  }
  function beginPlacement(b){
    const from=new THREE.Vector3(b.body.position.x,b.body.position.y,b.body.position.z),q=b.mesh.quaternion.clone();
    world.removeBody(b.body);drag=null;select(null);
    const row=top,i=[1,0,2][slot],to=location(row,i);
    const supports=blocks.filter(x=>x!==b&&x.row===row-1);if(supports.length){to.x+=supports.reduce((v,x)=>v+x.body.position.x,0)/supports.length;to.z+=supports.reduce((v,x)=>v+x.body.position.z,0)/supports.length;}
    const highest=Math.max(...blocks.filter(x=>x!==b).map(x=>x.body.position.y));
    to.y=Math.max(to.y,highest+H+.035);
    const destQ=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),row%2?Math.PI/2:0);
    const goal=from.clone();placement={b,from,q,to,destQ,row,i,time:0,goal,minY:to.y-.3,depthMode:false};say();
  }
  function placeStep(dt){
    if(!placement)return;
    const p=placement,m=p.b.mesh;
    m.position.lerp(p.goal,1-Math.exp(-dt*12));
    if(p.goal.y>=p.minY)m.quaternion.slerp(p.destQ,1-Math.exp(-dt*9));
  }
  function dropBlock(){
    if(!placement||ended)return;
    const p=placement,b=p.b;
    b.mesh.position.copy(p.goal);if(Math.hypot(p.goal.x-p.to.x,p.goal.z-p.to.z)<.45&&Math.abs(p.goal.y-p.to.y)<.8){b.mesh.position.x=THREE.MathUtils.lerp(p.goal.x,p.to.x,.35);b.mesh.position.z=THREE.MathUtils.lerp(p.goal.z,p.to.z,.35);b.mesh.position.y=Math.max(p.to.y,p.goal.y);b.mesh.quaternion.copy(p.destQ);}
    b.row=p.row;b.i=p.i;b.body.material=woodPhysics;b.body.type=CANNON.Body.DYNAMIC;b.body.updateMassProperties();
    setBody(b,b.mesh.position,b.mesh.quaternion);
    world.addBody(b.body);b.body.wakeUp();
    placement=null;
    if(++slot===3){slot=0;top++;}
    settling=2;say();
  }
  function checkCollapse(dt){
    if(ended||age<.8)return;
    let falling=false;
    for(const b of blocks){
      if(b===placement?.b||b===drag?.b)continue;
      const p=b.body.position;
      if((b.row>=1&&p.y<(b.row+.5)*STEP-.8)||Math.hypot(p.x,p.z)>3.5){falling=true;break;}
    }
    unstable=falling?unstable+dt:Math.max(0,unstable-dt*2);
    if(unstable>.16){ended=true;release();select(null);say();}
  }
  function tick(now){
    if(!active)return;
    frame=requestAnimationFrame(tick);
    const dt=Math.min(.045,(now-last)/1000||1/60);last=now;age+=dt;
    pullStep(dt);world.step(1/120,dt,6);
    for(const b of blocks){if(b===placement?.b)continue;b.mesh.position.copy(b.body.position);b.mesh.quaternion.copy(b.body.quaternion);}
    checkCollapse(dt);placeStep(dt);if(settling>0&&!ended){settling-=dt;if(settling<=0){settling=0;moves++;player=1-player;say();}}draw();
  }
  canvas.addEventListener('pointerdown',start);canvas.addEventListener('pointermove',move);canvas.addEventListener('pointerup',finish);canvas.addEventListener('pointercancel',finish);canvas.addEventListener('lostpointercapture',finish);
  new ResizeObserver(resize).observe(host);
  const resume=()=>{if(active)return;active=true;resize();last=performance.now();frame=requestAnimationFrame(tick);};
  const pause=()=>{active=false;cancelAnimationFrame(frame);release();};
  const controls=document.createElement('div');controls.style.cssText='position:absolute;bottom:8px;left:0;right:0;display:flex;justify-content:center;gap:8px;z-index:5';const depthBtn=document.createElement('button'),dropBtn=document.createElement('button');depthBtn.textContent='앞뒤 이동';dropBtn.textContent='놓기';for(const btn of [depthBtn,dropBtn]){btn.type='button';btn.style.cssText='padding:10px 16px;min-height:44px';}host.append(controls);controls.hidden=true;depthBtn.onclick=()=>{if(placement){placement.depthMode=!placement.depthMode;depthBtn.textContent=placement.depthMode?'상하 이동':'앞뒤 이동';}};dropBtn.onclick=()=>{if(placement)dropBlock();};const sync=()=>{controls.style.display='none';};const observer=new MutationObserver(sync);observer.observe(status,{childList:true,characterData:true,subtree:true});reset();sync();return {reset,rotate,resume,pause};
}
