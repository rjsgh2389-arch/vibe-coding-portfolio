(function () {
  'use strict';

  var i18n = {
    ko: {
      demoBadge: 'Portfolio Demo — 코알누 솔루션 데모 사이트',
      logoTagline: '물류비 절감 전문, 코알누 솔루션(주)',
      navAbout: '회사소개',
      navPhilosophy: '이념',
      navVision: '비전',
      navContact: '연락처',
      navDirections: '오시는 길',
      navServices: '서비스영역',
      navReviews: '고객후기',
      navAchievements: '성과',
      navInquiry: '견적문의',
      heroSubtitle: 'Smart Logistics, Smart Savings',
      heroDesc: '물류비를 줄이는 가장 현명한 선택, 코알누 솔루션입니다.',
      svcOcean: '해상운송',
      svcAir: '항공운송',
      svcInland: '내륙운송',
      svcCustoms: '통관대행',
      svcEyebrow: 'WHAT WE DO',
      svcTitle: "KOALNU'S SERVICE",
      svcDesc: '코알누 솔루션은 고객님의 물류프로세스를 진단하여 원가절감 및 업무개선을 통해 물류 최적화를 실현해 드립니다.',
      svcOceanSummary: '전세계 파트너 네트워크를 통해 고객에게 딱 맞는 수출입 물류 경로와 운임을 찾아드립니다.',
      svcAirSummary: '다년간의 노하우를 바탕으로 긴급 항공화물의 신속·안전 운송 서비스를 제공합니다.',
      svcInlandSummary: '화물 형태와 조건에 맞는 적합한 운송 방법으로 신속·정확한 내륙운송을 제공합니다.',
      svcCustomsSummary: '전문 관세사를 통해 신속하고 정확한 수출입통관 서비스를 제공합니다.',
      svcOceanD1: 'FCL/LCL 컨테이너 맞춤 스케줄 및 선사 선정',
      svcOceanD2: 'DRY, RF, FR, OT 등 SPECIAL 컨테이너 서비스',
      svcOceanD3: '실시간 화물 트래킹 및 FREE TIME 확보',
      svcOceanD4: '소량 화물 LCL 콘솔 서비스',
      svcAirD1: '24시간 365일 대응 체계',
      svcAirD2: '항공사와의 긴밀한 관계를 통한 가격 경쟁력',
      svcAirD3: '지속적인 TRACKING SERVICE 풀가동',
      svcAirD4: '긴급 화물 신속·정확·안전 운송',
      svcInlandD1: '카고트럭(1톤~25톤) 화물별 적합 트럭 컨설팅',
      svcInlandD2: '콘솔트럭 및 트레일러 내륙운송',
      svcInlandD3: '평판, 로우베드, 덤프, 저상샷시 트레일러',
      svcInlandD4: '중량물·위험물·BULK 화물 전문 운송',
      svcCustomsD1: 'HS CODE 선별 및 관세율 확인 대행',
      svcCustomsD2: '관세 환급 서비스 및 FTA 상담',
      svcCustomsD3: '세관검사 시 신속·유연한 통관처리',
      svcCustomsD4: '식품·식물·축산·동물·수산물 검역 대행',
      reviewsEyebrow: 'CLIENT VOICES',
      reviewsTitle: '고객이 말하는 물류비 절감',
      reviewsDesc: '실제 고객사가 체감한 물류비 절감 사례입니다. 코알누 솔루션과 함께한 변화를 확인해 보세요.',
      review1Savings: '통관 리드타임 5일 → 2일',
      review1Quote: '"FTA 활용과 HS CODE 재분류로 관세 부담이 크게 줄었습니다. 통관 대기 시간도 절반 이하로 단축되어 재고 회전율이 눈에 띄게 개선됐어요."',
      review1Company: '수입 식품 유통 A사',
      review1Role: '물류팀 과장',
      review2Savings: 'FCL 해상운임 18% 절감',
      review2Quote: '"항로별 최적 선사 매칭 덕분에 운임 협상이 수월해졌습니다. 동일 물량 기준으로 연간 물류비가 18% 이상 절감됐습니다."',
      review2Company: '제조 수출 B사',
      review2Role: '구매팀 팀장',
      review3Savings: '월 240만원 절감',
      review3Quote: '"소량 화물을 LCL 콘솔로 전환하고 내륙 운송 경로를 최적화한 결과, 월 평균 240만원의 물류비를 절감할 수 있었습니다."',
      review3Company: '이커머스 C사',
      review3Role: '운영 담당자',
      review4Savings: '항공운임 12% 절감',
      review4Quote: '"긴급 항공 화물의 스페이스 확보와 운임 협상을 동시에 해결해 주셔서, 납기 지연 없이 비용까지 줄일 수 있었습니다."',
      review4Company: '전자부품 수입 D사',
      review4Role: '수입관리 대리',
      achievementsEyebrow: 'OUR RESULTS',
      achievementsTitle: '코알누 솔루션이 만든 성과',
      achievementsDesc: '데이터로 증명하는 물류 혁신. 코알누 솔루션은 고객의 물류비 절감을 최우선 목표로 합니다.',
      statSavings: '고객 평균 물류비 절감률',
      statConsulting: '물류 컨설팅 수행 건수',
      statPartners: '글로벌 파트너 지역',
      statCustoms: '통관 리드타임 평균 단축',
      highlight1Title: '물류 프로세스 진단 & 원가 절감',
      highlight1Text: '코알누 솔루션은 고객사의 현재 물류 프로세스를 정밀 진단합니다. 운임 구조, 통관 절차, 내륙 운송 경로를 분석하여 불필요한 비용을 제거하고, 평균 15%의 물류비 절감을 실현합니다.',
      highlight2Title: '운임 협상 & 최적 루트 설계',
      highlight2Text: '80여 개 글로벌 파트너 네트워크를 기반으로 항로별 최적 선사를 매칭합니다. FCL·LCL·항공 화물 모두에서 경쟁력 있는 운임을 확보하여 고객 맞춤 물류 루트를 설계합니다.',
      highlight3Title: '통관 최적화 & 리드타임 단축',
      highlight3Text: 'HS CODE 정밀 분류, FTA 활용, 검역 대행을 원스톱으로 제공합니다. 통관 리드타임을 평균 2일 단축하여 고객의 재고 비용과 기회 비용을 함께 줄여 드립니다.',
      aboutTitle: '물류비 절감 전문 파트너',
      aboutDesc: '코알누 솔루션은 고객사의 상황에 가장 적합한 맞춤 물류 솔루션을 제공하는 컨설팅 기반 물류 기업입니다.',
      philosophyTitle: '이념',
      philosophyText: '고객의 물류비 절감을 최우선으로 생각합니다. 데이터 기반 진단과 실행력으로 실질적인 성과를 만들어 냅니다.',
      visionTitle: '비전',
      visionText: '물류 동반자로서 고객과 함께 성장합니다. 80여 개 글로벌 네트워크로 토탈물류 서비스를 제공합니다.',
      locationsTitle: '코알누 솔루션(주)',
      locationsSubtitle: '해상/항공/내륙운송 + 통관/검역대행 + 포장/보관 토탈물류서비스',
      busanOffice: '코알누 솔루션(주) 부산본사',
      seoulOffice: '코알누 솔루션(주) 서울지사',
      smsInquiry: '문자문의',
      contactTitle: '온라인 문의하기',
      formCompany: '업체명',
      formName: '담당자',
      formEmail: '이메일',
      formPhone: '연락처',
      formMessage: '내용',
      formCompanyPh: '업체명을 입력해주세요.',
      formNamePh: '담당자 성함을 입력해주세요.',
      formEmailPh: '담당자 이메일을 입력해주세요.',
      formPhonePh: '연락처를 입력해주세요.',
      formMessagePh: '내용을 입력해주세요.',
      formSubmit: '문의하기',
      demoNotice: '데모 버전 — 실제 문의는 info@koalnu-solution.co.kr 로 연락해 주세요.',
      footerCEO: '대표 : 김도윤, 이서연',
      footerBiz: '사업자등록번호 : 123-45-67890',
      footerBusan: '부산본사',
      footerSeoul: '서울지사',
      footerTerms: '이용약관',
      footerPrivacy: '개인정보처리방침',
      searchPh: '섹션 검색...',
      successTitle: '문의가 접수되었습니다',
      successBody: '데모 버전입니다. 실제 문의는 info@koalnu-solution.co.kr 로 연락해 주세요.',
      termsTitle: '이용약관',
      termsBody: '본 사이트는 코알누 솔루션 포트폴리오 데모 버전입니다.',
      privacyTitle: '개인정보처리방침',
      privacyBody: '본 데모 사이트에서는 개인정보를 수집하거나 저장하지 않습니다.',
      errRequired: '필수 입력 항목입니다.',
      errEmail: '올바른 이메일 형식을 입력해주세요.',
      errPhone: '올바른 연락처를 입력해주세요.'
    },
    en: {
      demoBadge: 'Portfolio Demo — Koalnu Solution',
      logoTagline: 'Logistics Cost Reduction Expert, Koalnu Solution',
      navAbout: 'About',
      navPhilosophy: 'Philosophy',
      navVision: 'Vision',
      navContact: 'Contact',
      navDirections: 'Directions',
      navServices: 'Services',
      navReviews: 'Reviews',
      navAchievements: 'Results',
      navInquiry: 'Inquiry',
      heroSubtitle: 'Smart Logistics, Smart Savings',
      heroDesc: 'The smartest choice to reduce logistics costs — Koalnu Solution.',
      svcOcean: 'Ocean Freight',
      svcAir: 'Air Freight',
      svcInland: 'Inland Transport',
      svcCustoms: 'Customs',
      svcEyebrow: 'WHAT WE DO',
      svcTitle: "KOALNU'S SERVICE",
      svcDesc: 'Koalnu Solution diagnoses your logistics process and optimizes through cost reduction and process improvement.',
      svcOceanSummary: 'We find the right import/export logistics path and freight rates through our global partner network.',
      svcAirSummary: 'We provide fast and safe air freight based on years of expertise.',
      svcInlandSummary: 'We provide fast and accurate inland transport tailored to cargo types and conditions.',
      svcCustomsSummary: 'We provide fast and accurate customs clearance through expert customs brokers.',
      svcOceanD1: 'FCL/LCL container scheduling and carrier selection',
      svcOceanD2: 'DRY, RF, FR, OT SPECIAL container services',
      svcOceanD3: 'Real-time cargo tracking and FREE TIME securing',
      svcOceanD4: 'LCL consolidation for small shipments',
      svcAirD1: '24/7/365 response system',
      svcAirD2: 'Competitive pricing through airline partnerships',
      svcAirD3: 'Continuous TRACKING SERVICE',
      svcAirD4: 'Fast, accurate, safe urgent cargo transport',
      svcInlandD1: 'Cargo truck (1-25 ton) consulting',
      svcInlandD2: 'Consolidation truck and trailer transport',
      svcInlandD3: 'Flatbed, lowbed, dump, low-side trailer',
      svcInlandD4: 'Heavy, dangerous, BULK cargo transport',
      svcCustomsD1: 'HS CODE classification and duty rate verification',
      svcCustomsD2: 'Duty refund and FTA consultation',
      svcCustomsD3: 'Fast, flexible customs processing during inspection',
      svcCustomsD4: 'Food, plant, livestock, animal, fishery quarantine',
      reviewsEyebrow: 'CLIENT VOICES',
      reviewsTitle: 'What Clients Say About Cost Savings',
      reviewsDesc: 'Real logistics cost reduction cases from our clients. See the difference Koalnu Solution makes.',
      review1Savings: 'Customs lead time 5 days → 2 days',
      review1Quote: '"FTA utilization and HS CODE reclassification significantly reduced our duty burden. Customs wait time was cut in half, improving inventory turnover."',
      review1Company: 'Food Import Company A',
      review1Role: 'Logistics Manager',
      review2Savings: 'FCL ocean freight 18% reduction',
      review2Quote: '"Optimal carrier matching by route made freight negotiation much easier. We saved over 18% on annual logistics costs for the same volume."',
      review2Company: 'Manufacturing Export B',
      review2Role: 'Procurement Team Lead',
      review3Savings: '2.4M KRW/month saved',
      review3Quote: '"Switching to LCL consolidation and optimizing inland routes saved us an average of 2.4 million KRW per month."',
      review3Company: 'E-commerce Company C',
      review3Role: 'Operations Manager',
      review4Savings: 'Air freight 12% reduction',
      review4Quote: '"They secured urgent air cargo space and negotiated rates simultaneously — no delivery delays and lower costs."',
      review4Company: 'Electronics Import D',
      review4Role: 'Import Coordinator',
      achievementsEyebrow: 'OUR RESULTS',
      achievementsTitle: 'Results by Koalnu Solution',
      achievementsDesc: 'Logistics innovation backed by data. Koalnu Solution prioritizes your logistics cost reduction.',
      statSavings: 'Avg. logistics cost reduction',
      statConsulting: 'Consulting projects completed',
      statPartners: 'Global partner regions',
      statCustoms: 'Avg. customs lead time reduction',
      highlight1Title: 'Process Diagnosis & Cost Reduction',
      highlight1Text: 'Koalnu Solution precisely diagnoses your current logistics process. We analyze freight structure, customs procedures, and inland routes to eliminate unnecessary costs, achieving an average 15% reduction.',
      highlight2Title: 'Freight Negotiation & Route Design',
      highlight2Text: 'Based on 80+ global partner networks, we match optimal carriers by route. We secure competitive rates for FCL, LCL, and air cargo to design customized logistics routes.',
      highlight3Title: 'Customs Optimization & Lead Time',
      highlight3Text: 'We provide one-stop HS CODE classification, FTA utilization, and quarantine services. Average 2-day customs lead time reduction lowers inventory and opportunity costs.',
      aboutTitle: 'Logistics Cost Reduction Partner',
      aboutDesc: 'Koalnu Solution is a consulting-based logistics company providing customized solutions for each client.',
      philosophyTitle: 'Philosophy',
      philosophyText: 'Customer logistics cost reduction comes first. We deliver real results through data-driven diagnosis and execution.',
      visionTitle: 'Vision',
      visionText: 'We grow together as a logistics partner. Total logistics through 80+ global networks.',
      locationsTitle: 'Koalnu Solution Co., Ltd.',
      locationsSubtitle: 'Ocean/Air/Inland + Customs/Quarantine + Packing/Storage Total Logistics',
      busanOffice: 'Koalnu Solution Busan HQ',
      seoulOffice: 'Koalnu Solution Seoul Office',
      smsInquiry: 'SMS Inquiry',
      contactTitle: 'Online Inquiry',
      formCompany: 'Company',
      formName: 'Contact Person',
      formEmail: 'Email',
      formPhone: 'Phone',
      formMessage: 'Message',
      formCompanyPh: 'Enter company name',
      formNamePh: 'Enter contact name',
      formEmailPh: 'Enter email address',
      formPhonePh: 'Enter phone number',
      formMessagePh: 'Enter your message',
      formSubmit: 'Submit Inquiry',
      demoNotice: 'Demo version — For real inquiries, contact info@koalnu-solution.co.kr',
      footerCEO: 'CEO: Kim Do-yoon, Lee Seo-yeon',
      footerBiz: 'Business Registration: 123-45-67890',
      footerBusan: 'Busan HQ',
      footerSeoul: 'Seoul Office',
      footerTerms: 'Terms of Service',
      footerPrivacy: 'Privacy Policy',
      searchPh: 'Search sections...',
      successTitle: 'Inquiry Submitted',
      successBody: 'This is a demo. For real inquiries, contact info@koalnu-solution.co.kr',
      termsTitle: 'Terms of Service',
      termsBody: 'This is a Koalnu Solution portfolio demo site.',
      privacyTitle: 'Privacy Policy',
      privacyBody: 'This demo site does not collect or store personal information.',
      errRequired: 'This field is required.',
      errEmail: 'Please enter a valid email address.',
      errPhone: 'Please enter a valid phone number.'
    }
  };

  var currentLang = 'ko';

  var sections = [
    { id: 'hero', label: { ko: '홈', en: 'Home' } },
    { id: 'reviews', label: { ko: '고객후기', en: 'Reviews' } },
    { id: 'achievements', label: { ko: '성과', en: 'Results' } },
    { id: 'about', label: { ko: '회사소개', en: 'About' } },
    { id: 'services', label: { ko: '서비스영역', en: 'Services' } },
    { id: 'locations', label: { ko: '연락처', en: 'Contact' } },
    { id: 'contact', label: { ko: '견적문의', en: 'Inquiry' } }
  ];

  function $(selector) {
    return document.querySelector(selector);
  }

  function $$(selector) {
    return document.querySelectorAll(selector);
  }

  function setLanguage(lang) {
    currentLang = lang;
    var dict = i18n[lang];
    var langLabel = $('#langLabel');
    if (langLabel) langLabel.textContent = lang === 'ko' ? 'KOR' : 'ENG';

    $$('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });

    $$('[data-i18n-placeholder]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-placeholder');
      if (dict[key]) el.placeholder = dict[key];
    });
  }

  function initHeader() {
    var header = $('#header');
    window.addEventListener('scroll', function () {
      if (window.scrollY > 50) {
        header.classList.add('header--scrolled');
      } else {
        header.classList.remove('header--scrolled');
      }
    });
  }

  function initMobileMenu() {
    var hamburger = $('#hamburger');
    var nav = $('#nav');
    var overlay = $('#navOverlay');
    var navLinks = $$('.nav__link, .nav__sub a');

    function closeMenu() {
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
      nav.classList.remove('open');
      overlay.classList.remove('active');
      document.body.style.overflow = '';
    }

    function openMenu() {
      hamburger.classList.add('active');
      hamburger.setAttribute('aria-expanded', 'true');
      nav.classList.add('open');
      overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    }

    hamburger.addEventListener('click', function () {
      if (nav.classList.contains('open')) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    overlay.addEventListener('click', closeMenu);

    navLinks.forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });

    var aboutItem = $('.nav__item--has-sub');
    if (aboutItem) {
      var aboutLink = aboutItem.querySelector('.nav__link');
      aboutLink.addEventListener('click', function (e) {
        if (window.innerWidth <= 768) {
          e.preventDefault();
          aboutItem.classList.toggle('open');
        }
      });
    }
  }

  function initSmoothScroll() {
    $$('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        var targetId = this.getAttribute('href');
        if (targetId === '#') return;
        var target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          var headerOffset = 100;
          var top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
          window.scrollTo({ top: top, behavior: 'smooth' });
        }
      });
    });
  }

  function initActiveNav() {
    var navLinks = $$('.nav__link');
    var sectionIds = ['hero', 'reviews', 'achievements', 'about', 'services', 'locations', 'contact'];

    if (!('IntersectionObserver' in window)) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var id = entry.target.id;
          navLinks.forEach(function (link) {
            link.classList.remove('active');
            var href = link.getAttribute('href');
            if (href === '#' + id ||
                (id === 'philosophy' && href === '#about') ||
                (id === 'vision' && href === '#about') ||
                (id === 'locations' && (href === '#about' || href === '#locations'))) {
              link.classList.add('active');
            }
          });
        }
      });
    }, { rootMargin: '-30% 0px -60% 0px' });

    sectionIds.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) observer.observe(el);
    });
  }

  function initServiceAccordion() {
    $$('.service-card__toggle').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var card = this.closest('.service-card');
        var isOpen = card.classList.contains('open');
        $$('.service-card').forEach(function (c) {
          c.classList.remove('open');
          c.querySelector('.service-card__toggle').setAttribute('aria-expanded', 'false');
        });
        if (!isOpen) {
          card.classList.add('open');
          this.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  function initReveal() {
    var reveals = $$('.reveal');
    if (!('IntersectionObserver' in window)) {
      reveals.forEach(function (el) { el.classList.add('visible'); });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05, rootMargin: '0px 0px 0px 0px' });

    reveals.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        el.classList.add('visible');
      } else {
        observer.observe(el);
      }
    });
  }

  function initContactForm() {
    var form = $('#contactForm');
    if (!form) return;

    var fields = {
      company: { el: $('#company'), error: $('#companyError') },
      name: { el: $('#name'), error: $('#nameError') },
      email: { el: $('#email'), error: $('#emailError') },
      phone: { el: $('#phone'), error: $('#phoneError') },
      message: { el: $('#message'), error: $('#messageError') }
    };

    function validate() {
      var valid = true;
      var dict = i18n[currentLang];

      Object.keys(fields).forEach(function (key) {
        var field = fields[key];
        var value = field.el.value.trim();
        field.el.classList.remove('error');
        field.error.textContent = '';

        if (!value) {
          field.el.classList.add('error');
          field.error.textContent = dict.errRequired;
          valid = false;
          return;
        }

        if (key === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          field.el.classList.add('error');
          field.error.textContent = dict.errEmail;
          valid = false;
        }

        if (key === 'phone' && !/^[\d\-+() ]{8,}$/.test(value)) {
          field.el.classList.add('error');
          field.error.textContent = dict.errPhone;
          valid = false;
        }
      });

      return valid;
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validate()) return;

      var dict = i18n[currentLang];
      openModal(dict.successTitle, dict.successBody, true);
      form.reset();
    });
  }

  function initLangToggle() {
    var toggle = $('#langToggle');
    if (!toggle) return;
    toggle.addEventListener('click', function () {
      setLanguage(currentLang === 'ko' ? 'en' : 'ko');
    });
  }

  function initFab() {
    var fab = $('#fab');
    var fabToggle = $('#fabToggle');
    var fabSearch = $('#fabSearch');
    var fabEmail = $('#fabEmail');
    var fabMap = $('#fabMap');

    fabToggle.addEventListener('click', function () {
      fab.classList.toggle('open');
    });

    fabSearch.addEventListener('click', function () {
      fab.classList.remove('open');
      var panel = $('#searchPanel');
      panel.hidden = false;
      $('#searchInput').focus();
    });

    fabEmail.addEventListener('click', function () {
      fab.classList.remove('open');
      scrollToSection('#contact');
    });

    fabMap.addEventListener('click', function () {
      fab.classList.remove('open');
      scrollToSection('#locations');
    });

    document.addEventListener('click', function (e) {
      if (!fab.contains(e.target)) fab.classList.remove('open');
    });
  }

  function scrollToSection(selector) {
    var target = document.querySelector(selector);
    if (target) {
      var top = target.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: top, behavior: 'smooth' });
    }
  }

  function initSearch() {
    var panel = $('#searchPanel');
    var input = $('#searchInput');
    var results = $('#searchResults');
    var closeBtn = $('#searchClose');

    function renderResults(query) {
      results.innerHTML = '';
      if (!query) return;

      var q = query.toLowerCase();
      var matches = sections.filter(function (s) {
        return s.label[currentLang].toLowerCase().includes(q) || s.id.includes(q);
      });

      matches.forEach(function (s) {
        var li = document.createElement('li');
        var a = document.createElement('a');
        a.href = '#' + s.id;
        a.textContent = s.label[currentLang];
        a.addEventListener('click', function () {
          panel.hidden = true;
          input.value = '';
          results.innerHTML = '';
        });
        li.appendChild(a);
        results.appendChild(li);
      });

      if (matches.length === 0) {
        var li = document.createElement('li');
        li.innerHTML = '<span style="padding:10px 16px;display:block;color:#94a3b8;font-size:14px;">No results</span>';
        results.appendChild(li);
      }
    }

    input.addEventListener('input', function () {
      renderResults(this.value);
    });

    closeBtn.addEventListener('click', function () {
      panel.hidden = true;
      input.value = '';
      results.innerHTML = '';
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !panel.hidden) {
        panel.hidden = true;
        input.value = '';
        results.innerHTML = '';
      }
    });
  }

  function openModal(title, body, isSuccess) {
    var modal = $('#modal');
    var modalTitle = $('#modalTitle');
    var modalBody = $('#modalBody');

    modalTitle.textContent = title;
    modalBody.textContent = body;
    modalBody.className = 'modal__body' + (isSuccess ? ' success' : '');
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    var modal = $('#modal');
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  function initModal() {
    var modal = $('#modal');
    var backdrop = $('#modalBackdrop');
    var closeBtn = $('#modalClose');

    backdrop.addEventListener('click', closeModal);
    closeBtn.addEventListener('click', closeModal);

    $$('[data-modal]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var type = this.getAttribute('data-modal');
        var dict = i18n[currentLang];
        if (type === 'terms') {
          openModal(dict.termsTitle, dict.termsBody);
        } else if (type === 'privacy') {
          openModal(dict.privacyTitle, dict.privacyBody);
        }
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !modal.hidden) closeModal();
    });
  }

  function init() {
    setLanguage('ko');
    initHeader();
    initMobileMenu();
    initSmoothScroll();
    initActiveNav();
    initServiceAccordion();
    initReveal();
    initContactForm();
    initLangToggle();
    initFab();
    initSearch();
    initModal();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
