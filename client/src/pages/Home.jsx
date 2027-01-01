import heroBackground from '../assets/art/hero-astronaut-laptop.webp';
import hammadPortrait from '../assets/hammad-portrait.jpg';
import cvPdf from '../assets/Muhammad-Hammad-Matloob-CV.pdf';
import softwareEdu from '../assets/education/software.svg';
import electricalEdu from '../assets/education/electrical.svg';
import scienceEdu from '../assets/education/science.svg';
import planetFrontend from '../assets/art/planet-frontend.svg';
import planetBackend from '../assets/art/planet-backend.svg';
import planetDesign from '../assets/art/planet-design.svg';
import planetAi from '../assets/art/planet-ai.svg';
import artResumeForge from '../assets/art/project-resumeforge.webp';
import artFlightForge from '../assets/art/project-flightforge.webp';
import artHammad from '../assets/art/hero-astronaut-laptop.webp';
import artScanner from '../assets/art/project-scanner.webp';
import artSatellite from '../assets/art/art-satellite.svg';
import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Box,
  Atom,
  BookOpen,
  BrainCircuit,
  BriefcaseBusiness,
  Code2,
  Cpu,
  Database,
  Download,
  Facebook,
  Figma,
  Gem,
  Github,
  GraduationCap,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
  MonitorSmartphone,
  Palette,
  Phone,
  Rocket,
  Satellite,
  Send,
  Server,
  Smartphone,
  Sparkles,
  Star,
  User,
  Youtube,
  Zap
} from 'lucide-react';
import Astronaut from '../components/Astronaut.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { Reveal, Tilt, staggerContainer, staggerItem } from '../components/motion.jsx';
import { fallbackContent } from '../data/portfolio.js';
import { api } from '../services/api.js';

const skillIcons = {
  'React.js': Atom,
  JavaScript: Code2,
  HTML5: Code2,
  CSS3: Palette,
  'Tailwind CSS': Layers3,
  Bootstrap: Layers3,
  'Responsive Design': MonitorSmartphone,
  'Node.js': Server,
  'Express.js': Server,
  'Database Systems': Database,
  Figma,
  Framer: Sparkles,
  Wireframing: Layers3,
  Prototyping: MonitorSmartphone,
  'Artificial Intelligence': BrainCircuit,
  'Machine Learning': BrainCircuit,
  'Agentic AI': Cpu,
  'Prompt Engineering': Sparkles,
  Flutter: Smartphone,
  Python: Code2,
  'Oracle APEX': Database,
  SQL: Database,
  'PL/SQL': Database,
};

// Generic category planet art (reference design: no brand logos in the galaxy).
const categoryArt = [
  [/front|programming|additional/i, planetFrontend],
  [/back|full stack/i, planetBackend],
  [/ui|ux|design/i, planetDesign],
  [/ai|machine/i, planetAi]
];
const artForCategory = (category = '') => (categoryArt.find(([re]) => re.test(category)) || [null, planetFrontend])[1];
const ringColors = ['#38bdf8', '#2dd4bf', '#f472b6', '#fbbf24', '#a78bfa'];
export const projectArt = (title = '') => {
  if (/resumeforge/i.test(title)) return artResumeForge;
  if (/flightforge/i.test(title)) return artFlightForge;
  if (/scanner/i.test(title)) return artScanner;
  return artHammad;
};

const educationImages = [softwareEdu, electricalEdu, scienceEdu];

const serviceIcons = [Code2, Atom, Palette, Figma, MonitorSmartphone, Server];

function normalizeContent(data) {
  if (!data) return fallbackContent;
  return {
    profile: { ...fallbackContent.profile, ...(data.profile || {}) },
    skillGroups: data.skillGroups?.length ? data.skillGroups : fallbackContent.skillGroups,
    projects: data.projects?.length ? data.projects : fallbackContent.projects,
    experience: data.experience?.length ? data.experience : fallbackContent.experience,
    education: data.education?.length ? data.education : fallbackContent.education,
    services: data.services?.length ? data.services : fallbackContent.services,
    blogPosts: data.blogPosts || []
  };
}

