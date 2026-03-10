import type { Product } from 'src/types';
import Link from 'next/link';
import QuantityInput from './QuantityInput';

function ConditionBadge({ condition }: { condition: Product['condition'] }) {
  const colors = {
    new: 'bg-emerald-900/50 text-emerald-300 border-emerald-800',
    excellent: 'bg-blue-900/50 text-blue-300 border-blue-800',
    good: 'bg-amber-900/50 text-amber-300 border-amber-800',
  };
  return (
    <span
      className={`inline-block rounded-sm border px-2 py-0.5 font-body text-[10px] uppercase tracking-wider ${colors[condition]}`}
    >
      {condition}
    </span>
  );
}

function ProductImage({ color, brand, name }: { color: string; brand: string; name: string }) {
  return (
    <div
      className="flex aspect-[3/4] w-full items-center justify-center rounded-sm"
      style={{
        background: `linear-gradient(135deg, ${color}22, ${color}44)`,
        border: `1px solid ${color}33`,
      }}
    >
      <div className="flex flex-col items-center gap-2 px-4 text-center">
        <span className="font-display text-lg font-semibold text-vault-cream/60">
          {brand}
        </span>
        <span className="text-[10px] tracking-wider text-vault-cream/40 uppercase">
          {name}
        </span>
      </div>
    </div>
  );
}

export default function OnchainStoreItem({
  id,
  name,
  brand,
  category,
  condition,
  size,
  price,
  originalPrice,
  color,
}: Product) {
  return (
    <div className="group flex flex-col rounded-sm border border-vault-gray bg-vault-charcoal p-3 transition-all hover:border-vault-gold/30">
      <Link href={`/product/${id}`}>
        <ProductImage color={color} brand={brand} name={name} />
      </Link>

      <div className="mt-3 flex flex-col gap-2">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[10px] font-medium tracking-[0.15em] text-vault-gold uppercase">
              {brand}
            </p>
            <Link href={`/product/${id}`}>
              <h3 className="mt-0.5 truncate font-body text-sm font-medium text-vault-cream transition-colors group-hover:text-vault-gold">
                {name}
              </h3>
            </Link>
          </div>
          <ConditionBadge condition={condition} />
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[10px] text-vault-muted uppercase">{category}</span>
          <span className="text-vault-gray">|</span>
          <span className="text-[10px] text-vault-muted">{size}</span>
        </div>

        <div className="flex items-center justify-between border-vault-gray border-t pt-2">
          <div className="flex items-baseline gap-2">
            <span className="font-body text-base font-semibold text-vault-cream">
              ${price}
            </span>
            <span className="text-xs text-vault-muted line-through">
              ${originalPrice}
            </span>
          </div>
          <QuantityInput productId={id} />
        </div>
      </div>
    </div>
  );
}
