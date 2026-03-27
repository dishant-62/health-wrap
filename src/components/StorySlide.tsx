import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface StorySlideProps {
  children: ReactNode;
  gradient?: string;
  className?: string;
}

export function StorySlide({ children, gradient = 'from-slate-900 via-purple-900 to-slate-900', className = '' }: StorySlideProps) {
  return (
    <motion.div
      className={`min-h-screen w-full flex items-center justify-center bg-gradient-to-br ${gradient} ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="w-full max-w-md px-6">
        {children}
      </div>
    </motion.div>
  );
}
