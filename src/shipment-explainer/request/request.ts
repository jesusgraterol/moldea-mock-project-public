import { z } from 'zod';

import { ShipmentSnapshotSchema } from '../types.js';

const ModelIdentifierSchema = z.string().trim().min(1);

/**
 * Validates and serializes the caller's inputs before transport is initialized.
 * @param model The caller-selected model identifier.
 * @param snapshot The untrusted tracking snapshot.
 * @returns The model and serialized snapshot for a shipment draft.
 */
export const prepareShipmentDraftInput = (
  model: string,
  snapshot: unknown,
): { model: string; input: string } => {
  const validatedModel = ModelIdentifierSchema.parse(model);
  const validatedSnapshot = ShipmentSnapshotSchema.parse(snapshot);
  return { model: validatedModel, input: JSON.stringify(validatedSnapshot) };
};
