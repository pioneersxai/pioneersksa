// Nav scroll shadow
const nav = document.getElementById('mn');
window.addEventListener('scroll', () => nav.classList.toggle('sc', window.scrollY > 40), {passive: true});

// Hamburger toggle
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
hamburger.addEventListener('click', () => {
  const o = mobileMenu.classList.toggle('open');
  hamburger.classList.toggle('open', o);
  hamburger.setAttribute('aria-expanded', o);
});

// Reveal on scroll
const obs = new IntersectionObserver(es => {
  es.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('vis');
      obs.unobserve(e.target);
    }
  });
}, {threshold: 0.08});
document.querySelectorAll('.rv').forEach(el => obs.observe(el));

// FAQ accordion (close others when one opens)
document.querySelectorAll('.faq-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const isOpen = item.classList.contains('open');

    // Close all others
    document.querySelectorAll('.faq-item').forEach(other => {
      if (other !== item) {
        other.classList.remove('open');
        const otherBtn = other.querySelector('.faq-btn');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      }
    });

    // Toggle this one
    item.classList.toggle('open', !isOpen);
    btn.setAttribute('aria-expanded', !isOpen);
  });
});

// ═══════════════════════════════════════════════════════════════
// v2 NEW: Auto-fill UTM & tracking fields from URL
// ═══════════════════════════════════════════════════════════════
(function captureTrackingParams() {
  const params = new URLSearchParams(window.location.search);
  const setIfPresent = (id, key) => {
    const val = params.get(key);
    if (val) {
      const el = document.getElementById(id);
      if (el) el.value = val;
    }
  };
  setIfPresent('utm_source', 'utm_source');
  setIfPresent('utm_medium', 'utm_medium');
  setIfPresent('utm_campaign', 'utm_campaign');

  const refEl = document.getElementById('page_referrer');
  if (refEl) refEl.value = document.referrer || 'direct';
})();

// ═══════════════════════════════════════════════════════════════
// Form submission — v2: WhatsApp + backend hook placeholder
// ═══════════════════════════════════════════════════════════════
document.getElementById('consultation-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const btn = this.querySelector('.form-submit');
  const originalText = btn.innerHTML;
  btn.innerHTML = '<span>جاري الإرسال...</span>';
  btn.disabled = true;

  // Capture submission timestamp
  const tsEl = document.getElementById('submission_time');
  if (tsEl) tsEl.value = new Date().toISOString();

  // Build WhatsApp message from form data
  const formData = new FormData(this);
  const name = formData.get('name') || '';
  const phone = formData.get('phone') || '';
  const role = formData.get('role') || '';
  const city = formData.get('city') || '';
  const interests = formData.getAll('interest[]').join(', ');
  const bestTime = formData.get('best-time') || '';
  const revenueRange = formData.get('revenue_range') || '';
  const message = formData.get('message') || '';

  const whatsappMsg = `مرحبا، أريد حجز جلسة استشارة مجانية 45 دقيقة.\n\n` +
    `الاسم: ${name}\n` +
    `الواتساب: ${phone}\n` +
    (role ? `الدور: ${role}\n` : '') +
    (city ? `المدينة: ${city}\n` : '') +
    (interests ? `المهتم بـ: ${interests}\n` : '') +
    (bestTime ? `أفضل وقت: ${bestTime}\n` : '') +
    (revenueRange ? `نطاق الإيرادات: ${revenueRange}\n` : '') +
    (message ? `\nالتحدي الحالي: ${message}` : '');

  const whatsappUrl = `https://wa.me/966545456483?text=${encodeURIComponent(whatsappMsg)}`;

  // ────────────────────────────────────────────────────────────
  // [FOR-DEV] BACKEND INTEGRATION POINT — ACTIVATE WHEN READY
  // ────────────────────────────────────────────────────────────
  // uncomment and replace with your endpoint:
  /*
  fetch('/api/lead', {  // أو Zapier webhook URL
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(Object.fromEntries(formData))
  })
  .then(r => r.json())
  .then(data => {
    // GA4 / Meta Pixel event:
    if (window.gtag) gtag('event', 'generate_lead', {form: 'consultation', value: 100});
    window.open(whatsappUrl, '_blank');
  })
  .catch(err => {
    console.error('Backend failed, fallback to WhatsApp:', err);
    window.open(whatsappUrl, '_blank');
  });
  */
  // ────────────────────────────────────────────────────────────

  // TEMPORARY (حتى تفعيل الـbackend): WhatsApp فقط
  setTimeout(() => {
    window.open(whatsappUrl, '_blank');
    btn.innerHTML = '<span>✓ فُتح الواتساب — أكمل الإرسال</span>';
    setTimeout(() => {
      btn.innerHTML = originalText;
      btn.disabled = false;
    }, 3000);
  }, 500);
});
