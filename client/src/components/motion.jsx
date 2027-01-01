import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

/* Shared motion primitives: scroll reveals + 3D tilt cards with cursor glare.
   Tilt only activates for fine pointers (mouse) and respects reduced motion. */

export const revealVariants = {
  hidden: { opacity: 0, y: 34, scale: 0.985 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }
  })
};

export const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } }
};

export const staggerItem = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
};

export function Reveal({ as = 'div', className, children, delay = 0, ...rest }) {
  const Component = motion[as] || motion.div;
  return (
    <Component
      className={className}
      variants={revealVariants}
      custom={delay}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      {...rest}
    >
      {children}
    </Component>
  );
}

export function Tilt({ as = 'div', className = '', children, delay = 0, maxTilt = 7, ...rest }) {
  const reduceMotion = useReducedMotion();
  const rotateX = useSpring(useMotionValue(0), { stiffness: 180, damping: 22, mass: 0.6 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 180, damping: 22, mass: 0.6 });
  const Component = motion[as] || motion.div;

  const handleMove = (event) => {
    if (reduceMotion) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    rotateY.set((px - 0.5) * maxTilt * 2);
    rotateX.set((0.5 - py) * maxTilt * 2);
    event.currentTarget.style.setProperty('--mx', `${px * 100}%`);
    event.currentTarget.style.setProperty('--my', `${py * 100}%`);
  };

  const handleLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <Component
      className={`tilt-card ${className}`}
      style={{ rotateX, rotateY, transformPerspective: 950 }}
      variants={revealVariants}
      custom={delay}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.22 }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      {...rest}
    >
      <span className="tilt-glare" aria-hidden="true" />
      {children}
    </Component>
  );
}
