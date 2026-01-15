
import React, { useState } from 'react';
import { User, FileText, Settings, Bell, Crown, CreditCard, Shield } from 'lucide-react';
import Campaigns from './Campaigns';

interface MyPageProps {
  userName: string;
  hasMembership: boolean;
  onToggleMembership: (has: boolean) => void;
}

const MyPage: React.FC<MyPageProps> = ({ userName, hasMembership, onToggleMembership }) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'campaigns' | 'settings'>('campaigns');

  return (
    <div className="max-w-[1600px] mx-auto py-12 px-6 animate-fade-in min-h-[calc(100vh-4rem)]">
      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Sidebar */}
        <aside className="w-full lg:w-64 flex-shrink-0">
          {/* User Profile Card */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm mb-6 flex items-center gap-4">
            <div className="relative">
              <div className="w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center text-white font-bold text-xl">
                {userName.charAt(0)}
              </div>
              {hasMembership && (
                <div className="absolute -top-2 -right-2 bg-yellow-400 text-white p-1 rounded-full border-2 border-white shadow-sm">
                  <Crown size={12} fill="currentColor" />
                </div>
              )}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-slate-900">{userName}</h3>
                {hasMembership && <span className="text-[10px] bg-yellow-100 text-yellow-700 px-1.5 py-0.5 rounded font-bold uppercase">Pro</span>}
              </div>
              <p className="text-xs text-slate-400">이트라이브</p>
            </div>
          </div>

          {/* Navigation Menu */}
          <nav className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <ul className="flex flex-col">
              <li>
                <button
                  onClick={() => setActiveTab('campaigns')}
                  className={`w-full flex items-center gap-3 px-6 py-4 text-sm font-bold transition-all border-l-4 ${
                    activeTab === 'campaigns'
                      ? 'border-teal-600 text-slate-900 bg-slate-50'
                      : 'border-transparent text-slate-500 hover:bg-slate-50 hover:text-slate-700'
                  }`}
                >
                  <FileText size={18} className={activeTab === 'campaigns' ? 'text-teal-600' : 'text-slate-400'} />
                  캠페인 관리
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('profile')}
                  className={`w-full flex items-center gap-3 px-6 py-4 text-sm font-bold transition-all border-l-4 ${
                    activeTab === 'profile'
                      ? 'border-teal-600 text-slate-900 bg-slate-50'
                      : 'border-transparent text-slate-500 hover:bg-slate-50 hover:text-slate-700'
                  }`}
                >
                  <User size={18} className={activeTab === 'profile' ? 'text-teal-600' : 'text-slate-400'} />
                  프로필
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('settings')}
                  className={`w-full flex items-center gap-3 px-6 py-4 text-sm font-bold transition-all border-l-4 ${
                    activeTab === 'settings'
                      ? 'border-teal-600 text-slate-900 bg-slate-50'
                      : 'border-transparent text-slate-500 hover:bg-slate-50 hover:text-slate-700'
                  }`}
                >
                  <Settings size={18} className={activeTab === 'settings' ? 'text-teal-600' : 'text-slate-400'} />
                  설정
                </button>
              </li>
            </ul>
          </nav>
        </aside>

        {/* Main Content Area */}
        <main className="flex-grow">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm min-h-[600px] p-8 md:p-10">
            {/* Header */}
            <div className="flex justify-between items-center mb-10">
              <h2 className="text-2xl font-extrabold text-slate-900">
                {activeTab === 'campaigns' && '캠페인 대시보드'}
                {activeTab === 'profile' && '프로필 관리'}
                {activeTab === 'settings' && '설정'}
              </h2>
              <button className="relative p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition">
                <Bell size={20} />
                <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border border-white"></span>
              </button>
            </div>

            {/* Content Body */}
            <div>
              {activeTab === 'campaigns' && <Campaigns />}
              
              {activeTab === 'profile' && (
                <div className="max-w-2xl animate-fade-in">
                  <div className="mb-12">
                    <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                      <CreditCard size={20} className="text-teal-600" />
                      멤버십 플랜 관리
                    </h3>
                    <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200">
                      <p className="text-sm text-slate-500 mb-6 leading-relaxed">
                        멤버십을 활성화하면 인플루언서의 상세 분석 데이터(실제 단가, 연락처, 오디언스 분석 등)를 확인할 수 있습니다.
                      </p>
                      
                      <div className="space-y-4">
                        <label className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${!hasMembership ? 'border-slate-400 bg-white shadow-md' : 'border-slate-200 hover:border-slate-300'}`}>
                          <input 
                            type="radio" 
                            name="membership" 
                            checked={!hasMembership}
                            onChange={() => onToggleMembership(false)}
                            className="w-5 h-5 accent-slate-600"
                          />
                          <div className="flex-grow">
                            <div className="flex justify-between items-center">
                              <span className="font-bold text-slate-900">Basic (무료)</span>
                              <span className="text-sm text-slate-500">₩0 / 월</span>
                            </div>
                            <p className="text-xs text-slate-400 mt-1">기본 검색 및 캠페인 관리 기능 제공</p>
                          </div>
                        </label>

                        <label className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${hasMembership ? 'border-teal-500 bg-teal-50/30 shadow-md' : 'border-slate-200 hover:border-teal-200'}`}>
                          <input 
                            type="radio" 
                            name="membership" 
                            checked={hasMembership}
                            onChange={() => onToggleMembership(true)}
                            className="w-5 h-5 accent-teal-600"
                          />
                          <div className="flex-grow">
                            <div className="flex justify-between items-center">
                              <span className="font-bold text-teal-800 flex items-center gap-2">
                                Premium (멤버십)
                                <Crown size={14} className="text-yellow-500" fill="currentColor" />
                              </span>
                              <span className="text-sm font-bold text-teal-600">₩49,000 / 월</span>
                            </div>
                            <p className="text-xs text-teal-600/70 mt-1">인플루언서 상세 데이터 및 오디언스 심층 분석 제공</p>
                          </div>
                        </label>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                      <Shield size={20} className="text-teal-600" />
                      내 정보
                    </h3>
                    <div className="grid gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700">이름</label>
                        <input type="text" value={userName} disabled className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-slate-500 text-sm" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700">소속</label>
                        <input type="text" value="이트라이브" disabled className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-slate-500 text-sm" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700">이메일</label>
                        <input type="text" value="user@etribe.co.kr" disabled className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-slate-500 text-sm" />
                      </div>
                    </div>
                  </div>
                </div>
              )}
              
              {activeTab === 'settings' && (
                <div className="flex flex-col items-center justify-center h-96 text-slate-400">
                  <Settings size={48} className="mb-4 opacity-20" />
                  <p>설정 기능이 준비 중입니다.</p>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default MyPage;
