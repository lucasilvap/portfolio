import { ImageResponse } from "next/og";
import { PROFILE } from "@/data/resume";

export const alt = `${PROFILE.name} | ${PROFILE.role}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    <div
      style={{
        height: "100%",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: "#09090b",
        backgroundImage:
          "radial-gradient(circle at 25px 25px, rgba(255, 255, 255, 0.05) 2%, transparent 0%), radial-gradient(circle at 75px 75px, rgba(255, 255, 255, 0.05) 2%, transparent 0%)",
        backgroundSize: "100px 100px",
        padding: "64px 80px",
        color: "#f4f4f5",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      {/* Top Header: Badge & Location */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            padding: "8px 18px",
            borderRadius: "9999px",
            backgroundColor: "rgba(16, 185, 129, 0.1)",
            border: "1px solid rgba(16, 185, 129, 0.3)",
          }}
        >
          <div
            style={{
              width: "8px",
              height: "8px",
              borderRadius: "9999px",
              backgroundColor: "#10b981",
            }}
          />
          <span
            style={{
              fontSize: "15px",
              fontWeight: 600,
              color: "#10b981",
              letterSpacing: "0.05em",
              textTransform: "uppercase",
            }}
          >
            {PROFILE.shortRole}
          </span>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: "14px",
            color: "#a1a1aa",
            letterSpacing: "0.05em",
            fontFamily: "monospace",
          }}
        >
          {PROFILE.location}
        </div>
      </div>

      {/* Central Core Title & Narrative */}
      <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "980px" }}>
        <div
          style={{
            display: "flex",
            fontSize: "62px",
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: "-0.03em",
            color: "#fafafa",
          }}
        >
          {PROFILE.name}
        </div>

        <div
          style={{
            display: "flex",
            fontSize: "24px",
            color: "#a1a1aa",
            lineHeight: 1.4,
            letterSpacing: "-0.01em",
          }}
        >
          {PROFILE.role} — Pipelines ETL/ELT com Python, dbt Core, Apache Airflow, Docker &amp;
          Power BI.
        </div>
      </div>

      {/* Footer: Tech Stack Chips */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderTop: "1px solid rgba(255, 255, 255, 0.1)",
          paddingTop: "28px",
        }}
      >
        <div style={{ display: "flex", gap: "12px" }}>
          {["Python", "SQL", "dbt Core", "Apache Airflow", "Docker", "Power BI"].map((tech) => (
            <div
              key={tech}
              style={{
                display: "flex",
                padding: "6px 14px",
                borderRadius: "6px",
                backgroundColor: "#18181b",
                border: "1px solid rgba(255, 255, 255, 0.08)",
                fontSize: "13px",
                fontFamily: "monospace",
                color: "#d4d4d8",
              }}
            >
              {tech}
            </div>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            fontSize: "14px",
            fontFamily: "monospace",
            color: "#71717a",
          }}
        >
          MongoDB • PostgreSQL • SQL Server
        </div>
      </div>
    </div>,
    {
      ...size,
    }
  );
}
