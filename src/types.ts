export type PlatformType = 'amazon' | 'flipkart' | 'myntra' | 'blinkit' | 'quick-commerce';

export interface PlatformDetail {
  id: PlatformType;
  name: string;
  logoText: string;
  accentColor: string;
  bgStyle: string;
  hoverBgStyle: string;
  borderColor: string;
  darkAccentColor: string;
  description: string;
  tagline: string;
  highlights: string[];
  stats: { label: string; value: string }[];
  curriculum: { title: string; desc: string }[];
}

export interface LeadRegistration {
  id: string;
  name: string;
  email: string;
  phone: string;
  businessCategory: string;
  platform: PlatformType;
  selectedBatch: string;
  timestamp: string;
}

export interface BatchOption {
  id: string;
  name: string;
  time: string;
  seatsLeft: number;
  badge: string;
}
