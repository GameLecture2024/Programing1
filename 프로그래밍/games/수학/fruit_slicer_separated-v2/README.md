# 3D Cross-Product Fruit Slicer (file:// 호환 및 기능/데이터 분리 버전)

## 수정 사항
- 브라우저에서 `index.html`을 직접 더블클릭(`file://` 프로토콜)해 열 때 발생하던 ES Module CORS(`net::ERR_FAILED`) 문제를 해결했습니다.
- `cdnjs`와 `jsDelivr` 이중 CDN 폴백을 적용해 외부 라이브러리 로딩 안정성을 높였습니다.

## 실행 방법
1. 압축 해제 후 `index.html` 파일을 크롬/엣지 브라우저로 바로 열거나,
2. VS Code `Live Server` 또는 `python -m http.server 8000`으로 실행하세요.
