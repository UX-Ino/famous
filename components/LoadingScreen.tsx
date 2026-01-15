import React, { useState, useEffect } from 'react';
import ChinaMapSVG from './ChinaMapSVG';

interface LoadingScreenProps {
  onLoadingComplete: () => void;
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({ onLoadingComplete }) => {
  const [phase, setPhase] = useState<'drawing' | 'scaling' | 'fading' | 'complete'>('drawing');
  const [scale, setScale] = useState(1);
  const [opacity, setOpacity] = useState(1);

  const handleDrawingComplete = () => {
    setPhase('scaling');
  };

  useEffect(() => {
    if (phase === 'scaling') {
      // Trigger scaling via state change after a brief delay to ensure render
      const timer = setTimeout(() => {
        // Scaling is handled by CSS class/style based on phase
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [phase]);

  // Handle CSS transition end to proceed to fading
  const handleTransitionEnd = () => {
    if (phase === 'scaling') {
      setPhase('fading');
    }
  };

  useEffect(() => {
    if (phase === 'fading') {
      const timer = setTimeout(() => {
        setPhase('complete');
        onLoadingComplete();
      }, 500); // Wait for fade out
      return () => clearTimeout(timer);
    }
  }, [phase, onLoadingComplete]);

  if (phase === 'complete') {
    return null;
  }

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-[#051622] transition-opacity duration-500 ${phase === 'fading' ? 'opacity-0' : 'opacity-100'}`}
    >
      <div
        className="flex items-center justify-center absolute transition-all duration-1000 ease-[cubic-bezier(0.83, 0, 0.17, 1)]"
        style={{
          width: phase === 'drawing' ? '300px' : '180vw',
          height: phase === 'drawing' ? '220px' : '180vh',
          transform: 'translate(-50%, -50%)',
          top: phase === 'drawing' ? 'calc(50%)' : 'calc(50% + 4rem)',
          left: "50%"
        }}
        onTransitionEnd={handleTransitionEnd}
      >
        <ChinaMapSVG
          isAnimating={phase === 'drawing'}
          onAnimationComplete={handleDrawingComplete}
        />
      </div>

      {phase === 'drawing' && (
        <p className="absolute bottom-20 text-teal-400 text-sm font-medium tracking-widest uppercase animate-pulse">
          Loading...
        </p>
      )}
    </div>
  );
};

export default LoadingScreen;
