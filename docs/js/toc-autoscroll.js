(function () {
  function getWrapper() {
    return document.querySelector('.table-of-contents__wrapper');
  }

  function scrollActiveIntoView() {
    var wrapper = getWrapper();
    if (!wrapper) return;
    var active = wrapper.querySelector('.table-of-contents__link--active');
    if (!active) return;
    active.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
  }

  var pending = false;
  function scheduleScroll() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(function () {
      pending = false;
      scrollActiveIntoView();
    });
  }

  function initObserver() {
    var observer = new MutationObserver(function (mutations) {
      for (var i = 0; i < mutations.length; i += 1) {
        var m = mutations[i];
        if (
          m.type === 'attributes' &&
          m.attributeName === 'class' &&
          m.target &&
          m.target.classList &&
          m.target.classList.contains('table-of-contents__link')
        ) {
          scheduleScroll();
          break;
        }
      }
    });

    observer.observe(document.body, {
      subtree: true,
      attributes: true,
      attributeFilter: ['class'],
    });
  }

  function init() {
    scheduleScroll();
    initObserver();
    window.addEventListener('hashchange', scheduleScroll);
    window.addEventListener('scroll', scheduleScroll, { passive: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

