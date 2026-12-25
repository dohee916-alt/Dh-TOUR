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

  const questions=[{"id":1,"theme":"연애·썸","body":"남자를 볼 때 어디부터 봐?"},{"id":2,"theme":"연애·썸","body":"서로에게 어울리는 남자 골라주기"},{"id":3,"theme":"연애·썸","body":"아무리 잘생겨도 정떨어지는 행동은?"},{"id":4,"theme":"연애·썸","body":"얼빠 vs 몸빠"},{"id":5,"theme":"연애·썸","body":"남자가 울면 귀여워, 정떨어져?"},{"id":6,"theme":"연애·썸","body":"서로의 이상형 맞히기"},{"id":7,"theme":"연애·썸","body":"남자가 어떤 행동을 하면 설레?"},{"id":8,"theme":"연애·썸","body":"연상 vs 동갑 vs 연하"},{"id":9,"theme":"연애·썸","body":"서로의 남자 보는 눈 평가하기"},{"id":10,"theme":"연애·썸","body":"남친이 여사친이랑 단둘이 술 마시면 어때?"},{"id":11,"theme":"연애·썸","body":"친구가 나랑 같은 남자를 좋아한다면?"},{"id":12,"theme":"연애·썸","body":"남친 면접 필수 질문 TOP 3"},{"id":13,"theme":"연애·썸","body":"잘생겼는데 재미없는 남자 vs 평범한데 개웃긴 남자"},{"id":14,"theme":"연애·썸","body":"남친한테 절대 들키고 싶지 않은 모습은?"},{"id":15,"theme":"연애·썸","body":"서로가 연애하면 어떨지 예상하기"},{"id":16,"theme":"연애·썸","body":"잘생긴 남자가 자기 잘생긴 걸 너무 잘 알면 어때?"},{"id":17,"theme":"연애·썸","body":"남자가 입었으면 하는 옷"},{"id":18,"theme":"연애·썸","body":"남자의 어떤 말투가 제일 좋아?"},{"id":19,"theme":"연애·썸","body":"이상형이 나타나면 먼저 번호 딸 수 있어?"},{"id":20,"theme":"연애·썸","body":"나한테만 다정한 남자 vs 모두에게 다정한 남자"},{"id":21,"theme":"연애·썸","body":"내가 남자라면 나랑 사귈까?"},{"id":22,"theme":"연애·썸","body":"서로의 연애 시장 경쟁력 분석하기"},{"id":23,"theme":"연애·썸","body":"가장 받고 싶은 고백"},{"id":24,"theme":"연애·썸","body":"어떤 플러팅에 넘어갈 것 같아?"},{"id":25,"theme":"연애·썸","body":"남자가 애교 부리는 거 어때?"},{"id":26,"theme":"연애·썸","body":"얼굴은 완벽한데 패션이 최악이라면?"},{"id":27,"theme":"연애·썸","body":"남친한테 불리고 싶은 애칭"},{"id":28,"theme":"연애·썸","body":"데이트에 추리닝 입고 나오는 남친"},{"id":29,"theme":"연애·썸","body":"남친의 인스타 어디까지 신경 쓰여?"},{"id":30,"theme":"연애·썸","body":"내가 생각하는 여우짓"},{"id":31,"theme":"연애·썸","body":"남친이 내 친구들한테 인기가 많으면 어때?"},{"id":32,"theme":"연애·썸","body":"어디부터 바람이라고 생각해?"},{"id":33,"theme":"연애·썸","body":"데이트 코스를 매번 나보고 정하라는 남친"},{"id":34,"theme":"연애·썸","body":"벌레를 나보다 더 무서워하는 남친"},{"id":35,"theme":"연애·썸","body":"친구들이 뜯어말리는 남자도 만날 수 있어?"},{"id":36,"theme":"연애·썸","body":"남친이 나보다 돈을 못 벌어도 괜찮아?"},{"id":37,"theme":"연애·썸","body":"남자의 학벌은 얼마나 중요해?"},{"id":38,"theme":"연애·썸","body":"남친이 나보다 외모 관리에 진심이라면?"},{"id":39,"theme":"연애·썸","body":"친구 같은 연애 vs 매일 설레는 연애"},{"id":40,"theme":"연애·썸","body":"남친이랑 취미가 하나도 안 맞으면?"},{"id":41,"theme":"연애·썸","body":"장거리 연애 어디까지 가능해?"},{"id":42,"theme":"연애·썸","body":"내 사진을 진짜 못 찍는 남친"},{"id":43,"theme":"연애·썸","body":"데이트 통장 어떻게 생각해?"},{"id":44,"theme":"연애·썸","body":"남친이 내 성공을 질투한다면?"},{"id":45,"theme":"연애·썸","body":"연애할 때도 절대 포기 못 하는 것"},{"id":46,"theme":"연애·썸","body":"연애 상대와 결혼 상대의 기준은 달라?"},{"id":47,"theme":"연애·썸","body":"동거할 수 있어?"},{"id":48,"theme":"연애·썸","body":"나랑 사귀면 좋은 점 세 가지 어필하기"},{"id":49,"theme":"연애·썸","body":"연애 관련 자유 질문권"},{"id":50,"theme":"19금","body":"친구의 남친이 내 이상형인데 나에게 고백한다면?"},{"id":51,"theme":"19금","body":"절친과 동시에 같은 남자에게 끌린다면 양보할 수 있어?"},{"id":52,"theme":"19금","body":"좋아하는 남자가 내 친구에게도 관심을 보인다면?"},{"id":53,"theme":"19금","body":"외모가 완벽한 남자와 비밀 연애를 할 수 있어?"},{"id":54,"theme":"19금","body":"야한 꿈에 아는 사람이 나오면 다음 날 의식할 것 같아?"},{"id":55,"theme":"19금","body":"친구가 나에게 이성적인 감정을 고백한다면?"},{"id":56,"theme":"19금","body":"잠자리에서 만족한 척하기 vs 솔직하게 말하기"},{"id":57,"theme":"19금","body":"남친이 경험을 과장해서 자랑한다면?"},{"id":58,"theme":"19금","body":"연인이 다른 사람을 상상한다는 사실을 알게 된다면?"},{"id":59,"theme":"19금","body":"사랑하지 않는 사람에게 강하게 끌린다면 만날 수 있어?"},{"id":60,"theme":"19금","body":"남친이 관계 도중 다른 사람 이름을 부른다면?"},{"id":61,"theme":"19금","body":"외모 비교당하기 vs 성적 매력 비교당하기"},{"id":62,"theme":"19금","body":"평소 무뚝뚝한 남자가 둘만 있을 때 애교가 많다면?"},{"id":63,"theme":"19금","body":"관계 후 바로 집에 가는 남자 어때?"},{"id":64,"theme":"19금","body":"아무도 모른다면 비밀 연애를 할 수 있어?"},{"id":65,"theme":"19금","body":"남친이 둘만의 사적인 이야기를 친구에게 공개한다면?"},{"id":66,"theme":"19금","body":"먼저 다가갔다가 거절당하기 vs 끝까지 마음 숨기기"},{"id":67,"theme":"19금","body":"남친이 내 친구를 매력적이라고 인정한다면?"},{"id":68,"theme":"19금","body":"연인이 과거 상대와 나를 비교한다면?"},{"id":69,"theme":"19금","body":"사랑보다 질투 때문에 상대에게 집착할 수도 있어?"},{"id":70,"theme":"19금","body":"친구에게도 말하기 민망한 연애 취향 하나 공개하기"},{"id":71,"theme":"19금","body":"친구가 좋아하는 사람이 나에게 먼저 다가온다면?"},{"id":72,"theme":"19금","body":"헤어진 다음 날 새로운 사람을 만나는 것에 대한 생각"},{"id":73,"theme":"19금","body":"비밀 연애가 공개 연애보다 더 설렐 수 있어?"},{"id":74,"theme":"19금","body":"남친이 다른 사람의 사적인 사진을 보관하고 있다면?"},{"id":75,"theme":"19금","body":"친구가 내가 좋아하는 남자와 몰래 만났다면?"},{"id":76,"theme":"19금","body":"먼저 애정 표현을 했다가 거절당하면 자존심 상할 것 같아?"},{"id":77,"theme":"19금","body":"남친이 나보다 내 친구에게 더 긴장한다면?"},{"id":78,"theme":"19금","body":"서로 좋아하지만 공개할 수 없는 연애를 할 수 있어?"},{"id":79,"theme":"19금","body":"남친이 다른 여자에게 설렌 적 있다고 고백한다면?"},{"id":80,"theme":"19금","body":"내가 좋아하는 사람이 나를 친구로만 본다면 계속 만날 수 있어?"},{"id":81,"theme":"19금","body":"친구가 남친의 숨겨진 비밀을 알려준다면 바로 믿을 거야?"},{"id":82,"theme":"19금","body":"연인이 내 사적인 취향을 비웃는다면?"},{"id":83,"theme":"19금","body":"강렬하게 끌리다가 하루 만에 마음이 식을 수도 있어?"},{"id":84,"theme":"19금","body":"연애 중 다른 사람에게 끌린 사실을 고백할 수 있어?"},{"id":85,"theme":"19금","body":"사랑받지만 매력적이라는 말을 못 듣기 vs 그 반대"},{"id":86,"theme":"19금","body":"위험한 매력의 남자 vs 안정적이지만 설레지 않는 남자"},{"id":87,"theme":"19금","body":"남친이 나 몰래 소개팅에 나갔다면?"},{"id":88,"theme":"19금","body":"남친이 친구들에게 내 매력을 점수로 평가한다면?"},{"id":89,"theme":"19금","body":"친구가 내 이상형과 사귀면서 연애 상담을 한다면?"},{"id":90,"theme":"19금","body":"질투를 유발하는 남자에게 더 끌릴 수도 있어?"},{"id":91,"theme":"19금","body":"남친이 내 외모 중 고쳤으면 하는 부분을 말한다면?"},{"id":92,"theme":"19금","body":"둘만 있을 때와 사람들 앞에서 태도가 다른 남자 어때?"},{"id":93,"theme":"19금","body":"성적 매력이 없는 사람과 결혼할 수 있어?"},{"id":94,"theme":"19금","body":"서로의 비밀을 하나씩 무조건 공개해야 한다면?"},{"id":95,"theme":"19금","body":"좋아하는 남자가 사랑을 증명하라고 요구한다면?"},{"id":96,"theme":"19금","body":"남친이 나와 닮은 사람만 좋아한다는 걸 알게 된다면?"},{"id":97,"theme":"19금","body":"좋아하는 사람이 나를 질투하게 만들려고 일부러 행동한다면?"},{"id":98,"theme":"19금","body":"누군가 나에게 강하게 끌린다고 고백하면 마음이 바뀔 수도 있어?"},{"id":99,"theme":"19금","body":"지금 여기서 상대에게 가장 묻기 민망한 질문 하나 하기"},{"id":100,"theme":"가치관·인생","body":"현대 사회에서 여성에게 가장 필요한 힘은?"},{"id":101,"theme":"가치관·인생","body":"진정한 독립이란?"},{"id":102,"theme":"가치관·인생","body":"결혼에 대한 생각"},{"id":103,"theme":"가치관·인생","body":"출산에 대한 생각"},{"id":104,"theme":"가치관·인생","body":"절대 타협하고 싶지 않은 신념"},{"id":105,"theme":"가치관·인생","body":"나만의 성공 기준"},{"id":106,"theme":"가치관·인생","body":"나만의 행복 기준"},{"id":107,"theme":"가치관·인생","body":"얼마를 모으면 부자라고 느낄 것 같아?"},{"id":108,"theme":"가치관·인생","body":"돈 걱정이 없다면 어떻게 살고 싶어?"},{"id":109,"theme":"가치관·인생","body":"돈이 전혀 아깝지 않은 분야"},{"id":110,"theme":"가치관·인생","body":"아무리 부자가 돼도 돈 쓰기 아까울 것"},{"id":111,"theme":"가치관·인생","body":"인생의 우선순위 TOP 3"},{"id":112,"theme":"가치관·인생","body":"좋아하는 일과 잘하는 일이 다르다면?"},{"id":113,"theme":"가치관·인생","body":"사회적 지위는 얼마나 중요해?"},{"id":114,"theme":"가치관·인생","body":"유명해지고 싶어?"},{"id":115,"theme":"가치관·인생","body":"권력을 갖게 된다면 하고 싶은 일"},{"id":116,"theme":"가치관·인생","body":"경쟁은 사람을 성장시킨다고 생각해?"},{"id":117,"theme":"가치관·인생","body":"재능과 노력 중 더 중요하다고 생각하는 것"},{"id":118,"theme":"가치관·인생","body":"인생에서 운은 얼마나 중요할까?"},{"id":119,"theme":"가치관·인생","body":"가장 존경하는 사람과 그 이유"},{"id":120,"theme":"가치관·인생","body":"절대 닮고 싶지 않은 사람"},{"id":121,"theme":"가치관·인생","body":"사람을 판단하는 나만의 기준"},{"id":122,"theme":"가치관·인생","body":"어떤 사람이 좋은 사람이라고 생각해?"},{"id":123,"theme":"가치관·인생","body":"사람의 본성은 바뀔 수 있을까?"},{"id":124,"theme":"가치관·인생","body":"선의의 거짓말에 대한 생각"},{"id":125,"theme":"가치관·인생","body":"절대 용서할 수 없는 행동"},{"id":126,"theme":"가치관·인생","body":"자존심을 굽힐 수 있는 한계"},{"id":127,"theme":"가치관·인생","body":"자유와 책임"},{"id":128,"theme":"가치관·인생","body":"내가 생각하는 공정함"},{"id":129,"theme":"가치관·인생","body":"외모가 인생에 미치는 영향"},{"id":130,"theme":"가치관·인생","body":"나이 드는 게 두려워?"},{"id":131,"theme":"가치관·인생","body":"나에게 가족이란"},{"id":132,"theme":"가치관·인생","body":"이상적인 부모와 자식의 관계"},{"id":133,"theme":"가치관·인생","body":"자녀에게 물려주고 싶은 가치관"},{"id":134,"theme":"가치관·인생","body":"부모님의 의견은 얼마나 중요해?"},{"id":135,"theme":"가치관·인생","body":"우정에서 가장 중요한 것"},{"id":136,"theme":"가치관·인생","body":"인간관계 손절 기준"},{"id":137,"theme":"가치관·인생","body":"평생 혼자 사는 삶에 대한 생각"},{"id":138,"theme":"가치관·인생","body":"사랑은 인생에 꼭 필요할까?"},{"id":139,"theme":"가치관·인생","body":"종교에 대한 생각"},{"id":140,"theme":"가치관·인생","body":"죽음에 대한 생각"},{"id":141,"theme":"가치관·인생","body":"지금 가장 이루고 싶은 목표"},{"id":142,"theme":"가치관·인생","body":"가장 두려운 미래"},{"id":143,"theme":"가치관·인생","body":"실패를 받아들이는 나만의 방식"},{"id":144,"theme":"가치관·인생","body":"가장 갖고 싶은 능력"},{"id":145,"theme":"가치관·인생","body":"어떤 사람으로 기억되고 싶어?"},{"id":146,"theme":"가치관·인생","body":"이상적인 노후 생활"},{"id":147,"theme":"가치관·인생","body":"어떤 사회에서 살고 싶어?"},{"id":148,"theme":"가치관·인생","body":"죽기 전에 꼭 이루고 싶은 일 세 가지"},{"id":149,"theme":"가치관·인생","body":"10년 뒤에도 지키고 싶은 가치관"},{"id":150,"theme":"나&도","body":"서로의 첫인상 공개"},{"id":151,"theme":"나&도","body":"서로의 현인상 공개"},{"id":152,"theme":"나&도","body":"서로를 세 단어로 표현하기"},{"id":153,"theme":"나&도","body":"상대의 말버릇 따라 하기"},{"id":154,"theme":"나&도","body":"내 성격 중 뭐가 제일 좋아?"},{"id":155,"theme":"나&도","body":"내 얼굴에서 가장 예쁘다고 생각하는 부분은?"},{"id":156,"theme":"나&도","body":"서로에게 어울리는 스타일 추천하기"},{"id":157,"theme":"나&도","body":"나를 보면 무슨 색이 떠올라?"},{"id":158,"theme":"나&도","body":"내 능력 중 하나를 가져갈 수 있다면?"},{"id":159,"theme":"나&도","body":"내가 언제 제일 멋있어 보여?"},{"id":160,"theme":"나&도","body":"내가 스스로 과소평가하는 부분은?"},{"id":161,"theme":"나&도","body":"내가 더 자신감을 가졌으면 하는 부분"},{"id":162,"theme":"나&도","body":"서로 30초 동안 칭찬하기"},{"id":163,"theme":"나&도","body":"내가 언제 제일 귀여워?"},{"id":164,"theme":"나&도","body":"내가 언제 제일 웃겨?"},{"id":165,"theme":"나&도","body":"남들이 나에 대해 오해할 것 같은 부분은?"},{"id":166,"theme":"나&도","body":"내가 스트레스받으면 티가 많이 나?"},{"id":167,"theme":"나&도","body":"내가 언제 제일 행복해 보여?"},{"id":168,"theme":"나&도","body":"서로 고쳤으면 하는 습관 하나"},{"id":169,"theme":"나&도","body":"내가 나 자신한테 너무 엄격하다고 느껴질 때는?"},{"id":170,"theme":"나&도","body":"서로에 대한 이해도 10점 만점으로 평가하기"},{"id":171,"theme":"나&도","body":"네가 아직 모를 것 같은 내 모습 공개"},{"id":172,"theme":"나&도","body":"나한테 더 자주 듣고 싶은 말은?"},{"id":173,"theme":"나&도","body":"내가 더 자주 해줬으면 하는 행동은?"},{"id":174,"theme":"나&도","body":"서로의 위로받는 방법 맞히기"},{"id":175,"theme":"나&도","body":"평소 서운했던 점이 있다면 솔직하게 말하기"},{"id":176,"theme":"나&도","body":"우리 사이에서 달라졌으면 하는 게 있어?"},{"id":177,"theme":"나&도","body":"서로에게 바라는 점 하나씩 말하기"},{"id":178,"theme":"나&도","body":"우리 둘이 가장 닮은 부분"},{"id":179,"theme":"나&도","body":"우리 둘이 가장 다른 부분"},{"id":180,"theme":"나&도","body":"내 가치관 중 가장 마음에 드는 것은?"},{"id":181,"theme":"나&도","body":"내 생각 중 이해 안 되는 부분은?"},{"id":182,"theme":"나&도","body":"서로에게 어울리는 남자 연예인 찾아주기"},{"id":183,"theme":"나&도","body":"내가 절대 안 만났으면 하는 남자는?"},{"id":184,"theme":"나&도","body":"내가 연애하면 어떨 것 같아?"},{"id":185,"theme":"나&도","body":"서로에게 인생 조언 한마디"},{"id":186,"theme":"나&도","body":"내가 어떤 분야에서 성공할 것 같아?"},{"id":187,"theme":"나&도","body":"내가 앞으로 어떻게 살았으면 좋겠어?"},{"id":188,"theme":"나&도","body":"우리가 이렇게 오래 친한 이유는 뭘까?"},{"id":189,"theme":"나&도","body":"우리 사이에서 가장 소중한 것"},{"id":190,"theme":"나&도","body":"앞으로도 변하지 않았으면 하는 것"},{"id":191,"theme":"나&도","body":"나랑 더 많이 나누고 싶은 이야기는?"},{"id":192,"theme":"나&도","body":"서로 몰랐던 취향 하나씩 공개하기"},{"id":193,"theme":"나&도","body":"둘이 같이 사업한다면 무슨 사업을 할까?"},{"id":194,"theme":"나&도","body":"다음에 같이 가고 싶은 여행지"},{"id":195,"theme":"나&도","body":"우리만의 새로운 기념일 만들기"},{"id":196,"theme":"나&도","body":"둘이 꼭 함께 이루고 싶은 목표"},{"id":197,"theme":"나&도","body":"서로의 10년 후 모습 예상하기"},{"id":198,"theme":"나&도","body":"할머니가 된 우리 둘의 모습 상상하기"},{"id":199,"theme":"나&도","body":"평소 쑥스러워서 못 했던 말 한마디"}];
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
    let body=m.body;if(m.id==='G4')body='이구동성 — '+shuffle(questions.filter(q=>q.body.includes(' vs ')))[0].body;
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
  function say(){if(!started){status.textContent='';return;}status.textContent=ended?['나','도'][player]+' 패배':placement?['나','도'][player]:settling?['나','도'][player]:['나','도'][player];if(hunmin&&!ended)status.textContent+=' · 훈민정음 진행 중';}
  function select(b){selected=b;highlight.visible=!!b&&!ended;if(b){highlight.position.copy(b.mesh.position);highlight.quaternion.copy(b.mesh.quaternion);}}
  function reset(){
    clearReading();for(const b of blocks)scene.remove(b.mesh);
    const themes=Object.keys({"연애·썸":1,"19금":1,"가치관·인생":1,"나&도":1});const chosen=!settings.themes.length||settings.themes.includes('전체')?themes:themes.filter(t=>settings.themes.includes(t));const activeThemes=chosen.length?chosen:themes;const specials=[{id:'D1',body:'1잔 마셔'},{id:'D2',body:'같이 짠!'},...(settings.games?games:[])];const n=36-specials.length;const order=shuffle(activeThemes);const pools=Object.fromEntries(order.map(t=>[t,shuffle(questions.filter(q=>q.theme===t))]));const picked=Array.from({length:n},(_,i)=>pools[order[i%order.length]].pop());deck=shuffle([...specials,...picked]);hunmin=false;missionPending=false;clearReading();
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
