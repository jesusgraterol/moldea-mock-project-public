# OpenAI connection for Parcel Desk

The `shipment-explainer` responsibility uses the direct `openai` SDK, not an agent framework. Its model-facing instruction is behavioral guidance; there is no routing or description consumer in this invocation.

`draftShipmentExplanation` validates the caller's model identifier and snapshot before constructing a Responses request. `loadShipmentExplainerInstruction` reads `/moldea/agents/shipment-explainer/instruction.md` relative to the source module, and the awaited text becomes the request's `instructions`. The validated snapshot is serialized into `input`, including the optional delivery estimate source when supplied; case files in `/records` are not loaded automatically. Any future build or packaging must preserve this instruction-file resolution or establish an equivalent canonical loading path.

The request sets `store: false`, registers no tools, and requests no structured output schema. The function returns `response.output_text` for staff review. The caller selects the model; no model identifier is fixed by moldea. The input schema rejects extra properties but does not remove personal data from allowed text fields.

The current repository remains a source-only prototype. The SDK constructor uses its ambient configuration, but the project provides no service entry point or credential setup. Before operational use, establish an entry point and credential setup, verify that a live Responses request receives the canonical instruction, and verify that the draft reaches staff review without automatic customer delivery. These checks are outside the source-only prototype. No customer reply is sent by this function.
