import { useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, Heart, TrendingUp, Sparkles, Loader2 } from 'lucide-react';

interface LandingPageProps {
  onStart: () => void;
  onAppleSignIn?: () => Promise<void>;
}

const APPLE_SIGN_IN_CANCELLED = ['popup_closed_by_user', 'Sign in cancelled'];

export function LandingPage({ onStart, onAppleSignIn }: LandingPageProps) {
  const [appleLoading, setAppleLoading] = useState(false);
  const [appleError, setAppleError] = useState('');

  const handleAppleSignIn = async () => {
    if (!onAppleSignIn) return;
    setAppleError('');
    setAppleLoading(true);
    try {
      await onAppleSignIn();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Sign in cancelled';
      if (!APPLE_SIGN_IN_CANCELLED.includes(message)) {
        setAppleError('Apple Sign In failed. Please try again.');
      }
    } finally {
      setAppleLoading(false);
    }
  };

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

        <motion.div
          className="space-y-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
        >
          {/* Sign in with Apple */}
          <button
            onClick={handleAppleSignIn}
            disabled={appleLoading}
            className="w-full flex items-center justify-center gap-3 bg-white text-black font-semibold text-lg py-4 px-8 rounded-2xl transition-all hover:bg-gray-100 active:scale-95 disabled:opacity-60 shadow-lg"
            aria-label="Sign in with Apple"
          >
            {appleLoading ? (
              <Loader2 className="w-6 h-6 animate-spin" />
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 814 1000"
                className="w-6 h-6 flex-shrink-0"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76 0-103.7 40.8-165.9 40.8s-105-57.8-155.5-127.4C46 790.7 0 663 0 541.8c0-207.6 135.4-317.3 269-317.3 71 0 130.1 46.4 174.5 46.4 42.8 0 109.6-49.7 192.5-49.7 30.8 0 110.6 2.6 168.3 80.1zm-234.2-181.8c30.8-36.8 52.5-88.3 52.5-139.8 0-7.1-.6-14.3-1.9-20.1-49.7 1.9-108.8 33.1-144.9 75.1-27.5 31.3-55.1 83.5-55.1 136 0 7.7.6 15.4 1.3 17.9 3.2.6 8.4 1.3 13.6 1.3 44.8 0 101.6-29.5 134.5-70.4z" />
              </svg>
            )}
            {appleLoading ? 'Connecting…' : 'Continue with Apple'}
          </button>
          {appleError && (
            <p className="text-red-400 text-sm text-center">{appleError}</p>
          )}

          {/* Divider */}
          <div className="flex items-center gap-4">
            <div className="flex-1 h-px bg-white/20" />
            <span className="text-gray-400 text-sm">or</span>
            <div className="flex-1 h-px bg-white/20" />
          </div>

          {/* Demo button */}
          <motion.button
            onClick={onStart}
            className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-bold text-xl py-5 px-12 rounded-2xl transition-all transform hover:scale-105 shadow-2xl"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Try with Demo Data
          </motion.button>
        </motion.div>

        <motion.p
          className="text-sm text-gray-500"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          Upload your Apple Health export for real insights, or explore with demo data.
        </motion.p>
      </motion.div>
    </div>
  );
}
