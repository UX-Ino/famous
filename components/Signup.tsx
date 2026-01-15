
import React, { useState } from 'react';
import { Page } from '../types';

interface SignupProps {
  onNavigate: (page: Page) => void;
}

const Signup: React.FC<SignupProps> = ({ onNavigate }) => {
  const [formData, setFormData] = useState({
    companyName: '',
    managerName: '',
    brandName: '',
    phone: '',
    email: '',
    userId: '',
    password: '',
    passwordConfirm: '',
    businessNo: '',
    industry: '',
    address: '',
    privacyAgreement: false
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.privacyAgreement) {
      alert('개인정보 수집 및 이용에 동의해주세요.');
      return;
    }
    alert('가입이 완료되었습니다. 로그인해주세요.');
    onNavigate(Page.Login);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
  };

  return (
    <div className="max-w-4xl mx-auto py-24 px-6 animate-fade-in">
      <div className="bg-white p-10 md:p-16 rounded-[2.5rem] shadow-2xl border border-slate-100">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-slate-900 mb-3">회원가입</h2>
          <p className="text-slate-400 text-base">성공적인 중국 마케팅의 시작, ETRIBE MINT와 함께하세요.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-12">
          {/* 계정 정보 */}
          <section>
            <h3 className="text-xl font-bold text-slate-900 mb-6 border-b border-slate-100 pb-3 flex items-center gap-2">
              <span className="w-2 h-8 bg-teal-500 rounded-full"></span>
              계정 정보
            </h3>
            <div className="grid md:grid-cols-2 gap-x-8 gap-y-6">
              {/* 아이디 (한 줄 차지) */}
              <div className="space-y-2 md:col-span-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">아이디 <span className="text-teal-500">*</span></label>
                <div className="flex gap-3">
                  <input required name="userId" value={formData.userId} onChange={handleChange} type="text" className="flex-1 p-4 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 transition-all" placeholder="아이디를 입력하세요" />
                  <button type="button" className="bg-slate-100 text-slate-600 px-6 rounded-xl text-xs font-bold hover:bg-slate-200 transition-colors whitespace-nowrap">중복확인</button>
                </div>
              </div>

              {/* 이메일 (한 줄 차지 + 인증 버튼 추가) */}
              <div className="space-y-2 md:col-span-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">이메일 <span className="text-teal-500">*</span></label>
                <div className="flex gap-3">
                  <input required name="email" value={formData.email} onChange={handleChange} type="email" className="flex-1 p-4 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 transition-all" placeholder="example@company.com" />
                  <button type="button" className="bg-slate-100 text-slate-600 px-6 rounded-xl text-xs font-bold hover:bg-slate-200 transition-colors whitespace-nowrap">이메일 인증</button>
                </div>
              </div>

              {/* 비밀번호 (반씩 차지) */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">비밀번호 <span className="text-teal-500">*</span></label>
                <input required name="password" value={formData.password} onChange={handleChange} type="password" className="w-full p-4 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 transition-all" placeholder="영문, 숫자, 특수문자 포함 8자 이상" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">비밀번호 확인 <span className="text-teal-500">*</span></label>
                <input required name="passwordConfirm" value={formData.passwordConfirm} onChange={handleChange} type="password" className="w-full p-4 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 transition-all" placeholder="비밀번호를 다시 입력하세요" />
              </div>
            </div>
          </section>

          {/* 기업 정보 */}
          <section>
            <h3 className="text-xl font-bold text-slate-900 mb-6 border-b border-slate-100 pb-3 flex items-center gap-2">
              <span className="w-2 h-8 bg-indigo-500 rounded-full"></span>
              기업 정보
            </h3>
            <div className="grid md:grid-cols-2 gap-x-8 gap-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">고객사명 (법인명) <span className="text-teal-500">*</span></label>
                <input required name="companyName" value={formData.companyName} onChange={handleChange} type="text" className="w-full p-4 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 transition-all" placeholder="(주)이트라이브" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">사업자등록번호 <span className="text-teal-500">*</span></label>
                <input required name="businessNo" value={formData.businessNo} onChange={handleChange} type="text" className="w-full p-4 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 transition-all" placeholder="000-00-00000" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">브랜드명 <span className="text-teal-500">*</span></label>
                <input required name="brandName" value={formData.brandName} onChange={handleChange} type="text" className="w-full p-4 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 transition-all" placeholder="MINT" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">업태 및 업종 <span className="text-teal-500">*</span></label>
                <input required name="industry" value={formData.industry} onChange={handleChange} type="text" className="w-full p-4 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 transition-all" placeholder="서비스업 / 광고대행" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">담당자명 <span className="text-teal-500">*</span></label>
                <input required name="managerName" value={formData.managerName} onChange={handleChange} type="text" className="w-full p-4 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 transition-all" placeholder="홍길동" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">연락처 <span className="text-teal-500">*</span></label>
                <input required name="phone" value={formData.phone} onChange={handleChange} type="tel" className="w-full p-4 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 transition-all" placeholder="010-0000-0000" />
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">기업주소 <span className="text-teal-500">*</span></label>
                <input required name="address" value={formData.address} onChange={handleChange} type="text" className="w-full p-4 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 transition-all" placeholder="서울시 마포구 양화로..." />
              </div>
            </div>
          </section>

          {/* 개인정보 처리방침 동의 */}
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 flex items-start gap-4">
             <input 
                type="checkbox" 
                id="privacyAgreement" 
                name="privacyAgreement"
                required 
                checked={formData.privacyAgreement}
                onChange={handleChange}
                className="mt-1 w-5 h-5 accent-teal-600 rounded cursor-pointer"
             />
             <label htmlFor="privacyAgreement" className="text-sm text-slate-500 leading-relaxed cursor-pointer select-none">
                <span className="font-bold text-slate-800 block mb-1">개인정보 수집 및 이용 동의 (필수)</span>
                회원가입 및 서비스 이용을 위해 개인정보 수집 및 이용에 동의합니다. 
                자세한 내용은 <button type="button" onClick={() => onNavigate(Page.Privacy)} className="text-teal-600 hover:underline font-bold">개인정보 처리방침</button>을 확인해주세요.
             </label>
          </div>

          <div className="pt-8">
            <button 
              type="submit"
              className="w-full bg-slate-900 hover:bg-teal-600 text-white py-5 rounded-2xl font-bold text-xl transition-all shadow-xl shadow-slate-900/20 hover:shadow-teal-900/30 hover:-translate-y-1"
            >
              회원가입 완료
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Signup;
