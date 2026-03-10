'use client';

import Navbar from 'src/components/Navbar';
import { Banner } from 'src/components/Banner';
import HeroSection from 'src/components/HeroSection';
import FeaturedProducts from 'src/components/FeaturedProducts';
import Link from 'next/link';

export default function Page() {
  return (
    <div className="relative flex min-h-screen flex-col bg-vault-black font-body">
      <Navbar />
      <Banner />
      <main className="pt-24">
        <HeroSection />
        <FeaturedProducts />

        <section className="border-vault-gray border-t bg-vault-charcoal/50 py-20">
          <div className="mx-auto max-w-3xl px-4 text-center">
            <p className="font-body text-[10px] tracking-[0.3em] text-vault-gold uppercase">
              Crypto-Native Commerce
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold text-vault-cream">
              Built on Base
            </h2>
            <p className="mt-4 font-body text-sm leading-relaxed text-vault-muted">
              Every transaction is processed on-chain via Base network. Connect
              your wallet, pay with crypto, and own authenticated luxury with
              full transaction transparency.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-12">
              <div className="flex flex-col items-center">
                <span className="font-display text-2xl font-bold text-vault-gold">
                  100%
                </span>
                <span className="mt-1 text-[10px] tracking-wider text-vault-muted uppercase">
                  Authenticated
                </span>
              </div>
              <div className="flex flex-col items-center">
                <span className="font-display text-2xl font-bold text-vault-gold">
                  On-Chain
                </span>
                <span className="mt-1 text-[10px] tracking-wider text-vault-muted uppercase">
                  Payments
                </span>
              </div>
              <div className="flex flex-col items-center">
                <span className="font-display text-2xl font-bold text-vault-gold">
                  AI
                </span>
                <span className="mt-1 text-[10px] tracking-wider text-vault-muted uppercase">
                  Style Helper
                </span>
              </div>
            </div>
            <Link
              href="/about"
              className="mt-8 inline-block font-body text-xs tracking-[0.15em] text-vault-gold underline underline-offset-4 uppercase transition-colors hover:text-vault-gold-light"
            >
              Learn More
            </Link>
          </div>
        </section>

        <footer className="border-vault-gray border-t py-8">
          <div className="mx-auto max-w-7xl px-4 text-center">
            <span className="font-display text-sm tracking-[0.3em] text-vault-gold">
              VAULT
            </span>
            <p className="mt-2 text-[10px] text-vault-muted">
              Luxury resale, reimagined for the on-chain era.
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}
