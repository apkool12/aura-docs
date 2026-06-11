import type { Metadata, Viewport } from "next";
import EmotionRegistry from "@/components/EmotionRegistry";
import GlobalStyles from "@/components/GlobalStyles";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { getHubMeta } from "@/lib/data";

export const metadata: Metadata = {
  title: "Aura Docs — 기술 문서",
  description:
    "Aura AirTouch 운영 안정성 문서. CameraX · MediaPipe · 제스처 FSM · Accessibility 터치 주입 이슈·해결·검증 기록.",
  openGraph: {
    title: "Aura Docs — 기술 문서",
    description: "AirTouch 운영 안정성 및 시스템 아키텍처 문서",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#FAFAFA",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const meta = getHubMeta();

  return (
    <html lang="ko">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.css"
        />
      </head>
      <body style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <EmotionRegistry>
          <GlobalStyles />
          <Header />
          <main style={{ flex: 1 }}>{children}</main>
          <Footer builtAt={meta.built_at} />
        </EmotionRegistry>
      </body>
    </html>
  );
}
