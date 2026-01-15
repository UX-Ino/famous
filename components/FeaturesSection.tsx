
import React, { useEffect, useRef, useState } from 'react';
import { Target, Zap, BarChart3, CheckCircle2 } from 'lucide-react';

const stats = [
  { id: 1, label: '활성 DB 수', value: 2000, suffix: '만+', description: '중국 전역 인플루언서 커버리지' },
  { id: 2, label: '매칭 정확도', value: 95, suffix: '%', description: 'AI 기반 오디언스 분석' },
  { id: 3, label: '업무 효율성', value: 9, suffix: '배', description: '기존 수동 프로세스 대비' },
  { id: 4, label: '연간 캠페인', value: 15000, displayValue: '1.5만+', suffix: '', description: '성공적인 캠페인 집행' }
];

const features = [
  {
    id: 1,
    title: 'AI 정밀 매칭',
    desc: '단순 팔로워 수가 아닌, 제품의 특징과 타겟 오디언스의 페르소나를 AI가 정밀 분석하여 브랜드에 가장 적합한 인플루언서를 매칭합니다.',
    icon: Target,
    color: 'text-rose-500',
    bg: 'bg-rose-500/10'
  },
  {
    id: 2,
    title: '풀 프로세스 자동화',
    desc: '인플루언서 리스트업부터 섭외 요청, 원고 검수, 포스팅 확인까지 복잡한 마케팅 과정을 원스톱으로 자동화하여 업무 리소스를 혁신적으로 절감합니다.',
    icon: Zap,
    color: 'text-amber-500',
    bg: 'bg-amber-500/10'
  },
  {
    id: 3,
    title: '실시간 성과 대시보드',
    desc: '도우인, 샤오홍슈, 위챗 등 중국 주요 플랫폼의 캠페인 데이터를 실시간으로 수집하고 분석하여 투명하고 정확한 성과 리포트를 제공합니다.',
    icon: BarChart3,
    color: 'text-blue-500',
    bg: 'bg-blue-500/10'
  }
];

const useCountUp = (end: number, duration: number = 2000, start: boolean = false) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    let startTime: number | null = null;
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = currentTime - startTime;

      if (progress < duration) {
        const percentage = progress / duration;
        // EaseOutQuart
        const ease = 1 - Math.pow(1 - percentage, 4);
        setCount(Math.floor(end * ease));
        requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    requestAnimationFrame(animate);
  }, [end, duration, start]);

  return count;
};

const FeaturesSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="min-h-[calc(100vh-4rem)] flex flex-col justify-center py-8 md:py-12 bg-[#F8F9FA] relative overflow-hidden scroll-mt-16"
    >
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-teal-500/5 blur-[100px]" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[600px] h-[600px] rounded-full bg-blue-500/5 blur-[100px]" />
      </div>

      <div className="max-w-[1400px] w-full mx-auto px-6 relative z-10 flex flex-col h-full justify-center">

        {/* Header */}
        <div className={`text-center mb-8 md:mb-12 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700 mb-3 py-1">
            혁신적인 마케팅 자동화 솔루션
          </h2>
          <p className="text-slate-500 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            데이터 수집부터 성과 분석까지 AI 기술로 혁신합니다.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-10 mb-8 md:mb-12 border-b border-slate-200/60 pb-8 md:pb-12">
          {stats.map((stat, index) => {
            const count = useCountUp(stat.value, 2000, isVisible);
            return (
              <div
                key={stat.id}
                className={`text-center space-y-1 transition-all duration-700 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                  }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center justify-center text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight">
                  <span className="tabular-nums text-teal-600">
                    {stat.id === 4 ? (isVisible ? '1.5' : '0') : count.toLocaleString()}
                  </span>
                  <span className="text-slate-900 ml-1">{stat.suffix}</span>
                </div>
                <p className="text-slate-500 font-medium text-sm">{stat.label}</p>
              </div>
            );
          })}
        </div>

        {/* Features Grid - More compact */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.id}
              className={`bg-white rounded-[1.5rem] p-6 md:p-8 shadow-sm hover:shadow-xl transition-all duration-500 group border border-slate-100/50 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
                }`}
              style={{ transitionDelay: `${300 + index * 150}ms` }}
            >
              <div className={`w-12 h-12 md:w-14 md:h-14 rounded-xl ${feature.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}>
                <feature.icon size={24} className={feature.color} />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-teal-600 transition-colors">
                {feature.title}
              </h3>
              <p className="text-slate-500 leading-relaxed text-sm">
                {feature.desc}
              </p>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
