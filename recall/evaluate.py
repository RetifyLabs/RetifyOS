"""Run synthetic cases only. This exports spans to memory, never to a collector."""
import json, os, subprocess
from pathlib import Path

os.environ["LITELLM_LOCAL_MODEL_COST_MAP"] = "True"
from fi.evals import evaluate
from fi_instrumentation.otel import TracerProvider
from opentelemetry.sdk.trace.sampling import ALWAYS_ON
from opentelemetry.sdk.resources import Resource
from opentelemetry.sdk.trace.export.in_memory_span_exporter import InMemorySpanExporter
from opentelemetry.sdk.trace.export import SimpleSpanProcessor

ROOT = Path(__file__).resolve().parent
def invoke(mode, data=None):
    return json.loads(subprocess.check_output(
        ["node", str(ROOT / "agent.js"), mode],
        input=json.dumps(data), text=True, timeout=10))

def run():
    sink = InMemorySpanExporter()
    provider = TracerProvider(verbose=False, sampler=ALWAYS_ON, resource=Resource({"service.name":"RetifyOS Recall","project_name":"RetifyOS Recall","project_type":"experiment"}))
    provider.add_span_processor(SimpleSpanProcessor(sink))
    tracer = provider.get_tracer("retify.recall")
    scores = []
    try:
        for case in invoke("cases"):
            row = dict(label=case["label"], expected=case["want"])
            for version in ["first", "latest"]:
                with tracer.start_as_current_span("recall.review") as span:
                    span.set_attribute("policy",version)
                    span.set_attribute("scenario",case["label"])
                    with tracer.start_as_current_span("node.decide") as step:
                        out = invoke("evaluate",dict(log=case["log"],request=case["request"],baseline=version=="first"))
                        for name, detail in out["trace"]:
                            step.add_event(name, {"evidence":detail})
                        step.set_attribute("decision",out["state"])
                    with tracer.start_as_current_span("fi.equals") as test:
                        result = evaluate("equals",engine="local",output=out["state"],
                            expected_response=case["want"],config={"case_sensitive":True})
                        if result.status != "completed" or result.score not in (0,1):
                            raise RuntimeError(str(result))
                        test.set_attribute("score",float(result.score))
                        test.set_attribute("expected",case["want"])
                        row[version] = dict(trace_id=format(span.get_span_context().trace_id, "032x"),actual=out["state"],score=result.score,steps=out["trace"])
            scores.append(row)
    finally:
        provider.shutdown()
    dest = ROOT / "evidence"
    dest.mkdir(exist_ok=True)
    spans = sink.get_finished_spans()
    assert len(spans) == 6 * len(scores)
    (dest / "spans.json").write_text(json.dumps([json.loads(s.to_json()) for s in spans],indent=2))
    report = dict(metric="Future AGI · equals",engine="local",cases=scores,spans=len(spans))
    (dest / "report.js").write_text("window.report="+json.dumps(report,ensure_ascii=False,indent=2)+";\n")
    for version in ["first","latest"]:
        print(version,sum(row[version]["score"] for row in scores),"/",len(scores))
    print("Future AGI traceAI spans:", len(spans))
    if not all(r["latest"]["score"] for r in scores):
        raise SystemExit(1)
if __name__ == "__main__":
    run()
