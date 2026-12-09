# Architecture and open specification

## v0.1 (implemented)
Static web reference application; deterministic ES modules for scenario adaptation, limited identifier inspection, consent gates, interaction fixtures and HumanFirst AI Profile generation. Browser memory holds inputs; no backend, external model calls or analytics. Export creates a local JSON file.

## v0.2 (proposed)
A Python/FastAPI service or equivalent small adapter service with typed request/response contracts, pluggable commercial and local model adapters, and a policy gate enforced before provider dispatch. Treat model output and tool requests as untrusted. Keep access tokens server-side and scoped; never accept arbitrary tool calls. Provider policies must be versioned and sourced. Redaction is best-effort and user review remains necessary. Deny external actions by default without explicit scoped approval. Avoid storing raw prompts by default.

## HumanFirst AI Profile v0.1
The JSON schema is in ../passport/schema.json. It contains preferences, not identity or credentials. Compatible applications must validate untrusted imports and explain which fields are supported. The HumanFirst AI Profile is not a guarantee of provider compliance.

## Evaluation
Use identical underlying model and task across conditions, preregister outcome criteria and compare baseline with intervention. Release non-sensitive synthetic scenarios, evaluation code and aggregate results. No private curriculum or records are included.

## Sustainability
Dependency-minimal reference implementation, versioned schemas, documented adapter contracts, repeatable tests, issue-based maintenance, security review and independent deployments. No proprietary service is required to run the current demo.

The reference flow now applies a profile before the lab. Guidance and assistance mode set the starting controls; communication changes a fixed style example; privacy controls automatic local preview versus manual inspection. The optional sensitive_data_handling field defaults to review; existing v0.1 exports remain valid. External action approval and optional profile sharing defaults are unchanged. Applying a profile starts a fresh report to keep observations associated with the correct preferences. The legacy passport/schema.json path and passport() function are retained for compatibility.
