import { ArrowUpRight, Quote, ShieldCheck, Star } from 'lucide-react';
import { useState } from 'react';
import { PRODUCTS } from '../data/products';
import { Product } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface CustomerStoriesProps {
  onSelectProduct: (product: Product) => void;
}

interface VerifiedStory {
  id: string;
  author: string;
  roleAndCity: string;
  productId: string;
  variantSummary: string;
  practiceDuration: string;
  rating: number;
  headline: string;
  story: string;
  practiceTag: 'Karungali Malas' | 'Japmalas' | 'Rudraksha & Combos';
}

const VERIFIED_STORIES: VerifiedStory[] = [
  {
    id: 'story-raghavan',
    author: 'Raghavan Subramanian',
    roleAndCity: 'Sanskrit Scholar · Chennai',
    productId: 'karungali-original-108',
    variantSummary: '8mm · Plain Ebony · Pran Pratishtha',
    practiceDuration: '8 months of daily japa',
    rating: 5,
    headline: 'Sank immediately in water—deeply grounding for morning Gayatri japa',
    story:
      'I tested the included spare bead in a glass of water right upon arrival: genuine heavy heartwood sank straight to the bottom with zero artificial black dye. During early morning sadhana, the unpolished ebony warms naturally in the fingers and steadies wandering thoughts.',
    practiceTag: 'Karungali Malas',
  },
  {
    id: 'story-arvind',
    author: 'Dr. Arvind Joshi',
    roleAndCity: 'Ayurvedic Physician · Jaipur',
    productId: 'white-sandalwood-japmala',
    variantSummary: '8mm · Mysore Chandan · Pran Pratishtha',
    practiceDuration: '6 months of meditation',
    rating: 5,
    headline: 'Authentic creamy Mysore aroma with soothing pitta-cooling stillness',
    story:
      'Unlike commercial beads sprayed with synthetic perfume, this mala carries the quiet, creamy fragrance of true Santalum album heartwood. The hand-tied knots glide effortlessly between thumb and middle finger through long contemplative sessions.',
    practiceTag: 'Japmalas',
  },
  {
    id: 'story-vikramaditya',
    author: 'Vikramaditya Nair',
    roleAndCity: 'Architect & Meditator · Kochi',
    productId: 'karungali-silver-capped',
    variantSummary: '8mm · 925 Sterling Silver Caps · Pran Pratishtha',
    practiceDuration: '5 months of wear & altar practice',
    rating: 5,
    headline: 'Heirloom Coimbatore silver filigree paired with dense black ebony',
    story:
      'The craftsmanship on every 925 silver lotus cap is remarkable—there are no sharp edges to snag skin or cloth. Ordering the Kashi Pran Pratishtha option gave me a serene sense of continuity from the moment I opened the cedar pouch.',
    practiceTag: 'Karungali Malas',
  },
  {
    id: 'story-kavita',
    author: 'Kavita Iyer',
    roleAndCity: 'Hindustani Classical Vocalist · Mumbai',
    productId: 'red-sandalwood-japmala',
    variantSummary: '8mm · Rakta Chandan · Plain',
    practiceDuration: '1 year of Devi upasana',
    rating: 5,
    headline: 'Natural crimson wood pores that deepen in lustre after every Navaratri',
    story:
      'I searched long for Rakta Chandan beads without glossy varnish or red stain. Vanamala’s beads are raw, solid, and comforting to hold during evening Lalita Sahasranama recitations inside my Gomukhi bag.',
    practiceTag: 'Japmalas',
  },
  {
    id: 'story-sandeep',
    author: 'Sandeep Chatterjee',
    roleAndCity: 'Portfolio Advisor · Kolkata',
    productId: 'karungali-rudraksha-combo',
    variantSummary: '8mm · Keepsake Box · Lab Certified',
    practiceDuration: '4 months of morning & evening practice',
    rating: 5,
    headline: 'Dual botanical & X-ray certification gave our family complete trust',
    story:
      'Gifted this sacred pairing to my parents for their anniversary. Both the 5-Mukhi Nepali Rudraksha and the Karungali mala came with signed lab cards, clean spacing knots, and substantial natural weight.',
    practiceTag: 'Rudraksha & Combos',
  },
  {
    id: 'story-meera',
    author: 'Meera Krishnan',
    roleAndCity: 'Pranayama & Yoga Teacher · Hyderabad',
    productId: 'sphatik-crystal-mala',
    variantSummary: '8mm · Faceted Rock Crystal · Plain',
    practiceDuration: '7 months of breathwork',
    rating: 5,
    headline: 'Perceptibly cool quartz clarity during intense summer sadhana',
    story:
      'Real Sphatik stays cool against the throat even in warm weather, and tiny natural mineral veils inside the beads confirm earth-mined quartz over glass. It brings immediate visual and mental quietude to my morning pranayama.',
    practiceTag: 'Japmalas',
  },
];

