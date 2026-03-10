'use client';

import Link from 'next/link';
import { brands } from '../data/products';

export default function HeroSection() {
  return (
    <section className="relative flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <div className="absolute inset-0 bg-gradient-to-b from-vault-gold/5 via-transparent to-transparent" />

      <div className="relative z-10 max-w-3xl animate-fade-in">
        <p className="mb-4 font-body text-[10px] font-medium tracking-[0.5em] text-vault-gold uppercase">
          Authenticated Luxury Resale
        </p>
        <h1 className="font-display text-5xl font-bold leading-tight text-vault-cream md:text-7xl">
          VAULT
        </h1>
        <p className="mt-4 font-display text-xl text-vault-cream/60 italic md:text-2xl">
          Where rare pieces find new keepers
        </p>
        <p className="mx-auto mt-6 max-w-lg font-body text-sm leading-relaxed text-vault-muted">
          Curated pre-owned luxury fashion from the world&apos;s most coveted
          houses. Every piece authenticated. Every transaction on-chain.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/shop"
            className="bg-vault-gold px-8 py-3 font-body text-xs font-semibold tracking-[0.2em] text-vault-black uppercase transition-colors hover:bg-vault-gold-light"
          >
            Explore Collection
          </Link>
          <Link
            href="/stylist"
            className="border border-vault-gold/40 px-8 py-3 font-body text-xs font-semibold tracking-[0.2em] text-vault-gold uppercase transition-colors hover:border-vault-gold hover:bg-vault-gold/10"
          >
            AI Stylist
          </Link>
        </div>
      </div>

      <div className="mt-20 w-full max-w-4xl animate-slide-up">
        <p className="mb-6 font-body text-[10px] tracking-[0.3em] text-vault-muted uppercase">
          Featured Houses
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {brands.map((brand) => (
            <span
              key={brand}
              className="font-display text-sm text-vault-cream/30 transition-colors hover:text-vault-gold"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
