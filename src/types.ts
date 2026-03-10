import type { ReactNode } from 'react';

export type NavbarLinkReact = {
  link: string;
  label: string;
  isExternal?: boolean;
};

export type Brand =
  | 'Moncler'
  | 'Gucci'
  | 'Louis Vuitton'
  | 'Philipp Plein'
  | 'Versace'
  | 'Off-White'
  | 'Balenciaga'
  | 'Prada'
  | 'Burberry'
  | 'Dior';

export type Category = 'clothing' | 'shoes' | 'accessories' | 'vintage';

export type Condition = 'new' | 'excellent' | 'good';

export type Product = {
  id: string;
  name: string;
  brand: Brand;
  category: Category;
  condition: Condition;
  size: string;
  price: number;
  originalPrice: number;
  description: string;
  color: string;
  image: string;
};

export type Quantities = Record<string, number>;

export type QuantityInputReact = {
  productId: string;
};

export type OnchainStoreContextType = {
  quantities: Quantities;
  setQuantities: (
    quantities: Quantities | ((prev: Quantities) => Quantities),
  ) => void;
  products: Product[];
  filteredProducts: Product[];
  activeCategory: Category | 'all';
  setActiveCategory: (category: Category | 'all') => void;
  activeBrand: Brand | 'all';
  setActiveBrand: (brand: Brand | 'all') => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
};

export type QuantityInputButtonReact = {
  onClick: () => void;
  svg: ReactNode;
  label: string;
};

export type OnchainStoreCartReact = {
  setShowModal?: (value: boolean) => void;
  showModal?: boolean;
};

export type OnchainStoreModalReact = {
  closeModal: () => void;
};

export type MockCheckoutButtonReact = {
  onClick: () => void;
};

export type ChargeDetails = {
  name?: string;
  description?: string;
  pricing_type?: string;
  local_price?: {
    amount: string;
    currency: string;
  };
};

export type ChatMessage = {
  role: 'user' | 'assistant';
  content: string;
};
