import React, { useCallback, useEffect, useRef, useState } from 'react';
import './eece503.css';

/* ============================================================
   EECE 503I — The Business of Engineering
   Shared team materials (Xiaomi Lebanon, Sales Strategies, guest
   session) come from the team's original course files. Anything
   individual to another teammate is deliberately left out.
   ============================================================ */

const DOCS = '/documents/eece503i/';
const IMG = '/images/eece503i/xiaomi-final/';
const COVERS = '/images/eece503i/covers/'; // page 1 of each PDF

/* The campaign film is hosted on YouTube (published by the team). */
const FILM_URL = 'https://youtu.be/vGdtx6T53Qs';
const FILM_ID = 'vGdtx6T53Qs';

const FINAL_PDF = DOCS + 'xiaomi-lebanon-final-presentation.pdf';
const FINAL_PDF_NAME = 'Xiaomi-Lebanon-Final-Presentation.pdf';
const SLIDE_COUNT = 49;

const pad = n => String(n).padStart(2, '0');
const slideSrc = n => `${IMG}slides/slide-${pad(n)}.jpg`;
const thumbSrc = n => `${IMG}thumbs/slide-${pad(n)}.jpg`;

/* Slide titles, taken from the deck itself (alt text and captions). */
const TITLES = [
  'Xiaomi Electric Vehicles in the Lebanese Market', 'Meet our team', 'The campaign film', 'Lebanon launch recommendation',
  'You may have already seen one.', 'Could one showroom sell 90 cars a year?', 'From your pocket to your driveway', 'Xiaomi tripled its annual vehicle deliveries.',
  'Human, Car, Home', 'Three cars. Three different jobs.', 'The daily-drive sedan.', 'Space for the whole family.',
  'Our performance showcase.', 'Why Lebanon? Why now?', 'The Lebanese market in numbers', 'How big is our opportunity?',
  'Who will actually buy?', 'The competition is already here', 'What else would the buyer test-drive?', 'Why would someone choose Xiaomi?',
  'Two volume models. One halo.', 'From supplier cost to customer price', 'The price must make sense.', 'Direct sales or resellers?',
  'Where should we open?', 'Proposed Xiaomi showroom', 'Local representation & sales channel', 'What could stop a buyer?',
  'Xiaomi Park & Charge Lebanon', 'How do we free up space?', 'Three ways an owner could charge', 'Before putting a charger on the map',
  'Would this change your decision?', 'What would the pilot cost?', 'Charging pilot', 'Who covers the $13,920 gap?',
  'Before the first car is sold', 'Customs, VAT & registration', 'How the vehicles actually arrive', 'Ownership begins after delivery',
  'When an owner reports a fault', 'Who runs the showroom?', 'What does each role cost?', 'Marketing & sales',
  'Direct sales forecast', 'Dealer operating model', 'Opening funding & downside', 'The launch decision', 'Thank you'
];

/* Chapter groupings of the deck's own slides, for quick navigation. */
const CHAPTERS = [
  ['Opening', 1], ['Xiaomi & the cars', 7], ['The market', 14], ['Pricing', 21], ['Showroom & sales', 24],
  ['Park & Charge', 28], ['Imports & service', 37], ['Team & marketing', 42], ['Financials', 45]
];

/* Team roles exactly as shown on slide 2 of the final deck. */
const TEAM = [
  ['Nagham Azzi', 'General Manager'],
  ['Mark Massoud', 'Finance Manager'],
  ['Rayane Chams Bacha', 'Marketing & Sales Manager'],
  ['Mohamad Amin El Darazi', 'Operations & Import Manager', true]
];

/* Slides closest to the Operations & Import role. */
const MY_SLIDES = [25, 27, 39, 42, 45];

