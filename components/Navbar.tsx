
import React from 'react';
import { Page } from '../types';
import { LogOut, User } from 'lucide-react';

interface NavbarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  isLoggedIn: boolean;
  userName: string;
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate, isLoggedIn, userName, onLogout }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-morphism border-b border-slate-200">
      <div className="max-w-[1600px] mx-auto px-6 h-16 flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => onNavigate(Page.Home)}
        >
          <div className="w-8 h-8 bg-teal-600 rounded-lg flex items-center justify-center shadow-md shadow-teal-100">
            <span className="text-white font-bold italic">M</span>
          </div>
          <span className="text-slate-900 font-bold text-xl tracking-tight italic">ETRIBE MINT</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {[
            { id: Page.Search, label: '인플루언서 탐색' },
            { id: Page.Blog, label: '블로그' },
            { id: Page.Inquiry, label: '문의하기' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`text-sm font-semibold transition ${
                currentPage === item.id 
                ? 'text-teal-600' 
                : 'text-slate-500 hover:text-teal-600'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          {isLoggedIn ? (
            <div className="flex items-center gap-4">
              <button 
                onClick={() => onNavigate(Page.MyPage)}
                className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-full transition cursor-pointer"
              >
                <User size={14} className="text-teal-600" />
                <span className="text-sm font-bold text-slate-700">{userName}님</span>
              </button>
              <button 
                onClick={onLogout}
                className="text-xs font-semibold text-slate-400 hover:text-slate-600 transition flex items-center gap-1"
              >
                <LogOut size={14} />
                로그아웃
              </button>
            </div>
          ) : (
            <>
              <button 
                onClick={() => onNavigate(Page.Login)}
                className="text-sm font-semibold text-slate-500 hover:text-teal-600 transition"
              >
                로그인
              </button>
              <button 
                onClick={() => onNavigate(Page.Signup)}
                className="hidden md:block bg-slate-900 hover:bg-slate-800 text-white px-5 py-2 rounded-full text-sm font-bold transition shadow-md"
              >
                회원가입
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
