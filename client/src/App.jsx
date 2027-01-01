import { useEffect, useState } from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowUp, Github, Linkedin, Mail, Sparkles } from 'lucide-react';
import Navbar, { PlanetLogo } from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import Admin from './pages/Admin.jsx';
import { profile } from './data/portfolio.js';

function Footer() {
  return (
    <footer className="border-t border-violet-400/20 px-4 pb-[max(2rem,env(safe-area-inset-bottom))] pt-8 sm:px-6">
      <div className="mx-auto grid max-w-[1500px] items-center gap-5 text-center md:grid-cols-[1fr_auto_1fr] md:text-left">
        <Link to="/" className="inline-flex min-h-11 items-center justify-center gap-2.5 font-display text-xl font-bold md:justify-self-start">
          <PlanetLogo size={36} />
          <span>
            Hammad
          </span>
        </Link>
        <p className="muted inline-flex flex-wrap items-center justify-center gap-2 text-center font-medium">
          Building a better digital future together
          <Sparkles className="text-amber-300" size={16} aria-hidden="true" />
        </p>
        <p className="muted text-sm md:justify-self-end md:text-right">
          © 2026 Muhammad Hammad Matloob. All rights reserved.
        </p>
      </div>
      <div className="mx-auto mt-6 flex max-w-[1500px] flex-wrap items-center justify-center gap-x-5 gap-y-3 border-t border-violet-400/10 pt-5 text-sm font-bold md:justify-between">
        <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-x-5 gap-y-2">
          {['About', 'Skills', 'Projects', 'Experience', 'Services', 'Blog', 'Contact'].map((label) => (
            <a key={label} href={`/#${label.toLowerCase()}`} className="footer-link muted inline-flex min-h-11 items-center hover:text-cyan-300">
              {label}
            </a>
          ))}
          <Link to="/admin" className="inline-flex min-h-11 items-center text-cyan-300">Admin</Link>
        </nav>
        <div className="flex items-center gap-3">
          {profile.github ? (
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="glass grid h-11 w-11 place-items-center rounded-full">
              <Github size={18} />
            </a>
          ) : null}
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="glass grid h-11 w-11 place-items-center rounded-full">
            <Linkedin size={18} />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email" className="glass grid h-11 w-11 place-items-center rounded-full">
            <Mail size={18} />
          </a>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="btn-primary !min-h-11 !min-w-11 !px-3 !py-2"
          >
            <ArrowUp size={18} />
          </button>
        </div>
      </div>
    </footer>
  );
}


function ScrollProgressButton() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.4 });
  const dashOffset = useTransform(progress, [0, 1], [126, 0]);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 24, scale: 0.85 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.85 }}
          whileHover={{ y: -4 }}
          whileTap={{ scale: 0.92 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="glass glass-strong fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-[max(1.25rem,env(safe-area-inset-right))] z-50 grid h-14 w-14 place-items-center rounded-full text-cyan-200 shadow-glow"
        >
          <svg viewBox="0 0 48 48" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden="true">
            <circle cx="24" cy="24" r="20" fill="none" stroke="rgba(139,92,246,.25)" strokeWidth="3" />
            <motion.circle
              cx="24" cy="24" r="20" fill="none"
              stroke="url(#scroll-progress-gradient)" strokeWidth="3" strokeLinecap="round"
              strokeDasharray="126" style={{ strokeDashoffset: dashOffset }}
            />
            <defs>
              <linearGradient id="scroll-progress-gradient" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#22d3ee" />
              </linearGradient>
            </defs>
          </svg>
          <ArrowUp size={20} className="relative z-10 animate-bounce" />
        </motion.button>
      ) : null}
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <>
      <a href="#home" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:font-bold focus:text-slate-950">
        Skip to content
      </a>
      <div className="cosmos" aria-hidden="true">
        <span className="nebula one" />
        <span className="nebula two" />
        <span className="shooting-star one" />
        <span className="shooting-star two" />
        <span className="floating-planet one" />
        <span className="floating-planet two" />
      </div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin" element={<Admin />} />
        <Route
          path="*"
          element={
            <main className="section-shell grid min-h-screen place-items-center pt-32 text-center">
              <div>
                <div className="planet mx-auto h-32 w-32" />
                <h1 className="mt-8 font-display text-[clamp(2.25rem,9vw,3rem)] font-bold">Lost in space</h1>
                <p className="muted mt-4">This orbit does not exist in Hammad.</p>
                <Link to="/" className="btn-primary mt-7">Return home</Link>
              </div>
            </main>
          }
        />
      </Routes>
      <Footer />
      <ScrollProgressButton />
    </>
  );
}
