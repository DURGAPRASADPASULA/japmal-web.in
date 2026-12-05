import { Heart, ShoppingBag, Trash2, X } from 'lucide-react';
import { Product } from '../types/store';
import { formatINR } from '../utils/pricing';
import { ResilientImage } from './ResilientImage';

interface WishlistDrawerProps {
  open: boolean;
  products: Product[];
  onClose: () => void;
  onRemove: (productId: string) => void;
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

export function WishlistDrawer({
  open,
  products,
  onClose,
  onRemove,
  onSelectProduct,
  onQuickAdd,
}: WishlistDrawerProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-[#1A110C]/50 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Saved sacred wishlist"
        className="relative z-10 w-full max-w-md bg-[#FAF7F2] h-full flex flex-col border-l border-[#B5832D]/30 shadow-2xl"
      >
        <div className="px-6 py-4 border-b border-[#B5832D]/20 flex items-center justify-between">
          <div>
            <h2 className="font-serif-display text-2xl font-semibold text-[#2E1E14]">
              Saved Wishlist
            </h2>
            <p className="text-xs text-[#634B3B] tabular-nums">
              {products.length} {products.length === 1 ? 'item' : 'items'} saved
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close wishlist"
            className="w-9 h-9 rounded-lg border border-[#B5832D]/25 flex items-center justify-center text-[#2E1E14] hover:bg-[#F3EDE2] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {products.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16">
              <Heart className="w-10 h-10 text-[#B5832D] mb-3" />
              <p className="font-serif-display text-xl font-semibold text-[#2E1E14]">
                No saved items yet
              </p>
              <p className="text-sm text-[#634B3B] mt-1 max-w-xs">
                Tap the heart icon on any Karungali mala or Japmala to save it for later.
              </p>
            </div>
          ) : (
            products.map((product) => (
              <div
                key={product.id}
                className="flex gap-4 pb-4 border-b border-[#B5832D]/15"
              >
                <button
                  type="button"
                  onClick={() => {
                    onSelectProduct(product);
                    onClose();
                  }}
                  className="w-20 h-20 rounded-lg overflow-hidden bg-[#F3EDE2] border border-[#B5832D]/20 shrink-0 cursor-pointer"
                >
                  <ResilientImage
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </button>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        onSelectProduct(product);
                        onClose();
                      }}
                      className="text-left font-serif-display text-lg font-semibold text-[#2E1E14] hover:text-[#C85A17] leading-tight truncate cursor-pointer"
                    >
                      {product.name}
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemove(product.id)}
                      aria-label={`Remove ${product.name} from wishlist`}
                      className="text-[#634B3B] hover:text-[#C85A17] cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-xs text-[#634B3B] mt-0.5">{product.category}</p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-sm font-semibold text-[#2E1E14] tabular-nums">
                      {formatINR(product.basePrice)}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        onQuickAdd(product);
                        onClose();
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#C85A17] hover:bg-[#A9480E] text-white text-xs font-medium cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Add to Bag</span>
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </aside>
    </div>
  );
}
