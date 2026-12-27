# LotPrice · 랏프라이스

사입 부자재의 원가·마진·판매가를 계산하는 온라인 샵용 웹앱입니다. 외부 라이브러리 없이 `index.html` 하나로 동작합니다.

## 기능

- **계산**: 매입가·물류비·포장재·수수료·부가세를 넣어 순수익과 마진율을 보거나, 목표 마진율로 판매가를 역산
- **시뮬**: 여러 품목을 담아 배송비·할인을 반영한 주문 1건의 순수익 확인
- **목록**: 저장, 검색, 상태 필터, CSV 내보내기, JSON 백업·복원
- **LotLog 연동**: LotLog 주문 품목을 읽기 전용으로 불러오기

## 데이터

- 품목과 설정은 브라우저의 `localStorage`에만 저장됩니다. 가끔 JSON 백업을 받아 두세요.
- LotLog 연동은 설정에서 Supabase URL과 anon(publishable) 키를 직접 넣고 로그인해야 합니다. `service_role`(secret) 키는 쓰지 않으며, 어떤 키도 이 저장소에 커밋하지 마세요.
- 부가세는 매입세액 공제를 뺀 추정치라 실제 세금과 다릅니다.

## 배포

GitHub Pages: Settings → Pages → Deploy from a branch → `main` / `(root)`

| 파일 | 역할 |
| --- | --- |
| `index.html` | 앱 전체 |
| `sw.js` | 한 번 연 뒤 오프라인에서도 열리게 함 |
| `.nojekyll` | GitHub Pages가 파일을 그대로 배포 |
