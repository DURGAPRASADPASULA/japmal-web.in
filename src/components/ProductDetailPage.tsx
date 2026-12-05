import {
  ArrowLeft,
  Check,
  Droplets,
  Flame,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
  X,
  ZoomIn,
} from 'lucide-react';
import { User } from 'firebase/auth';
import { useEffect, useState } from 'react';
import {
  BEAD_SIZE_UPCHARGE,
  CAPPING_UPCHARGE,
  PRAN_PRATISHTHA_FEE,
} from '../data/products';
import {
  subscribeToProductReviews,
  submitProductReview,
} from '../services/firestoreService';
import { BeadSize, CappingMaterial, Product, ProductReview } from '../types/store';
import { calculateVariantPrice, formatINR } from '../utils/pricing';
import { GoogleSignInButton } from './GoogleSignInButton';
import { ResilientImage } from './ResilientImage';

interface ProductDetailPageProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onBack: () => void;
  onAddToCart: (config: {
    product: Product;
    beadSize?: BeadSize;
    capping?: CappingMaterial;
    pranPratishtha: boolean;
    qty: number;
  }) => void;
  user: User | null;
  onSignIn: () => Promise<void>;
}

type PdpTab = 'benefits' | 'authenticity' | 'reviews';

const BEAD_SIZES: BeadSize[] = ['6mm', '8mm', '10mm'];
const CAPPINGS: CappingMaterial[] = ['Plain', 'Silver', 'Copper'];

