import { ArrowRight, Flame, Microscope, ShieldCheck, Truck } from 'lucide-react';
import { HERO_BANNER_IMAGE } from '../data/products';
import { ResilientImage } from './ResilientImage';

interface HeroAndTrustProps {
  onShopClick: () => void;
}

const TRUST_ITEMS = [
  {
    icon: ShieldCheck,
    title: '100% Authentic & Natural Wood',
    detail: 'Unbleached heartwood with zero synthetic dyes or wax',
  },
  {
    icon: Flame,
    title: 'Energized / Pran Pratishtha Option',
    detail: 'Optional Kashi Vedic mantra sankalpa before dispatch',
  },
  {
    icon: Microscope,
    title: 'Lab Certified',
    detail: 'Botanical density & X-ray seed verification included',
  },
  {
    icon: Truck,
    title: 'Pan-India Delivery',
    detail: 'Free insured sacred parcel shipping above ₹1,499',
  },
];

export function HeroAndTrust({ onShopClick }: HeroAndTrustProps) {
  return (
    <>
      {/* Full-Width Hero Banner */}
      <section className="relative w-full overflow-hidden bg-[#2E1E14]">
        <div className="relative min-h-[520px] sm:min-h-[580px] lg:min-h-[620px] flex items-center">
          <ResilientImage
            src={HERO_BANNER_IMAGE}
            alt="Authentic black ebony Karungali 108-bead mala beside warm sandalwood japmala and lit brass diya"
            className="absolute inset-0 w-full h-full object-cover object-center"
            fallbackLabel="Vanamala Sacred Collection"
          />

          {/* Measured warm sandalwood scrim for WCAG AA+ readability */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#1E130C]/90 via-[#1E130C]/65 to-[#1E130C]/20"
          />

          <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm uppercase tracking-[0.2em] text-[#F3C98B] font-medium mb-4">
                Lab-Certified Heartwood · Hand-Knotted Tradition
              </p>
              <h1
                className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#FAF7F2] leading-[1.06] tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Sacred Karungali Malas &amp; Authentic Japmalas
              </h1>
              <p className="mt-5 text-base sm:text-lg text-[#EAE0D3] leading-relaxed max-w-xl">
                Carved from dense, unpolished black ebony heartwood, fragrant Mysore
                sandalwood, and X-ray verified Nepali Rudraksha—crafted with devotion for
                steady daily sadhana.
              </p>
              <div className="mt-8">
                <button
                  type="button"
                  onClick={onShopClick}
                  className="inline-flex items-center gap-3 px-7 py-3.5 rounded-lg bg-[#C85A17] hover:bg-[#A9480E] text-white text-base font-medium transition-colors shadow-lg shadow-black/25 cursor-pointer"
                >
                  <span>Shop Sacred Collection</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges Bar */}
      <section
        aria-label="Sacred authenticity guarantees"
        className="bg-[#F3EDE2] border-y border-[#B5832D]/25"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-[#B5832D]/25">
            {TRUST_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-3.5 lg:px-6 first:lg:pl-0 last:lg:pr-0"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#FAF7F2] border border-[#B5832D]/30 flex items-center justify-center shrink-0 text-[#C85A17]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="font-sans text-sm font-semibold text-[#2E1E14] leading-snug">
                      {item.title}
                    </h2>
                    <p className="text-xs text-[#634B3B] mt-1 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
