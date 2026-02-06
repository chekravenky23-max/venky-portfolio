
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  image: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  category: string;
  metrics: {
    label: string;
    value: string;
    trend: 'up' | 'down';
  }[];
  description: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  avatar: string;
}

export interface Tool {
  name: string;
  logo: string;
  category: string;
  image?: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string;
  achievements: string[];
  image: string;
  videoUrl?: string;
}
