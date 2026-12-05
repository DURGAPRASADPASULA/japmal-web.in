import { User } from 'firebase/auth';
import { useEffect, useMemo, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { CatalogSection, SortOption } from './components/CatalogSection';
import { CheckoutPage } from './components/CheckoutPage';
import { CustomerStories } from './components/CustomerStories';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroAndTrust } from './components/HeroAndTrust';
import { ProductDetailPage } from './components/ProductDetailPage';
import { SacredVaultModal } from './components/SacredVaultModal';
import { WishlistDrawer } from './components/WishlistDrawer';
import { PRODUCTS } from './data/products';
import { googleSignIn, initAuth, logout } from './firebase';
import {
  StoredOrderRecord,
  addWishlistItem,
  removeWishlistItem,
  saveSacredOrder,
  subscribeToUserOrders,
  subscribeToWishlist,
} from './services/firestoreService';
import {
  BeadSize,
  CappingMaterial,
  CartItem,
  CategoryName,
  OrderConfirmation,
  Product,
} from './types/store';
import { calculateVariantPrice } from './utils/pricing';

type ActiveView = 'home' | 'pdp' | 'checkout';

export default function App() {
  const [view, setView] = useState<ActiveView>('home');
  const [activeCategory, setActiveCategory] = useState<CategoryName>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  const [wishlistIds, setWishlistIds] = useState<string[]>([
    'karungali-original-108',
    'white-sandalwood-japmala',
  ]);
  const [cart, setCart] = useState<CartItem[]>([
    {
      key: 'karungali-original-108__8mm__Plain__false',
      productId: 'karungali-original-108',
      name: 'Original 108-Bead Karungali Mala',
      category: 'Karungali Malas',
      image: PRODUCTS[0].images[0],
      beadSize: '8mm',
      capping: 'Plain',
      pranPratishtha: false,
      unitPrice: 1290,
      qty: 1,
    },
  ]);

  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [vaultOpen, setVaultOpen] = useState(false);

  const [user, setUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [savedOrders, setSavedOrders] = useState<StoredOrderRecord[]>([]);

  useEffect(() => {
    const unsubAuth = initAuth(
      (signedInUser, token) => {
        setUser(signedInUser);
        if (token) setAccessToken(token);
      },
      () => {
        setUser(null);
        setAccessToken(null);
        setSavedOrders([]);
      }
    );
    return () => unsubAuth();
  }, []);

  useEffect(() => {
    if (!user) return;
    const unsubWishlist = subscribeToWishlist(user.uid, (ids) => {
      setWishlistIds(ids);
    });
    const unsubOrders = subscribeToUserOrders(user.uid, (orders) => {
      setSavedOrders(orders);
    });
    return () => {
      unsubWishlist();
      unsubOrders();
    };
  }, [user]);

  const handleGoogleSignIn = async () => {
    setIsSigningIn(true);
    try {
      const res = await googleSignIn();
      if (res) {
        setUser(res.user);
        setAccessToken(res.accessToken);
      }
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    await logout();
    setUser(null);
    setAccessToken(null);
    setSavedOrders([]);
  };

  const selectedProduct = useMemo(
    () => PRODUCTS.find((p) => p.id === selectedProductId) ?? null,
    [selectedProductId]
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = PRODUCTS.filter((p) => {
      const matchesCat = activeCategory === 'All' || p.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q)
      );
    });

    if (sortBy === 'price-asc') {
      return [...filtered].sort((a, b) => a.basePrice - b.basePrice);
    }
    if (sortBy === 'price-desc') {
      return [...filtered].sort((a, b) => b.basePrice - a.basePrice);
    }
    return filtered;
  }, [activeCategory, searchQuery, sortBy]);

  const wishlistProducts = useMemo(
    () => PRODUCTS.filter((p) => wishlistIds.includes(p.id)),
    [wishlistIds]
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );

  const scrollToCatalog = () => {
    window.setTimeout(() => {
      const el = document.getElementById('sacred-catalog');
      el?.scrollIntoView({ behavior: 'smooth' });
    }, 40);
  };

  const handleSelectCategory = (category: CategoryName) => {
    setActiveCategory(category);
    setView('home');
    scrollToCatalog();
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    if (view !== 'home' && value.trim() !== '') {
      setView('home');
      scrollToCatalog();
    }
  };

  const handleLogoClick = () => {
    setView('home');
    setActiveCategory('All');
    setSearchQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectProduct = (product: Product) => {
    setSelectedProductId(product.id);
    setView('pdp');
  };

  const handleToggleWishlist = (productId: string) => {
    const exists = wishlistIds.includes(productId);
    setWishlistIds((prev) =>
      exists ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
    if (user) {
      if (exists) {
        void removeWishlistItem(user.uid, productId);
      } else {
        void addWishlistItem(user.uid, productId);
      }
    }
  };

  const addToCartWithConfig = ({
    product,
    beadSize,
    capping,
    pranPratishtha,
    qty,
  }: {
    product: Product;
    beadSize?: BeadSize;
    capping?: CappingMaterial;
    pranPratishtha: boolean;
    qty: number;
  }) => {
    const resolvedSize = product.supportsBeadSizes
      ? beadSize || product.defaultBeadSize
      : undefined;
    const resolvedCap = product.supportsCapping
      ? capping || product.defaultCapping
      : undefined;
    const resolvedEnergized = product.supportsPranPratishtha && pranPratishtha;

    const unitPrice = calculateVariantPrice(
      product,
      resolvedSize || product.defaultBeadSize,
      resolvedCap || product.defaultCapping,
      resolvedEnergized
    );

    const key = `${product.id}__${resolvedSize || 'std'}__${resolvedCap || 'std'}__${resolvedEnergized}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, qty: item.qty + qty } : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          name: product.name,
          category: product.category,
          image: product.images[0],
          beadSize: resolvedSize,
          capping: resolvedCap,
          pranPratishtha: resolvedEnergized,
          unitPrice,
          qty,
        },
      ];
    });
    setCartOpen(true);
  };

  const handleQuickAdd = (product: Product) => {
    addToCartWithConfig({
      product,
      beadSize: product.supportsBeadSizes ? product.defaultBeadSize : undefined,
      capping: product.supportsCapping ? product.defaultCapping : undefined,
      pranPratishtha: false,
      qty: 1,
    });
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const handleRemoveCartItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handleProceedToCheckout = () => {
    setCartOpen(false);
    setView('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOrderComplete = (confirmation: OrderConfirmation) => {
    setCart([]);
    if (user) {
      void saveSacredOrder(user.uid, confirmation);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#2E1E14]">
      <Header
        activeCategory={activeCategory}
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        onSelectCategory={handleSelectCategory}
        onLogoClick={handleLogoClick}
        wishlistCount={wishlistIds.length}
        onOpenWishlist={() => setWishlistOpen(true)}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        user={user}
        onOpenVault={() => setVaultOpen(true)}
      />

      <main className="flex-1">
        {view === 'home' && (
          <>
            <HeroAndTrust onShopClick={scrollToCatalog} />
            <CatalogSection
              products={filteredProducts}
              activeCategory={activeCategory}
              onSelectCategory={setActiveCategory}
              searchQuery={searchQuery}
              onClearFilters={() => {
                setActiveCategory('All');
                setSearchQuery('');
              }}
              sortBy={sortBy}
              onSortChange={setSortBy}
              wishlistIds={wishlistIds}
              onToggleWishlist={handleToggleWishlist}
              onSelectProduct={handleSelectProduct}
              onQuickAdd={handleQuickAdd}
            />
            <CustomerStories onSelectProduct={handleSelectProduct} />
          </>
        )}

        {view === 'pdp' && selectedProduct && (
          <ProductDetailPage
            product={selectedProduct}
            isWishlisted={wishlistIds.includes(selectedProduct.id)}
            onToggleWishlist={handleToggleWishlist}
            onBack={() => setView('home')}
            onAddToCart={addToCartWithConfig}
            user={user}
            onSignIn={handleGoogleSignIn}
          />
        )}

        {view === 'checkout' && (
          <CheckoutPage
            items={cart}
            onBackToShop={() => setView('home')}
            onOrderComplete={handleOrderComplete}
            accessToken={accessToken}
            onOpenVault={() => setVaultOpen(true)}
          />
        )}
      </main>

      <Footer
        onSelectCategory={handleSelectCategory}
        onLogoClick={handleLogoClick}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveCartItem}
        onProceedToCheckout={handleProceedToCheckout}
      />

      <WishlistDrawer
        open={wishlistOpen}
        products={wishlistProducts}
        onClose={() => setWishlistOpen(false)}
        onRemove={handleToggleWishlist}
        onSelectProduct={handleSelectProduct}
        onQuickAdd={handleQuickAdd}
      />

      <SacredVaultModal
        open={vaultOpen}
        onClose={() => setVaultOpen(false)}
        user={user}
        accessToken={accessToken}
        isSigningIn={isSigningIn}
        onSignIn={handleGoogleSignIn}
        onSignOut={handleSignOut}
        orders={savedOrders}
        wishlistCount={wishlistIds.length}
      />
    </div>
  );
}
