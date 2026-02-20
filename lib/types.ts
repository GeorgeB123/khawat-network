export interface Business {
  id: string;
  name: string;
  ownerName: string;
  category: BusinessCategory;
  description: string;
  image: string;
  location: string;
  services: string[];
  contactEmail: string;
}

export type BusinessCategory =
  | 'beauty-wellness'
  | 'professional-services'
  | 'food-hospitality'
  | 'creative-services'
  | 'health-fitness';

export interface Deal {
  id: string;
  businessId: string;
  title: string;
  description: string;
  discountType: 'percentage' | 'fixed' | 'freebie';
  discountValue: number;
  originalPrice?: number;
  validUntil: string;
  featured: boolean;
}

export const categoryLabels: Record<BusinessCategory, string> = {
  'beauty-wellness': 'Beauty & Wellness',
  'professional-services': 'Professional Services',
  'food-hospitality': 'Food & Hospitality',
  'creative-services': 'Creative Services',
  'health-fitness': 'Health & Fitness',
};
