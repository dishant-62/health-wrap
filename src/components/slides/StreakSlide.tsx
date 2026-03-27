import { motion } from 'framer-motion';
import { StorySlide } from '../StorySlide';
import { AnimatedCounter } from '../AnimatedCounter';
import { Zap } from 'lucide-react';

interface StreakSlideProps {
  longestStreak: number;
  mostActiveMonth: string;
}

export function StreakSlide({ longestStreak, mostActiveMonth }: StreakSlideProps) {
  return (
    <StorySlide gradient="from-yellow-900 via-orange-900 to-yellow-900">
      <motion.div
        className="text-center space-y-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <Zap className="w-24 h-24 mx-auto text-yellow-400 fill-yellow-400" />
        </motion.div>

        <div className="space-y-6">
          <motion.p
            className="text-xl text-gray-300"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Your longest streak
          </motion.p>

          <div>
            <div className="text-7xl font-bold text-white">
              <AnimatedCounter value={longestStreak} />
            </div>
            <p className="text-2xl text-gray-300 mt-2">consecutive days</p>
          </div>

          <motion.div
            className="bg-white/10 backdrop-blur-md rounded-2xl p-6 mt-8"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <p className="text-lg text-yellow-400">Most active month</p>
            <p className="text-3xl font-bold text-white mt-2">{mostActiveMonth}</p>
          </motion.div>
        </div>

        <motion.p
          className="text-lg text-yellow-400"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          Consistency is 🔑
        </motion.p>
      </motion.div>
    </StorySlide>
  );
}
