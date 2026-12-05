export type CategoryName =
  | 'All'
  | 'Karungali Malas'
  | 'Japmalas'
  | 'Rudraksha'
  | 'Pooja Essentials'
  | 'Combo Sets';

export type BeadSize = '6mm' | '8mm' | '10mm';

export type CappingMaterial = 'Plain' | 'Silver' | 'Copper';

export interface ProductReview {
  id: string;
  author: string;
  city: string;
  rating: number;
  date: string;
  variantBought: string;
  comment: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  subtitle: string;
  category: Exclude<CategoryName, 'All'>;
  basePrice: number;
  compareAtPrice?: number;
  beadCount: string;
  origin: string;
  images: string[];
  tag?: string;
  supportsBeadSizes: boolean;
  defaultBeadSize: BeadSize;
  supportsCapping: boolean;
  defaultCapping: CappingMaterial;
  supportsPranPratishtha: boolean;
  shortDescription: string;
  spiritualBenefits: string[];
  authenticityGuide: {
    waterTestTitle: string;
    waterTestSteps: string[];
    careInstructions: string[];
  };
  reviews: ProductReview[];
}

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  category: Exclude<CategoryName, 'All'>;
  image: string;
  beadSize?: BeadSize;
  capping?: CappingMaterial;
  pranPratishtha: boolean;
  unitPrice: number;
  qty: number;
}

export type PaymentMethod = 'UPI' | 'Cards' | 'Net Banking' | 'Cash on Delivery';

export interface ShippingAddress {
  fullName: string;
  phone: string;
  email: string;
  street: string;
  landmark: string;
  city: string;
  state: string;
  pincode: string;
}

export interface OrderConfirmation {
  orderNumber: string;
  placedAt: string;
  items: CartItem[];
  subtotal: number;
  shippingFee: number;
  total: number;
  paymentMethod: PaymentMethod;
  address: ShippingAddress;
  hasEnergization: boolean;
}
