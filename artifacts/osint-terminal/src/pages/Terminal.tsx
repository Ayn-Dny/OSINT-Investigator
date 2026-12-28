import { useState, useRef, useEffect, useCallback } from "react";
import { generateReport, generateScanSteps, SubjectInput, OsintReport } from "../lib/osint-engine";
import ScanLog from "../components/ScanLog";
import ReportView from "../components/ReportView";
import InputForm from "../components/InputForm";

type Phase = "idle" | "scanning" | "done";

export default function Terminal() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [logs, setLogs] = useState<{ text: string; type: string }[]>([]);
  const [report, setReport] = useState<OsintReport | null>(null);
  const [input, setInput] = useState<SubjectInput>({});
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [logs]);

  const addLog = useCallback((text: string, type = "info") => {
    setLogs(prev => [...prev, { text, type }]);
  }, []);

  const runScan = useCallback(async (subjectInput: SubjectInput) => {
    setInput(subjectInput);
    setPhase("scanning");
    setLogs([]);
    setReport(null);

    addLog("╔══════════════════════════════════════════════════════╗", "border");
    addLog("║         OSINT TERMINAL v4.2.1 — SCAN INITIATED       ║", "header");
    addLog("╚══════════════════════════════════════════════════════╝", "border");
    addLog("", "spacer");

    const steps = generateScanSteps(subjectInput);
    for (const step of steps) {
      await new Promise(r => setTimeout(r, step.duration));
      const prefix = step.source ? `[${step.source.toUpperCase()}]` : "[SYSTEM]";
      addLog(`${prefix} ${step.message}`, step.message.includes("COMPLETE") ? "success" : "scan");
    }

    const result = generateReport(subjectInput);
    setReport(result);
    setPhase("done");

    addLog("", "spacer");
    addLog(`▶ TARGET ID: ${result.targetId}`, "highlight");
    addLog(`▶ CONFIDENCE SCORE: ${result.confidenceScore}%`, "highlight");
    addLog(`▶ RAW DATA POINTS: ${result.rawDataPoints}`, "highlight");
    addLog(`▶ SOURCES QUERIED: ${result.sourcesScanned.length}`, "highlight");
    addLog("", "spacer");
    addLog("► Full report generated. Scroll down to view.", "success");
  }, [addLog]);

  const reset = () => {
    setPhase("idle");
    setLogs([]);
    setReport(null);
    setInput({});
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#0a0a0a", fontFamily: "'Courier New', monospace" }}>
      {/* Header */}
      <div className="border-b px-4 py-3 flex items-center justify-between flex-shrink-0" style={{ borderColor: "rgba(0,255,65,0.3)" }}>
        <div>
          <div className="terminal-glow" style={{ color: "#00ff41", fontSize: 13, letterSpacing: "0.2em", fontWeight: "bold" }}>
            ██████╗ ███████╗██╗███╗   ██╗████████╗
          </div>
          <div style={{ color: "#00ff41", fontSize: 10, letterSpacing: "0.25em", opacity: 0.7, marginTop: 2 }}>
            OPEN SOURCE INTELLIGENCE TERMINAL  •  v4.2.1  •  CLASSIFIED
          </div>
        </div>
        <div className="text-right" style={{ fontSize: 10, color: "rgba(0,255,65,0.5)" }}>
          <div>STATUS: <span style={{ color: phase === "scanning" ? "#ffff00" : "#00ff41" }}>{phase === "scanning" ? "SCANNING..." : phase === "done" ? "REPORT READY" : "STANDBY"}</span></div>
          <div>UPLINK: <span style={{ color: "#00ff41" }}>SECURE</span></div>
          <div>{new Date().toISOString().replace("T", " ").slice(0, 19)} UTC</div>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Left panel: input form */}
        <div
          className="flex-shrink-0 overflow-y-auto border-r"
          style={{ width: 320, borderColor: "rgba(0,255,65,0.2)", background: "#080808" }}
        >
          <InputForm
            onSubmit={runScan}
            onReset={reset}
            isScanning={phase === "scanning"}
            disabled={phase === "scanning"}
          />
        </div>

        {/* Right panel */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Scan log */}
          {(phase === "scanning" || (phase === "done" && logs.length > 0)) && (
            <div
              ref={logRef}
              className="overflow-y-auto border-b"
              style={{
                height: phase === "done" ? 160 : "100%",
                borderColor: "rgba(0,255,65,0.2)",
                background: "#050505",
                padding: "12px 16px",
                transition: "height 0.4s ease",
              }}
            >
              <ScanLog logs={logs} isScanning={phase === "scanning"} />
            </div>
          )}

          {/* Idle state */}
          {phase === "idle" && (
            <div className="flex-1 flex items-center justify-center" style={{ color: "rgba(0,255,65,0.3)" }}>
              <div className="text-center" style={{ fontSize: 12, letterSpacing: "0.15em" }}>
                <div style={{ fontSize: 48, marginBottom: 16, opacity: 0.2 }}>◈</div>
                <div>ENTER SUBJECT PARAMETERS</div>
                <div style={{ marginTop: 8, opacity: 0.6 }}>Fill in any known details and press INITIATE SCAN</div>
                <div style={{ marginTop: 4, opacity: 0.4, fontSize: 10 }}>At least one field required</div>
              </div>
            </div>
          )}

          {/* Report */}
          {phase === "done" && report && (
            <div className="flex-1 overflow-y-auto" style={{ padding: "16px 20px" }}>
              <ReportView report={report} input={input} />
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div
        className="border-t flex items-center justify-between px-4 py-1 flex-shrink-0"
        style={{ borderColor: "rgba(0,255,65,0.2)", fontSize: 9, color: "rgba(0,255,65,0.35)", letterSpacing: "0.15em" }}
      >
        <span>⚠ FOR AUTHORIZED USE ONLY — SIMULATED DATA — EDUCATIONAL PURPOSES</span>
        <span>OSINT-TERM © 2024</span>
      </div>
    </div>
  );
}
