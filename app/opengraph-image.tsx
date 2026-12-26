import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#faf7f1",
          padding: 80,
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            fontFamily: "system-ui, sans-serif",
            fontSize: 22,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "#8b8578",
          }}
        >
          Odontologia contemporânea
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 148,
              lineHeight: 1,
              letterSpacing: -4,
              color: "#252824",
            }}
          >
            Alva
          </div>
          <div
            style={{
              marginTop: 24,
              fontFamily: "system-ui, sans-serif",
              fontSize: 30,
              lineHeight: 1.4,
              color: "#4d4c45",
              maxWidth: 760,
            }}
          >
            Um cuidado que começa antes do sorriso.
          </div>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #c9bfa9",
            paddingTop: 28,
            fontFamily: "system-ui, sans-serif",
            fontSize: 22,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#43584c",
          }}
        >
          <span>Confiança · Cuidado · Precisão</span>
          <span>Zentrix Interactive</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
