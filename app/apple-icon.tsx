import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#faf7f1",
          border: "6px solid #43584c",
        }}
      >
        <div
          style={{
            fontFamily: "Georgia, serif",
            fontSize: 104,
            lineHeight: 1,
            color: "#252824",
          }}
        >
          A
        </div>
        <div
          style={{
            width: 84,
            height: 6,
            background: "#43584c",
            marginTop: 8,
          }}
        />
      </div>
    ),
    { ...size }
  );
}
