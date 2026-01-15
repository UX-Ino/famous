
import React, { useState } from 'react';
import { Page } from './types';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Search from './components/Search';
import Inquiry from './components/Inquiry';
import About from './components/About';
import Login from './components/Login';
import Signup from './components/Signup';
import Blog from './components/Blog';
import FindId from './components/FindId';
import FindPassword from './components/FindPassword';
import ResetPassword from './components/ResetPassword';
import Privacy from './components/Privacy';
import Terms from './components/Terms';
import MyPage from './components/MyPage';
import LoadingScreen from './components/LoadingScreen';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.Home);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');
  // 멤버십 상태 관리 (데모용)
  const [hasMembership, setHasMembership] = useState(false);
  // 로딩 애니메이션 상태
  const [isLoading, setIsLoading] = useState(true);
  const [startHomeAnimation, setStartHomeAnimation] = useState(false);

  // 화면 최상단으로 스크롤 이동 (페이지 전환 시)
  const navigate = (page: Page) => {
    window.scrollTo(0, 0);
    setCurrentPage(page);
  };

  const handleLogin = (name: string) => {
    setIsLoggedIn(true);
    setUserName(name);
    navigate(Page.MyPage);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserName('');
    setHasMembership(false); // 로그아웃 시 멤버십 초기화
    navigate(Page.Home);
  };

  const renderPage = () => {
    switch (currentPage) {
      case Page.Home:
        return <Home onNavigate={navigate} hasMembership={hasMembership} startAnimation={startHomeAnimation} isAppLoading={isLoading} />;
      case Page.Search:
        return <Search hasMembership={hasMembership} />;
      case Page.About:
        return <About />;
      case Page.Inquiry:
        return <Inquiry />;
      case Page.Login:
        return <Login onNavigate={navigate} onLogin={handleLogin} />;
      case Page.Signup:
        return <Signup onNavigate={navigate} />;
      case Page.MyPage:
        return isLoggedIn ? (
          <MyPage
            userName={userName}
            hasMembership={hasMembership}
            onToggleMembership={setHasMembership}
          />
        ) : (
          <Login onNavigate={navigate} onLogin={handleLogin} />
        );
      case Page.Campaigns:
        return isLoggedIn ? (
          <MyPage
            userName={userName}
            hasMembership={hasMembership}
            onToggleMembership={setHasMembership}
          />
        ) : (
          <Login onNavigate={navigate} onLogin={handleLogin} />
        );
      case Page.Blog:
        return <Blog />;
      case Page.FindId:
        return <FindId onNavigate={navigate} />;
      case Page.FindPassword:
        return <FindPassword onNavigate={navigate} />;
      case Page.ResetPassword:
        return <ResetPassword onNavigate={navigate} />;
      case Page.Privacy:
        return <Privacy />;
      case Page.Terms:
        return <Terms />;
      default:
        return <Home onNavigate={navigate} hasMembership={hasMembership} startAnimation={startHomeAnimation} isAppLoading={isLoading} />;
    }
  };

  const handleLoadingComplete = () => {
    setIsLoading(false);
    setStartHomeAnimation(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {isLoading && currentPage === Page.Home && (
        <LoadingScreen onLoadingComplete={handleLoadingComplete} />
      )}
      <Navbar
        currentPage={currentPage}
        onNavigate={navigate}
        isLoggedIn={isLoggedIn}
        userName={userName}
        onLogout={handleLogout}
      />
      <main className="flex-grow pt-16">
        {renderPage()}
      </main>
      <footer className={`${currentPage === Page.Home ? 'min-h-[calc(100vh-4rem)] flex flex-col' : ''}`}>

        {/* CTA Section - Only visible on Home Page */}
        {currentPage === Page.Home && (
          <div className="bg-[#051622] text-white py-20 flex-grow flex flex-col justify-center items-center text-center">
            <div className="max-w-3xl mx-auto px-6">
              <h2 className="text-3xl md:text-5xl font-bold mb-8 italic leading-tight">체험단부터 메가 인플루언서까지<br />단계별 맞춤형 마케팅 전략</h2>
              <p className="text-slate-300 mb-12 text-lg md:text-xl opacity-80 font-light">첫 캠페인 무료 컨설팅 제공<br />지금 바로 중국 시장 도전을 시작하세요</p>
              <button
                onClick={() => navigate(Page.Inquiry)}
                className="bg-teal-400 hover:bg-teal-500 text-white px-12 py-5 rounded-2xl text-xl font-bold transition-all shadow-[0_0_40px_-10px_rgba(20,184,166,0.5)] hover:shadow-[0_0_60px_-10px_rgba(20,184,166,0.7)] hover:-translate-y-1"
              >
                캠페인 문의하기
              </button>
            </div>
          </div>
        )}

        {/* Standard Footer Content */}
        <div className="bg-slate-900 text-slate-400 py-12 px-6 border-t border-slate-800">
          <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
            <div className="max-w-sm">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-teal-600 rounded flex items-center justify-center">
                  <span className="text-white font-bold italic">M</span>
                </div>
                <h2 className="text-white font-bold text-xl tracking-tight italic">ETRIBE MINT</h2>
              </div>
              <p className="text-sm leading-relaxed opacity-70 mb-8">
                AI 기반 중국 인플루언서 마케팅 자동화 플랫폼.
                최첨단 AI 매칭 기술로 브랜드의 중국 시장 진출을 가속화합니다.
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-12 md:gap-24">
              <div>
                <h4 className="text-white font-bold text-xs uppercase tracking-widest mb-6">Service</h4>
                <ul className="space-y-3 text-sm font-medium">
                  <li><button onClick={() => navigate(Page.Search)} className="hover:text-teal-400 transition">인플루언서 탐색</button></li>
                  {isLoggedIn && (
                    <li><button onClick={() => navigate(Page.MyPage)} className="hover:text-teal-400 transition">마이페이지</button></li>
                  )}
                  <li><button onClick={() => navigate(Page.Blog)} className="hover:text-teal-400 transition">블로그</button></li>
                </ul>
              </div>
              <div>
                <h4 className="text-white font-bold text-xs uppercase tracking-widest mb-6">Support</h4>
                <ul className="space-y-3 text-sm font-medium">
                  <li><button onClick={() => navigate(Page.Inquiry)} className="hover:text-teal-400 transition">문의하기</button></li>
                  <li><button onClick={() => navigate(Page.Terms)} className="hover:text-teal-400 transition">이용약관</button></li>
                  <li><button onClick={() => navigate(Page.Privacy)} className="hover:text-teal-400 transition">개인정보처리방침</button></li>
                </ul>
              </div>
              <div className="col-span-2 md:col-span-1">
                <h4 className="text-white font-bold text-xs uppercase tracking-widest mb-6">Contact</h4>
                <ul className="space-y-3 text-sm font-medium">
                  <li>support@etribe.co.kr</li>
                  <li>02-1234-5678</li>
                  <li>서울시 마포구 양화로 123</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="max-w-[1600px] mx-auto mt-12 pt-8 border-t border-white/5 text-[10px] flex flex-col md:flex-row justify-between items-center gap-4 opacity-40 font-bold uppercase tracking-widest">
            <p>© 2024 ETRIBE MINT. All rights reserved.</p>
            <div className="flex gap-6">
              <span>Developed by ETRIBE</span>
              <button onClick={() => navigate(Page.Privacy)} className="hover:text-white transition">Privacy Policy</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
