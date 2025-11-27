import { useState } from 'react';
import { LandingPage } from './pages/LandingPage';
import { AppPage } from './pages/AppPage';

type View = 'landing' | 'app';

function App() {
  const [currentView, setCurrentView] = useState<View>('landing');

  return (
    <>
      {currentView === 'landing' ? (
        <LandingPage onGetStarted={() => setCurrentView('app')} />
      ) : (
        <AppPage onBackToHome={() => setCurrentView('landing')} />
      )}
    </>
  );
}

export default App;
