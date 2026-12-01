/* IMX Group — interactions (replaces the original React runtime) */
(function () {
  var EMAIL = 'info@imxgroupllc.com';
  var PHONE_TEL = '+17084979201';
  var PHONE = '+1 708.497.9201';
  var page = document.body.getAttribute('data-page') || 'index';
  var NAV = [
    { href: 'index.html', label: 'Home' },
    { href: 'about.html', label: 'Our Company' },
    { caps: true, label: 'Our Capabilities' },
    { href: 'holdings.html', label: 'Holdings' },
    { href: 'contact.html', label: 'Contact' }
  ];
  var CAPS = [
    { href: 'industrial.html', label: 'Industrial', page: 'industrial' },
    { href: 'commercial.html', label: 'Commercial', page: 'commercial' }
  ];
  var chevron = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-down SIZE transition" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg>';
  var iconMenu = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16"></path><path d="M4 18h16"></path><path d="M4 6h16"></path></svg>';
  var iconX = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>';

  /* ---------- Desktop "Our Capabilities" dropdown ---------- */
  var capsBtn = document.querySelector('nav[aria-label="Primary"] [data-caps-toggle]');
  var capsMenu = null;
  function closeCaps() {
    if (!capsMenu) return;
    capsMenu.remove(); capsMenu = null;
    capsBtn.setAttribute('aria-expanded', 'false');
    capsBtn.querySelector('svg').classList.remove('rotate-180');
  }
  if (capsBtn) {
    capsBtn.addEventListener('click', function () {
      if (capsMenu) return closeCaps();
      capsMenu = document.createElement('div');
      capsMenu.id = 'capabilities-menu';
      capsMenu.className = 'absolute left-1/2 top-full z-40 mt-3 min-w-44 -translate-x-1/2 border border-ink/15 bg-paper py-2 text-left';
      CAPS.forEach(function (c) {
        var a = document.createElement('a');
        a.href = c.href; a.textContent = c.label;
        a.className = 'block px-4 py-2 text-sm tracking-wide hover:bg-stone ' + (page === c.page ? 'font-semibold' : 'font-medium');
        if (page === c.page) a.setAttribute('aria-current', 'page');
        capsMenu.appendChild(a);
      });
      capsBtn.parentNode.appendChild(capsMenu);
      capsBtn.setAttribute('aria-expanded', 'true');
      capsBtn.querySelector('svg').classList.add('rotate-180');
    });
    document.addEventListener('mousedown', function (e) {
      if (capsMenu && !e.target.closest('[data-caps-toggle]') && !capsMenu.contains(e.target)) closeCaps();
    });
  }

  /* ---------- Mobile menu ---------- */
  var menuBtn = document.querySelector('button[aria-controls="site-menu"]');
  var mobile = null;
  function closeMobile() {
    if (!mobile) return;
    mobile.remove(); mobile = null;
    document.body.style.overflow = '';
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.innerHTML = '<span class="sr-only">Open menu</span>' + iconMenu;
  }
  if (menuBtn) {
    menuBtn.addEventListener('click', function () {
      if (mobile) return closeMobile();
      mobile = document.createElement('div');
      mobile.id = 'site-menu';
      mobile.className = 'fixed inset-x-0 bottom-0 top-44 z-30 overflow-y-auto bg-paper lg:hidden';
      var nav = document.createElement('nav');
      nav.className = 'flex flex-col px-5 py-6';
      nav.setAttribute('aria-label', 'Mobile');
      NAV.forEach(function (n) {
        if (n.caps) {
          var wrap = document.createElement('div');
          var b = document.createElement('button');
          b.type = 'button';
          b.className = 'flex w-full items-center justify-between border-b border-ink/10 py-4 text-left text-2xl tracking-wide';
          b.setAttribute('aria-expanded', 'false');
          b.innerHTML = 'Our Capabilities' + chevron.replace('SIZE', 'size-6');
          var sub = document.createElement('div');
          sub.hidden = true;
          CAPS.forEach(function (c) {
            var a = document.createElement('a');
            a.href = c.href; a.textContent = c.label;
            a.className = 'block border-b border-ink/10 py-3 pl-4 text-xl tracking-wide';
            sub.appendChild(a);
          });
          b.addEventListener('click', function () {
            sub.hidden = !sub.hidden;
            b.setAttribute('aria-expanded', String(!sub.hidden));
            b.querySelector('svg').classList.toggle('rotate-180', !sub.hidden);
          });
          wrap.appendChild(b); wrap.appendChild(sub); nav.appendChild(wrap);
        } else {
          var a = document.createElement('a');
          a.href = n.href; a.textContent = n.label;
          a.className = 'border-b border-ink/10 py-4 text-2xl tracking-wide';
          nav.appendChild(a);
        }
      });
      var call = document.createElement('a');
      call.href = 'tel:' + PHONE_TEL; call.className = 'btn btn-ink mt-6';
      call.textContent = 'Call ' + PHONE;
      nav.appendChild(call);
      mobile.appendChild(nav);
      document.querySelector('header').insertAdjacentElement('afterend', mobile);
      document.body.style.overflow = 'hidden';
      menuBtn.setAttribute('aria-expanded', 'true');
      menuBtn.innerHTML = '<span class="sr-only">Close menu</span>' + iconX;
    });
  }
  window.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeCaps(); closeMobile(); }
  });

  /* ---------- Hero photo gallery (Industrial / Commercial) ---------- */
  document.querySelectorAll('img.transition-opacity.duration-1000').forEach(function (first) {
    var box = first.parentNode;
    if (box.__gallery) return; box.__gallery = true;
    var imgs = Array.prototype.slice.call(box.querySelectorAll(':scope > img'));
    var dots = Array.prototype.slice.call(box.querySelectorAll('button[aria-label^="Photograph"]'));
    var alts = imgs.map(function (im) { return im.getAttribute('data-alt') || im.alt; });
    var cur = 0;
    function show(i) {
      cur = i;
      imgs.forEach(function (im, k) {
        im.classList.toggle('opacity-100', k === i);
        im.classList.toggle('opacity-0', k !== i);
        im.alt = k === i ? alts[k] : '';
      });
      dots.forEach(function (d, k) {
        d.setAttribute('aria-current', String(k === i));
        d.classList.toggle('bg-paper', k === i);
        d.classList.toggle('bg-paper/40', k !== i);
      });
    }
    dots.forEach(function (d, k) { d.addEventListener('click', function () { show(k); }); });
    if (imgs.length > 1 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setInterval(function () { show((cur + 1) % imgs.length); }, 4500);
    }
  });

  /* ---------- Contact form: prepares an email ---------- */
  var box = document.getElementById('inquiry');
  var form = box && box.querySelector('form');
  if (form) {
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = form.elements;
      var d = {
        name: f.name.value.trim(), email: f.email.value.trim(), phone: f.phone.value.trim(),
        company: f.organization.value.trim(), interest: f.interest.value,
        where: f.where.value.trim(), message: f.message.value.trim()
      };
      var err = '';
      if (!d.name) err = 'Add your name so the office knows who to answer.';
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) err = 'That email doesn’t look complete.';
      else if (!d.interest) err = 'Choose what the note is about.';
      else if (d.message.length < 12) err = 'A sentence or two about the project is enough to start.';
      var old = form.querySelector('[role="alert"]');
      if (old) old.remove();
      if (err) {
        var p = document.createElement('p');
        p.setAttribute('role', 'alert');
        p.className = 'border border-brass bg-stone px-4 py-3 text-sm';
        p.textContent = err;
        form.insertBefore(p, form.firstChild);
        return;
      }
      var btn = form.querySelector('button[type="submit"]');
      btn.disabled = true; btn.textContent = 'Sending…';
      fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(form)).toString()
      }).then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        var done = document.createElement('div');
        done.className = 'border border-ink/15 bg-stone p-6 md:p-8';
        done.setAttribute('role', 'status');
        done.innerHTML =
          '<p class="eyebrow">Sent</p>' +
          '<h2 class="mt-3 font-display text-3xl tracking-tight">Thank you, ' + esc(d.name) + '.</h2>' +
          '<p class="mt-4 text-ink/80">Your inquiry is with the IMX office. Someone will reply to ' + esc(d.email) + ' soon.</p>' +
          '<div class="mt-6"><button type="button" class="btn btn-line">Send another inquiry</button></div>';
        done.querySelector('button').addEventListener('click', function () {
          form.reset(); done.remove(); form.hidden = false;
        });
        form.hidden = true;
        box.appendChild(done);
      }).catch(function () {
        var p = document.createElement('p');
        p.setAttribute('role', 'alert');
        p.className = 'border border-brass bg-stone px-4 py-3 text-sm';
        p.textContent = 'The inquiry could not be sent. Please try again, or call ' + PHONE + '.';
        form.insertBefore(p, form.firstChild);
      }).then(function () {
        btn.disabled = false; btn.textContent = 'Send inquiry';
      });
    });
  }
})();
