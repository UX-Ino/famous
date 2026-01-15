
import React, { useState, useEffect, useCallback } from 'react';
import { Page } from '../types';
import { MOCK_INFLUENCERS } from '../constants';
import InfluencerCard from './InfluencerCard';
import { Send } from 'lucide-react';
import mapImg from '@/china-mask.png';
import FeaturesSection from './FeaturesSection';

interface HomeProps {
  onNavigate: (page: Page) => void;
  hasMembership: boolean;
  startAnimation?: boolean;
  isAppLoading?: boolean;
}

const Home: React.FC<HomeProps> = ({ onNavigate, hasMembership, startAnimation = false, isAppLoading = false }) => {
  // Generate 48 mock images for a denser grid (8x6) to define the map shape better
  const gridImages = Array.from({ length: 48 }).map((_, i) => ({
    id: i,
    src: `https://picsum.photos/seed/mint_china_${i}/300/300`
  }));

  // Animation states
  const [visibleGridItems, setVisibleGridItems] = useState<Set<number>>(new Set());
  const [showHeroContent, setShowHeroContent] = useState(false);
  const [gridAnimationComplete, setGridAnimationComplete] = useState(false);

  // Random grid reveal animation
  useEffect(() => {
    // If app is loading, keep everything hidden regardless of startAnimation
    if (isAppLoading) {
      setVisibleGridItems(new Set());
      setShowHeroContent(false);
      return;
    }

    if (!startAnimation) {
      // If no animation requested and not loading, show everything immediately
      setVisibleGridItems(new Set(gridImages.map((_, i) => i)));
      setShowHeroContent(true);
      return;
    }

    // Start revealing grid items randomly
    const remainingIndices = [...Array(48).keys()];
    let revealedCount = 0;
    const totalItems = 48;
    const revealInterval = 50; // ms between each reveal

    const intervalId = setInterval(() => {
      if (remainingIndices.length === 0) {
        clearInterval(intervalId);
        setGridAnimationComplete(true);
        return;
      }

      // Pick random index from remaining
      const randomIdx = Math.floor(Math.random() * remainingIndices.length);
      const itemIndex = remainingIndices.splice(randomIdx, 1)[0];

      setVisibleGridItems(prev => new Set([...prev, itemIndex]));
      revealedCount++;
    }, revealInterval);

    return () => clearInterval(intervalId);
  }, [startAnimation, isAppLoading, gridImages.length]);

  // Show hero content after grid animation
  useEffect(() => {
    if (gridAnimationComplete) {
      const timer = setTimeout(() => {
        setShowHeroContent(true);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [gridAnimationComplete]);


  return (
    <>
      {/* Floating CTA Button - Icon only, expands on hover */}
      <button
        onClick={() => onNavigate(Page.Inquiry)}
        className="fixed bottom-8 right-6 md:bottom-10 md:right-10 z-50 bg-[#051622] hover:bg-teal-600 text-white p-4 rounded-full shadow-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-teal-900/30 flex items-center font-bold group animate-fade-in hover:pr-8"
      >
        <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center group-hover:bg-white/20 transition-colors shrink-0">
          <Send size={20} className="text-teal-400 group-hover:text-white transition-colors" />
        </div>
        <div className="text-left overflow-hidden max-w-0 opacity-0 group-hover:max-w-[140px] group-hover:opacity-100 group-hover:ml-4 transition-all duration-500 ease-in-out whitespace-nowrap">
          <span className="block text-[10px] text-slate-400 group-hover:text-teal-100 uppercase font-bold tracking-wider">Free Proposal</span>
          <span className="block text-sm md:text-base -mt-0.5">제안 신청하기</span>
        </div>
      </button>

      <div className="animate-fade-in relative">
        {/* Hero Section - Full Page Grid Background with Spotlight Mask */}
        <section className="relative w-full h-[calc(100vh-4rem)] flex items-center justify-center overflow-hidden bg-[#051622]">

          {/* Mask Container */}
          <div
            className="z-0 pointer-events-none"
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              width: '150vw',
              height: '150vh',
              transform: 'translate(-50%, -50%)',
              maskImage: `url(${mapImg}), radial-gradient(ellipse 80% 80% at center, black 40%, transparent 75%)`,
              WebkitMaskImage: `url(${mapImg}), radial-gradient(ellipse 80% 80% at center, black 40%, transparent 75%)`,
              maskSize: 'contain, 100% 100%',
              WebkitMaskSize: 'contain, 100% 100%',
              maskRepeat: 'no-repeat',
              WebkitMaskRepeat: 'no-repeat',
              maskPosition: 'center',
              WebkitMaskPosition: 'center',
              maskComposite: 'intersect',
              WebkitMaskComposite: 'source-in',
              maskMode: 'alpha',
              WebkitMaskMode: 'alpha',
              opacity: 0.9,
            }}
          >
            {/* Denser Grid for better visual density */}
            {/* Fallback background color ensures visibility even if images fail */}
            <div className="w-full h-full grid grid-cols-6 md:grid-cols-8 grid-rows-6 gap-1 bg-teal-900/20">
              {gridImages.map((img) => (
                <div
                  key={img.id}
                  className="relative w-full h-full overflow-hidden group transition-opacity duration-500"
                  style={{ opacity: visibleGridItems.has(img.id) ? 1 : 0 }}
                >
                  <img
                    src={img.src}
                    alt="influencer"
                    className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700 ease-in-out filter saturate-0 group-hover:saturate-100"
                  />
                  <div className="absolute inset-0 bg-[#051622]/30 group-hover:bg-transparent transition-colors"></div>
                </div>
              ))}
            </div>
          </div>

          {/* Soft Blur Overlay for smooth edge blending */}
          <div
            className="absolute inset-0 z-[1] pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse 70% 70% at center, transparent 30%, #051622 70%)',
            }}
          ></div>

          {/* Minimal Overlays for Text Readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#051622] via-[#051622]/10 to-transparent z-10 pointer-events-none"></div>

          {/* Main Content */}
          <div className="relative z-20 text-center px-6 max-w-6xl mx-auto mt-10 overflow-hidden">
            {/* Badge */}
            <div className="overflow-hidden mb-6 inline-block">
              <span
                className={`inline-block py-1 px-3 rounded-full bg-teal-500/20 border border-teal-500/50 text-teal-300 text-xs md:text-sm font-bold uppercase tracking-widest backdrop-blur-md shadow-lg transition-transform duration-1000 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${showHeroContent ? 'translate-y-0' : 'translate-y-[150%]'
                  }`}
                style={{ transitionDelay: '100ms' }}
              >
                FAMOUS
              </span>
            </div>

            {/* Title */}
            <div className="overflow-hidden mb-8 px-4 pb-2">
              <h1
                className={`text-4xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight tracking-tight drop-shadow-2xl transition-transform duration-1000 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${showHeroContent ? 'translate-y-0' : 'translate-y-[110%]'
                  }`}
                style={{ transitionDelay: '300ms' }}
              >
                중국 소비자들 앞에, <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-300 italic block mt-2 p-1">당신의 브랜드 더 유명해질 수 있습니다</span>
              </h1>
            </div>

            {/* Description */}
            <div className="overflow-hidden mb-12 max-w-3xl mx-auto">
              <div
                className={`transition-transform duration-1000 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${showHeroContent ? 'translate-y-0' : 'translate-y-[110%]'
                  }`}
                style={{ transitionDelay: '500ms' }}
              >
                <p className="text-slate-100 text-lg md:text-2xl font-light leading-relaxed drop-shadow-xl bg-[#051622]/40 backdrop-blur-sm p-6 rounded-2xl inline-block border border-white/10">
                  중국에서 당신의 브랜드 이야기가 시작됩니다. <br className="hidden md:block" />
                  14억 소비자가 기다립니다.
                  <span className="block mt-4 font-normal text-teal-100">
                    당신의 브랜드 중국에서 주목받는 순간<br />
                    <span className="font-bold text-white">페이머스</span> 함께 만듭니다.
                  </span>
                </p>
              </div>
            </div>

            {/* CTA Button */}
            <div className="overflow-hidden">
              <div
                className={`flex flex-col md:flex-row items-center justify-center gap-6 transition-transform duration-1000 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${showHeroContent ? 'translate-y-0' : 'translate-y-[150%]'
                  }`}
                style={{ transitionDelay: '700ms' }}
              >
                <button
                  onClick={() => onNavigate(Page.Search)}
                  className="w-full md:w-auto bg-teal-500 hover:bg-teal-600 text-white px-12 py-5 rounded-2xl text-xl font-bold transition-all shadow-[0_0_40px_-10px_rgba(20,184,166,0.5)] hover:shadow-[0_0_60px_-10px_rgba(20,184,166,0.7)] hover:-translate-y-1"
                >
                  인플루언서 검색하기
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section (Stats + Grid) */}
        <FeaturesSection />

        {/* Preview Section - Compact Full Screen */}
        <section className="h-[calc(100vh-4rem)] flex flex-col justify-center bg-white overflow-hidden scroll-mt-16">
          <div className="max-w-[1600px] w-full mx-auto px-6 h-full flex flex-col justify-center transform scale-90 md:scale-95 origin-center">

            <div className="flex justify-between items-end mb-6 md:mb-8 border-b border-slate-100 pb-4">
              <div className="text-left">
                <h2 className="text-2xl md:text-3xl font-bold mb-2 text-slate-900 leading-tight">지금 주목받는 <br className="hidden md:block" />인플루언서</h2>
                <p className="text-slate-500 text-sm md:text-base">카테고리별 실시간 인기 파트너를 확인하세요.</p>
              </div>
              <button
                onClick={() => onNavigate(Page.Search)}
                className="text-teal-600 font-bold hover:underline text-sm md:text-base flex items-center group"
              >
                전체 보기 <span className="ml-2 transform group-hover:translate-x-1 transition-transform">&rarr;</span>
              </button>
            </div>

            <div className="grid md:grid-cols-3 gap-4 md:gap-6 flex-grow max-h-[60vh]">
              {MOCK_INFLUENCERS.slice(0, 3).map((inf) => (
                <div key={inf.id} className="h-full">
                  <InfluencerCard influencer={inf} hasMembership={hasMembership} />
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* CTA */}

      </div>
    </>
  );
};

export default Home;
