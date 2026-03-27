import { motion } from 'framer-motion';
import { StorySlide } from '../StorySlide';
import { Sparkles } from 'lucide-react';

interface IntroSlideProps {
  year: number;
}

export function IntroSlide({ year }: IntroSlideProps) {
  return (
    <StorySlide gradient="from-slate-900 via-blue-900 to-slate-900">
      <motion.div
        className="text-center space-y-8"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <motion.div
          animate={{
            rotate: [0, 360],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <Sparkles className="w-20 h-20 mx-auto text-cyan-400" />
        </motion.div>

        <div className="space-y-4">
          <h1 className="text-6xl font-bold text-white">
            Your {year}
          </h1>
          <h2 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text">
            Health Wrapped
          </h2>
        </div>

        <motion.p
          className="text-xl text-gray-300"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          A year of movement, growth, and dedication
        </motion.p>

        <motion.div
          className="flex justify-center gap-2 mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-2 h-2 bg-cyan-400 rounded-full"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            />
          ))}
        </motion.div>
      </motion.div>
    </StorySlide>
  );
}
