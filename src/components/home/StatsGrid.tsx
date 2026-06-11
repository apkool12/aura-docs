"use client";

import { useEffect, useRef } from "react";
import styled from "@emotion/styled";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { categoryColors, categoryLabels, colors, media, pagePadding, radii, shadows } from "@/lib/theme";
import type { HubMeta } from "@/lib/types";

gsap.registerPlugin(ScrollTrigger);

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 14px;
  max-width: 1120px;
  margin: 0 auto;
  padding: 0 ${pagePadding} clamp(40px, 8vw, 56px);

  ${media.md} {
    grid-template-columns: repeat(2, 1fr);
  }

  ${media.sm} {
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
  }
`;

const Card = styled.article`
  padding: clamp(16px, 4vw, 22px) clamp(14px, 3vw, 18px);
  border-radius: ${radii.md};
  background: ${colors.surface};
  border: 1px solid ${colors.border};
  box-shadow: ${shadows.card};

  &:first-of-type {
    ${media.md} {
      grid-column: 1 / -1;
    }
  }
`;

const Label = styled.span`
  display: block;
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: ${colors.subtle};
  margin-bottom: 10px;
`;

const Value = styled.span`
  display: block;
  font-size: clamp(1.6rem, 6vw, 2.2rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 1;
  margin-bottom: 6px;
`;

const Sub = styled.span`
  font-size: 0.75rem;
  color: ${colors.muted};
  line-height: 1.4;
`;

function animateCount(el: HTMLElement, target: number) {
  const obj = { val: 0 };
  gsap.to(obj, {
    val: target,
    duration: 1.6,
    ease: "power2.out",
    snap: { val: 1 },
    onUpdate: () => {
      el.textContent = String(Math.round(obj.val));
    },
    scrollTrigger: {
      trigger: el,
      start: "top 85%",
      once: true,
    },
  });
}

export default function StatsGrid({ meta }: { meta: HubMeta }) {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gridRef.current?.querySelectorAll("[data-count]").forEach((node) => {
        const el = node as HTMLElement;
        animateCount(el, Number(el.dataset.count));
      });
      gsap.from(".stat-card", {
        y: 32,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: {
          trigger: gridRef.current,
          start: "top 80%",
          once: true,
        },
      });
    }, gridRef);
    return () => ctx.revert();
  }, [meta]);

  const items = [
    { label: "전체 항목", value: meta.entry_count, sub: "TS + AURA-OPT", key: "total" },
    { label: "최적화", value: meta.categories.opt, sub: "AURA-OPT", key: "opt", color: categoryColors.opt },
    { label: "카메라·MP", value: meta.categories.camera, sub: "CameraX + MediaPipe", key: "camera", color: categoryColors.camera },
    { label: "제스처·터치", value: meta.categories.gesture, sub: "FSM · 인젝션", key: "gesture", color: categoryColors.gesture },
    { label: "빌드·CI", value: meta.categories.build, sub: "Gradle · AGP", key: "build", color: categoryColors.build },
  ];

  return (
    <Grid ref={gridRef}>
      {items.map((item) => (
        <Card key={item.key} className="stat-card">
          <Label>{item.label}</Label>
          <Value
            className="tnum"
            data-count={item.value}
            style={{ color: item.color ?? colors.accent }}
          >
            0
          </Value>
          <Sub>{item.sub}</Sub>
        </Card>
      ))}
    </Grid>
  );
}
