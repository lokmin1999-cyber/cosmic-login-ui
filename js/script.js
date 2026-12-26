// Front-end demo only: nothing is sent or stored.
const $ = s => document.querySelector(s);
const form = $('#form'), user = $('#user'), pass = $('#pass'), email = $('#email'), msg = $('#msg');
const buttons = document.querySelectorAll('.btn');
let mode = 'in', busy = false;

const say = text => { msg.textContent = text; };
const restart = (el, cls) => { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); };

function setMode(next) {
  mode = next;
  const up = mode === 'up';
  form.classList.toggle('signup', up);
  $('.extra').setAttribute('aria-hidden', !up);
  email.tabIndex = up ? 0 : -1;
  buttons.forEach(b => b.classList.toggle('active', b.dataset.mode === mode));
  say(up ? 'Add your email, then press Sign Up again.' : '');
}

function submit() {
  if (busy) return;
  const fields = mode === 'up' ? [email, user, pass] : [user, pass];
  let error = '';
  fields.forEach(f => {
    const bad = !f.value.trim() || (f === email && !f.checkValidity()) || (f === pass && f.value.length < 6);
    f.parentElement.classList.toggle('bad', bad);
    if (bad && !error) error = f === email ? 'Enter a valid email address.' :
      f === user ? 'Enter your username.' : 'Password needs at least 6 characters.';
  });
  if (error) { say(error); restart(form, 'shake'); return; }

  busy = true;
  const btn = $(`[data-mode="${mode}"]`);
  btn.classList.add('loading');
  say('');
  setTimeout(() => {
    busy = false;
    btn.classList.remove('loading');
    say(mode === 'up' ? 'Account created (demo).' : `Signed in as ${user.value.trim()} (demo).`);
    restart($('.planet'), 'spin');
  }, 1200);
}

buttons.forEach(btn => btn.addEventListener('click', e => {
  const r = btn.getBoundingClientRect(), size = r.width / 2;
  const dot = document.createElement('span');
  dot.className = 'ripple';
  dot.style.cssText = `width:${size}px;height:${size}px;left:${(e.clientX || r.left + r.width / 2) - r.left - size / 2}px;top:${(e.clientY || r.top + r.height / 2) - r.top - size / 2}px`;
  btn.append(dot);
  dot.addEventListener('animationend', () => dot.remove());
  if (busy) return;
  btn.dataset.mode === mode ? submit() : setMode(btn.dataset.mode);
}));

form.addEventListener('submit', e => e.preventDefault());
form.addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.tagName === 'INPUT') { e.preventDefault(); submit(); }
});
form.addEventListener('input', e => { e.target.parentElement.classList.remove('bad'); say(''); });

$('.peek').addEventListener('click', e => {
  const show = pass.type === 'password';
  pass.type = show ? 'text' : 'password';
  e.target.textContent = show ? 'Hide' : 'Show';
  e.target.setAttribute('aria-pressed', show);
});

$('.forgot').addEventListener('click', () => {
  say(user.value.trim() ? `Reset link sent for ${user.value.trim()} (demo).` : 'Enter your username first.');
  if (!user.value.trim()) user.focus();
});

$('.planet').addEventListener('click', e => restart(e.currentTarget, 'spin'));
