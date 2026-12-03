import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import content from './content.html?raw';
import './styles.css';
import Eece503 from './Eece503.jsx';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  // The EECE 503I section is interactive, so it is a React component mounted into its slot in content.html.
  const [courseSlot, setCourseSlot] = useState(null);
  useEffect(() => { setCourseSlot(document.getElementById('eece503')); }, []);
  useEffect(() => {
    const year = document.querySelector('#year');
    if (year) year.textContent = new Date().getFullYear();
    const menu = document.querySelector('.menu');
    const nav = document.querySelector('#navlinks');
    const toggle = () => {
      const isOpen = nav.classList.toggle('open');
      menu.setAttribute('aria-expanded', String(isOpen));
      menu.textContent = isOpen ? '✕' : '☰';
      setMenuOpen(isOpen);
    };
    const close = () => {
      nav.classList.remove('open');
      menu.setAttribute('aria-expanded', 'false');
      menu.textContent = '☰';
      setMenuOpen(false);
    };
    menu?.addEventListener('click', toggle);
    const links = [...document.querySelectorAll('nav a')];
    links.forEach(a => a.addEventListener('click', close));
    let observer;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
      }), { threshold: 0.08 });
      document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    } else document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
    return () => { menu?.removeEventListener('click', toggle); links.forEach(a => a.removeEventListener('click', close)); observer?.disconnect(); };
  }, []);
  return <>
    <div dangerouslySetInnerHTML={{ __html: content }} />
    {courseSlot && createPortal(<Eece503 />, courseSlot)}
  </>;
}
