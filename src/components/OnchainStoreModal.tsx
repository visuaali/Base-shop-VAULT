'use client';

import type { OnchainStoreModalReact } from 'src/types';
import { useOnchainStoreContext } from './OnchainStoreProvider';
import { useMemo } from 'react';

export default function OnchainStoreModal({
  closeModal,
}: OnchainStoreModalReact) {
  const { quantities, products } = useOnchainStoreContext();

  const cartItems = useMemo(() => {
    return products
      .filter((p) => quantities[p.id] > 0)
      .map((p) => ({ ...p, quantity: quantities[p.id] }));
  }, [products, quantities]);

  const total = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [cartItems]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div className="relative mx-4 flex max-h-[80vh] w-full max-w-lg flex-col rounded-sm border border-vault-gray bg-vault-charcoal">
        <div className="flex items-center justify-between border-vault-gray border-b px-6 py-4">
          <h2 className="font-display text-lg font-semibold text-vault-cream">
            Your Bag
          </h2>
          <button
            type="button"
            className="text-vault-muted transition-colors hover:text-vault-cream"
            onClick={closeModal}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-4 border-vault-gray border-b py-4 last:border-0"
            >
              <div
                className="flex h-16 w-12 shrink-0 items-center justify-center rounded-sm"
                style={{
                  background: `linear-gradient(135deg, ${item.color}22, ${item.color}44)`,
                }}
              >
                <span className="text-[8px] text-vault-cream/40">
                  {item.brand.slice(0, 2)}
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[10px] tracking-wider text-vault-gold uppercase">
                  {item.brand}
                </p>
                <p className="truncate text-sm text-vault-cream">{item.name}</p>
                <p className="text-xs text-vault-muted">
                  Qty: {item.quantity} | Size: {item.size}
                </p>
              </div>
              <span className="font-body text-sm font-semibold text-vault-cream">
                ${(item.price * item.quantity).toLocaleString()}
              </span>
            </div>
          ))}
        </div>

        <div className="border-vault-gray border-t px-6 py-4">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-sm text-vault-muted">Total</span>
            <span className="font-body text-xl font-bold text-vault-cream">
              ${total.toLocaleString()}
            </span>
          </div>
          <p className="text-center text-[10px] text-vault-muted">
            Connect your wallet to complete purchase with crypto on Base
          </p>
        </div>
      </div>
    </div>
  );
}
