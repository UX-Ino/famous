
import { Influencer, Campaign, BlogPost } from './types';

export const CATEGORIES = ['뷰티', '패션', '테크', '푸드', '육아', '일상', '여행'];

export const MOCK_INFLUENCERS: Influencer[] = [
  {
    id: '1',
    name: '小美的美妆日记',
    nameKr: '샤오메이의 뷰티 다이어리',
    platform: 'RED',
    followers: 1200000,
    category: ['뷰티', '패션'],
    tags: ['K-Beauty', '메이크업', '리뷰'],
    profileImage: 'https://picsum.photos/seed/beauty1/200/200',
    avgLikes: '12.5K',
    avgComments: '1.2K',
    er: '4.2%',
    priceEstimate: 1200000,
    intro: '안녕하세요, 트렌디한 뷰티 정보를 공유하는 샤오메이입니다.',
    wechatId: 'xiaomei_beauty_99',
    email: 'contact@xiaomei.com'
  },
  {
    id: '2',
    name: '科技大咖',
    nameKr: '테크 마스터',
    platform: 'Douyin',
    followers: 3500000,
    category: ['테크', '일상'],
    tags: ['스마트폰', '언박싱', '가전'],
    profileImage: 'https://picsum.photos/seed/tech1/200/200',
    avgLikes: '85K',
    avgComments: '5.6K',
    er: '3.8%',
    priceEstimate: 4500000,
    intro: '최신 가젯과 가전제품을 가장 빠르게 리뷰합니다.',
    wechatId: 'tech_master_pro',
    email: 'tech@pro.cn'
  },
  {
    id: '3',
    name: '美食探店王',
    nameKr: '푸드 탐험가 왕',
    platform: 'Bilibili',
    followers: 850000,
    category: ['푸드', '여행'],
    tags: ['맛집탐방', '먹방', '중국요리'],
    profileImage: 'https://picsum.photos/seed/food1/200/200',
    avgLikes: '4.2K',
    avgComments: '800',
    er: '2.5%',
    priceEstimate: 800000,
    intro: '숨겨진 맛집을 찾아 떠나는 미식 여행자입니다.',
    wechatId: 'foodie_king',
    email: 'king@food.com'
  },
  {
    id: '4',
    name: '时尚博主莉莉',
    nameKr: '패션 블로거 릴리',
    platform: 'Weibo',
    followers: 2100000,
    category: ['패션'],
    tags: ['OOTD', '명품', '스트릿'],
    profileImage: 'https://picsum.photos/seed/fashion1/200/200',
    avgLikes: '22K',
    avgComments: '2.1K',
    er: '5.1%',
    priceEstimate: 2800000,
    intro: '매일 새로운 스타일링 팁을 제안합니다.',
    wechatId: 'lily_style_official',
    email: 'lily@weibo.com'
  },
  {
    id: '5',
    name: '宝妈育儿分享',
    nameKr: '슈퍼맘 육아 공유',
    platform: 'RED',
    followers: 450000,
    category: ['육아', '일상'],
    tags: ['육아템', '간식', '교육'],
    profileImage: 'https://picsum.photos/seed/mom1/200/200',
    avgLikes: '3.1K',
    avgComments: '450',
    er: '6.2%',
    priceEstimate: 600000,
    intro: '현명한 엄마들을 위한 육아 꿀팁을 공유합니다.',
    wechatId: 'supermom_share',
    email: 'mom@red.com'
  }
];

