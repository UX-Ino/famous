
import React, { useState } from 'react';
import { Page } from '../types';

interface ResetPasswordProps {
  onNavigate: (page: Page) => void;
}

const ResetPassword: React.FC<ResetPasswordProps> = ({ onNavigate }) => {
  const [formData, setFormData] = useState({
    newPassword: '',
    confirmPassword: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.newPassword !== formData.confirmPassword) {
      alert('비밀번호가 일치하지 않습니다.');
      return;
    }
    // 실제 로직: 비밀번호 변경 API 호출
    alert('비밀번호가 성공적으로 재설정되었습니다.\n새로운 비밀번호로 로그인해주세요.');
    onNavigate(Page.Login);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-20 px-6 animate-fade-in">
      <div className="bg-white p-10 rounded-3xl shadow-xl border border-slate-100 max-w-md w-full">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-extrabold text-slate-900 mb-2">비밀번호 재설정</h2>
          <p className="text-slate-400 text-sm">새로운 비밀번호를 입력해주세요.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase">신규 비밀번호</label>
            <input 
              required
              name="newPassword"
              value={formData.newPassword}
              onChange={handleChange}
              type="password" 
              className="w-full p-4 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/20 text-sm"
              placeholder="영문, 숫자, 특수문자 포함 8자 이상"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase">비밀번호 확인</label>
            <input 
              required
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              type="password" 
              className="w-full p-4 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/20 text-sm"
              placeholder="비밀번호를 다시 입력하세요"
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

export default ResetPassword;