export default function Home() {
  const [content, setContent] = useState(fallbackContent);
  const [skillFilter, setSkillFilter] = useState('All');
  const [projectFilter, setProjectFilter] = useState('All');
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '', website: '' });
  const [formState, setFormState] = useState({ status: 'idle', message: '' });

  useEffect(() => {
    api.getPortfolio().then((data) => setContent(normalizeContent(data))).catch(() => setContent(fallbackContent));
    api.trackVisit(window.location.pathname);
  }, []);

  const { profile, skillGroups, projects, experience, education, services, blogPosts } = content;
  const allSkills = useMemo(
    () => skillGroups.flatMap((group) => group.skills.map((skill) => ({ skill, category: group.category }))),
    [skillGroups]
  );
  const visibleSkills = skillFilter === 'All' ? allSkills : allSkills.filter((item) => item.category === skillFilter);
  // Galaxy shows up to 12 planets, balanced across categories so all 4 planet artworks appear.
  const galaxySkills = skillFilter === 'All'
    ? skillGroups.flatMap((group) => group.skills.slice(0, 3).map((skill) => ({ skill, category: group.category }))).slice(0, 12)
    : visibleSkills.slice(0, 12);
  const projectCategories = ['All', ...new Set(projects.map((project) => project.category).filter(Boolean))];
  const visibleProjects = projectFilter === 'All' ? projects : projects.filter((project) => project.category === projectFilter);
  const technologyCount = new Set(allSkills.map((item) => item.skill)).size;
  const featuredSkills = ['React.js', 'JavaScript', 'Tailwind CSS', 'Node.js', 'Express.js', 'Figma', 'Framer', 'Python', 'Flutter', 'HTML5', 'CSS3', 'Bootstrap']
    .filter((skill) => allSkills.some((item) => item.skill === skill));

  const socials = [
    profile.github && { label: 'GitHub', href: profile.github, Icon: Github },
    profile.linkedin && { label: 'LinkedIn', href: profile.linkedin, Icon: Linkedin },
    profile.facebook && { label: 'Facebook', href: profile.facebook, Icon: Facebook },
    profile.youtube && { label: 'YouTube', href: profile.youtube, Icon: Youtube },
    profile.email && { label: 'Email', href: `mailto:${profile.email}`, Icon: Mail }
  ].filter(Boolean);

  const submitContact = async (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.subject.trim() || !form.message.trim()) {
      setFormState({ status: 'error', message: 'Please complete every field before sending.' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setFormState({ status: 'error', message: 'Please enter a valid email address.' });
      return;
    }
    setFormState({ status: 'loading', message: '' });
    try {
      await api.sendMessage(form);
      setForm({ name: '', email: '', subject: '', message: '', website: '' });
      setFormState({ status: 'success', message: 'Message received. Thank you for connecting across the universe.' });
    } catch (error) {
      setFormState({
        status: 'error',
        message: `${error.message} You can also email me directly at ${profile.email}.`
      });
    }
  };

  const reduceMotion = useReducedMotion();
  const heroMouseX = useMotionValue(0);
  const heroMouseY = useMotionValue(0);
  const smoothX = useSpring(heroMouseX, { stiffness: 55, damping: 18, mass: 0.7 });
  const smoothY = useSpring(heroMouseY, { stiffness: 55, damping: 18, mass: 0.7 });
  const bgParallaxX = useTransform(smoothX, [-0.5, 0.5], [10, -10]);
  const bgParallaxY = useTransform(smoothY, [-0.5, 0.5], [8, -8]);
  const planetParallaxX = useTransform(smoothX, [-0.5, 0.5], [-16, 16]);
  const planetParallaxY = useTransform(smoothY, [-0.5, 0.5], [-12, 12]);
  const visualParallaxX = useTransform(smoothX, [-0.5, 0.5], [-24, 24]);
  const visualParallaxY = useTransform(smoothY, [-0.5, 0.5], [-16, 16]);
  const statsParallaxX = useTransform(smoothX, [-0.5, 0.5], [-34, 34]);
  const statsParallaxY = useTransform(smoothY, [-0.5, 0.5], [-22, 22]);
  const textParallaxX = useTransform(smoothX, [-0.5, 0.5], [7, -7]);

  const handleHeroMouse = (event) => {
    if (reduceMotion) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    heroMouseX.set((event.clientX - rect.left) / rect.width - 0.5);
    heroMouseY.set((event.clientY - rect.top) / rect.height - 0.5);
  };
  const resetHeroMouse = () => { heroMouseX.set(0); heroMouseY.set(0); };

  const timelineRef = useRef(null);
  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ['start 78%', 'end 45%']
  });
  const timelineScale = useSpring(timelineProgress, { stiffness: 90, damping: 26, mass: 0.5 });


  return (
    <main>
      <section id="home" className="hero-section relative overflow-hidden pt-28 sm:pt-32" onMouseMove={handleHeroMouse} onMouseLeave={resetHeroMouse}>
        {/* Reference hero: ONE large astronaut image right/full-height (desktop), copy left over navy fade */}
        <motion.div className="pointer-events-none absolute right-0 top-0 hidden h-[780px] w-[70%] lg:block" style={{ x: bgParallaxX, y: bgParallaxY }} aria-hidden="true">
          <img src={heroBackground} alt="" className="h-full w-full object-cover object-[18%_58%]" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#030817_0%,rgba(3,8,23,.72)_14%,rgba(3,8,23,.22)_42%,transparent_68%),linear-gradient(0deg,#030817_0%,transparent_30%),linear-gradient(180deg,rgba(3,8,23,.5),transparent_28%)]" />
        </motion.div>
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_82%_18%,rgba(124,58,237,.34),transparent_52%),radial-gradient(ellipse_at_8%_88%,rgba(37,99,235,.24),transparent_55%)] lg:hidden" aria-hidden="true" />
        {/* floating glass chips over the planet (desktop) */}
        <div className="pointer-events-none absolute right-[34%] top-[210px] z-20 hidden lg:block" aria-hidden="true">
          <span className="hero-chip float-slow"><Atom size={16} className="text-cyan-300" /> React.js</span>
        </div>
        <div className="pointer-events-none absolute right-[6%] top-[330px] z-20 hidden lg:block" aria-hidden="true">
          <span className="hero-chip float-slow" style={{ animationDelay: '-2s' }}><Figma size={16} className="text-pink-300" /> Figma</span>
        </div>
        <div className="pointer-events-none absolute right-[47%] top-[612px] z-20 hidden lg:block" aria-hidden="true">
          <span className="hero-chip float-slow" style={{ animationDelay: '-4s' }}><Server size={16} className="text-emerald-300" /> Node.js</span>
        </div>
        <motion.p
          initial={{ opacity: 0, rotate: -16, scale: 0.85 }}
          animate={{ opacity: 1, rotate: -8, scale: 1 }}
          transition={{ delay: 0.85, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{ x: statsParallaxX }}
          className="script-font pointer-events-none absolute right-[17%] top-[452px] z-20 hidden text-[2rem] text-violet-100 drop-shadow-[0_2px_14px_rgba(139,92,246,.9)] lg:block"
          aria-hidden="true"
        >
          Dream · Code · Create
        </motion.p>
        {/* vertical glass stats card, bottom-right (desktop) */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          style={{ x: statsParallaxX, y: statsParallaxY }}
          className="glass glass-strong absolute right-[3%] top-[560px] z-20 hidden w-[212px] rounded-3xl p-5 lg:block"
        >
          {[
            [Gem, `${projects.length}+`, 'Projects'],
            [BriefcaseBusiness, `${experience.length}`, 'Professional Roles'],
            [Star, '∞', 'Dedication']
          ].map(([Icon, value, label]) => (
            <motion.div key={label} variants={staggerItem} className="flex items-center gap-3.5 border-b border-white/10 py-2.5 first:pt-0 last:border-0 last:pb-0">
              <Icon className="shrink-0 text-cyan-300" size={24} />
              <span>
                <span className="block font-display text-xl font-bold leading-6">{value}</span>
                <span className="muted block text-xs font-semibold">{label}</span>
              </span>
            </motion.div>
          ))}
        </motion.div>
        <div className="ref-shell relative z-10">
          <div className="lg:min-h-[640px] lg:py-16">
            <motion.div variants={staggerContainer} initial="hidden" animate="visible" style={{ x: textParallaxX }} className="min-w-0 max-w-[640px] py-4 sm:py-6">
              <motion.span variants={staggerItem} className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-violet-400/35 bg-slate-950/45 px-4 py-2 text-left text-[0.82rem] font-semibold leading-snug backdrop-blur sm:text-sm">
                <span className="pulse-dot h-2.5 w-2.5 shrink-0 rounded-full bg-green-400" />
                {profile.availability}
              </motion.span>
              <motion.h1 variants={staggerItem} className="mt-6 font-display text-[clamp(2.35rem,11vw,4.9rem)] font-bold leading-[1.04] tracking-[-.03em] sm:mt-7 lg:text-[clamp(3rem,5.2vw,4.9rem)]">
                Muhammad Hammad <span className="gradient-text">Matloob</span>
              </motion.h1>
              <motion.p variants={staggerItem} className="mt-4 font-display text-[clamp(1.2rem,5.4vw,2.15rem)] font-semibold leading-snug lg:text-[clamp(1.35rem,2.4vw,2.15rem)]">{profile.title}</motion.p>
              <motion.p variants={staggerItem} className="muted mt-5 max-w-xl text-base leading-7 [text-shadow:0_1px_12px_rgba(3,8,23,.9)] sm:text-lg sm:leading-8">{profile.heroDescription}</motion.p>
              <motion.div variants={staggerItem} className="mt-8 flex flex-col gap-3 min-[430px]:flex-row min-[430px]:flex-wrap sm:mt-9 sm:gap-3.5">
                <motion.a href="#projects" className="btn-primary w-full !px-6 min-[430px]:w-auto" whileHover={{ y: -3, scale: 1.03 }} whileTap={{ scale: 0.96 }} transition={{ type: 'spring', stiffness: 320, damping: 18 }}>
                  <Rocket size={19} /> Explore My Universe <ArrowRight size={18} />
                </motion.a>
                <motion.a href={cvPdf} download="Muhammad-Hammad-Matloob-CV.pdf" className="btn-secondary w-full !px-6 min-[430px]:w-auto" whileHover={{ y: -3, scale: 1.03 }} whileTap={{ scale: 0.96 }} transition={{ type: 'spring', stiffness: 320, damping: 18 }}>
                  <Download size={19} /> Download CV
                </motion.a>
              </motion.div>
              {/* mobile/tablet: astronaut image as rounded 16/10 card below buttons */}
              <motion.div variants={staggerItem} className="relative mt-8 overflow-hidden rounded-[1.6rem] border border-violet-400/35 shadow-glow lg:hidden">
                <img src={heroBackground} alt="Astronaut on the moon looking toward a glowing ringed planet" className="aspect-[16/10] w-full object-cover object-[38%_50%]" />
                <span className="script-font absolute bottom-3 right-4 -rotate-6 text-xl text-violet-100 drop-shadow-[0_2px_10px_rgba(0,0,0,.9)]" aria-hidden="true">Dream · Code · Create</span>
                <span className="hero-chip absolute left-3 top-3 !py-1.5 text-xs"><Atom size={14} className="text-cyan-300" /> React.js</span>
                <span className="hero-chip absolute right-3 top-3 !py-1.5 text-xs"><Figma size={14} className="text-pink-300" /> Figma</span>
              </motion.div>
              {/* mobile stats: 3-column row */}
              <motion.div variants={staggerItem} className="glass mt-5 grid grid-cols-3 divide-x divide-white/10 rounded-3xl py-4 text-center lg:hidden">
                {[[`${projects.length}+`, 'Projects'], [`${experience.length}`, 'Roles'], ['∞', 'Dedication']].map(([value, label]) => (
                  <span key={label}>
                    <span className="block font-display text-xl font-bold">{value}</span>
                    <span className="muted block text-[11px] font-semibold">{label}</span>
                  </span>
                ))}
              </motion.div>
              <motion.div variants={staggerContainer} className="mt-8 flex flex-wrap gap-3" aria-label="Social links">
                {socials.map(({ label, href, Icon }) => (
                  <motion.a
                    key={label}
                    variants={staggerItem}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer"
                    aria-label={label}
                    whileHover={{ y: -5, scale: 1.12, rotate: -6 }}
                    whileTap={{ scale: 0.92 }}
                    className="glass grid h-11 w-11 place-items-center rounded-full hover:text-cyan-300"
                  >
                    <Icon size={19} />
                  </motion.a>
                ))}
              </motion.div>
            </motion.div>
          </div>
          {/* tech marquee */}
          <div className="marquee-wrap mb-8 overflow-hidden rounded-full border border-violet-400/25 bg-slate-950/35 py-3 backdrop-blur" aria-hidden="true">
            <div className="marquee-track">
              {[0, 1].map((copy) => (
                <span key={copy} className="flex shrink-0 items-center gap-8 pr-8">
                  {featuredSkills.concat(['MongoDB', 'REST API']).map((skill) => (
                    <span key={`${copy}-${skill}`} className="flex items-center gap-8 whitespace-nowrap text-sm font-bold text-slate-300">
                      {skill} <Sparkles size={14} className="text-violet-400" />
                    </span>
                  ))}
                </span>
              ))}
            </div>
          </div>
          {/* Bento summary row, matching the reference layout */}
          <div className="grid gap-5 pb-5 lg:grid-cols-2">
            <Tilt as="article" className="glass card-hover relative h-full overflow-hidden rounded-[1.6rem] p-5 min-[430px]:p-7 sm:p-8">
              <div className="relative z-10 max-w-full min-w-0 sm:max-w-[68%]">
                <h2 className="flex items-center gap-3 font-display text-[clamp(1.35rem,5vw,1.5rem)] font-bold">
                  <User className="text-violet-400" size={27} /> About Me
                </h2>
                <p className="muted mt-4 leading-7">{profile.about}</p>
                <a href="#about" className="btn-secondary mt-6 !min-h-11 !px-5 text-sm">
                  Learn More <ArrowRight size={16} />
                </a>
              </div>
              <div className="pointer-events-none absolute -right-8 bottom-0 top-6 hidden w-[42%] sm:block" aria-hidden="true">
                <div className="planet absolute right-6 top-2 h-44 w-44 opacity-80" />
                <img src={hammadPortrait} alt="" className="hero-visual absolute bottom-0 right-2 h-[86%] w-full object-cover object-top opacity-90" />
                <div className="orbit-ring bottom-[38%] right-0 h-16 w-full border-violet-300/60" />
              </div>
            </Tilt>

            <Tilt as="article" delay={0.1} className="glass card-hover h-full rounded-[1.6rem] p-5 min-[430px]:p-7 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                <h2 className="flex items-center gap-3 font-display text-[clamp(1.35rem,5vw,1.5rem)] font-bold">
                  <Zap className="text-violet-400" size={27} /> My Skills
                </h2>
                <a href="#skills" className="inline-flex min-h-11 shrink-0 items-center gap-1.5 text-sm font-bold text-cyan-300 hover:text-cyan-200">
                  View All Skills <ArrowRight size={16} />
                </a>
              </div>
              <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} className="mt-5 grid grid-cols-1 gap-2.5 min-[420px]:grid-cols-2 sm:mt-6 sm:grid-cols-3 sm:gap-3 xl:grid-cols-4">
                {featuredSkills.map((skill) => {
                  const Icon = skillIcons[skill] || Sparkles;
                  return (
                    <motion.a key={skill} variants={staggerItem} whileHover={{ y: -4, scale: 1.04 }} whileTap={{ scale: 0.97 }} href="#skills" className="skill-chip">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gradient-to-br from-violet-500/70 to-blue-600/70 text-white">
                        <Icon size={16} />
                      </span>
                      <span className="min-w-0 truncate text-sm font-bold">{skill}</span>
                    </motion.a>
                  );
                })}
              </motion.div>
            </Tilt>
          </div>

          <div className="grid gap-5 pb-12 sm:pb-16 lg:grid-cols-[minmax(0,1fr)_330px]">
            <Tilt as="article" maxTilt={3.5} className="glass h-full rounded-[1.6rem] p-5 min-[430px]:p-7 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 className="flex items-center gap-3 font-display text-[clamp(1.35rem,5vw,1.5rem)] font-bold">
                    <Box className="text-violet-400" size={27} /> Featured Projects
                  </h2>
                  <p className="muted mt-1.5 text-sm">Some of my best work</p>
                </div>
                <a href="#projects" className="btn-secondary !min-h-11 !px-4 text-sm">
                  View All Projects <ArrowRight size={16} />
                </a>
              </div>
              <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} className="mt-6 grid gap-4 min-[560px]:grid-cols-2 xl:grid-cols-3">
                {projects.slice(0, 3).map((project) => (
                  <motion.a
                    variants={staggerItem}
                    whileHover={{ y: -7, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    key={project._id || project.id || project.title}
                    href="#projects"
                    className="group h-full overflow-hidden rounded-3xl border border-violet-400/25 bg-slate-950/35 transition-colors hover:border-cyan-300/60"
                  >
                    <div className="relative h-28 overflow-hidden">
                      <img src={project.imageUrl || projectArt(project.title)} alt="" className="img-zoom h-full w-full object-cover" />
                      <span className="absolute inset-0 bg-gradient-to-t from-[#030817]/70 via-transparent to-transparent" />
                      <span className="absolute bottom-3 left-3 rounded-full bg-slate-950/70 px-2.5 py-1 text-[11px] font-extrabold text-cyan-200 backdrop-blur">
                        {project.category}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-3 p-4">
                      <span>
                        <span className="block break-words font-display font-bold leading-6">{project.title.split('—')[0].trim()}</span>
                        <span className="muted mt-0.5 block text-xs leading-5">{project.institution || project.category}</span>
                      </span>
                      <span className="icon-pop grid h-9 w-9 shrink-0 place-items-center rounded-full border border-violet-400/40 text-cyan-200 transition group-hover:bg-violet-500 group-hover:text-white">
                        <ArrowRight size={17} />
                      </span>
                    </div>
                  </motion.a>
                ))}
              </motion.div>
            </Tilt>

            <Tilt as="article" delay={0.1} className="glass card-hover flex h-full flex-col rounded-[1.6rem] p-5 min-[430px]:p-7 sm:p-8">
              <h2 className="flex items-center gap-3 font-display text-[clamp(1.35rem,5vw,1.5rem)] font-bold">
                <Send className="text-violet-400" size={25} /> Let&apos;s Connect
              </h2>
              <p className="muted mt-4 leading-7">Have a project in mind or just want to say hello?</p>
              <a href="#contact" className="btn-primary mt-6 w-full">
                Send Message <ArrowRight size={17} />
              </a>
              <div className="mt-6 flex flex-wrap gap-3" aria-label="Social links">
                {socials.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer"
                    aria-label={label}
                    className="glass grid h-11 w-11 place-items-center rounded-full transition hover:-translate-y-1 hover:text-cyan-300"
                  >
                    <Icon size={17} />
                  </a>
                ))}
              </div>
            </Tilt>
          </div>
        </div>
      </section>

      <section id="about" className="section-shell">
        <SectionHeading eyebrow="About Me" title="The Explorer Behind Hammad" />
        <div className="grid items-center gap-8 lg:grid-cols-[.9fr_1.1fr]">
          <Tilt maxTilt={5} className="glass relative min-h-[380px] overflow-hidden rounded-[2rem] p-5 min-[430px]:p-8 sm:min-h-[430px]">
            <div className="planet absolute -right-20 -top-20 h-72 w-72" aria-hidden="true" />
            <div className="orbit-ring bottom-20 left-8 h-28 w-[min(20rem,78%)]" aria-hidden="true" />
            <img src={artSatellite} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-55" />
            <Astronaut className="float-slow relative z-10 mx-auto mt-10 h-auto w-full max-w-sm sm:mt-16" />
            <div className="absolute bottom-4 left-4 right-4 z-20 rounded-3xl border border-white/15 bg-slate-950/55 p-4 text-white backdrop-blur min-[430px]:bottom-6 min-[430px]:left-6 min-[430px]:right-6 min-[430px]:p-5">
              <p className="font-display text-xl font-bold">Mission: build useful digital experiences</p>
              <p className="mt-1 text-sm text-slate-300">Frontend craft, full-stack systems and thoughtful UI/UX.</p>
            </div>
          </Tilt>

          <Reveal delay={0.08}>
            <p className="break-words text-base leading-8 sm:text-lg sm:leading-9">{profile.about}</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                [MapPin, 'Location', profile.location],
                [GraduationCap, 'Education', profile.education],
                [BookOpen, 'University', profile.university],
                [BriefcaseBusiness, 'Focus', 'Frontend, Full Stack & UI/UX']
              ].map(([Icon, label, value], index) => (
                <Tilt key={label} delay={index * 0.08} className="glass card-hover group h-full rounded-3xl p-5">
                  <Icon className="icon-pop text-cyan-300" size={24} />
                  <p className="muted mt-4 text-xs font-extrabold uppercase tracking-widest">{label}</p>
                  <p className="mt-1 break-words font-bold leading-6">{value}</p>
                </Tilt>
              ))}
            </div>
            <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mt-6 flex flex-wrap gap-2">
              {(profile.interests || []).map((interest) => (
                <motion.span key={interest} variants={staggerItem} whileHover={{ y: -3, scale: 1.05 }} className="rounded-full border border-violet-400/35 bg-violet-500/12 px-3.5 py-2 text-sm font-bold text-violet-100">
                  {interest}
                </motion.span>
              ))}
            </motion.div>
          </Reveal>
        </div>
      </section>

      <section id="skills" className="section-shell">
        <SectionHeading
          eyebrow="Skills Galaxy"
          title="My Technology Galaxy"
          description="A collection of tools and technologies I use to build modern digital experiences."
        />
        <div className="mb-7 flex flex-wrap justify-center gap-2 px-1">
          {['All', ...skillGroups.map((group) => group.category)].map((category) => (
            <button key={category} type="button" className={`chip ${skillFilter === category ? 'active' : ''}`} onClick={() => setSkillFilter(category)}>
              {category}
            </button>
          ))}
        </div>

        <div className="glass skill-orbit mx-auto w-full max-w-[680px]">
          <div className="orbit-path orbit-inner" />
          <div className="orbit-path orbit-outer" />
          <div className="skill-portrait absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_35%_30%,#fff,#facc15_28%,#f97316_58%,#7c2d12)] p-[7px] portrait-pulse">
            <img src={hammadPortrait} alt="Muhammad Hammad Matloob" className="h-full w-full rounded-full object-cover object-top" />
            <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-amber-200/60 bg-slate-950/90 px-3.5 py-1 text-xs font-extrabold tracking-[.22em] text-amber-100 backdrop-blur">
              HAMMAD
            </span>
          </div>
          {[0, 1].map((ring) => (
            <div key={ring} className={`skill-orbit-rotator ${ring ? 'reverse' : ''}`}>
              {galaxySkills.filter((_, i) => i % 2 === ring).map(({ skill, category }, i, arr) => {
                const angle = (i / Math.max(arr.length, 1)) * Math.PI * 2 - Math.PI / 2 + ring * 0.5;
                const radiusX = ring ? 38 : 26;
                const radiusY = ring ? 38 : 28;
                const Icon = skillIcons[skill] || Sparkles;
                const ringColor = ringColors[skillGroups.findIndex((g) => g.category === category) % ringColors.length] || '#a78bfa';
                return (
                  <button
                    key={skill}
                    type="button"
                    className="skill-planet"
                    style={{ left: `${50 + Math.cos(angle) * radiusX}%`, top: `${50 + Math.sin(angle) * radiusY}%`, '--ring': ringColor }}
                    aria-label={skill}
                    title={skill}
                  >
                    <span className={`skill-planet-inner ${ring ? 'reverse' : ''}`}>
                      <img src={artForCategory(category)} alt="" className="skill-planet-art" />
                      <span className="skill-badge"><Icon size={13} aria-hidden="true" /></span>
                      <span className="skill-name">{skill}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group, index) => (
            <Tilt as="article" key={group.category} delay={(index % 3) * 0.08} className="glass card-hover h-full rounded-3xl p-5 sm:p-6">
              <h3 className="font-display text-lg font-bold">{group.category}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span key={skill} className="rounded-full bg-cyan-400/10 px-3 py-1.5 text-xs font-bold text-cyan-100">
                    {skill}
                  </span>
                ))}
              </div>
            </Tilt>
          ))}
        </div>
      </section>

      <section id="projects" className="section-shell">
        <SectionHeading
          eyebrow="Space Missions"
          title="My Recent Projects"
          description="A collection of digital products and applications I've worked on."
        />
        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {projectCategories.map((category) => (
            <button key={category} type="button" className={`chip ${projectFilter === category ? 'active' : ''}`} onClick={() => setProjectFilter(category)}>
              {category}
            </button>
          ))}
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {visibleProjects.map((project) => (
            <ProjectCard key={project._id || project.id || project.title} project={project} />
          ))}
          {['Mission 05'].map((mission, index) => (
            <Tilt
              as="article"
              key={mission}
              delay={index * 0.08}
              className="glass card-hover grid h-full min-h-[340px] place-items-center rounded-[1.75rem] border-dashed p-6 text-center sm:min-h-[430px] sm:p-8"
            >
              <div>
                <div className="planet float-slow mx-auto h-28 w-28" aria-hidden="true" />
                <p className="mt-7 text-xs font-extrabold uppercase tracking-[.25em] text-cyan-300">{mission}</p>
                <h3 className="mt-3 font-display text-[clamp(1.5rem,6vw,1.875rem)] font-bold">New Mission Coming Soon</h3>
                <p className="muted mx-auto mt-3 max-w-md leading-7">
                  This orbit is reserved for a future verified project. It will appear here when completed
                  and added through the admin dashboard.
                </p>
                <a href="#contact" className="btn-secondary mt-6">
                  Start a mission together <ArrowUpRight size={18} />
                </a>
              </div>
            </Tilt>
          ))}
        </div>
      </section>

      <section id="experience" className="section-shell">
        <SectionHeading eyebrow="Experience" title="The Journey So Far" description="A space journey through the roles that shaped my craft." />
        <div ref={timelineRef} className="relative mx-auto max-w-4xl">
          <div className="timeline-line opacity-25" aria-hidden="true" />
          <motion.div className="timeline-line origin-top" style={{ scaleY: timelineScale }} aria-hidden="true" />
          <div className="grid gap-6">
            {experience.map((item, index) => (
              <motion.article
                key={`${item.company}-${item.title}`}
                initial={{ opacity: 0, x: index % 2 ? 34 : -34 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                className="relative flex gap-3.5 min-[430px]:gap-5 sm:gap-7"
              >
                <motion.div
                  initial={{ scale: 0, rotate: -40 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ type: 'spring', stiffness: 220, damping: 16, delay: 0.1 }}
                  className="timeline-planet"
                >
                  <BriefcaseBusiness size={23} />
                </motion.div>
                <Tilt maxTilt={4} className="glass card-hover min-w-0 flex-1 rounded-[1.75rem] p-5 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="break-words font-display text-lg font-bold min-[430px]:text-xl sm:text-2xl">{item.title}</h3>
                      <p className="mt-1 break-words font-bold text-cyan-300">
                        {item.company}
                        {item.location ? <span className="muted font-semibold"> · {item.location}</span> : null}
                      </p>
                    </div>
                    <span className="max-w-full break-words rounded-full bg-violet-500/18 px-3 py-1.5 text-xs font-extrabold text-violet-100">{item.duration}</span>
                  </div>
                  <ul className="muted mt-5 grid gap-3 leading-7">
                    {(item.responsibilities || []).map((responsibility) => (
                      <li key={responsibility} className="flex gap-3">
                        <Sparkles className="mt-1 shrink-0 text-cyan-300" size={17} />
                        <span className="min-w-0 break-words">{responsibility}</span>
                      </li>
                    ))}
                  </ul>
                </Tilt>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="education" className="section-shell">
        <SectionHeading eyebrow="Education" title="Academic Galaxy" />
        <div className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="absolute left-[16%] right-[16%] top-16 hidden h-px bg-gradient-to-r from-cyan-300 via-violet-400 to-blue-500 shadow-glow lg:block" aria-hidden="true" />
          {education.map((item, index) => (
            <Tilt
              as="article"
              key={item.degree}
              delay={index * 0.12}
              className="glass card-hover group relative h-full rounded-[1.75rem] p-6 text-center sm:p-7"
            >
              <div className="relative z-10 mx-auto h-24 w-24 overflow-hidden rounded-full shadow-[0_0_42px_rgba(139,92,246,.5)] ring-2 ring-white/25 float-slow">
                <img
                  src={educationImages[index] || softwareEdu}
                  alt={`${item.degree} illustration`}
                  className="img-zoom h-full w-full object-cover"
                />
              </div>
              <p className="mt-6 text-sm font-extrabold uppercase tracking-widest text-cyan-300">{item.duration}</p>
              <h3 className="mt-3 font-display text-xl font-bold leading-7">{item.degree}</h3>
              <p className="muted mt-3 break-words leading-7">{item.institution}</p>
              <span className="mt-5 inline-block rounded-full bg-violet-500/18 px-4 py-2 text-sm font-extrabold text-violet-100">{item.result}</span>
            </Tilt>
          ))}
        </div>
      </section>

      <section id="services" className="section-shell">
        <SectionHeading eyebrow="Services" title="What I Can Build For You" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = serviceIcons[index % serviceIcons.length];
            return (
              <Tilt
                as="article"
                key={service.title}
                delay={(index % 3) * 0.08}
                className="glass card-hover group h-full rounded-[1.75rem] p-6 sm:p-7"
              >
                <div className="icon-pop grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-violet-500 to-blue-600 text-white shadow-glow">
                  <Icon size={27} />
                </div>
                <h3 className="mt-6 font-display text-xl font-bold">{service.title}</h3>
                <p className="muted mt-3 leading-7">{service.description}</p>
              </Tilt>
            );
          })}
        </div>
      </section>

      <section id="blog" className="section-shell">
          <SectionHeading eyebrow="Transmissions" title="Latest From The Universe" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post, index) => (
              <Tilt as="article" key={post._id || post.slug} delay={(index % 3) * 0.08} className="glass card-hover h-full rounded-[1.75rem] p-6 sm:p-7">
                <p className="text-xs font-extrabold uppercase tracking-widest text-cyan-300">
                  {post.publishedAt ? new Date(post.publishedAt).toLocaleDateString() : 'Journal'}
                </p>
                <h3 className="mt-3 font-display text-xl font-bold">{post.title}</h3>
                <p className="muted mt-3 leading-7">{post.excerpt}</p>
              </Tilt>
            ))}
          </div>
          {!blogPosts.length ? (
            <Reveal className="glass mx-auto max-w-2xl rounded-[1.75rem] p-6 text-center sm:p-8">
              <p className="font-display text-2xl font-bold">Transmissions Coming Soon</p>
              <p className="muted mt-3 leading-7">Blog posts added through the admin dashboard will appear here.</p>
            </Reveal>
          ) : null}
        </section>

      <section id="contact" className="section-shell">
        <SectionHeading
          eyebrow="Mission Control"
          title="Let's Connect Across The Universe"
          description="Have a project in mind or looking for a developer? Let's create something meaningful together."
        />
        <div className="grid gap-6 lg:grid-cols-[.9fr_1.1fr]">
          <Tilt maxTilt={4} className="glass relative h-full overflow-hidden rounded-[2rem] p-5 min-[430px]:p-7 sm:p-9">
            <div className="planet absolute -bottom-24 -right-20 h-72 w-72 opacity-80" aria-hidden="true" />
            <img src={artSatellite} alt="" aria-hidden="true" className="relative z-10 mb-2 h-36 w-full rounded-3xl border border-cyan-300/25 object-cover" />
            <Satellite className="float-slow relative z-10 text-cyan-300" size={44} />
            <h3 className="relative z-10 mt-7 break-words font-display text-[clamp(1.5rem,6vw,1.875rem)] font-bold">{profile.name}</h3>
            <div className="relative z-10 mt-7 grid gap-4">
              {[
                [MapPin, 'Location', profile.location, ''],
                [Mail, 'Email', profile.email, `mailto:${profile.email}`],
                [Phone, 'Phone', profile.phone, `tel:${profile.phone.replaceAll(' ', '')}`],
                [Linkedin, 'LinkedIn', 'Muhammad Hammad Matloob', profile.linkedin]
              ].map(([Icon, label, value, href]) => {
                const contentNode = (
                  <>
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-violet-500/20 text-cyan-200">
                      <Icon size={20} />
                    </span>
                    <span>
                      <span className="muted block text-xs font-extrabold uppercase tracking-widest">{label}</span>
                      <span className="mt-0.5 block min-w-0 break-all font-bold">{value}</span>
                    </span>
                  </>
                );
                return href ? (
                  <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="flex min-h-[68px] min-w-0 items-center gap-3.5 rounded-3xl border border-white/10 bg-slate-950/25 p-4 backdrop-blur transition hover:border-cyan-300/50 sm:gap-4">
                    {contentNode}
                  </a>
                ) : (
                  <div key={label} className="flex min-h-[68px] min-w-0 items-center gap-3.5 rounded-3xl border border-white/10 bg-slate-950/25 p-4 backdrop-blur sm:gap-4">
                    {contentNode}
                  </div>
                );
              })}
            </div>
          </Tilt>

          <Tilt as="form" maxTilt={2.5} delay={0.1} onSubmit={submitContact} className="glass h-full rounded-[2rem] p-5 min-[430px]:p-7 sm:p-9" noValidate>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name">Full Name</label>
                <input id="contact-name" className="field mt-2" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Your name" autoComplete="name" required />
              </div>
              <div>
                <label htmlFor="contact-email">Email Address</label>
                <input id="contact-email" type="email" className="field mt-2" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="you@example.com" autoComplete="email" required />
              </div>
            </div>
            <div className="mt-5">
              <label htmlFor="contact-subject">Subject</label>
              <input id="contact-subject" className="field mt-2" value={form.subject} onChange={(event) => setForm({ ...form, subject: event.target.value })} placeholder="Project, role or collaboration" required />
            </div>
            <div className="mt-5">
              <label htmlFor="contact-message">Message</label>
              <textarea id="contact-message" className="field mt-2 min-h-40 resize-y" value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} placeholder="Tell me about your mission..." required />
            </div>
            <div className="hidden" aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input id="contact-website" tabIndex="-1" autoComplete="off" value={form.website} onChange={(event) => setForm({ ...form, website: event.target.value })} />
            </div>
            {formState.message ? (
              <p role="status" className={`mt-5 rounded-2xl border p-4 text-sm font-semibold ${formState.status === 'success' ? 'border-green-400/40 bg-green-400/10 text-green-200' : 'border-red-400/40 bg-red-400/10 text-red-200'}`}>
                {formState.message}
              </p>
            ) : null}
            <button type="submit" disabled={formState.status === 'loading'} className="btn-primary mt-6 w-full min-[480px]:w-auto">
              {formState.status === 'loading' ? 'Sending transmission...' : 'Send Message'}
              <Send size={18} />
            </button>
          </Tilt>
        </div>
      </section>
    </main>
  );
}
