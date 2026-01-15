
import React, { useState } from 'react';
import { Influencer } from '../types';
import InfluencerModal from './InfluencerModal';

interface InfluencerCardProps {
  influencer: Influencer;
  hasMembership: boolean;
}

const InfluencerCard: React.FC<InfluencerCardProps> = ({ influencer, hasMembership }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const formatFollowers = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  return (
    <>
      <div
        onClick={() => setIsModalOpen(true)}
        className="bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-xl transition-all cursor-pointer group"
      >
        <div className="relative aspect-video overflow-hidden bg-slate-100">
          <img
            src={influencer.profileImage}
            alt={influencer.nameKr}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-3 left-3 flex gap-1">
            <span className="bg-slate-900/80 backdrop-blur text-white text-[10px] px-2 py-1 rounded font-bold">
              {influencer.platform}
            </span>
          </div>
        </div>

        <div className="p-4">
          <div className="mb-4">
            <h3 className="font-bold text-slate-900 truncate">{influencer.nameKr}</h3>
            <p className="text-xs text-slate-400 truncate font-light italic">{influencer.name}</p>
          </div>

          <div className="flex items-center justify-between mb-4">
            <div>
              <span className="block text-[10px] text-slate-400 uppercase font-bold tracking-wider mb-0.5">Followers</span>
              <span className="text-sm font-bold text-slate-700">{formatFollowers(influencer.followers)}</span>
            </div>
            <div className="text-right">
              <span className="block text-[10px] text-slate-400 uppercase font-bold tracking-wider mb-0.5">Engagement</span>
              <span className="text-sm font-bold text-teal-600">{influencer.er}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-1 mb-5">
            {influencer.tags.slice(0, 3).map((tag, i) => (
              <span key={i} className="text-[10px] bg-slate-50 text-slate-500 px-2 py-1 rounded-md font-medium border border-slate-100">#{tag}</span>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-50 flex items-center justify-between">
            <span className="text-sm font-bold text-slate-900">
              {hasMembership ? `₩${influencer.priceEstimate.toLocaleString()}` : `₩${(Math.round(influencer.priceEstimate / 10000) * 10000).toLocaleString()}~`}
              <span className="text-slate-400 text-xs font-normal"> / 1회</span>
            </span>
            <span className="text-xs font-bold text-teal-600 group-hover:translate-x-1 transition-transform">
              상세보기 &rarr;
            </span>
          </div>
        </div>
      </div>

      {isModalOpen && (
        <InfluencerModal
          influencer={influencer}
          hasMembership={hasMembership}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </>
  );
};

export default InfluencerCard;
