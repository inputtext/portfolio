import { StrictMode, useEffect, useLayoutEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router';
import CaseStudyRoute, { NotFound } from './CaseStudy.jsx';
import Home from './Home.jsx';
import { Curtain } from './navigation.jsx';
import './styles/theme.css';
import './styles/home.css';
import './styles/case-study.css';

function IntroLoader({ loaded, setLoaded }) {
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    let current = 0;
    let finishTimer;
    const interval = setInterval(() => {
      current = Math.min(100, current + Math.floor(Math.random() * 12) + 3);
      setPercent(current);
      if (current === 100) {
        clearInterval(interval);
        finishTimer = setTimeout(() => setLoaded(true), 350);
      }
    }, 90);

    return () => {
      clearInterval(interval);
      clearTimeout(finishTimer);
    };
  }, [setLoaded]);

  return (
    <div className={`loader${loaded ? " done" : ""}`} aria-hidden="true">
      <div className="loader-name">PK</div>
      <div className="loader-percent">{String(percent).padStart(3, '0')}%</div>
    </div>
  );
}

function App() {
  const { pathname } = useLocation();
  const [showIntro] = useState(() => pathname === '/' || pathname === '/portfolio.html');
  const [loaded, setLoaded] = useState(!showIntro);
  const [isDark, setIsDark] = useState(() => {
    try {
      return localStorage.getItem('piyush-theme') === 'dark';
    } catch {
      return false;
    }
  });

  useLayoutEffect(() => {
    document.body.classList.toggle('dark', isDark);
    try {
      localStorage.setItem('piyush-theme', isDark ? 'dark' : 'light');
    } catch {
      // The selected theme still applies in this tab.
    }
  }, [isDark]);

  useLayoutEffect(() => {
    document.body.classList.toggle('loaded', loaded);
  }, [loaded]);

  function toggleTheme() {
    setIsDark(value => !value);
  }

  useEffect(() => {
    const onKeyDown = event => {
      if (event.key.toLowerCase() === 'd' && !event.metaKey && !event.ctrlKey) toggleTheme();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  const theme = { isDark, toggleTheme };
  const home = <Home {...theme} />;
  const caseStudy = <CaseStudyRoute {...theme} />;

  return (
    <Curtain>
      {showIntro && <IntroLoader loaded={loaded} setLoaded={setLoaded} />}
      <Routes>
        <Route path="/" element={home} />
        <Route path="/portfolio.html" element={home} />
        <Route path="/projects/:slug" element={caseStudy} />
        <Route path="/projects/:slug/index.html" element={caseStudy} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Curtain>
  );

}

createRoot(document.getElementById('root')).render(
  <StrictMode><BrowserRouter><App /></BrowserRouter></StrictMode>,
);
