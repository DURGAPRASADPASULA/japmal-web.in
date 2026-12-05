/**
 * Security Rules Verification Specification for Vanamala
 * Verifies all 12 Dirty Dozen adversarial payloads against firestore.rules invariants.
 */

export interface DirtyDozenCase {
  id: number;
  name: string;
  collectionPath: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  authUid: string | null;
  emailVerified: boolean;
  payload?: Record<string, unknown>;
  expectedOutcome: 'PERMISSION_DENIED';
}

export const DIRTY_DOZEN_CASES: DirtyDozenCase[] = [
  {
    id: 1,
    name: 'Unauthenticated wishlist write',
    collectionPath: 'users/user-1/wishlist/karungali-original-108',
    operation: 'create',
    authUid: null,
    emailVerified: false,
    payload: { userId: 'user-1', productId: 'karungali-original-108' },
    expectedOutcome: 'PERMISSION_DENIED',
  },
  {
    id: 2,
    name: 'Cross-user PII order read',
    collectionPath: 'users/user-1/orders/ord-1001',
    operation: 'get',
    authUid: 'user-2',
    emailVerified: true,
    expectedOutcome: 'PERMISSION_DENIED',
  },
  {
    id: 3,
    name: 'UID spoofing in order payload',
    collectionPath: 'users/user-2/orders/ord-1002',
    operation: 'create',
    authUid: 'user-2',
    emailVerified: true,
    payload: {
      userId: 'user-1',
      orderNumber: 'VM-1002',
      status: 'confirmed',
      paymentMethod: 'UPI',
      subtotal: 1290,
      shippingFee: 99,
      total: 1389,
      hasEnergization: false,
      itemCount: 1,
      itemLines: ['Original 108-Bead Karungali Mala x 1'],
      recipientName: 'Spoof User',
      phone: '9999999999',
      street: '12 Main Rd',
      city: 'Chennai',
      state: 'Tamil Nadu',
      pincode: '600001',
    },
    expectedOutcome: 'PERMISSION_DENIED',
  },
  {
    id: 4,
    name: 'Shadow field injection on wishlist',
    collectionPath: 'users/user-1/wishlist/karungali-original-108',
    operation: 'create',
    authUid: 'user-1',
    emailVerified: true,
    payload: {
      userId: 'user-1',
      productId: 'karungali-original-108',
      isAdmin: true,
    },
    expectedOutcome: 'PERMISSION_DENIED',
  },
  {
    id: 5,
    name: 'Client-forged timestamp on order',
    collectionPath: 'users/user-1/orders/ord-1003',
    operation: 'create',
    authUid: 'user-1',
    emailVerified: true,
    payload: {
      userId: 'user-1',
      orderNumber: 'VM-1003',
      status: 'confirmed',
      createdAt: '2020-01-01T00:00:00Z',
    },
    expectedOutcome: 'PERMISSION_DENIED',
  },
  {
    id: 6,
    name: 'Terminal status tampering via order update',
    collectionPath: 'users/user-1/orders/ord-1001',
    operation: 'update',
    authUid: 'user-1',
    emailVerified: true,
    payload: { total: 1 },
    expectedOutcome: 'PERMISSION_DENIED',
  },
  {
    id: 7,
    name: 'Unverified email bypass on review create',
    collectionPath: 'reviews/rev-unverified',
    operation: 'create',
    authUid: 'user-1',
    emailVerified: false,
    payload: {
      userId: 'user-1',
      productId: 'karungali-original-108',
      author: 'Test',
      city: 'Pune',
      rating: 5,
      variantBought: '8mm',
      comment: 'Great mala',
    },
    expectedOutcome: 'PERMISSION_DENIED',
  },
  {
    id: 8,
    name: 'Oversized / invalid document ID poisoning',
    collectionPath: `reviews/${'a'.repeat(160)}`,
    operation: 'create',
    authUid: 'user-1',
    emailVerified: true,
    expectedOutcome: 'PERMISSION_DENIED',
  },
  {
    id: 9,
    name: 'Oversized comment string (> 1000 chars)',
    collectionPath: 'reviews/rev-long',
    operation: 'create',
    authUid: 'user-1',
    emailVerified: true,
    payload: {
      userId: 'user-1',
      productId: 'karungali-original-108',
      author: 'Test',
      city: 'Pune',
      rating: 5,
      variantBought: '8mm',
      comment: 'x'.repeat(1005),
    },
    expectedOutcome: 'PERMISSION_DENIED',
  },
  {
    id: 10,
    name: 'Unbounded array (> 25 items) in order',
    collectionPath: 'users/user-1/orders/ord-1004',
    operation: 'create',
    authUid: 'user-1',
    emailVerified: true,
    payload: {
      itemLines: Array.from({ length: 30 }, (_, i) => `Item ${i}`),
    },
    expectedOutcome: 'PERMISSION_DENIED',
  },
  {
    id: 11,
    name: 'Invalid PIN code pattern',
    collectionPath: 'users/user-1/orders/ord-1005',
    operation: 'create',
    authUid: 'user-1',
    emailVerified: true,
    payload: { pincode: 'ABC123' },
    expectedOutcome: 'PERMISSION_DENIED',
  },
  {
    id: 12,
    name: 'Non-owner review deletion attempt',
    collectionPath: 'reviews/rev-owned-by-u1',
    operation: 'delete',
    authUid: 'user-2',
    emailVerified: true,
    expectedOutcome: 'PERMISSION_DENIED',
  },
];
