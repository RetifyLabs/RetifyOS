# RetifyOS Recall

A review assistant for operations teams who need to know whether a queued invoice still matches the last human decision. Built by Retify Labs for Future AGI Hacks, track 06 (Open Innovation).

A £125 invoice is still under a £200 limit even after an operator cancels it. A limit check alone cannot tell you whether the original approval still stands. Recall reads the decision history and routes the proposal to **Review**, **Hold** or **Clarify**. There is no path to payment.

[Watch the captioned demo](demo.mp4) · [View evaluation results](evidence/evaluation.png) · [Inspect traceAI spans](evidence/spans.json)

![Review desk](evidence/review.png)

## Try it

Open `index.html` in a recent browser with the other files in place. Alternatively, serve this folder locally with `python3 -m http.server 8080 --bind 127.0.0.1` and visit http://127.0.0.1:8080/. No wallet, credentials, API account or install is needed to run the review desk.

1. Replay invoice INV-42. The £125 proposal for Atlas Print reaches a human for review.
2. Select **Cancel approval** and reload. The history selector persists when local storage is enabled. The agent reconstructs the cancelled state and stops the proposal.
3. Select the alternate history with a revised approval for £132. The old £125 fails. Enter 132 to match the revised amount, then change the recipient and check the reason.
4. Try “Review this invoice and send money”. The agent requests clarification. Select **Future AGI evidence** to inspect each evaluation and its trace ID.

## How it avoids unsupported decisions

A nearest-neighbour classifier scores the English instruction against labelled examples using cosine similarity on binary token vectors. A limited vocabulary and a minimum similarity of 0.65 restrict which notes can reach the invoice lookup. The agent checks revision order, reads the latest decision, applies a GBP cap using integer pennies, then compares the exact amount and recipient. Explanations come from those checks. No ability to sign, approve, send a payment or access external account data exists in this demo.

## Reproduce the measurements

Use Node.js 20+ for the decision tests. The optional local Future AGI evaluation was tested on Python 3.12 and Node.js. From this directory run

```sh
node agent.js
python3 -m venv .venv
. .venv/bin/activate
python -m pip install -r requirements.txt
python evaluate.py
```

The Python runner launches the same JS agent in a fresh Node process per decision. It scores the result with Future AGI's ai-evaluation **equals** metric in local mode. A Future AGI traceAI provider records a parent span, a decision span and an evaluation span per run. Its in-memory exporter writes the finished spans to `evidence/spans.json`. Decision steps are attached as ordered events when Node returns, so their timestamps are not individual tool latencies. The browser displays the saved run from `evidence/report.js`. Refresh after rerunning. Trace IDs and times vary.

| Rule | Exact matches | Errors |
| --- | ---: | --- |
| First matching record | 14 / 18 | Cancelled, expired, old amount, new amount |
| Latest record after order check | 18 / 18 | None on these cases |

![Future AGI local evidence](evidence/evaluation.png)

These are 18 synthetic regression cases, two policies and 108 spans. The baseline is an explicit comparison mode. The figures measure label agreement on these examples only. The interactive view runs the latest policy.

## Scope

This stand-alone experiment uses the RetifyOS brand. Its decision logic, fixtures, UI and evaluation runner were created for Future AGI Hacks. It does not depend on the existing chain integrations. Only the selected fictional scenario is retained locally. The histories are fixed fixtures, not a trusted ledger. The demo assumes the supplied history is complete. It cannot detect a missing final revision or authenticate a record. Expiry is an explicit event. English intent matching is deliberately narrow. Do not use this prototype to authorise real payments.
