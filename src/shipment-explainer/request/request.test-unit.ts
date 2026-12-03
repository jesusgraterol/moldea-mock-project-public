import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ZodError } from 'zod';

import { prepareShipmentDraftInput } from './request.js';

const snapshot = {
  reference: 'PD-432',
  carrier: 'Fictional Carrier',
  snapshotTakenAt: '2026-12-01T12:00:00Z',
  estimatedDeliveryDate: null,
  scans: [{ occurredAt: '2026-11-28', description: 'Accepted' }],
  unknowns: ['No newer carrier scan'],
};

test('passes the trimmed model and only the supplied snapshot to the transport', () => {
  const request = prepareShipmentDraftInput('  caller-model  ', snapshot);
  assert.equal(request.model, 'caller-model');
  assert.deepEqual(JSON.parse(request.input), snapshot);
});

test('rejects a blank model identifier before preparing a request', () => {
  assert.throws(() => prepareShipmentDraftInput(' ', snapshot), ZodError);
});

test('rejects fields outside the closed snapshot contract', () => {
  assert.throws(() => prepareShipmentDraftInput('caller-model', {
    ...snapshot,
    unrelatedField: 'out of scope',
  }), ZodError);
});
