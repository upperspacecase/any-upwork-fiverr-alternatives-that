import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  spring,
  useVideoConfig,
  Easing,
} from "remotion";

const formatMoney = (n: number) => {
  const rounded = Math.round(n);
  return `$${rounded.toLocaleString("en-US")}`;
};

type RowProps = {
  label: string;
  invoice: number;
  feePct: number;
  feeLabel: string;
  rowProgress: number;
  feeFill: number;
  netReveal: number;
  isOurs: boolean;
};

const Row: React.FC<RowProps> = ({
  label,
  invoice,
  feePct,
  feeLabel,
  rowProgress,
  feeFill,
  netReveal,
  isOurs,
}) => {
  const net = invoice - invoice * (feePct / 100);
  const animatedNet = interpolate(netReveal, [0, 1], [invoice, net], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const barWidth = interpolate(rowProgress, [0, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const feeBarWidth = interpolate(feeFill, [0, 1], [0, feePct / 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        opacity: interpolate(rowProgress, [0, 0.2], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        transform: `translateY(${interpolate(rowProgress, [0, 0.2], [12, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })}px)`,
        marginBottom: 56,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          marginBottom: 18,
        }}
      >
        <div
          style={{
            fontSize: 28,
            fontWeight: 600,
            letterSpacing: "-0.01em",
            color: "#0A0A0A",
          }}
        >
          {label}
        </div>
        <div
          style={{
            fontSize: 22,
            fontWeight: 500,
            color: isOurs ? "#1D4ED8" : "#9A9A9A",
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {feeLabel}
        </div>
      </div>

      <div
        style={{
          position: "relative",
          height: 64,
          borderRadius: 8,
          background: "#EFEDE6",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            width: `${barWidth * 100}%`,
            background: isOurs ? "#1D4ED8" : "#0A0A0A",
            transformOrigin: "left",
          }}
        />
        {!isOurs && (
          <div
            style={{
              position: "absolute",
              top: 0,
              right: 0,
              height: "100%",
              width: `${feeBarWidth * 100}%`,
              background:
                "repeating-linear-gradient(45deg, #C53030 0 8px, #B42020 8px 16px)",
            }}
          />
        )}
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          marginTop: 16,
        }}
      >
        <div
          style={{
            fontSize: 18,
            color: "#6B6B6B",
            letterSpacing: "0.02em",
            textTransform: "uppercase",
            fontWeight: 500,
          }}
        >
          You keep
        </div>
        <div
          style={{
            fontSize: 56,
            fontWeight: 700,
            letterSpacing: "-0.03em",
            color: isOurs ? "#1D4ED8" : "#0A0A0A",
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {formatMoney(animatedNet)}
        </div>
      </div>
    </div>
  );
};

export const Demo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const headlineIn = spring({
    frame,
    fps,
    config: { damping: 200 },
    durationInFrames: 18,
  });

  const upworkRow = interpolate(frame, [10, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const upworkFee = interpolate(frame, [40, 70], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const upworkNet = interpolate(frame, [55, 85], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const oursRow = interpolate(frame, [95, 115], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const oursNet = interpolate(frame, [115, 145], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const fadeOut = interpolate(
    frame,
    [durationInFrames - 12, durationInFrames - 1],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill
      style={{
        background: "#FAFAF7",
        fontFamily: "Inter, system-ui, -apple-system, sans-serif",
        padding: "72px 88px",
        opacity: fadeOut,
      }}
    >
      <div
        style={{
          opacity: headlineIn,
          transform: `translateY(${interpolate(headlineIn, [0, 1], [10, 0])}px)`,
          marginBottom: 48,
        }}
      >
        <div
          style={{
            fontSize: 18,
            color: "#6B6B6B",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            fontWeight: 500,
            marginBottom: 14,
          }}
        >
          Monthly invoice — $1,500
        </div>
        <div
          style={{
            fontSize: 36,
            fontWeight: 600,
            letterSpacing: "-0.02em",
            color: "#0A0A0A",
          }}
        >
          What you actually take home
        </div>
      </div>

      <Row
        label="On Upwork"
        invoice={1500}
        feePct={10}
        feeLabel={
          upworkFee > 0.1 ? "−10% commission + connects" : "10% commission"
        }
        rowProgress={upworkRow}
        feeFill={upworkFee}
        netReveal={upworkNet}
        isOurs={false}
      />

      <Row
        label="On our platform"
        invoice={1500}
        feePct={0}
        feeLabel="0% commission"
        rowProgress={oursRow}
        feeFill={1}
        netReveal={oursNet}
        isOurs={true}
      />
    </AbsoluteFill>
  );
};
