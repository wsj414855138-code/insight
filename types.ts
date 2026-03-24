export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string;
  highlights: string[];
  tags: string[];
  isMajor: boolean; // 是否大厂
}

export interface Skill {
  name: string;
  category: 'tech' | 'marketing' | 'hybrid';
  level: number; // 1-5
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
}
