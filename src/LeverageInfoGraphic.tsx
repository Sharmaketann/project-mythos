import React from "react";
import { AbsoluteFill } from "remotion";

const colors = {
  bg: "#0a0f1a",
  card: "#111827",
  cardBorder: "#1e293b",
  green: "#22c55e",
  red: "#ef4444",
  yellow: "#eab308",
  blue: "#3b82f6",
  textPrimary: "#f1f5f9",
  textSecondary: "#94a3b8",
  textMuted: "#64748b",
  accent: "#6366f1",
};

const Card: React.FC<{
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ children, style }) => (
  <div
    style={{
      background: colors.card,
      border: `1px solid ${colors.cardBorder}`,
      borderRadius: 16,
      padding: "28px 32px",
      ...style,
    }}
  >
    {children}
  </div>
);

const Row: React.FC<{
  label: string;
  val1x: string;
  val5x: string;
  color1x?: string;
  color5x?: string;
  bold?: boolean;
}> = ({ label, val1x, val5x, color1x, color5x, bold }) => (
  <div
    style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "10px 0",
      borderBottom: `1px solid ${colors.cardBorder}`,
    }}
  >
    <span
      style={{
        color: colors.textSecondary,
        fontSize: 22,
        flex: 1.2,
        fontWeight: bold ? 700 : 400,
      }}
    >
      {label}
    </span>
    <span
      style={{
        color: color1x || colors.textPrimary,
        fontSize: 22,
        flex: 0.8,
        textAlign: "right",
        fontWeight: bold ? 700 : 500,
        fontFamily: "monospace",
      }}
    >
      {val1x}
    </span>
    <span
      style={{
        color: color5x || colors.textPrimary,
        fontSize: 22,
        flex: 0.8,
        textAlign: "right",
        fontWeight: bold ? 700 : 500,
        fontFamily: "monospace",
      }}
    >
      {val5x}
    </span>
  </div>
);

