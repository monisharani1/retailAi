
import { Category, StockStatus, Product, Mart } from './types';

export const CATEGORIES = Object.values(Category);

export const MOCK_MARTS: Mart[] = [
  { id: 'm1', name: 'Elite Hypermarket', location: 'Mumbai, MH', rating: 4.8, contact: 'contact@elite.com' },
  { id: 'm2', name: 'D-Mart Global', location: 'Pune, MH', rating: 4.6, contact: 'ops@dmart.com' },
  { id: 'm3', name: 'Vishal Mega Mart', location: 'Delhi, DL', rating: 4.5, contact: 'sales@vishal.com' },
  { id: 'm4', name: 'Fresh Choice Superstore', location: 'Bangalore, KA', rating: 4.9, contact: 'manager@freshchoice.in' }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Basmati Rice 5kg',
    category: Category.FOOD,
    costPrice: 450,
    sellingPrice: 550,
    expiryDate: '2025-06-12',
    stockUnits: 80,
    initialStock: 200,
    status: StockStatus.FAST_MOVING,
    addedAt: '2025-01-01'
  },
  {
    id: 'p2',
    name: 'Cold Pressed Olive Oil',
    category: Category.FOOD,
    costPrice: 800,
    sellingPrice: 1200,
    expiryDate: '2025-03-15',
    stockUnits: 45,
    initialStock: 50,
    status: StockStatus.AT_RISK,
    addedAt: '2025-01-05'
  },
  {
    id: 'p3',
    name: 'Eco Dishwash Liquid',
    category: Category.HOME_ESSENTIALS,
    costPrice: 120,
    sellingPrice: 180,
    expiryDate: '2026-01-10',
    stockUnits: 180,
    initialStock: 200,
    status: StockStatus.STABLE,
    addedAt: '2025-01-10'
  },
  {
    id: 'p4',
    name: 'Sony WH-1000XM5 Headphones',
    category: Category.APPLIANCES,
    costPrice: 22000,
    sellingPrice: 29990,
    expiryDate: '2030-01-01',
    stockUnits: 5,
    initialStock: 25,
    status: StockStatus.FAST_MOVING,
    addedAt: '2025-01-15'
  },
  {
    id: 'p5',
    name: 'Classic Oak Dining Table',
    category: Category.FURNITURE,
    costPrice: 15000,
    sellingPrice: 25000,
    expiryDate: '2040-01-01',
    stockUnits: 5,
    initialStock: 6,
    status: StockStatus.SLOW,
    addedAt: '2024-12-20'
  },
  {
    id: 'p6',
    name: 'Organic Milk 1L',
    category: Category.FOOD,
    costPrice: 40,
    sellingPrice: 65,
    expiryDate: '2025-03-10',
    stockUnits: 15,
    initialStock: 100,
    status: StockStatus.AT_RISK,
    addedAt: '2025-02-15'
  },
  {
    id: 'p7',
    name: 'Steel Water Bottle 1L',
    category: Category.HOME_ESSENTIALS,
    costPrice: 300,
    sellingPrice: 499,
    expiryDate: '2035-01-01',
    stockUnits: 40,
    initialStock: 100,
    status: StockStatus.STABLE,
    addedAt: '2025-01-20'
  },
  {
    id: 'p8',
    name: 'Action Figure Set',
    category: Category.TOYS,
    costPrice: 1200,
    sellingPrice: 1999,
    expiryDate: '2030-01-01',
    stockUnits: 12,
    initialStock: 50,
    status: StockStatus.FAST_MOVING,
    addedAt: '2025-01-25'
  }
];
