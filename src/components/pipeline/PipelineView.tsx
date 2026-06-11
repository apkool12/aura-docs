"use client";

import { useEffect, useRef } from "react";
import styled from "@emotion/styled";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { colors, fonts, media, pagePadding, radii, shadows } from "@/lib/theme";

gsap.registerPlugin(ScrollTrigger);

const Page = styled.div`
  max-width: 1120px;
  margin: 0 auto;
  padding: clamp(32px, 8vw, 48px) ${pagePadding} clamp(56px, 10vw, 80px);
`;

const Title = styled.h1`
  margin: 0 0 10px;
  font-size: clamp(1.6rem, 5vw, 2.4rem);
  font-weight: 800;
  letter-spacing: -0.03em;
`;

const Sub = styled.p`
  margin: 0 0 clamp(32px, 6vw, 40px);
  color: ${colors.muted};
  font-size: clamp(0.88rem, 3.5vw, 0.95rem);
  line-height: 1.65;
  max-width: 56ch;

  ${media.sm} {
    max-width: none;
  }
`;

const Flow = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0;
  position: relative;
`;

const Step = styled.article`
  display: grid;
  grid-template-columns: 48px 1fr;
  gap: clamp(12px, 3vw, 20px);
  padding-bottom: clamp(24px, 5vw, 32px);
  position: relative;

  &:not(:last-child)::before {
    content: "";
    position: absolute;
    left: 23px;
    top: 48px;
    bottom: 0;
    width: 2px;
    background: ${colors.border};
  }

  ${media.sm} {
    grid-template-columns: 40px 1fr;
    gap: 12px;

    &:not(:last-child)::before {
      left: 19px;
    }
  }
`;

const Node = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: ${colors.surface};
  border: 2px solid ${colors.accentStrong};
  display: grid;
  place-items: center;
  font-weight: 800;
  font-size: 0.85rem;
  color: ${colors.accent};
  flex-shrink: 0;

  ${media.sm} {
    width: 40px;
    height: 40px;
    font-size: 0.78rem;
  }
`;

const Card = styled.div`
  padding: clamp(16px, 4vw, 22px) clamp(16px, 4vw, 24px);
  border-radius: ${radii.md};
  background: ${colors.surface};
  border: 1px solid ${colors.border};
  box-shadow: ${shadows.card};
`;

const StepTitle = styled.h3`
  margin: 0 0 8px;
  font-size: clamp(0.95rem, 3.8vw, 1.05rem);
  font-weight: 700;
`;

const StepDesc = styled.p`
  margin: 0 0 12px;
  color: ${colors.muted};
  font-size: clamp(0.84rem, 3.2vw, 0.88rem);
  line-height: 1.65;
`;

const Tags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
`;

const Tag = styled.span`
  font-size: 0.7rem;
  padding: 4px 10px;
  border-radius: ${radii.pill};
  background: ${colors.bgElevated};
  color: ${colors.muted};
  border: 1px solid ${colors.border};
  font-family: ${fonts.sans};
  font-weight: 500;
  word-break: break-all;
`;

const Metrics = styled.section`
  margin-top: clamp(36px, 6vw, 48px);
  padding: clamp(20px, 5vw, 28px);
  border-radius: ${radii.lg};
  background: ${colors.accentSoft};
  border: 1px solid ${colors.border};
`;

const MetricsTitle = styled.h2`
  margin: 0 0 20px;
  font-size: clamp(1rem, 3.8vw, 1.1rem);
  font-weight: 700;
`;

const MetricGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;

  ${media.md} {
    grid-template-columns: repeat(2, 1fr);
  }

  ${media.sm} {
    gap: 12px;
  }
`;

const Metric = styled.div`
  text-align: center;
  padding: 8px 4px;
`;

const MetricValue = styled.div`
  font-size: clamp(1.3rem, 5vw, 1.6rem);
  font-weight: 800;
  color: ${colors.accent};
  margin-bottom: 4px;
`;

const MetricLabel = styled.div`
  font-size: 0.76rem;
  color: ${colors.muted};
  line-height: 1.4;
`;

const STEPS = [
  {
    title: "CameraX Frame",
    desc: "Preview와 ImageAnalysis를 분리 운영합니다. adaptive interval로 drop/frame을 제어하고, AnalyzerMetrics로 p95 처리 지연을 추적합니다.",
    tags: ["CameraPreviewController", "HandLandmarkAnalyzer"],
  },
  {
    title: "MediaPipe Hand Landmarks",
    desc: "VIDEO 모드와 GPU/CPU 폴백을 적용합니다. rotationDegrees 전달 및 ROI 확장으로 NO_HAND 복구 시간을 단축합니다.",
    tags: ["MediaPipeHandLandmarkSource", "hand_landmarker.task"],
  },
  {
    title: "Gesture Pipeline",
    desc: "Index tap, pinch-scroll, macro gesture를 통합 처리합니다. GestureStateMachine으로 상태 전이를 명시적으로 관리합니다.",
    tags: ["ProcessHandLandmarksUseCase", "IndexTapGestureDetector"],
  },
  {
    title: "AirTouch Engine",
    desc: "캘리브레이션, EMA 스무딩, 성능 보호 FSM(NORMAL→WARM→HOT→CRITICAL)을 제공합니다. 내부 UI와 외부 오버레이가 동일 엔진을 공유합니다.",
    tags: ["AirTouchEngine", "LowPassFilter2D"],
  },
  {
    title: "Touch Injection",
    desc: "Accessibility Service를 통해 외부 앱에 커서·클릭·스크롤을 주입합니다. AuraOverlayService가 Foreground 상태를 유지합니다.",
    tags: ["AccessibilityTouchInjector", "AuraOverlayService"],
  },
];

export default function PipelineView() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".pipe-step", {
        x: 32,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 70%",
          once: true,
        },
      });
      gsap.from(".pipe-metric", {
        scale: 0.9,
        opacity: 0,
        duration: 0.5,
        stagger: 0.1,
        ease: "back.out(1.4)",
        scrollTrigger: {
          trigger: ".pipe-metrics",
          start: "top 80%",
          once: true,
        },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <Page ref={ref}>
      <Title>시스템 아키텍처</Title>
      <Sub>
        Clean Architecture와 MVVM 기반의 엔드투엔드 처리 흐름입니다. 카메라
        프레임 수집부터 외부 앱 터치 주입까지, 각 계층은 독립적으로 검증·
        운영됩니다.
      </Sub>

      <Flow>
        {STEPS.map((step, i) => (
          <Step key={step.title} className="pipe-step">
            <Node>{i + 1}</Node>
            <Card>
              <StepTitle>{step.title}</StepTitle>
              <StepDesc>{step.desc}</StepDesc>
              <Tags>
                {step.tags.map((tag) => (
                  <Tag key={tag}>{tag}</Tag>
                ))}
              </Tags>
            </Card>
          </Step>
        ))}
      </Flow>

      <Metrics className="pipe-metrics">
        <MetricsTitle>운영 목표 지표 (P0)</MetricsTitle>
        <MetricGrid>
          {[
            { value: "< 35ms", label: "p95 처리 지연" },
            { value: "< 0.05", label: "drop/frame" },
            { value: "≥ 95%", label: "클릭 성공률" },
            { value: "< 1.5s", label: "NO_HAND 복구" },
          ].map((m) => (
            <Metric key={m.label} className="pipe-metric">
              <MetricValue className="tnum">{m.value}</MetricValue>
              <MetricLabel>{m.label}</MetricLabel>
            </Metric>
          ))}
        </MetricGrid>
      </Metrics>
    </Page>
  );
}
