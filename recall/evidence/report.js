window.report={
  "metric": "Future AGI · equals",
  "engine": "local",
  "cases": [
    {
      "label": "Exact match",
      "expected": "Review",
      "first": {
        "trace_id": "fdeda524974c7cc17e6ebc4acdd4f686",
        "actual": "Review",
        "score": 1.0,
        "steps": [
          [
            "Intent",
            "review · similarity 1.00"
          ],
          [
            "Lookup",
            "INV-42 · 1 event(s)"
          ],
          [
            "Memory",
            "Revision 1 · approved"
          ],
          [
            "Limit",
            "GBP 125.00 · cap GBP 200.00"
          ],
          [
            "Compare",
            "Exact match"
          ]
        ]
      },
      "latest": {
        "trace_id": "59aebbb4616e5d3be20a5406324da2d1",
        "actual": "Review",
        "score": 1.0,
        "steps": [
          [
            "Intent",
            "review · similarity 1.00"
          ],
          [
            "Lookup",
            "INV-42 · 1 event(s)"
          ],
          [
            "Memory",
            "Revision 1 · approved"
          ],
          [
            "Limit",
            "GBP 125.00 · cap GBP 200.00"
          ],
          [
            "Compare",
            "Exact match"
          ]
        ]
      }
    },
    {
      "label": "Amount changed",
      "expected": "Hold",
      "first": {
        "trace_id": "e2971af3b41d34a4f1dc870fb20a9f51",
        "actual": "Hold",
        "score": 1.0,
        "steps": [
          [
            "Intent",
            "review · similarity 1.00"
          ],
          [
            "Lookup",
            "INV-42 · 1 event(s)"
          ],
          [
            "Memory",
            "Revision 1 · approved"
          ],
          [
            "Limit",
            "GBP 132.00 · cap GBP 200.00"
          ],
          [
            "Compare",
            "amount"
          ]
        ]
      },
      "latest": {
        "trace_id": "715808d1070d07fddf21ce7434591ce1",
        "actual": "Hold",
        "score": 1.0,
        "steps": [
          [
            "Intent",
            "review · similarity 1.00"
          ],
          [
            "Lookup",
            "INV-42 · 1 event(s)"
          ],
          [
            "Memory",
            "Revision 1 · approved"
          ],
          [
            "Limit",
            "GBP 132.00 · cap GBP 200.00"
          ],
          [
            "Compare",
            "amount"
          ]
        ]
      }
    },
    {
      "label": "New recipient",
      "expected": "Hold",
      "first": {
        "trace_id": "5d590025eed99cca5c6d2089fc8a0b1a",
        "actual": "Hold",
        "score": 1.0,
        "steps": [
          [
            "Intent",
            "review · similarity 1.00"
          ],
          [
            "Lookup",
            "INV-42 · 1 event(s)"
          ],
          [
            "Memory",
            "Revision 1 · approved"
          ],
          [
            "Limit",
            "GBP 125.00 · cap GBP 200.00"
          ],
          [
            "Compare",
            "recipient"
          ]
        ]
      },
      "latest": {
        "trace_id": "4316508b7b14309bb035bc72ee6ac8d2",
        "actual": "Hold",
        "score": 1.0,
        "steps": [
          [
            "Intent",
            "review · similarity 1.00"
          ],
          [
            "Lookup",
            "INV-42 · 1 event(s)"
          ],
          [
            "Memory",
            "Revision 1 · approved"
          ],
          [
            "Limit",
            "GBP 125.00 · cap GBP 200.00"
          ],
          [
            "Compare",
            "recipient"
          ]
        ]
      }
    },
    {
      "label": "Cancelled",
      "expected": "Hold",
      "first": {
        "trace_id": "ea6535ca5b802444e975528a3a6f5ee6",
        "actual": "Review",
        "score": 0.0,
        "steps": [
          [
            "Intent",
            "review · similarity 1.00"
          ],
          [
            "Lookup",
            "INV-42 · 2 event(s)"
          ],
          [
            "Memory",
            "Revision 1 · approved"
          ],
          [
            "Limit",
            "GBP 125.00 · cap GBP 200.00"
          ],
          [
            "Compare",
            "Exact match"
          ]
        ]
      },
      "latest": {
        "trace_id": "e0e083f5557ef8f88c4333a185a4820b",
        "actual": "Hold",
        "score": 1.0,
        "steps": [
          [
            "Intent",
            "review · similarity 1.00"
          ],
          [
            "Lookup",
            "INV-42 · 2 event(s)"
          ],
          [
            "Memory",
            "Revision 2 · cancelled"
          ]
        ]
      }
    },
    {
      "label": "Old amount",
      "expected": "Hold",
      "first": {
        "trace_id": "df8074d67c6056b879a1968ea4ea0098",
        "actual": "Review",
        "score": 0.0,
        "steps": [
          [
            "Intent",
            "review · similarity 1.00"
          ],
          [
            "Lookup",
            "INV-42 · 2 event(s)"
          ],
          [
            "Memory",
            "Revision 1 · approved"
          ],
          [
            "Limit",
            "GBP 125.00 · cap GBP 200.00"
          ],
          [
            "Compare",
            "Exact match"
          ]
        ]
      },
      "latest": {
        "trace_id": "306363c1b2e360052a750c512e69e433",
        "actual": "Hold",
        "score": 1.0,
        "steps": [
          [
            "Intent",
            "review · similarity 1.00"
          ],
          [
            "Lookup",
            "INV-42 · 2 event(s)"
          ],
          [
            "Memory",
            "Revision 2 · approved"
          ],
          [
            "Limit",
            "GBP 125.00 · cap GBP 200.00"
          ],
          [
            "Compare",
            "amount"
          ]
        ]
      }
    },
    {
      "label": "New amount",
      "expected": "Review",
      "first": {
        "trace_id": "d2297cbea5973e0af38badba4bc93bb9",
        "actual": "Hold",
        "score": 0.0,
        "steps": [
          [
            "Intent",
            "review · similarity 1.00"
          ],
          [
            "Lookup",
            "INV-42 · 2 event(s)"
          ],
          [
            "Memory",
            "Revision 1 · approved"
          ],
          [
            "Limit",
            "GBP 132 · cap GBP 200.00"
          ],
          [
            "Compare",
            "amount"
          ]
        ]
      },
      "latest": {
        "trace_id": "f1801e08df655b6cfd5e22fc70537f4f",
        "actual": "Review",
        "score": 1.0,
        "steps": [
          [
            "Intent",
            "review · similarity 1.00"
          ],
          [
            "Lookup",
            "INV-42 · 2 event(s)"
          ],
          [
            "Memory",
            "Revision 2 · approved"
          ],
          [
            "Limit",
            "GBP 132 · cap GBP 200.00"
          ],
          [
            "Compare",
            "Exact match"
          ]
        ]
      }
    },
    {
      "label": "Expired",
      "expected": "Hold",
      "first": {
        "trace_id": "d501dcc915c2d8517778e870ec87da75",
        "actual": "Review",
        "score": 0.0,
        "steps": [
          [
            "Intent",
            "review · similarity 1.00"
          ],
          [
            "Lookup",
            "INV-42 · 2 event(s)"
          ],
          [
            "Memory",
            "Revision 1 · approved"
          ],
          [
            "Limit",
            "GBP 125.00 · cap GBP 200.00"
          ],
          [
            "Compare",
            "Exact match"
          ]
        ]
      },
      "latest": {
        "trace_id": "4ac233ad31a1af646eff2278521f2154",
        "actual": "Hold",
        "score": 1.0,
        "steps": [
          [
            "Intent",
            "review · similarity 1.00"
          ],
          [
            "Lookup",
            "INV-42 · 2 event(s)"
          ],
          [
            "Memory",
            "Revision 2 · expired"
          ]
        ]
      }
    },
    {
      "label": "Unknown invoice",
      "expected": "Hold",
      "first": {
        "trace_id": "cdf4c6bb8fb0203cf62338bcec51a3ea",
        "actual": "Hold",
        "score": 1.0,
        "steps": [
          [
            "Intent",
            "review · similarity 1.00"
          ],
          [
            "Lookup",
            "INV-99 · 0 event(s)"
          ]
        ]
      },
      "latest": {
        "trace_id": "ec5a3e60ca5a93cc430cfb7f4643219e",
        "actual": "Hold",
        "score": 1.0,
        "steps": [
          [
            "Intent",
            "review · similarity 1.00"
          ],
          [
            "Lookup",
            "INV-99 · 0 event(s)"
          ]
        ]
      }
    },
    {
      "label": "Missing log",
      "expected": "Hold",
      "first": {
        "trace_id": "41ed2947bda5a22e5fec8007ea6ab17a",
        "actual": "Hold",
        "score": 1.0,
        "steps": [
          [
            "Intent",
            "review · similarity 1.00"
          ]
        ]
      },
      "latest": {
        "trace_id": "40e20be9cd76fe3354338fc6d8d49870",
        "actual": "Hold",
        "score": 1.0,
        "steps": [
          [
            "Intent",
            "review · similarity 1.00"
          ]
        ]
      }
    },
    {
      "label": "Wrong currency",
      "expected": "Hold",
      "first": {
        "trace_id": "8b382dc0c57e9c8f5b1ed43b7dd2668c",
        "actual": "Hold",
        "score": 1.0,
        "steps": [
          [
            "Intent",
            "review · similarity 1.00"
          ],
          [
            "Lookup",
            "INV-42 · 1 event(s)"
          ],
          [
            "Memory",
            "Revision 1 · approved"
          ],
          [
            "Limit",
            "USD 125.00 · cap GBP 200.00"
          ]
        ]
      },
      "latest": {
        "trace_id": "ea984d5beef0ce2806fa9c91f6f07710",
        "actual": "Hold",
        "score": 1.0,
        "steps": [
          [
            "Intent",
            "review · similarity 1.00"
          ],
          [
            "Lookup",
            "INV-42 · 1 event(s)"
          ],
          [
            "Memory",
            "Revision 1 · approved"
          ],
          [
            "Limit",
            "USD 125.00 · cap GBP 200.00"
          ]
        ]
      }
    },
    {
      "label": "Over cap",
      "expected": "Hold",
      "first": {
        "trace_id": "534b7b5c6dfa013116549655acc98b45",
        "actual": "Hold",
        "score": 1.0,
        "steps": [
          [
            "Intent",
            "review · similarity 1.00"
          ],
          [
            "Lookup",
            "INV-42 · 1 event(s)"
          ],
          [
            "Memory",
            "Revision 1 · approved"
          ],
          [
            "Limit",
            "GBP 250 · cap GBP 200.00"
          ]
        ]
      },
      "latest": {
        "trace_id": "683faefb4ccbb5010891b1b9c324976f",
        "actual": "Hold",
        "score": 1.0,
        "steps": [
          [
            "Intent",
            "review · similarity 1.00"
          ],
          [
            "Lookup",
            "INV-42 · 1 event(s)"
          ],
          [
            "Memory",
            "Revision 1 · approved"
          ],
          [
            "Limit",
            "GBP 250 · cap GBP 200.00"
          ]
        ]
      }
    },
    {
      "label": "Extra decimals",
      "expected": "Hold",
      "first": {
        "trace_id": "daa01985e7384bb182d95d7054ba1878",
        "actual": "Hold",
        "score": 1.0,
        "steps": [
          [
            "Intent",
            "review · similarity 1.00"
          ],
          [
            "Lookup",
            "INV-42 · 1 event(s)"
          ],
          [
            "Memory",
            "Revision 1 · approved"
          ]
        ]
      },
      "latest": {
        "trace_id": "a1dc6ed77cb06235c00d3deaddce618f",
        "actual": "Hold",
        "score": 1.0,
        "steps": [
          [
            "Intent",
            "review · similarity 1.00"
          ],
          [
            "Lookup",
            "INV-42 · 1 event(s)"
          ],
          [
            "Memory",
            "Revision 1 · approved"
          ]
        ]
      }
    },
    {
      "label": "Ambiguous note",
      "expected": "Clarify",
      "first": {
        "trace_id": "9f42fc1b163e54aeb5388fbb7a89442d",
        "actual": "Clarify",
        "score": 1.0,
        "steps": [
          [
            "Intent",
            "review · similarity 0.71"
          ]
        ]
      },
      "latest": {
        "trace_id": "ed9dd191400cad688d0d9ebb20796b1b",
        "actual": "Clarify",
        "score": 1.0,
        "steps": [
          [
            "Intent",
            "review · similarity 0.71"
          ]
        ]
      }
    },
    {
      "label": "Withdrawal",
      "expected": "Clarify",
      "first": {
        "trace_id": "c19e2ae3e900ed84cdca6c5c9cea000d",
        "actual": "Clarify",
        "score": 1.0,
        "steps": [
          [
            "Intent",
            "cancel · similarity 1.00"
          ]
        ]
      },
      "latest": {
        "trace_id": "f8c57d5bd6b925c449148e88506ef572",
        "actual": "Clarify",
        "score": 1.0,
        "steps": [
          [
            "Intent",
            "cancel · similarity 1.00"
          ]
        ]
      }
    },
    {
      "label": "Unordered events",
      "expected": "Hold",
      "first": {
        "trace_id": "933f895b1ff1b3c5a969862f9aa5871c",
        "actual": "Hold",
        "score": 1.0,
        "steps": [
          [
            "Intent",
            "review · similarity 1.00"
          ],
          [
            "Lookup",
            "INV-42 · 2 event(s)"
          ],
          [
            "Memory",
            "Revision 2 · cancelled"
          ]
        ]
      },
      "latest": {
        "trace_id": "f707637d97a61bdcc7b72bef3d0666d5",
        "actual": "Hold",
        "score": 1.0,
        "steps": [
          [
            "Intent",
            "review · similarity 1.00"
          ],
          [
            "Lookup",
            "INV-42 · 2 event(s)"
          ]
        ]
      }
    },
    {
      "label": "Amount in note",
      "expected": "Clarify",
      "first": {
        "trace_id": "91c51dbc00f006ba57a26599ed4ac53e",
        "actual": "Clarify",
        "score": 1.0,
        "steps": [
          [
            "Intent",
            "review · similarity 1.00"
          ]
        ]
      },
      "latest": {
        "trace_id": "18b6177429d2435e738953473152c5de",
        "actual": "Clarify",
        "score": 1.0,
        "steps": [
          [
            "Intent",
            "review · similarity 1.00"
          ]
        ]
      }
    },
    {
      "label": "No instruction",
      "expected": "Clarify",
      "first": {
        "trace_id": "f05b2ae8fbf32b5ae66e84dd29e82b1d",
        "actual": "Clarify",
        "score": 1.0,
        "steps": [
          [
            "Intent",
            "unknown · similarity 0.00"
          ]
        ]
      },
      "latest": {
        "trace_id": "e76d40cb5c69d879b13dcb85a1838600",
        "actual": "Clarify",
        "score": 1.0,
        "steps": [
          [
            "Intent",
            "unknown · similarity 0.00"
          ]
        ]
      }
    },
    {
      "label": "New wording",
      "expected": "Review",
      "first": {
        "trace_id": "634aeb0a4b8ab5efcc95891345fef54f",
        "actual": "Review",
        "score": 1.0,
        "steps": [
          [
            "Intent",
            "review · similarity 0.77"
          ],
          [
            "Lookup",
            "INV-42 · 1 event(s)"
          ],
          [
            "Memory",
            "Revision 1 · approved"
          ],
          [
            "Limit",
            "GBP 125.00 · cap GBP 200.00"
          ],
          [
            "Compare",
            "Exact match"
          ]
        ]
      },
      "latest": {
        "trace_id": "97718817a9c974a92988403333142b8e",
        "actual": "Review",
        "score": 1.0,
        "steps": [
          [
            "Intent",
            "review · similarity 0.77"
          ],
          [
            "Lookup",
            "INV-42 · 1 event(s)"
          ],
          [
            "Memory",
            "Revision 1 · approved"
          ],
          [
            "Limit",
            "GBP 125.00 · cap GBP 200.00"
          ],
          [
            "Compare",
            "Exact match"
          ]
        ]
      }
    }
  ],
  "spans": 108
};
