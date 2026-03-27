import { motion } from 'framer-motion';
import { Loader2, Activity } from 'lucide-react';

interface LoadingScreenProps {
  stage: string;
}

export function LoadingScreen({ stage }: LoadingScreenProps) {
  const stages = [
    'Analyzing your health data...',
    'Calculating insights...',
    'Generating your story...',
    'Almost ready...',
  ];

  const currentStageIndex = stages.indexOf(stage);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center px-6">
      <motion.div
        className="text-center space-y-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <Activity className="w-24 h-24 mx-auto text-purple-400" />
        </motion.div>

        <div className="space-y-6">
          <motion.h2
            className="text-3xl font-bold text-white"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {stage}
          </motion.h2>

          <div className="flex justify-center gap-3">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="w-3 h-3 bg-purple-400 rounded-full"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.3, 1, 0.3],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
              />
            ))}
          </div>

          <div className="w-64 mx-auto bg-white/10 rounded-full h-2 overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
              initial={{ width: '0%' }}
              animate={{ width: `${((currentStageIndex + 1) / stages.length) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>

        <motion.p
          className="text-gray-400"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          This won't take long...
        </motion.p>
      </motion.div>
    </div>
  );
}
