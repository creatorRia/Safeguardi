/**
 * 상단 배너 닫기
 * - 닫으면 배너를 숨기고, 같은 탭에서 다시 열 때까지(sessionStorage) 숨긴 상태를 기억한다
 * - 닫기 버튼이 사라지면 포커스가 갈 곳을 잃으므로 헤더 로고로 옮긴다
 */

const STORAGE_KEY = 'safeguardi-announcement-closed';

export function initAnnouncement() {
  const banner = document.querySelector('[data-announcement]');
  const close = banner?.querySelector('[data-announcement-close]');
  if (!banner || !close) return;

  try {
    if (sessionStorage.getItem(STORAGE_KEY) === '1') banner.hidden = true;
  } catch {
    /* 저장소를 못 쓰면 매번 보여 준다 */
  }

  close.addEventListener('click', () => {
    banner.hidden = true;
    try {
      sessionStorage.setItem(STORAGE_KEY, '1');
    } catch {
      /* 무시 */
    }
    document.querySelector('[data-focus-after-banner]')?.focus();
  });
}
