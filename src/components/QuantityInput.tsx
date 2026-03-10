'use client';

import { useCallback, useMemo } from 'react';
import type { Quantities, QuantityInputReact } from 'src/types';
import { useOnchainStoreContext } from './OnchainStoreProvider';

export default function QuantityInput({ productId }: QuantityInputReact) {
  const { quantities, setQuantities } = useOnchainStoreContext();

  const currentItemQuantity = useMemo(() => {
    return quantities[productId] || 0;
  }, [quantities, productId]);

  const handleIncrement = useCallback(() => {
    setQuantities((prev: Quantities) => {
      return { ...prev, [productId]: currentItemQuantity + 1 };
    });
  }, [currentItemQuantity, productId, setQuantities]);

  const handleDecrement = useCallback(() => {
    const newQuantity = Math.max(0, currentItemQuantity - 1);
    setQuantities((prev: Quantities) => {
      return { ...prev, [productId]: newQuantity };
    });
  }, [currentItemQuantity, productId, setQuantities]);

  return (
    <div className="flex items-center gap-1">
      <button
        type="button"
        className="flex h-7 w-7 items-center justify-center border border-vault-gray text-vault-muted transition-colors hover:border-vault-gold/50 hover:text-vault-cream"
        onClick={handleDecrement}
        aria-label="Decrease quantity"
      >
        <svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M2 6h8" />
        </svg>
      </button>
      <span className="w-6 text-center font-body text-xs text-vault-cream">
        {currentItemQuantity}
      </span>
      <button
        type="button"
        className="flex h-7 w-7 items-center justify-center border border-vault-gray text-vault-muted transition-colors hover:border-vault-gold/50 hover:text-vault-cream"
        onClick={handleIncrement}
        aria-label="Increase quantity"
      >
        <svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M6 2v8M2 6h8" />
        </svg>
      </button>
    </div>
  );
}
