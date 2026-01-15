
import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Influencer } from '../types';
import { X, Lock, Users, Heart, MessageSquare, Share2, BadgeCheck, Phone, Mail, FileBarChart, ArrowUpRight, Crown } from 'lucide-react';

interface InfluencerModalProps {
  influencer: Influencer;
  hasMembership: boolean;
  onClose: () => void;
}

const InfluencerModal: React.FC<InfluencerModalProps> = ({ influencer, hasMembership, onClose }) => {
  useEffect(() => {
    const originalStyle = window.getComputedStyle(document.body).overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = originalStyle;
    };
  }, []);

  return createPortal(
    <div 
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 md:p-8 bg-slate-900/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div 
        className="bg-white w-full max-w-4xl max-h-[90vh] rounded-[24px] md:rounded-[32px] flex flex-col relative shadow-2xl overflow-hidden animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* FIXED MODAL HEADER */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-white sticky top-0 z-50">
          <div className="flex items-center gap-3">
            <span className="bg-[#051622] text-white text-[10px] font-black px-2 py-1 rounded uppercase tracking-tighter shadow-sm">
              {influencer.platform}
            </span>
            <div className="flex items-center gap-1.5 text-teal-600">
              <BadgeCheck size={16} />
              <span className="text-[11px] font-bold uppercase tracking-wider">MINT VERIFIED</span>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-400 hover:text-slate-900"
          >
            <X size={24} />
          </button>
        </div>

        {/* SCROLLABLE BODY */}
        <div className="flex-grow overflow-y-auto custom-scrollbar">
          {/* Profile Section */}
          <div className="px-6 md:px-12 py-8 md:py-12">
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="w-32 h-32 md:w-48 md:h-48 rounded-2xl md:rounded-3xl overflow-hidden shadow-lg flex-shrink-0 bg-slate-100">
                <img 
                  src={influencer.profileImage} 
                  alt={influencer.nameKr} 
                  className="w-full h-full object-cover" 
                />
              </div>
              <div className="flex-grow min-w-0 pt-2">
                <div className="flex items-center gap-2 mb-3">
                  <span className="bg-teal-50 text-teal-700 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider border border-teal-100">China Influencer</span>
                </div>
                <h1 className="text-3xl md:text-5xl font-black text-slate-900 mb-2 tracking-tight">{influencer.nameKr}</h1>
                <p className="text-slate-400 font-medium italic text-lg mb-6">{influencer.name}</p>
                <div className="flex flex-wrap gap-2">
                  {influencer.category.map(cat => (
                    <span key={cat} className="px-3 py-1.5 bg-slate-100 text-slate-600 rounded-lg text-xs font-bold border border-slate-200">
                      {cat}
                    </span>
                  ))}
                </div>
              </div>
              <div className="hidden lg:flex flex-col items-end gap-2 pt-4">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  {hasMembership ? 'Official Price' : 'Estimated Price'}
                </span>
                <span className={`text-3xl font-black tracking-tighter ${hasMembership ? 'text-teal-600' : 'text-slate-900'}`}>
                  ₩{influencer.priceEstimate.toLocaleString()}
                </span>
                {!hasMembership && <span className="text-xs text-slate-400">멤버십 가입 시 정확한 단가 확인 가능</span>}
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="px-6 md:px-12 py-8 grid grid-cols-2 md:grid-cols-4 gap-4 bg-slate-50/50 border-y border-slate-100">
            {[
              { label: 'Followers', value: influencer.followers.toLocaleString(), icon: <Users size={18} className="text-indigo-500" /> },
              { label: 'Avg Likes', value: influencer.avgLikes, icon: <Heart size={18} className="text-rose-500" /> },
              { label: 'Avg Comments', value: influencer.avgComments, icon: <MessageSquare size={18} className="text-teal-500" /> },
              { label: 'Engagement', value: influencer.er, icon: <Share2 size={18} className="text-slate-500" /> },
            ].map((stat, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:border-teal-200 transition-colors text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-2 mb-3">
                  {stat.icon}
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{stat.label}</span>
                </div>
                <span className="text-xl md:text-2xl font-black text-slate-900">{stat.value}</span>
              </div>
            ))}
          </div>

          {/* Content Body */}
          <div className="p-6 md:p-12 space-y-16">
            <section>
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.25em] mb-6">Official Bio</h3>
              <p className="text-slate-700 leading-relaxed text-xl md:text-2xl font-light italic border-l-4 border-teal-500 pl-8 py-2">
                &ldquo;{influencer.intro}&rdquo;
              </p>
            </section>

            {hasMembership ? (
              // Unlocked Premium Content
              <div className="animate-fade-in space-y-16">
                <section>
                  <h3 className="text-xs font-black text-teal-600 uppercase tracking-[0.25em] mb-6 flex items-center gap-2">
                    <Crown size={16} /> 프리미엄 분석 데이터
                  </h3>
                  <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100">
                    <div className="grid md:grid-cols-2 gap-12">
                      <div>
                        <h4 className="text-lg font-bold text-slate-900 mb-6">연락처 정보</h4>
                        <div className="space-y-4">
                          <div className="flex items-center gap-4 bg-white p-4 rounded-xl border border-slate-200">
                            <div className="w-10 h-10 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                              <MessageSquare size={20} />
                            </div>
                            <div>
                              <span className="text-xs text-slate-400 font-bold uppercase block">WeChat ID</span>
                              <span className="text-slate-900 font-bold select-all">{influencer.wechatId}</span>
                            </div>
                            <button className="ml-auto text-xs bg-slate-100 text-slate-600 px-3 py-1.5 rounded-full font-bold hover:bg-slate-200 transition">복사</button>
                          </div>
                          <div className="flex items-center gap-4 bg-white p-4 rounded-xl border border-slate-200">
                            <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                              <Mail size={20} />
                            </div>
                            <div>
                              <span className="text-xs text-slate-400 font-bold uppercase block">이메일</span>
                              <span className="text-slate-900 font-bold select-all">{influencer.email}</span>
                            </div>
                            <button className="ml-auto text-xs bg-slate-100 text-slate-600 px-3 py-1.5 rounded-full font-bold hover:bg-slate-200 transition">복사</button>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-slate-900 mb-6">오디언스 분석</h4>
                        <div className="space-y-6">
                          <div>
                            <div className="flex justify-between text-sm mb-2">
                              <span className="text-slate-500 font-medium">성별 분포</span>
                              <span className="text-slate-900 font-bold">여성 85%</span>
                            </div>
                            <div className="h-3 w-full bg-slate-200 rounded-full overflow-hidden flex">
                              <div className="h-full bg-rose-400" style={{ width: '85%' }}></div>
                              <div className="h-full bg-blue-400" style={{ width: '15%' }}></div>
                            </div>
                            <div className="flex justify-between text-xs text-slate-400 mt-1 px-1">
                              <span>여성</span>
                              <span>남성</span>
                            </div>
                          </div>
                          <div>
                            <div className="flex justify-between text-sm mb-2">
                              <span className="text-slate-500 font-medium">주요 연령대</span>
                              <span className="text-slate-900 font-bold">18-24 (45%)</span>
                            </div>
                            <div className="flex items-end gap-1 h-16">
                              <div className="w-1/5 bg-slate-200 rounded-t-sm" style={{ height: '10%' }}></div>
                              <div className="w-1/5 bg-teal-500 rounded-t-sm" style={{ height: '45%' }}></div>
                              <div className="w-1/5 bg-slate-300 rounded-t-sm" style={{ height: '30%' }}></div>
                              <div className="w-1/5 bg-slate-200 rounded-t-sm" style={{ height: '10%' }}></div>
                              <div className="w-1/5 bg-slate-200 rounded-t-sm" style={{ height: '5%' }}></div>
                            </div>
                            <div className="flex justify-between text-[10px] text-slate-400 mt-1 text-center">
                              <span className="w-1/5">&lt;18</span>
                              <span className="w-1/5 font-bold text-teal-600">18-24</span>
                              <span className="w-1/5">25-34</span>
                              <span className="w-1/5">35-44</span>
                              <span className="w-1/5">45+</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
                
                <section>
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.25em]">최근 진행 캠페인</h3>
                    <button className="text-xs text-teal-600 font-bold hover:underline flex items-center gap-1">
                      전체 내역 보기 <ArrowUpRight size={14} />
                    </button>
                  </div>
                  <div className="grid grid-cols-3 gap-4 md:gap-6">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="aspect-[3/4] rounded-2xl bg-slate-100 overflow-hidden relative group cursor-pointer border border-slate-100">
                        <img 
                          src={`https://picsum.photos/seed/content${influencer.id}${i}/400/533`} 
                          alt="Campaign preview" 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4 md:p-6">
                          <div className="w-full">
                            <p className="text-white text-xs font-medium mb-2 line-clamp-2">최신 브랜드 콜라보레이션 캠페인 리뷰</p>
                            <div className="flex items-center gap-4 text-white text-xs font-bold">
                              <span className="flex items-center gap-1.5"><Heart size={14} fill="white" /> 1.5K</span>
                              <span className="flex items-center gap-1.5"><MessageSquare size={14} fill="white" /> 92</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            ) : (
              // Locked Section
              <>
                <section>
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.25em]">최근 진행 캠페인</h3>
                    <button className="text-xs text-teal-600 font-bold hover:underline">전체 내역 보기 &rarr;</button>
                  </div>
                  <div className="grid grid-cols-3 gap-4 md:gap-6">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="aspect-[3/4] rounded-2xl bg-slate-100 overflow-hidden relative group cursor-pointer border border-slate-100">
                        <img 
                          src={`https://picsum.photos/seed/content${influencer.id}${i}/400/533`} 
                          alt="Campaign preview" 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 blur-[2px] opacity-70 group-hover:blur-0 group-hover:opacity-100" 
                        />
                        <div className="absolute inset-0 bg-slate-900/10 flex items-center justify-center">
                           <Lock size={24} className="text-white drop-shadow-md" />
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="bg-[#051622] rounded-[32px] p-10 md:p-16 text-center text-white relative overflow-hidden shadow-2xl">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/10 blur-[100px] rounded-full"></div>
                  <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#051622] blur-[100px] rounded-full"></div>
                  
                  <div className="relative z-10">
                    <div className="inline-flex p-5 bg-white/5 rounded-2xl mb-8 border border-white/10 shadow-inner">
                      <Lock size={48} className="text-teal-400" />
                    </div>
                    <h3 className="text-3xl md:text-4xl font-black mb-6 tracking-tight">상세 분석 리포트 확인</h3>
                    <p className="text-slate-400 mb-12 max-w-lg mx-auto text-base md:text-lg leading-relaxed font-light">
                      실제 광고 단가, WeChat 직접 연락처, 오디언스 성별/연령 분포 및 <br className="hidden md:block"/> 
                      과거 브랜드 협업 성과 데이터를 보려면 멤버십이 필요합니다.
                    </p>
                    <div className="flex flex-col md:flex-row gap-5 items-center justify-center">
                      <div className="w-full md:w-auto flex items-center justify-center gap-4 px-8 py-5 bg-white/5 rounded-2xl border border-white/10 filter blur-[8px] select-none">
                        <span className="text-slate-500 text-xs font-bold uppercase tracking-widest">MINT ID:</span>
                        <span className="font-mono font-bold tracking-[0.2em] text-sm">XIAO_MINT_2024</span>
                      </div>
                      <button className="w-full md:w-auto bg-teal-500 hover:bg-teal-400 text-white px-12 py-5 rounded-2xl font-black text-lg transition-all shadow-xl shadow-teal-900/40 hover:-translate-y-1 active:scale-95">
                        MINT 멤버십 구독하기
                      </button>
                    </div>
                  </div>
                </section>
              </>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default InfluencerModal;
