import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import content from './content.html?raw';
import './styles.css';
import Eece503 from './Eece503.jsx';

/* Elements that fade up as they scroll into view (in addition to anything already marked .reveal). */
const REVEAL = '.section-head, .story-quote, .story-text, .toolkit > div, .contact > *';
/* Groups whose children enter one after another. */
const STAGGER = ['.beyond-grid', '.timeline', '.tool-list', '.contact'];

export default function App() {
  // The EECE 503I section is interactive, so it is a React component mounted into its slot in content.html.
  const [courseSlot, setCourseSlot] = useState(null);
  useEffect(() => { setCourseSlot(document.getElementById('eece503')); }, []);

  useEffect(() => {
    const year = document.querySelector('#year');
    if (year) year.textContent = new Date().getFullYear();
    const cleanups = [];

    /* mobile menu */
    const menu = document.querySelector('.menu');
    const nav = document.querySelector('#navlinks');
    const setOpen = isOpen => {
      nav.classList.toggle('open', isOpen);
      menu.setAttribute('aria-expanded', String(isOpen));
      menu.textContent = isOpen ? '✕' : '☰';
    };
    const toggle = () => setOpen(!nav.classList.contains('open'));
    const close = () => setOpen(false);
    const onKey = e => { if (e.key === 'Escape') close(); };
    menu?.addEventListener('click', toggle);
    window.addEventListener('keydown', onKey);
    const links = [...nav.querySelectorAll('a')];
    links.forEach(a => a.addEventListener('click', close));
    cleanups.push(() => { menu?.removeEventListener('click', toggle); window.removeEventListener('keydown', onKey); links.forEach(a => a.removeEventListener('click', close)); });

    /* scroll progress + compact header */
    const header = document.querySelector('.nav');
    const bar = document.querySelector('.progress');
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        bar?.style.setProperty('--p', max > 0 ? Math.min(1, window.scrollY / max).toFixed(4) : 0);
        header?.classList.toggle('scrolled', window.scrollY > 12);
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    cleanups.push(() => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); });

    /* reveals, with a slight stagger inside groups */
    document.querySelectorAll(REVEAL).forEach(el => el.classList.add('reveal'));
    STAGGER.forEach(sel => document.querySelectorAll(sel).forEach(group =>
      [...group.children].forEach((el, i) => el.style.setProperty('--d', `${Math.min(i, 5) * 110}ms`))));
    const reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('visible'); io.unobserve(entry.target); }
      }), { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
      reveals.forEach(el => io.observe(el));

      /* active section in the navigation */
      const byId = Object.fromEntries(links.filter(a => a.hash).map(a => [a.hash.slice(1), a]));
      const spy = new IntersectionObserver(entries => entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        links.forEach(a => { a.classList.remove('active'); a.removeAttribute('aria-current'); });
        const link = byId[entry.target.id];
        if (link) { link.classList.add('active'); link.setAttribute('aria-current', 'true'); }
      }), { rootMargin: '-45% 0px -54% 0px' });
      document.querySelectorAll('main > section[id]').forEach(s => spy.observe(s));
      cleanups.push(() => { io.disconnect(); spy.disconnect(); });
    } else reveals.forEach(el => el.classList.add('visible'));

    return () => cleanups.forEach(fn => fn());
  }, []);

  return <>
    <div className="progress" aria-hidden="true" />
    <div dangerouslySetInnerHTML={{ __html: content }} />
    {courseSlot && createPortal(<Eece503 />, courseSlot)}
  </>;
}
