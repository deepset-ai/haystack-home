// Live GitHub stars + newsletter signup for the redesigned homepage.
(() => {
  const fmt = (n) => (n > 999 ? (n / 1000).toFixed(1) + 'k' : String(n));
  const stars = document.querySelectorAll('.github-stars-js');
  const contributors = document.querySelectorAll('.github-contributors-js');
  if (stars.length || contributors.length) {
    fetch('/api/github-stats')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!d) return;
        if (d.stars) stars.forEach((el) => { el.textContent = fmt(d.stars); });
        if (d.contributors) contributors.forEach((el) => { el.textContent = d.contributors; });
      })
      .catch(() => {});
  }
  document.querySelectorAll('.js-newsletter-form').forEach((form) => {
  const re = /^[\w.+-]+@[\w.-]+\.[\w]{2,}$/;
  const input = form.querySelector('input[name=email]');
  const btn = form.querySelector('button');
  const msg = form.querySelector('.success-message');
  input.addEventListener('input', () => { btn.disabled = !re.test(input.value); });
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!re.test(input.value)) return;
    try {
      const res = await fetch('https://api.hsforms.com/submissions/v3/integration/submit/4561480/6256f9c8-3243-45a9-ac59-72b2ab077622', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fields: [{ name: 'email', value: input.value }] }),
      });
      const out = await res.json();
      if (out.status === 'error') throw new Error('error');
      form.reset(); btn.disabled = true; msg.hidden = false; msg.textContent = "Thanks! You'll soon receive a confirmation email.";
    } catch (_) { msg.hidden = false; msg.textContent = 'Error processing request. Please try again.'; }
  });
  });
})();
