
import React, { useEffect, useState } from 'react';

interface SplashScreenProps {
  onFinish: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    // Total duration of splash screen
    const totalDuration = 3500;
    // Duration of exit animation
    const exitDuration = 800;

    const exitTimer = setTimeout(() => {
      setIsExiting(true);
    }, totalDuration - exitDuration);

    const finishTimer = setTimeout(() => {
      onFinish();
    }, totalDuration);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(finishTimer);
    };
  }, [onFinish]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-zinc-950 overflow-hidden transition-opacity duration-1000 ease-in-out ${
        isExiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
        {/* Background Ambient Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-zinc-800/20 rounded-full blur-[120px] animate-pulse"></div>

        <div className="relative z-10 text-center select-none">
            <h1 className="text-7xl md:text-9xl font-black tracking-tighter text-white overflow-hidden flex items-baseline justify-center">
                <span className="inline-block animate-[slideUpFade_0.8s_ease-out_forwards] opacity-0 translate-y-full">
                    Gelap
                </span>
                <span className="inline-block text-zinc-500 animate-[slideUpFade_0.8s_ease-out_0.2s_forwards] opacity-0 translate-y-full ml-2 md:ml-4 font-thin">
                    4.0
                </span>
            </h1>
            <div className="mt-4 overflow-hidden">
                <p className="text-zinc-500 text-lg md:text-xl tracking-[0.5em] uppercase animate-[fadeIn_1s_ease-out_1s_forwards] opacity-0">
                    AI Photo Editor
                </p>
            </div>
        </div>

        {/* Loading Progress Bar */}
        <div className="absolute bottom-16 md:bottom-24 w-64 h-0.5 bg-zinc-900 rounded-full overflow-hidden">
            <div className="h-full bg-white animate-[loadProgress_3s_ease-in-out_forwards] w-0"></div>
        </div>

        <style>{`
            @keyframes slideUpFade {
                0% { opacity: 0; transform: translateY(100%); }
                100% { opacity: 1; transform: translateY(0); }
            }
            @keyframes fadeIn {
                0% { opacity: 0; transform: translateY(10px); }
                100% { opacity: 1; transform: translateY(0); }
            }
            @keyframes loadProgress {
                0% { width: 0%; }
                20% { width: 10%; }
                50% { width: 40%; }
                80% { width: 80%; }
                100% { width: 100%; }
            }
        `}</style>
    </div>
  );
};

export default SplashScreen;
