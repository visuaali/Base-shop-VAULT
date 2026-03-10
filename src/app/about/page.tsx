import Navbar from 'src/components/Navbar';
import { Banner } from 'src/components/Banner';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-vault-black font-body">
      <Navbar />
      <Banner />
      <main className="mx-auto w-full max-w-3xl px-4 pt-32 pb-24 lg:px-8">
        <div className="mb-12">
          <p className="font-body text-[10px] tracking-[0.3em] text-vault-gold uppercase">
            The Story
          </p>
          <h1 className="mt-4 font-display text-4xl font-bold text-vault-cream">
            About VAULT
          </h1>
        </div>

        <div className="space-y-12">
          <section className="border-vault-gray border-b pb-12">
            <h2 className="mb-4 font-display text-xl font-semibold text-vault-cream">
              Where Rare Pieces Find New Keepers
            </h2>
            <p className="text-sm leading-relaxed text-vault-muted">
              VAULT is a curated luxury resale platform where authenticated
              pre-owned pieces from the world&apos;s most coveted fashion houses
              are given new life. We believe that true luxury transcends
              ownership — it&apos;s about stewardship. Every piece carries
              history, craft, and story. We make it possible to pass that legacy
              forward.
            </p>
          </section>

          <section className="border-vault-gray border-b pb-12">
            <h2 className="mb-4 font-display text-xl font-semibold text-vault-cream">
              Authentication
            </h2>
            <p className="text-sm leading-relaxed text-vault-muted">
              Every piece in VAULT undergoes rigorous authentication. Our expert
              team examines materials, hardware, stitching, serial numbers, and
              provenance documentation before any item is listed. Condition
              grades are assigned objectively: New, Excellent, or Good — with
              detailed descriptions for each.
            </p>
            <div className="mt-6 grid grid-cols-3 gap-4">
              {['Moncler', 'Gucci', 'Louis Vuitton', 'Versace', 'Off-White', 'Balenciaga', 'Prada', 'Burberry', 'Dior'].map((brand) => (
                <span key={brand} className="font-body text-xs text-vault-cream/50">
                  {brand}
                </span>
              ))}
            </div>
          </section>

          <section className="border-vault-gray border-b pb-12">
            <h2 className="mb-4 font-display text-xl font-semibold text-vault-cream">
              Crypto-Native Commerce
            </h2>
            <p className="text-sm leading-relaxed text-vault-muted">
              VAULT is built natively on Base, Coinbase&apos;s Ethereum Layer 2
              network. Every transaction is on-chain — transparent, trustless,
              and borderless. Connect your wallet to browse, add pieces to your
              bag, and complete purchases with USDC or ETH. No credit cards, no
              chargebacks, no borders.
            </p>
          </section>

          <section className="border-vault-gray border-b pb-12">
            <h2 className="mb-4 font-display text-xl font-semibold text-vault-cream">
              AI Style Assistant
            </h2>
            <p className="text-sm leading-relaxed text-vault-muted">
              Our AI Stylist, powered by Claude, helps you navigate the
              collection with personalized recommendations. Describe your style,
              an occasion, or ask for outfit pairings — it will suggest pieces
              from the current catalog that match your vision and elevate your
              wardrobe.
            </p>
            <Link
              href="/stylist"
              className="mt-4 inline-block font-body text-xs tracking-[0.15em] text-vault-gold uppercase transition-colors hover:text-vault-gold-light"
            >
              Try the AI Stylist →
            </Link>
          </section>

          <div className="flex gap-4">
            <Link
              href="/shop"
              className="bg-vault-gold px-6 py-3 font-body text-xs font-semibold tracking-[0.2em] text-vault-black uppercase transition-colors hover:bg-vault-gold-light"
            >
              Explore Collection
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
