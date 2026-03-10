'use client';

import { useOnchainStoreContext } from './OnchainStoreProvider';
import { categories, brands } from '../data/products';
import type { Brand, Category } from 'src/types';

export default function CategoryFilter() {
  const {
    activeCategory,
    setActiveCategory,
    activeBrand,
    setActiveBrand,
    searchQuery,
    setSearchQuery,
  } = useOnchainStoreContext();

  return (
    <div className="flex flex-col gap-6">
      <div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search pieces..."
          className="w-full border border-vault-gray bg-vault-charcoal px-3 py-2 font-body text-sm text-vault-cream placeholder-vault-muted outline-none transition-colors focus:border-vault-gold/50"
        />
      </div>

      <div>
        <h3 className="mb-3 font-body text-[10px] font-semibold tracking-[0.2em] text-vault-gold uppercase">
          Category
        </h3>
        <div className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id as Category | 'all')}
              className={`px-3 py-1.5 text-left font-body text-xs transition-colors ${
                activeCategory === cat.id
                  ? 'bg-vault-gold/10 text-vault-gold'
                  : 'text-vault-cream/60 hover:text-vault-cream'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-3 font-body text-[10px] font-semibold tracking-[0.2em] text-vault-gold uppercase">
          Brand
        </h3>
        <div className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
          <button
            type="button"
            onClick={() => setActiveBrand('all')}
            className={`px-3 py-1.5 text-left font-body text-xs transition-colors ${
              activeBrand === 'all'
                ? 'bg-vault-gold/10 text-vault-gold'
                : 'text-vault-cream/60 hover:text-vault-cream'
            }`}
          >
            All Brands
          </button>
          {brands.map((brand) => (
            <button
              key={brand}
              type="button"
              onClick={() => setActiveBrand(brand as Brand)}
              className={`px-3 py-1.5 text-left font-body text-xs transition-colors ${
                activeBrand === brand
                  ? 'bg-vault-gold/10 text-vault-gold'
                  : 'text-vault-cream/60 hover:text-vault-cream'
              }`}
            >
              {brand}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
