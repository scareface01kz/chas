export interface Service {
  id: string;
  title: string;
  description: string;
  basePrice: number;
  category: 'plumbing' | 'electrical' | 'furniture' | 'repair' | 'other';
  image: string;
  features: string[];
}

export interface Master {
  id: string;
  name: string;
  role: string;
  experience: string;
  specialty: string;
  rating: number;
  completedJobs: number;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
  rating: number;
  avatar: string;
  date: string;
}

export interface VideoReview {
  id: string;
  clientName: string;
  serviceType: string;
  videoThumb: string;
  duration: string;
  summary: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface BlogItem {
  id: string;
  title: string;
  summary: string;
  category: string;
  readTime: string;
  date: string;
  image: string;
  content: string[];
}

export interface BeforeAfterItem {
  id: string;
  title: string;
  description: string;
  beforeImg: string;
  afterImg: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  image: string;
}
