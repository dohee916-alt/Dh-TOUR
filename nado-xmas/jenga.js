// Block-tower physics: Cannon ES (MIT), rendered with Three.js (MIT).
// Reference: https://github.com/pmndrs/cannon-es/blob/master/examples/threejs.html
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
import * as CANNON from 'https://cdn.jsdelivr.net/npm/cannon-es@0.20.0/dist/cannon-es.js';

export function createJenga(host, status) {
  const L=3, W=.976, H=.59, P=1.002, STEP=H+.003, ROWS=12;
  const scene=new THREE.Scene();
  const camera=new THREE.OrthographicCamera(-5,5,5,-5,.1,100);
  const renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));
  renderer.setClearColor(0x000000,0);
  renderer.outputColorSpace=THREE.SRGBColorSpace;
  renderer.shadowMap.enabled=true; renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  host.replaceChildren(renderer.domElement);

  const questions=["친구가 내 전남친과 사귄다면 어디까지 이해 가능?","바람피운 친구의 애인에게 알려준다 vs 모른 척한다.","외모는 이상형인데 대화가 재미없는 사람 vs 외모는 취향이 아닌데 대화가 잘 통하는 사람.","친구의 애인이 별로라면 솔직하게 말한다 vs 헤어질 때까지 기다린다.","나를 너무 사랑하는 사람 vs 내가 너무 사랑하는 사람, 누구와 결혼할까?","헤어진 연인과 친구로 지내는 게 가능할까?","애인이 전 애인의 사진을 간직하고 있다면?","결혼 상대의 과거 연애사를 전부 알기 vs 아예 모르기.","연애할 때 가장 정 떨어지는 행동은?","다시 만나도 괜찮을 것 같은 전 애인이 있는지.","객관적으로 별로인데도 끌렸던 사람은?","내가 생각하는 바람의 기준은?","얼굴, 몸매, 목소리 중 하나만 완벽한 이상형이라면?","잘생겼는데 키스를 못하는 사람 vs 평범한데 키스를 잘하는 사람.","사랑 없는 잠자리 vs 잠자리 없는 사랑.","잠자리 궁합이 안 맞으면 헤어질 수 있는지.","지금까지 경험한 가장 아찔했던 순간.","남들이 알면 의외라고 생각할 나의 취향.","본능적으로 섹시하다고 느끼는 행동.","좋아하는 사람에게 해봤던 가장 과감한 행동.","썸이나 연애 중 했던 가장 미친 짓.","아무에게도 들키지 않는다면 해보고 싶은 일.","전 애인에게 했던 말 중 가장 후회되는 말.","나에게 관심 있는 사람 알기 vs 나를 싫어하는 사람 알기.","처음 만났을 때 서로에 대해 했던 착각.","서로에게 서운했지만 말하지 않았던 일.","내가 만나온 사람 중 네가 가장 이해하지 못했던 사람.","서로의 연애 스타일에서 고쳐야 한다고 생각하는 점.","내가 유명해진다면 어떤 이유로 유명해질까?","서로 하루 동안 인생을 바꿔 산다면 가장 먼저 할 일.","손절하고 싶었지만 못 했던 친구가 있는지.","지금 생각하면 왜 친하게 지냈는지 모르겠는 사람.","친한 친구에게도 말하지 않는 고민이 있는지.","상대에게 가장 배우고 싶은 능력이나 성격.","우리 둘이 같이 살면 가장 먼저 싸울 이유.","지금까지 나에게 가장 잘해줬던 사람.","기억을 유지한 채 중학생으로 돌아갈 수 있다면?","돈 걱정이 평생 없다면 어떻게 살까?","원하는 삶을 살지만 평생 혼자 vs 사랑하는 사람과 평범하게 살기.","부모님의 삶에서 닮고 싶지 않은 부분.","어린 시절의 내가 지금의 나를 본다면?","다른 사람에게 인정받고 싶은 부분.","주변 사람들이 나에 대해 가장 크게 오해하는 것.","살면서 가장 불공평하다고 느낀 순간.","돈이 많아지면 가장 먼저 끊고 싶은 관계나 생활 방식.","30대 전에 반드시 경험하고 싶은 일.","나이가 들수록 확고해진 가치관.","지금 인생에서 가장 바꾸고 싶은 선택.","카톡 대화 전체 공개 vs 인터넷 검색 기록 전체 공개.","전남친들끼리 내 이야기 하기 vs 친구들끼리 내 이야기 하기.","모든 거짓말 알아채기 vs 내 거짓말을 아무도 알아채지 못하기.","친구와 10억 나눠 갖기 vs 혼자 7억 받기.","내 인생이 연애 리얼리티로 방송되기 vs 관찰 예능으로 방송되기.","10년 전 나에게 전화하기 vs 10년 후 나에게 전화하기.","평생 사진이 실물과 다르게 나오기 vs 녹음 목소리가 이상하게 나오기.","좋아하는 연예인과 하루 데이트 vs 1,000만 원 받기."].map((body,i)=>({id:i+1,body}));
  const games=[{id:'G1',body:'훈민정음 — 젠가 종료까지 둘 다 외국어·외래어 금지. 위반하면 상대가 지적하기.'},{id:'G2',body:'끝말잇기 — 번갈아 3초 안에 답하기.'},{id:'G3',body:'노래 1초 듣고 맞히기 — 번갈아 퀴즈 풀기.',url:'https://www.youtube.com/results?search_query=노래+1초+듣고+맞히기+퀴즈'},{id:'G4',body:'이구동성 — 하나 둘 셋에 동시에 선택하기. 같은 답이 나오는지 확인!'}];
  const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
  let started=false,settings={themes:[],level:'all',games:true},deck=[],hunmin=false,missionPending=false;
  const mission={hidden:true};
  let reading=null;
  function clearReading(){if(!reading)return;const r=reading;r.b.mesh.material=r.original;r.face.map.dispose();r.face.dispose();r.b.mesh.scale.copy(r.scale);r.b.mesh.castShadow=true;r.b.mesh.receiveShadow=true;r.b.mesh.position.copy(r.pos);r.b.mesh.quaternion.copy(r.q);reading=null;}
  function showMission(b){
    const m=b.mission;if(!m)return;missionPending=true;
    if(m.id==='G1')hunmin=true;
    const c=document.createElement('canvas');c.width=1536;c.height=500;const ctx=c.getContext('2d');
    ctx.fillStyle='#d4ac7e';ctx.fillRect(0,0,c.width,c.height);
    for(let i=0;i<100;i++){ctx.strokeStyle='rgba(105,61,30,.07)';ctx.beginPath();ctx.moveTo(0,i*5);ctx.bezierCurveTo(500,i*5+5,1000,i*5-5,1536,i*5);ctx.stroke();}
    let body=m.body;if(m.id==='G4')body='이구동성 — '+shuffle(questions.slice(48))[0].body;
    ctx.fillStyle='#422a18';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='65px Galmuri11, sans-serif';
    const lines=[];let line='';for(const word of body.split(' ')){const next=line?line+' '+word:word;if(ctx.measureText(next).width>1370&&line){lines.push(line);line=word;}else line=next;}if(line)lines.push(line);
    lines.forEach((v,i)=>ctx.fillText(v,768,235+(i-(lines.length-1)/2)*83));
    ctx.font='30px Galmuri11, sans-serif';ctx.fillText(typeof m.id==='number'?'#'+m.id:m.id==='G3'?'퀴즈 열기':'',768,455);
    const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;
    const mesh=b.mesh,original=mesh.material,face=new THREE.MeshBasicMaterial({map:tex});const mats=original.slice();mats[3]=face;mesh.material=mats;mesh.castShadow=false;mesh.receiveShadow=false;reading={mesh,m,b,original,face,scale:mesh.scale.clone(),pos:mesh.position.clone(),q:mesh.quaternion.clone(),opened:false};
  }
  function readStep(){if(!reading)return;const r=reading,aspect=host.clientWidth/Math.max(1,host.clientHeight),w=Math.min((camera.right-camera.left)*.88,7.5);const targetScale=r.scale.clone().multiplyScalar(w/3);r.mesh.scale.lerp(targetScale,.16);const q=camera.quaternion.clone().multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1,0,0),-Math.PI/2));r.mesh.quaternion.slerp(q,.16);const center=new THREE.Vector3(0,-.42,-.85).unproject(camera);r.mesh.position.lerp(center,.16);}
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
  const palette=[0xffe5c9,0xe6bb8e,0xf1c79c,0xffdfb7,0xdba779,0xffd5a6];
  const materials=palette.map(color=>{
    const face=new THREE.MeshStandardMaterial({map:grain,color,roughness:1,flatShading:true});
    const end=new THREE.MeshStandardMaterial({map:ends,color,roughness:1,flatShading:true});
    return [end,end,face,face,face,face];
  });
  const highlight=new THREE.LineSegments(new THREE.EdgesGeometry(geo),new THREE.LineBasicMaterial({color:0xffe7ac,transparent:true,opacity:.95}));highlight.visible=false;scene.add(highlight);
  let world,woodPhysics,slidePhysics,blocks=[],player=0,moves=0,top=ROWS,slot=0,ended=false,placement=null,drag=null,selected=null,settling=0;
  let az=.65,elev=.16,targetAz=az,targetElev=elev,viewHeight=10.3,center=3.65,frame=0,last=0,active=false,age=0,unstable=0;
  const ray=new THREE.Raycaster(),pointer=new THREE.Vector2();
  function makeWorld(){
    world=new CANNON.World({gravity:new CANNON.Vec3(0,-9.82,0),allowSleep:true});
    world.broadphase=new CANNON.SAPBroadphase(world);world.solver.iterations=40;world.solver.tolerance=.001;
    Object.assign(world.defaultContactMaterial,{friction:.52,restitution:0,contactEquationStiffness:1e8,contactEquationRelaxation:5,frictionEquationStiffness:1e7,frictionEquationRelaxation:5});
    woodPhysics=new CANNON.Material('wood');slidePhysics=new CANNON.Material('sliding');world.addContactMaterial(new CANNON.ContactMaterial(woodPhysics,slidePhysics,{friction:.13,restitution:0,contactEquationStiffness:1e8,contactEquationRelaxation:5}));
    const ground=new CANNON.Body({mass:0,shape:new CANNON.Plane()});ground.quaternion.setFromEuler(-Math.PI/2,0,0);world.addBody(ground);
  }
  const location=(row,i)=>new THREE.Vector3(row%2?(i-1)*P:0,(row+.5)*STEP,row%2?0:(i-1)*P);
  function setBody(b,pos,q){
    b.body.position.copy(pos);b.body.quaternion.copy(q);b.body.velocity.setZero();b.body.angularVelocity.setZero();b.body.aabbNeedsUpdate=true;
    b.mesh.position.copy(pos);b.mesh.quaternion.copy(q);
  }
  function addBlock(row,i){
    const mesh=new THREE.Mesh(geo,materials[(row*7+i*3)%materials.length]);mesh.castShadow=true;mesh.receiveShadow=true;scene.add(mesh);
    const body=new CANNON.Body({mass:.45,material:woodPhysics,shape:new CANNON.Box(new CANNON.Vec3(L/2,H/2,W/2)),linearDamping:.38,angularDamping:.62,sleepSpeedLimit:.055,sleepTimeLimit:.7});
    const thickness=1+Math.sin(row*17+i*29)*.003;mesh.scale.y=thickness;body.shapes[0].halfExtents.y=H*thickness/2;body.shapes[0].updateConvexPolyhedronRepresentation();body.shapes[0].updateBoundingSphereRadius();body.updateBoundingRadius();body.updateMassProperties();const b={body,mesh,row,i,mission:deck.pop()};mesh.userData.block=b;blocks.push(b);
    const q=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),row%2?Math.PI/2:0);
    setBody(b,location(row,i),q);world.addBody(body);
    return b;
  }
  function say(){if(!started){status.textContent='';return;}status.textContent=ended?['나','도'][player]+' 패배 · '+moves+'개 성공':placement?['나','도'][player]:settling?['나','도'][player]:['나','도'][player]+' · '+moves+'개 성공';if(hunmin&&!ended)status.textContent+=' · 훈민정음 진행 중';}
  function select(b){selected=b;highlight.visible=!!b&&!ended;if(b){highlight.position.copy(b.mesh.position);highlight.quaternion.copy(b.mesh.quaternion);}}
  function reset(){
    clearReading();for(const b of blocks)scene.remove(b.mesh);
    const theme=id=>[14,15,16,17,18,19,20,22].includes(id)?'19금':id<=13||[21,23,24,25,26,27,28,35,50].includes(id)?'연애·썸':'가치관·인생';const level=id=>[14,15,16,17,18,19,20,21,22,23].includes(id)?'high':[1,2,6,7,8,10,12,24,26,27,28,31,33,39,40,44,49,50].includes(id)?'mid':'low';const pool=questions.filter(q=>(!settings.themes.length||settings.themes.includes('전체')||settings.themes.includes('나&도')&&[25,26,27,28,29,30,34,35].includes(q.id)||settings.themes.includes(theme(q.id)))&&(settings.level==='all'||level(q.id)===settings.level));const eligible=[...(settings.games?games:[]),...pool];deck=shuffle(eligible);while(deck.length<36&&eligible.length)deck.push(...shuffle(eligible));deck=deck.slice(0,36);hunmin=false;missionPending=false;clearReading();
    blocks=[];makeWorld();player=Math.random()<.5?0:1;moves=0;top=ROWS;slot=0;ended=false;placement=null;drag=null;settling=0;select(null);age=0;unstable=0;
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
    readStep();renderer.render(scene,camera);
  }
  function canPull(b){return b&&b.row<top-1&&!ended&&!placement&&!settling;}
  function rotate(delta){if(!started)return;if(placement){placement.destQ.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),delta/4));return;}targetAz+=delta;select(null);}
  function hit(e){
    const r=canvas.getBoundingClientRect();pointer.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);
    ray.setFromCamera(pointer,camera);return ray.intersectObjects(blocks.map(b=>b.mesh),false)[0]?.object.userData.block;
  }
  function start(e){if(!started)return;
    if(drag||!e.isPrimary)return;if(missionPending){if(!reading)return;const rect=canvas.getBoundingClientRect();pointer.set((e.clientX-rect.left)/rect.width*2-1,1-(e.clientY-rect.top)/rect.height*2);ray.setFromCamera(pointer,camera);if(!ray.intersectObject(reading.mesh).length)return;if(reading.m.url&&!reading.opened){reading.opened=true;window.open(reading.m.url,'_blank','noopener,noreferrer');return;}reading.b.mission=null;clearReading();missionPending=false;say();return;}
    if(placement&&!ended){canvas.setPointerCapture(e.pointerId);drag={mode:'place',id:e.pointerId,x:e.clientX,y:e.clientY,origin:placement.goal.clone()};return;}
    const b=hit(e);
    canvas.setPointerCapture(e.pointerId);
    if(!canPull(b)){drag={mode:'orbit',id:e.pointerId,x:e.clientX,y:e.clientY,az:targetAz,el:targetElev};select(null);return;}
    select(b);
    const axis=new THREE.Vector3(1,0,0).applyQuaternion(b.mesh.quaternion).normalize();
    const p=b.mesh.position.clone(),a=p.clone().project(camera),z=p.clone().add(axis).project(camera),r=canvas.getBoundingClientRect();
    const screen=new THREE.Vector2((z.x-a.x)*r.width/2,-(z.y-a.y)*r.height/2);
    // The long axis is nearly head-on at some camera angles. Rotate the view instead of teleporting a block.
    
    drag={mode:'block',id:e.pointerId,b,x:e.clientX,y:e.clientY,axis,screen,p,goal:0,side:new THREE.Vector3(),moving:false,touch:e.pointerType==='touch'};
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
        const offset=target.clone().sub(p.to);offset.y=0;if(offset.length()>.45)offset.setLength(.45);p.goal.copy(p.to);p.ready=true;
      }else{
        const right=new THREE.Vector3(1,0,0).applyQuaternion(camera.quaternion);
        p.goal.copy(d.origin).addScaledVector(right,dx*scale);
        p.goal.y=Math.max(H/2,Math.min(p.to.y+1.5,d.origin.y-dy*scale));p.ready=false;
      }
      return;
    }
    if(d.mode==='orbit'){targetAz=d.az-dx*.009;targetElev=Math.max(.06,Math.min(.48,d.el+dy*.004));return;}
    const touch=e.pointerType==='touch';const projected=(dx*d.screen.x+dy*d.screen.y)/Math.max(64,d.screen.lengthSq());const along=touch?(Math.abs(projected)>.025?Math.sign(projected):Math.sign(dx||-dy))*Math.hypot(dx,dy)/Math.max(12,d.screen.length()*.65):projected;
    if(!d.moving){
      if(Math.hypot(dx,dy)<5)return;
      d.moving=true;d.b.body.material=slidePhysics;d.b.body.type=CANNON.Body.KINEMATIC;d.b.body.updateMassProperties();d.b.body.wakeUp();
      for(const b of blocks)if(b.row>=d.b.row-1)b.body.wakeUp();
    }
    const effort=along*(touch?2.8:1.45);const grip=.035+((d.b.row*7+d.b.i*3)%5)*.018;d.goal=Math.max(-5.5,Math.min(5.5,Math.sign(effort)*Math.max(0,Math.abs(effort)-grip)));const scale=(camera.top-camera.bottom)/canvas.clientHeight;const right=new THREE.Vector3(1,0,0).applyQuaternion(camera.quaternion),up=new THREE.Vector3(0,1,0).applyQuaternion(camera.quaternion);d.side.copy(right.multiplyScalar(dx*scale).addScaledVector(up,-dy*scale));d.side.addScaledVector(d.axis,-d.side.dot(d.axis));if(d.side.length()>.012)d.side.setLength(.012);
  }
  function release(){
    const d=drag;drag=null;
    if(d?.mode==='block'&&d.moving&&d.b.body.type===CANNON.Body.KINEMATIC&&!placement){
      d.b.body.material=woodPhysics;d.b.body.type=CANNON.Body.DYNAMIC;d.b.body.updateMassProperties();d.b.body.velocity.setZero();d.b.body.angularVelocity.setZero();d.b.body.wakeUp();
    }
  }
  function finish(e){if(drag?.id!==e.pointerId)return;const d=drag;if(d.mode==='place'){drag=null;if(e.type==='pointerup'&&placement?.ready)dropBlock();return;}if(e.type==='pointerup'&&d.mode==='block'&&d.moving){d.released=true;d.until=performance.now()+2200;return;}if(d.released&&e.type==='lostpointercapture')return;if(d.released&&e.type==='lostpointercapture')return;release();}
  function pullStep(dt){
    const d=drag;if(!d||d.mode!=='block'||!d.moving||ended)return;
    
    const b=d.b,body=b.body;
    const target=d.p.clone().addScaledVector(d.axis,d.goal).add(d.side);
    const delta=target.sub(new THREE.Vector3(body.position.x,body.position.y,body.position.z));if(d.released&&(delta.length()<.025||performance.now()>d.until)){release();return;}
    const resistance=.78+((b.row*7+b.i*3)%5)*.055;const speed=(d.touch?5.8:4.8)*resistance;if(delta.length()>speed*dt)delta.setLength(speed*dt);body.velocity.set(delta.x/dt,delta.y/dt,delta.z/dt);body.angularVelocity.setZero();
    const nominal=location(b.row,b.i);
    const offset=new THREE.Vector3(body.position.x,body.position.y,body.position.z).sub(nominal);
    if(Math.abs(offset.dot(d.axis))>L+.12)beginPlacement(b);
  }
  function beginPlacement(b){
    const from=new THREE.Vector3(b.body.position.x,b.body.position.y,b.body.position.z),q=b.mesh.quaternion.clone();
    world.removeBody(b.body);drag=null;select(null);
    const row=top,i=[1,0,2][slot],to=location(row,i);
    const supports=blocks.filter(x=>x!==b&&x.row===row-1);
    const peers=blocks.filter(x=>x!==b&&x.row===row);
    const destQ=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),row%2?Math.PI/2:0);
    if(peers.length){
      const anchor=peers[0],aq=new THREE.Quaternion().copy(anchor.body.quaternion);
      const lateral=new THREE.Vector3(0,0,(i-anchor.i)*P).applyQuaternion(aq);
      to.copy(anchor.body.position).add(lateral);destQ.copy(aq);
    }else if(supports.length){
      const offsets=supports.map(x=>{const n=location(x.row,x.i);return {x:x.body.position.x-n.x,z:x.body.position.z-n.z};});
      to.x+=offsets.reduce((v,x)=>v+x.x,0)/offsets.length;to.z+=offsets.reduce((v,x)=>v+x.z,0)/offsets.length;
      to.y=Math.max(...supports.map(x=>x.body.position.y+x.body.shapes[0].halfExtents.y))+b.body.shapes[0].halfExtents.y+.003;
    }
    const goal=from.clone();placement={b,from,q,to,destQ,row,i,time:0,goal,minY:to.y-.3,depthMode:false};showMission(b);say();
  }
  function placeStep(dt){
    if(!placement||missionPending)return;
    const p=placement,m=p.b.mesh;
    m.position.lerp(p.goal,1-Math.exp(-dt*12));
    if(p.goal.y>=p.minY)m.quaternion.slerp(p.destQ,1-Math.exp(-dt*9));
  }
  function dropBlock(){
    if(!placement||ended||missionPending)return;
    const p=placement,b=p.b;
    const peers=blocks.filter(x=>x!==b&&x.row===p.row);if(peers.length){const anchor=peers[0],aq=new THREE.Quaternion().copy(anchor.body.quaternion);p.to.copy(anchor.body.position).add(new THREE.Vector3(0,0,(p.i-anchor.i)*P).applyQuaternion(aq));p.destQ.copy(aq);}b.mesh.position.copy(p.to);b.mesh.quaternion.copy(p.destQ);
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
    if(unstable>.35){ended=true;missionPending=false;clearReading();release();select(null);say();}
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
  const controls=document.createElement('div');controls.style.cssText='position:absolute;bottom:8px;left:0;right:0;display:flex;justify-content:center;gap:8px;z-index:5';const depthBtn=document.createElement('button'),dropBtn=document.createElement('button');depthBtn.textContent='앞뒤 이동';dropBtn.textContent='놓기';for(const btn of [depthBtn,dropBtn]){btn.type='button';btn.style.cssText='padding:10px 16px;min-height:44px';}host.append(controls);controls.hidden=true;depthBtn.onclick=()=>{if(placement){placement.depthMode=!placement.depthMode;depthBtn.textContent=placement.depthMode?'상하 이동':'앞뒤 이동';}};dropBtn.onclick=()=>{if(placement)dropBlock();};const sync=()=>{controls.style.display='none';};const observer=new MutationObserver(sync);observer.observe(status,{childList:true,characterData:true,subtree:true});reset();sync();return {reset,rotate,resume,pause,configure(next){settings=next;started=true;reset();},setup(){started=false;reset();}};
}
