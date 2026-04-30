import { ImageResponse } from "next/og"
import { localizedData } from "@/lib/data"

export const alt = "Andrea Torres Cerdan — Transformación Digital & Producto"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default async function Image() {
  const { person } = localizedData.es

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#FAF7F2",
          backgroundImage: [
            "radial-gradient(circle at 8% 12%, rgba(139, 92, 246, 0.45) 0%, transparent 42%)",
            "radial-gradient(circle at 95% 92%, rgba(56, 189, 248, 0.45) 0%, transparent 42%)",
            "radial-gradient(circle at 60% 100%, rgba(253, 224, 71, 0.35) 0%, transparent 35%)",
          ].join(", "),
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        {/* Top row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 18,
                height: 18,
                borderRadius: 9,
                background: "#8B5CF6",
              }}
            />
            <span
              style={{
                fontSize: 32,
                color: "#1E3A8A",
                fontWeight: 700,
                letterSpacing: 1,
              }}
            >
              AT
            </span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              padding: "14px 28px",
              borderRadius: 999,
              border: "1px solid rgba(30, 58, 138, 0.18)",
              background: "rgba(255, 255, 255, 0.65)",
              fontSize: 22,
              color: "#1E3A8A",
              letterSpacing: 3,
              textTransform: "uppercase",
              fontWeight: 600,
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: 5,
                background: "#8B5CF6",
              }}
            />
            {person.location}
          </div>
        </div>

        {/* Center: name + tagline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 32,
            maxWidth: 1040,
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 104,
              lineHeight: 1.02,
              color: "#1E3A8A",
              fontWeight: 700,
              letterSpacing: -3,
            }}
          >
            <span>Andrea Melissa</span>
            <span
              style={{
                background:
                  "linear-gradient(120deg, #1E3A8A 0%, #8B5CF6 55%, #38BDF8 100%)",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              Torres Cerdan
            </span>
          </div>
          <p
            style={{
              fontSize: 34,
              lineHeight: 1.35,
              color: "#475569",
              margin: 0,
              maxWidth: 980,
            }}
          >
            {person.tagline}
          </p>
        </div>

        {/* Bottom row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            <div
              style={{
                height: 6,
                width: 96,
                borderRadius: 3,
                background: "#FDE047",
              }}
            />
            <span
              style={{
                fontSize: 26,
                color: "#1E3A8A",
                fontWeight: 700,
                letterSpacing: 3,
                textTransform: "uppercase",
              }}
            >
              {person.role}
            </span>
          </div>
          <span
            style={{
              fontSize: 22,
              color: "#64748B",
              fontFamily: "monospace",
            }}
          >
            @andrea13-12
          </span>
        </div>
      </div>
    ),
    { ...size }
  )
}
