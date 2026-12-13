import { ImageResponse } from "next/og";
import { COMPANY } from "@/lib/constants/company";

const size = { width: 1200, height: 630 };
const DOMAIN = new URL(COMPANY.contact.website).host;

// QuestSide's dark ground, warm off-white ink and gold accent.
export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#050505",
          color: "#F5F5F0",
          padding: 72,
          borderBottom: "12px solid #C5A059",
        }}
      >
        <div style={{ fontWeight: 800, fontSize: 92, lineHeight: 1, letterSpacing: -3 }}>
          SAHAN SACHINTHA
        </div>
        <div style={{ marginTop: 28, fontSize: 40, color: "#B8B8B0" }}>
          Full-stack software engineer · Web and mobile
        </div>
        <div
          style={{
            marginTop: "auto",
            display: "flex",
            justifyContent: "space-between",
            fontSize: 26,
            color: "#C5A059",
          }}
        >
          <span>sahansachintha.vercel.app</span>
          <span>{`${DOMAIN}/developer`}</span>
        </div>
      </div>
    ),
    size
  );
}