/* Every figure below is quoted from the final deck; `slide` links the card to its source slide. */
const HIGHLIGHTS = [
  { k: 'The showroom', big: '1', unit: 'flagship', line: 'One proposed flagship showroom in Hazmieh.', sub: '300 m². Hazmieh scores 8.40/10 in the team’s location model.', slide: 27 },
  { k: 'The launch range', big: '60 / 40', unit: 'SU7 / YU7 mix', line: 'Two volume models. One halo.', sub: 'Year 1: 18 SU7 sedans and 12 YU7 SUVs. The SU7 Ultra has zero forecast sales.', slide: 21 },
  { k: 'The delivery plan', big: '30 → 60 → 90', unit: 'vehicles', line: 'Annual delivery targets for Years 1, 2 and 3.', sub: 'First modeled operating surplus: Year 2.', slide: 6 },
  { k: 'The price', big: '$54,390', unit: 'SU7, incl. VAT', line: 'Our proposed SU7 price.', sub: '$49,000 net + $5,390 VAT, against a $41,500 delivered cost: $7,500 contribution.', slide: 23 },
  { k: 'The market', big: '+16.8%', unit: 'new registrations', line: '12,751 new registrations Jan–Oct 2026, up from 10,917.', sub: 'Battery EVs: 803 of 11,404 new registrations Jan–Sep 2026 (about 7.0%).', slide: 15 },
  { k: 'The opportunity', big: '268', unit: 'reachable buyers', line: 'At 25% assumed reachability, about 268 buyers fit our geography, budget and charging criteria.', sub: '30 Year 1 deliveries require 11.2% of reachable buyers, or 2.8% of annualized EV registrations.', slide: 16 },
  { k: 'Park & Charge', big: '$40,000', unit: 'pilot setup', line: 'Six AC charging points across three properties with reservable parking bays.', sub: 'Annual operating gap of $13,920. Fixed-cost break-even: 6.3 sessions per point per day.', slide: 35 },
  { k: 'The company', big: '9', unit: 'people', line: 'Nine people run the showroom.', sub: '$220,000 Year 1 employment cost: $202,800 in direct salaries plus $17,200 in employer costs and benefits.', slide: 42 }
];

const DOCUMENTS = [
  { n: '01', group: 'Final proposal', file: 'xiaomi-lebanon-final-presentation.pdf', save: FINAL_PDF_NAME, title: 'Xiaomi Lebanon — Final Presentation', desc: 'The complete business proposal: the cars, the Lebanese market, pricing, the Hazmieh showroom, Park & Charge, imports and service, staffing, marketing and the three-year forecast.', meta: '49 slides · 14.4 MB' },
  { n: '02', group: 'The company pitch', file: 'xiaomi-innovation-for-everyone.pdf', save: 'Xiaomi-Innovation-for-Everyone.pdf', title: 'Xiaomi — Innovation for Everyone', desc: 'Who Xiaomi is, where it stands, and our first proposal for launching Xiaomi EVs in Lebanon: a focused model range, direct sales through one showroom, and after-sales support.', meta: '7 slides · 2.4 MB' },
  { n: '03', group: 'Sales strategy work', file: 'sales-strategies.pdf', save: 'Sales-Strategies.pdf', title: 'Sales Strategies', desc: 'How companies decide where to grow and turn that decision into sales: the Ansoff Matrix, the 4 Ps, testing and selling habits, with a Xiaomi SU7 vs. BYD Seal case.', meta: '25 slides · 0.3 MB' },
  { n: '04', group: 'Sales strategy work', file: 'sales-strategies-extra.pdf', save: 'Sales-Strategies-Extra.pdf', title: 'Sales Strategies — Extra', desc: 'Where marketing ends and sales begins, and how our strategic direction connects to Prof. Chebaro’s sales execution framework.', meta: '2 slides · 0.2 MB' }
];

/* Session themes from the class notes of the guest lecture (shared by teammate Rayane Chams Bacha). */
const GUEST_THEMES = [
  ['How you achieve something matters', 'Success is not only about what you achieve, but also how you achieve it.'],
  ['Choose what is right', 'Make decisions based on what you believe is right, rather than taking the wrong path.'],
  ['Have direction', 'Set a direction for yourself and make choices that support it.'],
  ['Your decisions shape your reputation', 'The choices you make over time affect how others see and trust you.'],
  ['Practice leadership and integrity', 'Strong leadership involves acting with integrity and considering how your actions affect others.'],
  ['Look for ways to improve', 'Ask how existing systems and processes could become more efficient and effective.'],
  ['Recognize people’s potential', 'Look for potential in the people you work with and support their growth.'],
  ['Stay true to your values', 'Do not compromise the person you want to become just to achieve something.']
];

