# Recall evaluation evidence

Run `python evaluate.py` in the parent directory after installing `requirements.txt`. Each run evaluates the same 18 synthetic invoice scenarios under two policies.

- `report.js` contains the local Future AGI equals scores, case labels, decisions and trace IDs used by the demo.
- `spans.json` contains 36 traceAI traces. Each trace covers a review, a Node decision and an exact-match evaluation. The IDs in the trace export include a `0x` prefix.
- `review.png` and `evaluation.png` show the review desk and the local evaluation view.

All fixtures are fictional. The evaluation uses no wallet or real payment data.
