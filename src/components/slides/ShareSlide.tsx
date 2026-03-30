import { motion } from 'framer-motion';
import { StorySlide } from '../StorySlide';
import { Share2, Download } from 'lucide-react';
import { YearlyInsights } from '../../types/health';

interface ShareSlideProps {
  insights: YearlyInsights;
  onShare: (platform: string) => void;
  onDownload: () => void;
}

export function ShareSlide({ insights, onShare, onDownload }: ShareSlideProps) {
  const {
    year,
    total_steps,
    total_distance_meters,
    total_calories,
    avg_sleep_hours,
    longest_streak_days,
    personality_type,
  } = insights;

  const distanceKm = (total_distance_meters / 1000).toLocaleString(undefined, {
    maximumFractionDigits: 1,
  });

  const stats = [
    { emoji: '👟', label: 'Steps', value: total_steps.toLocaleString() },
    { emoji: '🏃', label: 'Distance', value: `${distanceKm} km` },
    { emoji: '🔥', label: 'Calories', value: total_calories.toLocaleString() },
    { emoji: '😴', label: 'Sleep', value: `${(avg_sleep_hours ?? 0).toFixed(1)} hrs/night` },
    { emoji: '⚡', label: 'Best Streak', value: `${longest_streak_days} days` },
    { emoji: '🏆', label: 'Type', value: personality_type },
  ];

  return (
    <StorySlide gradient="from-slate-900 via-blue-900 to-slate-900">
      <motion.div
        className="text-center space-y-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <motion.h2
          className="text-3xl font-bold text-white"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          Your {year} in Numbers
        </motion.h2>

        <motion.p
          className="text-gray-400 text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Here's everything you crushed this year
        </motion.p>

        <motion.div
          className="grid grid-cols-2 gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          {stats.map((stat, index) => (
            <motion.dl
              key={stat.label}
              className="bg-white/10 backdrop-blur-md rounded-xl p-4 text-left"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.4 + index * 0.1 }}
            >
              <div className="text-2xl mb-1" aria-hidden="true">{stat.emoji}</div>
              <dt className="text-xs text-gray-400 uppercase tracking-wide">{stat.label}</dt>
              <dd className="text-sm font-bold text-white mt-1 leading-tight">{stat.value}</dd>
            </motion.dl>
          ))}
        </motion.div>

        <motion.div
          className="space-y-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
        >
          <button
            onClick={() => onShare('instagram')}
            className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-3 px-8 rounded-xl transition-all transform hover:scale-105 flex items-center justify-center gap-3"
          >
            <Share2 className="w-5 h-5" />
            Share Your Wrapped
          </button>

          <button
            onClick={onDownload}
            className="w-full bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-bold py-3 px-8 rounded-xl transition-all transform hover:scale-105 flex items-center justify-center gap-3"
          >
            <Download className="w-5 h-5" />
            Download Image
          </button>
        </motion.div>

        <motion.p
          className="text-xs text-gray-500"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
        >
          Built with Health Wrapped
        </motion.p>
      </motion.div>
    </StorySlide>
  );
}
