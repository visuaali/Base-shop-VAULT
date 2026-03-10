import OnchainStoreItem from './OnchainStoreItem';
import { useOnchainStoreContext } from './OnchainStoreProvider';

export default function OnchainStoreItems() {
  const { filteredProducts } = useOnchainStoreContext();

  if (filteredProducts.length === 0) {
    return (
      <div className="flex min-h-[300px] items-center justify-center">
        <p className="text-vault-muted font-body text-sm">
          No pieces found matching your criteria.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 xs:grid-cols-2 lg:grid-cols-3">
      {filteredProducts.map((item) => (
        <OnchainStoreItem {...item} key={item.id} />
      ))}
    </div>
  );
}
