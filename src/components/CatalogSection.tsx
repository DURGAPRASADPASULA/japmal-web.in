import spotlightImg1 from '../assets/images/karungali_silver_mala_1794543668335.jpg';
import spotlightImg2 from '../assets/images/karungali_rudraksha_combo_1794543675179.jpg';
import { Droplets, Heart, SearchX, ShoppingBag } from 'lucide-react';
import { CATEGORIES } from '../data/products';
import { CategoryName, Product } from '../types/store';
import { formatINR } from '../utils/pricing';
import { ResilientImage } from './ResilientImage';

export type SortOption = 'featured' | 'price-asc' | 'price-desc';

interface CatalogSectionProps {
  products: Product[];
  activeCategory: CategoryName;
  onSelectCategory: (cat: CategoryName) => void;
  searchQuery: string;
  onClearFilters: () => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

export function CatalogSection({
  products,
  activeCategory,
  onSelectCategory,
  searchQuery,
  onClearFilters,
  sortBy,
  onSortChange,
  wishlistIds,
  onToggleWishlist,
  onSelectProduct,
  onQuickAdd,
}: CatalogSectionProps) {
  return (
    <>
      <section
        id="sacred-catalog"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16"
      >
        {/* Catalog Header & Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#B5832D]/25">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-[#C85A17] font-medium">
              Curated Sacred Offerings
            </p>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#2E1E14] mt-1">
              {activeCategory === 'All' ? 'All Sacred Collection' : activeCategory}
            </h2>
            {searchQuery.trim() !== '' && (
              <p className="text-sm text-[#634B3B] mt-2">
                Showing <span className="font-semibold text-[#2E1E14] tabular-nums">{products.length}</span>{' '}
                {products.length === 1 ? 'result' : 'results'} for &ldquo;{searchQuery}&rdquo;
              </p>
            )}
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-3 self-start md:self-auto">
            <label htmlFor="catalog-sort" className="text-sm text-[#634B3B] whitespace-nowrap">
              Sort by:
            </label>
            <select
              id="catalog-sort"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              className="h-10 px-3 text-sm bg-[#F3EDE2] text-[#2E1E14] rounded-lg border border-[#B5832D]/30 focus:outline-none focus:border-[#C85A17] cursor-pointer"
            >
              <option value="featured">Featured Tradition</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Interactive Category Tabs */}
        <div
          role="tablist"
          aria-label="Filter by product category"
          className="flex items-center gap-2 overflow-x-auto py-6 no-scrollbar"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'All'}
            onClick={() => onSelectCategory('All')}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              activeCategory === 'All'
                ? 'bg-[#2E1E14] text-[#FAF7F2]'
                : 'bg-[#F3EDE2] text-[#634B3B] hover:text-[#2E1E14] border border-[#B5832D]/20'
            }`}
          >
            All Sacred Items
          </button>
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectCategory(category)}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#2E1E14] text-[#FAF7F2]'
                    : 'bg-[#F3EDE2] text-[#634B3B] hover:text-[#2E1E14] border border-[#B5832D]/20'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Product Grid or Empty Search State */}
        {products.length === 0 ? (
          <div className="my-12 py-16 px-6 rounded-xl bg-[#F3EDE2]/60 border border-[#B5832D]/25 text-center max-w-lg mx-auto">
            <SearchX className="w-10 h-10 text-[#C85A17] mx-auto mb-3" />
            <h3 className="font-serif-display text-2xl font-semibold text-[#2E1E14]">
              No matching sacred items found
            </h3>
            <p className="text-sm text-[#634B3B] mt-2">
              Try searching for Karungali, Sandalwood, Tulsi, Rudraksha, or reset your category filter.
            </p>
            <button
              type="button"
              onClick={onClearFilters}
              className="mt-6 px-6 py-2.5 rounded-lg bg-[#C85A17] hover:bg-[#A9480E] text-white text-sm font-medium transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {products.map((product) => {
              const isWishlisted = wishlistIds.includes(product.id);
              return (
                <article
                  key={product.id}
                  className="group flex flex-col bg-white rounded-xl border border-[#B5832D]/25 overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#2E1E14]/8 hover:border-[#B5832D]/50"
                >
                  {/* Card Image Frame (4:3) */}
                  <div className="relative aspect-[4/3] bg-[#F3EDE2] overflow-hidden">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="block w-full h-full cursor-pointer text-left"
                      aria-label={`View details for ${product.name}`}
                    >
                      <ResilientImage
                        src={product.images[0]}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                        fallbackLabel={product.name}
                      />
                    </button>

                    {/* Wishlist Toggle */}
                    <button
                      type="button"
                      onClick={() => onToggleWishlist(product.id)}
                      aria-label={
                        isWishlisted
                          ? `Remove ${product.name} from wishlist`
                          : `Save ${product.name} to wishlist`
                      }
                      className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer shadow-sm ${
                        isWishlisted
                          ? 'bg-[#C85A17] text-white'
                          : 'bg-[#FAF7F2]/90 text-[#2E1E14] hover:bg-white'
                      }`}
                    >
                      <Heart
                        className="w-4 h-4"
                        fill={isWishlisted ? 'currentColor' : 'none'}
                      />
                    </button>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 flex-1 flex flex-col">
                    {/* Clean unboxed metadata (zero pill spam) */}
                    <div className="flex items-center justify-between gap-2 text-xs uppercase tracking-wider text-[#634B3B]">
                      <span className="truncate">
                        {product.category} · {product.beadCount}
                      </span>
                      {product.tag && (
                        <span className="text-[#C85A17] font-semibold shrink-0">
                          {product.tag}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-2 font-serif-display text-xl font-semibold text-[#2E1E14] leading-snug">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="text-left hover:text-[#C85A17] transition-colors cursor-pointer"
                      >
                        {product.name}
                      </button>
                    </h3>

                    <p className="mt-1.5 text-sm text-[#634B3B] line-clamp-2 leading-relaxed">
                      {product.subtitle}
                    </p>

                    {/* Price & Actions pinned to bottom */}
                    <div className="mt-auto pt-5 flex items-center justify-between gap-3 border-t border-[#B5832D]/15">
                      <div className="flex items-baseline gap-2">
                        <span className="text-lg font-semibold text-[#2E1E14] tabular-nums">
                          {formatINR(product.basePrice)}
                        </span>
                        {product.compareAtPrice && (
                          <span className="text-xs text-[#634B3B] line-through tabular-nums">
                            {formatINR(product.compareAtPrice)}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product)}
                          className="px-3 py-2 rounded-lg text-xs font-medium text-[#2E1E14] bg-[#F3EDE2] hover:bg-[#EAE0CE] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Details
                        </button>
                        <button
                          type="button"
                          onClick={() => onQuickAdd(product)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-[#C85A17] hover:bg-[#A9480E] text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>Add</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Craftsmanship & Authenticity Verification Spotlight */}
      <section className="bg-[#F3EDE2] border-t border-[#B5832D]/25 py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <p className="text-xs uppercase tracking-[0.16em] text-[#C85A17] font-medium">
                Sacred Heritage &amp; Purity
              </p>
              <h2
                className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#2E1E14] mt-2 leading-tight"
                style={{ textWrap: 'balance' }}
              >
                Why Genuine Karungali Ebony Sinks in Water
              </h2>
              <p className="mt-4 text-base text-[#634B3B] leading-relaxed">
                True mature heartwood from the <em>Diospyros ebenum</em> tree carries a
                natural specific gravity higher than water. Imitation beads carved from
                dyed softwood float and bleed synthetic black pigment within minutes.
              </p>
              <div className="mt-6 space-y-3 text-sm text-[#2E1E14]">
                <div className="flex items-start gap-3">
                  <Droplets className="w-5 h-5 text-[#C85A17] shrink-0 mt-0.5" />
                  <p>
                    <strong>30-Minute Glass Test:</strong> Drop our spare test bead into
                    clean water—authentic Karungali sinks right away with zero artificial dye.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="font-serif-display text-lg font-bold text-[#B5832D] leading-none mt-0.5 shrink-0">
                    108
                  </span>
                  <p>
                    <strong>Traditional Knot Discipline:</strong> Every 108-bead mala is
                    hand-knotted cleanly with a consecrated Sumaru (Guru) bead and cotton or
                    silk tassel.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="rounded-xl overflow-hidden border border-[#B5832D]/25 bg-white">
                <ResilientImage
                  src={spotlightImg1}
                  alt="925 Sterling silver capped Karungali ebony beads macro craft"
                  className="w-full aspect-[4/3] object-cover"
                />
                <div className="p-4">
                  <p className="font-serif-display text-lg font-semibold text-[#2E1E14]">
                    925 Silver &amp; Pure Copper
                  </p>
                  <p className="text-xs text-[#634B3B] mt-0.5">
                    Hand-filigreed bead caps crafted by Coimbatore silversmiths
                  </p>
                </div>
              </div>
              <div className="rounded-xl overflow-hidden border border-[#B5832D]/25 bg-white">
                <ResilientImage
                  src={spotlightImg2}
                  alt="Signed botanical lab authenticity certificate with Karungali and Rudraksha box"
                  className="w-full aspect-[4/3] object-cover"
                />
                <div className="p-4">
                  <p className="font-serif-display text-lg font-semibold text-[#2E1E14]">
                    Lab Authenticity Report
                  </p>
                  <p className="text-xs text-[#634B3B] mt-0.5">
                    Every mala ships with origin verification &amp; care guide
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
