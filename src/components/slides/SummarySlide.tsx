import { motion } from 'framer-motion';
import { StorySlide } from '../StorySlide';
import { Heart, TrendingUp } from 'lucide-react';

interface SummarySlideProps {
  funFacts: string[];
  achievements: Array<{ title: string; description: string; icon: string }>;
}

export function SummarySlide({ funFacts, achievements }: SummarySlideProps) {
  return (
    <StorySlide gradient="from-blue-950 via-cyan-950 to-blue-950">
      <motion.div
        className="text-center space-y-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
        >
          <TrendingUp className="w-20 h-20 mx-auto text-cyan-400" />
        </motion.div>

        <div className="space-y-6">
          <motion.h2
            className="text-4xl font-bold text-white"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Your Highlights
          </motion.h2>

          <motion.div
            className="space-y-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {achievements.slice(0, 3).map((achievement, index) => (
              <motion.div
                key={index}
                className="bg-white/10 backdrop-blur-md rounded-xl p-4 text-left"
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.7 + index * 0.2 }}
              >
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{achievement.icon}</span>
                  <div>
                    <h3 className="text-lg font-bold text-white">{achievement.title}</h3>
                    <p className="text-sm text-gray-300">{achievement.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {funFacts.length > 0 && (
            <motion.div
              className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-xl p-6 mt-8"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 1.5 }}
            >
              <Heart className="w-8 h-8 mx-auto text-red-400 fill-red-400 mb-3" />
              <p className="text-lg text-white">{funFacts[0]}</p>
            </motion.div>
          )}
        </div>
      </motion.div>
    </StorySlide>
  );
}
