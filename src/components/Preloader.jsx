import { useEffect } from 'react';

// Opens the gate painted by index.html (#dhi-gate) once React has rendered the page.
// First visit in a session: the brand shows for 5s, then the doors swing open.
// Later full page loads in the same session: 2.5s.
const Preloader = () => {
  useEffect(() => {
    const gate = document.getElementById('dhi-gate');
    if (!gate) return undefined;

    let firstVisit = true;
    try {
      firstVisit = !sessionStorage.getItem('dhi_visited');
      sessionStorage.setItem('dhi_visited', '1');
    } catch {
      /* storage blocked: treat as first visit */
    }

    // Owner asked for the gate to stay at least 5 seconds on a new visit; reloads in the same session get 2.5s.
    // Inside the installed phone app the gate acts as a splash screen, so keep it short (1.2s).
    const standalone = window.matchMedia?.('(display-mode: standalone)').matches || window.navigator.standalone === true;
    const wait = Math.max(0, (standalone ? 1200 : firstVisit ? 5000 : 2500) - performance.now());
    const timers = [];
    timers.push(setTimeout(() => {
      gate.classList.add('open');
      timers.push(setTimeout(() => gate.remove(), 1400));
    }, wait));
    return () => timers.forEach(clearTimeout);
  }, []);

  return null;
};

Preloader.displayName = 'Preloader';
export default Preloader;
