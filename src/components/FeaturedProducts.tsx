'use client';

import Link from 'next/link';
import { products } from '../data/products';

export default function FeaturedProducts() {
  const featured = products.slice(0, 4);

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
      <div className="mb-10 flex items-end justify-between">
        <div>
          <p className="font-body text-[10px] tracking-[0.3em] text-vault-gold uppercase">
            Just Arrived
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-vault-cream">
            Featured Pieces
          </h2>
        </div>
        <Link
          href="/shop"
          className="font-body text-xs tracking-[0.15em] text-vault-gold uppercase transition-colors hover:text-vault-gold-light"
        >
          View All
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 xs:grid-cols-2 lg:grid-cols-4">
        {featured.map((product) => (
          <Link
            key={product.id}
            href={`/product/${product.id}`}
            className="group flex flex-col rounded-sm border border-vault-gray bg-vault-charcoal p-3 transition-all hover:border-vault-gold/30"
          >
            <div
              className="flex aspect-[3/4] w-full items-center justify-center rounded-sm"
              style={{
                background: `linear-gradient(135deg, ${product.color}22, ${product.color}44)`,
                border: `1px solid ${product.color}33`,
              }}
            >
              <div className="flex flex-col items-center gap-2 px-4 text-center">
                <span className="font-display text-lg font-semibold text-vault-cream/60">
                  {product.brand}
                </span>
                <span className="text-[10px] tracking-wider text-vault-cream/40 uppercase">
                  {product.name}
                </span>
              </div>
            </div>
            <div className="mt-3">
              <p className="text-[10px] tracking-wider text-vault-gold uppercase">
                {product.brand}
              </p>
              <h3 className="mt-1 truncate font-body text-sm text-vault-cream transition-colors group-hover:text-vault-gold">
                {product.name}
              </h3>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="font-body text-base font-semibold text-vault-cream">
                  ${product.price}
                </span>
                <span className="text-xs text-vault-muted line-through">
                  ${product.originalPrice}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
