import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Tilt } from './motion.jsx';
import { ChevronDown, ExternalLink, Github } from 'lucide-react';
import artResumeForge from '../assets/art/project-resumeforge.webp';
import artFlightForge from '../assets/art/project-flightforge.webp';
import artHammad from '../assets/art/hero-astronaut-laptop.webp';
import artScanner from '../assets/art/project-scanner.webp';

const artFor = (title = '') => {
  if (/resumeforge/i.test(title)) return artResumeForge;
  if (/flightforge/i.test(title)) return artFlightForge;
  if (/scanner/i.test(title)) return artScanner;
  return artHammad;
};

export default function ProjectCard({ project }) {
  const [expanded, setExpanded] = useState(false);
  const technologies = project.technologies || [];

  return (
    <Tilt as="article" className="glass card-hover group h-full overflow-hidden rounded-[1.75rem]">
      <div className="relative h-44 overflow-hidden sm:h-52">
        <img src={project.imageUrl || artFor(project.title)} alt={`${project.title} artwork`} className="img-zoom h-full w-full object-cover" />
        <span className="absolute inset-0 bg-gradient-to-t from-[#030817]/75 via-transparent to-transparent" aria-hidden="true" />
        <span className="absolute left-4 top-4 rounded-full border border-white/30 bg-slate-950/55 px-3 py-1 text-xs font-bold text-white backdrop-blur">
          {project.category}
        </span>
      </div>

      <div className="p-5 sm:p-7">
        <h3 className="break-words font-display text-[clamp(1.3rem,5vw,1.5rem)] font-bold">{project.title}</h3>
        {project.institution ? <p className="mt-1 text-sm font-semibold text-cyan-300">{project.institution}</p> : null}
        <p className="muted mt-4 break-words leading-7">{project.description}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {technologies.map((technology) => (
            <span key={technology} className="rounded-full bg-violet-500/15 px-3 py-1 text-xs font-bold text-violet-200">
              {technology}
            </span>
          ))}
        </div>

        <AnimatePresence initial={false}>
        {expanded ? (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -8 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -8 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="muted mt-5 overflow-hidden rounded-2xl border border-violet-400/25 bg-violet-500/10 p-4 text-sm leading-7"
          >
            This mission is stored as structured portfolio data, so its description, technologies,
            screenshot, live demo and GitHub links can be updated from the admin dashboard without
            changing the page layout.
          </motion.div>
        ) : null}
        </AnimatePresence>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button type="button" className="btn-secondary !min-h-11 !px-4 !py-2 text-sm" onClick={() => setExpanded((value) => !value)}>
            {expanded ? 'Hide case study' : 'View case study'}
            <ChevronDown size={17} className={expanded ? 'rotate-180 transition' : 'transition'} />
          </button>
          {project.liveUrl ? (
            <a className="btn-primary !min-h-11 !px-4 !py-2 text-sm" href={project.liveUrl} target="_blank" rel="noreferrer">
              Live demo <ExternalLink size={16} />
            </a>
          ) : null}
          {project.githubUrl ? (
            <a className="btn-secondary !min-h-11 !px-4 !py-2 text-sm" href={project.githubUrl} target="_blank" rel="noreferrer">
              GitHub <Github size={16} />
            </a>
          ) : null}
        </div>
      </div>
    </Tilt>
  );
}
