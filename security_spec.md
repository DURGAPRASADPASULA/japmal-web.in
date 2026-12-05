# Vanamala Firestore Security Specification

## 1. Data Invariants
1. **Strict Ownership of Private Collections**: `users/{userId}/wishlist/{productId}` and `users/{userId}/orders/{orderId}` can only be read, listed, created, or modified (wishlist delete only) by the verified owner (`request.auth.uid == userId && request.auth.token.email_verified == true`), and `resource.data.userId == request.auth.uid` must match on every document.
2. **Immutable Order Receipts**: Once created with `status: 'confirmed'` and server timestamp `createdAt == request.time`, a `SacredOrder` cannot be altered or deleted by clients.
3. **Bounded Payloads & Strict Keys**: Every collection enforces exact `keys().hasAll(...)` and `keys().hasOnly(...)` constraints with `.size()` limits on all strings and bounded arrays (`itemLines.size() <= 25`).
4. **Verified Review Authorship**: Public `reviews/{reviewId}` documents require a verified Google user (`email_verified == true`) whose `request.auth.uid` matches `userId`, with ratings bounded to integers `1..5` and no PII stored.

## 2. "Dirty Dozen" Adversarial Payloads (Must Return PERMISSION_DENIED)
1. **Unauthenticated Wishlist Write**: Unauthenticated `create` at `users/u1/wishlist/karungali-original-108`.
2. **Cross-User PII Order Read**: Signed-in user `u2` attempting `get` or `list` on `users/u1/orders`.
3. **UID Spoofing on Order Create**: Signed-in user `u2` writing `userId: "u1"` inside `users/u2/orders/ord1`.
4. **Shadow Field Injection on Wishlist**: Adding `{ isVerified: true }` or `{ role: "admin" }` alongside required fields.
5. **Client-Forged Timestamp on Order**: Sending a custom client timestamp instead of `request.time` (`serverTimestamp()`).
6. **Terminal Status Tampering**: Attempting `create` on `SacredOrder` with `status: "shipped"` or `update` to alter `total`.
7. **Unverified Email Bypass**: Authenticated user with `email_verified: false` attempting to create an order or review.
8. **1.5KB Document ID Poisoning**: Attempting `get` or `create` with a 200+ character document ID or invalid characters (`../admin`).
9. **Oversized Comment Denial-of-Wallet**: Submitting a `ProductReview` with `comment` > 1,000 characters.
10. **Unbounded Array Attack on Order**: Submitting `SacredOrder` with `itemLines` > 25 elements or non-string element `itemLines[0] = 123`.
11. **Invalid PIN Code Pattern**: Submitting `SacredOrder` with `pincode: "ABC123"` instead of 6 digits `^[0-9]{6}$`.
12. **Review Hijack Delete**: User `u2` attempting `delete` on `reviews/rev1` owned by `u1`.
