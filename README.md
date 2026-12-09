# HumanFirst AI

**AI should adapt to humanity. Humanity should not have to surrender itself to adapt to AI.**

HumanFirst AI is an independent early-stage open-source project led by Brandi Fox, exploring a model-independent intervention layer for equitable AI access, informed digital trust, and human agency. It is separate from proprietary LabOS and its curriculum.

## Try the proof of concept

Serve the static demo directory locally:
```sh
python -m http.server 8000 --directory demo
```
Open http://localhost:8000. To deploy to Netlify, import this GitHub repository, select main, leave the build command empty, and publish the demo directory (netlify.toml is included).

### What works in v0.1

- Equity: compare fixed, scenario-specific guidance for three proficiency levels while preserving shared essential facts.
- Trust: locally inspect and redact a limited set of identifier patterns and run a deterministic consent-policy check.
- Agency: switch between illustrative answer, collaborate and think modes; practice independent reasoning.
- Impact report: live local interaction indicators, practice-question feedback, identifier counts before/after redaction, consent decisions, and privacy-preserving JSON export. Illustrative research outputs are labeled hypothetical and are not combined with session metrics.
- HumanFirst AI Profile: establish guidance level, communication style, privacy preview behavior and agency mode before entering the lab; apply to start a new local session or export preferences independently.
- Core: import reusable JavaScript functions from demo/core/humanfirst.js. No server, provider API, accounts or analytics are needed.

**Limitations:** This is a working interaction prototype, not a live model integration, security certification, validated benchmark or completed research study. The baseline and adapted responses are authored fixtures, not a fair model performance comparison. The identifier detector can miss sensitive information. The policy gate demonstrates application-controlled checks only. Communication changes a separate authored style example; privacy preferences change when the local minimized-text preview runs. No provider policy is enforced outside the reference application. No participant data is collected.

## Why this matters

Equitable access is not merely access to an AI product. We ask whether different proficiency groups benefit, whether users understand data exposure, and whether AI supports independent human reasoning.

Our proposed differentiation is a portable, user-controlled intervention layer plus community-tested outcomes, rather than another static model leaderboard. Novelty and effectiveness remain hypotheses.

## Architecture

Human → HumanFirst AI Profile → Equity / Trust / Agency engines → local Impact Report. Live model adapters and research evaluation remain planned.

The browser-based core is the first implementation. Planned stages add an audited backend adapter, server-side policy enforcement, consented research workflows and independent deployment. See [architecture](docs/architecture.md), [research plan](docs/research.md), [roadmap](ROADMAP.md), and [security](SECURITY.md).

## Development

Run `node --test tests/core.test.js` with Node 20 or newer. No npm dependencies are required.

## License

Apache License 2.0. See LICENSE. This repository does not contain LabOS code, private curricula, participant records or API keys.
