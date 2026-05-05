import { useEffect } from 'react';

/**
 * Handles:
 *  - Sticky nav `.scrolled` after 40px
 *  - Topbar hide on scroll-down (>140px), show on scroll-up
 *  - Side year indicator visibility
 *  - Hero parallax on #heroImg
 *  - Top progress bar width
 *  - IntersectionObserver-driven .reveal → .in
 */
export default function NavBehavior() {
  useEffect(() => {
    const nav = document.getElementById('nav');
    const topbar = document.getElementById('topbar');
    const prog = document.getElementById('progress');
    const sideYear = document.getElementById('sideYear');
    const heroImg = document.getElementById('heroImg');
    let lastY = 0;
    let raf = 0;

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        nav?.classList.toggle('scrolled', y > 40);
        if (topbar && nav) {
          if (y > 140 && y > lastY) {
            topbar.style.transform = 'translateY(-100%)';
            nav.style.top = '0px';
          } else {
            topbar.style.transform = 'translateY(0)';
            nav.style.top = '38px';
          }
        }
        lastY = y;
        if (prog) {
          const max = document.body.scrollHeight - window.innerHeight;
          prog.style.width = `${(y / max) * 100}%`;
        }
        if (sideYear) {
          const max = document.body.scrollHeight - window.innerHeight;
          sideYear.classList.toggle('show', y > window.innerHeight * 0.6 && y < max - 400);
        }
        if (heroImg && y < window.innerHeight * 1.2) {
          heroImg.style.transform = `translateY(${y * 0.18}px) scale(1.05)`;
        }
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' },
    );
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

    return () => {
      window.removeEventListener('scroll', onScroll);
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}
