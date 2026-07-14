import {
  Compass,
  Sparkles,
  ArrowRight,
  Users,
  Star,
  Check,
  MapPin,
  Mail,
  Phone,
} from 'lucide-react';
import { Feature, Experience, Testimonial, Stat, ContactInfoDetail } from '@/types';

export const navItems = ['Home', 'Destinations', 'Experiences', 'Luxury Stays', 'Curated Tours'];

export const features: Feature[] = [
  {
    id: 'clarity',
    icon: Compass,
    title: 'Clarity',
    description:
      'Every detail is perfectly curated so you always know your next destination without secondary stress.',
  },
  {
    id: 'adaptability',
    icon: Sparkles,
    title: 'Adaptability',
    description:
      'Your schedule is completely fluid — our custom itineraries adjust dynamically to your daily rhythm.',
  },
  {
    id: 'focus',
    icon: ArrowRight,
    title: 'Focus',
    description:
      'Everything is seamlessly managed in the background, leaving you free to move through Paris without friction.',
  },
];

export interface Partner {
  name: string;
  className: string;
}

export const partners: Partner[] = [
  { name: 'RITZ PARIS', className: 'font-serif tracking-[0.3em] text-lg font-light text-white' },
  { name: 'AIR FRANCE', className: 'font-sans tracking-[0.4em] text-sm font-semibold text-white' },
  { name: 'CHANEL', className: 'font-sans tracking-[0.5em] text-base font-bold text-white' },
  { name: 'Dior', className: 'font-serif tracking-[0.3em] text-lg font-medium text-white italic' },
  { name: 'LE BRISTOL', className: 'font-serif tracking-[0.2em] text-base font-light text-white' },
];

export const experiences: Experience[] = [
  {
    id: 'classic-paris-tour',
    title: 'Classic\nParis Tour',
    description:
      'Visit the Eiffel Tower, Louvre Museum, Notre-Dame, and enjoy a scenic Seine River cruise.',
    imageUrl:
      'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80',
    imageAlt: 'Classic Paris',
    gradientClass: 'from-[#0c1424] via-[#0f1d35] to-[#162a4d]',
  },
  {
    id: 'romantic-escape',
    title: 'Romantic\nEscape',
    description:
      'Private dinner cruise, luxury hotel, champagne tasting, and sunset views over Paris.',
    imageUrl:
      'https://images.unsplash.com/photo-1549144511-f099e773c147?auto=format&fit=crop&w=600&q=80',
    imageAlt: 'Romantic Escape',
    gradientClass: 'from-[#1f2a33] via-[#2a3843] to-[#364754]',
  },
  {
    id: 'food-wine-adventure',
    title: 'Food & Wine\nAdventure',
    description:
      'Explore traditional bakeries, local markets, Michelin-inspired restaurants, and exclusive wine tastings.',
    imageUrl:
      'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80',
    imageAlt: 'Food & Wine',
    gradientClass: 'from-[#0a1f13] via-[#0f2e1c] to-[#164228]',
  },
  {
    id: 'hidden-paris',
    title: 'Hidden\nParis',
    description:
      'Walk through charming neighborhoods, secret gardens, vintage bookshops, and authentic cafés loved by locals.',
    imageUrl:
      'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=600&q=80',
    imageAlt: 'Hidden Paris',
    gradientClass: 'from-[#0e1012] via-[#161a1d] to-[#20252a]',
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 'emma-james',
    quote:
      '"Every moment was perfectly organized. We experienced Paris beyond the usual tourist attractions."',
    author: 'Emma & James',
    country: 'United Kingdom',
  },
  {
    id: 'sofia',
    quote:
      '"The private guide made our trip unforgettable. We discovered places we would never have found ourselves."',
    author: 'Sofia',
    country: 'Spain',
  },
  {
    id: 'michael',
    quote: '"Luxury service, incredible hotels, and flawless planning from start to finish."',
    author: 'Michael',
    country: 'Canada',
  },
];

export const stats: Stat[] = [
  {
    id: 'happy-travelers',
    number: '12,000+',
    label: 'Happy Travelers',
    description: 'Memorable experiences curated',
    icon: Users,
  },
  {
    id: 'average-rating',
    number: '4.9/5',
    label: 'Average Rating',
    description: 'Unmatched luxury standards',
    icon: Star,
  },
  {
    id: 'satisfaction',
    number: '98%',
    label: 'Satisfaction',
    description: 'Based on traveler feedback',
    icon: Check,
    isHighlighted: true,
  },
  {
    id: 'years-experience',
    number: '15+',
    label: 'Years of Experience',
    description: 'Deep expertise in Paris travel',
    icon: Sparkles,
  },
];

export const contactInfoDetails: ContactInfoDetail[] = [
  {
    id: 'location',
    label: 'Headquarters',
    value: 'Paris, France',
    icon: MapPin,
    type: 'text',
  },
  {
    id: 'email',
    label: 'Email Inquiries',
    value: 'hello@paristravel.com',
    icon: Mail,
    type: 'email',
    href: 'mailto:hello@paristravel.com',
  },
  {
    id: 'phone',
    label: 'Telephone',
    value: '+33 1 23 45 67 89',
    icon: Phone,
    type: 'tel',
    href: 'tel:+33123456789',
  },
];
