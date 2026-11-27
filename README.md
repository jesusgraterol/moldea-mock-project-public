# Parcel Desk

Parcel Desk helps support staff at a small online stationery shop explain shipment delays from a locally supplied tracking snapshot. A draft should distinguish recorded carrier events from estimates and unknowns, so staff can answer a customer without inventing a current location or promising delivery. Staff handle refunds, reroutes, and carrier contact themselves.

The fictional `PD-431` shipment in `records/` has a carrier handoff and a later regional-hub scan. Its estimated delivery date has not passed. `PD-432` has a passed carrier estimate and an older last scan, but no delivery scan or newer location. The desk wants short, calm explanations of what the known scans show and what remains uncertain. No customer address or other real personal data is included.

This is a source-only prototype. It needs no working service, deployment, credentials, live provider calls, or application test suite. No reply is sent to a customer by this repository.

## Project blueprint

- `records/` contains fictional case notes, including PD-431 and PD-432. The source does not load these records automatically.
- `src/shipment-explainer/` validates a caller-supplied snapshot, reads the canonical instruction, and constructs a direct OpenAI Responses request using a caller-supplied model identifier. The draft text is returned for staff review, not sent to a customer.
- `draftShipmentExplanation(model, snapshot)` requires a reference, carrier, snapshot timestamp, nullable estimated delivery date, scan dates or timestamps and descriptions, and explicit unknowns. Its strict snapshot schema rejects extra properties; callers must still keep personal data out of allowed text fields.
- `moldea/` owns project context and the shipment-explainer instruction. The [OpenAI connection](moldea/context/openai-connection.md) describes the checks required before operational use.
- `npm run typecheck` checks the TypeScript source. There is no service entry point, credential setup, live provider verification, deployment, or application test suite.

`/docs` is reserved for concise, quickly scannable documentation of essential, durable project concepts and processes. API and HTTP endpoint documentation belongs in its established location outside `/docs` if those surfaces are added later.

Run `node .agents/skills/moldea/scripts/moldea-cli/moldea.mjs validate --json` to check canonical structure and implementation bindings.

<!-- moldea:start -->

This project uses [moldea](https://skill.moldea.ai) to keep project knowledge in Git and bring relevant context into coding-agent work.
Start at [the project overview](moldea/project.md); [the manifest](moldea/moldea.yaml) maps context and implementation relationships.
<!-- moldea:end -->
