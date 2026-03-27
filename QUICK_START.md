# Quick Start Guide 🚀

Get your Health Wrapped running in 60 seconds!

## 1. Install Dependencies

```bash
npm install
```

## 2. Run the App

```bash
npm run dev
```

## 3. Open Your Browser

Navigate to the URL shown in terminal (usually `http://localhost:5173`)

## 4. Experience Your Wrapped

1. Click **"Generate My Wrapped"** on the landing page
2. Watch the loading animation as your data processes
3. Navigate through your story:
   - **Desktop**: Use arrow keys or click navigation buttons
   - **Mobile**: Swipe left/right between slides
4. Share your results on the final slide

## What You'll See

### 9 Beautiful Slides

1. **Intro** - Welcome to your year
2. **Steps** - Total steps taken
3. **Distance** - Kilometers traveled with fun comparisons
4. **Calories** - Total burned with food equivalents
5. **Sleep** - Average hours and insights
6. **Streak** - Longest consecutive days
7. **Personality** - Your health type + percentile
8. **Summary** - Achievements and highlights
9. **Share** - Export and share options

## Current Demo Features

- ✅ Realistic mock data for 2024
- ✅ Smooth animations and transitions
- ✅ Mobile-optimized experience
- ✅ Share to social media
- ✅ Download as image
- ✅ Beautiful gradients and design

## Navigation Tips

### Desktop
- **Arrow Keys**: Navigate slides
- **Mouse**: Click navigation buttons
- **Dots**: Click to jump to specific slide

### Mobile
- **Swipe**: Left/right to navigate
- **Tap**: Navigation buttons work too
- **Progress Dots**: Shows current position

## Customization

Want to customize? Edit these files:

- **Colors/Gradients**: `src/utils/constants.ts`
- **Slide Content**: `src/components/slides/`
- **Data Patterns**: `src/utils/mockData.ts`
- **Insights Logic**: `src/utils/insightGenerator.ts`

## Share Options

### Download Image
1. Navigate to the final slide
2. Click "Download Image"
3. Image saves to your downloads folder

### Share to Social
1. Click "Share to Instagram"
2. Opens Instagram (mobile) or Instagram.com (desktop)
3. Upload the downloaded image

## Troubleshooting

### Build Errors?
```bash
npm run build
```
Check the error message and ensure all dependencies installed correctly.

### Blank Screen?
1. Check browser console (F12) for errors
2. Ensure dev server is running
3. Try clearing cache and reloading

### Animations Not Smooth?
- Close other browser tabs
- Try a different browser (Chrome recommended)
- Check if hardware acceleration is enabled

## Next Steps

1. **Connect Real Data**: See `HEALTHKIT_INTEGRATION.md`
2. **Deploy**: Build with `npm run build` and deploy to Vercel/Netlify
3. **Customize**: Make it your own with custom colors and insights

## Development Commands

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Check code quality
```

## Production Build

```bash
npm run build
```

Output goes to `dist/` folder - ready to deploy!

## Deploy Instantly

### Vercel
```bash
npx vercel
```

### Netlify
```bash
npx netlify deploy
```

## Support

- 📖 Full docs: `README.md`
- 🏥 HealthKit guide: `HEALTHKIT_INTEGRATION.md`
- 💾 Database schema: Check Supabase migration

---

**Enjoy your Health Wrapped!** ✨
