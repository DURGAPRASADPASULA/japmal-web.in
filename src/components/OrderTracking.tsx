import { User } from 'firebase/auth';
import {
  CheckCircle2,
  Clock,
  Flame,
  MapPin,
  Package,
  Search,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  StoredOrderRecord,
  fetchOrderByTrackingNumber,
  normalizeTrackingNumber,
} from '../services/firestoreService';
import { formatINR } from '../utils/pricing';
import { GoogleSignInButton } from './GoogleSignInButton';

interface OrderTrackingProps {
  user: User | null;
  orders: StoredOrderRecord[];
  selectedTrackingNumber?: string | null;
  onSignIn?: () => Promise<void>;
  isSigningIn?: boolean;
}

type StageState = 'completed' | 'current' | 'upcoming';

interface TrackingMilestone {
  id: string;
  title: string;
  subtitle: string;
  detail: string;
  state: StageState;
  icon: typeof CheckCircle2;
}

function formatDateRangeWindow(createdAtMs: number): string {
  const start = new Date(createdAtMs + 3 * 24 * 60 * 60 * 1000);
  const end = new Date(createdAtMs + 5 * 24 * 60 * 60 * 1000);
  const fmt = (d: Date) =>
    d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' });
  const year = end.toLocaleDateString('en-IN', { year: 'numeric' });
  return `${fmt(start)} – ${fmt(end)} ${year}`;
}

function buildMilestones(order: StoredOrderRecord): {
  milestones: TrackingMilestone[];
  headlineStatus: string;
  waybillId: string;
  etaWindow: string;
} {
  const elapsedHours = Math.max(0, (Date.now() - order.createdAtMs) / 3600000);
  const digits = order.orderNumber.replace(/[^0-9]/g, '') || '1000';
  const waybillId = `VML-${digits}IN`;
  const etaWindow = formatDateRangeWindow(order.createdAtMs);

  const prepDone = elapsedHours >= 6;
  const dispatchDone = elapsedHours >= 30;
  const delivered = elapsedHours >= 96;

  const prepState: StageState = prepDone ? 'completed' : 'current';
  const dispatchState: StageState = dispatchDone
    ? 'completed'
    : prepDone
    ? 'current'
    : 'upcoming';
  const deliveryState: StageState = delivered
    ? 'completed'
    : dispatchDone
    ? 'current'
    : 'upcoming';

  const headlineStatus = delivered
    ? 'Delivered Safely'
    : dispatchDone
    ? 'In Transit via Insured Courier'
    : prepDone
    ? 'Ready for Insured Dispatch'
    : order.hasEnergization
    ? 'Pran Pratishtha in Progress'
    : 'Order Confirmed & Packing';

  const milestones: TrackingMilestone[] = [
    {
      id: 'confirmed',
      title: 'Order Confirmed & Verified',
      subtitle: `${order.createdAtText} · ${order.paymentMethod}`,
      detail: `Received sacred order #${order.orderNumber} for ${order.itemCount} item${
        order.itemCount === 1 ? '' : 's'
      } (${formatINR(order.total)}).`,
      state: 'completed',
      icon: CheckCircle2,
    },
    {
      id: 'preparation',
      title: order.hasEnergization
        ? 'Kashi Pran Pratishtha Sankalpa'
        : 'Lab Verification & Tamper-Proof Sealing',
      subtitle: prepDone
        ? 'Completed at Varanasi Kendra'
        : order.hasEnergization
        ? 'Scheduled within 24 hours in Kashi'
        : 'Quality & density check underway',
      detail: order.hasEnergization
        ? 'Vedic mantra energization performed by Kashi pandits prior to dispatch.'
        : 'Botanical authenticity certificate paired and sealed in moisture-safe wrap.',
      state: prepState,
      icon: order.hasEnergization ? Flame : ShieldCheck,
    },
    {
      id: 'dispatch',
      title: 'Insured Pan-India Dispatch',
      subtitle: `Air Waybill: ${waybillId}`,
      detail: dispatchDone
        ? `Dispatched from Varanasi Hub toward ${order.city}, ${order.state}.`
        : 'Will hand over to insured courier once sacred sealing finishes.',
      state: dispatchState,
      icon: Truck,
    },
    {
      id: 'delivery',
      title: `Doorstep Delivery to ${order.city}`,
      subtitle: delivered
        ? `Delivered to PIN ${order.pincode}`
        : `Estimated Arrival: ${etaWindow}`,
      detail: `Destination: ${order.recipientName}, ${order.city}, ${order.state} — ${order.pincode}.`,
      state: deliveryState,
      icon: MapPin,
    },
  ];

  return { milestones, headlineStatus, waybillId, etaWindow };
}

