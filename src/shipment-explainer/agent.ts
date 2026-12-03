import OpenAI from 'openai';
import { z } from 'zod';

import { loadShipmentExplainerInstruction } from './instructions.js';
import { ShipmentSnapshotSchema } from './types.js';

const ModelIdentifierSchema = z.string().trim().min(1);

/**
 * Requests a staff-reviewable shipment explanation from a validated snapshot.
 * @param model The caller-selected OpenAI model identifier.
 * @param snapshot The caller-supplied tracking snapshot.
 * @returns The completed model draft, without sending it to a customer.
 * @throws
 * - The model did not return a usable shipment draft.
 */
export const draftShipmentExplanation = async (
  model: string,
  snapshot: unknown,
): Promise<string> => {
  const validatedModel = ModelIdentifierSchema.parse(model);
  const validatedSnapshot = ShipmentSnapshotSchema.parse(snapshot);
  const client = new OpenAI();

  const response = await client.responses.create({
    model: validatedModel,
    instructions: await loadShipmentExplainerInstruction(),
    input: JSON.stringify(validatedSnapshot),
    store: false,
  });

  const draft = response.output_text;
  if (response.status !== 'completed' || draft.trim().length === 0) {
    throw new Error('The model did not return a usable shipment draft.');
  }

  return draft;
};
