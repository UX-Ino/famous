
import React, { useState } from 'react';
import { Page } from '../types';

interface FindIdProps {
  onNavigate: (page: Page) => void;
}

const FindId: React.FC<FindIdProps> = ({ onNavigate }) => {
  const [formData, setFormData] = useState({
    companyName: '',
    businessNo: '',
    phone: '',
    email: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // 실제 로직: API 호출 후 일치하는 정보가 있으면 이메일 발송
    alert(`입력하신 이메일(${formData.email})로 아이디 정보를 발송했습니다.`);
    onNavigate(Page.Login);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-20 px-6 animate-fade-in">
      <div className="bg-white p-10 rounded-3xl shadow-xl border border-slate-100 max-w-md w-full">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-extrabold text-slate-900 mb-2">아이디 찾기</h2>
          <p className="text-slate-400 text-sm">가입 시 입력한 정보를 입력해주세요.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase">고객사명 (법인명)</label>
            <input 
              required
              name="companyName"
              value={formData.companyName}
              onChange={handleChange}
              type="text" 
              className="w-full p-4 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/20 text-sm"
              placeholder="(주)이트라이브"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase">사업자등록번호</label>
            <input 
              required
              name="businessNo"
              value={formData.businessNo}
              onChange={handleChange}
              type="text" 
              className="w-full p-4 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/20 text-sm"
              placeholder="000-00-00000"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase">연락처</label>
            <input 
              required
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              type="tel" 
              className="w-full p-4 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/20 text-sm"
              placeholder="010-0000-0000"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase">이메일</label>
            <input 
              required
              name="email"
              value={formData.email}
              onChange={handleChange}
              type="email" 
              className="w-full p-4 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/20 text-sm"
              placeholder="example@company.com"
            />
          </div>
          
          <div className="flex gap-4 pt-4">
            <button 
              type="button"
              onClick={() => onNavigate(Page.Login)}
              className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-600 py-4 rounded-xl font-bold text-lg transition"
            >
              취소
            </button>
            <button 
              type="submit"
              className="flex-1 bg-teal-600 hover:bg-teal-700 text-white py-4 rounded-xl font-bold text-lg transition shadow-lg shadow-teal-900/10"
            >
              확인
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default FindId;
