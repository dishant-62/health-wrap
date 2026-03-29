import { useState, useEffect, useRef } from 'react';
import { AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { YearlyInsights } from '../types/health';
import { MONTH_NAMES } from '../utils/constants';

import { IntroSlide } from './slides/IntroSlide';
import { StepsSlide } from './slides/StepsSlide';
import { DistanceSlide } from './slides/DistanceSlide';
import { CaloriesSlide } from './slides/CaloriesSlide';
import { SleepSlide } from './slides/SleepSlide';
import { StreakSlide } from './slides/StreakSlide';
import { PersonalitySlide } from './slides/PersonalitySlide';
import { SummarySlide } from './slides/SummarySlide';
import { ShareSlide } from './slides/ShareSlide';
import { SharePanel } from './SharePanel';

const SLIDE_CAPTURE_ID = 'current-slide-capture';

interface StoryViewerProps {
  insights: YearlyInsights;
  onShare: (platform: string) => void;
  onDownload: () => void;
}

export function StoryViewer({ insights, onShare, onDownload }: StoryViewerProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const touchStartX = useRef(0);

  const slides = [
    <IntroSlide key="intro" year={insights.year} />,
    <StepsSlide key="steps" totalSteps={insights.total_steps} />,
    <DistanceSlide
      key="distance"
      totalDistanceMeters={insights.total_distance_meters}
      distanceEquivalent={insights.insights_data.distance_equivalent || ''}
    />,
    <CaloriesSlide
      key="calories"
      totalCalories={insights.total_calories}
      calorieEquivalent={insights.insights_data.calories_equivalent || ''}
    />,
    <SleepSlide key="sleep" avgSleepHours={insights.avg_sleep_hours} />,
    <StreakSlide
      key="streak"
      longestStreak={insights.longest_streak_days}
      mostActiveMonth={MONTH_NAMES[insights.most_active_month - 1]}
    />,
    <PersonalitySlide
      key="personality"
      personalityType={insights.personality_type}
      percentile={insights.insights_data.percentile || 75}
    />,
    <SummarySlide
      key="summary"
      funFacts={insights.insights_data.fun_facts || []}
      achievements={insights.insights_data.achievements || []}
    />,
    <ShareSlide
      key="share"
      year={insights.year}
      onShare={onShare}
      onDownload={onDownload}
    />,
  ];

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [currentSlide]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX;

    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }
  };

  return (
    <div
      className="relative w-full h-screen overflow-hidden"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div id={SLIDE_CAPTURE_ID} className="w-full h-full">
        <AnimatePresence mode="wait">
          {slides[currentSlide]}
        </AnimatePresence>
      </div>

      {/* Share button — top right, always visible */}
      <div className="absolute top-4 right-4 z-20">
        <SharePanel year={insights.year} slideId={SLIDE_CAPTURE_ID} />
      </div>

      <div className="absolute bottom-8 left-0 right-0 flex justify-center items-center gap-4 px-6 z-10">
        <button
          onClick={prevSlide}
          disabled={currentSlide === 0}
          className={`p-3 rounded-full backdrop-blur-md transition-all ${
            currentSlide === 0
              ? 'bg-white/5 text-gray-600 cursor-not-allowed'
              : 'bg-white/10 text-white hover:bg-white/20'
          }`}
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <div className="flex gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-2 rounded-full transition-all ${
                index === currentSlide
                  ? 'w-8 bg-white'
                  : 'w-2 bg-white/30 hover:bg-white/50'
              }`}
            />
          ))}
        </div>

        <button
          onClick={nextSlide}
          disabled={currentSlide === slides.length - 1}
          className={`p-3 rounded-full backdrop-blur-md transition-all ${
            currentSlide === slides.length - 1
              ? 'bg-white/5 text-gray-600 cursor-not-allowed'
              : 'bg-white/10 text-white hover:bg-white/20'
          }`}
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
}
