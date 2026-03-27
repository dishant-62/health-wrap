import { motion } from 'framer-motion';
import { StorySlide } from '../StorySlide';
import { AnimatedCounter } from '../AnimatedCounter';
import { Flame } from 'lucide-react';

interface CaloriesSlideProps {
  totalCalories: number;
  calorieEquivalent: string;
}

export function CaloriesSlide({ totalCalories, calorieEquivalent }: CaloriesSlideProps) {
  return (
    <StorySlide gradient="from-orange-900 via-red-900 to-orange-900">
      <motion.div
        className="text-center space-y-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <Flame className="w-24 h-24 mx-auto text-orange-400" />
        </motion.div>

        <div className="space-y-6">
          <motion.p
            className="text-xl text-gray-300"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            You burned
          </motion.p>

          <div>
            <div className="text-7xl font-bold text-white">
              <AnimatedCounter value={Math.round(totalCalories)} />
            </div>
            <p className="text-2xl text-gray-300 mt-2">calories</p>
          </div>

          <motion.div
            className="bg-white/10 backdrop-blur-md rounded-2xl p-6 mt-8"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <p className="text-lg text-orange-400">Enough to burn off</p>
            <p className="text-3xl font-bold text-white mt-2">{calorieEquivalent}</p>
          </motion.div>
        </div>

        <motion.p
          className="text-lg text-orange-400"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          You're on fire! 🔥
        </motion.p>
      </motion.div>
    </StorySlide>
  );
}
