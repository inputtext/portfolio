import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate, useNavigationType } from 'react-router';
import { prefersReducedMotion } from './motion.js';

const CurtainContext = createContext(null);

function shouldAnimate(event) {
  return !event.defaultPrevented && event.button === 0 && !event.metaKey &&
    !event.ctrlKey && !event.shiftKey && !event.altKey && !prefersReducedMotion();
}

export function Curtain({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const navigationType = useNavigationType();
  const positions = useRef(new Map());
  const timers = useRef([]);
  const active = useRef(false);
  const [phase, setPhase] = useState('');

  useEffect(() => {
    const previous = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';
    return () => {
      window.history.scrollRestoration = previous;
    };
  }, []);

  useLayoutEffect(() => {
    const { key, hash } = location;
    const saved = navigationType === 'POP' ? positions.current.get(key) : undefined;
    const target = hash && document.getElementById(hash.slice(1));
    if (saved !== undefined) {
      window.scrollTo({ top: saved, behavior: 'instant' });
    } else if (target) {
      target.scrollIntoView({ behavior: 'instant' });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }

    const save = () => positions.current.set(key, window.scrollY);
    save();
    window.addEventListener('scroll', save, { passive: true });
    return () => window.removeEventListener('scroll', save);
  }, [location, navigationType]);

  useEffect(() => {
    if (navigationType !== 'POP') return;
    timers.current.forEach(clearTimeout);
    timers.current = [];
    active.current = false;
    setPhase('');
  }, [location.key, navigationType]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  function animate(event, action, delay) {
    event.preventDefault();
    if (active.current) return;
    timers.current.forEach(clearTimeout);
    active.current = true;
    setPhase('enter');

    timers.current = [
      setTimeout(action, delay),
      setTimeout(() => {
        active.current = false;
        setPhase('exit');
      }, 650),
      setTimeout(() => {
        setPhase('');
        active.current = false;
        timers.current = [];
      }, 1350),
    ];
  }

  function scrollToSection(event, id) {
    const target = document.getElementById(id);
    if (shouldAnimate(event) && target) {
      animate(event, () => target.scrollIntoView({ behavior: 'smooth' }), 300);
    }
  }

  function followRoute(event, to) {
    if (shouldAnimate(event)) {
      positions.current.set(location.key, window.scrollY);
      animate(event, () => navigate(to), 650);
    }
  }

  return (
    <CurtainContext.Provider value={{ scrollToSection, followRoute }}>
      <div className={`transition-layer ${phase}`} aria-hidden="true" />
      {children}
    </CurtainContext.Provider>
  );
}

export function useCurtain() {
  return useContext(CurtainContext);
}

export function CurtainLink({ to, ...props }) {
  const { followRoute } = useCurtain();
  return <Link {...props} to={to} onClick={event => followRoute(event, to)} />;
}
