export type PageType = 'home' | 'about' | 'products' | 'contact';

export interface ProductSpec {
  [key: string]: string;
}

export interface Product {
  id: string;
  name: string;
  modelNumber: string;
  category: string;
  categorySlug: string;
  image: string;
  additionalImages?: string[];
  shortDesc: string;
  description: string;
  standard: string;
  certifications: string[];
  specs: ProductSpec;
  applications: string[];
  features: string[];
  isFeatured?: boolean;
  inStock: boolean;
  leadTime?: string;
}

export interface QuoteItem {
  product: Product;
  quantity: number;
  notes?: string;
}

export interface RFQFormData {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  city: string;
  categoryInterest: string;
  urgency: 'immediate' | '1-2 weeks' | 'within a month' | 'tender/budgeting';
  message: string;
  items?: { id: string; name: string; quantity: number }[];
}
