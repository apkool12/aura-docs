"use client";

import { useEffect, useRef } from "react";
import styled from "@emotion/styled";
import gsap from "gsap";
import Link from "next/link";
import { colors, media, pagePadding, radii, touchMin } from "@/lib/theme";

const Section = styled.section`
  position: relative;
  padding: clamp(48px, 10vw, 72px) ${pagePadding} clamp(36px, 8vw, 48px);
`;

const Inner = styled.div`
  max-width: 1120px;
  margin: 0 auto;
`;

const Eyebrow = styled.p`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 20px;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: ${colors.accentStrong};
`;

const Dot = styled.span`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: ${colors.accent};
  flex-shrink: 0;
`;

const Title = styled.h1`
  margin: 0 0 18px;
  font-size: clamp(1.9rem, 7.5vw, 3.4rem);
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.04em;
  max-width: 16ch;
`;

const Sub = styled.p`
  margin: 0 0 32px;
  max-width: 42ch;
  color: ${colors.muted};
  font-size: clamp(0.92rem, 3.5vw, 1.02rem);
  line-height: 1.7;

  ${media.sm} {
    max-width: none;
  }
`;

const Actions = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;

  ${media.sm} {
    width: 100%;
  }

  @media (min-width: 480px) {
    flex-direction: row;
    flex-wrap: wrap;
    gap: 12px;
  }
`;

const Primary = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: ${touchMin};
  padding: 14px 22px;
  border-radius: ${radii.pill};
  background: ${colors.accentStrong};
  color: ${colors.onAccent};
  font-weight: 700;
  font-size: 0.9rem;
  transition: background 0.2s ease;

  ${media.sm} {
    width: 100%;
  }

  @media (hover: hover) {
    &:hover {
      background: ${colors.accent};
    }
  }
`;

const Secondary = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: ${touchMin};
  padding: 14px 22px;
  border-radius: ${radii.pill};
  border: 1px solid ${colors.borderStrong};
  color: ${colors.text};
  font-weight: 600;
  font-size: 0.9rem;
  background: ${colors.surface};
  transition: background 0.2s ease;

  ${media.sm} {
    width: 100%;
  }

  @media (hover: hover) {
    &:hover {
      background: ${colors.surfaceHover};
    }
  }
`;

interface HeroProps {
  entryCount: number;
}

export default function Hero({ entryCount }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-line", {
        y: 48,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: "power3.out",
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <Section ref={sectionRef}>
      <Inner>
        <Eyebrow className="hero-line">
          <Dot />
          Aura · AirTouch
        </Eyebrow>
        <Title className="hero-line">
          운영 안정성
          <br />
          기술 문서
        </Title>
        <Sub className="hero-line">
          CameraX, MediaPipe, 제스처 FSM, Accessibility 터치 주입까지 — 반복 사용
          가능한 신뢰성을 목표로 축적한 {entryCount}건의 이슈·해결·검증 기록입니다.
        </Sub>
        <Actions className="hero-line">
          <Primary href="/troubleshooting">트러블슈팅 문서</Primary>
          <Secondary href="/pipeline">시스템 아키텍처</Secondary>
        </Actions>
      </Inner>
    </Section>
  );
}
