/**
 * Questions helper: answers common questions from a fixed list.
 * It is not a person and not AI. Nothing typed here is saved or sent anywhere.
 * To change an answer, edit the text in "topics" below.
 */
(function () {
  'use strict';

  const onHome = !!document.querySelector('#request-visit');
  const contact = onHome ? '#request-visit' : 'index.html#request-visit';
  const call = '<a href="tel:+15075732516">507-573-2516</a>';

  const topics = [
    { pick: 'Request a nurse visit', words: ['visit', 'schedule', 'appointment', 'start care', 'book', 'assessment'],
      text: `You can <a href="${contact}">send a short message here</a> or call ${call}. A licensed nurse will talk with you about what is needed.` },
    { pick: 'Services', words: ['service', 'wound', 'medication', 'medicine', 'aide', 'respite', 'dementia', 'alzheimer', 'therapy', 'bath', 'iv ', 'overnight', 'night', 'companion', 'homemaker', 'surgery'],
      text: 'We offer skilled nurse visits, medication management, wound care, care after surgery, home health aides, dementia care, night supervision, companionship and respite care for family caregivers.' },
    { pick: 'Cost and payment', words: ['cost', 'price', 'pay', 'rate', 'insurance', 'medicare', 'medicaid', 'medical assistance', 'waiver', 'cadi', 'afford', 'fee'],
      text: `Cost depends on the care needed and is set after an assessment. Call ${call} to confirm what insurance, waivers or private pay we can accept. Our <a href="guide-paying-for-home-care-minnesota.html">guide to paying for home care</a> explains the options.` },
    { pick: 'Make a referral', words: ['refer', 'case manager', 'social worker', 'discharge', 'hospital'],
      text: 'Case managers and social workers can <a href="referrals.html">send a referral here</a>. Please leave out names and health records.' },
    { pick: 'Areas served', words: ['area', 'where', 'location', 'city', 'county', 'address', 'woodbury', 'paul', 'minneapolis', 'near'],
      text: `We serve the Twin Cities and nearby communities. Our office is at 6765 Buckingham Road, Woodbury, MN 55125. Call ${call} to check your address.` },
    { pick: 'Jobs', words: ['job', 'career', 'hiring', 'work for', 'apply', 'resume', 'cna', 'employment'],
      text: 'Nurses, aides and caregivers can <a href="careers.html">tell us about themselves here</a>.' },
    { pick: 'Hours and contact', words: ['hour', 'open', 'phone', 'call', 'email', 'contact', 'weekend', 'person', 'human'],
      text: `Our office is open Tuesday and Thursday, 8:00 AM to 5:00 PM. Monday, Wednesday and Friday we are in the field and on call. We are closed on weekends. Call ${call} or email <a href="mailto:carexna@outlook.com">carexna@outlook.com</a>.` },
    { words: ['license', 'licensed', 'certified', 'insured', 'background', 'trained'],
      text: 'CAREx holds a Comprehensive Home Care License from the Minnesota Department of Health. Our nurses and caregivers are background-checked and get ongoing training.' },
    { words: ['assisted living', 'blossom'],
      text: 'For an assisted living home in Woodbury, see <a href="https://blossomhill.life/" target="_blank" rel="noopener">Blossom Hill</a>.' }
  ];
  const urgent = ['911', 'emergency', 'chest pain', 'breath', 'stroke', 'unconscious', 'not responding', 'bleeding', 'overdose', 'fell', 'fallen', 'choking', 'seizure'];
  const crisis = ['suicid', 'kill myself', 'hurt myself', 'end my life', 'want to die'];

  const openBtn = document.createElement('button');
  openBtn.type = 'button';
  openBtn.className = 'helper-open';
  openBtn.setAttribute('aria-label', 'Questions? Ask us');
  openBtn.setAttribute('aria-haspopup', 'dialog');
  openBtn.innerHTML = '<img src="assets/img/carex-icon.webp" width="44" height="44" alt=""><span>Questions? Ask us</span>';
  document.body.appendChild(openBtn);

  /* Greeting bubble. Shows until it is closed or the chat is opened, once per visit. */
  const page = location.pathname;
  const hello = page.includes('careers') ? 'Hi! Want to work with us? Ask me a question.'
    : page.includes('referrals') ? 'Hi! Referring someone? I can help you get started.'
    : 'Hi! Need care at home? I can help you get started.';
  const remember = () => { try { sessionStorage.setItem('carexHelperSeen', '1'); } catch (err) { /* storage unavailable */ } };
  let seen = false;
  try { seen = !!sessionStorage.getItem('carexHelperSeen'); } catch (err) { /* storage unavailable */ }
  const bubble = document.createElement('div');
  bubble.className = 'helper-hello';
  bubble.hidden = true;
  bubble.innerHTML = '<button type="button" class="hello-text"></button><button type="button" class="hello-close" aria-label="Close greeting">&times;</button>';
  bubble.querySelector('.hello-text').textContent = hello;
  document.body.appendChild(bubble);
  bubble.querySelector('.hello-text').addEventListener('click', () => open());
  bubble.querySelector('.hello-close').addEventListener('click', () => { bubble.hidden = true; seen = true; remember(); });

  /* Keep the phone bar and chat button out of the way while someone is typing in a form */
  document.addEventListener('focusin', (e) => {
    document.body.classList.toggle('is-typing', e.target.matches('form input, form textarea, form select') && !e.target.closest('.helper'));
  });
  document.addEventListener('focusout', () => document.body.classList.remove('is-typing'));

  let box, log, input;

  function say(html, cls) {
    const m = document.createElement('div');
    m.className = 'msg ' + (cls || '');
    m.innerHTML = html;
    log.appendChild(m);
    log.scrollTop = log.scrollHeight;
  }

  function sayMine(text) {
    const m = document.createElement('div');
    m.className = 'msg me';
    m.textContent = text;
    log.appendChild(m);
  }

  function picks() {
    const row = document.createElement('div');
    row.className = 'helper-picks';
    topics.filter((t) => t.pick).forEach((t) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = t.pick;
      b.addEventListener('click', () => { sayMine(t.pick); say(t.text); });
      row.appendChild(b);
    });
    log.appendChild(row);
    log.scrollTop = log.scrollHeight;
  }

  function answer(text) {
    const q = ' ' + text.toLowerCase() + ' ';
    const has = (list) => list.some((w) => q.includes(w));
    if (has(crisis)) {
      return say('If you are thinking about suicide or might hurt yourself, please call or text <a href="tel:988">988</a> now to reach someone who can help. If you are in danger, call <a href="tel:911">911</a>.', 'urgent');
    }
    if (has(urgent)) {
      return say(`If this is an emergency, call <a href="tel:911">911</a> now. For other concerns, call ${call}.`, 'urgent');
    }
    let best = null, score = 0;
    topics.forEach((t) => {
      const s = t.words.filter((w) => q.includes(w)).length;
      if (s > score) { best = t; score = s; }
    });
    if (best) return say(best.text);
    say(`I do not have an answer for that. Call ${call}, or <a href="${contact}">send us a message</a>. You can also pick a topic:`);
    picks();
  }

  function build() {
    box = document.createElement('div');
    box.className = 'helper';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', 'Questions helper');
    box.innerHTML = '<div class="helper-head"><div><strong>CAREx helper</strong><span>Automatic answers, not a live person</span></div>' +
      '<button type="button" class="helper-close" aria-label="Close">&times;</button></div>' +
      '<div class="helper-log" aria-live="polite" tabindex="0" aria-label="Answers"></div>' +
      '<form><input type="text" maxlength="200" aria-label="Type a question" placeholder="Type a question" autocomplete="off"><button type="submit">Ask</button></form>';
    document.body.appendChild(box);
    log = box.querySelector('.helper-log');
    input = box.querySelector('input');
    box.querySelector('.helper-close').addEventListener('click', close);
    box.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    log.addEventListener('click', (e) => {
      const a = e.target.closest('a');
      if (a && a.getAttribute('href').startsWith('#')) close();
    });
    box.querySelector('form').addEventListener('submit', (e) => {
      e.preventDefault();
      const text = input.value.trim();
      if (!text) return;
      sayMine(text);
      input.value = '';
      answer(text);
    });
    say('Hello! What can I help you find? Please do not share private health details here.');
    picks();
  }

  function open(auto) {
    if (!box) build();
    bubble.hidden = true;
    seen = true;
    remember();
    box.hidden = false;
    openBtn.hidden = true;
    if (auto !== true) box.querySelector('.helper-close').focus();
  }

  function close() {
    box.hidden = true;
    openBtn.hidden = false;
    openBtn.focus({ preventScroll: true });
  }

  openBtn.addEventListener('click', () => open());

  if (!seen) {
    setTimeout(() => { if (!seen) bubble.hidden = false; }, 1500);
    /* On phones the greeting puts itself away, so it never sits over the page for long */
    if (window.matchMedia('(max-width: 767px)').matches) {
      const putAway = () => { bubble.hidden = true; seen = true; remember(); };
      setTimeout(putAway, 12000);
      document.querySelectorAll('.phone-bar a').forEach((a) => a.addEventListener('click', putAway));
    }
    /* On computers only, the chat opens by itself once per visit */
    if (window.matchMedia('(min-width: 1200px)').matches) {
      setTimeout(() => { if (!seen && !document.body.classList.contains('is-typing')) open(true); }, 7000);
    }
  }
})();
