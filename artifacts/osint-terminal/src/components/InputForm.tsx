import { useState } from "react";
import { SubjectInput } from "../lib/osint-engine";

interface Props {
  onSubmit: (input: SubjectInput) => void;
  onReset: () => void;
  isScanning: boolean;
  disabled: boolean;
}

const fields: { key: keyof SubjectInput; label: string; placeholder: string; required?: boolean }[] = [
  { key: "name", label: "FULL NAME", placeholder: "e.g. John Smith" },
  { key: "age", label: "AGE", placeholder: "e.g. 34" },
  { key: "nationality", label: "NATIONALITY", placeholder: "e.g. American, British" },
  { key: "ethnicity", label: "ETHNICITY", placeholder: "e.g. Caucasian, Asian" },
  { key: "residency", label: "RESIDENCY", placeholder: "e.g. USA, UK, Germany" },
  { key: "job", label: "OCCUPATION", placeholder: "e.g. Software Engineer" },
  { key: "education", label: "EDUCATION", placeholder: "e.g. Harvard University" },
  { key: "languages", label: "LANGUAGES", placeholder: "e.g. English, French" },
  { key: "email", label: "EMAIL ADDRESS", placeholder: "e.g. john@gmail.com" },
  { key: "phone", label: "PHONE NUMBER", placeholder: "e.g. +1 555 0100" },
  { key: "username", label: "USERNAME / HANDLE", placeholder: "e.g. j.smith99" },
  { key: "notes", label: "ADDITIONAL NOTES", placeholder: "Any other known details" },
];

export default function InputForm({ onSubmit, onReset, isScanning, disabled }: Props) {
  const [values, setValues] = useState<SubjectInput>({});
  const [error, setError] = useState("");

  const hasAny = Object.values(values).some(v => v && v.trim() !== "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hasAny) {
      setError("At least one field is required.");
      return;
    }
    setError("");
    onSubmit(values);
  };

  const handleReset = () => {
    setValues({});
    setError("");
    onReset();
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col h-full">
      {/* Panel header */}
      <div
        className="px-4 py-3 border-b flex-shrink-0"
        style={{ borderColor: "rgba(0,255,65,0.25)", background: "#0a0a0a" }}
      >
        <div style={{ color: "#00ff41", fontSize: 10, letterSpacing: "0.2em", fontWeight: "bold" }}>
          ▶ SUBJECT PARAMETERS
        </div>
        <div style={{ color: "rgba(0,255,65,0.4)", fontSize: 9, marginTop: 2, letterSpacing: "0.1em" }}>
          PROVIDE ANY KNOWN DETAILS
        </div>
      </div>

      {/* Fields */}
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
        {fields.map(f => (
          <div key={f.key}>
            <label
              htmlFor={f.key}
              style={{ display: "block", fontSize: 9, color: "rgba(0,255,65,0.55)", letterSpacing: "0.2em", marginBottom: 3 }}
            >
              {f.label}
            </label>
            <input
              id={f.key}
              type="text"
              className="terminal-input"
              placeholder={f.placeholder}
              value={(values[f.key] as string) || ""}
              onChange={e => setValues(prev => ({ ...prev, [f.key]: e.target.value }))}
              disabled={disabled}
              autoComplete="off"
              spellCheck={false}
            />
          </div>
        ))}
      </div>

      {/* Bottom controls */}
      <div className="px-4 py-3 border-t flex-shrink-0" style={{ borderColor: "rgba(0,255,65,0.25)" }}>
        {error && (
          <div style={{ color: "#ff3333", fontSize: 10, marginBottom: 8, letterSpacing: "0.1em" }}>
            ✖ {error}
          </div>
        )}

        {isScanning && (
          <div style={{ marginBottom: 10 }}>
            <div style={{ color: "#ffff00", fontSize: 10, letterSpacing: "0.15em", marginBottom: 4 }}>
              <span className="cursor-blink">▌</span> SCAN IN PROGRESS...
            </div>
            <ProgressBar />
          </div>
        )}

        <div className="flex gap-2">
          <button
            type="submit"
            disabled={disabled || !hasAny}
            style={{
              flex: 1,
              background: disabled || !hasAny ? "transparent" : "rgba(0,255,65,0.1)",
              border: `1px solid ${disabled || !hasAny ? "rgba(0,255,65,0.2)" : "#00ff41"}`,
              color: disabled || !hasAny ? "rgba(0,255,65,0.3)" : "#00ff41",
              fontFamily: "'Courier New', monospace",
              fontSize: 11,
              letterSpacing: "0.2em",
              padding: "8px 0",
              cursor: disabled || !hasAny ? "not-allowed" : "pointer",
              textTransform: "uppercase",
              transition: "all 0.15s",
            }}
          >
            {isScanning ? "SCANNING..." : "▶ INITIATE SCAN"}
          </button>
          <button
            type="button"
            onClick={handleReset}
            style={{
              background: "transparent",
              border: "1px solid rgba(0,255,65,0.25)",
              color: "rgba(0,255,65,0.5)",
              fontFamily: "'Courier New', monospace",
              fontSize: 11,
              letterSpacing: "0.1em",
              padding: "8px 12px",
              cursor: "pointer",
            }}
          >
            CLR
          </button>
        </div>
      </div>
    </form>
  );
}

function ProgressBar() {
  const [width, setWidth] = useState(0);

  useState(() => {
    const interval = setInterval(() => {
      setWidth(w => {
        const next = w + Math.random() * 3;
        return next > 98 ? 98 : next;
      });
    }, 200);
    return () => clearInterval(interval);
  });

  return (
    <div style={{ height: 4, background: "rgba(0,255,65,0.1)", border: "1px solid rgba(0,255,65,0.2)" }}>
      <div
        style={{
          height: "100%",
          width: `${width}%`,
          background: "#00ff41",
          boxShadow: "0 0 6px rgba(0,255,65,0.8)",
          transition: "width 0.2s ease",
        }}
      />
    </div>
  );
}
