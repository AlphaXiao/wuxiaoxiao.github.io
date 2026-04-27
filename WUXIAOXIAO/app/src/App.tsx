import { useState, useEffect, useCallback } from 'react';
import { Routes, Route } from 'react-router';
import { LanguageProvider } from './context/LanguageContext';
import { useLenis } from './hooks/useLenis';
import LoadingScreen from './sections/LoadingScreen';
import TopNav from './components/TopNav';
import MarqueeBackground from './components/MarqueeBackground';
import Biography from './pages/Biography';
import Detail from './pages/Detail';

function AppContent() {
  const [isLoading, setIsLoading] = useState(true);
  useLenis();

  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      @keyframes float {
        0% { transform: translateY(0) rotate(0deg); opacity: 0; }
        10% { opacity: 1; }
        90% { opacity: 1; }
        100% { transform: translateY(-100vh) rotate(360deg); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
    return () => { document.head.removeChild(style); };
  }, []);

  const handleLoadingComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  return (
    <div className="relative min-h-screen">
      {isLoading && <LoadingScreen onComplete={handleLoadingComplete} />}
      {!isLoading && (
        <>
          <TopNav />
          {/* Scrolling marquee background on all pages */}
          <MarqueeBackground />
          <Routes>
            <Route path="/" element={<Biography />} />
            <Route path="/detail" element={<Detail />} />
          </Routes>
        </>
      )}
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
