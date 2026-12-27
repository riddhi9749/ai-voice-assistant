import { motion } from 'framer-motion';
import logo from '@/assets/logo.svg';
import { Waveform } from '@/components/common/Waveform';

export function Loading({ label = 'Loading page' }) {
  return (
    <div role="status" className="grid min-h-[100svh] place-content-center justify-items-center gap-5">
      <motion.img
        src={logo}
        alt=""
        width="64"
        height="64"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
      />
      <Waveform className="h-7" barClassName="bg-gradient-to-b from-blue-600 to-emerald-500" count={9} />
      <span className="sr-only">{label}</span>
    </div>
  );
}
