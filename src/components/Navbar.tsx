'use client';

import { useCallback, useState } from 'react';
import Link from 'next/link';
import { NAV_LINKS } from 'src/links';
import {
  ConnectWallet,
  Wallet,
  WalletDropdown,
  WalletDropdownDisconnect,
} from '@coinbase/onchainkit/wallet';
import { Address, Avatar, Name, Identity } from '@coinbase/onchainkit/identity';

function VaultLogo() {
  return (
    <Link href="/" className="flex items-center gap-2">
      <div className="flex items-center">
        <span className="font-display text-xl font-bold tracking-[0.3em] text-vault-gold">
          VAULT
        </span>
      </div>
    </Link>
  );
}

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = useCallback(() => {
    setIsMenuOpen((prev) => !prev);
  }, []);

  return (
    <header className="fixed top-0 left-0 z-50 w-full border-vault-gray border-b bg-vault-black/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 lg:px-8">
        <VaultLogo />

        <nav className="hidden items-center gap-8 md:flex">
          <Link
            href={NAV_LINKS.shop}
            className="font-body text-xs font-medium tracking-[0.2em] text-vault-cream/70 uppercase transition-colors hover:text-vault-gold"
          >
            Shop
          </Link>
          <Link
            href={NAV_LINKS.stylist}
            className="font-body text-xs font-medium tracking-[0.2em] text-vault-cream/70 uppercase transition-colors hover:text-vault-gold"
          >
            AI Stylist
          </Link>
          <Link
            href={NAV_LINKS.about}
            className="font-body text-xs font-medium tracking-[0.2em] text-vault-cream/70 uppercase transition-colors hover:text-vault-gold"
          >
            About
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <Wallet>
            <ConnectWallet className="!bg-vault-gold !text-vault-black !font-body !text-xs !font-semibold !tracking-wider !rounded-none !px-5 !py-2 hover:!bg-vault-gold-light !transition-colors">
              <Avatar className="h-5 w-5" />
              <Name />
            </ConnectWallet>
            <WalletDropdown>
              <Identity className="px-4 pt-3 pb-2" hasCopyAddressOnClick={true}>
                <Avatar />
                <Name />
                <Address />
              </Identity>
              <WalletDropdownDisconnect />
            </WalletDropdown>
          </Wallet>

          <button
            type="button"
            className="flex flex-col gap-1.5 p-2 md:hidden"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <span
              className={`block h-px w-5 bg-vault-cream transition-transform ${isMenuOpen ? 'translate-y-[4px] rotate-45' : ''}`}
            />
            <span
              className={`block h-px w-5 bg-vault-cream transition-opacity ${isMenuOpen ? 'opacity-0' : ''}`}
            />
            <span
              className={`block h-px w-5 bg-vault-cream transition-transform ${isMenuOpen ? '-translate-y-[4px] -rotate-45' : ''}`}
            />
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="border-vault-gray border-t bg-vault-black md:hidden">
          <nav className="flex flex-col px-4 py-4">
            <Link
              href={NAV_LINKS.shop}
              className="py-3 font-body text-sm tracking-[0.15em] text-vault-cream/70 uppercase transition-colors hover:text-vault-gold"
              onClick={() => setIsMenuOpen(false)}
            >
              Shop
            </Link>
            <Link
              href={NAV_LINKS.stylist}
              className="py-3 font-body text-sm tracking-[0.15em] text-vault-cream/70 uppercase transition-colors hover:text-vault-gold"
              onClick={() => setIsMenuOpen(false)}
            >
              AI Stylist
            </Link>
            <Link
              href={NAV_LINKS.about}
              className="py-3 font-body text-sm tracking-[0.15em] text-vault-cream/70 uppercase transition-colors hover:text-vault-gold"
              onClick={() => setIsMenuOpen(false)}
            >
              About
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
