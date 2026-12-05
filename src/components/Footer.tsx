import { CATEGORIES } from '../data/products';
import { CategoryName } from '../types/store';

interface FooterProps {
  onSelectCategory: (category: CategoryName) => void;
  onLogoClick: () => void;
}

export function Footer({ onSelectCategory, onLogoClick }: FooterProps) {
  return (
    <footer className="bg-[#2E1E14] text-[#EAE0D3] border-t border-[#B5832D]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#FAF7F2]/12">
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={onLogoClick}
              className="font-serif-display text-3xl font-semibold text-[#FAF7F2] cursor-pointer"
            >
              Vanamala
            </button>
            <p className="mt-3 text-sm text-[#D6C7B5] leading-relaxed max-w-sm">
              Dedicated to authentic botanical Karungali ebony heartwood, hand-knotted
              108-bead Japmalas, X-ray verified Rudraksha, and traditional temple brassware.
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs uppercase tracking-[0.16em] text-[#F3C98B] font-semibold mb-3">
              Sacred Collections
            </h3>
            <ul className="space-y-2 text-sm">
              {CATEGORIES.map((category) => (
                <li key={category}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(category)}
                    className="text-[#D6C7B5] hover:text-white transition-colors cursor-pointer"
                  >
                    {category}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs uppercase tracking-[0.16em] text-[#F3C98B] font-semibold mb-3">
              Dispatch &amp; Purity
            </h3>
            <ul className="space-y-2 text-sm text-[#D6C7B5]">
              <li>Kashi &amp; Coimbatore Guilds</li>
              <li>Lab Density Certified</li>
              <li>Pran Pratishtha Available</li>
              <li>Insured Pan-India Delivery</li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#C7B6A2]">
          <p>© 2026 Vanamala Sacred Crafts. All rights reserved.</p>
          <p>Free Insured Delivery Across India Above ₹1,499</p>
        </div>
      </div>
    </footer>
  );
}
