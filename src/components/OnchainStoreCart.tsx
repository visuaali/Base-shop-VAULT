'use client';

import { useCallback, useMemo } from 'react';
import { useOnchainStoreContext } from './OnchainStoreProvider';
import type { OnchainStoreCartReact } from 'src/types';
import OnchainStoreModal from './OnchainStoreModal';
import { MockCheckoutButton } from './MockCheckoutButton';

export default function OnchainStoreCart({
  setShowModal,
  showModal,
}: OnchainStoreCartReact) {
  const { quantities, products } = useOnchainStoreContext();

  const totalSum = useMemo(() => {
    return (
      products?.reduce(
        (sum, product) => sum + (quantities[product.id] || 0) * product.price,
        0,
      ) || 0
    );
  }, [products, quantities]);

  const itemCount = useMemo(() => {
    return Object.values(quantities).reduce((sum, qty) => sum + qty, 0);
  }, [quantities]);

  const closeModal = useCallback(() => {
    setShowModal?.(false);
  }, [setShowModal]);

  const openModal = useCallback(() => {
    setShowModal?.(true);
  }, [setShowModal]);

  if (itemCount === 0) return null;

  return (
    <div className="fixed right-0 bottom-0 left-0 z-30 border-vault-gray border-t bg-vault-black/95 backdrop-blur-md">
      {showModal && <OnchainStoreModal closeModal={closeModal} />}
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center justify-between px-4 py-4 lg:px-8">
          <div className="flex flex-col">
            <span className="font-body text-[10px] tracking-[0.2em] text-vault-muted uppercase">
              {itemCount} {itemCount === 1 ? 'item' : 'items'} in bag
            </span>
            <span className="font-body text-xl font-bold text-vault-cream">
              ${totalSum.toLocaleString()}
            </span>
          </div>
          <div className="w-64">
            <MockCheckoutButton onClick={openModal} />
          </div>
        </div>
      </div>
    </div>
  );
}
