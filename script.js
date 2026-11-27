/* =====================================================================
   Student Portfolio - script.js
   외부 라이브러리 없이 작성한 순수 JavaScript
   1) 모바일 메뉴 토글
   2) 메뉴 클릭 시 해당 영역으로 이동
   3) 스크롤 위치에 따른 현재 메뉴 표시
   4) 바깥 클릭 / ESC 로 메뉴 닫기
   ===================================================================== */
(function () {
  'use strict';

  var header = document.getElementById('header');
  var nav = document.getElementById('navMenu');
  var navToggle = document.getElementById('navToggle');
  var navLinks = Array.prototype.slice.call(
    document.querySelectorAll('.nav__link')
  );

  /* 각 메뉴가 가리키는 섹션 요소 */
  var sections = navLinks.map(function (link) {
    return document.querySelector(link.getAttribute('href'));
  });

  /* ---------- 1. 모바일 메뉴 토글 ---------- */
  function closeMenu() {
    if (!nav.classList.contains('is-open')) {
      return;
    }
    nav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', '메뉴 열기');
  }

  navToggle.addEventListener('click', function () {
    var isOpen = nav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
  });

  /* ---------- 2. 메뉴 클릭 시 해당 영역으로 이동 ---------- */
  function setActive(activeLink) {
    navLinks.forEach(function (link) {
      link.classList.toggle('is-active', link === activeLink);
    });
  }

  navLinks.forEach(function (link) {
    link.addEventListener('click', function (event) {
      var target = document.querySelector(link.getAttribute('href'));
      if (!target) {
        return;
      }
      event.preventDefault();
      closeMenu();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActive(link);
      /* file:// 환경 등 일부 브라우저에서 replaceState가 예외를 던질 수 있어 보호 */
      if (window.history && window.history.replaceState) {
        try {
          window.history.replaceState(null, '', link.getAttribute('href'));
        } catch (error) {
          /* 주소 표시줄 갱신만 건너뛰고 스크롤 동작은 유지 */
        }
      }
    });
  });

  /* ---------- 3. 스크롤 위치에 따른 현재 메뉴 표시 ---------- */
  function updateActiveOnScroll() {
    var offset = (header ? header.offsetHeight : 0) + 1;
    var currentIndex = 0;

    for (var i = 0; i < sections.length; i++) {
      if (!sections[i]) {
        continue;
      }
      if (sections[i].getBoundingClientRect().top - offset <= 0) {
        currentIndex = i;
      }
    }

    /* 페이지 맨 아래에 도달하면 마지막 섹션을 활성화 */
    var scrolledToBottom =
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 2;
    if (scrolledToBottom) {
      currentIndex = sections.length - 1;
    }

    setActive(navLinks[currentIndex]);
  }

  var ticking = false;
  window.addEventListener(
    'scroll',
    function () {
      if (ticking) {
        return;
      }
      ticking = true;
      window.requestAnimationFrame(function () {
        updateActiveOnScroll();
        ticking = false;
      });
    },
    { passive: true }
  );

  window.addEventListener('resize', updateActiveOnScroll);

  /* ---------- 4. 바깥 클릭 / ESC 로 메뉴 닫기 ---------- */
  document.addEventListener('click', function (event) {
    if (!nav.classList.contains('is-open')) {
      return;
    }
    if (nav.contains(event.target) || navToggle.contains(event.target)) {
      return;
    }
    closeMenu();
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      closeMenu();
    }
  });

  /* ---------- 5. 문의 양식 (백엔드 없이 메일 앱과 연결) ---------- */
  var contactForm = document.getElementById('contactForm');
  var formStatus = document.getElementById('formStatus');

  if (contactForm && formStatus) {
    var CONTACT_EMAIL = 'junyoung.no@example.com';
    var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();

      var nameField = contactForm.elements.namedItem('name');
      var emailField = contactForm.elements.namedItem('email');
      var messageField = contactForm.elements.namedItem('message');

      var name = nameField ? nameField.value.trim() : '';
      var email = emailField ? emailField.value.trim() : '';
      var message = messageField ? messageField.value.trim() : '';

      formStatus.className = 'form__status';
      formStatus.textContent = '';

      if (!name) {
        formStatus.textContent = '이름을 입력해 주세요.';
        formStatus.classList.add('is-error');
        nameField.focus();
        return;
      }

      if (!EMAIL_PATTERN.test(email)) {
        formStatus.textContent = '올바른 이메일 주소를 입력해 주세요.';
        formStatus.classList.add('is-error');
        emailField.focus();
        return;
      }

      if (message.length < 10) {
        formStatus.textContent = '문의 내용을 10자 이상 입력해 주세요.';
        formStatus.classList.add('is-error');
        messageField.focus();
        return;
      }

      var subject = '[포트폴리오 문의] ' + name;
      var body = '이름: ' + name + '\n이메일: ' + email + '\n\n' + message;
      var mailto =
        'mailto:' +
        CONTACT_EMAIL +
        '?subject=' +
        encodeURIComponent(subject) +
        '&body=' +
        encodeURIComponent(body);

      window.location.href = mailto;
      formStatus.textContent = '메일 앱이 열리면 내용을 확인하고 전송해 주세요.';
      formStatus.classList.add('is-success');
      contactForm.reset();
    });
  }

  /* 초기 상태 반영 */
  updateActiveOnScroll();
})();
