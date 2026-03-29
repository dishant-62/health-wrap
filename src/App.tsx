import { useState } from 'react';
import { LandingPage } from './components/LandingPage';
import { LoadingScreen } from './components/LoadingScreen';
import { StoryViewer } from './components/StoryViewer';
import { useHealthData } from './hooks/useHealthData';
import { shareToSocial, downloadAsImage } from './utils/shareUtils';

type AppState = 'landing' | 'loading' | 'story';

const APPLE_CLIENT_ID = import.meta.env.VITE_APPLE_CLIENT_ID ?? '';
const APPLE_REDIRECT_URI = import.meta.env.VITE_APPLE_REDIRECT_URI ?? window.location.origin;

function initAppleAuth() {
  if (!window.AppleID) return;
  window.AppleID.auth.init({
    clientId: APPLE_CLIENT_ID,
    scope: 'name email',
    redirectURI: APPLE_REDIRECT_URI,
    state: crypto.randomUUID(),
    usePopup: true,
  });
}

function App() {
  const [appState, setAppState] = useState<AppState>('landing');
  const { insights, loading, stage, generateData } = useHealthData(2024);

  const handleStart = async () => {
    setAppState('loading');
    await generateData();
    setAppState('story');
  };

  const handleAppleSignIn = async () => {
    if (!window.AppleID || !APPLE_CLIENT_ID) {
      // No Apple credentials configured — fall through to demo data
      await handleStart();
      return;
    }

    initAppleAuth();
    // This throws if the user cancels, so the caller handles the error
    await window.AppleID.auth.signIn();
    // Successfully signed in — proceed to generate wrapped with demo data
    await handleStart();
  };

  const handleShare = async (platform: string) => {
    await shareToSocial(platform, `Check out my 2024 Health Wrapped! 💪 I crushed my fitness goals this year.`);
  };

  const handleDownload = async () => {
    await downloadAsImage('story-container', 'my-health-wrapped-2024.png');
  };

  if (appState === 'landing') {
    return <LandingPage onStart={handleStart} onAppleSignIn={handleAppleSignIn} />;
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
