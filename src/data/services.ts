import rawServices from './services.json';
export type ServiceIcon = 'blender' | 'coffee' | 'mixer';
export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  icon: ServiceIcon;
  excerpt: string;
  intro: string;
  seoTitle: string;
  metaDescription: string;
  questions: { question: string; answer: string }[];
  symptoms: string[];
  approved: boolean;
};

/** Add or edit data in services.json. Every service must be owner-approved. */
export const services = rawServices as Service[];
export const servicePath = (slug: string) => `/services/${slug}/`;
