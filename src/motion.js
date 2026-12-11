import { useEffect } from 'react';

export function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function useReveal(root, selector, className, threshold, skipReducedMotion = false) {
  useEffect(() => {
    const elements = root.current.querySelectorAll(selector);
    if (!('IntersectionObserver' in window) || (skipReducedMotion && prefersReducedMotion())) {
      if (!skipReducedMotion) elements.forEach(element => element.classList.add(className));
      return;
    }

    const observer = new IntersectionObserver(entries => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        target.classList.add(className);
        observer.unobserve(target);
      });
    }, { threshold });

    elements.forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, [root, selector, className, threshold, skipReducedMotion]);
}

export function useActiveSection(root, setSection) {
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) setSection(target.id);
      });
    }, { rootMargin: '-35% 0px -55% 0px' });

    root.current.querySelectorAll('section[id]').forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, [root, setSection]);
}

export function useCursor(cursor) {
  useEffect(() => {
    const element = cursor.current;
    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    let frame;

    const move = event => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      element.classList.toggle('active', Boolean(event.target.closest('a, button, .project, .skill')));
    };

    const animate = () => {
      cursorX += (mouseX - cursorX) * .18;
      cursorY += (mouseY - cursorY) * .18;
      element.style.left = cursorX + 'px';
      element.style.top = cursorY + 'px';
      frame = requestAnimationFrame(animate);
    };

    document.addEventListener('mousemove', move);
    animate();
    return () => {
      document.removeEventListener('mousemove', move);
      cancelAnimationFrame(frame);
    };
  }, [cursor]);
}

export function useOrb(orb) {
  useEffect(() => {
    const element = orb.current;
    const move = () => {
      if (window.scrollY < 900) element.style.transform = `translateY(${window.scrollY * .12}px)`;
    };
    window.addEventListener('scroll', move, { passive: true });
    return () => window.removeEventListener('scroll', move);
  }, [orb]);
}

export function moveMagnet(event) {
  const element = event.currentTarget;
  const rect = element.getBoundingClientRect();
  const x = event.clientX - rect.left - rect.width / 2;
  const y = event.clientY - rect.top - rect.height / 2;
  element.style.transform = `translate(${x * .18}px, ${y * .18}px)`;
}

export function resetMagnet(event) {
  event.currentTarget.style.transform = 'translate(0,0)';
}

export function tiltCard(event) {
  if (window.innerWidth <= 800) return;
  const element = event.currentTarget;
  const rect = element.getBoundingClientRect();
  const rotateX = ((event.clientY - rect.top) / rect.height - .5) * -5;
  const rotateY = ((event.clientX - rect.left) / rect.width - .5) * 5;
  element.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.01)`;
}

export function resetTilt(event) {
  event.currentTarget.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
}
