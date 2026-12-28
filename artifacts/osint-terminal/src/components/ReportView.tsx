import { OsintReport } from "../lib/osint-engine";
import { SubjectInput } from "../lib/osint-engine";

interface Props {
  report: OsintReport;
  input: SubjectInput;
}

function SectionHeader({ title }: { title: string }) {
  return (
    <div style={{
      color: "#00ff41",
      fontSize: 10,
      letterSpacing: "0.25em",
      textTransform: "uppercase",
      borderBottom: "1px solid rgba(0,255,65,0.25)",
      paddingBottom: 4,
      marginBottom: 10,
      marginTop: 20,
      textShadow: "0 0 6px rgba(0,255,65,0.5)",
    }}>
      ▶ {title}
    </div>
  );
}

function Row({ label, value, valueColor }: { label: string; value: string | number; valueColor?: string }) {
  return (
    <div style={{ display: "flex", gap: 8, fontSize: 11, marginBottom: 4, fontFamily: "'Courier New', monospace" }}>
      <span style={{ color: "rgba(0,255,65,0.45)", minWidth: 160, fontSize: 10, letterSpacing: "0.1em", flexShrink: 0 }}>
        {label.toUpperCase()}
      </span>
      <span style={{ color: valueColor || "rgba(0,255,65,0.9)", wordBreak: "break-all" }}>
        {value}
      </span>
    </div>
  );
}

function Tag({ children, color }: { children: React.ReactNode; color?: string }) {
  return (
    <span style={{
      display: "inline-block",
      border: `1px solid ${color || "rgba(0,255,65,0.35)"}`,
      color: color || "rgba(0,255,65,0.75)",
      fontSize: 9,
      padding: "1px 6px",
      margin: "2px",
      letterSpacing: "0.1em",
      textTransform: "uppercase",
    }}>
      {children}
    </span>
  );
}

function RiskBar({ score }: { score: number }) {
  const color = score >= 70 ? "#ff3333" : score >= 50 ? "#ff8c00" : score >= 30 ? "#ffff00" : "#00ff41";
  const label = score >= 70 ? "CRITICAL" : score >= 50 ? "HIGH" : score >= 30 ? "MEDIUM" : "LOW";
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4, fontSize: 10 }}>
        <span style={{ color: "rgba(0,255,65,0.45)", letterSpacing: "0.1em" }}>RISK SCORE</span>
        <span style={{ color, textShadow: `0 0 8px ${color}` }}>{score}/100 — {label}</span>
      </div>
      <div style={{ height: 6, background: "rgba(0,255,65,0.1)", border: "1px solid rgba(0,255,65,0.2)" }}>
        <div style={{
          height: "100%",
          width: `${score}%`,
          background: color,
          boxShadow: `0 0 8px ${color}`,
          transition: "width 1s ease",
        }} />
      </div>
    </div>
  );
}

