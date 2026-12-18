# AGI Scenarios Notebook · ara2069

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

![logo](assets/logo.svg)

> Ramifique o futuro; não finja que é uma linha reta.

Cenários de inteligência artificial geral, prazos e incerteza: pontue vetores de capacidade contra governança e incerteza.

## O que faz

A local-first TypeScript agent (standard library only, zero dependencies) with a dark premium dashboard — scenario branching tree, accent `#facc15` — in English, Portuguese and Spanish. It scores six dimensions (0–5, weighted; the risk dimension is inverted) into a 0–100 index with a band, strongest drivers and next actions:

- **Progresso de capacidade** (4/5 in the demo)
- **Disponibilidade de computação** (4/5 in the demo)
- **Dados e retroalimentação** (3/5 in the demo)
- **Alcance de implantação** (4/5 in the demo)
- **Prontidão de governança** (2/5 in the demo)
- **Incerteza** (5/5 in the demo, risco)

## Demo determinística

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

## Gráfico

![grafico](assets/grafico.svg)

## Como rodar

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

## Testes

`make check` runs the test suite (including trilingual UI/README checks), verifies `assets/grafico.svg` byte-for-byte against the `grafico` command, and runs the demo and the example assessment.

## Privacidade

Binds only to `127.0.0.1:20690`. No external network, no CDN, no telemetry, no accounts. Your inputs never leave this machine.

## Limites honestos

Caderno de cenários, não previsão. Prazos de AGI são profundamente incertos e especialistas divergem muito; reveja premissas com frequência. The index is a transparent weighted average of your own 0–5 judgements — garbage in, garbage out. Demo data is fictional and fixed (2026-12-18).

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
