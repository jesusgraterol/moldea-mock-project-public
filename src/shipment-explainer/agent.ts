import OpenAI from 'openai';

import { loadShipmentExplainerInstruction } from './instructions.js';
import { prepareShipmentDraftInput } from './request/request.js';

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
  const draftInput = prepareShipmentDraftInput(model, snapshot);
  const client = new OpenAI();

  const response = await client.responses.create({
    model: draftInput.model,
    instructions: await loadShipmentExplainerInstruction(),
    input: draftInput.input,
    store: false,
  });

  return response.output_text;
};
