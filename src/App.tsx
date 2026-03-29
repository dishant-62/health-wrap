import { useState } from 'react';
import { LandingPage } from './components/LandingPage';
import { LoadingScreen } from './components/LoadingScreen';
import { StoryViewer } from './components/StoryViewer';
import { useHealthData } from './hooks/useHealthData';
import { shareToSocial, downloadAsImage } from './utils/shareUtils';
import { supabase } from './lib/supabase';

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

  const handleStart = async (userId: string = 'demo-user') => {
    setAppState('loading');
    await generateData(userId);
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
    const response = await window.AppleID.auth.signIn();

    let userId = 'demo-user';

    if (supabase) {
      const { data, error } = await supabase.auth.signInWithIdToken({
        provider: 'apple',
        token: response.authorization.id_token,
      });

      if (error) throw error;

      const user = data.user;
      if (user) {
        userId = user.id;

        const firstName = response.user?.name?.firstName ?? '';
        const lastName = response.user?.name?.lastName ?? '';
        const displayName = `${firstName} ${lastName}`.trim() || (user.email ?? '');

        const { error: upsertError } = await supabase.from('profiles').upsert({
          id: user.id,
          email: user.email ?? '',
          display_name: displayName,
          updated_at: new Date().toISOString(),
        });

        if (upsertError) throw upsertError;
      }
    }

    await handleStart(userId);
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
