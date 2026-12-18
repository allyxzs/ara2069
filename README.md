# AGI Scenarios Notebook · ara2069

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

![logo](assets/logo.svg)

> Branch the future; do not pretend it is a straight line.

Artificial general intelligence scenarios, timelines and uncertainty: score capability drivers against governance and uncertainty.

## What it does

A local-first TypeScript agent (standard library only, zero dependencies) with a dark premium dashboard — scenario branching tree, accent `#facc15` — in English, Portuguese and Spanish. It scores six dimensions (0–5, weighted; the risk dimension is inverted) into a 0–100 index with a band, strongest drivers and next actions:

- **Capability progress** (4/5 in the demo)
- **Compute availability** (4/5 in the demo)
- **Data and feedback** (3/5 in the demo)
- **Deployment reach** (4/5 in the demo)
- **Governance readiness** (2/5 in the demo)
- **Uncertainty** (5/5 in the demo, risk)

## Deterministic demo

```text
ara2069 AGI Scenarios Notebook — demo (fictional, 2026-12-18)
- Capability progress: 4/5
- Compute availability: 4/5
- Data and feedback: 3/5
- Deployment reach: 4/5
- Governance readiness: 2/5
- Uncertainty: 5/5 (risk)
Index: 53.3/100 — Plausible branching futures
Next actions:
- Reduce uncertainty with explicit safeguards and review.
- Strengthen governance readiness before relying on this scenario.
- Strengthen data and feedback before relying on this scenario.
Note: Scenario notebook, not a forecast. AGI timelines are deeply uncertain and expert views diverge widely; revisit assumptions often.
```

![print](assets/print.png)

## Chart

![grafico](assets/grafico.svg)

## Run it

```sh
./bin/ara2069 demo
./bin/ara2069 assess exemplo/cenario.json
./bin/ara2069 grafico assets/grafico.svg   # TypeScript agents print the SVG to stdout
./bin/ara2069 serve   # http://127.0.0.1:20690
./bin/ara2069 --version
make check
```

## API

- `GET /api/health` → `{"ok":true,"agente":"ara2069","porta":20690}`
- `GET /api/demo` → deterministic demo result as JSON
- `POST /api/assess` with `{"values":{...0-5 per dimension...}}` → score, band, drivers, recommendation codes

## Tests

`make check` runs the test suite (including trilingual UI/README checks), verifies `assets/grafico.svg` byte-for-byte against the `grafico` command, and runs the demo and the example assessment.

## Privacy

Binds only to `127.0.0.1:20690`. No external network, no CDN, no telemetry, no accounts. Your inputs never leave this machine.

## Honest limits

Scenario notebook, not a forecast. AGI timelines are deeply uncertain and expert views diverge widely; revisit assumptions often. The index is a transparent weighted average of your own 0–5 judgements — garbage in, garbage out. Demo data is fictional and fixed (2026-12-18).

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