const INDEX = [
  { id: 'c5-xiaomi', n: '01', cat: 'Team project · Market entry', title: 'Xiaomi Lebanon', format: 'Film · 49 slides' },
  { id: 'c5-docs', n: '02', cat: 'Team presentations', title: 'Documents & decks', format: '4 PDFs' },
  { id: 'c5-guest', n: '03', cat: 'Guest lecture · Industry', title: 'Guest speaker: Mr. Aziz Stephan', format: 'Session notes' },
  { id: 'c5-individual', n: '04', cat: 'Individual assignments', title: 'Speaking for myself', format: 'Speech · Pitch' }
];

/* ---------- helpers ---------- */

const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

function scrollToId(e, id) {
  const el = document.getElementById(id);
  if (!el) return;
  e?.preventDefault();
  el.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' });
}

const paths = {
  play: <path d="M8 5v14l11-7z" fill="currentColor" stroke="none" />,
  down: <path d="M12 5v14M6 13l6 6 6-6" />,
  left: <path d="M19 12H5M11 6l-6 6 6 6" />,
  right: <path d="M5 12h14M13 6l6 6-6 6" />,
  out: <path d="M7 17 17 7M8 7h9v9" />,
  download: <path d="M12 4v11M7 11l5 5 5-5M5 20h14" />,
  expand: <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  eye: <><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></>
};

function Icon({ name, size = 16 }) {
  return <svg className="c5-ico" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

/* Adds .visible to every .reveal element inside the root once it scrolls into view. */
function useReveal(rootRef) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const els = root.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window) || reducedMotion()) { els.forEach(el => el.classList.add('visible')); return; }
    const io = new IntersectionObserver(entries => entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); }
    }), { threshold: 0.06 });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, [rootRef]);
}

function Label({ n, children }) {
  return <p className="c5-label"><span>{n}</span>{children}</p>;
}

/* ---------- 01 · Xiaomi Lebanon ---------- */

function XiaomiHero() {
  return <header className="c5-hero reveal">
    <div className="c5-hero-bg" aria-hidden="true"><img src={IMG + 'hero-car.jpg'} alt="" /></div>
    <div className="c5-hero-inner">
      <p className="c5-hero-kicker"><span className="c5-chip">FINAL TEAM PROJECT</span>Xiaomi Lebanon · Business &amp; marketing proposal</p>
      <h3 className="c5-hero-title">LEBANON, MEET YOUR <em>NEXT MOVE.</em></h3>
      <p className="c5-hero-desc">Our team’s final business proposal for bringing Xiaomi electric vehicles, the SU7 and YU7, to the Lebanese market, together with the original campaign film we made for it.</p>
      <div className="c5-hero-cta">
        <a className="c5-btn solid" href="#c5-film" onClick={e => scrollToId(e, 'c5-film')}><Icon name="play" /> Watch the commercial</a>
        <a className="c5-btn ghost" href="#c5-deck" onClick={e => scrollToId(e, 'c5-deck')}>Explore the presentation <Icon name="down" /></a>
      </div>
      <div className="c5-hero-stats">
        <div><strong>4</strong><span>Team members</span></div>
        <div><strong>{SLIDE_COUNT}</strong><span>Slides in the final deck</span></div>
        <div><strong>3</strong><span>Planning years</span></div>
        <div><strong>SU7 / YU7</strong><span>Models in proposal</span></div>
      </div>
      <p className="c5-disclaimer">Academic business proposal and student-produced campaign for EECE 503I at the American University of Beirut. Not an official Xiaomi launch; not affiliated with or endorsed by Xiaomi.</p>
    </div>
  </header>;
}

function TeamAndRole({ openSlide }) {
  return <div className="c5-team-grid">
    <div className="c5-panel reveal">
      <Label n="A">THE TEAM</Label>
      <ul className="c5-team">
        {TEAM.map(([name, role, me]) => <li key={name} className={me ? 'me' : ''}>
          <strong>{name}{me && <span className="c5-me">ME</span>}</strong><span>{role}</span>
        </li>)}
      </ul>
      <p className="c5-fine">Roles as presented on slide 2 of the final deck. Presented to Prof. Chebaro.</p>
    </div>
    <div className="c5-panel accent reveal">
      <Label n="B">MY ROLE</Label>
      <h4>Operations &amp; Import Manager</h4>
      <p>My contribution connected the choice of showroom location with the sales channel, staffing needs and the sales forecast. It let me apply the supplier-side experience I gained in Istanbul to a different question: how would we bring a product to customers here?</p>
      <p className="c5-fine">Slides closest to my role:</p>
      <div className="c5-jump">
        {MY_SLIDES.map(n => <button type="button" key={n} onClick={() => openSlide(n)}><b>{pad(n)}</b>{TITLES[n - 1]}</button>)}
      </div>
    </div>
  </div>;
}

