import { motion } from 'framer-motion';
import { Activity, Heart, TrendingUp, Sparkles } from 'lucide-react';

interface LandingPageProps {
  onStart: () => void;
}

export function LandingPage({ onStart }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center px-6">
      <motion.div
        className="max-w-2xl w-full text-center space-y-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          className="flex justify-center gap-4"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
        >
          <Activity className="w-16 h-16 text-cyan-400" />
          <Heart className="w-16 h-16 text-pink-400 fill-pink-400" />
          <TrendingUp className="w-16 h-16 text-green-400" />
        </motion.div>

        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h1 className="text-6xl md:text-7xl font-bold text-white mb-4">
              Health Wrapped
            </h1>
            <div className="flex items-center justify-center gap-2">
              <Sparkles className="w-6 h-6 text-yellow-400" />
              <p className="text-2xl md:text-3xl bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text font-bold">
                Your Year in Health
              </p>
              <Sparkles className="w-6 h-6 text-yellow-400" />
            </div>
          </motion.div>

          <motion.p
            className="text-xl md:text-2xl text-gray-300 max-w-xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            Discover your health journey through a beautiful, shareable story
          </motion.p>
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10">
            <div className="text-4xl mb-3">📊</div>
            <h3 className="text-lg font-bold text-white mb-2">Deep Insights</h3>
            <p className="text-gray-400 text-sm">Personal analytics that tell your story</p>
          </div>

          <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10">
            <div className="text-4xl mb-3">✨</div>
            <h3 className="text-lg font-bold text-white mb-2">Beautiful Design</h3>
            <p className="text-gray-400 text-sm">Stunning visuals worth sharing</p>
          </div>

          <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10">
            <div className="text-4xl mb-3">🚀</div>
            <h3 className="text-lg font-bold text-white mb-2">Shareable</h3>
            <p className="text-gray-400 text-sm">Show off your achievements</p>
          </div>
        </motion.div>

        <motion.button
          onClick={onStart}
          className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-bold text-xl py-5 px-12 rounded-2xl transition-all transform hover:scale-105 shadow-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Generate My Wrapped
        </motion.button>

        <motion.p
          className="text-sm text-gray-500"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          Demo with sample data. Connect Apple Health for real insights.
        </motion.p>
      </motion.div>
    </div>
  );
}
