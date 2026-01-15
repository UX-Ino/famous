
import React, { useState } from 'react';
import { Page } from '../types';

interface LoginProps {
  onNavigate: (page: Page) => void;
  onLogin: (name: string) => void;
}

const Login: React.FC<LoginProps> = ({ onNavigate, onLogin }) => {
  const [formData, setFormData] = useState({ id: '', password: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // 실제 로그인 로직은 API 연동이 필요하지만, 여기서는 입력한 ID 또는 기본값으로 로그인 처리
    const loginName = formData.id || '김민트';
    onLogin(loginName);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-20 px-6 animate-fade-in">
      <div className="bg-white p-10 rounded-3xl shadow-xl border border-slate-100 max-w-md w-full">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-extrabold text-slate-900 mb-2">로그인</h2>
          <p className="text-slate-400 text-sm">ETRIBE MINT에 오신 것을 환영합니다.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700">아이디</label>
            <input 
              type="text" 
              placeholder="아이디를 입력하세요" 
              className="w-full p-4 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/20 text-sm"
              value={formData.id}
              onChange={(e) => setFormData({...formData, id: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700">비밀번호</label>
            <input 
              type="password" 
              placeholder="비밀번호를 입력하세요" 
              className="w-full p-4 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/20 text-sm"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
            />
          </div>
          
          <button 
            type="submit"
            className="w-full bg-teal-600 hover:bg-teal-700 text-white py-4 rounded-xl font-bold text-lg transition shadow-lg shadow-teal-900/10"
          >
            로그인
          </button>
        </form>

        <div className="mt-8 pt-8 border-t border-slate-100 flex flex-col gap-4 text-center text-sm font-medium text-slate-500">
          <div className="flex justify-center gap-6">
            <button onClick={() => onNavigate(Page.FindId)} className="hover:text-teal-600 transition">아이디 찾기</button>
            <span className="text-slate-300">|</span>
            <button onClick={() => onNavigate(Page.FindPassword)} className="hover:text-teal-600 transition">비밀번호 찾기</button>
          </div>
          <p>
            아직 회원이 아니신가요? 
            <button 
              onClick={() => onNavigate(Page.Signup)}
              className="text-teal-600 font-bold ml-2 hover:underline"
            >
              회원가입
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
