/**
 * 스크립트 진입점
 * CSS는 index.html의 <link>로 불러온다 (개발 서버에서도 스타일 없는 화면이 깜빡이지 않게).
 * 기능별 스크립트는 src/scripts/에 두고 여기서 초기화만 한다.
 *
 * 저장된 테마의 첫 적용은 index.html <head>의 인라인 스크립트가 한다
 * (모듈 스크립트는 화면이 그려진 뒤 실행돼서 다크 모드가 깜빡이기 때문).
 * src/scripts/theme.js의 setTheme/getTheme은 헤더의 테마 버튼 작업 때 여기서 연결한다.
 */
