interface LogEntry {
  text: string;
  type: string;
}

interface Props {
  logs: LogEntry[];
  isScanning: boolean;
}

const colorMap: Record<string, string> = {
  border: "rgba(0,255,65,0.3)",
  header: "#00ff41",
  scan: "rgba(0,255,65,0.75)",
  success: "#00ff41",
  highlight: "#ffff00",
  spacer: "transparent",
  info: "rgba(0,255,65,0.6)",
};

export default function ScanLog({ logs, isScanning }: Props) {
  return (
    <div style={{ fontSize: 11, lineHeight: "1.6", letterSpacing: "0.05em" }}>
      {logs.map((entry, i) => (
        <div
          key={i}
          className="fade-in"
          style={{
            color: colorMap[entry.type] || "rgba(0,255,65,0.7)",
            whiteSpace: "pre",
            fontFamily: "'Courier New', monospace",
            ...(entry.type === "header" ? { textShadow: "0 0 10px rgba(0,255,65,0.8)" } : {}),
            ...(entry.type === "highlight" ? { textShadow: "0 0 8px rgba(255,255,0,0.6)" } : {}),
          }}
        >
          {entry.text}
        </div>
      ))}
      {isScanning && (
        <div style={{ color: "#00ff41", fontFamily: "'Courier New', monospace", fontSize: 11 }}>
          <span className="cursor-blink">█</span>
        </div>
      )}
    </div>
  );
}
