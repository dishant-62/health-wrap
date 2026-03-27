import { motion } from 'framer-motion';
import { StorySlide } from '../StorySlide';
import { AnimatedCounter } from '../AnimatedCounter';
import { Moon } from 'lucide-react';

interface SleepSlideProps {
  avgSleepHours: number;
}

export function SleepSlide({ avgSleepHours }: SleepSlideProps) {
  const totalHours = avgSleepHours * 365;
  const totalDays = totalHours / 24;

  return (
    <StorySlide gradient="from-indigo-950 via-purple-950 to-indigo-950">
      <motion.div
        className="text-center space-y-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div
          animate={{
            y: [-10, 10, -10],
            rotate: [-5, 5, -5],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <Moon className="w-24 h-24 mx-auto text-purple-400" />
        </motion.div>

        <div className="space-y-6">
          <motion.p
            className="text-xl text-gray-300"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            You averaged
          </motion.p>

          <div>
            <div className="text-7xl font-bold text-white">
              <AnimatedCounter value={avgSleepHours} decimals={1} />
            </div>
            <p className="text-2xl text-gray-300 mt-2">hours of sleep</p>
          </div>

          <motion.div
            className="bg-white/10 backdrop-blur-md rounded-2xl p-6 mt-8"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <p className="text-lg text-purple-400">That's</p>
            <p className="text-3xl font-bold text-white mt-2">
              <AnimatedCounter value={totalDays} decimals={0} /> days
            </p>
            <p className="text-lg text-purple-400 mt-1">spent recharging</p>
          </motion.div>
        </div>

        <motion.p
          className="text-lg text-purple-400"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          {avgSleepHours >= 7 ? 'Well rested! 😴' : 'Consider more rest! 💤'}
        </motion.p>
      </motion.div>
    </StorySlide>
  );
}
