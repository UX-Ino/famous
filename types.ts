
export type Platform = 'Douyin' | 'RED' | 'Weibo' | 'Bilibili';

export interface Influencer {
  id: string;
  name: string;
  nameKr: string;
  platform: Platform;
  followers: number;
  category: string[];
  tags: string[];
  profileImage: string;
  avgLikes: string;
  avgComments: string;
  er: string;
  priceEstimate: number;
  intro: string;
  wechatId: string;
  email: string;
}

export interface Campaign {
  id: string;
  title: string;
  category: string;
  startDate: string;
  endDate: string;
  status: 'recruiting' | 'in_progress' | 'completed';
  matchingCount: number;
  influencers: {
    id: string;
    name: string;
    status: 'pending' | 'accepted' | 'uploaded';
    visitDate?: string;
    uploadDate?: string;
    link?: string;
    contentSummary?: string;
  }[];
}

export interface BlogPost {
  id: string;
  title: string;
  thumbnail: string;
  category: string;
  content: string;
  date: string;
  views: number;
  attachments?: {
    name: string;
    url: string;
    size: string;
  }[];
}

export interface InquiryForm {
  brandName: string;
  category: string;
  campaignType: 'seeding' | 'kol';
  budget: string;
  guideline: string;
  productImages: File[];
}

export enum Page {
  Home = 'home',
  Search = 'search',
  About = 'about',
  Inquiry = 'inquiry',
  Login = 'login',
  Signup = 'signup',
  Campaigns = 'campaigns',
  Blog = 'blog',
  FindId = 'find_id',
  FindPassword = 'find_password',
  ResetPassword = 'reset_password',
  Privacy = 'privacy',
  Terms = 'terms',
  MyPage = 'mypage'
}
