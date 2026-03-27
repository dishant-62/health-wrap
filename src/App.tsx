import { useState } from 'react';
import { LandingPage } from './components/LandingPage';
import { LoadingScreen } from './components/LoadingScreen';
import { StoryViewer } from './components/StoryViewer';
import { useHealthData } from './hooks/useHealthData';
import { shareToSocial, downloadAsImage } from './utils/shareUtils';

type AppState = 'landing' | 'loading' | 'story';

function App() {
  const [appState, setAppState] = useState<AppState>('landing');
  const { insights, loading, stage, generateData } = useHealthData(2024);

  const handleStart = async () => {
    setAppState('loading');
    await generateData();
    setAppState('story');
  };

  const handleShare = async (platform: string) => {
    await shareToSocial(platform, `Check out my 2024 Health Wrapped! 💪 I crushed my fitness goals this year.`);
  };

  const handleDownload = async () => {
    await downloadAsImage('story-container', 'my-health-wrapped-2024.png');
  };

  if (appState === 'landing') {
    return <LandingPage onStart={handleStart} />;
  }

  if (appState === 'loading' || loading) {
    return <LoadingScreen stage={stage} />;
  }

  if (appState === 'story' && insights) {
    return (
      <div id="story-container">
        <StoryViewer
          insights={insights}
          onShare={handleShare}
          onDownload={handleDownload}
        />
      </div>
    );
  }

  return null;
}

export default App;
