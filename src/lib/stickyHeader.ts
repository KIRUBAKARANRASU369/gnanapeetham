let keepStickyOnNextRoute = false;

export function setKeepStickyOnNextRoute(value: boolean): void {
  keepStickyOnNextRoute = value;
}

export function shouldKeepStickyOnRoute(): boolean {
  return keepStickyOnNextRoute;
}

export function getUtilityBarHeight(): number {
  if (typeof document === 'undefined') return 0;
  const utilityBar = document.querySelector<HTMLElement>('[data-utility-bar]');
  return utilityBar ? Math.round(utilityBar.getBoundingClientRect().height) : 0;
}

export function getStickyScrollTarget(): number {
  if (typeof document === 'undefined') return 0;
  const utilityBar = document.querySelector<HTMLElement>('[data-utility-bar]');
  const ticker = document.querySelector<HTMLElement>('[data-announcement-ticker]');
  const utilityHeight = utilityBar ? utilityBar.getBoundingClientRect().height : 0;
  const tickerHeight = ticker ? ticker.getBoundingClientRect().height : 0;
  return Math.round(utilityHeight + tickerHeight);
}
