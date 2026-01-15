
import React, { useState, useMemo } from 'react';
import { CheckCircle, Upload, Star, ChevronRight, Lock } from 'lucide-react';

const Inquiry: React.FC = () => {
  const [step, setStep] = useState(1);
  const [kolBudget, setKolBudget] = useState(10000000); 
  
  const [formData, setFormData] = useState({
    brandName: '',
    category: '뷰티/패션',
    managerName: '',
    phone: '',
    email: '',
    content: '',
    privacyAgreement: false
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDone, setIsDone] = useState(false);

  const formatPrice = (price: number) => {
    return price.toLocaleString();
  };

  const kolPlatformFee = useMemo(() => kolBudget * 0.1, [kolBudget]);
  const kolTotal = useMemo(() => kolBudget + kolPlatformFee, [kolBudget, kolPlatformFee]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.privacyAgreement) {
      alert('개인정보 처리방침에 동의해주세요.');
      return;
    }
    setIsSubmitting(true);
    
    setTimeout(() => {
      setIsSubmitting(false);
      setIsDone(true);
    }, 2000);
  };

  if (isDone) {
    return (
      <div className="max-w-2xl mx-auto py-32 px-6 text-center animate-fade-in">
        <div className="inline-flex items-center justify-center w-24 h-24 bg-teal-100 text-teal-600 rounded-full mb-8">
          <CheckCircle size={48} />
        </div>
        <h1 className="text-4xl font-bold mb-4">문의가 정상적으로 접수되었습니다.</h1>
        <p className="text-slate-500 text-xl mb-12 font-light">
          입력하신 정보를 바탕으로 마케팅 전문가가 분석하여 <br/>
          24시간 이내에 캠페인 전략 리포트를 보내드립니다.
        </p>
        <button 
          onClick={() => window.location.reload()}
          className="bg-teal-600 text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-teal-700 transition shadow-lg shadow-teal-100"
        >
          메인으로 가기
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-[1000px] mx-auto py-16 px-6 animate-fade-in">
      <div className="text-center mb-16">
        <h1 className="text-3xl md:text-5xl font-extrabold mb-4 text-slate-900 tracking-tight">캠페인 제안 신청</h1>
        <p className="text-slate-400 text-lg font-light">브랜드에 가장 적합한 중국 마케팅 전략을 무료로 받아보세요.</p>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden mb-16">
        {/* Progress */}
        <div className="flex border-b border-slate-100 bg-slate-50">
           {[
             { id: 1, label: '브랜드 정보' },
             { id: 2, label: '캠페인 설정' },
             { id: 3, label: '추가 요청사항' }
           ].map(s => (
             <div 
               key={s.id} 
               className={`flex-1 py-6 text-center text-xs font-bold transition-all relative ${
                 step === s.id ? 'text-teal-600' : 'text-slate-400'
               } uppercase tracking-widest`}
             >
               {s.label}
               {step === s.id && <div className="absolute bottom-0 left-0 right-0 h-1 bg-teal-600"></div>}
             </div>
           ))}
        </div>

        <form onSubmit={handleSubmit} className="p-8 md:p-12">
          {step === 1 && (
            <div className="max-w-xl mx-auto space-y-8 animate-fade-in">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">브랜드명</label>
                <input 
                  required
                  type="text" 
                  placeholder="정확한 브랜드명을 입력해주세요." 
                  className="w-full p-4 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/20 text-sm"
                  value={formData.brandName}
                  onChange={e => setFormData({...formData, brandName: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">카테고리</label>
                <select 
                  className="w-full p-4 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/20 text-sm appearance-none bg-transparent"
                  value={formData.category}
                  onChange={e => setFormData({...formData, category: e.target.value})}
                >
                  <option>뷰티/패션</option>
                  <option>가전/테크</option>
                  <option>육아/키즈</option>
                  <option>푸드/건기식</option>
                  <option>기타</option>
                </select>
              </div>
              <div className="space-y-2">
                 <label className="text-sm font-bold text-slate-700">제품 대표 이미지 (선택)</label>
                 <div className="border-2 border-dashed border-slate-200 rounded-2xl p-12 text-center hover:border-teal-500 transition-colors cursor-pointer bg-slate-50/50">
                   <Upload className="mx-auto mb-4 text-slate-300" size={40} />
                   <p className="text-slate-500 text-sm">클릭하거나 파일을 드래그하여 업로드</p>
                 </div>
              </div>
              <div className="pt-6">
                 <button 
                  type="button"
                  onClick={() => setStep(2)}
                  className="w-full bg-[#051622] text-white py-4 rounded-xl font-bold text-lg hover:bg-slate-800 transition shadow-lg"
                 >
                   다음으로 &rarr;
                 </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-12 animate-fade-in">
              <div className="flex justify-center mb-8">
                <div className="flex items-center gap-2 px-6 py-3 rounded-lg text-lg font-bold bg-teal-50 text-teal-700 shadow-sm border border-teal-100">
                  <Star size={20} className="text-teal-600" fill="currentColor" />
                  프리미엄 KOL 캠페인
                </div>
              </div>

              <div className="max-w-xl mx-auto">
                  <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100">
                    <div className="flex justify-between items-center mb-8">
                      <h4 className="font-bold text-slate-800">KOL 총 예산 (실행가)</h4>
                      <span className="text-teal-600 font-black text-xl">₩{formatPrice(kolBudget)}</span>
                    </div>
                    <input 
                      type="range" 
                      min="5000000" 
                      max="100000000" 
                      step="1000000"
                      value={kolBudget}
                      onChange={e => setKolBudget(Number(e.target.value))}
                      className="w-full accent-teal-600 mb-8"
                    />
                    <div className="grid grid-cols-2 gap-4 pt-6 border-t border-slate-200">
                      <div>
                        <span className="block text-[10px] text-slate-400 font-bold uppercase mb-1">대행 수수료 (10%)</span>
                        <span className="text-lg font-bold text-slate-700">₩{formatPrice(kolPlatformFee)}</span>
                      </div>
                      <div className="text-right">
                        <span className="block text-[10px] text-teal-600 font-bold uppercase mb-1">최종 예상 견적</span>
                        <span className="text-xl font-black text-teal-700">₩{formatPrice(kolTotal)}</span>
                      </div>
                    </div>
                  </div>
                  <p className="mt-6 text-center text-sm text-slate-500 font-medium">
                    설정하신 예산 내에서 타겟 오디언스에 최적화된<br/> 프리미엄 인플루언서 믹스를 제안해드립니다.
                  </p>
              </div>

              <div className="flex items-center justify-center gap-4 pt-8">
                 <button type="button" onClick={() => setStep(1)} className="text-slate-400 font-bold hover:text-teal-600 transition text-sm">뒤로가기</button>
                 <button 
                  type="button"
                  onClick={() => setStep(3)}
                  className="bg-[#051622] text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-slate-800 transition shadow-lg"
                 >
                   다음으로 &rarr;
                 </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="max-w-xl mx-auto space-y-6 animate-fade-in">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">담당자명 *</label>
                    <input 
                      required
                      type="text"
                      placeholder="홍길동"
                      className="w-full p-4 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/20 text-sm"
                      value={formData.managerName}
                      onChange={e => setFormData({...formData, managerName: e.target.value})}
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">연락처 *</label>
                    <input 
                      required
                      type="tel"
                      placeholder="010-0000-0000"
                      className="w-full p-4 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/20 text-sm"
                      value={formData.phone}
                      onChange={e => setFormData({...formData, phone: e.target.value})}
                    />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">이메일 *</label>
                <input 
                  required
                  type="email"
                  placeholder="example@company.com"
                  className="w-full p-4 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/20 text-sm"
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">문의내용 *</label>
                <textarea 
                  required
                  placeholder="브랜드 지향점, 타겟 오디언스, 또는 특별히 원하는 조건 등 문의하실 내용을 구체적으로 적어주세요." 
                  className="w-full h-32 p-4 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/20 text-sm leading-relaxed"
                  value={formData.content}
                  onChange={e => setFormData({...formData, content: e.target.value})}
                ></textarea>
              </div>

              <div className="bg-slate-50 p-4 rounded-xl flex items-start gap-3 border border-slate-100">
                 <input 
                    type="checkbox" 
                    id="privacy" 
                    required 
                    checked={formData.privacyAgreement}
                    onChange={e => setFormData({...formData, privacyAgreement: e.target.checked})}
                    className="mt-1 accent-teal-600 w-4 h-4"
                 />
                 <label htmlFor="privacy" className="text-xs text-slate-500 leading-relaxed cursor-pointer">
                    <span className="font-bold text-slate-700 block mb-1">개인정보 처리방침 동의 (필수)</span>
                    입력하신 정보는 문의 처리 및 결과 회신을 위한 목적으로만 사용되며, 관련 법령에 따라 안전하게 보관됩니다.
                 </label>
              </div>

              <div className="flex items-center justify-center gap-4 pt-4">
                 <button type="button" onClick={() => setStep(2)} className="text-slate-400 font-bold hover:text-teal-600 transition text-sm">뒤로가기</button>
                 <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-teal-600 text-white px-12 py-4 rounded-xl font-bold text-xl hover:bg-teal-700 transition disabled:opacity-50 shadow-xl shadow-teal-900/10"
                 >
                   {isSubmitting ? '전략 분석 중...' : '전략 제안 신청하기 ✨'}
                 </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default Inquiry;
