import { motion } from 'framer-motion';
import { staggerContainer, staggerItem } from './motion.jsx';

export default function SectionHeading({ eyebrow, title, description, align = 'center' }) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.35 }}
      className={align === 'center' ? 'mx-auto mb-10 max-w-3xl px-1 text-center sm:mb-12' : 'mb-10 max-w-3xl px-1 sm:mb-12'}
    >
      <motion.span variants={staggerItem} className="eyebrow inline-flex">{eyebrow}</motion.span>
      <motion.h2 variants={staggerItem} className="section-title mt-5">{title}</motion.h2>
      <motion.span
        aria-hidden="true"
        className="heading-underline"
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      />
      {description ? <motion.p variants={staggerItem} className="muted mt-4 text-base leading-8 sm:text-lg">{description}</motion.p> : null}
    </motion.div>
  );
}
