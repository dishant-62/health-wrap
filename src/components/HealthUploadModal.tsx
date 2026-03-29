import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, X, FileText, Loader2, AlertCircle } from 'lucide-react';
import { parseAppleHealthExport } from '../utils/appleHealthParser';
import { HealthData } from '../types/health';

interface HealthUploadModalProps {
  onClose: () => void;
  onDataReady: (data: HealthData[]) => void;
}

export function HealthUploadModal({ onClose, onDataReady }: HealthUploadModalProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isParsing, setIsParsing] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = async (file: File) => {
    if (!file.name.endsWith('.xml')) {
      setError('Please upload an export.xml file (not the .zip). See instructions below.');
      return;
    }
    setError('');
    setIsParsing(true);
    try {
      const data = await parseAppleHealthExport(file);
      onDataReady(data);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to parse the file. Please try again.');
    } finally {
      setIsParsing(false);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm px-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="relative w-full max-w-lg bg-slate-900 border border-white/10 rounded-3xl p-8 space-y-6 shadow-2xl"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
            aria-label="Close"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="text-center space-y-2">
            <div className="flex justify-center mb-3">
              <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 814 1000"
                  className="w-8 h-8"
                  fill="white"
                  aria-hidden="true"
                >
                  <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76 0-103.7 40.8-165.9 40.8s-105-57.8-155.5-127.4C46 790.7 0 663 0 541.8c0-207.6 135.4-317.3 269-317.3 71 0 130.1 46.4 174.5 46.4 42.8 0 109.6-49.7 192.5-49.7 30.8 0 110.6 2.6 168.3 80.1zm-234.2-181.8c30.8-36.8 52.5-88.3 52.5-139.8 0-7.1-.6-14.3-1.9-20.1-49.7 1.9-108.8 33.1-144.9 75.1-27.5 31.3-55.1 83.5-55.1 136 0 7.7.6 15.4 1.3 17.9 3.2.6 8.4 1.3 13.6 1.3 44.8 0 101.6-29.5 134.5-70.4z" />
                </svg>
              </div>
            </div>
            <h2 className="text-2xl font-bold text-white">Connect Apple Health</h2>
            <p className="text-gray-400 text-sm">
              Upload your Apple Health export to see your real 2025 stats
            </p>
          </div>

          {/* Instructions */}
          <div className="bg-white/5 rounded-2xl p-4 space-y-3">
            <p className="text-sm font-semibold text-cyan-400 uppercase tracking-wide">
              How to export your data
            </p>
            <ol className="space-y-2 text-sm text-gray-300 list-none">
              {[
                'Open the Health app on your iPhone',
                'Tap your profile picture (top right)',
                'Scroll down and tap Export All Health Data',
                'Save or share the .zip file to your computer',
                'Extract the zip — you\'ll get an export.xml file',
                'Upload that export.xml file below',
              ].map((step, i) => (
                <li key={i} className="flex gap-3 items-start">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 text-xs flex items-center justify-center font-bold mt-0.5">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Drop zone */}
          <div
            className={`relative border-2 border-dashed rounded-2xl p-8 text-center transition-colors cursor-pointer ${
              isDragging
                ? 'border-cyan-400 bg-cyan-400/10'
                : 'border-white/20 hover:border-white/40 hover:bg-white/5'
            }`}
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".xml"
              className="hidden"
              onChange={handleInputChange}
            />
            {isParsing ? (
              <div className="space-y-3">
                <Loader2 className="w-10 h-10 mx-auto text-cyan-400 animate-spin" />
                <p className="text-gray-300">Parsing your health data…</p>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex justify-center gap-3">
                  <Upload className="w-8 h-8 text-gray-400" />
                  <FileText className="w-8 h-8 text-gray-400" />
                </div>
                <p className="text-white font-medium">Drop export.xml here or click to browse</p>
                <p className="text-gray-500 text-xs">.xml files only · data never leaves your device</p>
              </div>
            )}
          </div>

          {error && (
            <div className="flex gap-2 items-start bg-red-500/10 border border-red-500/20 rounded-xl p-3">
              <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-300">{error}</p>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
