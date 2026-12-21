import { Citrus, Leaf, Martini, PartyPopper } from 'lucide-react';

export const BRAND = {
  name: 'Sipsations by Nila',
  tagline: 'Where Community Meets Cocktails.',
  email: 'sipsationsbynila@gmail.com',
  emailHref: 'mailto:sipsationsbynila@gmail.com',
  location: 'Greensboro, North Carolina',
  presence: 'Four Seasons Mall & Local Vendor Pop-Ups',
  instagramUrl: 'https://www.instagram.com/sipsationsbynila/',
  facebookUrl: 'https://www.facebook.com/Sipsationsbynila/',
  mapEmbedUrl:
    'https://www.google.com/maps?q=Greensboro,+North+Carolina&t=&z=12&ie=UTF8&iwloc=&output=embed',
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Our Drinks', href: '#drinks' },
  { label: 'Bartending', href: '#bartending' },
  { label: 'About', href: '#about' },
  { label: 'Events', href: '#events' },
];

export const FOOTER_LINKS = [
  ...NAV_LINKS,
  { label: 'Contact', href: '#contact' },
];

export const DRINK_SERVICES = [
  {
    number: '01',
    title: 'Specialty Lemonades',
    description:
      'Refresh your day with delicious specialty lemonades packed with flavor and made for every kind of occasion.',
    icon: Citrus,
    image:
      'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=1000&q=80',
    alt: 'Fresh specialty lemonade garnished with citrus and ice',
  },
  {
    number: '02',
    title: 'Detox Drinks',
    description:
      'Explore refreshing detox drink options that bring a flavorful twist to your everyday sip.',
    icon: Leaf,
    image:
      'https://images.unsplash.com/photo-1610970881699-44a5587cabec?auto=format&fit=crop&w=1000&q=80',
    alt: 'Vibrant green fruit-infused beverage with fresh ingredients',
  },
  {
    number: '03',
    title: 'Mobile Bartending & Mixology',
    description:
      'Bring the bar experience to your celebration with creative mixology and mobile bartending services.',
    icon: Martini,
    image:
      'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1000&q=80',
    alt: 'Bartender preparing an elegant cocktail at an event',
  },
  {
    number: '04',
    title: 'Events & Celebrations',
    description:
      'Make your special occasions memorable with drinks and bartending experiences that bring guests together.',
    icon: PartyPopper,
    image:
      'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=1000&q=80',
    alt: 'Colorful celebration beverage station',
  },
];

export const BARTENDING_HIGHLIGHTS = [
  {
    title: 'Parties & Private Celebrations',
    description: 'Vibrant drinks tailored to bring energy and style to your personal gatherings.',
  },
  {
    title: 'Special Events',
    description: 'Thoughtful presentation and mobile bar service that keeps guests refreshed.',
  },
  {
    title: 'Creative Mixology Experiences',
    description: 'Memorable flavor pairings crafted with color, care, and celebration in mind.',
  },
];

export const GALLERY_PHOTOS = [
  {
    src: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&w=1200&q=80',
    alt: 'Colorful garnished cocktails ready to serve',
    spanClass: 'md:col-span-6 h-72 sm:h-96',
  },
  {
    src: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=80',
    alt: 'Specialty iced fruit drink presentation',
    spanClass: 'md:col-span-3 h-72 sm:h-96',
  },
  {
    src: 'https://images.unsplash.com/photo-1560512823-829485b8bf24?auto=format&fit=crop&w=900&q=80',
    alt: 'Bartender pouring a fresh drink',
    spanClass: 'md:col-span-3 h-72 sm:h-96',
  },
  {
    src: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1200&q=80',
    alt: 'Friends celebrating together with drinks',
    spanClass: 'md:col-span-7 h-64 sm:h-80',
  },
  {
    src: 'https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=1000&q=80',
    alt: 'Refreshing citrus and berry drink display',
    spanClass: 'md:col-span-5 h-64 sm:h-80',
  },
];