export const LeverageInfoGraphic: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background: colors.bg,
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        padding: 48,
        display: "flex",
        flexDirection: "column",
        gap: 24,
      }}
    >
      {/* Title */}
      <div style={{ textAlign: "center", marginBottom: 4 }}>
        <div
          style={{
            fontSize: 18,
            color: colors.accent,
            fontWeight: 600,
            letterSpacing: 2,
            textTransform: "uppercase",
            marginBottom: 12,
          }}
        >
          Leverage Decoded
        </div>
        <div
          style={{
            fontSize: 36,
            fontWeight: 800,
            color: colors.textPrimary,
            lineHeight: 1.2,
          }}
        >
          Same Trade. Same Stock.
        </div>
        <div
          style={{
            fontSize: 36,
            fontWeight: 800,
            color: colors.yellow,
            lineHeight: 1.2,
          }}
        >
          Completely Different Outcome.
        </div>
      </div>

      {/* Scenario Setup */}
      <Card>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <div style={{ color: colors.textMuted, fontSize: 16, marginBottom: 4 }}>
              SCENARIO
            </div>
            <div style={{ color: colors.textPrimary, fontSize: 24, fontWeight: 600 }}>
              Buy RELIANCE @ 2,500
            </div>
            <div style={{ color: colors.textSecondary, fontSize: 18 }}>
              Capital: 1,00,000 | Stock drops 8%
            </div>
          </div>
          <div
            style={{
              display: "flex",
              gap: 16,
            }}
          >
            <div
              style={{
                background: "#1e3a5f",
                borderRadius: 12,
                padding: "12px 20px",
                textAlign: "center",
              }}
            >
              <div style={{ color: colors.blue, fontSize: 14, fontWeight: 600 }}>
                TRADER A
              </div>
              <div style={{ color: colors.textPrimary, fontSize: 28, fontWeight: 800 }}>
                1x
              </div>
            </div>
            <div
              style={{
                background: "#3b1a1a",
                borderRadius: 12,
                padding: "12px 20px",
                textAlign: "center",
              }}
            >
              <div style={{ color: colors.red, fontSize: 14, fontWeight: 600 }}>
                TRADER B
              </div>
              <div style={{ color: colors.textPrimary, fontSize: 28, fontWeight: 800 }}>
                5x
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Comparison Table */}
      <Card>
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            paddingBottom: 12,
            borderBottom: `2px solid ${colors.cardBorder}`,
            marginBottom: 4,
          }}
        >
          <span style={{ color: colors.textMuted, fontSize: 16, flex: 1.2, fontWeight: 600 }}>
            BREAKDOWN
          </span>
          <span
            style={{
              color: colors.blue,
              fontSize: 16,
              flex: 0.8,
              textAlign: "right",
              fontWeight: 700,
            }}
          >
            1x (NO MARGIN)
          </span>
          <span
            style={{
              color: colors.red,
              fontSize: 16,
              flex: 0.8,
              textAlign: "right",
              fontWeight: 700,
            }}
          >
            5x (MIS)
          </span>
        </div>

        <Row label="Your Capital" val1x="1,00,000" val5x="1,00,000" />
        <Row label="Buying Power" val1x="1,00,000" val5x="5,00,000" color5x={colors.yellow} />
        <Row label="Shares Bought" val1x="40" val5x="200" color5x={colors.yellow} />
        <Row label="Position Size" val1x="1,00,000" val5x="5,00,000" color5x={colors.yellow} />
        <Row label="Stock Drops 8%" val1x="2,500 -> 2,300" val5x="2,500 -> 2,300" />
        <Row
          label="Loss Amount"
          val1x="- 8,000"
          val5x="- 40,000"
          color1x={colors.yellow}
          color5x={colors.red}
          bold
        />
        <Row
          label="Capital Left"
          val1x="92,000"
          val5x="60,000"
          color1x={colors.green}
          color5x={colors.red}
          bold
        />
        <Row
          label="% of Capital Lost"
          val1x="8%"
          val5x="40%"
          color1x={colors.yellow}
          color5x={colors.red}
          bold
        />
      </Card>

      {/* Hidden Costs */}
      <Card style={{ background: "#1a1207", border: `1px solid #422006` }}>
        <div
          style={{
            color: colors.yellow,
            fontSize: 20,
            fontWeight: 700,
            marginBottom: 16,
          }}
        >
          What nobody tells you about 5x
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div style={{ color: colors.textSecondary, fontSize: 19, lineHeight: 1.5 }}>
            <span style={{ color: colors.red, fontWeight: 600 }}>Margin Interest</span>{" "}
            — 12-18% p.a. on the 4L you borrowed
          </div>
          <div style={{ color: colors.textSecondary, fontSize: 19, lineHeight: 1.5 }}>
            <span style={{ color: colors.red, fontWeight: 600 }}>Auto Square-off</span>{" "}
            — Broker closes your position at 3:20 PM. No choice.
          </div>
          <div style={{ color: colors.textSecondary, fontSize: 19, lineHeight: 1.5 }}>
            <span style={{ color: colors.red, fontWeight: 600 }}>Margin Call</span>{" "}
            — Broker liquidates before YOUR stop-loss hits
          </div>
          <div style={{ color: colors.textSecondary, fontSize: 19, lineHeight: 1.5 }}>
            <span style={{ color: colors.red, fontWeight: 600 }}>Recovery math</span>{" "}
            — You need a 67% gain just to recover from a 40% loss
          </div>
        </div>
      </Card>

      {/* Bottom tagline */}
      <div style={{ textAlign: "center", marginTop: 4 }}>
        <div style={{ color: colors.textMuted, fontSize: 18, fontStyle: "italic" }}>
          Leverage doesn't add edge. It amplifies whatever is already there.
        </div>
      </div>
    </AbsoluteFill>
  );
};
