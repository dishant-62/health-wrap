import { motion } from 'framer-motion';
import { StorySlide } from '../StorySlide';
import { Star, Trophy, Award } from 'lucide-react';
import { PERSONALITY_TYPES } from '../../utils/constants';

interface PersonalitySlideProps {
  personalityType: string;
  percentile: number;
}

export function PersonalitySlide({ personalityType, percentile }: PersonalitySlideProps) {
  const description = PERSONALITY_TYPES[personalityType as keyof typeof PERSONALITY_TYPES]?.description || 'You crushed it this year';

  return (
    <StorySlide gradient="from-pink-900 via-rose-900 to-pink-900">
      <motion.div
        className="text-center space-y-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div
          className="flex justify-center gap-4"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
        >
          <Trophy className="w-16 h-16 text-yellow-400" />
          <Star className="w-20 h-20 text-pink-400 fill-pink-400" />
          <Award className="w-16 h-16 text-yellow-400" />
        </motion.div>

        <div className="space-y-6">
          <motion.p
            className="text-xl text-gray-300"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            You are a
          </motion.p>

          <motion.h2
            className="text-5xl font-bold bg-gradient-to-r from-pink-400 to-rose-400 text-transparent bg-clip-text"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.5, type: 'spring' }}
          >
            {personalityType}
          </motion.h2>

          <motion.p
            className="text-2xl text-gray-300"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            {description}
          </motion.p>

          <motion.div
            className="bg-white/10 backdrop-blur-md rounded-2xl p-6 mt-8"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <p className="text-lg text-pink-400">You're in the top</p>
            <p className="text-5xl font-bold text-white mt-2">{100 - percentile}%</p>
            <p className="text-lg text-pink-400 mt-1">of users</p>
          </motion.div>
        </div>
      </motion.div>
    </StorySlide>
  );
}
