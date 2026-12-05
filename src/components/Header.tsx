import { FolderOpen, Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { User } from 'firebase/auth';
import { useState } from 'react';
import { CATEGORIES } from '../data/products';
import { CategoryName } from '../types/store';

interface HeaderProps {
  activeCategory: CategoryName;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSelectCategory: (cat: CategoryName) => void;
  onLogoClick: () => void;
  wishlistCount: number;
  onOpenWishlist: () => void;
  cartCount: number;
  onOpenCart: () => void;
  user: User | null;
  onOpenVault: () => void;
}

export function Header({
  activeCategory,
  searchQuery,
  onSearchChange,
  onSelectCategory,
  onLogoClick,
  wishlistCount,
  onOpenWishlist,
  cartCount,
  onOpenCart,
  user,
  onOpenVault,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#B5832D]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-6">
        {/* Left: Brand Logo */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md text-[#2E1E14] hover:bg-[#F3EDE2] transition-colors cursor-pointer"
            aria-label="Toggle category menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <button
            type="button"
            onClick={onLogoClick}
            className="inline-flex items-center gap-2.5 text-left cursor-pointer group focus-visible:outline-2 focus-visible:outline-[#C85A17] rounded-sm"
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 28 28"
              fill="none"
              aria-hidden="true"
              className="text-[#C85A17] shrink-0"
            >
              <circle cx="14" cy="14" r="12" stroke="#B5832D" strokeWidth="1.2" />
              <circle cx="14" cy="5.5" r="1.6" fill="currentColor" />
              <circle cx="20" cy="8" r="1.5" fill="#2E1E14" />
              <circle cx="22.5" cy="14" r="1.5" fill="#2E1E14" />
              <circle cx="20" cy="20" r="1.5" fill="#2E1E14" />
              <circle cx="14" cy="22.5" r="1.5" fill="#2E1E14" />
              <circle cx="8" cy="20" r="1.5" fill="#2E1E14" />
              <circle cx="5.5" cy="14" r="1.5" fill="#2E1E14" />
              <circle cx="8" cy="8" r="1.5" fill="#2E1E14" />
              <circle cx="14" cy="14" r="3" stroke="#B5832D" strokeWidth="1.3" />
            </svg>
            <span className="font-serif-display text-2xl font-bold tracking-tight text-[#2E1E14] whitespace-nowrap shrink-0">
              Vanamala
            </span>
          </button>
        </div>

        {/* Center: Category Links (Desktop) */}
        <nav
          aria-label="Sacred categories"
          className="hidden lg:flex items-center gap-5 xl:gap-7"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => onSelectCategory(category)}
                className={`text-sm font-medium whitespace-nowrap shrink-0 pb-0.5 border-b-2 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#C85A17] border-[#C85A17]'
                    : 'text-[#634B3B] border-transparent hover:text-[#2E1E14] hover:border-[#B5832D]/40'
                }`}
              >
                {category}
              </button>
            );
          })}
        </nav>

        {/* Right: Search Bar + Wishlist + Cart */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Desktop Live Search */}
          <div className="hidden md:flex items-center relative w-56 xl:w-64">
            <Search
              className="w-4 h-4 text-[#634B3B] absolute left-3 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search Karungali, Tulsi..."
              aria-label="Search sacred items"
              className="w-full h-10 pl-9 pr-8 text-sm bg-[#F3EDE2] text-[#2E1E14] placeholder-[#634B3B]/75 rounded-lg border border-[#B5832D]/25 focus:outline-none focus:border-[#C85A17] transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute right-2.5 text-[#634B3B] hover:text-[#2E1E14] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Mobile Search Toggle */}
          <button
            type="button"
            onClick={() => setMobileSearchOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#2E1E14] hover:bg-[#F3EDE2] transition-colors cursor-pointer"
            aria-label="Toggle search"
          >
            <Search className="w-5 h-5" />
          </button>

          {/* Wishlist Button */}
          <button
            type="button"
            onClick={onOpenWishlist}
            className="relative inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#2E1E14] hover:bg-[#F3EDE2] border border-transparent hover:border-[#B5832D]/25 transition-colors cursor-pointer"
            aria-label={`Wishlist (${wishlistCount} saved items)`}
          >
            <Heart className="w-5 h-5" />
            {wishlistCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#B5832D] text-white text-[11px] font-bold flex items-center justify-center tabular-nums">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Google Account & Drive Vault Button */}
          <button
            type="button"
            onClick={onOpenVault}
            className="inline-flex items-center gap-1.5 h-10 px-2.5 sm:px-3 rounded-lg text-[#2E1E14] bg-[#F3EDE2] hover:bg-[#EAE0CE] border border-[#B5832D]/25 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            aria-label={user ? 'Open Sacred Drive Vault' : 'Sign in with Google'}
          >
            <FolderOpen className="w-4 h-4 text-[#C85A17]" />
            <span className="text-xs sm:text-sm font-medium hidden sm:inline">
              {user ? 'Drive Vault' : 'Sign In'}
            </span>
          </button>

          {/* Shopping Cart Button */}
          <button
            type="button"
            onClick={onOpenCart}
            className="relative inline-flex items-center gap-2 h-10 px-3.5 rounded-lg bg-[#2E1E14] text-[#FAF7F2] hover:bg-[#432C1E] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            aria-label={`Open shopping bag (${cartCount} items)`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="text-sm font-medium hidden sm:inline">Bag</span>
            <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-[#C85A17] text-white text-xs font-semibold flex items-center justify-center tabular-nums">
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Search Bar Drawer */}
      {mobileSearchOpen && (
        <div className="md:hidden border-t border-[#B5832D]/20 px-4 py-3 bg-[#FAF7F2]">
          <div className="relative flex items-center">
            <Search className="w-4 h-4 text-[#634B3B] absolute left-3 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search Karungali, Japmalas, Rudraksha..."
              aria-label="Search sacred items"
              className="w-full h-10 pl-9 pr-8 text-sm bg-[#F3EDE2] text-[#2E1E14] placeholder-[#634B3B]/75 rounded-lg border border-[#B5832D]/25 focus:outline-none focus:border-[#C85A17]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute right-2.5 text-[#634B3B]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Mobile Category Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile categories"
          className="lg:hidden border-t border-[#B5832D]/20 bg-[#FAF7F2] px-4 py-3 flex flex-col gap-1"
        >
          <button
            type="button"
            onClick={() => {
              onSelectCategory('All');
              setMobileMenuOpen(false);
            }}
            className={`text-left px-3 py-2.5 rounded-md text-sm font-medium ${
              activeCategory === 'All'
                ? 'bg-[#F3EDE2] text-[#C85A17]'
                : 'text-[#2E1E14] hover:bg-[#F3EDE2]'
            }`}
          >
            All Sacred Items
          </button>
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => {
                onSelectCategory(category);
                setMobileMenuOpen(false);
              }}
              className={`text-left px-3 py-2.5 rounded-md text-sm font-medium ${
                activeCategory === category
                  ? 'bg-[#F3EDE2] text-[#C85A17]'
                  : 'text-[#2E1E14] hover:bg-[#F3EDE2]'
              }`}
            >
              {category}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}
