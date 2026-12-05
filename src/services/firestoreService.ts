import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore';
import { OperationType, db, handleFirestoreError } from '../firebase';
import { OrderConfirmation, ProductReview } from '../types/store';

export interface StoredOrderRecord {
  id: string;
  orderNumber: string;
  status: string;
  paymentMethod: string;
  subtotal: number;
  shippingFee: number;
  total: number;
  hasEnergization: boolean;
  itemCount: number;
  itemLines: string[];
  recipientName: string;
  street: string;
  city: string;
  state: string;
  pincode: string;
  createdAtText: string;
  createdAtMs: number;
}

const VALID_ID_RE = /^[a-zA-Z0-9_-]+$/;
const VALID_PRODUCT_ID_RE = /^[a-z0-9-]+$/;
const VALID_ORDER_NUMBER_RE = /^VM-[0-9]{4,8}$/;
const VALID_PINCODE_RE = /^[0-9]{6}$/;

function clampText(val: string, maxLen: number): string {
  return val.trim().slice(0, maxLen);
}

export function subscribeToWishlist(
  userId: string,
  onChange: (productIds: string[]) => void
): () => void {
  const path = `users/${userId}/wishlist`;
  const q = query(collection(db, path), where('userId', '==', userId));
  return onSnapshot(
    q,
    (snapshot) => {
      const ids = snapshot.docs.map((d) => d.id);
      onChange(ids);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  );
}

export async function addWishlistItem(
  userId: string,
  productId: string
): Promise<void> {
  if (!VALID_ID_RE.test(userId) || !VALID_PRODUCT_ID_RE.test(productId)) {
    throw new Error('Invalid wishlist identifier.');
  }
  const path = `users/${userId}/wishlist/${productId}`;
  try {
    await setDoc(doc(db, path), {
      userId: clampText(userId, 128),
      productId: clampText(productId, 64),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function removeWishlistItem(
  userId: string,
  productId: string
): Promise<void> {
  const path = `users/${userId}/wishlist/${productId}`;
  try {
    await deleteDoc(doc(db, path));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function saveSacredOrder(
  userId: string,
  confirmation: OrderConfirmation
): Promise<void> {
  if (!VALID_ID_RE.test(userId)) {
    throw new Error('Invalid user identifier.');
  }
  const safeOrderId = confirmation.orderNumber.replace(/[^a-zA-Z0-9_-]/g, '');
  const path = `users/${userId}/orders/${safeOrderId}`;
  const cleanPincode = confirmation.address.pincode.replace(/\D/g, '').slice(0, 6);
  if (!VALID_PINCODE_RE.test(cleanPincode)) {
    throw new Error('Invalid 6-digit PIN code.');
  }

  const boundedLines = confirmation.items.slice(0, 25).map((item) =>
    clampText(
      `${item.name} x ${item.qty}${item.beadSize ? ` (${item.beadSize})` : ''}${
        item.capping ? ` [${item.capping}]` : ''
      }${item.pranPratishtha ? ' + Pran Pratishtha' : ''}`,
      200
    )
  );

  const totalCount = Math.min(
    100,
    Math.max(
      1,
      confirmation.items.reduce((sum, i) => sum + i.qty, 0)
    )
  );

  try {
    await setDoc(doc(db, path), {
      userId: clampText(userId, 128),
      orderNumber: clampText(confirmation.orderNumber, 24),
      status: 'confirmed',
      paymentMethod: confirmation.paymentMethod,
      subtotal: Math.max(0, Math.round(confirmation.subtotal)),
      shippingFee: Math.max(0, Math.round(confirmation.shippingFee)),
      total: Math.max(1, Math.round(confirmation.total)),
      hasEnergization: Boolean(confirmation.hasEnergization),
      itemCount: totalCount,
      itemLines: boundedLines,
      recipientName: clampText(confirmation.address.fullName || 'Guest', 120),
      phone: clampText(confirmation.address.phone || '0000000000', 24),
      street: clampText(confirmation.address.street || 'Address', 240),
      city: clampText(confirmation.address.city || 'India', 80),
      state: clampText(confirmation.address.state || 'India', 80),
      pincode: cleanPincode,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

function mapOrderDoc(id: string, data: Record<string, unknown>): {
  tsMs: number;
  record: StoredOrderRecord;
} {
  const createdAtField = data.createdAt as { toDate?: () => Date } | undefined;
  const ts = createdAtField?.toDate ? createdAtField.toDate() : null;
  const tsMs = ts ? ts.getTime() : Date.now();
  return {
    tsMs,
    record: {
      id,
      orderNumber: String(data.orderNumber || id),
      status: String(data.status || 'confirmed'),
      paymentMethod: String(data.paymentMethod || 'UPI'),
      subtotal: Number(data.subtotal || 0),
      shippingFee: Number(data.shippingFee || 0),
      total: Number(data.total || 0),
      hasEnergization: Boolean(data.hasEnergization),
      itemCount: Number(data.itemCount || 1),
      itemLines: Array.isArray(data.itemLines) ? (data.itemLines as string[]) : [],
      recipientName: String(data.recipientName || ''),
      street: String(data.street || ''),
      city: String(data.city || ''),
      state: String(data.state || ''),
      pincode: String(data.pincode || ''),
      createdAtText: ts
        ? ts.toLocaleDateString('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
          })
        : 'Just now',
      createdAtMs: tsMs,
    },
  };
}

export function subscribeToUserOrders(
  userId: string,
  onChange: (orders: StoredOrderRecord[]) => void
): () => void {
  const path = `users/${userId}/orders`;
  const q = query(collection(db, path), where('userId', '==', userId));
  return onSnapshot(
    q,
    (snapshot) => {
      const rows = snapshot.docs.map((d) =>
        mapOrderDoc(d.id, d.data() as Record<string, unknown>)
      );
      rows.sort((a, b) => b.tsMs - a.tsMs);
      onChange(rows.map((r) => r.record));
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  );
}

export function normalizeTrackingNumber(raw: string): string {
  return raw.trim().toUpperCase().replace(/^#/, '');
}

export async function fetchOrderByTrackingNumber(
  userId: string,
  rawTrackingNumber: string
): Promise<StoredOrderRecord | null> {
  if (!VALID_ID_RE.test(userId)) {
    throw new Error('Invalid account identifier.');
  }
  const normalized = normalizeTrackingNumber(rawTrackingNumber);
  if (!VALID_ORDER_NUMBER_RE.test(normalized)) {
    throw new Error(
      'Enter a valid Vanamala order number (e.g. VM-4821).'
    );
  }
  const path = `users/${userId}/orders/${normalized}`;
  try {
    const snap = await getDoc(doc(db, path));
    if (!snap.exists()) {
      return null;
    }
    return mapOrderDoc(snap.id, snap.data() as Record<string, unknown>).record;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
    return null;
  }
}

export function subscribeToProductReviews(
  productId: string,
  onChange: (reviews: ProductReview[]) => void
): () => void {
  const path = 'reviews';
  const q = query(collection(db, path), where('productId', '==', productId));
  return onSnapshot(
    q,
    (snapshot) => {
      const rows = snapshot.docs.map((d) => {
        const data = d.data();
        const ts = data.createdAt?.toDate ? data.createdAt.toDate() : null;
        return {
          tsMs: ts ? ts.getTime() : 0,
          review: {
            id: d.id,
            author: String(data.author || 'Verified Seeker'),
            city: String(data.city || 'India'),
            rating: Number(data.rating || 5),
            date: ts
              ? ts.toLocaleDateString('en-IN', {
                  day: '2-digit',
                  month: 'short',
                  year: 'numeric',
                })
              : 'Recent',
            variantBought: String(data.variantBought || 'Standard'),
            comment: String(data.comment || ''),
          },
        };
      });
      rows.sort((a, b) => b.tsMs - a.tsMs);
      onChange(rows.map((r) => r.review));
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  );
}

export async function submitProductReview(params: {
  userId: string;
  productId: string;
  author: string;
  city: string;
  rating: number;
  variantBought: string;
  comment: string;
}): Promise<void> {
  if (!VALID_ID_RE.test(params.userId) || !VALID_PRODUCT_ID_RE.test(params.productId)) {
    throw new Error('Invalid review parameters.');
  }
  const reviewId = `rev-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  const path = `reviews/${reviewId}`;
  try {
    await setDoc(doc(db, path), {
      userId: clampText(params.userId, 128),
      productId: clampText(params.productId, 64),
      author: clampText(params.author || 'Verified Buyer', 80),
      city: clampText(params.city || 'India', 80),
      rating: Math.min(5, Math.max(1, Math.round(params.rating))),
      variantBought: clampText(params.variantBought || 'Standard', 120),
      comment: clampText(params.comment, 1000),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}
