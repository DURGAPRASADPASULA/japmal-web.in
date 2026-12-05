import {
  BEAD_SIZE_UPCHARGE,
  CAPPING_UPCHARGE,
  PRAN_PRATISHTHA_FEE,
} from '../data/products';
import { BeadSize, CappingMaterial, Product } from '../types/store';

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function calculateVariantPrice(
  product: Product,
  beadSize: BeadSize,
  capping: CappingMaterial,
  pranPratishtha: boolean
): number {
  let price = product.basePrice;

  if (product.supportsBeadSizes) {
    const defaultSizeUpcharge = BEAD_SIZE_UPCHARGE[product.defaultBeadSize];
    const selectedSizeUpcharge = BEAD_SIZE_UPCHARGE[beadSize];
    price += selectedSizeUpcharge - defaultSizeUpcharge;
  }

  if (product.supportsCapping) {
    const defaultCapUpcharge = CAPPING_UPCHARGE[product.defaultCapping];
    const selectedCapUpcharge = CAPPING_UPCHARGE[capping];
    price += selectedCapUpcharge - defaultCapUpcharge;
  }

  if (product.supportsPranPratishtha && pranPratishtha) {
    price += PRAN_PRATISHTHA_FEE;
  }

  return Math.max(price, 100);
}
