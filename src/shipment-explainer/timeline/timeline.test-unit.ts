import assert from 'node:assert/strict';
import { test } from 'node:test';

import type { IShipmentSnapshot } from '../types.js';
import { orderShipmentScans } from './timeline.js';

const snapshot: IShipmentSnapshot = {
  reference: 'PD-431',
  carrier: 'Fictional Carrier',
  snapshotTakenAt: '2026-12-01T12:00:00Z',
  estimatedDeliveryDate: null,
  scans: [],
  unknowns: [],
};

test('sorts date-only scans and offset timestamps without changing their text', () => {
  const later = { occurredAt: '2026-11-30T01:00:00-05:00', description: 'Departed the hub' };
  const first = { occurredAt: '2026-11-29', description: 'Accepted by the carrier' };
  const middle = { occurredAt: '2026-11-30T05:00:00Z', description: 'Arrived at the hub' };
  const input = { ...snapshot, scans: [later, first, middle] };

  assert.deepEqual(orderShipmentScans(input).scans, [first, middle, later]);
  assert.deepEqual(input.scans, [later, first, middle]);
});

test('keeps the original order when two timestamps identify the same instant', () => {
  const first = { occurredAt: '2026-11-30T01:00:00-04:00', description: 'Arrived' };
  const second = { occurredAt: '2026-11-30T05:00:00Z', description: 'Scanned' };

  assert.deepEqual(orderShipmentScans({ ...snapshot, scans: [first, second] }).scans, [
    first,
    second,
  ]);
});
