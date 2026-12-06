(() => {
  'use strict';

  const offerDateEl = document.getElementById('offer-date');
  const now = new Date();
  if (offerDateEl) {
    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const year = String(now.getFullYear()).slice(-2);
    offerDateEl.textContent = `${day}/${month}/${year}`;
    offerDateEl.setAttribute('datetime', now.toISOString().slice(0, 10));
  }

  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  if (menuToggle && mobileNav) {
    const closeMenu = () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      mobileNav.hidden = true;
    };

    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!expanded));
      mobileNav.hidden = expanded;
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });
  }

  const videoContainer = document.getElementById('video-player');
  const playBtn = document.getElementById('video-play-btn');

  if (videoContainer && playBtn) {
    const videoId = videoContainer.dataset.youtubeId || 'Ygfz00F5_Vc';

    const mountIframe = () => {
      const params = new URLSearchParams({
        autoplay: '1',
        rel: '0',
        playsinline: '1',
        modestbranding: '1'
      });

      if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
        params.set('origin', window.location.origin);
      }

      const iframe = document.createElement('iframe');
      iframe.src = `https://www.youtube.com/embed/${videoId}?${params.toString()}`;
      iframe.title = 'Apresentação do Curso "IA" O Novo Ouro da Internet — Preguiça Artificial';
      iframe.width = '1280';
      iframe.height = '720';
      iframe.loading = 'eager';
      iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
      iframe.setAttribute(
        'allow',
        'accelerometer; autoplay; clipboard-write; encrypted-media; fullscreen; gyroscope; picture-in-picture; web-share'
      );
      iframe.allowFullscreen = true;

      videoContainer.classList.add('is-playing');
      videoContainer.replaceChildren(iframe);
    };

    const showLocalFileNotice = () => {
      videoContainer.classList.add('is-playing');
      const fallback = document.createElement('div');
      fallback.className = 'video-file-fallback';

      const msg = document.createElement('p');
      msg.textContent =
        'Você abriu este arquivo diretamente do computador (file://). Por segurança do YouTube, players incorporados exigem servidor HTTP/HTTPS para reproduzir dentro da página.';

      const actions = document.createElement('div');
      actions.style.display = 'flex';
      actions.style.flexWrap = 'wrap';
      actions.style.gap = '0.65rem';
      actions.style.justifyContent = 'center';

      const ytLink = document.createElement('a');
      ytLink.href = `https://www.youtube.com/watch?v=${videoId}`;
      ytLink.target = '_blank';
      ytLink.rel = 'noopener noreferrer';
      ytLink.className = 'btn btn-sm btn-primary';
      ytLink.textContent = 'Assistir no YouTube ↗';

      const forceBtn = document.createElement('button');
      forceBtn.type = 'button';
      forceBtn.className = 'btn btn-sm btn-outline';
      forceBtn.textContent = 'Tentar player incorporado';
      forceBtn.addEventListener('click', mountIframe);

      actions.append(ytLink, forceBtn);
      fallback.append(msg, actions);
      videoContainer.replaceChildren(fallback);
    };

    playBtn.addEventListener('click', () => {
      if (window.location.protocol === 'file:') {
        showLocalFileNotice();
      } else {
        mountIframe();
      }
    });
  }

  const promptEl = document.getElementById('prompt-rotator');
  if (promptEl) {
    const prompts = [
      '/imagine prompt: retrato cinematográfico em ouro e obsidiana, iluminação editorial --ar 1:1',
      'ChatGPT: "Estruture 5 ofertas de serviços digitais com IA para pequenos negócios locais"',
      'Fluxo IA: roteiro + identidade visual + página de alta conversão em minutos'
    ];
    let idx = 0;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReduced) {
      setInterval(() => {
        idx = (idx + 1) % prompts.length;
        promptEl.textContent = prompts[idx];
      }, 4500);
    }
  }

  document.querySelectorAll('.faq-question').forEach((btn) => {
    btn.addEventListener('click', () => {
      const isExpanded = btn.getAttribute('aria-expanded') === 'true';
      const answer = btn.nextElementSibling;
      btn.setAttribute('aria-expanded', String(!isExpanded));
      if (answer) {
        answer.hidden = isExpanded;
      }
    });
  });

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');

  let activeItems = [];
  let activeIndex = 0;

  const renderLightboxItem = (index) => {
    const item = activeItems[index];
    if (!item || !lightboxImg || !lightboxCaption) return;
    lightboxImg.src = item.dataset.lightboxSrc || '';
    const innerImg = item.querySelector('img');
    lightboxImg.alt = innerImg ? innerImg.alt : '';
    lightboxCaption.textContent = item.dataset.lightboxCaption || '';
  };

  const openLightbox = (groupEl, clickedItem) => {
    if (!lightbox) return;
    activeItems = Array.from(groupEl.querySelectorAll('[data-lightbox-src]'));
    activeIndex = Math.max(0, activeItems.indexOf(clickedItem));
    renderLightboxItem(activeIndex);
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    closeBtn?.focus();
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
  };

  document.querySelectorAll('[data-gallery]').forEach((gallery) => {
    gallery.addEventListener('click', (event) => {
      const trigger = event.target.closest('[data-lightbox-src]');
      if (trigger) {
        openLightbox(gallery, trigger);
      }
    });
  });

  closeBtn?.addEventListener('click', closeLightbox);

  prevBtn?.addEventListener('click', () => {
    if (!activeItems.length) return;
    activeIndex = (activeIndex - 1 + activeItems.length) % activeItems.length;
    renderLightboxItem(activeIndex);
  });

  nextBtn?.addEventListener('click', () => {
    if (!activeItems.length) return;
    activeIndex = (activeIndex + 1) % activeItems.length;
    renderLightboxItem(activeIndex);
  });

  lightbox?.addEventListener('click', (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (!lightbox || lightbox.hidden) return;
    if (event.key === 'Escape') closeLightbox();
    if (event.key === 'ArrowLeft') prevBtn?.click();
    if (event.key === 'ArrowRight') nextBtn?.click();
  });

  const revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }
})();