export function ProductDetailPage({
  product,
  isWishlisted,
  onToggleWishlist,
  onBack,
  onAddToCart,
  user,
  onSignIn,
}: ProductDetailPageProps) {
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [zoomActive, setZoomActive] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const [beadSize, setBeadSize] = useState<BeadSize>(product.defaultBeadSize);
  const [capping, setCapping] = useState<CappingMaterial>(product.defaultCapping);
  const [pranPratishtha, setPranPratishtha] = useState<boolean>(false);
  const [qty, setQty] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<PdpTab>('benefits');
  const [addedFeedback, setAddedFeedback] = useState(false);

  const [firestoreReviews, setFirestoreReviews] = useState<ProductReview[]>([]);
  const [reviewFormOpen, setReviewFormOpen] = useState(false);
  const [revName, setRevName] = useState('');
  const [revCity, setRevCity] = useState('');
  const [revComment, setRevComment] = useState('');
  const [revRating, setRevRating] = useState(5);
  const [submittingReview, setSubmittingReview] = useState(false);
  const [reviewError, setReviewError] = useState<string | null>(null);

  const localReviews = [...firestoreReviews, ...product.reviews];

  useEffect(() => {
    setSelectedImageIdx(0);
    setBeadSize(product.defaultBeadSize);
    setCapping(product.defaultCapping);
    setPranPratishtha(false);
    setQty(1);
    setActiveTab('benefits');
    setReviewFormOpen(false);
    setReviewError(null);
    if (user?.displayName) {
      setRevName(user.displayName);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product, user]);

  useEffect(() => {
    const unsub = subscribeToProductReviews(product.id, (docs) => {
      setFirestoreReviews(docs);
    });
    return () => unsub();
  }, [product.id]);

  const activeImage = product.images[selectedImageIdx] || product.images[0];
  const dynamicPrice = calculateVariantPrice(product, beadSize, capping, pranPratishtha);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setZoomPos({ x, y });
  };

  const handleAdd = () => {
    onAddToCart({
      product,
      beadSize: product.supportsBeadSizes ? beadSize : undefined,
      capping: product.supportsCapping ? capping : undefined,
      pranPratishtha: product.supportsPranPratishtha ? pranPratishtha : false,
      qty,
    });
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1800);
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    if (!revName.trim() || !revComment.trim()) return;
    setSubmittingReview(true);
    setReviewError(null);
    try {
      await submitProductReview({
        userId: user.uid,
        productId: product.id,
        author: revName.trim(),
        city: revCity.trim() || 'India',
        rating: revRating,
        variantBought: `${product.supportsBeadSizes ? beadSize : 'Standard'}${
          product.supportsCapping ? ` · ${capping}` : ''
        }`,
        comment: revComment.trim(),
      });
      setRevCity('');
      setRevComment('');
      setReviewFormOpen(false);
    } catch (err) {
      setReviewError(
        err instanceof Error ? err.message : 'Could not publish review.'
      );
    } finally {
      setSubmittingReview(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Breadcrumb Navigation */}
      <div className="flex items-center justify-between gap-4 pb-6 border-b border-[#B5832D]/20">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#634B3B] hover:text-[#C85A17] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to {product.category}</span>
        </button>

        <span className="text-xs font-mono-tabular text-[#634B3B]">
          SKU: {product.sku} · {product.origin}
        </span>
      </div>

      {/* Main Two-Column PDP Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 mt-8">
        {/* Left Sticky Gallery with Zoom Capability */}
        <div className="lg:col-span-6 lg:sticky lg:top-24 self-start">
          <div
            className="relative aspect-[4/3] rounded-xl overflow-hidden bg-[#F3EDE2] border border-[#B5832D]/25 cursor-zoom-in group"
            onMouseEnter={() => setZoomActive(true)}
            onMouseLeave={() => setZoomActive(false)}
            onMouseMove={handleMouseMove}
            onClick={() => setLightboxOpen(true)}
          >
            <ResilientImage
              src={activeImage}
              alt={`${product.name} — view ${selectedImageIdx + 1}`}
              className="w-full h-full object-cover transition-transform duration-200 ease-out"
              fallbackLabel={product.name}
            />
            {zoomActive && (
              <div
                aria-hidden="true"
                className="hidden sm:block absolute inset-0 pointer-events-none bg-no-repeat"
                style={{
                  backgroundImage: `url(${activeImage})`,
                  backgroundSize: '215%',
                  backgroundPosition: `${zoomPos.x}% ${zoomPos.y}%`,
                }}
              />
            )}

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxOpen(true);
              }}
              aria-label="Inspect full-screen zoom view"
              className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FAF7F2]/95 text-[#2E1E14] text-xs font-medium border border-[#B5832D]/30 shadow-sm hover:bg-white cursor-pointer"
            >
              <ZoomIn className="w-3.5 h-3.5 text-[#C85A17]" />
              <span>Hover or Click to Zoom</span>
            </button>
          </div>

          {/* Thumbnail Strip */}
          {product.images.length > 1 && (
            <div className="mt-4 grid grid-cols-4 gap-3">
              {product.images.map((imgSrc, idx) => {
                const isSelected = idx === selectedImageIdx;
                return (
                  <button
                    key={`${imgSrc}-${idx}`}
                    type="button"
                    onClick={() => setSelectedImageIdx(idx)}
                    className={`aspect-[4/3] rounded-lg overflow-hidden border-2 transition-all cursor-pointer bg-[#F3EDE2] ${
                      isSelected
                        ? 'border-[#C85A17] shadow-sm'
                        : 'border-transparent opacity-75 hover:opacity-100 hover:border-[#B5832D]/40'
                    }`}
                    aria-label={`View image ${idx + 1} of ${product.name}`}
                  >
                    <ResilientImage
                      src={imgSrc}
                      alt={`${product.name} thumbnail ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Contiguous Purchase Module */}
        <div className="lg:col-span-6">
          <p className="text-xs uppercase tracking-[0.16em] text-[#C85A17] font-semibold">
            {product.category} · {product.beadCount}
          </p>

          <h1 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#2E1E14] mt-2 leading-tight">
            {product.name}
          </h1>

          {/* Rating & Origin Line */}
          <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-[#634B3B]">
            <div className="inline-flex items-center gap-1 text-[#C85A17]">
              <Star className="w-4 h-4 fill-current" />
              <span className="font-semibold text-[#2E1E14] tabular-nums">4.9</span>
            </div>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => setActiveTab('reviews')}
              className="underline decoration-[#B5832D]/40 hover:text-[#2E1E14] cursor-pointer"
            >
              {localReviews.length} verified reviews
            </button>
            <span aria-hidden="true">·</span>
            <span className="text-[#2E7D32] font-medium">In Stock — Ready to Dispatch</span>
          </div>

          {/* Dynamic Price */}
          <div className="mt-5 pb-5 border-b border-[#B5832D]/20 flex items-baseline gap-3">
            <span className="text-3xl font-semibold text-[#2E1E14] tabular-nums">
              {formatINR(dynamicPrice)}
            </span>
            {product.compareAtPrice && (
              <span className="text-base text-[#634B3B] line-through tabular-nums">
                {formatINR(product.compareAtPrice)}
              </span>
            )}
            <span className="text-xs text-[#634B3B]">Inclusive of all taxes</span>
          </div>

          <p className="mt-5 text-sm sm:text-base text-[#634B3B] leading-relaxed">
            {product.shortDescription}
          </p>

          {/* Variant Selectors */}
          <div className="mt-6 space-y-6">
            {/* Bead Size Selector */}
            {product.supportsBeadSizes && (
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-sm font-semibold text-[#2E1E14]">
                    Bead Size: <span className="text-[#C85A17]">{beadSize}</span>
                  </span>
                  <span className="text-xs text-[#634B3B]">
                    6mm (Subtle) · 8mm (Classic Japa) · 10mm (Statement)
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2.5">
                  {BEAD_SIZES.map((sz) => {
                    const isSelected = beadSize === sz;
                    const delta =
                      BEAD_SIZE_UPCHARGE[sz] - BEAD_SIZE_UPCHARGE[product.defaultBeadSize];
                    return (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setBeadSize(sz)}
                        className={`py-2.5 px-3 rounded-lg border text-sm font-medium transition-all cursor-pointer flex flex-col items-center justify-center ${
                          isSelected
                            ? 'bg-[#2E1E14] text-[#FAF7F2] border-[#2E1E14]'
                            : 'bg-[#F3EDE2] text-[#2E1E14] border-[#B5832D]/25 hover:border-[#B5832D]/60'
                        }`}
                      >
                        <span className="tabular-nums">{sz}</span>
                        <span
                          className={`text-[11px] mt-0.5 tabular-nums ${
                            isSelected ? 'text-[#F3C98B]' : 'text-[#634B3B]'
                          }`}
                        >
                          {delta === 0
                            ? 'Standard'
                            : delta > 0
                            ? `+${formatINR(delta)}`
                            : `-${formatINR(Math.abs(delta))}`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Capping Material Selector */}
            {product.supportsCapping && (
              <div>
                <span className="block text-sm font-semibold text-[#2E1E14] mb-2.5">
                  Capping Material: <span className="text-[#C85A17]">{capping}</span>
                </span>
                <div className="grid grid-cols-3 gap-2.5">
                  {CAPPINGS.map((cap) => {
                    const isSelected = capping === cap;
                    const delta =
                      CAPPING_UPCHARGE[cap] - CAPPING_UPCHARGE[product.defaultCapping];
                    return (
                      <button
                        key={cap}
                        type="button"
                        onClick={() => setCapping(cap)}
                        className={`py-2.5 px-3 rounded-lg border text-sm font-medium transition-all cursor-pointer flex flex-col items-center justify-center ${
                          isSelected
                            ? 'bg-[#2E1E14] text-[#FAF7F2] border-[#2E1E14]'
                            : 'bg-[#F3EDE2] text-[#2E1E14] border-[#B5832D]/25 hover:border-[#B5832D]/60'
                        }`}
                      >
                        <span>{cap}</span>
                        <span
                          className={`text-[11px] mt-0.5 tabular-nums ${
                            isSelected ? 'text-[#F3C98B]' : 'text-[#634B3B]'
                          }`}
                        >
                          {delta === 0
                            ? 'Included'
                            : delta > 0
                            ? `+${formatINR(delta)}`
                            : `-${formatINR(Math.abs(delta))}`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Optional Vedic Energization Checkbox */}
            {product.supportsPranPratishtha && (
              <label className="flex items-start gap-3.5 p-4 rounded-xl bg-[#F3EDE2] border border-[#B5832D]/30 cursor-pointer hover:border-[#C85A17]/60 transition-colors">
                <input
                  type="checkbox"
                  checked={pranPratishtha}
                  onChange={(e) => setPranPratishtha(e.target.checked)}
                  className="mt-1 w-4 h-4 accent-[#C85A17] cursor-pointer shrink-0"
                />
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[#2E1E14] inline-flex items-center gap-1.5">
                      <Flame className="w-4 h-4 text-[#C85A17]" />
                      Add Vedic Energization (Pran Pratishtha)
                    </span>
                    <span className="text-sm font-semibold text-[#C85A17] tabular-nums shrink-0">
                      +{formatINR(PRAN_PRATISHTHA_FEE)}
                    </span>
                  </div>
                  <p className="text-xs text-[#634B3B] mt-1 leading-relaxed">
                    Consecrated by Vedic acharyas in Kashi with Gangajal abhishekam and
                    108-mantra Sankalpa before dispatch. Adds 1 sacred preparation day.
                  </p>
                </div>
              </label>
            )}
          </div>

          {/* Quantity + Add to Bag + Wishlist */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center h-12 rounded-lg border border-[#B5832D]/35 bg-[#FAF7F2]">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-10 h-full flex items-center justify-center text-[#2E1E14] hover:bg-[#F3EDE2] rounded-l-lg cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-10 text-center text-sm font-semibold text-[#2E1E14] tabular-nums">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                aria-label="Increase quantity"
                className="w-10 h-full flex items-center justify-center text-[#2E1E14] hover:bg-[#F3EDE2] rounded-r-lg cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="flex-1 min-w-[200px] h-12 px-6 rounded-lg bg-[#C85A17] hover:bg-[#A9480E] text-white font-medium text-base inline-flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-sm"
            >
              {addedFeedback ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Added to Sacred Bag</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Bag · {formatINR(dynamicPrice * qty)}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onToggleWishlist(product.id)}
              aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
              className={`w-12 h-12 rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${
                isWishlisted
                  ? 'bg-[#C85A17]/10 border-[#C85A17] text-[#C85A17]'
                  : 'bg-[#FAF7F2] border-[#B5832D]/35 text-[#2E1E14] hover:bg-[#F3EDE2]'
              }`}
            >
              <Heart className="w-5 h-5" fill={isWishlisted ? 'currentColor' : 'none'} />
            </button>
          </div>

          {/* Tabbed Information Module */}
          <div className="mt-10 border-t border-[#B5832D]/25 pt-6">
            <div
              role="tablist"
              aria-label="Product details tabs"
              className="flex items-center gap-6 border-b border-[#B5832D]/20 overflow-x-auto"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'benefits'}
                onClick={() => setActiveTab('benefits')}
                className={`pb-3 text-sm font-semibold whitespace-nowrap border-b-2 transition-colors cursor-pointer ${
                  activeTab === 'benefits'
                    ? 'border-[#C85A17] text-[#C85A17]'
                    : 'border-transparent text-[#634B3B] hover:text-[#2E1E14]'
                }`}
              >
                Spiritual Benefits
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'authenticity'}
                onClick={() => setActiveTab('authenticity')}
                className={`pb-3 text-sm font-semibold whitespace-nowrap border-b-2 transition-colors cursor-pointer ${
                  activeTab === 'authenticity'
                    ? 'border-[#C85A17] text-[#C85A17]'
                    : 'border-transparent text-[#634B3B] hover:text-[#2E1E14]'
                }`}
              >
                Authenticity &amp; Care
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'reviews'}
                onClick={() => setActiveTab('reviews')}
                className={`pb-3 text-sm font-semibold whitespace-nowrap border-b-2 transition-colors cursor-pointer ${
                  activeTab === 'reviews'
                    ? 'border-[#C85A17] text-[#C85A17]'
                    : 'border-transparent text-[#634B3B] hover:text-[#2E1E14]'
                }`}
              >
                Customer Reviews ({localReviews.length})
              </button>
            </div>

            <div className="pt-5">
              {activeTab === 'benefits' && (
                <ul className="space-y-3 text-sm text-[#2E1E14] leading-relaxed">
                  {product.spiritualBenefits.map((benefit, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <ShieldCheck className="w-4 h-4 text-[#C85A17] shrink-0 mt-1" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              )}

              {activeTab === 'authenticity' && (
                <div className="space-y-5 text-sm text-[#2E1E14]">
                  <div className="p-4 rounded-xl bg-[#F3EDE2] border border-[#B5832D]/25">
                    <h3 className="font-serif-display text-lg font-semibold text-[#2E1E14] flex items-center gap-2">
                      <Droplets className="w-4 h-4 text-[#C85A17]" />
                      {product.authenticityGuide.waterTestTitle}
                    </h3>
                    <ol className="mt-3 space-y-2 list-decimal list-inside text-[#634B3B] leading-relaxed">
                      {product.authenticityGuide.waterTestSteps.map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ol>
                  </div>

                  <div>
                    <h4 className="font-semibold text-[#2E1E14] mb-2">
                      Daily Sadhana &amp; Care Instructions
                    </h4>
                    <ul className="space-y-2 text-[#634B3B] leading-relaxed list-disc list-inside">
                      {product.authenticityGuide.careInstructions.map((care, i) => (
                        <li key={i}>{care}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {activeTab === 'reviews' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-[#634B3B]">
                      Verified buyer reflections
                    </p>
                    <button
                      type="button"
                      onClick={() => setReviewFormOpen((prev) => !prev)}
                      className="text-xs font-semibold text-[#C85A17] hover:underline cursor-pointer"
                    >
                      {reviewFormOpen ? 'Cancel' : 'Write a Review'}
                    </button>
                  </div>

                  {reviewFormOpen && (
                    <div className="p-4 rounded-xl bg-[#F3EDE2] border border-[#B5832D]/30 space-y-3">
                      {!user ? (
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <p className="text-xs text-[#634B3B]">
                            Sign in with Google to publish a verified review saved in
                            Firestore.
                          </p>
                          <GoogleSignInButton onClick={() => void onSignIn()} />
                        </div>
                      ) : (
                        <form onSubmit={handleSubmitReview} className="space-y-3">
                          {reviewError && (
                            <p className="text-xs text-[#9A3D08]">{reviewError}</p>
                          )}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <input
                              type="text"
                              required
                              maxLength={80}
                              value={revName}
                              onChange={(e) => setRevName(e.target.value)}
                              placeholder="Your Name"
                              className="h-10 px-3 text-sm rounded-lg bg-white border border-[#B5832D]/30 focus:outline-none focus:border-[#C85A17]"
                            />
                            <input
                              type="text"
                              maxLength={80}
                              value={revCity}
                              onChange={(e) => setRevCity(e.target.value)}
                              placeholder="City (e.g. Bengaluru)"
                              className="h-10 px-3 text-sm rounded-lg bg-white border border-[#B5832D]/30 focus:outline-none focus:border-[#C85A17]"
                            />
                          </div>
                          <div className="flex items-center gap-2 text-xs text-[#634B3B]">
                            <span>Rating:</span>
                            {[1, 2, 3, 4, 5].map((r) => (
                              <button
                                key={r}
                                type="button"
                                onClick={() => setRevRating(r)}
                                className="cursor-pointer text-[#C85A17]"
                                aria-label={`Rate ${r} stars`}
                              >
                                <Star
                                  className="w-4 h-4"
                                  fill={r <= revRating ? 'currentColor' : 'none'}
                                />
                              </button>
                            ))}
                          </div>
                          <textarea
                            required
                            maxLength={1000}
                            rows={3}
                            value={revComment}
                            onChange={(e) => setRevComment(e.target.value)}
                            placeholder="Share your experience with bead quality, weight, or japa..."
                            className="w-full p-3 text-sm rounded-lg bg-white border border-[#B5832D]/30 focus:outline-none focus:border-[#C85A17]"
                          />
                          <button
                            type="submit"
                            disabled={submittingReview}
                            className="px-4 py-2 rounded-lg bg-[#2E1E14] text-white text-xs font-medium hover:bg-[#432C1E] cursor-pointer disabled:opacity-60"
                          >
                            {submittingReview ? 'Publishing...' : 'Publish Review'}
                          </button>
                        </form>
                      )}
                    </div>
                  )}

                  {localReviews.map((review) => (
                    <div
                      key={review.id}
                      className="p-4 rounded-xl bg-white border border-[#B5832D]/20"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-[#2E1E14]">
                            {review.author}
                          </span>
                          <span className="text-xs text-[#634B3B]">· {review.city}</span>
                        </div>
                        <span className="text-xs text-[#634B3B] tabular-nums">
                          {review.date}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 mt-1 text-[#C85A17]">
                        {Array.from({ length: review.rating }).map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-current" />
                        ))}
                        <span className="text-xs text-[#634B3B] ml-2">
                          {review.variantBought}
                        </span>
                      </div>
                      <p className="mt-2.5 text-sm text-[#2E1E14] leading-relaxed">
                        {review.comment}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Zoom Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Zoomed view of ${product.name}`}
          className="fixed inset-0 z-50 bg-[#1A110C]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close zoom preview"
            className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <div
            className="max-w-4xl w-full rounded-xl overflow-hidden bg-[#F3EDE2] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <ResilientImage
              src={activeImage}
              alt={`${product.name} full zoom`}
              className="w-full max-h-[82vh] object-contain mx-auto"
            />
          </div>
        </div>
      )}
    </div>
  );
}
