// Live GitHub stars + newsletter signup for the redesigned pages.
(() => {
  const HUBSPOT_FORM =
    'https://api.hsforms.com/submissions/v3/integration/submit/4561480/6256f9c8-3243-45a9-ac59-72b2ab077622';
  const EMAIL_RE = /^[\w.+-]+@[\w.-]+\.[\w]{2,}$/;
  const formatCount = (n) => (n > 999 ? (n / 1000).toFixed(1) + 'k' : String(n));

  const stars = document.querySelectorAll('.github-stars-js');
  const contributors = document.querySelectorAll('.github-contributors-js');
  if (stars.length || contributors.length) {
    fetch('/api/github-stats')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!d) return;
        if (d.stars) stars.forEach((el) => { el.textContent = formatCount(d.stars); });
        if (d.contributors) contributors.forEach((el) => { el.textContent = d.contributors; });
      })
      .catch(() => {});
  }

  document.querySelectorAll('.js-newsletter-form').forEach((form) => {
    const input = form.querySelector('input[name=email]');
    const button = form.querySelector('button');
    const message = form.querySelector('.success-message');
    if (!input || !button || !message) return;

    const say = (text) => {
      message.hidden = false;
      message.textContent = text;
    };

    input.addEventListener('input', () => { button.disabled = !EMAIL_RE.test(input.value); });
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (!EMAIL_RE.test(input.value)) return;
      try {
        const res = await fetch(HUBSPOT_FORM, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ fields: [{ name: 'email', value: input.value }] }),
        });
        const out = await res.json();
        if (out.status === 'error') throw new Error('Newsletter signup rejected');
        form.reset();
        button.disabled = true;
        say("Thanks! You'll soon receive a confirmation email.");
      } catch (_) {
        say('Could not subscribe. Check your email address and try again.');
      }
    });
  });
})();