export const MOCK_CAMPAIGNS: Campaign[] = [
  {
    id: 'C001',
    title: '2024 SS 신상 립틴트 런칭',
    category: '뷰티',
    startDate: '2024-03-01',
    endDate: '2024-03-31',
    status: 'in_progress',
    matchingCount: 15,
    influencers: [
      { 
        id: '1', 
        name: '샤오메이', 
        status: 'uploaded', 
        uploadDate: '2024-03-15', 
        link: 'https://red.com/post/123', 
        contentSummary: '데일리 메이크업 룩북, 발색샷 5종 포함'
      },
      { 
        id: '2', 
        name: '뷰티퀸', 
        status: 'accepted', 
        visitDate: '2024-03-20',
        contentSummary: '봄맞이 립 추천 BEST 3'
      },
      { id: '3', name: '상해언니', status: 'pending' }
    ]
  },
  {
    id: 'C002',
    title: '프리미엄 아기띠 체험단',
    category: '육아',
    startDate: '2024-04-01',
    endDate: '2024-04-30',
    status: 'recruiting',
    matchingCount: 0,
    influencers: []
  },
  {
    id: 'C003',
    title: '게이밍 마우스 K1 리뷰',
    category: '테크',
    startDate: '2024-01-15',
    endDate: '2024-02-15',
    status: 'completed',
    matchingCount: 5,
    influencers: [
      { 
        id: '10', 
        name: '테크마스터', 
        status: 'uploaded', 
        uploadDate: '2024-02-01', 
        link: 'https://douyin.com/v/123',
        contentSummary: 'FPS 게임 플레이 시 반응속도 테스트 영상'
      }
    ]
  }
];

export const MOCK_BLOG_POSTS: BlogPost[] = [
  {
    id: 'B001',
    title: '2024년 중국 마케팅 트렌드: 숏폼과 라이브 커머스',
    thumbnail: 'https://picsum.photos/seed/blog1/400/250',
    category: '인플루언서',
    content: '중국 시장에서의 숏폼 콘텐츠와 라이브 커머스의 중요성이 날로 커지고 있습니다...',
    date: '2024-02-28',
    views: 1250,
    attachments: [
      { name: '2024_China_Market_Trends.pdf', url: '#', size: '2.4MB' }
    ]
  },
  {
    id: 'B002',
    title: '샤오홍슈(RED) 완벽 공략 가이드',
    thumbnail: 'https://picsum.photos/seed/blog2/400/250',
    category: '캠페인',
    content: 'MZ세대 여성 유저가 80% 이상인 샤오홍슈는 뷰티/패션 브랜드에게 필수적입니다...',
    date: '2024-02-15',
    views: 3400,
    attachments: [
      { name: 'RED_Platform_Guide_v2.pdf', url: '#', size: '5.1MB' },
      { name: 'RED_Case_Studies.pdf', url: '#', size: '1.8MB' }
    ]
  },
  {
    id: 'B003',
    title: '성공적인 왕홍 마케팅 사례 분석',
    thumbnail: 'https://picsum.photos/seed/blog3/400/250',
    category: '인플루언서',
    content: '최근 A 브랜드는 마이크로 인플루언서 100명과 함께한 시딩 캠페인으로...',
    date: '2024-01-30',
    views: 890,
    attachments: [
      { name: 'Influencer_Marketing_Success_Cases.pdf', url: '#', size: '3.2MB' }
    ]
  },
  {
    id: 'B004',
    title: '[공지] ETRIBE MINT 서비스 점검 안내 (3/10)',
    thumbnail: '', // 공지사항은 썸네일 불필요할 수 있음
    category: '공지사항',
    content: '보다 안정적인 서비스 제공을 위해 서버 점검이 진행될 예정입니다.',
    date: '2024-03-05',
    views: 520,
    attachments: [
      { name: 'Service_Maintenance_Schedule.pdf', url: '#', size: '0.5MB' }
    ]
  },
  {
    id: 'B005',
    title: '[공지] 개인정보 처리방침 변경 안내',
    thumbnail: '',
    category: '공지사항',
    content: 'ETRIBE MINT 개인정보 처리방침이 일부 변경되어 안내드립니다.',
    date: '2024-03-01',
    views: 430,
    attachments: [
      { name: 'Privacy_Policy_v2.4.pdf', url: '#', size: '0.8MB' }
    ]
  },
  {
    id: 'B006',
    title: '라이브 커머스 성공 전략: 3초 안에 사로잡기',
    thumbnail: 'https://picsum.photos/seed/blog4/400/250',
    category: '캠페인',
    content: '라이브 커머스에서 가장 중요한 것은 초반 3초의 몰입도입니다. 성공적인 스크립트 작성법을 공개합니다.',
    date: '2024-03-10',
    views: 1500,
    attachments: [
      { name: 'Live_Commerce_Script_Template.docx', url: '#', size: '1.2MB' }
    ]
  }
];
