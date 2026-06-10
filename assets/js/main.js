/* YS Production - Interactions */

(function(){
  'use strict';

  /* --- Nav scroll state --- */
  const nav = document.querySelector('.nav');
  if(nav){
    const onScroll = () => {
      if(window.scrollY > 30) nav.classList.add('scrolled');
      else nav.classList.remove('scrolled');
    };
    window.addEventListener('scroll', onScroll, {passive:true});
    onScroll();
  }

  /* --- Mobile menu toggle --- */
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if(toggle && links){
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('open');
      links.classList.toggle('open');
      const open = links.classList.contains('open');
      toggle.setAttribute('aria-expanded', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });
    links.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        toggle.classList.remove('open');
        links.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* --- Custom cursor (desktop only, > 1024px) --- */
  const hasFinePointer = window.matchMedia('(hover:hover) and (pointer:fine)').matches
    && window.innerWidth > 1024;
  if(hasFinePointer){
    const cursor = document.createElement('div');
    cursor.className = 'cursor';
    const follow = document.createElement('div');
    follow.className = 'cursor-follow';
    document.body.appendChild(cursor);
    document.body.appendChild(follow);

    let mx=0,my=0,fx=0,fy=0;
    window.addEventListener('mousemove', e => {
      mx = e.clientX; my = e.clientY;
      cursor.style.transform = `translate(${mx-4}px, ${my-4}px)`;
    });
    const animate = () => {
      fx += (mx - fx) * .15;
      fy += (my - fy) * .15;
      follow.style.transform = `translate(${fx}px, ${fy}px) translate(-50%,-50%)`;
      requestAnimationFrame(animate);
    };
    animate();

    document.querySelectorAll('a,button,.gallery-item,.faq-item,input,textarea,select').forEach(el => {
      el.addEventListener('mouseenter', () => {
        follow.style.width = '60px';
        follow.style.height = '60px';
        follow.style.borderColor = 'var(--accent-light)';
      });
      el.addEventListener('mouseleave', () => {
        follow.style.width = '40px';
        follow.style.height = '40px';
        follow.style.borderColor = 'var(--accent)';
      });
    });
  }

  /* --- Scroll reveal (IntersectionObserver) --- */
  const reveals = document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window && reveals.length){
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if(e.isIntersecting){
          e.target.classList.add('visible');
          io.unobserve(e.target);
        }
      });
    }, {threshold:.1, rootMargin:'0px 0px -50px 0px'});
    reveals.forEach(r => io.observe(r));
  } else {
    reveals.forEach(r => r.classList.add('visible'));
  }

  /* --- FAQ accordion --- */
  document.querySelectorAll('.faq-item').forEach(item => {
    item.addEventListener('click', () => {
      const opened = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if(!opened) item.classList.add('open');
    });
  });

  /* --- Lightbox --- */
  const lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  lightbox.innerHTML = `
    <button class="lightbox-close" aria-label="Fermer">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
        <path d="M18 6L6 18M6 6l12 12"/>
      </svg>
    </button>
    <img class="lightbox-img" alt="" />
  `;
  document.body.appendChild(lightbox);
  const lbImg = lightbox.querySelector('.lightbox-img');
  const closeLb = () => { lightbox.classList.remove('open'); document.body.style.overflow=''; };
  lightbox.querySelector('.lightbox-close').addEventListener('click', closeLb);
  lightbox.addEventListener('click', e => { if(e.target===lightbox) closeLb(); });
  document.addEventListener('keydown', e => { if(e.key==='Escape') closeLb(); });

  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if(!img) return;
      lbImg.src = img.dataset.full || img.src;
      lbImg.alt = img.alt;
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  /* --- Smooth anchor scrolling --- */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if(id.length>1){
        const target = document.querySelector(id);
        if(target){
          e.preventDefault();
          target.scrollIntoView({behavior:'smooth',block:'start'});
        }
      }
    });
  });

  /* --- Form basic validation --- */
  document.querySelectorAll('form.form').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      if(btn){
        const original = btn.innerHTML;
        btn.innerHTML = 'Envoyé · merci !';
        btn.disabled = true;
        setTimeout(() => {
          btn.innerHTML = original;
          btn.disabled = false;
          form.reset();
        }, 3000);
      }
    });
  });

  /* --- Highlight current nav link --- */
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if(href === path || (path === 'index.html' && href === 'index.html')){
      link.classList.add('active');
    }
  });

  /* --- Parallax for hero (subtle) --- */
  const heroBg = document.querySelector('.hero-bg');
  if(heroBg && !window.matchMedia('(prefers-reduced-motion:reduce)').matches){
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if(y < window.innerHeight){
        heroBg.style.transform = `translateY(${y * .3}px)`;
      }
    }, {passive:true});
  }

})();
