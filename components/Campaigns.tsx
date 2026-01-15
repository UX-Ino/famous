
import React, { useState } from 'react';
import { MOCK_CAMPAIGNS } from '../constants';
import { Campaign } from '../types';
import { ChevronRight, ArrowLeft, CheckCircle, Clock, ExternalLink } from 'lucide-react';

const Campaigns: React.FC = () => {
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'recruiting': return <span className="inline-block w-2 h-2 rounded-full bg-blue-500 mr-2"></span>;
      case 'in_progress': return <span className="inline-block w-2 h-2 rounded-full bg-teal-500 mr-2"></span>;
      case 'completed': return <span className="inline-block w-2 h-2 rounded-full bg-slate-400 mr-2"></span>;
      default: return null;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'recruiting': return <span className="text-blue-700 font-bold text-sm">모집중</span>;
      case 'in_progress': return <span className="text-teal-700 font-bold text-sm">진행중</span>;
      case 'completed': return <span className="text-slate-500 font-bold text-sm">완료</span>;
      default: return null;
    }
  };

  const filteredCampaigns = MOCK_CAMPAIGNS.filter(c => 
    c.title.includes(searchTerm) || c.category.includes(searchTerm)
  );

  // Detail View
  if (selectedCampaign) {
    return (
      <div className="w-full animate-fade-in">
        <button 
          onClick={() => setSelectedCampaign(null)}
          className="flex items-center gap-2 text-slate-500 hover:text-teal-600 font-bold mb-6 transition text-sm"
        >
          <ArrowLeft size={16} /> 목록으로 돌아가기
        </button>

        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <div className="p-8 border-b border-slate-100">
            <div className="flex justify-between items-start mb-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="bg-slate-100 text-slate-600 px-2 py-1 rounded text-xs font-bold">{selectedCampaign.category}</span>
                  {getStatusText(selectedCampaign.status)}
                </div>
                <h1 className="text-2xl font-black text-slate-900">{selectedCampaign.title}</h1>
              </div>
              <div className="text-right">
                <span className="block text-xs font-bold text-slate-400 uppercase">기간</span>
                <span className="text-slate-700 font-bold">{selectedCampaign.startDate} ~ {selectedCampaign.endDate}</span>
              </div>
            </div>
            
            {/* Summary Cards */}
            <div className="grid grid-cols-3 gap-4 mt-8">
              <div className="bg-slate-50 p-4 rounded-xl text-center border border-slate-100">
                <span className="block text-xs font-bold text-slate-400 uppercase mb-1">모집/매칭</span>
                <span className="text-xl font-black text-slate-900">{selectedCampaign.matchingCount}명</span>
              </div>
              <div className="bg-slate-50 p-4 rounded-xl text-center border border-slate-100">
                <span className="block text-xs font-bold text-slate-400 uppercase mb-1">업로드 완료</span>
                <span className="text-xl font-black text-teal-600">
                  {selectedCampaign.influencers.filter(i => i.status === 'uploaded').length}건
                </span>
              </div>
              <div className="bg-slate-50 p-4 rounded-xl text-center border border-slate-100">
                <span className="block text-xs font-bold text-slate-400 uppercase mb-1">진행률</span>
                <span className="text-xl font-black text-indigo-600">
                  {Math.round((selectedCampaign.influencers.filter(i => i.status === 'uploaded').length / Math.max(selectedCampaign.matchingCount, 1)) * 100)}%
                </span>
              </div>
            </div>
          </div>

          <div className="p-8">
            <h3 className="text-lg font-bold text-slate-900 mb-6">매칭 인플루언서 현황</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-slate-400 uppercase bg-slate-50">
                  <tr>
                    <th className="px-6 py-4 rounded-l-lg whitespace-nowrap">인플루언서</th>
                    <th className="px-6 py-4 whitespace-nowrap">상태</th>
                    <th className="px-6 py-4 whitespace-nowrap">방문 일정</th>
                    <th className="px-6 py-4 whitespace-nowrap">업로드 일정</th>
                    <th className="px-6 py-4 min-w-[200px]">내용 요약</th>
                    <th className="px-6 py-4 rounded-r-lg text-right whitespace-nowrap">게시물 확인</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {selectedCampaign.influencers.length > 0 ? (
                    selectedCampaign.influencers.map((inf) => (
                      <tr key={inf.id} className="hover:bg-slate-50 transition">
                        <td className="px-6 py-4 font-bold text-slate-800 whitespace-nowrap">{inf.name}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {inf.status === 'uploaded' && <span className="flex items-center gap-1 text-teal-600 font-bold"><CheckCircle size={14}/> 게시완료</span>}
                          {inf.status === 'accepted' && <span className="flex items-center gap-1 text-blue-600 font-bold"><Clock size={14}/> 진행중</span>}
                          {inf.status === 'pending' && <span className="text-slate-400 font-bold">매칭대기</span>}
                        </td>
                        <td className="px-6 py-4 text-slate-600 whitespace-nowrap">
                          {inf.visitDate || '-'}
                        </td>
                        <td className="px-6 py-4 text-slate-600 whitespace-nowrap">
                          {inf.uploadDate || '-'}
                        </td>
                        <td className="px-6 py-4 text-slate-600 text-xs">
                          {inf.contentSummary || '-'}
                        </td>
                        <td className="px-6 py-4 text-right whitespace-nowrap">
                          {inf.link ? (
                            <a href={inf.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-teal-600 font-bold hover:underline">
                              보기 <ExternalLink size={14} />
                            </a>
                          ) : (
                            <span className="text-slate-300">-</span>
                          )}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={6} className="px-6 py-12 text-center text-slate-400">
                        아직 매칭된 인플루언서가 없습니다.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // List View
  return (
    <div className="w-full">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-slate-400 uppercase border-b border-slate-100">
            <tr>
              <th className="px-6 py-4 font-normal">캠페인명</th>
              <th className="px-6 py-4 font-normal">카테고리</th>
              <th className="px-6 py-4 font-normal">매칭인원</th>
              <th className="px-6 py-4 font-normal">상태</th>
              <th className="px-6 py-4 font-normal">날짜</th>
              <th className="px-6 py-4 font-normal text-right">관리</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredCampaigns.map((campaign) => (
              <tr key={campaign.id} className="hover:bg-slate-50 transition cursor-pointer group" onClick={() => setSelectedCampaign(campaign)}>
                <td className="px-6 py-6 font-bold text-slate-800 text-base">{campaign.title}</td>
                <td className="px-6 py-6">
                  <span className="bg-slate-100 text-slate-600 px-3 py-1.5 rounded-lg text-xs font-bold border border-slate-200">
                    {campaign.category}
                  </span>
                </td>
                <td className="px-6 py-6 font-bold text-slate-700">
                  {campaign.matchingCount}명
                </td>
                <td className="px-6 py-6">
                  <div className="flex items-center">
                    {getStatusBadge(campaign.status)}
                    {getStatusText(campaign.status)}
                  </div>
                </td>
                <td className="px-6 py-6 text-slate-500 font-medium">
                  {campaign.startDate}
                </td>
                <td className="px-6 py-6 text-right">
                  <button className="w-8 h-8 rounded-full hover:bg-slate-200 flex items-center justify-center ml-auto transition text-slate-400 hover:text-slate-600">
                    <ChevronRight size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {filteredCampaigns.length === 0 && (
        <div className="p-12 text-center text-slate-400 border-t border-slate-100">
          캠페인 내역이 없습니다.
        </div>
      )}
    </div>
  );
};

export default Campaigns;
