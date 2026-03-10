import type { MockCheckoutButtonReact } from 'src/types';

export function MockCheckoutButton({ onClick }: MockCheckoutButtonReact) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full bg-vault-gold px-6 py-3 font-body text-xs font-semibold tracking-[0.2em] text-vault-black uppercase transition-colors hover:bg-vault-gold-light"
    >
      Checkout with Crypto
    </button>
  );
}
