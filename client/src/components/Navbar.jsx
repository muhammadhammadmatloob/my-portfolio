import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Menu, Moon, Sun, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext.jsx';

const links = [
  ['Home', 'home'],
  ['About', 'about'],
  ['Skills', 'skills'],
  ['Projects', 'projects'],
  ['Experience', 'experience'],
  ['Services', 'services'],
  ['Blog', 'blog'],
  ['Contact', 'contact']
];

export function PlanetLogo({ size = 40 }) {
  return (
    <span className="logo-planet" style={{ width: size, height: size }} aria-hidden="true">
      <span className="logo-planet-ring" />
    </span>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (location.pathname !== '/') return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-38% 0px -52% 0px' }
    );
    links.forEach(([, id]) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, [location.pathname]);

  const goTo = (id) => {
    setOpen(false);
    if (location.pathname !== '/') {
      window.location.href = `/#${id}`;
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="fixed inset-x-0 top-[max(0.75rem,env(safe-area-inset-top))] z-50 px-3 sm:top-[max(1.25rem,env(safe-area-inset-top))] sm:px-6">
      <div className="nav-bar mx-auto flex max-w-[1500px] items-center justify-between gap-2 sm:gap-3">
        <button type="button" onClick={() => goTo('home')} className="flex min-h-11 min-w-0 shrink items-center gap-2 pl-1.5 text-left sm:gap-2.5" aria-label="Hammad home">
          <PlanetLogo />
          <span className="whitespace-nowrap font-display text-[15px] font-bold tracking-tight min-[400px]:text-xl">
            Hammad
          </span>
        </button>

        <nav
          aria-label="Primary navigation"
          className={`nav-pill glass hidden items-center gap-0.5 rounded-full p-1.5 xl:flex ${scrolled ? 'shadow-glow' : ''}`}
        >
          {links.map(([label, id]) => {
            const isActive = active === id && location.pathname === '/';
            return (
              <button
                key={id}
                type="button"
                onClick={() => goTo(id)}
                aria-current={isActive ? 'true' : undefined}
                className={`relative inline-flex min-h-11 items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-semibold transition 2xl:px-4 ${
                  isActive ? 'text-white' : 'muted hover:text-white'
                }`}
              >
                {isActive ? (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-600 to-blue-600 shadow-[0_8px_24px_rgba(124,58,237,.45)]"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    aria-hidden="true"
                  />
                ) : null}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  {id === 'home' ? <Home size={15} /> : null}
                  {label}
                </span>
              </button>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            className="glass flex min-h-11 items-center gap-1 rounded-full p-1 transition hover:scale-105 active:scale-95 sm:p-1.5"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            <span className={`grid h-8 w-5 place-items-center rounded-full min-[400px]:w-8 ${theme === 'light' ? 'bg-gradient-to-br from-violet-500 to-blue-600 text-white' : 'muted'}`}>
              <Sun size={16} />
            </span>
            <span className={`grid h-8 w-5 place-items-center rounded-full min-[400px]:w-8 ${theme === 'dark' ? 'bg-gradient-to-br from-violet-500 to-blue-600 text-white' : 'muted'}`}>
              <Moon size={16} />
            </span>
          </button>
          <button type="button" onClick={() => goTo('contact')} className="btn-primary hidden !min-h-11 !px-4 !py-2 text-sm 2xl:inline-flex">
            Hire Me
          </button>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="glass grid h-11 w-11 shrink-0 place-items-center rounded-full xl:hidden"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0, y: -14, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -14, scale: 0.98 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="nav-menu glass glass-strong mx-auto mt-2 grid max-h-[calc(100dvh-6.5rem)] max-w-[1500px] gap-1 overflow-y-auto overscroll-contain rounded-3xl p-3 xl:hidden"
        >
          {links.map(([label, id]) => (
            <button
              key={id}
              type="button"
              onClick={() => goTo(id)}
              className={`flex min-h-12 items-center rounded-2xl px-4 py-3 text-left font-semibold ${
                active === id ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white' : 'muted'
              }`}
            >
              {label}
            </button>
          ))}
          <button type="button" onClick={() => goTo('contact')} className="flex min-h-12 items-center rounded-2xl px-4 py-3 text-left font-semibold text-cyan-300">
            Hire Me
          </button>
          <Link to="/admin" onClick={() => setOpen(false)} className="flex min-h-12 items-center rounded-2xl px-4 py-3 font-semibold text-cyan-300">
            Admin Dashboard
          </Link>
        </motion.div>
      ) : null}
      </AnimatePresence>
    </header>
  );
}
