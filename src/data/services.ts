import rawServices from './services.json';
export type ServiceIcon = 'blender' | 'coffee' | 'mixer';
export type ServiceCategory = 'kitchen' | 'commercial' | 'electronics' | 'other';
export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  icon: ServiceIcon;
  category: ServiceCategory;
  image?: string;
  imageAlt?: string;
  excerpt: string;
  intro: string;
  seoTitle: string;
  metaDescription: string;
  questions: { question: string; answer: string }[];
  symptoms: string[];
  approved: boolean;
};
export const services = rawServices as Service[];
export const servicePath = (slug: string) => `/services/${slug}/`;
export const serviceCategories: { id: ServiceCategory; name: string }[] = [
  { id: 'kitchen', name: 'أجهزة المطبخ والقهوة' },
  { id: 'commercial', name: 'أجهزة الكافيهات والمطاعم' },
  { id: 'electronics', name: 'الشاشات والكاميرات والألعاب' },
  { id: 'other', name: 'أجهزة كهربائية أخرى' },
];
