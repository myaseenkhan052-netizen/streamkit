import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroInput from './components/HeroInput';
import VideoDashboard from './components/VideoDashboard';
import { VideoMetadata } from './types';
import { getThumbnailUrl } from './utils/youtubeUtils';

const App: React.FC = () => {
  const [currentVideo, setCurrentVideo] = useState<VideoMetadata | null>(null);

  const handleVideoFound = (id: string) => {
    setCurrentVideo({
      id,
      url: `https://youtube.com/watch?v=${id}`,
      thumbnailMaxRes: getThumbnailUrl(id, 'maxresdefault'),
      thumbnailStandard: getThumbnailUrl(id, 'hqdefault')
    });
  };

  const handleReset = () => {
    setCurrentVideo(null);
  };

  return (
    <div className="min-h-screen bg-[#0f172a] bg-[url('https://assets.codepen.io/1462889/overlay.png')] bg-fixed selection:bg-brand-500/30">
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-brand-900/20 to-transparent pointer-events-none"></div>
      
      <Navbar />
      
      <main className="relative pt-8">
        {!currentVideo ? (
          <HeroInput onVideoFound={handleVideoFound} />
        ) : (
          <VideoDashboard video={currentVideo} onReset={handleReset} />
        )}
      </main>

      <footer className="w-full py-8 text-center text-slate-600 text-sm border-t border-white/5 mt-auto">
        <p>&copy; {new Date().getFullYear()} StreamKit AI. All rights reserved.</p>
        <p className="text-xs mt-2 opacity-60">This tool is for educational purposes. Please respect copyright laws.</p>
      </footer>
    </div>
  );
};

export default App;