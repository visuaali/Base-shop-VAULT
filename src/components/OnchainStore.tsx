'use client';

import { useState } from 'react';
import { Banner } from './Banner';
import Navbar from './Navbar';
import OnchainStoreCart from './OnchainStoreCart';
import OnchainStoreItems from './OnchainStoreItems';
import { OnchainStoreProvider } from './OnchainStoreProvider';
import CategoryFilter from './CategoryFilter';

export default function OnchainStore() {
  const [showModal, setShowModal] = useState(false);

  return (
    <OnchainStoreProvider>
      <div className="relative flex min-h-screen flex-col bg-vault-black font-body">
        <Navbar />
        <Banner />
        <main className="mx-auto w-full max-w-7xl grow px-4 pt-28 pb-24 lg:px-8">
          <div className="mb-8">
            <h1 className="font-display text-3xl font-bold text-vault-cream md:text-4xl">
              The Collection
            </h1>
            <p className="mt-2 text-sm text-vault-muted">
              Authenticated luxury pieces, curated for the discerning collector
            </p>
          </div>
          <div className="flex flex-col gap-8 lg:flex-row">
            <aside className="w-full shrink-0 lg:w-56">
              <CategoryFilter />
            </aside>
            <div className="grow">
              <OnchainStoreItems />
            </div>
          </div>
          <OnchainStoreCart showModal={showModal} setShowModal={setShowModal} />
        </main>
      </div>
    </OnchainStoreProvider>
  );
}
