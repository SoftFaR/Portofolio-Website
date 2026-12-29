/* Project inquiry form. Success is shown only after Formspree confirms the submission. */
(() => {
  const form = document.getElementById('contact-form');
  if (!form) return;
  const $ = (selector) => document.querySelector(selector);
  const t = (text) => (window.SoftSpaceI18n ? window.SoftSpaceI18n.t(text) : text);
  const send = $('#send');
  const sendLabel = send.querySelector('.send-label');
  const status = $('#form-status');
  const fallback = $('#form-fallback');
  const done = $('#form-done');
  const message = $('#f-message');
  const TIMEOUT = 15000;

  // Browser validation stays available when this script does not run.
  form.noValidate = true;

  const STARTERS = {
    'Website development': "Hi Fadil, I'd like to build a website. Here's what I need:\n\n",
    'UI/UX design': "Hi Fadil, I need help with UI design. Here's the project:\n\n",
    'Creative web experience': "Hi Fadil, I'd like to make something interactive. Here's the idea:\n\n",
    'Website maintenance': "Hi Fadil, I have a website that needs looking after. Here's the current situation:\n\n"
  };

  const say = (text, kind) => {
    status.textContent = text;
    status.dataset.kind = kind || '';
  };
  const rules = {
    name: (value) => (value.trim() ? '' : 'Enter your name.'),
    email: (value) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? '' : 'Enter a valid email address, like name@example.com.'),
    message: (value) => (value.trim().length >= 10 && !isStarter(value) ? '' : 'Write at least 10 characters so I know how to help.')
  };
  const field = (key) => form.querySelector(`[name="${key}"]`);
  const isStarter = (value) => Object.values(STARTERS).some((text) => value.trim() === text.trim() || value.trim() === t(text).trim());
  const showError = (key, error) => {
    const el = field(key);
    $('#e-' + key).textContent = error;
    if (error) el.setAttribute('aria-invalid', 'true');
    else el.removeAttribute('aria-invalid');
    return !error;
  };
  const check = (key) => showError(key, rules[key](field(key).value));

  Object.keys(rules).forEach((key) => {
    field(key).addEventListener('blur', () => { if (field(key).value) check(key); });
    field(key).addEventListener('input', () => { if (field(key).getAttribute('aria-invalid')) check(key); });
  });

  // ---------- Project type: prefills an empty message with a starter ----------
  const types = [...form.querySelectorAll('[name="project_type"]')];
  const chosen = () => types.find((item) => item.checked);
  const applyStarter = () => {
    if (message.value.trim() === '' || isStarter(message.value)) {
      const starter = STARTERS[chosen()?.value];
      message.value = starter ? t(starter) : '';
    }
  };
  types.forEach((item) => item.addEventListener('change', applyStarter));

  // Service rows link here with their type already selected.
  document.querySelectorAll('[data-brief]').forEach((link) => {
    link.addEventListener('click', () => {
      const match = types.find((item) => item.value === link.dataset.brief);
      if (!match) return;
      match.checked = true;
      applyStarter();
    });
  });

  // ---------- The same brief as plain text, for WhatsApp, email and copy ----------
  const briefText = () => {
    const data = new FormData(form);
    return [
      ['Project type', t(String(data.get('project_type') || ''))],
      ['Budget range', t(String(data.get('budget_range') || ''))],
      ['Timeline', data.get('timeline')],
      ['Name', data.get('name')],
      ['Email', data.get('email')]
    ].filter(([, value]) => value && String(value).trim())
      .map(([label, value]) => `${t(label)}: ${value}`)
      .concat('', String(data.get('message') || '').trim())
      .join('\n').trim();
  };

  const copyBtn = $('#copy-brief');
  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(briefText());
      say('Brief copied. You can paste it into any chat or email.', 'ok');
    } catch (_) {
      message.focus();
      message.select();
      say('Your browser blocked copying. The message is selected so you can copy it yourself.', 'error');
    }
  });

  const channels = window.SOFTSPACE_CONTACT || {};
  form.querySelectorAll('[data-brief-channel]').forEach((link) => {
    const isWhatsApp = link.dataset.briefChannel === 'whatsapp';
    const address = isWhatsApp ? String(channels.whatsapp || '').replace(/\D/g, '') : channels.email;
    if (!address) return;
    link.hidden = false;
    const build = () => {
      const text = encodeURIComponent(briefText());
      link.href = isWhatsApp
        ? `https://wa.me/${address}?text=${text}`
        : `mailto:${address}?subject=${encodeURIComponent('SoftSpace project')}&body=${text}`;
    };
    build();
    link.addEventListener('pointerdown', build);
    link.addEventListener('focus', build);
    link.addEventListener('click', build);
  });

  // ---------- Submit ----------
  const setSending = (on) => {
    send.disabled = on;
    form.setAttribute('aria-busy', String(on));
    sendLabel.textContent = on ? 'Sending...' : 'Send brief';
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (send.disabled) return;
    fallback.hidden = true;
    const invalid = Object.keys(rules).filter((key) => !check(key));
    if (invalid.length) {
      field(invalid[0]).focus();
      say('Fix the marked fields and send again.', 'error');
      return;
    }
    setSending(true);
    say('Sending your message...');
    const abort = new AbortController();
    const timer = setTimeout(() => abort.abort(), TIMEOUT);
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
        signal: abort.signal
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || !result || result.ok !== true) {
        const known = (result?.errors || []).filter((item) => rules[item.field]);
        if (known.length) {
          known.forEach((item) => showError(item.field, item.field === 'email' ? 'Enter a valid email address, like name@example.com.' : item.message));
          field(known[0].field).focus();
          say('Fix the marked fields and send again.', 'error');
          return;
        }
        throw new Error('HTTP ' + response.status);
      }
      $('#done-email').textContent = field('email').value.trim();
      form.reset();
      say('');
      form.hidden = true;
      done.hidden = false;
      done.focus();
    } catch (_) {
      say('The brief was not sent. Your text is still here. Try again, or copy it and send it through Instagram.', 'error');
      fallback.hidden = false;
    } finally {
      clearTimeout(timer);
      setSending(false);
    }
  });

  $('#send-another').addEventListener('click', () => {
    done.hidden = true;
    form.hidden = false;
    types[0].focus();
  });
})();