export function OrderTracking({
  user,
  orders,
  selectedTrackingNumber,
  onSignIn,
  isSigningIn = false,
}: OrderTrackingProps) {
  const [trackingInput, setTrackingInput] = useState(
    selectedTrackingNumber || orders[0]?.orderNumber || ''
  );
  const [searchedNumber, setSearchedNumber] = useState<string | null>(null);
  const [trackedOrder, setTrackedOrder] = useState<StoredOrderRecord | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const performLookup = useCallback(
    async (rawCode: string) => {
      if (!user) return;
      const cleaned = normalizeTrackingNumber(rawCode);
      setTrackingInput(cleaned);
      setErrorMsg(null);
      setLoading(true);
      setSearchedNumber(cleaned);
      try {
        const result = await fetchOrderByTrackingNumber(user.uid, cleaned);
        setTrackedOrder(result);
      } catch (err) {
        setTrackedOrder(null);
        setErrorMsg(
          err instanceof Error
            ? err.message
            : 'Unable to fetch order status right now.'
        );
      } finally {
        setLoading(false);
      }
    },
    [user]
  );

  useEffect(() => {
    if (user && selectedTrackingNumber) {
      void performLookup(selectedTrackingNumber);
    }
  }, [user, selectedTrackingNumber, performLookup]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void performLookup(trackingInput);
  };

  const timeline = useMemo(
    () => (trackedOrder ? buildMilestones(trackedOrder) : null),
    [trackedOrder]
  );

  return (
    <section
      aria-label="Sacred Order Tracking"
      className="rounded-xl bg-[#F3EDE2] border border-[#B5832D]/30 p-5 space-y-4"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <p className="text-[11px] uppercase tracking-[0.14em] text-[#C85A17] font-semibold">
            Post-Purchase Transparency
          </p>
          <h3 className="font-serif-display text-xl font-semibold text-[#2E1E14]">
            Track a Sacred Order
          </h3>
        </div>
        {trackedOrder && timeline && (
          <span className="text-xs font-medium text-[#2E7D32]">
            {timeline.headlineStatus}
          </span>
        )}
      </div>

      {!user ? (
        <div className="rounded-lg bg-white border border-[#B5832D]/25 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs text-[#634B3B] leading-relaxed">
            Sign in with your Google account to look up live energization and dispatch status
            for any Vanamala order number (e.g. <span className="font-mono-tabular font-semibold text-[#2E1E14]">VM-4821</span>).
          </p>
          {onSignIn && (
            <div className="shrink-0">
              <GoogleSignInButton
                onClick={() => void onSignIn()}
                disabled={isSigningIn}
                label={isSigningIn ? 'Signing in...' : 'Sign in to Track'}
              />
            </div>
          )}
        </div>
      ) : (
        <>
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2.5">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#634B3B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={trackingInput}
                onChange={(e) => setTrackingInput(e.target.value)}
                placeholder="Enter order number (e.g. VM-4821)"
                aria-label="Order tracking number"
                className="w-full h-10 pl-9 pr-3 text-sm font-mono-tabular uppercase rounded-lg bg-white border border-[#B5832D]/35 text-[#2E1E14] placeholder:normal-case placeholder:font-sans focus:outline-none focus:border-[#C85A17]"
              />
            </div>
            <button
              type="submit"
              disabled={loading || !trackingInput.trim()}
              className="h-10 px-4 rounded-lg bg-[#C85A17] hover:bg-[#A9480E] disabled:opacity-55 text-white text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors"
            >
              {loading ? 'Checking...' : 'Track Order'}
            </button>
          </form>

          {orders.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-[#634B3B]">Recent orders:</span>
              {orders.slice(0, 4).map((ord) => {
                const isSelected = trackedOrder?.orderNumber === ord.orderNumber;
                return (
                  <button
                    key={ord.id}
                    type="button"
                    onClick={() => void performLookup(ord.orderNumber)}
                    className={`px-2.5 py-1 rounded-md border font-mono-tabular transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#2E1E14] text-[#FAF7F2] border-[#2E1E14]'
                        : 'bg-white text-[#2E1E14] border-[#B5832D]/30 hover:border-[#C85A17]'
                    }`}
                  >
                    #{ord.orderNumber}
                  </button>
                );
              })}
            </div>
          )}

          {errorMsg && (
            <div
              role="alert"
              className="p-3 rounded-lg bg-[#C85A17]/10 border border-[#C85A17]/40 text-xs text-[#9A3D08]"
            >
              {errorMsg}
            </div>
          )}

          {!loading && !errorMsg && searchedNumber && !trackedOrder && (
            <div className="rounded-lg bg-white border border-[#B5832D]/25 p-4 text-xs text-[#634B3B]">
              No sacred order matching{' '}
              <strong className="font-mono-tabular text-[#2E1E14]">
                #{searchedNumber}
              </strong>{' '}
              was found under your signed-in account. Double-check the{' '}
              <span className="font-mono-tabular">VM-XXXX</span> code from your order
              confirmation.
            </div>
          )}

          {trackedOrder && timeline && (
            <div className="rounded-xl bg-white border border-[#B5832D]/25 p-4 sm:p-5 space-y-5">
              {/* Summary Bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#B5832D]/20">
                <div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#2E1E14]">
                    <Package className="w-4 h-4 text-[#C85A17]" />
                    <span className="font-mono-tabular">
                      #{trackedOrder.orderNumber}
                    </span>
                    <span className="text-[#634B3B] font-normal">·</span>
                    <span className="tabular-nums">
                      {formatINR(trackedOrder.total)}
                    </span>
                  </div>
                  <p className="text-xs text-[#634B3B] mt-1">
                    Placed {trackedOrder.createdAtText} · Waybill{' '}
                    <span className="font-mono-tabular text-[#2E1E14]">
                      {timeline.waybillId}
                    </span>
                  </p>
                </div>

                <div className="text-left sm:text-right">
                  <p className="text-[11px] uppercase tracking-wider text-[#634B3B]">
                    Expected Delivery
                  </p>
                  <p className="text-xs font-semibold text-[#2E1E14] tabular-nums mt-0.5">
                    {timeline.etaWindow}
                  </p>
                </div>
              </div>

              {/* 4-Stage Fulfillment Timeline */}
              <ol className="space-y-4">
                {timeline.milestones.map((step, idx) => {
                  const Icon = step.icon;
                  const isLast = idx === timeline.milestones.length - 1;
                  return (
                    <li key={step.id} className="relative flex gap-3.5">
                      {!isLast && (
                        <span
                          aria-hidden="true"
                          className={`absolute left-[15px] top-8 bottom-[-16px] w-px ${
                            step.state === 'completed'
                              ? 'bg-[#2E7D32]/40'
                              : 'bg-[#B5832D]/25'
                          }`}
                        />
                      )}

                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border ${
                          step.state === 'completed'
                            ? 'bg-[#2E7D32]/12 border-[#2E7D32]/40 text-[#2E7D32]'
                            : step.state === 'current'
                            ? 'bg-[#C85A17]/12 border-[#C85A17]/50 text-[#C85A17]'
                            : 'bg-[#FAF7F2] border-[#B5832D]/25 text-[#634B3B]'
                        }`}
                      >
                        {step.state === 'upcoming' ? (
                          <Clock className="w-4 h-4" />
                        ) : (
                          <Icon className="w-4 h-4" />
                        )}
                      </div>

                      <div className="flex-1 min-w-0 pb-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <p
                            className={`text-sm font-semibold ${
                              step.state === 'upcoming'
                                ? 'text-[#634B3B]'
                                : 'text-[#2E1E14]'
                            }`}
                          >
                            {step.title}
                          </p>
                          <span className="text-[11px] font-medium text-[#634B3B] tabular-nums">
                            {step.subtitle}
                          </span>
                        </div>
                        <p className="text-xs text-[#634B3B] mt-0.5 leading-relaxed">
                          {step.detail}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>

              {/* Contents & Destination */}
              <div className="pt-4 border-t border-[#B5832D]/20 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <p className="uppercase tracking-wider text-[11px] font-semibold text-[#634B3B] mb-1.5">
                    Sacred Contents
                  </p>
                  <ul className="space-y-1 text-[#2E1E14]">
                    {trackedOrder.itemLines.map((line, i) => (
                      <li key={i}>{line}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="uppercase tracking-wider text-[11px] font-semibold text-[#634B3B] mb-1.5">
                    Shipping Destination
                  </p>
                  <p className="font-medium text-[#2E1E14]">
                    {trackedOrder.recipientName}
                  </p>
                  {trackedOrder.street && (
                    <p className="text-[#634B3B] mt-0.5">{trackedOrder.street}</p>
                  )}
                  <p className="text-[#634B3B] tabular-nums">
                    {trackedOrder.city}, {trackedOrder.state} — {trackedOrder.pincode}
                  </p>
                  <p className="text-[#634B3B] mt-0.5">
                    Payment: {trackedOrder.paymentMethod}
                  </p>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </section>
  );
}
