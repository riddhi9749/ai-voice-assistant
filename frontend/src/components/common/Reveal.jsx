import { motion } from 'framer-motion';
import { fadeUp, staggerContainer } from '@/utils/motion';

const VIEWPORT = { once: true, amount: 0.15 };

export function Reveal({ as = 'div', children, ...props }) {
  const Component = motion[as];
  return (
    <Component variants={fadeUp} initial="hidden" whileInView="visible" viewport={VIEWPORT} {...props}>
      {children}
    </Component>
  );
}

export function RevealGroup({ as = 'div', children, ...props }) {
  const Component = motion[as];
  return (
    <Component variants={staggerContainer} initial="hidden" whileInView="visible" viewport={VIEWPORT} {...props}>
      {children}
    </Component>
  );
}

export function RevealItem({ as = 'div', children, ...props }) {
  const Component = motion[as];
  return (
    <Component variants={fadeUp} {...props}>
      {children}
    </Component>
  );
}
