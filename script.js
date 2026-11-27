/* =========================================================
   노준영 · 청춘과 낭만
   1) 인물 사진이 있으면 보여 주고, 없으면 창문 일러스트를 남긴다
   2) 스크롤 위치에 따라 메뉴 활성 표시를 바꾼다
   ========================================================= */
(function () {
  'use strict';

  /* ---------- 1. 인물 사진 ---------- */
  var portrait = document.querySelector('.portrait');
  var portraitImg = document.querySelector('.portrait__img');

  if (portrait && portraitImg) {
    var showPhoto = function () {
      portrait.classList.add('is-loaded');
    };

    if (portraitImg.complete && portraitImg.naturalWidth > 0) {
      showPhoto();
    } else {
      portraitImg.addEventListener('load', showPhoto);
      portraitImg.addEventListener('error', function () {
        /* 사진이 없으면 is-loaded를 붙이지 않아 창문 일러스트가 그대로 보인다 */
        portrait.classList.remove('is-loaded');
      });
    }
  }

  /* ---------- 2. 메뉴 활성 표시 ---------- */
  var links = Array.prototype.slice.call(document.querySelectorAll('.menu__link'));
  var targets = links.map(function (link) {
    var href = link.getAttribute('href');
    return href && href.charAt(0) === '#' ? document.querySelector(href) : null;
  });

  var setActive = function (index) {
    links.forEach(function (link, i) {
      var isActive = i === index;
      link.classList.toggle('is-active', isActive);

      if (isActive) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) {
          return;
        }

        var index = targets.indexOf(entry.target);
        if (index !== -1) {
          setActive(index);
        }
      });
    }, { rootMargin: '-45% 0px -45% 0px', threshold: 0 });

    targets.forEach(function (target) {
      if (target) {
        observer.observe(target);
      }
    });
  }

  /* ---------- 3. 메뉴를 눌렀을 때 즉시 반영 ---------- */
  links.forEach(function (link, index) {
    link.addEventListener('click', function () {
      setActive(index);
    });
  });
})();
