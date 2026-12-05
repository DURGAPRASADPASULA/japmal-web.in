import {
  ArrowLeft,
  Banknote,
  Building2,
  CheckCircle2,
  CreditCard,
  Flame,
  ShieldCheck,
  Smartphone,
  Upload,
} from 'lucide-react';
import { useState } from 'react';
import { FREE_SHIPPING_THRESHOLD, STANDARD_SHIPPING_FEE } from '../data/products';
import { saveSacredDocumentToDrive } from '../services/googleDriveService';
import {
  CartItem,
  OrderConfirmation,
  PaymentMethod,
  ShippingAddress,
} from '../types/store';
import { formatINR } from '../utils/pricing';
import { ResilientImage } from './ResilientImage';

interface CheckoutPageProps {
  items: CartItem[];
  onBackToShop: () => void;
  onOrderComplete: (confirmation: OrderConfirmation) => void;
  accessToken: string | null;
  onOpenVault: () => void;
}

const PAYMENT_OPTIONS: {
  id: PaymentMethod;
  label: string;
  description: string;
  icon: typeof Smartphone;
}[] = [
  {
    id: 'UPI',
    label: 'UPI (GPay, PhonePe, Paytm, BHIM)',
    description: 'Instant zero-fee verification via UPI ID or QR',
    icon: Smartphone,
  },
  {
    id: 'Cards',
    label: 'Credit / Debit Cards',
    description: 'Visa, Mastercard, RuPay & Maestro',
    icon: CreditCard,
  },
  {
    id: 'Net Banking',
    label: 'Net Banking',
    description: 'SBI, HDFC, ICICI, Axis & 40+ Indian banks',
    icon: Building2,
  },
  {
    id: 'Cash on Delivery',
    label: 'Cash on Delivery (COD)',
    description: 'Pay in cash or UPI at your doorstep across India',
    icon: Banknote,
  },
];

