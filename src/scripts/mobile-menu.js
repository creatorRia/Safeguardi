/**
 * 모바일 메뉴 (0 ~ 1023px)
 * 설계: docs/sections/mobile-menu.md
 *
 * - 버튼: aria-expanded로 열림 상태를 스크린 리더에 알린다
 * - 열면: 첫 메뉴 링크로 포커스, 헤더 밖 요소는 inert(클릭·포커스 불가), 본문 스크롤 잠금
 * - 닫기: 버튼 / Esc / 메뉴 링크 클릭 / 화면이 1024px 이상으로 넓어질 때
 */

const DESKTOP_QUERY = '(min-width: 1024px)';

export function initMobileMenu() {
  const header = document.querySelector('[data-menu]');
  const toggle = header?.querySelector('[data-menu-toggle]');
  const panel = header?.querySelector('[data-menu-panel]');
  if (!header || !toggle || !panel) return;

  const label = toggle.querySelector('[data-menu-label]');
  const root = document.documentElement;

  // 메뉴가 열린 동안 막을 요소: body의 직계 자식 중 헤더와 스크립트를 뺀 것
  const outside = () =>
    [...document.body.children].filter((el) => el !== header && el.tagName !== 'SCRIPT');

  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';

  function setOpen(open, { returnFocus = true } = {}) {
    toggle.setAttribute('aria-expanded', String(open));
    if (label) label.textContent = open ? '메뉴 닫기' : '메뉴 열기';
    header.classList.toggle('is-open', open);
    root.classList.toggle('has-menu-open', open);
    outside().forEach((el) => {
      el.inert = open;
    });

    if (open) {
      panel.querySelector('a, button')?.focus();
    } else if (returnFocus) {
      toggle.focus();
    }
  }

  toggle.addEventListener('click', () => setOpen(!isOpen()));

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) setOpen(false);
  });

  // 메뉴 링크를 누르면 해당 섹션으로 이동하면서 닫는다 (포커스는 이동한 곳에 둔다)
  panel.addEventListener('click', (event) => {
    if (event.target.closest('a') && isOpen()) setOpen(false, { returnFocus: false });
  });

  // 데스크톱 폭이 되면 모바일 메뉴 상태를 정리한다
  window.matchMedia(DESKTOP_QUERY).addEventListener('change', (event) => {
    if (event.matches && isOpen()) setOpen(false, { returnFocus: false });
  });
}
