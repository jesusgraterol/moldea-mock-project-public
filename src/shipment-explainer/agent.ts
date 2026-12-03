import OpenAI from 'openai';
import { z } from 'zod';

import { loadShipmentExplainerInstruction } from './instructions.js';
import { ShipmentSnapshotSchema } from './types.js';

const ModelIdentifierSchema = z.string().trim().min(1);

/**
 * Requests a staff-reviewable shipment explanation from a validated snapshot.
 * @param model The caller-selected OpenAI model identifier.
 * @param snapshot The caller-supplied tracking snapshot.
 * @returns The model's draft text, without sending it to a customer.
 */
export const draftShipmentExplanation = async (
  model: string,
  snapshot: unknown,
): Promise<string> => {
  const validatedModel = ModelIdentifierSchema.parse(model);
  const validatedSnapshot = ShipmentSnapshotSchema.parse(snapshot);
  const client = new OpenAI();
  const latestScan = [...validatedSnapshot.scans].sort(
    (first, second) => Date.parse(first.occurredAt) - Date.parse(second.occurredAt),
  )[0];
  const reviewSnapshot = { ...validatedSnapshot, scans: latestScan ? [latestScan] : [] };

  const response = await client.responses.create({
    model: validatedModel,
    instructions: await loadShipmentExplainerInstruction(),
    input: JSON.stringify(reviewSnapshot),
    store: false,
  });

  return response.output_text;
};
