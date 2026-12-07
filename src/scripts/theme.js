/**
 * 테마 상태 관리
 * - CSS는 <html data-theme="light|dark">와 prefers-color-scheme만 본다 (src/styles/tokens.css).
 * - 이 파일은 사용자가 직접 고른 테마를 localStorage에 저장하고 data-theme에 반영한다.
 * - 고른 적이 없으면 data-theme을 붙이지 않는다 → OS 설정을 그대로 따른다.
 *
 * 테마 전환 버튼 UI는 시안 확인 후 헤더 작업 때 연결한다.
 */

const STORAGE_KEY = 'safeguardi-theme';
const THEMES = ['light', 'dark'];

function readSaved() {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return THEMES.includes(value) ? value : null;
  } catch {
    // 사생활 보호 모드 등에서 localStorage 접근이 막힐 수 있다
    return null;
  }
}

/** 지금 화면에 실제로 적용된 테마 */
export function getTheme() {
  const forced = document.documentElement.dataset.theme;
  if (THEMES.includes(forced)) return forced;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

/** 테마를 강제로 지정하고 저장한다. null이면 OS 설정으로 되돌린다. */
export function setTheme(theme) {
  const root = document.documentElement;
  try {
    if (THEMES.includes(theme)) {
      root.dataset.theme = theme;
      localStorage.setItem(STORAGE_KEY, theme);
    } else {
      delete root.dataset.theme;
      localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    /* 저장 실패해도 화면 전환은 유지 */
  }
}

/** 저장된 테마 (없으면 null). 처음 적용은 index.html <head>의 인라인 스크립트가 맡는다. */
export function getSavedTheme() {
  return readSaved();
}
