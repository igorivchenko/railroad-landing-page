import { LucideIcon } from 'lucide-react';

export interface Feature {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface Experience {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  gradientClass: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  country: string;
}

export interface Stat {
  id: string;
  number: string;
  label: string;
  description: string;
  icon: LucideIcon;
  isHighlighted?: boolean;
}

export interface ContactInfoDetail {
  id: string;
  label: string;
  value: string;
  icon: LucideIcon;
  type: 'text' | 'email' | 'tel';
  href?: string;
}
