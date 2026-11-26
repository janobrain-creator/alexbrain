import './track.js';

// Highlight the nav link for the section in view.
const nav = document.querySelector('.nav');
const navLinks = Array.from(nav.querySelectorAll('a'));
const sections = navLinks.map((a) => document.querySelector(a.getAttribute('href')));

const header = document.querySelector('.topbar') || nav;
let current = -1;

// The active section is the last one whose top has passed just below the sticky header.
// Using positions (not intersection) handles the timeline being nested inside the summary.
function update() {
  const line = header.getBoundingClientRect().bottom + Math.min(120, window.innerHeight * 0.2);
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  let i = -1;
  sections.forEach((s, j) => {
    if (s.getBoundingClientRect().top <= line) i = j;
  });
  if (atBottom) i = sections.length - 1;
  if (i === current) return;
  current = i;
  navLinks.forEach((a, j) => a.classList.toggle('active', i === j));
  // Scroll only the nav strip; scrollIntoView would interrupt page scrolling.
  const link = navLinks[i];
  if (link && nav.scrollWidth > nav.clientWidth) {
    nav.scrollTo({ left: link.offsetLeft - (nav.clientWidth - link.offsetWidth) / 2, behavior: 'smooth' });
  }
}

let ticking = false;
window.addEventListener(
  'scroll',
  () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      update();
    });
  },
  { passive: true }
);
window.addEventListener('resize', update);
update();