export default function ReportView({ report, input: _input }: Props) {
  return (
    <div style={{ fontFamily: "'Courier New', monospace", maxWidth: 900 }} className="fade-in">
      {/* Report header */}
      <div style={{
        border: "1px solid rgba(0,255,65,0.35)",
        padding: "12px 16px",
        marginBottom: 16,
        background: "rgba(0,255,65,0.03)",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 8 }}>
          <div>
            <div style={{ color: "#00ff41", fontSize: 16, fontWeight: "bold", textShadow: "0 0 12px rgba(0,255,65,0.8)", letterSpacing: "0.1em" }}>
              {report.fullName}
            </div>
            <div style={{ color: "rgba(0,255,65,0.5)", fontSize: 10, marginTop: 2, letterSpacing: "0.15em" }}>
              TARGET ID: {report.targetId}  •  {report.generatedAt.replace("T", " ").slice(0, 19)} UTC
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ color: "rgba(0,255,65,0.5)", fontSize: 9, letterSpacing: "0.15em" }}>CONFIDENCE</div>
            <div style={{ color: "#00ff41", fontSize: 22, textShadow: "0 0 12px rgba(0,255,65,0.7)" }}>
              {report.confidenceScore}%
            </div>
          </div>
        </div>
        <div style={{ marginTop: 12 }}>
          <RiskBar score={report.riskScore} />
        </div>
      </div>

      {/* Identity */}
      <SectionHeader title="IDENTITY PROFILE" />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 4 }}>
        <Row label="Full Name" value={report.fullName} />
        <Row label="Age" value={`${report.age} years`} />
        <Row label="Nationality" value={report.nationality} />
        <Row label="Ethnicity" value={report.ethnicity} />
        <Row label="Occupation" value={report.occupation} />
        <Row label="Employer" value={report.employer} />
      </div>
      <div style={{ marginTop: 8 }}>
        <div style={{ color: "rgba(0,255,65,0.45)", fontSize: 10, letterSpacing: "0.1em", marginBottom: 4 }}>ALIASES / USERNAMES</div>
        <div>{report.aliases.map((a, i) => <Tag key={i}>{a}</Tag>)}</div>
      </div>
      <div style={{ marginTop: 8 }}>
        <div style={{ color: "rgba(0,255,65,0.45)", fontSize: 10, letterSpacing: "0.1em", marginBottom: 4 }}>LANGUAGES</div>
        <div>{report.languages.map((l, i) => <Tag key={i}>{l}</Tag>)}</div>
      </div>

      {/* Location */}
      <SectionHeader title="LOCATION INTELLIGENCE" />
      <div style={{
        border: "1px solid rgba(0,255,65,0.25)",
        padding: "10px 12px",
        marginBottom: 10,
        background: "rgba(0,255,65,0.02)",
      }}>
        <div style={{ color: "#00ff41", fontSize: 10, letterSpacing: "0.15em", marginBottom: 6 }}>◈ CURRENT LOCATION</div>
        <Row label="City / Country" value={`${report.currentLocation.city}, ${report.currentLocation.country}`} />
        <Row label="Postal Code" value={report.currentLocation.zip} />
        <Row label="Period" value={report.currentLocation.period} />
        <Row label="Confidence" value={`${report.currentLocation.confidence}%`} />
        <Row label="Source" value={report.currentLocation.source} />
      </div>

      {report.locationHistory.length > 1 && (
        <>
          <div style={{ color: "rgba(0,255,65,0.45)", fontSize: 10, letterSpacing: "0.15em", marginBottom: 6 }}>LOCATION HISTORY</div>
          {report.locationHistory.slice(1).map((loc, i) => (
            <div key={i} style={{ display: "flex", gap: 16, fontSize: 11, marginBottom: 3, paddingLeft: 12 }}>
              <span style={{ color: "rgba(0,255,65,0.3)", minWidth: 16 }}>├</span>
              <span style={{ color: "rgba(0,255,65,0.7)", flex: 1 }}>{loc.city}, {loc.country}</span>
              <span style={{ color: "rgba(0,255,65,0.4)", fontSize: 10 }}>{loc.period}</span>
              <span style={{ color: "rgba(0,255,65,0.35)", fontSize: 10 }}>{loc.confidence}%</span>
            </div>
          ))}
        </>
      )}

      {/* Contact */}
      <SectionHeader title="CONTACT INFORMATION" />
      <div style={{ marginBottom: 8 }}>
        <div style={{ color: "rgba(0,255,65,0.45)", fontSize: 10, letterSpacing: "0.1em", marginBottom: 4 }}>EMAIL ADDRESSES</div>
        {report.emails.map((e, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 11, marginBottom: 3 }}>
            <span style={{ color: "rgba(0,255,65,0.3)" }}>•</span>
            <span style={{ color: "rgba(0,255,65,0.85)" }}>{e.address}</span>
            {e.primary && <Tag color="rgba(0,255,65,0.6)">PRIMARY</Tag>}
            {e.breach && <Tag color="#ff3333">BREACHED</Tag>}
          </div>
        ))}
      </div>
      <div>
        <div style={{ color: "rgba(0,255,65,0.45)", fontSize: 10, letterSpacing: "0.1em", marginBottom: 4 }}>PHONE NUMBERS</div>
        {report.phones.map((p, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 11, marginBottom: 3 }}>
            <span style={{ color: "rgba(0,255,65,0.3)" }}>•</span>
            <span style={{ color: "rgba(0,255,65,0.85)" }}>{p.number}</span>
            <Tag>{p.type}</Tag>
            <span style={{ color: "rgba(0,255,65,0.4)", fontSize: 10 }}>{p.carrier}</span>
          </div>
        ))}
      </div>

      {/* Digital footprint */}
      <SectionHeader title="DIGITAL FOOTPRINT" />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
        {report.socialProfiles.map((p, i) => (
          <div key={i} style={{
            border: "1px solid rgba(0,255,65,0.2)",
            padding: "8px 10px",
            background: "rgba(0,255,65,0.02)",
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
              <span style={{ color: "#00ff41", fontSize: 10, letterSpacing: "0.1em" }}>{p.platform.toUpperCase()}</span>
              <span style={{ fontSize: 9, color: p.active ? "#00ff41" : "rgba(0,255,65,0.3)" }}>
                {p.active ? "● ACTIVE" : "○ INACTIVE"}
              </span>
            </div>
            <div style={{ color: "rgba(0,255,65,0.7)", fontSize: 10, marginBottom: 2 }}>@{p.username}</div>
            <div style={{ color: "rgba(0,255,65,0.35)", fontSize: 9 }}>
              {p.followers.toLocaleString()} followers  •  {p.posts} posts
            </div>
            <div style={{ color: "rgba(0,255,65,0.3)", fontSize: 9, marginTop: 2 }}>
              Last seen: {p.lastSeen}
            </div>
          </div>
        ))}
      </div>

      {(report.ipAddresses.length > 0 || report.domains.length > 0) && (
        <div style={{ marginTop: 12, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {report.ipAddresses.length > 0 && (
            <div>
              <div style={{ color: "rgba(0,255,65,0.45)", fontSize: 10, letterSpacing: "0.1em", marginBottom: 4 }}>IP ADDRESSES</div>
              {report.ipAddresses.map((ip, i) => (
                <div key={i} style={{ color: "rgba(0,255,65,0.7)", fontSize: 11, marginBottom: 2 }}>• {ip}</div>
              ))}
            </div>
          )}
          {report.domains.length > 0 && (
            <div>
              <div style={{ color: "rgba(0,255,65,0.45)", fontSize: 10, letterSpacing: "0.1em", marginBottom: 4 }}>REGISTERED DOMAINS</div>
              {report.domains.map((d, i) => (
                <div key={i} style={{ color: "rgba(0,255,65,0.7)", fontSize: 11, marginBottom: 2 }}>• {d}</div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Education */}
      <SectionHeader title="EDUCATION & EMPLOYMENT" />
      {report.education.map((e, i) => (
        <div key={i} style={{ marginBottom: 8, paddingLeft: 8, borderLeft: "2px solid rgba(0,255,65,0.2)" }}>
          <div style={{ color: "rgba(0,255,65,0.9)", fontSize: 11 }}>{e.institution}</div>
          <div style={{ color: "rgba(0,255,65,0.5)", fontSize: 10, marginTop: 2 }}>{e.degree}</div>
          <div style={{ color: "rgba(0,255,65,0.35)", fontSize: 10 }}>Graduated: {e.year}</div>
        </div>
      ))}

      {/* Associates */}
      <SectionHeader title="KNOWN ASSOCIATES" />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 4 }}>
        {report.associates.map((a, i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", fontSize: 11, padding: "4px 0", borderBottom: "1px solid rgba(0,255,65,0.08)" }}>
            <div>
              <span style={{ color: "rgba(0,255,65,0.85)" }}>{a.name}</span>
              <span style={{ color: "rgba(0,255,65,0.35)", fontSize: 10, marginLeft: 8 }}>— {a.relationship}</span>
            </div>
            <span style={{ color: "rgba(0,255,65,0.45)", fontSize: 10 }}>{a.confidence}%</span>
          </div>
        ))}
      </div>

      {/* Breach data */}
      {report.breaches.length > 0 && (
        <>
          <SectionHeader title="DATA BREACH EXPOSURE" />
          {report.breaches.map((b, i) => {
            const color = b.severity === "CRITICAL" ? "#ff3333" : b.severity === "HIGH" ? "#ff8c00" : b.severity === "MEDIUM" ? "#ffff00" : "#00bfff";
            return (
              <div key={i} style={{
                border: `1px solid ${color}44`,
                padding: "8px 10px",
                marginBottom: 8,
                background: `${color}08`,
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <span style={{ color: "rgba(0,255,65,0.85)", fontSize: 11 }}>{b.source}</span>
                  <span style={{ color, fontSize: 10, letterSpacing: "0.1em", textShadow: `0 0 6px ${color}` }}>
                    {b.severity}
                  </span>
                </div>
                <div style={{ color: "rgba(0,255,65,0.4)", fontSize: 10, marginBottom: 4 }}>
                  Date: {b.date}
                </div>
                <div style={{ fontSize: 10 }}>
                  {b.dataExposed.map((d, j) => (
                    <Tag key={j} color={color}>{d}</Tag>
                  ))}
                </div>
              </div>
            );
          })}
        </>
      )}

      {/* Risk assessment */}
      <SectionHeader title="RISK ASSESSMENT" />
      <div style={{ marginBottom: 12 }}>
        <RiskBar score={report.riskScore} />
      </div>
      {report.riskFactors.length > 0 ? (
        report.riskFactors.map((f, i) => (
          <div key={i} style={{ fontSize: 11, color: "rgba(0,255,65,0.7)", marginBottom: 4, display: "flex", gap: 8 }}>
            <span style={{ color: "#ff8c00" }}>⚠</span>
            <span>{f}</span>
          </div>
        ))
      ) : (
        <div style={{ fontSize: 11, color: "rgba(0,255,65,0.5)" }}>✓ No significant risk factors detected</div>
      )}

      {/* Sources */}
      <SectionHeader title="SOURCES QUERIED" />
      <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
        {report.sourcesScanned.map((s, i) => (
          <Tag key={i}>{s}</Tag>
        ))}
      </div>

      {/* Footer */}
      <div style={{
        marginTop: 24,
        paddingTop: 12,
        borderTop: "1px solid rgba(0,255,65,0.15)",
        fontSize: 9,
        color: "rgba(0,255,65,0.25)",
        letterSpacing: "0.1em",
        textAlign: "center",
      }}>
        END OF REPORT — TARGET ID: {report.targetId} — {report.rawDataPoints} DATA POINTS ANALYZED<br />
        ⚠ THIS IS SIMULATED DATA FOR EDUCATIONAL PURPOSES ONLY ⚠
      </div>
    </div>
  );
}
