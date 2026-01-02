
export type Category = 'All' | 'Commercial' | 'Music Video' | 'Documentary';

export interface Project {
  id: string;
  title: string;
  category: Category;
  client: string;
  videoUrl: string;
  thumbnail: string;
  description: string;
  featured: boolean;
}

export interface SiteSettings {
  siteTitle: string;
  email: string;
  phone: string;
  instagram: string;
  vimeo: string;
  youtube: string;
  philosophy: string;
}
