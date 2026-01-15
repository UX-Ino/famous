
import React, { useState, useMemo } from 'react';
import { Platform, Influencer } from '../types';
import { MOCK_INFLUENCERS, CATEGORIES } from '../constants';
import InfluencerCard from './InfluencerCard';
import { Search as SearchIcon, Filter as FilterIcon, X } from 'lucide-react';

interface SearchProps {
  hasMembership: boolean;
}

const Search: React.FC<SearchProps> = ({ hasMembership }) => {
  const [selectedPlatforms, setSelectedPlatforms] = useState<Platform[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [followerRange, setFollowerRange] = useState<number>(5000000);
  const [searchQuery, setSearchQuery] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const filteredInfluencers = useMemo(() => {
    return MOCK_INFLUENCERS.filter((inf) => {
      const platformMatch = selectedPlatforms.length === 0 || selectedPlatforms.includes(inf.platform);
      const categoryMatch = selectedCategories.length === 0 || inf.category.some(cat => selectedCategories.includes(cat));
      const followerMatch = inf.followers <= followerRange;
      const queryMatch = inf.nameKr.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          inf.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          inf.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      return platformMatch && categoryMatch && followerMatch && queryMatch;
    });
  }, [selectedPlatforms, selectedCategories, followerRange, searchQuery]);

  const togglePlatform = (p: Platform) => {
    setSelectedPlatforms(prev => 
      prev.includes(p) ? prev.filter(x => x !== p) : [...prev, p]
    );
  };

  const toggleCategory = (c: string) => {
    setSelectedCategories(prev => 
      prev.includes(c) ? prev.filter(x => x !== c) : [...prev, c]
    );
  };

  return (
    <div className="max-w-[1600px] mx-auto px-6 py-12 flex flex-col md:flex-row gap-8">
      {/* Mobile Filter Trigger */}
      <div className="md:hidden flex gap-2 mb-4">
        <div className="relative flex-grow">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="검색어 입력..." 
            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500/20"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <button 
          onClick={() => setIsFilterOpen(true)}
          className="bg-slate-900 text-white p-2 rounded-lg"
        >
          <FilterIcon size={20} />
        </button>
      </div>

      {/* Sidebar Filter */}
      <aside className={`fixed inset-0 z-50 md:relative md:z-0 bg-white md:bg-transparent md:block md:w-64 transition-transform ${isFilterOpen ? 'translate-x-0' : 'translate-x-full md:translate-x-0'}`}>
        <div className="h-full p-6 md:p-0">
          <div className="flex items-center justify-between mb-8 md:hidden">
            <h2 className="text-xl font-bold">상세 필터</h2>
            <button onClick={() => setIsFilterOpen(false)}><X /></button>
          </div>

          <div className="space-y-8">
            <div>
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">키워드 검색</h3>
              <div className="relative hidden md:block">
                <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <input 
                  type="text" 
                  placeholder="인플루언서, 태그..." 
                  className="w-full pl-9 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/20 text-sm"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">플랫폼</h3>
              <div className="grid grid-cols-2 gap-2">
                {(['Douyin', 'RED', 'Weibo', 'Bilibili'] as Platform[]).map(p => (
                  <button
                    key={p}
                    onClick={() => togglePlatform(p)}
                    className={`px-3 py-2 rounded-lg text-xs font-bold transition border ${
                      selectedPlatforms.includes(p) 
                      ? 'bg-teal-600 border-teal-600 text-white' 
                      : 'bg-white border-slate-200 text-slate-500 hover:border-teal-500'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-4">
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest">팔로워</h3>
                <span className="text-xs font-bold text-teal-600">
                  {followerRange >= 5000000 ? '제한없음' : `~${(followerRange / 10000).toLocaleString()}만`}
                </span>
              </div>
              <input 
                type="range" 
                min="10000" 
                max="5000000" 
                step="50000"
                value={followerRange}
                onChange={(e) => setFollowerRange(Number(e.target.value))}
                className="w-full accent-teal-600"
              />
            </div>

            <div>
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">카테고리</h3>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map(c => (
                  <button
                    key={c}
                    onClick={() => toggleCategory(c)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition ${
                      selectedCategories.includes(c)
                      ? 'bg-slate-900 text-white'
                      : 'bg-white text-slate-500 border border-slate-200 hover:border-teal-500'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <button 
              onClick={() => {
                setSelectedPlatforms([]);
                setSelectedCategories([]);
                setFollowerRange(5000000);
                setSearchQuery('');
              }}
              className="w-full py-3 text-xs font-bold text-slate-400 hover:text-teal-600 transition-colors"
            >
              필터 초기화
            </button>
          </div>
        </div>
      </aside>

      {/* Main List */}
      <section className="flex-grow">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-xl font-bold text-slate-900">
            검색 결과 <span className="text-teal-600">{filteredInfluencers.length}</span>명
          </h2>
          <select className="bg-transparent text-sm font-semibold text-slate-500 outline-none">
            <option>추천순</option>
            <option>팔로워순</option>
            <option>가격순</option>
          </select>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredInfluencers.map((inf) => (
            <InfluencerCard key={inf.id} influencer={inf} hasMembership={hasMembership} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Search;
