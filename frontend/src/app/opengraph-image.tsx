import { ImageResponse } from "next/og";
import { logoDataUrl } from "@/lib/brand-image";

export const alt = "PayPool — wholesale buying, together.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        background: "#f5f6f2",
        color: "#182438",
        padding: "61px 74px",
        position: "relative",
      }}
    >
      <div
        style={{
          display: "flex",
          position: "absolute",
          width: 540,
          height: 540,
          top: -190,
          right: -150,
          borderRadius: 270,
          background: "#dbeee7",
        }}
      />
      <img
        src={await logoDataUrl()}
        alt="PayPool"
        width={255}
        height={85}
        style={{ marginLeft: -8 }}
      />
      <div style={{ display: "flex", flex: 1, alignItems: "center", gap: 60 }}>
        <div style={{ display: "flex", flexDirection: "column", width: 670 }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 700,
              lineHeight: 1.06,
              letterSpacing: -4,
            }}
          >
            Wholesale buying, together.
          </div>
          <div
            style={{
              marginTop: 25,
              color: "#4a5a71",
              fontSize: 25,
              lineHeight: 1.4,
            }}
          >
            Compare live supplier offers, share delivery costs and approve your
            own order.
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 12,
            width: 310,
            padding: 26,
            background: "white",
            borderRadius: 20,
            border: "1px solid #dbe2eb",
          }}
        >
          <div style={{ fontSize: 15, color: "#65738b" }}>
            Illustrative shared order
          </div>
          <div style={{ fontSize: 24, fontWeight: 700 }}>90 kg combined</div>
          <div
            style={{
              display: "flex",
              background: "#e6f3ed",
              borderRadius: 10,
              padding: 14,
              fontSize: 20,
              color: "#13694c",
            }}
          >
            Group price unlocked
          </div>
          <div style={{ fontSize: 42, fontWeight: 700 }}>$48.00</div>
          <div style={{ fontSize: 16, color: "#65738b" }}>
            Delivered price per shop
          </div>
        </div>
      </div>
      <div style={{ fontSize: 19, color: "#3654bd" }}>
        PayPal Sandbox · AI-assisted procurement
      </div>
    </div>,
    size,
  );
}
