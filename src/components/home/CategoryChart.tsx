"use client";

import { useEffect, useRef, useState } from "react";
import styled from "@emotion/styled";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { categoryColors, categoryLabels, colors, fonts, media, pagePadding, radii, shadows } from "@/lib/theme";
import type { HubMeta } from "@/lib/types";

gsap.registerPlugin(ScrollTrigger);

const Section = styled.section`
  max-width: 1120px;
  margin: 0 auto;
  padding: 0 ${pagePadding} clamp(48px, 8vw, 64px);
`;

const Title = styled.h2`
  margin: 0 0 8px;
  font-size: clamp(1.15rem, 4vw, 1.35rem);
  font-weight: 700;
  letter-spacing: -0.02em;
`;

const Desc = styled.p`
  margin: 0 0 24px;
  font-size: 0.85rem;
  color: ${colors.muted};
  max-width: 48ch;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;

  ${media.md} {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.div`
  padding: clamp(16px, 4vw, 20px);
  border-radius: ${radii.md};
  background: ${colors.surface};
  border: 1px solid ${colors.border};
  box-shadow: ${shadows.card};
  min-height: 260px;
`;

const CardTitle = styled.span`
  display: block;
  font-size: 0.8rem;
  font-weight: 600;
  color: ${colors.muted};
  margin-bottom: 12px;
`;

const ChartWrap = styled.div`
  width: 100%;
  height: 220px;
  min-width: 0;
  min-height: 220px;
`;

const ChartPlaceholder = styled.div`
  width: 100%;
  height: 220px;
  border-radius: ${radii.sm};
  background: ${colors.bgElevated};
`;

export default function CategoryChart({ meta }: { meta: HubMeta }) {
  const ref = useRef<HTMLElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const data = Object.entries(meta.categories).map(([key, value]) => ({
    name: categoryLabels[key] ?? key,
    shortName: (categoryLabels[key] ?? key).replace("·", "\n"),
    value,
    color: categoryColors[key] ?? colors.other,
  }));

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".chart-card", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 75%",
          once: true,
        },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <Section ref={ref}>
      <Title>이슈 분포</Title>
      <Desc>카테고리별 트러블슈팅 항목 수와 비중을 요약합니다.</Desc>
      <Grid>
        <Card className="chart-card">
          <CardTitle>카테고리 비율</CardTitle>
          <ChartWrap>
            {mounted ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  dataKey="value"
                  nameKey="name"
                  innerRadius="52%"
                  outerRadius="78%"
                  paddingAngle={3}
                  stroke={colors.surface}
                  strokeWidth={2}
                >
                  {data.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: colors.surface,
                    border: `1px solid ${colors.border}`,
                    borderRadius: radii.sm,
                    fontSize: 12,
                    color: colors.text,
                    fontFamily: fonts.sans,
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            ) : (
              <ChartPlaceholder aria-hidden />
            )}
          </ChartWrap>
        </Card>
        <Card className="chart-card">
          <CardTitle>항목 수</CardTitle>
          <ChartWrap>
            {mounted ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} barSize={24} margin={{ bottom: 8, left: -16, right: 4 }}>
                <XAxis
                  dataKey="name"
                  tick={{ fill: colors.muted, fontSize: 10, fontFamily: fonts.sans }}
                  axisLine={false}
                  tickLine={false}
                  interval={0}
                  angle={-20}
                  textAnchor="end"
                  height={48}
                />
                <YAxis
                  tick={{ fill: colors.muted, fontSize: 10, fontFamily: fonts.sans }}
                  axisLine={false}
                  tickLine={false}
                  allowDecimals={false}
                  width={28}
                />
                <Tooltip
                  contentStyle={{
                    background: colors.surface,
                    border: `1px solid ${colors.border}`,
                    borderRadius: radii.sm,
                    fontSize: 12,
                    color: colors.text,
                    fontFamily: fonts.sans,
                  }}
                />
                <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                  {data.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
            ) : (
              <ChartPlaceholder aria-hidden />
            )}
          </ChartWrap>
        </Card>
      </Grid>
    </Section>
  );
}
