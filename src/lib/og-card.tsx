export const OG_SIZE = { width: 1200, height: 630 } as const;
export const OG_ALT = "Regie Adhia R — Portfolio";

/**
 * Social card content, rendered by Next's ImageResponse (satori).
 * Kept here so the Open Graph and Twitter routes stay in sync.
 */
export function OgCard() {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: "#ffffff",
        color: "#1b1b1b",
        padding: "72px 80px",
        border: "1px solid #e2e2e2",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <span
          style={{
            fontSize: 24,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#474747",
          }}
        >
          Portfolio
        </span>
        <span
          style={{
            fontSize: 24,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#474747",
          }}
        >
          2026
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "flex",
            fontSize: 104,
            fontWeight: 700,
            letterSpacing: "-0.04em",
            lineHeight: 1.05,
          }}
        >
          Regie Adhia R
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 28,
            fontSize: 34,
            lineHeight: 1.35,
            color: "#474747",
            maxWidth: 820,
          }}
        >
          Informatics engineering student and web developer at EgyAdya Studio —
          web apps, machine learning, and C++/OpenGL scene work.
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderTop: "1px solid #e2e2e2",
          paddingTop: 28,
          fontSize: 24,
          color: "#474747",
        }}
      >
        <span style={{ display: "flex" }}>egyadya.my.id</span>
        <span style={{ display: "flex" }}>github.com/regieadhiar</span>
      </div>
    </div>
  );
}
