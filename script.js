'use strict';
(() => {
  // Progressive enhancement: every essential link is also ordinary HTML.
  const menu = document.querySelector('.menu-toggle');
  const nav = document.getElementById('site-nav');
  if (menu && nav) {
    const closeMenu = () => {
      menu.setAttribute('aria-expanded', 'false');
      nav.classList.remove('open');
    };
    menu.addEventListener('click', () => {
      const open = menu.getAttribute('aria-expanded') !== 'true';
      menu.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('open', open);
    });
    nav.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
    document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
  }

  // Portfolio search and category filtering.
  const controls = document.getElementById('portfolio-controls');
  if (controls) {
    const groups = [...document.querySelectorAll('.portfolio-group')];
    const buttons = [...controls.querySelectorAll('[data-filter]')];
    const input = document.getElementById('project-search');
    const count = document.getElementById('portfolio-count');
    let selected = 'all';
    const apply = () => {
      const terms = input.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
      let visible = 0;
      groups.forEach(group => {
        let groupCount = 0;
        const inCategory = selected === 'all' || selected === group.id;
        group.querySelectorAll('.project').forEach(card => {
          const searchable = card.textContent.toLowerCase();
          const show = inCategory && terms.every(term => searchable.includes(term));
          card.hidden = !show;
          if (show) { groupCount++; visible++; }
        });
        group.hidden = groupCount === 0;
      });
      count.textContent = visible === 0
        ? 'No matching projects. Try a different search or category.'
        : visible + (visible === 1 ? ' project' : ' projects') + ' shown';
    };
    buttons.forEach(button => button.addEventListener('click', () => {
      selected = button.dataset.filter;
      buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      apply();
    }));
    input.addEventListener('input', apply);
    const fallback = document.querySelector('.portfolio-nav');
    if (fallback) fallback.hidden = true;
    controls.hidden = false;
    apply();
  }

  // Native dialog; thumbnails fall back to full image links without JavaScript.
  const dialog = document.getElementById('gallery-dialog');
  if (dialog && typeof dialog.showModal === 'function') {
    const links = [...document.querySelectorAll('.gallery-thumbs [data-gallery]')];
    const photos = links.map(link => ({
      href: link.getAttribute('href'),
      caption: link.dataset.caption
    }));
    const image = document.getElementById('gallery-image');
    const caption = document.getElementById('gallery-caption');
    const close = document.getElementById('gallery-close');
    let selected = 0, trigger = null;
    const show = index => {
      selected = (index + photos.length) % photos.length;
      image.src = photos[selected].href;
      image.alt = photos[selected].caption + ' — actual hardware test photograph';
      caption.textContent = photos[selected].caption + ' · ' + (selected + 1) + ' of ' + photos.length;
    };
    document.querySelectorAll('[data-gallery]').forEach(link => link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      trigger = link;
      show(Number(link.dataset.gallery));
      if (!dialog.open) dialog.showModal();
      close.focus();
    }));
    close.addEventListener('click', () => dialog.close());
    document.getElementById('gallery-prev').addEventListener('click', () => show(selected - 1));
    document.getElementById('gallery-next').addEventListener('click', () => show(selected + 1));
    dialog.addEventListener('keydown', event => {
      if (event.key === 'ArrowLeft') { event.preventDefault(); show(selected - 1); }
      if (event.key === 'ArrowRight') { event.preventDefault(); show(selected + 1); }
    });
    dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
    dialog.addEventListener('close', () => { if (trigger) trigger.focus(); });
  }

  // Netlify processes the native POST. Optional email preview remains fully local.
  const form = document.getElementById('enquiry-form');
  if (form) {
    const service = document.getElementById('service');
    const preview = document.getElementById('enquiry-preview');
    const summary = document.getElementById('enquiry-summary');
    const status = document.getElementById('form-status');
    const send = document.getElementById('enquiry-send');
    const copy = document.getElementById('enquiry-copy');
    const review = document.getElementById('enquiry-review');
    document.getElementById('enquiry-review-option').hidden = false;
    let brief = '';
    const invalidate = () => {
      if (!preview.hidden) {
        preview.hidden = true;
        status.textContent = 'Enquiry edited. Prepare the draft again to review your changes.';
      }
    };
    form.addEventListener('input', invalidate);
    form.addEventListener('change', invalidate);
    document.querySelectorAll('[data-service]').forEach(link => {
      link.addEventListener('click', () => {
        service.value = link.dataset.service;
        invalidate();
      });
    });
    review.addEventListener('click', () => {
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const get = (key, fallback = '') => String(data.get(key) || '').trim() || fallback;
      const subject = 'Project enquiry: ' + get('service');
      brief = [
        'Hello Snake Nexus Security (Pty) Ltd,', '',
        'Name: ' + get('name'),
        'Company: ' + get('organization', 'Not specified'),
        'Email: ' + get('email'),
        'Service: ' + get('service'),
        'Engagement: ' + get('engagement', 'Not sure yet'),
        'Budget: ' + get('budget', 'To discuss'),
        'Deadline: ' + get('deadline', 'To discuss'),
        '', 'Project brief:', get('brief'), '', 'Thank you.'
      ].join('\n');
      summary.textContent = brief;
      send.href = 'mailto:snakenexusdev@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(brief);
      preview.hidden = false;
      status.textContent = 'Your email draft is prepared, not sent. Open your email app or copy the brief. The main Send project enquiry button submits the form directly.';
    });
    send.addEventListener('click', () => {
      status.textContent = 'Review and send the draft in your email app. If it does not open, copy the brief and email snakenexusdev@gmail.com directly.';
    });
    copy.addEventListener('click', async () => {
      try {
        if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') throw Error('Clipboard unavailable');
        await navigator.clipboard.writeText(brief);
        status.textContent = 'Project brief copied. Paste it into an email to snakenexusdev@gmail.com.';
      } catch (_) {
        const range = document.createRange();
        range.selectNodeContents(summary);
        const selection = window.getSelection();
        if (selection) {
          selection.removeAllRanges();
          selection.addRange(range);
          status.textContent = 'The brief is selected. Copy it using your browser or keyboard.';
        } else {
          status.textContent = 'Copy not available. Select the project brief manually or open the email draft.';
        }
      }
    });
  }

  // Restrained circuit-pattern animation. No tracking, network calls, or page-content manipulation.
  if (!window.matchMedia || !window.requestAnimationFrame) return;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelectorAll('.circuit-canvas').forEach(canvas => {
    const ctx = canvas.getContext && canvas.getContext('2d');
    if (!ctx) return;
    let routes = [], width = 0, height = 0, dpr = 1, frame = 0, visible = true;
    const createRoutes = () => {
      routes = [];
      const step = Math.max(32, Math.floor(height / 13));
      for (let i = 0; i < 13; i++) {
        const fromRight = i % 3 !== 0;
        const direction = fromRight ? -1 : 1;
        const startX = fromRight ? width : 0;
        const y = (i + 0.55) * step;
        const run = width * (fromRight ? 0.10 + ((i * 7) % 13) * .019 : 0.025 + ((i * 5) % 8) * .013);
        const shift = (i % 2 === 0 ? 1 : -1) * (24 + (i % 3) * 14);
        const pts = [[startX,y],[startX + direction * run,y],[startX + direction*(run+Math.abs(shift)),y+shift],[startX+direction*(run+Math.abs(shift)+width*(.04+(i%4)*.025)),y+shift]];
        const lengths = pts.slice(1).map((p,j) => Math.hypot(p[0]-pts[j][0],p[1]-pts[j][1]));
        routes.push({pts,lengths,total:lengths.reduce((a,b)=>a+b,0),phase:i*.18});
      }
    };
    const draw = time => {
      ctx.setTransform(dpr,0,0,dpr,0,0);
      ctx.clearRect(0,0,width,height);
      ctx.lineWidth = 1;
      routes.forEach(route => {
        const {pts,lengths,total,phase} = route;
        ctx.strokeStyle = 'rgba(138,233,117,0.19)';
        ctx.beginPath();
        pts.forEach(([x,y],i) => i ? ctx.lineTo(x,y) : ctx.moveTo(x,y));
        ctx.stroke();
        const end = pts[pts.length-1];
        ctx.strokeStyle = 'rgba(168,247,126,0.35)';
        ctx.beginPath();ctx.arc(end[0],end[1],3,0,Math.PI*2);ctx.stroke();
        if (!reducedMotion.matches) {
          let travel = (((time / 16000 + phase) % 1) + 1) % 1 * total;
          for (let i=0;i<lengths.length;i++) {
            if (travel<=lengths[i] || i===lengths.length-1) {
              const ratio=lengths[i] ? Math.min(1,travel/lengths[i]) : 0;
              const x=pts[i][0]+(pts[i+1][0]-pts[i][0])*ratio;
              const y=pts[i][1]+(pts[i+1][1]-pts[i][1])*ratio;
              ctx.beginPath();ctx.arc(x,y,2.1,0,Math.PI*2);
              ctx.fillStyle='rgba(176,255,137,0.72)';ctx.fill();
              break;
            }
            travel-=lengths[i];
          }
        }
      });
    };
    const stop = () => { if (frame) window.cancelAnimationFrame(frame); frame=0; };
    const loop = time => {
      frame=0;
      draw(time);
      if (visible && !document.hidden && !reducedMotion.matches) frame=window.requestAnimationFrame(loop);
    };
    const start = () => {
      stop();draw(0);
      if (visible && !document.hidden && !reducedMotion.matches) frame=window.requestAnimationFrame(loop);
    };
    const resize = () => {
      const rect=canvas.getBoundingClientRect();
      width=Math.max(1,rect.width);height=Math.max(1,rect.height);
      dpr=Math.min(window.devicePixelRatio||1,2);
      canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
      createRoutes();start();
    };
    if ('ResizeObserver' in window) new ResizeObserver(resize).observe(canvas);
    else window.addEventListener('resize',resize);
    if ('IntersectionObserver' in window) new IntersectionObserver(entries => {
      visible=entries[0].isIntersecting;
      if (visible) start(); else stop();
    }).observe(canvas);
    document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());
    if (reducedMotion.addEventListener) reducedMotion.addEventListener('change',start);
    resize();
  });
})();
