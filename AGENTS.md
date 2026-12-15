# TRIP 작업 규칙

## Figma 이미지 → GitHub (검증된 방법, 2026-12-15)

- Figma 파일: `fjoerts9WySBvvMDCvXmT0` (놀거야). 먼저 현재 노드 ID와 위치를 확인한다.
- 일반 다운로드 URL, curl, DNS 문제로 반복 시도하지 않는다. 이 환경에서 성공한 방법은 Figma Plugin API의 PNG export → Base64 → GitHub HTML 직접 반영이다.
- Figma 사용 전 figma-use 스킬을 읽고 세션을 생성 또는 유지한다.
- 이미지 한 개씩 내보낸다. 예: `const n=await figma.getNodeByIdAsync('13:82'); if(!n)throw Error('Missing node'); const bytes=await n.exportAsync({format:'PNG',constraint:{type:'WIDTH',value:480}}); return {id:n.id,base64:figma.base64Encode(bytes)};`
- Figma 반환값 제한은 64,000 bytes. 두 로고를 한꺼번에 720px로 반환하면 실패했다. 각각 480px로 반환하면 성공했다. 더 큰 이미지가 필요하면 반환 크기를 확인하고 분할 전송 방식을 검토한다. 임의로 이미지 재생성하거나 스크린샷에서 잘라 쓰지 않는다.
- functions.exec 안에서 Figma 반환 JSON을 파싱하고 Base64를 그대로 GitHub update_file에 넘긴다. 긴 Base64를 대화 출력에 노출하지 않는다.
- TRIP/main/index.html의 기존 `<img class="brand-logo" src="data:image/png;base64,...">`는 헤더, `<div class="footer-brand"><img src="data:image/png;base64,...">`는 하단 로고. 정확한 앵커를 확인하고 src만 교체한다. CSS의 위치, 크기, opacity 등은 요청 없으면 유지한다.
- 현재 로고: 왼쪽 진한 파랑 Figma 13:82 → footer, 오른쪽 밝은 하늘색 13:58 → header. 성공한 커밋: b8a0eb1597b32ae628bb3554f23b9d9028785e63.
- GitHub fetch_file로 최신 SHA와 내용을 가져온 뒤 update_file을 실행하고 다시 fetch_file로 내용 일치를 확인한다. 실제 브라우저 렌더링을 하지 않았다면 했다고 주장하지 않는다.
- 사용자 업로드 사진은 원본 파일을 Base64로 변환하여 기존 assets/stay-photos.js 등 텍스트 기반 이미지 자산 구조를 유지한다. 연결된 파일 도구로 텍스트를 가져와 GitHub에 반영할 수 있다.
- 변경 요청에 포함되지 않은 일정 데이터, 폰트, 정보 위계, 이미지와 레이아웃은 건드리지 않는다.