function Film() {
  const [playing, setPlaying] = useState(false);
  return <section className="c5-block" id="c5-film" aria-labelledby="c5-film-title">
    <Label n="C">THE COMMERCIAL LAUNCH CAMPAIGN</Label>
    <div className="c5-block-head reveal">
      <h3 id="c5-film-title">The campaign <em>film.</em></h3>
      <div>
        <p>An original film of about four minutes, written, shot and produced by our team as the promotional video for the proposed launch.</p>
        <div className="c5-actions">
          <a className="c5-btn ghost sm" href={FILM_URL} target="_blank" rel="noopener noreferrer">Watch on YouTube <Icon name="out" size={14} /></a>
        </div>
      </div>
    </div>
    <div className="c5-player reveal">
      {playing
        ? <iframe
            src={`https://www.youtube-nocookie.com/embed/${FILM_ID}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
            title="Xiaomi Lebanon — The Campaign Film"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
            allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
        : <button type="button" className="c5-poster" onClick={() => setPlaying(true)} aria-label="Play the campaign film">
            <img src={IMG + 'film-poster.jpg'} alt="The four team members inside a Xiaomi car during the film shoot" loading="lazy" />
            <span className="c5-poster-shade" aria-hidden="true" />
            <span className="c5-play" aria-hidden="true"><Icon name="play" size={30} /></span>
            <span className="c5-poster-copy">
              <small>ORIGINAL FILM · ABOUT 4 MINUTES</small>
              <strong>LEBANON, MEET YOUR <em>NEXT MOVE.</em></strong>
            </span>
          </button>}
    </div>
    <p className="c5-fine c5-film-note">Plays with sound only when you press play. <a href={FILM_URL} target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a></p>
  </section>;
}

function SlideViewer({ slide, setSlide }) {
  const stageRef = useRef(null);
  const stripRef = useRef(null);
  const touch = useRef(null);
  const [fs, setFs] = useState(false); // native or fallback fullscreen
  const [loaded, setLoaded] = useState(false);
  const go = useCallback(d => setSlide(s => Math.min(SLIDE_COUNT, Math.max(1, s + d))), [setSlide]);

  useEffect(() => { setLoaded(false); }, [slide]);

  // keep the active thumbnail visible inside the strip (without scrolling the page)
  useEffect(() => {
    const strip = stripRef.current, el = strip?.querySelector(`[data-n="${slide}"]`);
    if (!strip || !el) return;
    const left = el.offsetLeft - strip.clientWidth / 2 + el.clientWidth / 2;
    strip.scrollTo({ left, behavior: reducedMotion() ? 'auto' : 'smooth' });
  }, [slide]);

  // preload neighbours
  useEffect(() => {
    [slide + 1, slide - 1, slide + 2].forEach(n => { if (n >= 1 && n <= SLIDE_COUNT) { const i = new Image(); i.src = slideSrc(n); } });
  }, [slide]);

  useEffect(() => {
    const onChange = () => setFs(Boolean(document.fullscreenElement || document.webkitFullscreenElement));
    document.addEventListener('fullscreenchange', onChange);
    document.addEventListener('webkitfullscreenchange', onChange);
    return () => { document.removeEventListener('fullscreenchange', onChange); document.removeEventListener('webkitfullscreenchange', onChange); };
  }, []);

  // keyboard: only while fullscreen or while the viewer has focus
  useEffect(() => {
    const onKey = e => {
      const inside = stageRef.current?.contains(document.activeElement);
      if (!fs && !inside) return;
      if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); go(1); }
      else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); go(-1); }
      else if (e.key === 'Home') { e.preventDefault(); setSlide(1); }
      else if (e.key === 'End') { e.preventDefault(); setSlide(SLIDE_COUNT); }
      else if (e.key === 'Escape' && fs && !document.fullscreenElement) setFs(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [fs, go, setSlide]);

  // lock page scroll while in the CSS fallback fullscreen
  useEffect(() => {
    if (!fs || document.fullscreenElement || document.webkitFullscreenElement) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, [fs]);

  const toggleFs = () => {
    const el = stageRef.current;
    const native = document.fullscreenElement || document.webkitFullscreenElement;
    if (native) { (document.exitFullscreen || document.webkitExitFullscreen)?.call(document); return; }
    if (fs) { setFs(false); return; }
    const req = el.requestFullscreen || el.webkitRequestFullscreen;
    if (req) { Promise.resolve(req.call(el)).catch(() => setFs(true)); }
    else setFs(true); // iPhone Safari: no element fullscreen, use the overlay instead
  };

  const onTouchStart = e => { const t = e.touches[0]; touch.current = { x: t.clientX, y: t.clientY }; };
  const onTouchEnd = e => {
    if (!touch.current) return;
    const t = e.changedTouches[0], dx = t.clientX - touch.current.x, dy = t.clientY - touch.current.y;
    touch.current = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.3) go(dx < 0 ? 1 : -1);
  };

  const chapter = [...CHAPTERS].reverse().find(([, s]) => slide >= s)?.[0];
  const title = TITLES[slide - 1];

  return <div className={'c5-viewer' + (fs ? ' is-fs' : '')} ref={stageRef} tabIndex={-1} aria-roledescription="carousel" aria-label="Final presentation slides">
    <div className="c5-viewer-top">
      <span className="c5-counter" aria-live="polite"><b>{pad(slide)}</b> / {SLIDE_COUNT}</span>
      <span className="c5-caption">{chapter} · {title}</span>
      <button type="button" className="c5-icon-btn" onClick={toggleFs} aria-label={fs ? 'Exit fullscreen' : 'View fullscreen'}>
        <Icon name={fs ? 'close' : 'expand'} size={18} />
      </button>
    </div>

    <div className="c5-stage" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      <img key={slide} className={'c5-slide' + (loaded ? ' is-loaded' : '')} src={slideSrc(slide)} onLoad={() => setLoaded(true)}
        alt={`Slide ${slide} of ${SLIDE_COUNT}: ${title}`} draggable="false" />
      <button type="button" className="c5-nav prev" onClick={() => go(-1)} disabled={slide === 1} aria-label="Previous slide"><Icon name="left" size={20} /></button>
      <button type="button" className="c5-nav next" onClick={() => go(1)} disabled={slide === SLIDE_COUNT} aria-label="Next slide"><Icon name="right" size={20} /></button>
      <div className="c5-progress" aria-hidden="true"><i style={{ width: `${slide / SLIDE_COUNT * 100}%` }} /></div>
    </div>

    <div className="c5-chapters" role="group" aria-label="Jump to a chapter">
      {CHAPTERS.map(([name, s], i) => {
        const end = CHAPTERS[i + 1]?.[1] ?? SLIDE_COUNT + 1;
        const on = slide >= s && slide < end;
        return <button type="button" key={name} className={on ? 'on' : ''} aria-pressed={on} onClick={() => setSlide(s)}>{name}</button>;
      })}
    </div>

    <div className="c5-strip" ref={stripRef} role="group" aria-label="All slides">
      {Array.from({ length: SLIDE_COUNT }, (_, i) => i + 1).map(n =>
        <button type="button" key={n} data-n={n} className={n === slide ? 'on' : ''} onClick={() => setSlide(n)} aria-label={`Go to slide ${n}`} aria-current={n === slide ? 'true' : undefined}>
          <img src={thumbSrc(n)} alt="" loading="lazy" /><span>{pad(n)}</span>
        </button>)}
    </div>
  </div>;
}

function Deck({ slide, setSlide }) {
  return <section className="c5-block" id="c5-deck" aria-labelledby="c5-deck-title">
    <Label n="D">THE FINAL TEAM PRESENTATION</Label>
    <div className="c5-block-head reveal">
      <h3 id="c5-deck-title">You expected a spec sheet? <em>We’re here to launch a business.</em></h3>
      <div>
        <p>All {SLIDE_COUNT} slides of the deck we presented: market analysis, pricing, the showroom concept, Park &amp; Charge, imports, staffing, marketing and financial planning. Use the arrows, swipe, or jump to a chapter.</p>
        <div className="c5-actions">
          <a className="c5-btn ghost sm" href={FINAL_PDF} target="_blank" rel="noopener noreferrer">View full PDF <Icon name="out" size={14} /></a>
          <a className="c5-btn ghost sm" href={FINAL_PDF} download={FINAL_PDF_NAME}>Download <Icon name="download" size={14} /></a>
        </div>
      </div>
    </div>
    <SlideViewer slide={slide} setSlide={setSlide} />
  </section>;
}

function Highlights({ openSlide }) {
  return <section className="c5-block" aria-labelledby="c5-hl-title">
    <Label n="E">PROJECT HIGHLIGHTS</Label>
    <div className="c5-block-head reveal">
      <h3 id="c5-hl-title">The plan, <em>in eight numbers.</em></h3>
      <p>Straight from the final deck. Select a card to open the slide it comes from.</p>
    </div>
    <div className="c5-cards">
      {HIGHLIGHTS.map((h, i) =>
        <button type="button" key={h.k} className="c5-card reveal" style={{ transitionDelay: `${(i % 4) * 70}ms` }} onClick={() => openSlide(h.slide)}>
          <span className="c5-card-k">{pad(i + 1)} · {h.k}</span>
          <strong className="c5-card-big">{h.big}</strong>
          <span className="c5-card-unit">{h.unit}</span>
          <span className="c5-card-line">{h.line}</span>
          <span className="c5-card-sub">{h.sub}</span>
          <span className="c5-card-go">SLIDE {pad(h.slide)} <Icon name="out" size={13} /></span>
        </button>)}
    </div>
  </section>;
}

/* ---------- 02 · documents ---------- */

function PdfModal({ doc, onClose }) {
  const closeRef = useRef(null);
  useEffect(() => {
    if (!doc) return;
    const onKey = e => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, [doc, onClose]);
  if (!doc) return null;
  const url = DOCS + doc.file;
  return <div className="c5-modal" role="dialog" aria-modal="true" aria-label={`Preview: ${doc.title}`} onClick={onClose}>
    <div className="c5-modal-box" onClick={e => e.stopPropagation()}>
      <div className="c5-modal-top">
        <div><small>{doc.meta}</small><strong>{doc.title}</strong></div>
        <div className="c5-modal-actions">
          <a className="c5-btn ghost sm" href={url} target="_blank" rel="noopener noreferrer">Open in new tab <Icon name="out" size={14} /></a>
          <a className="c5-btn ghost sm" href={url} download={doc.save}>Download <Icon name="download" size={14} /></a>
          <button type="button" className="c5-icon-btn" onClick={onClose} aria-label="Close preview" ref={closeRef}><Icon name="close" size={18} /></button>
        </div>
      </div>
      <iframe src={url + '#view=FitH'} title={doc.title} />
      <p className="c5-modal-hint">If the preview does not load on your device, use “Open in new tab”.</p>
    </div>
  </div>;
}

function Documents() {
  const [doc, setDoc] = useState(null);
  const close = useCallback(() => setDoc(null), []);
  return <section className="c5-entry" id="c5-docs" aria-labelledby="c5-docs-title">
    <div className="c5-entry-head reveal">
      <span className="kicker">02 / TEAM PRESENTATIONS &amp; SUPPORTING DOCUMENTS</span>
      <h3 id="c5-docs-title">From first pitch <em>to final proposal.</em></h3>
      <p>The decks our team of four prepared and presented during the semester. Preview any document here, open it in a new tab, or download the PDF.</p>
    </div>
    <div className="c5-docs">
      {DOCUMENTS.map(d => <article className="c5-doc reveal" key={d.file}>
        <span className="c5-doc-n">{d.n}</span>
        <button type="button" className="c5-doc-cover" onClick={() => setDoc(d)} aria-label={`Preview ${d.title}`}>
          <img src={COVERS + d.file.replace('.pdf', '.jpg')} alt="" loading="lazy" />
        </button>
        <div className="c5-doc-body">
          <small>{d.group} · Team of 4</small>
          <h4>{d.title}</h4>
          <p>{d.desc}</p>
        </div>
        <div className="c5-doc-side">
          <span className="c5-doc-meta">PDF · {d.meta}</span>
          <div className="c5-doc-actions">
            <button type="button" className="c5-btn solid sm" onClick={() => setDoc(d)}><Icon name="eye" size={14} /> Preview</button>
            <a className="c5-btn ghost sm" href={DOCS + d.file} target="_blank" rel="noopener noreferrer" aria-label={`Open ${d.title} in a new tab`}>Open <Icon name="out" size={14} /></a>
            <a className="c5-btn ghost sm" href={DOCS + d.file} download={d.save} aria-label={`Download ${d.title}`}>Download <Icon name="download" size={14} /></a>
          </div>
        </div>
      </article>)}
    </div>
    <PdfModal doc={doc} onClose={close} />
  </section>;
}

/* ---------- 03 · guest speaker ---------- */

function GuestSpeaker() {
  return <section className="c5-entry" id="c5-guest" aria-labelledby="c5-guest-title">
    <div className="c5-entry-head reveal">
      <span className="kicker">03 / GUEST SPEAKER SESSION</span>
      <h3 id="c5-guest-title">Guest speaker: <em>Mr. Aziz Stephan.</em></h3>
    </div>
    <div className="c5-guest reveal">
      <dl className="c5-guest-meta">
        <div><dt>Speaker</dt><dd>Mr. Aziz Stephan</dd></div>
        <div><dt>Role</dt><dd>CEO of a contracting company</dd></div>
        <div><dt>Date</dt><dd>25 September 2026</dd></div>
        <div><dt>Course</dt><dd>EECE 503I · AUB</dd></div>
      </dl>
      <p className="c5-lead">The guest speaker shared advice about leadership, integrity, decision-making and professional growth. His points focused on both the results we achieve and the choices and behavior behind those results.</p>
      <h4 className="c5-sub">Key themes from the session</h4>
      <ol className="c5-themes">
        {GUEST_THEMES.map(([h, t], i) => <li key={h}><span>{pad(i + 1)}</span><div><strong>{h}</strong><p>{t}</p></div></li>)}
      </ol>
      <p className="c5-fine">Session themes are taken from class notes shared by my teammate Rayane Chams Bacha.</p>
    </div>
  </section>;
}

/* ---------- 04 · individual work ---------- */

function Individual() {
  return <section className="c5-entry" id="c5-individual" aria-labelledby="c5-ind-title">
    <div className="c5-entry-head reveal">
      <span className="kicker">04 / INDIVIDUAL ASSIGNMENTS</span>
      <h3 id="c5-ind-title">Speaking <em>for myself.</em></h3>
      <p>Alongside the team project, EECE 503I asks each student to stand up and speak alone.</p>
    </div>
    <div className="c5-ind-grid">
      <article className="c5-ind reveal">
        <small>ASSIGNMENT 2 · PERSONAL BRANDING</small>
        <h4>Elevator speech</h4>
        <p>A recorded, one-minute elevator speech for a job position the student is seeking. The brief: prepared, passionate, persuasive.</p>
        <span className="c5-pending">My recording will be added here</span>
      </article>
      <article className="c5-ind reveal">
        <small>PUBLIC SPEAKING · SALES &amp; PERSUASION</small>
        <h4>Sales pitch</h4>
        <p>An individual, recorded sales pitch of about one minute.</p>
        <span className="c5-pending">My recording will be added here</span>
      </article>
    </div>
  </section>;
}

/* ---------- section ---------- */

export default function Eece503() {
  const rootRef = useRef(null);
  const [slide, setSlide] = useState(1);
  useReveal(rootRef);
  const openSlide = useCallback(n => { setSlide(n); scrollToId(null, 'c5-deck'); }, []);

  return <div className="c5" ref={rootRef}>
    <div className="section-head">
      <span className="kicker">03 / EECE 503I · BUSINESS OF ENGINEERING</span>
      <h2>Engineering ideas deserve <em>to be heard.</em></h2>
      <p>Coursework in business communication, pitching, teamwork, and translating engineering ideas into a persuasive story. Pick an entry to jump to it.</p>
    </div>

    <div className="c5-index" role="navigation" aria-label="EECE 503I entries">
      {INDEX.map(e => <a key={e.id} href={'#' + e.id} onClick={ev => scrollToId(ev, e.id)} className="c5-index-card reveal">
        <span className="c5-index-n">{e.n}</span>
        <small>{e.cat}</small>
        <strong>{e.title}</strong>
        <span className="c5-index-f">{e.format} <Icon name="down" size={13} /></span>
      </a>)}
    </div>

    <article className="c5-x" id="c5-xiaomi" aria-label="Xiaomi Lebanon business and marketing project">
      <XiaomiHero />
      <TeamAndRole openSlide={openSlide} />
      <Film />
      <Deck slide={slide} setSlide={setSlide} />
      <Highlights openSlide={openSlide} />
    </article>

    <Documents />
    <GuestSpeaker />
    <Individual />
  </div>;
}
