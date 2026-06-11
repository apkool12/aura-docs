"use client";

import { useEffect, useRef } from "react";
import styled from "@emotion/styled";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import CategoryBadge from "@/components/CategoryBadge";
import { colors, fonts, media, pagePadding, radii, shadows } from "@/lib/theme";
import { formatDate } from "@/lib/data";
import type { TroubleshootingEntry } from "@/lib/types";

gsap.registerPlugin(ScrollTrigger);

const Section = styled.section`
  max-width: 1120px;
  margin: 0 auto;
  padding: 0 ${pagePadding} clamp(56px, 10vw, 80px);
`;

const Head = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 28px;
  flex-wrap: wrap;
`;

const Title = styled.h2`
  margin: 0;
  font-size: clamp(1.15rem, 4vw, 1.35rem);
  font-weight: 700;
`;

const Desc = styled.p`
  margin: 6px 0 0;
  font-size: 0.85rem;
  color: ${colors.muted};
`;

const More = styled(Link)`
  font-size: 0.85rem;
  font-weight: 600;
  color: ${colors.accent};
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
`;

const Timeline = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const Item = styled.article`
  display: grid;
  grid-template-columns: 96px 1fr;
  gap: 16px;
  padding: clamp(14px, 3vw, 18px) clamp(14px, 3vw, 20px);
  border-radius: ${radii.md};
  background: ${colors.surface};
  border: 1px solid ${colors.border};
  box-shadow: ${shadows.card};
  transition: border-color 0.2s ease;

  @media (hover: hover) {
    &:hover {
      border-color: rgba(0, 188, 212, 0.35);
    }
  }

  ${media.md} {
    grid-template-columns: 1fr;
    gap: 10px;
  }
`;

const Date = styled.time`
  font-size: 0.78rem;
  font-weight: 600;
  color: ${colors.subtle};
  font-variant-numeric: tabular-nums;
  padding-top: 2px;

  ${media.md} {
    padding-top: 0;
  }
`;

const Meta = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 6px;
  flex-wrap: wrap;
`;

const Id = styled.span`
  font-size: 0.7rem;
  font-family: ${fonts.mono};
  color: ${colors.muted};
  word-break: break-all;
`;

const EntryTitle = styled.h3`
  margin: 0;
  font-size: clamp(0.88rem, 3.5vw, 0.95rem);
  font-weight: 600;
  line-height: 1.5;
`;

const Snippet = styled.p`
  margin: 8px 0 0;
  font-size: 0.82rem;
  color: ${colors.muted};
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  line-height: 1.55;
`;

function firstField(fields: Record<string, string[]>, keys: string[]): string {
  for (const key of keys) {
    const lines = fields[key];
    if (lines?.length) return lines[0];
  }
  return "";
}

export default function JourneySection({
  entries,
  totalCount,
}: {
  entries: TroubleshootingEntry[];
  totalCount: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const highlights = [...entries]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 8);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".journey-item", {
        x: -24,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 70%",
          once: true,
        },
      });
    }, ref);
    return () => ctx.revert();
  }, [entries]);

  return (
    <Section ref={ref}>
      <Head>
        <div>
          <Title>주요 이슈 타임라인</Title>
          <Desc>최근 등록된 항목을 시간순으로 요약합니다.</Desc>
        </div>
        <More href="/troubleshooting">전체 {totalCount}건 보기 →</More>
      </Head>
      <Timeline>
        {highlights.map((entry) => (
          <Item key={entry.id} className="journey-item">
            <Date dateTime={entry.date}>{formatDate(entry.date)}</Date>
            <div>
              <Meta>
                <CategoryBadge category={entry.category} variant="solid" />
                <Id>{entry.id}</Id>
              </Meta>
              <EntryTitle>{entry.title}</EntryTitle>
              <Snippet>
                {firstField(entry.fields, ["증상", "해결", "원인"])}
              </Snippet>
            </div>
          </Item>
        ))}
      </Timeline>
    </Section>
  );
}
