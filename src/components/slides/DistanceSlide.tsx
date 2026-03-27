import { motion } from 'framer-motion';
import { StorySlide } from '../StorySlide';
import { AnimatedCounter } from '../AnimatedCounter';
import { Navigation } from 'lucide-react';

interface DistanceSlideProps {
  totalDistanceMeters: number;
  distanceEquivalent: string;
}

export function DistanceSlide({ totalDistanceMeters, distanceEquivalent }: DistanceSlideProps) {
  const kilometers = totalDistanceMeters / 1000;

  return (
    <StorySlide gradient="from-green-900 via-emerald-900 to-green-900">
      <motion.div
        className="text-center space-y-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div
          animate={{
            rotate: [0, 15, -15, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <Navigation className="w-24 h-24 mx-auto text-emerald-400" />
        </motion.div>

        <div className="space-y-6">
          <motion.p
            className="text-xl text-gray-300"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            You traveled
          </motion.p>

          <div>
            <div className="text-7xl font-bold text-white">
              <AnimatedCounter value={kilometers} decimals={1} />
            </div>
            <p className="text-2xl text-gray-300 mt-2">kilometers</p>
          </div>

          <motion.div
            className="bg-white/10 backdrop-blur-md rounded-2xl p-6 mt-8"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <p className="text-lg text-emerald-400">That's like walking</p>
            <p className="text-3xl font-bold text-white mt-2">{distanceEquivalent}</p>
          </motion.div>
        </div>
      </motion.div>
    </StorySlide>
  );
}
