
import React, { useState, useMemo } from 'react';
import { MOCK_BLOG_POSTS } from '../constants';
import { BlogPost } from '../types';
import { ArrowLeft, Calendar, Eye, ChevronLeft, ChevronRight, FileText, Download, Megaphone } from 'lucide-react';

const BLOG_CATEGORIES = ['캠페인', '인플루언서', '공지사항'];

const Blog: React.FC = () => {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [activeTab, setActiveTab] = useState('캠페인');

  // Filter Logic
  const filteredPosts = useMemo(() => {
    return MOCK_BLOG_POSTS.filter(post => post.category === activeTab);
  }, [activeTab]);

  // Detail View
  if (selectedPost) {
    const currentIndex = MOCK_BLOG_POSTS.findIndex(p => p.id === selectedPost.id);
    const prevPost = currentIndex > 0 ? MOCK_BLOG_POSTS[currentIndex - 1] : null;
    const nextPost = currentIndex < MOCK_BLOG_POSTS.length - 1 ? MOCK_BLOG_POSTS[currentIndex + 1] : null;

    const handlePostClick = (post: BlogPost) => {
      window.scrollTo(0, 0);
      setSelectedPost(post);
    };

    return (
      <div className="max-w-4xl mx-auto py-16 px-6 animate-fade-in">
        <button 
          onClick={() => setSelectedPost(null)}
          className="flex items-center gap-2 text-slate-500 hover:text-teal-600 font-bold mb-8 transition"
        >
          <ArrowLeft size={18} /> 목록으로
        </button>

        <article className="mb-16">
          <div className="mb-8">
            <span className="text-teal-600 font-bold text-sm uppercase tracking-widest mb-3 block">{selectedPost.category}</span>
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6 leading-tight">{selectedPost.title}</h1>
            <div className="flex items-center gap-4 text-sm text-slate-400">
              <span className="flex items-center gap-1"><Calendar size={14} /> {selectedPost.date}</span>
              <span className="flex items-center gap-1"><Eye size={14} /> {selectedPost.views.toLocaleString()}</span>
            </div>
          </div>

          {selectedPost.thumbnail && (
            <div className="aspect-video w-full rounded-2xl overflow-hidden mb-10 shadow-lg bg-slate-100">
              <img src={selectedPost.thumbnail} alt={selectedPost.title} className="w-full h-full object-cover" />
            </div>
          )}

          <div className="prose prose-lg prose-slate max-w-none">
            <p className="leading-relaxed text-slate-600 whitespace-pre-wrap">{selectedPost.content}</p>
            <p className="mt-8 text-slate-600">
              더 자세한 내용이 궁금하다면 ETRIBE MINT의 뉴스레터를 구독하세요. 매주 최신 중국 마케팅 트렌드를 전달해드립니다.
            </p>
          </div>

          {/* Attachments */}
          {selectedPost.attachments && selectedPost.attachments.length > 0 && (
            <div className="mt-12 pt-8 border-t border-slate-200">
              <h3 className="text-lg font-bold text-slate-900 mb-4">첨부파일</h3>
              <div className="grid gap-3">
                {selectedPost.attachments.map((file, i) => (
                  <div 
                    key={i} 
                    className="flex items-center justify-between p-4 bg-white border border-slate-200 rounded-xl hover:border-teal-500 hover:shadow-md transition-all group cursor-pointer"
                    onClick={() => console.log('Download', file.name)}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-slate-50 rounded-lg flex items-center justify-center border border-slate-100 text-slate-400 group-hover:bg-teal-50 group-hover:text-teal-600 group-hover:border-teal-100 transition-colors">
                        <FileText size={20} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-700 group-hover:text-teal-700 transition-colors">{file.name}</p>
                        <p className="text-xs text-slate-400 font-medium">{file.size}</p>
                      </div>
                    </div>
                    <button className="text-slate-400 hover:text-teal-600 transition-colors p-2">
                      <Download size={20} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </article>

        {/* Previous / Next Navigation */}
        <div className="border-t border-slate-200 pt-8 grid grid-cols-2 gap-4 md:gap-8">
          {prevPost ? (
            <button 
              onClick={() => handlePostClick(prevPost)}
              className="flex flex-col items-start text-left group p-4 -ml-4 rounded-xl hover:bg-slate-50 transition"
            >
              <span className="flex items-center gap-1 text-xs font-bold text-slate-400 uppercase mb-2 group-hover:text-teal-600 transition-colors">
                <ChevronLeft size={14} /> 이전글
              </span>
              <span className="text-sm md:text-base font-bold text-slate-800 line-clamp-2 group-hover:text-teal-700 transition-colors">
                {prevPost.title}
              </span>
            </button>
          ) : (
            <div /> 
          )}

          {nextPost ? (
            <button 
              onClick={() => handlePostClick(nextPost)}
              className="flex flex-col items-end text-right group p-4 -mr-4 rounded-xl hover:bg-slate-50 transition"
            >
              <span className="flex items-center gap-1 text-xs font-bold text-slate-400 uppercase mb-2 group-hover:text-teal-600 transition-colors">
                다음글 <ChevronRight size={14} />
              </span>
              <span className="text-sm md:text-base font-bold text-slate-800 line-clamp-2 group-hover:text-teal-700 transition-colors">
                {nextPost.title}
              </span>
            </button>
          ) : (
            <div />
          )}
        </div>
      </div>
    );
  }

  // Main List View
  return (
    <div className="max-w-[1600px] mx-auto py-16 px-6 animate-fade-in">
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-5xl font-extrabold mb-4 text-slate-900 tracking-tight">MINT 인사이트</h1>
        <p className="text-slate-400 text-lg font-light">중국 마케팅 성공을 위한 최신 트렌드와 노하우를 확인하세요.</p>
      </div>

      {/* Category Tabs */}
      <div className="flex justify-center mb-12 border-b border-slate-200">
        <div className="flex gap-8">
          {BLOG_CATEGORIES.map(category => (
            <button
              key={category}
              onClick={() => setActiveTab(category)}
              className={`pb-4 px-2 text-sm font-bold uppercase tracking-wider transition-all border-b-2 ${
                activeTab === category 
                ? 'text-teal-600 border-teal-600' 
                : 'text-slate-400 border-transparent hover:text-slate-600'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Conditional Rendering based on activeTab */}
      {activeTab === '공지사항' ? (
        // List View for Notices
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-100">
                <tr>
                  <th className="px-6 py-4 w-20 text-center">No</th>
                  <th className="px-6 py-4">제목</th>
                  <th className="px-6 py-4 w-32 text-center whitespace-nowrap">작성일</th>
                  <th className="px-6 py-4 w-24 text-center">조회수</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredPosts.length > 0 ? (
                  filteredPosts.map((post, index) => (
                    <tr 
                      key={post.id} 
                      className="hover:bg-slate-50 transition cursor-pointer group"
                      onClick={() => {
                        window.scrollTo(0, 0);
                        setSelectedPost(post);
                      }}
                    >
                      <td className="px-6 py-4 text-center text-slate-400 font-medium">
                        {filteredPosts.length - index}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <span className="bg-slate-100 text-slate-600 text-[10px] px-2 py-0.5 rounded font-bold uppercase">{post.category}</span>
                          <span className="font-bold text-slate-800 group-hover:text-teal-600 transition-colors">
                            {post.title}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center text-slate-500 whitespace-nowrap">{post.date}</td>
                      <td className="px-6 py-4 text-center text-slate-400">{post.views}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="px-6 py-12 text-center text-slate-400">
                      등록된 공지사항이 없습니다.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        // Grid View for Campaigns & Influencers
        <div className="grid md:grid-cols-3 gap-8">
          {filteredPosts.length > 0 ? (
            filteredPosts.map((post) => (
              <div 
                key={post.id} 
                className="group cursor-pointer flex flex-col h-full"
                onClick={() => {
                  window.scrollTo(0, 0);
                  setSelectedPost(post);
                }}
              >
                <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 mb-6 shadow-sm border border-slate-100 relative">
                  {post.thumbnail ? (
                    <img 
                      src={post.thumbnail} 
                      alt={post.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    />
                  ) : (
                     <div className="w-full h-full flex items-center justify-center bg-slate-50">
                        <Megaphone className="text-slate-300" size={48} />
                     </div>
                  )}
                </div>
                <div className="flex-grow">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-teal-600 text-xs font-bold uppercase tracking-wider">{post.category}</span>
                    <span className="text-slate-400 text-xs">{post.date}</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-teal-600 transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-slate-500 text-sm line-clamp-3 leading-relaxed mb-4">
                    {post.content}
                  </p>
                </div>
                <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between text-sm">
                  <span className="font-bold text-slate-700 group-hover:underline">Read More</span>
                  <span className="text-slate-400 flex items-center gap-1"><Eye size={14}/> {post.views}</span>
                </div>
              </div>
            ))
          ) : (
             <div className="col-span-3 py-20 text-center text-slate-400">
               등록된 게시글이 없습니다.
             </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Blog;
