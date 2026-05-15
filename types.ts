
export enum Category {
  FOOD = 'Food',
  HOME_ESSENTIALS = 'Home Essentials',
  FURNITURE = 'Furniture',
  APPLIANCES = 'Appliances',
  CLOTHES = 'Clothes',
  TOYS = 'Toys',
  BEVERAGES = 'Beverages'
}

export enum StockStatus {
  FAST_MOVING = 'Fast Moving',
  STABLE = 'Stable',
  SLOW = 'Slow',
  AT_RISK = 'At Risk'
}

export interface AIStrategy {
  discountStructure: string;
  comboOffers: string;
  shelfPlacement: string;
  targeting: string;
  urgencyOffers: string;
  reorderRecommendation: 'Yes' | 'No';
  suggestedQuantity: number;
  reasoning: string;
}

export interface Product {
  id: string;
  name: string;
  category: Category;
  costPrice: number;
  sellingPrice: number;
  expiryDate: string;
  stockUnits: number;
  initialStock: number; // Track starting quantity for performance analytics
  salesUpdates?: string; 
  status: StockStatus;
  strategy?: AIStrategy;
  addedAt: string;
}

export interface SurplusPost {
  id: string;
  martId: string;
  martName: string;
  productName: string;
  units: number;
  pricePerUnit: number;
  expiryDate: string;
  postedAt: string;
}

export interface Mart {
  id: string;
  name: string;
  location: string;
  rating: number;
  contact: string;
}
