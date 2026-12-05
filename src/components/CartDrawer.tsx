import { Flame, Minus, Plus, ShoppingBag, Trash2, Truck, X } from 'lucide-react';
import { FREE_SHIPPING_THRESHOLD } from '../data/products';
import { CartItem } from '../types/store';
import { formatINR } from '../utils/pricing';
import { ResilientImage } from './ResilientImage';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onProceedToCheckout: () => void;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onProceedToCheckout,
}: CartDrawerProps) {
  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));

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
        aria-label="Sacred shopping bag"
        className="relative z-10 w-full max-w-md bg-[#FAF7F2] h-full flex flex-col border-l border-[#B5832D]/30 shadow-2xl"
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#B5832D]/20 flex items-center justify-between">
          <div>
            <h2 className="font-serif-display text-2xl font-semibold text-[#2E1E14]">
              Your Sacred Bag
            </h2>
            <p className="text-xs text-[#634B3B] tabular-nums">
              {items.reduce((sum, i) => sum + i.qty, 0)} items selected
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="w-9 h-9 rounded-lg border border-[#B5832D]/25 flex items-center justify-center text-[#2E1E14] hover:bg-[#F3EDE2] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Free Shipping Progress Bar */}
        <div className="px-6 py-3.5 bg-[#F3EDE2] border-b border-[#B5832D]/20">
          <div className="flex items-center gap-2 text-xs font-medium text-[#2E1E14]">
            <Truck className="w-4 h-4 text-[#C85A17] shrink-0" />
            {remainingForFreeShipping === 0 ? (
              <span>Unlocked: Free Insured Pan-India Delivery</span>
            ) : (
              <span>
                Add{' '}
                <strong className="text-[#C85A17] tabular-nums">
                  {formatINR(remainingForFreeShipping)}
                </strong>{' '}
                more for Free Pan-India Delivery
              </span>
            )}
          </div>
          <div className="mt-2 h-1.5 w-full rounded-full bg-[#E3D8C5] overflow-hidden">
            <div
              className="h-full rounded-full bg-[#C85A17] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Item List */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16">
              <ShoppingBag className="w-10 h-10 text-[#B5832D] mb-3" />
              <p className="font-serif-display text-xl font-semibold text-[#2E1E14]">
                Your bag is empty
              </p>
              <p className="text-sm text-[#634B3B] mt-1 max-w-xs">
                Explore authentic Karungali malas, sandalwood japmalas, and pooja tools.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-5 px-5 py-2.5 rounded-lg bg-[#2E1E14] text-white text-sm font-medium hover:bg-[#432C1E] cursor-pointer"
              >
                Continue Browsing
              </button>
            </div>
          ) : (
            items.map((item) => {
              const variantParts = [
                item.beadSize,
                item.capping ? `${item.capping} Caps` : null,
              ].filter(Boolean);

              return (
                <div
                  key={item.key}
                  className="flex gap-4 pb-4 border-b border-[#B5832D]/15"
                >
                  <div className="w-20 h-20 rounded-lg overflow-hidden bg-[#F3EDE2] border border-[#B5832D]/20 shrink-0">
                    <ResilientImage
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-serif-display text-lg font-semibold text-[#2E1E14] leading-tight truncate">
                        {item.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.key)}
                        aria-label={`Remove ${item.name}`}
                        className="text-[#634B3B] hover:text-[#C85A17] cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    {variantParts.length > 0 && (
                      <p className="text-xs text-[#634B3B] mt-0.5">
                        {variantParts.join(' · ')}
                      </p>
                    )}

                    {item.pranPratishtha && (
                      <p className="text-[11px] text-[#C85A17] font-medium mt-1 inline-flex items-center gap-1">
                        <Flame className="w-3 h-3" />
                        <span>Pran Pratishtha Energization Included</span>
                      </p>
                    )}

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-md border border-[#B5832D]/30 bg-white">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, -1)}
                          aria-label="Decrease item quantity"
                          className="w-7 h-7 flex items-center justify-center text-[#2E1E14] hover:bg-[#F3EDE2] cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-7 text-center text-xs font-semibold tabular-nums">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, 1)}
                          aria-label="Increase item quantity"
                          className="w-7 h-7 flex items-center justify-center text-[#2E1E14] hover:bg-[#F3EDE2] cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="text-sm font-semibold text-[#2E1E14] tabular-nums">
                        {formatINR(item.unitPrice * item.qty)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-[#B5832D]/25 bg-white">
            <div className="flex items-center justify-between text-base font-semibold text-[#2E1E14] mb-1">
              <span>Subtotal</span>
              <span className="tabular-nums text-lg">{formatINR(subtotal)}</span>
            </div>
            <p className="text-xs text-[#634B3B] mb-4">
              {remainingForFreeShipping === 0
                ? 'Eligible for complimentary insured Pan-India delivery.'
                : 'Shipping & payment options calculated at checkout.'}
            </p>
            <button
              type="button"
              onClick={onProceedToCheckout}
              className="w-full py-3.5 rounded-lg bg-[#C85A17] hover:bg-[#A9480E] text-white font-medium text-base transition-colors cursor-pointer"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
