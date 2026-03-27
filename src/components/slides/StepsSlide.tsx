import { motion } from 'framer-motion';
import { StorySlide } from '../StorySlide';
import { AnimatedCounter } from '../AnimatedCounter';
import { Footprints } from 'lucide-react';

interface StepsSlideProps {
  totalSteps: number;
}

export function StepsSlide({ totalSteps }: StepsSlideProps) {
  return (
    <StorySlide gradient="from-blue-900 via-cyan-900 to-blue-900">
      <motion.div
        className="text-center space-y-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
        >
          <Footprints className="w-24 h-24 mx-auto text-cyan-400" />
        </motion.div>

        <div className="space-y-4">
          <motion.p
            className="text-xl text-gray-300"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            You took
          </motion.p>

          <div className="text-7xl font-bold text-white">
            <AnimatedCounter value={totalSteps} />
          </div>

          <motion.p
            className="text-2xl text-gray-300"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            steps this year
          </motion.p>
        </div>

        <motion.p
          className="text-lg text-cyan-400"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          Every step counts 👟
        </motion.p>
      </motion.div>
    </StorySlide>
  );
}
