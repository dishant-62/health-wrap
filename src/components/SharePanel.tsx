import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Share2, X, Instagram, Link, MessageCircle } from 'lucide-react';
import { captureSlide, shareToSocial } from '../utils/shareUtils';

interface SharePanelProps {
  year: number;
  slideId: string;
}

const SHARE_TEXT = (year: number) =>
  `Check out my ${year} Health Wrapped! 💪 #HealthWrapped #Fitness`;

export function SharePanel({ year, slideId }: SharePanelProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [capturing, setCapturing] = useState(false);

  const shareText = SHARE_TEXT(year);

  const handleInstagram = async () => {
    setCapturing(true);
    const dataUrl = await captureSlide(slideId);
    setCapturing(false);
    if (dataUrl) {
      // Download image so user can share it to Instagram Stories
      const link = document.createElement('a');
      link.download = `health-wrapped-${year}.png`;
      link.href = dataUrl;
      link.click();
    }
    // Open Instagram after small delay so the save dialog appears first
    setTimeout(() => window.open('https://www.instagram.com/', '_blank'), 500);
    setOpen(false);
  };

  const handleTwitter = () => {
    shareToSocial('twitter', shareText);
    setOpen(false);
  };

  const handleWhatsApp = () => {
    shareToSocial('whatsapp', shareText);
    setOpen(false);
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for browsers without clipboard API
      const el = document.createElement('textarea');
      el.value = window.location.href;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: 'My Health Wrapped', text: shareText, url: window.location.href });
      } catch {
        // dismissed by user
      }
    }
    setOpen(false);
  };

  return (
    <>
      {/* Trigger button */}
      <motion.button
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-semibold text-sm py-2 px-4 rounded-full transition-all"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Share this slide"
      >
        <Share2 className="w-4 h-4" />
        Share
      </motion.button>

      {/* Backdrop + bottom sheet */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              className="fixed bottom-0 left-0 right-0 z-50 bg-slate-900 border-t border-white/10 rounded-t-3xl p-6 pb-10 space-y-5"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-white font-bold text-xl">Share Your Slide</h3>
                <button
                  onClick={() => setOpen(false)}
                  className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all"
                  aria-label="Close share panel"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={handleInstagram}
                  disabled={capturing}
                  className="flex items-center justify-center gap-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 disabled:opacity-60 text-white font-semibold py-4 rounded-xl transition-all active:scale-95"
                >
                  <Instagram className="w-5 h-5" />
                  {capturing ? 'Capturing…' : 'Instagram'}
                </button>

                <button
                  onClick={handleTwitter}
                  className="flex items-center justify-center gap-3 bg-black hover:bg-gray-900 text-white font-semibold py-4 rounded-xl transition-all active:scale-95 border border-white/10"
                >
                  {/* X (Twitter) logo */}
                  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white" aria-hidden="true">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.852L1.258 2.25H8.08l4.259 5.631zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                  X / Twitter
                </button>

                <button
                  onClick={handleWhatsApp}
                  className="flex items-center justify-center gap-3 bg-green-500 hover:bg-green-600 text-white font-semibold py-4 rounded-xl transition-all active:scale-95"
                >
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp
                </button>

                <button
                  onClick={handleCopyLink}
                  className="flex items-center justify-center gap-3 bg-white/10 hover:bg-white/20 text-white font-semibold py-4 rounded-xl transition-all active:scale-95"
                >
                  <Link className="w-5 h-5" />
                  {copied ? 'Copied!' : 'Copy Link'}
                </button>
              </div>

              <button
                onClick={handleNativeShare}
                className="w-full flex items-center justify-center gap-3 bg-white/10 hover:bg-white/20 text-white font-semibold py-4 rounded-xl transition-all active:scale-95"
              >
                <Share2 className="w-5 h-5" />
                More Options
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
