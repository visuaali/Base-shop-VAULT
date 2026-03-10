'use client';

import { notFound } from 'next/navigation';
import { useParams } from 'next/navigation';
import { products } from 'src/data/products';
import Navbar from 'src/components/Navbar';
import { Banner } from 'src/components/Banner';
import { OnchainStoreProvider, useOnchainStoreContext } from 'src/components/OnchainStoreProvider';
import Link from 'next/link';
import type { Quantities } from 'src/types';
import { useCallback, useMemo } from 'react';

function ConditionBadge({ condition }: { condition: 'new' | 'excellent' | 'good' }) {
  const map = {
    new: { label: 'New', classes: 'bg-emerald-900/50 text-emerald-300 border-emerald-800' },
    excellent: { label: 'Excellent', classes: 'bg-blue-900/50 text-blue-300 border-blue-800' },
    good: { label: 'Good', classes: 'bg-amber-900/50 text-amber-300 border-amber-800' },
  };
  const { label, classes } = map[condition];
  return (
    <span className={`inline-block rounded-sm border px-3 py-1 font-body text-xs uppercase tracking-wider ${classes}`}>
      {label}
    </span>
  );
}

function AddToBagButton({ productId }: { productId: string }) {
  const { quantities, setQuantities } = useOnchainStoreContext();

  const qty = useMemo(() => quantities[productId] || 0, [quantities, productId]);

  const increment = useCallback(() => {
    setQuantities((prev: Quantities) => ({ ...prev, [productId]: qty + 1 }));
  }, [qty, productId, setQuantities]);

  const decrement = useCallback(() => {
    const next = Math.max(0, qty - 1);
    setQuantities((prev: Quantities) => ({ ...prev, [productId]: next }));
  }, [qty, productId, setQuantities]);

  return (
    <div className="flex flex-col gap-3">
      {qty > 0 && (
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={decrement}
            className="flex h-10 w-10 items-center justify-center border border-vault-gray text-vault-muted hover:border-vault-gold/50 hover:text-vault-cream"
          >
            −
          </button>
          <span className="w-8 text-center font-body text-sm text-vault-cream">{qty}</span>
          <button
            type="button"
            onClick={increment}
            className="flex h-10 w-10 items-center justify-center border border-vault-gray text-vault-muted hover:border-vault-gold/50 hover:text-vault-cream"
          >
            +
          </button>
        </div>
      )}
      <button
        type="button"
        onClick={increment}
        className="w-full bg-vault-gold px-8 py-4 font-body text-xs font-semibold tracking-[0.2em] text-vault-black uppercase transition-colors hover:bg-vault-gold-light"
      >
        {qty > 0 ? 'Add Another' : 'Add to Bag'}
      </button>
    </div>
  );
}

function ProductDetailContent({ id }: { id: string }) {
  const product = products.find((p) => p.id === id);

  if (!product) {
    notFound();
  }

  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  return (
    <div className="mx-auto w-full max-w-7xl px-4 pt-32 pb-24 lg:px-8">
      <nav className="mb-8 flex items-center gap-2 font-body text-[10px] tracking-wider text-vault-muted uppercase">
        <Link href="/" className="hover:text-vault-cream">Home</Link>
        <span>/</span>
        <Link href="/shop" className="hover:text-vault-cream">Shop</Link>
        <span>/</span>
        <span className="text-vault-cream">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
        <div
          className="flex aspect-[3/4] w-full items-center justify-center rounded-sm"
          style={{
            background: `linear-gradient(135deg, ${product.color}22, ${product.color}44)`,
            border: `1px solid ${product.color}33`,
          }}
        >
          <div className="flex flex-col items-center gap-4 px-8 text-center">
            <span className="font-display text-4xl font-semibold text-vault-cream/50">
              {product.brand}
            </span>
            <span className="text-xs tracking-widest text-vault-cream/30 uppercase">
              {product.name}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div>
            <p className="font-body text-[10px] font-medium tracking-[0.3em] text-vault-gold uppercase">
              {product.brand}
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold text-vault-cream">
              {product.name}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <ConditionBadge condition={product.condition} />
            <span className="font-body text-xs tracking-wider text-vault-muted uppercase">
              {product.category}
            </span>
          </div>

          <div className="flex items-baseline gap-4">
            <span className="font-display text-3xl font-bold text-vault-cream">
              ${product.price.toLocaleString()}
            </span>
            <span className="text-sm text-vault-muted line-through">
              ${product.originalPrice.toLocaleString()}
            </span>
            <span className="rounded-sm bg-vault-gold/10 px-2 py-0.5 font-body text-xs text-vault-gold">
              {discount}% off
            </span>
          </div>

          <div className="border-vault-gray border-t pt-6">
            <p className="font-body text-sm leading-relaxed text-vault-muted">
              {product.description}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 border-vault-gray border-t pt-6">
            <div>
              <p className="font-body text-[10px] tracking-wider text-vault-muted uppercase">Size</p>
              <p className="mt-1 font-body text-sm text-vault-cream">{product.size}</p>
            </div>
            <div>
              <p className="font-body text-[10px] tracking-wider text-vault-muted uppercase">Condition</p>
              <p className="mt-1 font-body text-sm capitalize text-vault-cream">{product.condition}</p>
            </div>
          </div>

          <div className="border-vault-gray border-t pt-6">
            <AddToBagButton productId={product.id} />
          </div>

          <p className="font-body text-[10px] leading-relaxed text-vault-muted">
            Payments processed on-chain via Base network. Connect your wallet to complete purchase.
          </p>
        </div>
      </div>

      <div className="mt-16">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-display text-xl font-semibold text-vault-cream">
            Similar Pieces
          </h2>
          <Link href="/shop" className="font-body text-xs tracking-wider text-vault-gold uppercase hover:text-vault-gold-light">
            View All
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {products
            .filter((p) => p.id !== product.id && p.category === product.category)
            .slice(0, 4)
            .map((p) => (
              <Link
                key={p.id}
                href={`/product/${p.id}`}
                className="group flex flex-col gap-2"
              >
                <div
                  className="flex aspect-[3/4] w-full items-center justify-center rounded-sm"
                  style={{
                    background: `linear-gradient(135deg, ${p.color}22, ${p.color}44)`,
                    border: `1px solid ${p.color}33`,
                  }}
                >
                  <span className="font-display text-sm text-vault-cream/40">{p.brand}</span>
                </div>
                <p className="text-[10px] tracking-wider text-vault-gold uppercase">{p.brand}</p>
                <p className="truncate font-body text-sm text-vault-cream/80 group-hover:text-vault-cream">{p.name}</p>
                <p className="font-body text-sm font-semibold text-vault-cream">${p.price}</p>
              </Link>
            ))}
        </div>
      </div>
    </div>
  );
}

export default function ProductPage() {
  const params = useParams();
  const id = params.id as string;

  return (
    <OnchainStoreProvider>
      <div className="flex min-h-screen flex-col bg-vault-black font-body">
        <Navbar />
        <Banner />
        <main>
          <ProductDetailContent id={id} />
        </main>
      </div>
    </OnchainStoreProvider>
  );
}
