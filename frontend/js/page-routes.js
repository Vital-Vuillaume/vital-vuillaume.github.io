(function () {
  'use strict';

  function getHistoryState() {
    return window.history.state && typeof window.history.state === 'object'
      ? window.history.state
      : {};
  }

  function mergeHistoryState(extraState) {
    return { ...getHistoryState(), ...(extraState || {}) };
  }

  function saveScrollPosition(scrollKey = 'pageScrollY') {
    const position = Math.max(0, window.scrollY);
    window.history.replaceState(
      mergeHistoryState({ [scrollKey]: position }),
      '',
      window.location.href
    );
    return position;
  }

  function getScrollPosition(scrollKey = 'pageScrollY', fallback = 0) {
    const position = Number(getHistoryState()[scrollKey]);
    return Number.isFinite(position) && position >= 0
      ? position
      : Math.max(0, fallback);
  }

  function scrollToPosition(position) {
    const safePosition = Math.max(0, Number(position) || 0);
    window.requestAnimationFrame(() => {
      window.scrollTo({ top: safePosition, behavior: 'instant' });
    });
  }

  function pushUrl(url, extraState) {
    window.history.pushState(mergeHistoryState(extraState), '', url);
  }

  function replaceUrl(url, extraState) {
    window.history.replaceState(mergeHistoryState(extraState), '', url);
  }

  function openView(url, scrollKey = 'pageScrollY', extraState) {
    const position = saveScrollPosition(scrollKey);
    pushUrl(url, { [scrollKey]: position, ...(extraState || {}) });
  }

  function closeView(url, scrollKey = 'pageScrollY', fallback = 0) {
    const position = getScrollPosition(scrollKey, fallback);
    pushUrl(url, { [scrollKey]: position });
    scrollToPosition(position);
  }

  window.VitaLoadPageRoutes = {
    getHistoryState,
    mergeHistoryState,
    saveScrollPosition,
    getScrollPosition,
    scrollToPosition,
    pushUrl,
    replaceUrl,
    openView,
    closeView
  };
}());
