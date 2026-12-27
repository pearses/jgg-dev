// Shared helpers for /clubs pages.

// Submit a form to Formspree via AJAX and swap in the success panel.
// validate (optional) returns an error message string to block submission.
function jggFormspree(formId, wrapId, successId, validate) {
  const form = document.getElementById(formId);
  if (!form) return;
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const err = form.querySelector('.form-error');
    if (validate) {
      const msg = validate(form);
      if (msg) {
        if (err) { err.textContent = msg; err.hidden = false; }
        return;
      }
    }
    if (err) err.hidden = true;

    const btn = form.querySelector('[type="submit"]');
    const label = btn.textContent;
    btn.disabled = true;
    btn.textContent = 'Sending…';
    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      });
      if (!res.ok) throw new Error('Bad response');
      document.getElementById(wrapId).hidden = true;
      document.getElementById(successId).hidden = false;
      document.getElementById(successId).scrollIntoView({ behavior: 'smooth', block: 'center' });
    } catch {
      btn.disabled = false;
      btn.textContent = label;
      alert('Something went wrong. Please email us at contact@justgoodgrips.com');
    }
  });
}

// Sticky header shadow (matches the rest of the site)
window.addEventListener('scroll', () => {
  const h = document.getElementById('header');
  if (h) h.classList.toggle('header--scrolled', window.scrollY > 10);
});
