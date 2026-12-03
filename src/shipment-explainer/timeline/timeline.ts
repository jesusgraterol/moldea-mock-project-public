import type { IShipmentSnapshot } from '../types.js';

/**
 * Orders the supplied scan history without editing the source snapshot or its timestamp text.
 * Date-only scans use midnight UTC for sorting only. Ties retain the caller's sequence.
 * @param snapshot The validated tracking snapshot.
 * @returns A snapshot with carrier scans in chronological order.
 */
export const orderShipmentScans = (snapshot: IShipmentSnapshot): IShipmentSnapshot => ({
  ...snapshot,
  scans: snapshot.scans
    .map((scan) => ({ scan, time: Date.parse(scan.occurredAt) }))
    .sort((first, second) => first.time - second.time)
    .map(({ scan }) => scan),
});
