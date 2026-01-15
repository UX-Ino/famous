
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="max-w-[1600px] mx-auto px-6 py-24 animate-fade-in">
      <div className="text-center mb-24">
        <span className="text-teal-600 font-bold text-sm uppercase tracking-widest mb-4 block">Our Expertise</span>
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6 italic text-slate-900">중국 마케팅, <br className="md:hidden"/> 그 복잡한 한계를 허물다.</h1>
        <p className="text-slate-500 text-xl font-light max-w-2xl mx-auto">
          ETRIBE MINT는 독자적인 AI 기술과 데이터를 통해 <br className="hidden md:block"/> 중국 시장 진출의 모든 장벽을 투명하게 제거합니다.
        </p>
      </div>

      {/* Model Comparison */}
      <section className="mb-32">
        <h2 className="text-3xl font-bold text-center mb-16">맞춤형 마케팅 모델</h2>
        <div className="grid md:grid-cols-2 gap-8">
           <div className="bg-white p-10 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-2xl font-bold mb-4 text-teal-600">체험단(Seeding) 패키지</h3>
              <p className="text-slate-500 mb-8 font-light">초기 브랜드 인지도 확보와 대량 검색 데이터 확보에 적합합니다.</p>
              <ul className="space-y-4 mb-10">
                 {['합리적인 고정가 패키지', '대량 리뷰 콘텐츠 배포', '단기간 검색 노출 극대화', 'AI 자동 원고 검수'].map((item, i) => (
                   <li key={i} className="flex items-center gap-3 text-slate-700 font-medium text-sm">
                     <span className="w-5 h-5 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center text-[10px]">✓</span>
                     {item}
                   </li>
                 ))}
              </ul>
              <button className="w-full py-4 rounded-xl border border-teal-600 text-teal-600 font-bold hover:bg-teal-50 transition">상세 문의하기</button>
           </div>
           <div className="bg-slate-900 p-10 rounded-2xl shadow-xl text-white">
              <h3 className="text-2xl font-bold mb-4 text-teal-400">KOL 프리미엄 캠페인</h3>
              <p className="text-slate-400 mb-8 font-light">타겟 페르소나에 맞춘 고효율 파트너링으로 실제 매출 전환에 기여합니다.</p>
              <ul className="space-y-4 mb-10">
                 {['정밀 오디언스 분석 매칭', '고퀄리티 브랜디드 콘텐츠', '실시간 성과 추적 리포트', '1:1 전담 캠페인 관리'].map((item, i) => (
                   <li key={i} className="flex items-center gap-3 text-slate-200 font-medium text-sm">
                     <span className="w-5 h-5 bg-teal-900 text-teal-400 rounded-full flex items-center justify-center text-[10px]">✓</span>
                     {item}
                   </li>
                 ))}
              </ul>
              <button className="w-full py-4 rounded-xl bg-teal-500 text-white font-bold hover:bg-teal-600 transition">상세 문의하기</button>
           </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-slate-100 -mx-6 px-6 rounded-3xl">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-20 italic text-slate-900">5분 만에 완료되는 자동화 프로세스</h2>
          <div className="relative">
            {/* Connector Line */}
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-slate-200 -translate-y-1/2 hidden md:block opacity-50"></div>
            
            <div className="grid md:grid-cols-4 gap-12 relative z-10">
              {[
                { step: '01', title: '캠페인 등록', desc: '브랜드와 제품 이미지, 목표 예산을 입력합니다.' },
                { step: '02', title: 'AI 매칭', desc: '2,000만 DB 중 최적의 인플루언서를 즉시 제안합니다.' },
                { step: '03', title: '자동 섭외/심사', desc: 'AI가 실시간 소통하며 가이드를 전달하고 검수합니다.' },
                { step: '04', title: '성과 리포트', desc: '클릭 한 번으로 캠페인의 정확한 ROI 리포트가 생성됩니다.' }
              ].map((p, i) => (
                <div key={i} className="text-center group">
                  <div className="w-16 h-16 bg-white border-4 border-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-6 text-xl font-black text-teal-600 shadow-lg group-hover:scale-110 transition-transform">
                    {p.step}
                  </div>
                  <h4 className="text-lg font-bold mb-3 text-slate-800">{p.title}</h4>
                  <p className="text-sm text-slate-500 leading-relaxed font-light">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
