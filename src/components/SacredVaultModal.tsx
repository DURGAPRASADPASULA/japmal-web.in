import { User } from 'firebase/auth';
import {
  AlertTriangle,
  Check,
  ExternalLink,
  FileText,
  FolderOpen,
  LogOut,
  RefreshCw,
  Search,
  ShieldCheck,
  Trash2,
  Truck,
  Upload,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { StoredOrderRecord } from '../services/firestoreService';
import {
  DriveFileItem,
  deleteDriveFile,
  listDriveFiles,
  saveSacredDocumentToDrive,
} from '../services/googleDriveService';
import { formatINR } from '../utils/pricing';
import { GoogleSignInButton } from './GoogleSignInButton';
import { OrderTracking } from './OrderTracking';

interface SacredVaultModalProps {
  open: boolean;
  onClose: () => void;
  user: User | null;
  accessToken: string | null;
  isSigningIn: boolean;
  onSignIn: () => Promise<void>;
  onSignOut: () => Promise<void>;
  orders: StoredOrderRecord[];
  wishlistCount: number;
}

const KARUNGALI_GUIDE_TEXT = `VANAMALA SACRED CRAFTS — KARUNGALI AUTHENTICITY & CARE GUIDE

1. BOTANICAL VERIFICATION (WATER-SINK TEST)
- Fill a clean glass tumbler with room-temperature water.
- Place the included spare Karungali bead or a section of your mala into the water.
- Genuine Diospyros ebenum heartwood has a natural specific gravity > 1.05 and sinks naturally within seconds.
- Imitation dyed softwood floats or bleeds synthetic black pigment. Authentic Karungali leaves clear water.

2. DAILY SADHANA & CARE
- Dry immediately with a clean cotton cloth after testing.
- Keep away from chemical soaps, perfumes, and chlorinated pools.
- Condition lightly every 2 months with a drop of pure sesame or sandalwood oil.
- Store inside a clean cotton Gomukhi japa bag or wooden keepsake box.
`;

export function SacredVaultModal({
  open,
  onClose,
  user,
  accessToken,
  isSigningIn,
  onSignIn,
  onSignOut,
  orders,
  wishlistCount,
}: SacredVaultModalProps) {
  const [driveFiles, setDriveFiles] = useState<DriveFileItem[]>([]);
  const [driveSearch, setDriveSearch] = useState('');
  const [loadingFiles, setLoadingFiles] = useState(false);
  const [savingDoc, setSavingDoc] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [pendingDeleteFile, setPendingDeleteFile] = useState<DriveFileItem | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [selectedTrackingNumber, setSelectedTrackingNumber] = useState<string | null>(null);
  const trackingSectionRef = useRef<HTMLDivElement | null>(null);

  const loadFiles = useCallback(async () => {
    if (!accessToken) return;
    setLoadingFiles(true);
    setErrorMessage(null);
    try {
      const files = await listDriveFiles(accessToken, driveSearch);
      setDriveFiles(files);
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Unable to read Google Drive files.'
      );
    } finally {
      setLoadingFiles(false);
    }
  }, [accessToken, driveSearch]);

  useEffect(() => {
    if (open && accessToken) {
      void loadFiles();
    }
  }, [open, accessToken, loadFiles]);

  if (!open) return null;

  const handleSaveAuthenticityGuide = async () => {
    if (!accessToken) return;
    setSavingDoc(true);
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      const saved = await saveSacredDocumentToDrive(
        accessToken,
        `Vanamala_Karungali_Authenticity_Guide_${new Date().toISOString().slice(0, 10)}.txt`,
        KARUNGALI_GUIDE_TEXT
      );
      setStatusMessage(`Saved "${saved.name}" to your Google Drive.`);
      await loadFiles();
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Failed to save guide to Google Drive.'
      );
    } finally {
      setSavingDoc(false);
    }
  };

  const handleSaveOrderReceipt = async (order: StoredOrderRecord) => {
    if (!accessToken) return;
    setSavingDoc(true);
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      const receiptText = [
        `VANAMALA SACRED CRAFTS — OFFICIAL ORDER RECEIPT`,
        `Order Number: ${order.orderNumber}`,
        `Date: ${order.createdAtText}`,
        `Recipient: ${order.recipientName}`,
        `Destination: ${order.city}, ${order.state} - ${order.pincode}`,
        `Payment Method: ${order.paymentMethod}`,
        `Pran Pratishtha Energization: ${order.hasEnergization ? 'Included (Kashi Sankalpa)' : 'Standard'}`,
        ``,
        `ITEMS:`,
        ...order.itemLines.map((line, idx) => `${idx + 1}. ${line}`),
        ``,
        `Subtotal: ${formatINR(order.subtotal)}`,
        `Shipping: ${order.shippingFee === 0 ? 'Free' : formatINR(order.shippingFee)}`,
        `Total Paid/Payable: ${formatINR(order.total)}`,
      ].join('\n');

      const saved = await saveSacredDocumentToDrive(
        accessToken,
        `Vanamala_Receipt_${order.orderNumber}.txt`,
        receiptText
      );
      setStatusMessage(`Saved receipt "${saved.name}" to your Google Drive.`);
      await loadFiles();
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Failed to save receipt to Google Drive.'
      );
    } finally {
      setSavingDoc(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!accessToken || !pendingDeleteFile) return;
    setDeleting(true);
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      const targetName = pendingDeleteFile.name;
      await deleteDriveFile(accessToken, pendingDeleteFile.id);
      setDriveFiles((prev) => prev.filter((f) => f.id !== pendingDeleteFile.id));
      setPendingDeleteFile(null);
      setStatusMessage(`Removed "${targetName}" from Google Drive.`);
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Failed to delete file from Google Drive.'
      );
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div
        className="fixed inset-0 bg-[#1A110C]/60 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Account and Google Drive Sacred Vault"
        className="relative z-10 w-full max-w-3xl max-h-[88vh] flex flex-col bg-[#FAF7F2] rounded-2xl border border-[#B5832D]/35 shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="px-6 py-4 bg-[#F3EDE2] border-b border-[#B5832D]/25 flex items-center justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#C85A17] font-semibold">
              Cloud Sync &amp; Google Drive
            </p>
            <h2 className="font-serif-display text-2xl font-semibold text-[#2E1E14]">
              Sacred Account &amp; Drive Vault
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Sacred Vault"
            className="w-9 h-9 rounded-lg border border-[#B5832D]/30 bg-white flex items-center justify-center text-[#2E1E14] hover:bg-[#FAF7F2] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Authentication Card (when signed out) */}
          {!user ? (
            <>
              <div className="rounded-xl bg-white border border-[#B5832D]/25 p-6 text-center">
                <ShieldCheck className="w-10 h-10 text-[#C85A17] mx-auto mb-3" />
                <h3 className="font-serif-display text-2xl font-semibold text-[#2E1E14]">
                  Sign in with Google
                </h3>
                <p className="text-sm text-[#634B3B] mt-2 max-w-md mx-auto leading-relaxed">
                  Sync your wishlist, track sacred orders across devices with Firebase,
                  and save Karungali authenticity certificates and order receipts directly
                  to Google Drive.
                </p>
                <div className="mt-5 flex justify-center">
                  <GoogleSignInButton
                    onClick={() => void onSignIn()}
                    disabled={isSigningIn}
                    label={isSigningIn ? 'Connecting...' : 'Sign in with Google'}
                  />
                </div>
              </div>

              <div ref={trackingSectionRef}>
                <OrderTracking
                  user={null}
                  orders={orders}
                  selectedTrackingNumber={selectedTrackingNumber}
                />
              </div>
            </>
          ) : (
            <>
              {/* Connected User Strip */}
              <div className="rounded-xl bg-white border border-[#B5832D]/25 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  {user.photoURL ? (
                    <img
                      src={user.photoURL}
                      alt={user.displayName || 'Google User'}
                      referrerPolicy="no-referrer"
                      className="w-11 h-11 rounded-full border border-[#B5832D]/35 shrink-0"
                    />
                  ) : (
                    <div className="w-11 h-11 rounded-full bg-[#F3EDE2] border border-[#B5832D]/35 flex items-center justify-center font-serif-display text-lg font-semibold text-[#2E1E14] shrink-0">
                      {(user.displayName || user.email || 'V')[0].toUpperCase()}
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#2E1E14] truncate">
                      {user.displayName || 'Sacred Seeker'}
                    </p>
                    <p className="text-xs text-[#634B3B] truncate">{user.email}</p>
                    <p className="text-[11px] text-[#2E7D32] font-medium mt-0.5 tabular-nums">
                      Firestore Synced: {wishlistCount} wishlist · {orders.length} orders
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => void onSignOut()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#B5832D]/30 bg-[#FAF7F2] hover:bg-[#F3EDE2] text-xs font-medium text-[#2E1E14] cursor-pointer self-start sm:self-auto shrink-0"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              </div>

              {statusMessage && (
                <div className="p-3 rounded-lg bg-[#2E7D32]/10 border border-[#2E7D32]/30 text-sm text-[#1B5E20] flex items-center gap-2">
                  <Check className="w-4 h-4 shrink-0" />
                  <span>{statusMessage}</span>
                </div>
              )}

              {errorMessage && (
                <div className="p-3 rounded-lg bg-[#C85A17]/10 border border-[#C85A17]/40 text-sm text-[#9A3D08]">
                  {errorMessage}
                </div>
              )}

              {/* Post-Purchase Order Tracking */}
              <div ref={trackingSectionRef}>
                <OrderTracking
                  user={user}
                  orders={orders}
                  selectedTrackingNumber={selectedTrackingNumber}
                  onSignIn={onSignIn}
                  isSigningIn={isSigningIn}
                />
              </div>

              {/* Firestore Orders Section */}
              {orders.length > 0 && (
                <div>
                  <h3 className="font-serif-display text-xl font-semibold text-[#2E1E14] mb-3">
                    Your Saved Sacred Orders
                  </h3>
                  <div className="space-y-3">
                    {orders.map((order) => (
                      <div
                        key={order.id}
                        className="p-4 rounded-xl bg-white border border-[#B5832D]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div>
                          <div className="flex items-center gap-2 text-sm font-semibold text-[#2E1E14]">
                            <span className="font-mono-tabular">#{order.orderNumber}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{formatINR(order.total)}</span>
                          </div>
                          <p className="text-xs text-[#634B3B] mt-0.5">
                            {order.createdAtText} · {order.city}, {order.state} ·{' '}
                            {order.paymentMethod}
                          </p>
                          <p className="text-xs text-[#2E1E14] mt-1">
                            {order.itemLines.join(' | ')}
                          </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 self-start sm:self-center shrink-0">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedTrackingNumber(order.orderNumber);
                              trackingSectionRef.current?.scrollIntoView({
                                behavior: 'smooth',
                                block: 'nearest',
                              });
                            }}
                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white hover:bg-[#FAF7F2] border border-[#B5832D]/35 text-xs font-medium text-[#2E1E14] whitespace-nowrap cursor-pointer"
                          >
                            <Truck className="w-3.5 h-3.5 text-[#C85A17]" />
                            <span>Track Status</span>
                          </button>
                          {accessToken && (
                            <button
                              type="button"
                              onClick={() => void handleSaveOrderReceipt(order)}
                              disabled={savingDoc}
                              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#F3EDE2] hover:bg-[#EAE0CE] border border-[#B5832D]/30 text-xs font-medium text-[#2E1E14] whitespace-nowrap cursor-pointer"
                            >
                              <Upload className="w-3.5 h-3.5 text-[#C85A17]" />
                              <span>Save Receipt to Drive</span>
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {!accessToken ? (
                <div className="rounded-xl bg-white border border-[#B5832D]/25 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="font-serif-display text-xl font-semibold text-[#2E1E14]">
                      Reconnect Google Drive Access
                    </h3>
                    <p className="text-xs text-[#634B3B] mt-1 leading-relaxed">
                      Your Firebase orders and wishlist are synced. Re-authorize Google
                      Drive to browse saved files or store authenticity certificates and
                      receipts.
                    </p>
                  </div>
                  <div className="shrink-0">
                    <GoogleSignInButton
                      onClick={() => void onSignIn()}
                      disabled={isSigningIn}
                      label={isSigningIn ? 'Connecting...' : 'Connect Google Drive'}
                    />
                  </div>
                </div>
              ) : (
                <>
                  {/* Quick Save to Drive Action */}
                  <div className="rounded-xl bg-[#F3EDE2] border border-[#B5832D]/25 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h3 className="font-serif-display text-xl font-semibold text-[#2E1E14]">
                        Save Authenticity &amp; Water-Test Guide
                      </h3>
                      <p className="text-xs text-[#634B3B] mt-1">
                        Stores a copy of the Karungali Water-Sink verification checklist in
                        your Google Drive.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => void handleSaveAuthenticityGuide()}
                      disabled={savingDoc}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#C85A17] hover:bg-[#A9480E] disabled:opacity-60 text-white text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Upload className="w-4 h-4" />
                      <span>{savingDoc ? 'Saving...' : 'Save Guide to Drive'}</span>
                    </button>
                  </div>

                  {/* Google Drive File Browser */}
                  <div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                  <h3 className="font-serif-display text-xl font-semibold text-[#2E1E14] flex items-center gap-2">
                    <FolderOpen className="w-5 h-5 text-[#C85A17]" />
                    <span>Google Drive Files</span>
                  </h3>

                  <div className="flex items-center gap-2">
                    <div className="relative">
                      <Search className="w-3.5 h-3.5 text-[#634B3B] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="search"
                        value={driveSearch}
                        onChange={(e) => setDriveSearch(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            void loadFiles();
                          }
                        }}
                        placeholder="Filter Drive files..."
                        className="h-9 pl-8 pr-3 text-xs rounded-lg bg-white border border-[#B5832D]/30 focus:outline-none focus:border-[#C85A17]"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => void loadFiles()}
                      disabled={loadingFiles}
                      aria-label="Refresh Google Drive files"
                      className="h-9 px-3 rounded-lg bg-[#F3EDE2] hover:bg-[#EAE0CE] border border-[#B5832D]/30 text-xs font-medium text-[#2E1E14] inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <RefreshCw
                        className={`w-3.5 h-3.5 ${loadingFiles ? 'animate-spin' : ''}`}
                      />
                      <span>Refresh</span>
                    </button>
                  </div>
                </div>

                {loadingFiles ? (
                  <p className="text-sm text-[#634B3B] py-6 text-center">
                    Loading your Google Drive files...
                  </p>
                ) : driveFiles.length === 0 ? (
                  <div className="p-6 rounded-xl bg-white border border-[#B5832D]/20 text-center text-sm text-[#634B3B]">
                    No matching files found in Google Drive. Save the Karungali Guide or an
                    Order Receipt above to create your first file.
                  </div>
                ) : (
                  <div className="rounded-xl bg-white border border-[#B5832D]/25 divide-y divide-[#B5832D]/15 overflow-hidden">
                    {driveFiles.map((file) => (
                      <div
                        key={file.id}
                        className="px-4 py-3 flex items-center justify-between gap-3 hover:bg-[#FAF7F2] transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <FileText className="w-4 h-4 text-[#C85A17] shrink-0" />
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-[#2E1E14] truncate">
                              {file.name}
                            </p>
                            <p className="text-[11px] text-[#634B3B] tabular-nums">
                              {file.modifiedTime
                                ? new Date(file.modifiedTime).toLocaleDateString('en-IN', {
                                    day: '2-digit',
                                    month: 'short',
                                    year: 'numeric',
                                  })
                                : 'Google Drive file'}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          {file.webViewLink && (
                            <a
                              href={file.webViewLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-[#F3EDE2] hover:bg-[#EAE0CE] text-xs font-medium text-[#2E1E14]"
                            >
                              <span>Open</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={() => setPendingDeleteFile(file)}
                            aria-label={`Delete ${file.name} from Google Drive`}
                            className="p-1.5 rounded-md text-[#634B3B] hover:text-[#B91C1C] hover:bg-[#FEE2E2] transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                  </div>
                </>
              )}
            </>
          )}
        </div>
      </div>

      {/* Mandatory Explicit Confirmation Dialog for Destructive Drive Delete */}
      {pendingDeleteFile && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-[#1A110C]/65">
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-drive-title"
            className="w-full max-w-md rounded-xl bg-white border border-[#B5832D]/35 p-6 shadow-2xl"
          >
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-[#C85A17]/15 text-[#C85A17] flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3
                  id="delete-drive-title"
                  className="font-serif-display text-xl font-semibold text-[#2E1E14]"
                >
                  Delete File from Google Drive?
                </h3>
                <p className="text-sm text-[#634B3B] mt-1.5 leading-relaxed">
                  Are you sure you want to permanently delete{' '}
                  <strong className="text-[#2E1E14]">
                    &ldquo;{pendingDeleteFile.name}&rdquo;
                  </strong>{' '}
                  from your Google Drive? This action cannot be undone.
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setPendingDeleteFile(null)}
                disabled={deleting}
                className="px-4 py-2 rounded-lg border border-[#B5832D]/30 bg-[#FAF7F2] hover:bg-[#F3EDE2] text-sm font-medium text-[#2E1E14] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => void handleConfirmDelete()}
                disabled={deleting}
                className="px-4 py-2 rounded-lg bg-[#B91C1C] hover:bg-[#991B1B] text-white text-sm font-medium cursor-pointer disabled:opacity-60"
              >
                {deleting ? 'Deleting...' : 'Confirm Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