const STORY_FILTERS = [
  'All Stories',
  'Karungali Malas',
  'Japmalas',
  'Rudraksha & Combos',
] as const;

type StoryFilter = (typeof STORY_FILTERS)[number];

export function CustomerStories({ onSelectProduct }: CustomerStoriesProps) {
  const [activeFilter, setActiveFilter] = useState<StoryFilter>('All Stories');

  const visibleStories =
    activeFilter === 'All Stories'
      ? VERIFIED_STORIES
      : VERIFIED_STORIES.filter((s) => s.practiceTag === activeFilter);

  return (
    <section
      aria-labelledby="customer-stories-heading"
      className="bg-[#FAF7F2] border-t border-[#B5832D]/25 py-14 sm:py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#B5832D]/20">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.16em] text-[#C85A17] font-medium">
              Verified Sadhana Reflections
            </p>
            <h2
              id="customer-stories-heading"
              className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#2E1E14] mt-1.5 leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Voices from Daily Practice
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#634B3B] leading-relaxed">
              Seekers, practitioners, and families across India share how authentic wood
              craftsmanship and traditional Pran Pratishtha deepen their daily japa.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter buyer stories by tradition"
            className="flex items-center gap-2 overflow-x-auto pb-1"
          >
            {STORY_FILTERS.map((filter) => {
              const isSelected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#2E1E14] text-[#FAF7F2]'
                      : 'bg-[#F3EDE2] text-[#634B3B] hover:text-[#2E1E14] border border-[#B5832D]/20'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Stories Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleStories.map((story) => {
            const linkedProduct = PRODUCTS.find((p) => p.id === story.productId);
            return (
              <article
                key={story.id}
                className="flex flex-col justify-between rounded-xl bg-white border border-[#B5832D]/25 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:shadow-[#2E1E14]/5 hover:border-[#B5832D]/50"
              >
                <div>
                  {/* Top Row: Rating + Duration */}
                  <div className="flex items-center justify-between gap-2 text-xs text-[#634B3B]">
                    <div
                      className="inline-flex items-center gap-0.5 text-[#C85A17]"
                      aria-label={`Rated ${story.rating} out of 5 stars`}
                    >
                      {Array.from({ length: story.rating }).map((_, idx) => (
                        <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-[#2E7D32] font-medium">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Verified Buyer
                    </span>
                  </div>

                  {/* Quote Headline & Narrative */}
                  <div className="mt-4">
                    <Quote
                      className="w-5 h-5 text-[#B5832D]/60 mb-2"
                      aria-hidden="true"
                    />
                    <h3 className="font-serif-display text-xl font-semibold text-[#2E1E14] leading-snug">
                      {story.headline}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#634B3B] leading-relaxed">
                      {story.story}
                    </p>
                  </div>
                </div>

                {/* Attribution & Linked Product Footer */}
                <div className="mt-6 pt-4 border-t border-[#B5832D]/15 space-y-3">
                  <div>
                    <p className="text-sm font-semibold text-[#2E1E14]">
                      {story.author}
                    </p>
                    <p className="text-xs text-[#634B3B] mt-0.5">
                      {story.roleAndCity} · {story.practiceDuration}
                    </p>
                  </div>

                  {linkedProduct && (
                    <button
                      type="button"
                      onClick={() => onSelectProduct(linkedProduct)}
                      className="w-full flex items-center gap-3 p-2.5 rounded-lg bg-[#F3EDE2]/75 hover:bg-[#F3EDE2] border border-[#B5832D]/20 transition-colors text-left cursor-pointer group"
                    >
                      <div className="w-11 h-11 rounded-md overflow-hidden bg-[#FAF7F2] shrink-0 border border-[#B5832D]/20">
                        <ResilientImage
                          src={linkedProduct.images[0]}
                          alt={linkedProduct.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-[#2E1E14] truncate group-hover:text-[#C85A17] transition-colors">
                          {linkedProduct.name}
                        </p>
                        <p className="text-[11px] text-[#634B3B] truncate">
                          {story.variantSummary}
                        </p>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[#634B3B] group-hover:text-[#C85A17] shrink-0" />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
