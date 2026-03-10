'use client';

import { createContext, useContext, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import type {
  Brand,
  Category,
  OnchainStoreContextType,
} from '../types';
import { products as allProducts } from '../data/products';

const emptyContext = {} as OnchainStoreContextType;

const OnchainStoreContext =
  createContext<OnchainStoreContextType>(emptyContext);

type OnchainStoreProviderReact = {
  children: ReactNode;
};

export function OnchainStoreProvider({ children }: OnchainStoreProviderReact) {
  const [quantities, setQuantities] = useState({});
  const [activeCategory, setActiveCategory] = useState<Category | 'all'>('all');
  const [activeBrand, setActiveBrand] = useState<Brand | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    return allProducts.filter((product) => {
      const matchesCategory =
        activeCategory === 'all' || product.category === activeCategory;
      const matchesBrand =
        activeBrand === 'all' || product.brand === activeBrand;
      const matchesSearch =
        searchQuery === '' ||
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesBrand && matchesSearch;
    });
  }, [activeCategory, activeBrand, searchQuery]);

  const value = useMemo(() => {
    return {
      quantities,
      setQuantities,
      products: allProducts,
      filteredProducts,
      activeCategory,
      setActiveCategory,
      activeBrand,
      setActiveBrand,
      searchQuery,
      setSearchQuery,
    };
  }, [quantities, filteredProducts, activeCategory, activeBrand, searchQuery]);

  return (
    <OnchainStoreContext.Provider value={value}>
      {children}
    </OnchainStoreContext.Provider>
  );
}

export function useOnchainStoreContext() {
  return useContext(OnchainStoreContext);
}