export function CheckoutPage({
  items,
  onBackToShop,
  onOrderComplete,
  accessToken,
  onOpenVault,
}: CheckoutPageProps) {
  const [address, setAddress] = useState<ShippingAddress>({
    fullName: '',
    phone: '',
    email: '',
    street: '',
    landmark: '',
    city: '',
    state: '',
    pincode: '',
  });
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('UPI');
  const [upiId, setUpiId] = useState('');
  const [bankName, setBankName] = useState('State Bank of India');
  const [confirmation, setConfirmation] = useState<OrderConfirmation | null>(null);
  const [formError, setFormError] = useState('');
  const [savingReceipt, setSavingReceipt] = useState(false);
  const [receiptSavedMsg, setReceiptSavedMsg] = useState<string | null>(null);

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
  const shippingFee = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : STANDARD_SHIPPING_FEE;
  const total = subtotal + shippingFee;
  const hasEnergization = items.some((i) => i.pranPratishtha);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !address.fullName.trim() ||
      !address.phone.trim() ||
      !address.street.trim() ||
      !address.city.trim() ||
      !address.state.trim() ||
      !/^\d{6}$/.test(address.pincode.trim())
    ) {
      setFormError('Please complete all required shipping fields including a valid 6-digit PIN code.');
      return;
    }

    setFormError('');
    const orderNumber = `VM-${Math.floor(1000 + Math.random() * 9000)}`;
    const result: OrderConfirmation = {
      orderNumber,
      placedAt: '12 Nov 2026',
      items: [...items],
      subtotal,
      shippingFee,
      total,
      paymentMethod,
      address: { ...address },
      hasEnergization,
    };
    setConfirmation(result);
    onOrderComplete(result);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveReceiptToDrive = async () => {
    if (!confirmation) return;
    if (!accessToken) {
      onOpenVault();
      return;
    }
    setSavingReceipt(true);
    try {
      const content = [
        `VANAMALA SACRED CRAFTS — ORDER RECEIPT`,
        `Order Number: ${confirmation.orderNumber}`,
        `Date: ${confirmation.placedAt}`,
        `Recipient: ${confirmation.address.fullName}`,
        `Address: ${confirmation.address.street}, ${confirmation.address.city}, ${confirmation.address.state} - ${confirmation.address.pincode}`,
        `Phone: ${confirmation.address.phone}`,
        `Payment: ${confirmation.paymentMethod}`,
        `Energization: ${confirmation.hasEnergization ? 'Vedic Pran Pratishtha Included' : 'Standard'}`,
        ``,
        `ITEMS:`,
        ...confirmation.items.map(
          (i, idx) =>
            `${idx + 1}. ${i.name} x ${i.qty} — ${formatINR(i.unitPrice * i.qty)}`
        ),
        ``,
        `Total: ${formatINR(confirmation.total)}`,
      ].join('\n');

      const saved = await saveSacredDocumentToDrive(
        accessToken,
        `Vanamala_Receipt_${confirmation.orderNumber}.txt`,
        content
      );
      setReceiptSavedMsg(`Saved "${saved.name}" to your Google Drive.`);
    } catch {
      setReceiptSavedMsg('Please reconnect Google Drive in the Vault modal to save.');
    } finally {
      setSavingReceipt(false);
    }
  };

  if (confirmation) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="bg-white rounded-2xl border border-[#B5832D]/30 p-6 sm:p-10 shadow-sm">
          <div className="flex items-center gap-3 text-[#2E7D32]">
            <CheckCircle2 className="w-8 h-8 shrink-0" />
            <div>
              <p className="text-xs uppercase tracking-[0.16em] font-semibold">
                Sacred Order Confirmed
              </p>
              <h1 className="font-serif-display text-3xl font-semibold text-[#2E1E14]">
                Order #{confirmation.orderNumber} Confirmed
              </h1>
            </div>
          </div>

          <p className="mt-4 text-sm text-[#634B3B] leading-relaxed">
            Thank you, <strong className="text-[#2E1E14]">{confirmation.address.fullName}</strong>.
            {confirmation.hasEnergization
              ? ' Our Kashi pandits will perform the Pran Pratishtha Sankalpa ritual within 24 hours prior to insured dispatch.'
              : ' Your sacred items are being carefully packed with botanical certificates for Pan-India dispatch.'}
          </p>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl bg-[#F3EDE2] border border-[#B5832D]/25 text-sm">
            <div>
              <p className="text-xs uppercase tracking-wider text-[#634B3B]">
                Delivery Destination
              </p>
              <p className="font-medium text-[#2E1E14] mt-1">
                {confirmation.address.street}
                {confirmation.address.landmark ? `, ${confirmation.address.landmark}` : ''}
              </p>
              <p className="text-[#634B3B]">
                {confirmation.address.city}, {confirmation.address.state} —{' '}
                <span className="tabular-nums">{confirmation.address.pincode}</span>
              </p>
              <p className="text-[#634B3B] mt-0.5 tabular-nums">
                Phone: {confirmation.address.phone}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-[#634B3B]">
                Payment &amp; Status
              </p>
              <p className="font-medium text-[#2E1E14] mt-1">
                {confirmation.paymentMethod}
              </p>
              <p className="text-[#2E7D32] font-medium mt-0.5">
                {confirmation.paymentMethod === 'Cash on Delivery'
                  ? `Pay ${formatINR(confirmation.total)} at Doorstep`
                  : `Paid ${formatINR(confirmation.total)}`}
              </p>
              <p className="text-xs text-[#634B3B] mt-1">
                Estimated arrival: 3–5 business days
              </p>
            </div>
          </div>

          <div className="mt-6 border-t border-[#B5832D]/20 pt-5 space-y-3">
            <h2 className="font-serif-display text-xl font-semibold text-[#2E1E14]">
              Order Summary
            </h2>
            {confirmation.items.map((item) => (
              <div
                key={item.key}
                className="flex items-center justify-between text-sm text-[#2E1E14]"
              >
                <span>
                  {item.name} × <span className="tabular-nums">{item.qty}</span>
                  {item.beadSize ? ` (${item.beadSize})` : ''}
                  {item.pranPratishtha ? ' + Pran Pratishtha' : ''}
                </span>
                <span className="font-semibold tabular-nums">
                  {formatINR(item.unitPrice * item.qty)}
                </span>
              </div>
            ))}
            <div className="border-t border-[#B5832D]/20 pt-3 flex items-center justify-between font-semibold text-base text-[#2E1E14]">
              <span>Total Amount</span>
              <span className="tabular-nums text-lg">{formatINR(confirmation.total)}</span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onBackToShop}
              className="px-6 py-3 rounded-lg bg-[#C85A17] hover:bg-[#A9480E] text-white font-medium text-sm transition-colors cursor-pointer"
            >
              Continue Exploring Vanamala
            </button>
            <button
              type="button"
              onClick={() => void handleSaveReceiptToDrive()}
              disabled={savingReceipt}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#F3EDE2] hover:bg-[#EAE0CE] border border-[#B5832D]/30 text-[#2E1E14] font-medium text-sm transition-colors cursor-pointer"
            >
              <Upload className="w-4 h-4 text-[#C85A17]" />
              <span>
                {savingReceipt
                  ? 'Saving to Drive...'
                  : accessToken
                  ? 'Save Receipt to Google Drive'
                  : 'Connect Google Drive to Save Receipt'}
              </span>
            </button>
          </div>
          {receiptSavedMsg && (
            <p className="mt-3 text-xs text-[#2E7D32] font-medium">{receiptSavedMsg}</p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <button
        type="button"
        onClick={onBackToShop}
        className="inline-flex items-center gap-2 text-sm font-medium text-[#634B3B] hover:text-[#C85A17] transition-colors cursor-pointer mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Return to Collection</span>
      </button>

      <h1 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#2E1E14] mb-8">
        Single-Page Sacred Checkout
      </h1>

      <form
        onSubmit={handlePlaceOrder}
        className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
      >
        {/* Left: Shipping Address & Payment Method */}
        <div className="lg:col-span-7 space-y-8">
          {/* Shipping Address Card */}
          <section className="bg-white rounded-xl border border-[#B5832D]/25 p-6 sm:p-7">
            <h2 className="font-serif-display text-2xl font-semibold text-[#2E1E14] mb-5">
              1. Shipping Address
            </h2>

            {formError && (
              <div
                role="alert"
                className="mb-4 p-3 rounded-lg bg-[#C85A17]/10 border border-[#C85A17]/40 text-sm text-[#9A3D08]"
              >
                {formError}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="co-name"
                  className="block text-xs font-medium text-[#634B3B] mb-1.5"
                >
                  Full Name *
                </label>
                <input
                  id="co-name"
                  type="text"
                  required
                  value={address.fullName}
                  onChange={(e) =>
                    setAddress({ ...address, fullName: e.target.value })
                  }
                  placeholder="e.g. Karthikeya Rao"
                  className="w-full h-11 px-3.5 text-sm rounded-lg bg-[#FAF7F2] border border-[#B5832D]/30 focus:outline-none focus:border-[#C85A17]"
                />
              </div>

              <div>
                <label
                  htmlFor="co-phone"
                  className="block text-xs font-medium text-[#634B3B] mb-1.5"
                >
                  Mobile Number *
                </label>
                <input
                  id="co-phone"
                  type="tel"
                  required
                  value={address.phone}
                  onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                  placeholder="+91 98765 43210"
                  className="w-full h-11 px-3.5 text-sm rounded-lg bg-[#FAF7F2] border border-[#B5832D]/30 focus:outline-none focus:border-[#C85A17]"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="co-email"
                  className="block text-xs font-medium text-[#634B3B] mb-1.5"
                >
                  Email Address (for Lab Certificate &amp; Tracking)
                </label>
                <input
                  id="co-email"
                  type="email"
                  value={address.email}
                  onChange={(e) => setAddress({ ...address, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full h-11 px-3.5 text-sm rounded-lg bg-[#FAF7F2] border border-[#B5832D]/30 focus:outline-none focus:border-[#C85A17]"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="co-street"
                  className="block text-xs font-medium text-[#634B3B] mb-1.5"
                >
                  House / Flat No., Street &amp; Locality *
                </label>
                <input
                  id="co-street"
                  type="text"
                  required
                  value={address.street}
                  onChange={(e) => setAddress({ ...address, street: e.target.value })}
                  placeholder="42 Temple Street, Mylapore"
                  className="w-full h-11 px-3.5 text-sm rounded-lg bg-[#FAF7F2] border border-[#B5832D]/30 focus:outline-none focus:border-[#C85A17]"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="co-landmark"
                  className="block text-xs font-medium text-[#634B3B] mb-1.5"
                >
                  Landmark (Optional)
                </label>
                <input
                  id="co-landmark"
                  type="text"
                  value={address.landmark}
                  onChange={(e) =>
                    setAddress({ ...address, landmark: e.target.value })
                  }
                  placeholder="Near Kapaleeshwarar Tank"
                  className="w-full h-11 px-3.5 text-sm rounded-lg bg-[#FAF7F2] border border-[#B5832D]/30 focus:outline-none focus:border-[#C85A17]"
                />
              </div>

              <div>
                <label
                  htmlFor="co-city"
                  className="block text-xs font-medium text-[#634B3B] mb-1.5"
                >
                  City / Town *
                </label>
                <input
                  id="co-city"
                  type="text"
                  required
                  value={address.city}
                  onChange={(e) => setAddress({ ...address, city: e.target.value })}
                  placeholder="Chennai"
                  className="w-full h-11 px-3.5 text-sm rounded-lg bg-[#FAF7F2] border border-[#B5832D]/30 focus:outline-none focus:border-[#C85A17]"
                />
              </div>

              <div>
                <label
                  htmlFor="co-state"
                  className="block text-xs font-medium text-[#634B3B] mb-1.5"
                >
                  State *
                </label>
                <input
                  id="co-state"
                  type="text"
                  required
                  value={address.state}
                  onChange={(e) => setAddress({ ...address, state: e.target.value })}
                  placeholder="Tamil Nadu"
                  className="w-full h-11 px-3.5 text-sm rounded-lg bg-[#FAF7F2] border border-[#B5832D]/30 focus:outline-none focus:border-[#C85A17]"
                />
              </div>

              <div>
                <label
                  htmlFor="co-pincode"
                  className="block text-xs font-medium text-[#634B3B] mb-1.5"
                >
                  PIN Code (6 Digits) *
                </label>
                <input
                  id="co-pincode"
                  type="text"
                  required
                  maxLength={6}
                  value={address.pincode}
                  onChange={(e) =>
                    setAddress({
                      ...address,
                      pincode: e.target.value.replace(/\D/g, ''),
                    })
                  }
                  placeholder="600004"
                  className="w-full h-11 px-3.5 text-sm rounded-lg bg-[#FAF7F2] border border-[#B5832D]/30 focus:outline-none focus:border-[#C85A17] tabular-nums"
                />
              </div>
            </div>
          </section>

          {/* Payment Method Card */}
          <section className="bg-white rounded-xl border border-[#B5832D]/25 p-6 sm:p-7">
            <h2 className="font-serif-display text-2xl font-semibold text-[#2E1E14] mb-5">
              2. Payment Method
            </h2>

            <div className="space-y-3">
              {PAYMENT_OPTIONS.map((option) => {
                const Icon = option.icon;
                const isSelected = paymentMethod === option.id;
                return (
                  <label
                    key={option.id}
                    className={`flex items-start gap-3.5 p-4 rounded-xl border cursor-pointer transition-colors ${
                      isSelected
                        ? 'bg-[#F3EDE2] border-[#C85A17]'
                        : 'bg-[#FAF7F2] border-[#B5832D]/25 hover:border-[#B5832D]/50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={option.id}
                      checked={isSelected}
                      onChange={() => setPaymentMethod(option.id)}
                      className="mt-1 accent-[#C85A17] cursor-pointer"
                    />
                    <Icon className="w-5 h-5 text-[#C85A17] shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <span className="block text-sm font-semibold text-[#2E1E14]">
                        {option.label}
                      </span>
                      <span className="block text-xs text-[#634B3B] mt-0.5">
                        {option.description}
                      </span>

                      {isSelected && option.id === 'UPI' && (
                        <div className="mt-3">
                          <input
                            type="text"
                            value={upiId}
                            onChange={(e) => setUpiId(e.target.value)}
                            placeholder="Optional UPI ID (e.g. name@okaxis)"
                            className="w-full sm:w-72 h-10 px-3 text-sm rounded-lg bg-white border border-[#B5832D]/30 focus:outline-none focus:border-[#C85A17]"
                          />
                        </div>
                      )}

                      {isSelected && option.id === 'Net Banking' && (
                        <div className="mt-3">
                          <select
                            value={bankName}
                            onChange={(e) => setBankName(e.target.value)}
                            className="w-full sm:w-72 h-10 px-3 text-sm rounded-lg bg-white border border-[#B5832D]/30 focus:outline-none focus:border-[#C85A17]"
                          >
                            <option>State Bank of India</option>
                            <option>HDFC Bank</option>
                            <option>ICICI Bank</option>
                            <option>Axis Bank</option>
                            <option>Kotak Mahindra Bank</option>
                          </select>
                        </div>
                      )}
                    </div>
                  </label>
                );
              })}
            </div>
          </section>
        </div>

        {/* Right: Order Summary */}
        <aside className="lg:col-span-5 lg:sticky lg:top-24 bg-white rounded-xl border border-[#B5832D]/25 p-6 sm:p-7">
          <h2 className="font-serif-display text-2xl font-semibold text-[#2E1E14] pb-4 border-b border-[#B5832D]/20">
            Order Summary
          </h2>

          <div className="py-4 space-y-4 max-h-80 overflow-y-auto">
            {items.map((item) => (
              <div key={item.key} className="flex items-center gap-3.5">
                <div className="w-14 h-14 rounded-lg overflow-hidden bg-[#F3EDE2] border border-[#B5832D]/20 shrink-0">
                  <ResilientImage
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-[#2E1E14] truncate">
                    {item.name}
                  </p>
                  <p className="text-xs text-[#634B3B]">
                    Qty {item.qty}
                    {item.beadSize ? ` · ${item.beadSize}` : ''}
                    {item.capping ? ` · ${item.capping}` : ''}
                  </p>
                  {item.pranPratishtha && (
                    <p className="text-[11px] text-[#C85A17] inline-flex items-center gap-1 mt-0.5">
                      <Flame className="w-3 h-3" /> Pran Pratishtha
                    </p>
                  )}
                </div>
                <span className="text-sm font-semibold text-[#2E1E14] tabular-nums shrink-0">
                  {formatINR(item.unitPrice * item.qty)}
                </span>
              </div>
            ))}
          </div>

          <div className="border-t border-[#B5832D]/20 pt-4 space-y-2.5 text-sm">
            <div className="flex justify-between text-[#634B3B]">
              <span>Subtotal</span>
              <span className="tabular-nums text-[#2E1E14] font-medium">
                {formatINR(subtotal)}
              </span>
            </div>
            <div className="flex justify-between text-[#634B3B]">
              <span>Insured Pan-India Delivery</span>
              <span className="tabular-nums text-[#2E1E14] font-medium">
                {shippingFee === 0 ? 'Free' : formatINR(shippingFee)}
              </span>
            </div>
            <div className="border-t border-[#B5832D]/20 pt-3 flex justify-between text-base font-semibold text-[#2E1E14]">
              <span>Total Payable</span>
              <span className="tabular-nums text-xl">{formatINR(total)}</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={items.length === 0}
            className="mt-6 w-full py-3.5 rounded-lg bg-[#C85A17] hover:bg-[#A9480E] disabled:opacity-50 text-white font-medium text-base transition-colors cursor-pointer"
          >
            Place Sacred Order · {formatINR(total)}
          </button>

          <p className="mt-3 text-xs text-[#634B3B] flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#B5832D]" />
            <span>Lab Certificate &amp; Tamper-Proof Packaging Guaranteed</span>
          </p>
        </aside>
      </form>
    </div>
  );
}
