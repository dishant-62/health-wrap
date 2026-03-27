import { motion } from 'framer-motion';
import { StorySlide } from '../StorySlide';
import { Share2, Download, Instagram } from 'lucide-react';

interface ShareSlideProps {
  year: number;
  onShare: (platform: string) => void;
  onDownload: () => void;
}

export function ShareSlide({ year, onShare, onDownload }: ShareSlideProps) {
  return (
    <StorySlide gradient="from-slate-900 via-blue-900 to-slate-900">
      <motion.div
        className="text-center space-y-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <Share2 className="w-24 h-24 mx-auto text-blue-400" />
        </motion.div>

        <div className="space-y-6">
          <motion.h2
            className="text-4xl font-bold text-white"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Share Your Journey
          </motion.h2>

          <motion.p
            className="text-xl text-gray-300"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Show the world what you achieved in {year}
          </motion.p>

          <motion.div
            className="space-y-4 mt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <button
              onClick={() => onShare('instagram')}
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-4 px-8 rounded-xl transition-all transform hover:scale-105 flex items-center justify-center gap-3"
            >
              <Instagram className="w-6 h-6" />
              Share to Instagram
            </button>

            <button
              onClick={onDownload}
              className="w-full bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-bold py-4 px-8 rounded-xl transition-all transform hover:scale-105 flex items-center justify-center gap-3"
            >
              <Download className="w-6 h-6" />
              Download Image
            </button>
          </motion.div>
        </div>

        <motion.p
          className="text-sm text-gray-500"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          Built with Health Wrapped
        </motion.p>
      </motion.div>
    </StorySlide>
  );
}
