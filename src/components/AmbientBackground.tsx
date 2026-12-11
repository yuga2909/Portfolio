import { motion } from 'motion/react';

export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#f4efe6]"
    >
      {/* Subtle architectural grid */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(120, 113, 108, 0.09) 1px, transparent 1px), linear-gradient(to bottom, rgba(120, 113, 108, 0.09) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage:
            'radial-gradient(ellipse 80% 60% at 50% 20%, #000 30%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 60% at 50% 20%, #000 30%, transparent 100%)',
        }}
      />

      {/* Warm sand & soft sapphire upper glow */}
      <motion.div
        animate={{
          transform: [
            'translate3d(0px, 0px, 0) scale(1)',
            'translate3d(32px, 24px, 0) scale(1.06)',
            'translate3d(0px, 0px, 0) scale(1)',
          ],
          opacity: [0.45, 0.6, 0.45],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -top-48 left-1/4 h-[520px] w-[520px] rounded-full blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(226, 214, 193, 0.75) 0%, rgba(191, 219, 254, 0.3) 55%, transparent 75%)',
        }}
      />

      {/* Soft taupe-indigo lower-right glow */}
      <motion.div
        animate={{
          transform: [
            'translate3d(0px, 0px, 0) scale(1)',
            '-translate3d(28px, -24px, 0) scale(1.08)',
            'translate3d(0px, 0px, 0) scale(1)',
          ],
          opacity: [0.35, 0.5, 0.35],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-1/3 -right-32 h-[480px] w-[480px] rounded-full blur-[140px]"
        style={{
          background:
            'radial-gradient(circle, rgba(214, 202, 182, 0.65) 0%, rgba(199, 210, 254, 0.28) 55%, transparent 75%)',
        }}
      />

      {/* Soft parchment vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 0%, transparent 0%, rgba(244, 239, 230, 0.55) 75%, #f4efe6 100%)',
        }}
      />
    </div>
  );
}
