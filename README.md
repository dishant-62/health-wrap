# Health Wrapped 🎧

A Spotify Wrapped-style experience for your personal health and fitness data. Transform your yearly health metrics into a beautiful, shareable story.

## Features

### Core Functionality
- **Beautiful Story Mode**: Full-screen slides with smooth transitions
- **Comprehensive Analytics**: Steps, distance, calories, sleep, and more
- **Smart Insights**: AI-powered personality types and achievements
- **Shareability**: Export to Instagram, download as image
- **Mobile-First**: Optimized for mobile with swipe gestures

### What's Included
- 📊 **Yearly Stats**: Total steps, distance traveled, calories burned
- 🏃 **Activity Insights**: Longest streaks, most active months, peak performance
- 😴 **Sleep Analysis**: Average sleep hours with personalized feedback
- 🎯 **Personality Types**: Fun classifications based on your health patterns
- 🏆 **Achievements**: Milestone tracking and celebrations
- 📈 **Smart Comparisons**: Distance/calorie equivalents for context

## Tech Stack

- **Frontend**: React + TypeScript + Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Database**: Supabase (PostgreSQL)
- **Charts**: Custom animated counters
- **Image Export**: html-to-image

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables in `.env`:
   ```
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Build for production:
   ```bash
   npm run build
   ```

## Project Structure

```
src/
├── components/
│   ├── slides/           # Individual story slides
│   ├── AnimatedCounter.tsx
│   ├── LandingPage.tsx
│   ├── LoadingScreen.tsx
│   ├── StorySlide.tsx
│   └── StoryViewer.tsx
├── hooks/
│   └── useHealthData.ts  # Data management hook
├── lib/
│   └── supabase.ts       # Supabase client
├── types/
│   └── health.ts         # TypeScript definitions
├── utils/
│   ├── constants.ts      # App constants
│   ├── insightGenerator.ts
│   ├── mockData.ts       # Demo data generator
│   └── shareUtils.ts     # Share functionality
└── App.tsx              # Main app component
```

## Database Schema

### Tables
- **profiles**: User profiles and settings
- **health_data**: Daily health metrics
- **yearly_insights**: Computed yearly summaries
- **shares**: Share tracking

All tables have Row Level Security (RLS) enabled for data protection.

## Features in Detail

### Story Slides
1. **Intro**: Welcome animation with year
2. **Steps**: Total steps with animated counter
3. **Distance**: Kilometers with fun equivalents
4. **Calories**: Total burned with food comparisons
5. **Sleep**: Average hours and total days
6. **Streak**: Longest streak and most active month
7. **Personality**: Fun type classification with percentile
8. **Summary**: Achievements and highlights
9. **Share**: Social sharing options

### Personality Types
- Night Owl Athlete
- Morning Warrior
- Consistency Champion
- Distance Demon
- Calorie Crusher
- Balanced Builder

### Sharing
- Instagram Stories format
- Direct download as PNG
- Social media integration
- Watermarked for virality

## Development

### Key Commands
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Design Principles
- Mobile-first responsive design
- Dark aesthetic with vibrant gradients
- Smooth animations and micro-interactions
- Accessibility-focused
- Performance-optimized

## Future Enhancements

- [ ] Real Apple HealthKit integration
- [ ] Multi-year comparisons
- [ ] Friend leaderboards
- [ ] Video export
- [ ] More personality types
- [ ] Custom color themes
- [ ] Workout type breakdowns
- [ ] Heart rate zones
- [ ] AI-generated insights via OpenAI

## License

MIT

## Credits

Built with inspiration from:
- Spotify Wrapped
- Apple Fitness+
- YouTube Music Recap

---

**Built with Health Wrapped** ✨
