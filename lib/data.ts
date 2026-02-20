import { Business, Deal } from './types';

export const businesses: Business[] = [
  {
    id: 'glow-studio',
    name: 'Glow Studio',
    ownerName: 'Amira Hassan',
    category: 'beauty-wellness',
    description: 'A boutique skincare studio specializing in natural facials and holistic beauty treatments. We believe in enhancing your natural glow with gentle, effective care.',
    image: 'https://images.unsplash.com/photo-1560750588-73207b1ef5b8?w=400&h=300&fit=crop',
    location: 'Auckland CBD',
    services: ['Facials', 'Skin Consultations', 'Natural Peels', 'LED Therapy'],
    contactEmail: 'hello@glowstudio.co.nz',
  },
  {
    id: 'numera-accounting',
    name: 'Numera Accounting',
    ownerName: 'Priya Sharma',
    category: 'professional-services',
    description: 'Modern accounting services for small businesses and freelancers. We make numbers simple so you can focus on what you do best.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=300&fit=crop',
    location: 'Wellington',
    services: ['Tax Returns', 'Bookkeeping', 'Business Advisory', 'GST Filing'],
    contactEmail: 'priya@numera.co.nz',
  },
  {
    id: 'saffron-kitchen',
    name: 'Saffron Kitchen',
    ownerName: 'Fatima Al-Rashid',
    category: 'food-hospitality',
    description: 'Authentic Middle Eastern catering for events of all sizes. From intimate dinners to corporate functions, we bring the warmth of home cooking to your table.',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop',
    location: 'Auckland',
    services: ['Event Catering', 'Meal Prep', 'Cooking Classes', 'Private Dining'],
    contactEmail: 'catering@saffronkitchen.co.nz',
  },
  {
    id: 'pixel-perfect',
    name: 'Pixel Perfect Design',
    ownerName: 'Mei Lin Chen',
    category: 'creative-services',
    description: 'Brand identity and web design for businesses ready to stand out. We craft visual stories that connect with your audience.',
    image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=400&h=300&fit=crop',
    location: 'Christchurch',
    services: ['Logo Design', 'Brand Identity', 'Web Design', 'Social Media Graphics'],
    contactEmail: 'hello@pixelperfect.co.nz',
  },
  {
    id: 'vitality-fitness',
    name: 'Vitality Fitness',
    ownerName: 'Sarah Thompson',
    category: 'health-fitness',
    description: 'Personal training and group fitness for women of all levels. Build strength, confidence, and community in a supportive environment.',
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=300&fit=crop',
    location: 'Hamilton',
    services: ['Personal Training', 'Group Classes', 'Nutrition Coaching', 'Online Programs'],
    contactEmail: 'train@vitalityfitness.co.nz',
  },
  {
    id: 'serene-wellness',
    name: 'Serene Wellness',
    ownerName: 'Anika Patel',
    category: 'beauty-wellness',
    description: 'Holistic wellness coaching combining ancient wisdom with modern science. Find balance in body, mind, and spirit.',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=400&h=300&fit=crop',
    location: 'Auckland',
    services: ['Wellness Coaching', 'Meditation Sessions', 'Ayurvedic Consultations', 'Retreats'],
    contactEmail: 'namaste@serenewellness.co.nz',
  },
  {
    id: 'lawbridge',
    name: 'LawBridge Legal',
    ownerName: 'Zara Ahmed',
    category: 'professional-services',
    description: 'Accessible legal services for individuals and small businesses. We bridge the gap between complex law and practical solutions.',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400&h=300&fit=crop',
    location: 'Wellington',
    services: ['Contract Review', 'Business Law', 'Employment Law', 'Legal Consultations'],
    contactEmail: 'enquiries@lawbridge.co.nz',
  },
  {
    id: 'shutter-stories',
    name: 'Shutter Stories',
    ownerName: 'Nina Rodriguez',
    category: 'creative-services',
    description: 'Documentary-style photography for brands and events. We capture authentic moments that tell your unique story.',
    image: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=400&h=300&fit=crop',
    location: 'Auckland',
    services: ['Brand Photography', 'Event Coverage', 'Headshots', 'Product Photography'],
    contactEmail: 'nina@shutterstories.co.nz',
  },
];

export const deals: Deal[] = [
  {
    id: 'deal-1',
    businessId: 'glow-studio',
    title: 'First Visit Special',
    description: 'Get 25% off your first facial treatment. Experience the Glow Studio difference with our signature natural facial.',
    discountType: 'percentage',
    discountValue: 25,
    originalPrice: 120,
    validUntil: '2026-03-31',
    featured: true,
  },
  {
    id: 'deal-2',
    businessId: 'numera-accounting',
    title: 'Tax Season Bundle',
    description: 'Complete tax return preparation plus one hour of business advisory. Perfect for freelancers and small business owners.',
    discountType: 'fixed',
    discountValue: 100,
    originalPrice: 450,
    validUntil: '2026-04-15',
    featured: true,
  },
  {
    id: 'deal-3',
    businessId: 'saffron-kitchen',
    title: 'Khawat Members Catering',
    description: 'Exclusive pricing for Khawat network members. 15% off any catering order over $500.',
    discountType: 'percentage',
    discountValue: 15,
    validUntil: '2026-06-30',
    featured: false,
  },
  {
    id: 'deal-4',
    businessId: 'pixel-perfect',
    title: 'Brand Starter Package',
    description: 'Logo design + basic brand guidelines at a special rate. Launch your brand with confidence.',
    discountType: 'fixed',
    discountValue: 300,
    originalPrice: 1500,
    validUntil: '2026-04-30',
    featured: true,
  },
  {
    id: 'deal-5',
    businessId: 'vitality-fitness',
    title: 'Free Trial Week',
    description: 'Try any of our group classes free for one week. No commitment, just show up and move!',
    discountType: 'freebie',
    discountValue: 0,
    validUntil: '2026-12-31',
    featured: false,
  },
  {
    id: 'deal-6',
    businessId: 'serene-wellness',
    title: 'Wellness Discovery Session',
    description: 'Complimentary 30-minute wellness consultation for new clients. Let\'s explore your wellness journey together.',
    discountType: 'freebie',
    discountValue: 0,
    validUntil: '2026-05-31',
    featured: false,
  },
  {
    id: 'deal-7',
    businessId: 'lawbridge',
    title: 'Contract Review Special',
    description: '$50 off any contract review service. Protect your business with professional legal eyes.',
    discountType: 'fixed',
    discountValue: 50,
    originalPrice: 250,
    validUntil: '2026-04-30',
    featured: false,
  },
  {
    id: 'deal-8',
    businessId: 'shutter-stories',
    title: 'Headshot Mini Session',
    description: 'Professional headshots in 30 minutes - 3 retouched images included. Perfect for your LinkedIn refresh.',
    discountType: 'percentage',
    discountValue: 20,
    originalPrice: 200,
    validUntil: '2026-03-31',
    featured: true,
  },
];

// Helper functions
export function getBusinessById(id: string): Business | undefined {
  return businesses.find((b) => b.id === id);
}

export function getDealsByBusinessId(businessId: string): Deal[] {
  return deals.filter((d) => d.businessId === businessId);
}

export function getFeaturedDeals(): Deal[] {
  return deals.filter((d) => d.featured);
}

export function getBusinessForDeal(deal: Deal): Business | undefined {
  return getBusinessById(deal.businessId);
}
