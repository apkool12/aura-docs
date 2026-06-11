"use client";

import { useEffect, useRef, useState } from "react";
import styled from "@emotion/styled";
import gsap from "gsap";
import CategoryBadge from "@/components/CategoryBadge";
import { colors, fonts, media, radii, shadows, touchMin } from "@/lib/theme";
import { formatDate } from "@/lib/data";
import type { TroubleshootingEntry } from "@/lib/types";

const Card = styled.article`
  border-radius: ${radii.md};
  background: ${colors.surface};
  border: 1px solid ${colors.border};
  box-shadow: ${shadows.card};
  overflow: hidden;
`;

const Header = styled.button`
  width: 100%;
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 12px;
  align-items: start;
  padding: clamp(14px, 3vw, 18px) clamp(14px, 3vw, 20px);
  min-height: ${touchMin};
  border: none;
  background: transparent;
  color: inherit;
  text-align: left;
  cursor: pointer;
  font: inherit;

  @media (hover: hover) {
    &:hover {
      background: ${colors.surfaceHover};
    }
  }
`;

const Meta = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px 8px;
  margin-bottom: 8px;
  align-items: center;
`;

const Id = styled.span`
  font-size: 0.7rem;
  font-family: ${fonts.mono};
  color: ${colors.muted};
  word-break: break-all;
`;

const Date = styled.span`
  font-size: 0.72rem;
  color: ${colors.subtle};
`;

const Title = styled.h3`
  margin: 0;
  font-size: clamp(0.88rem, 3.5vw, 0.95rem);
  font-weight: 600;
  line-height: 1.5;
  padding-right: 4px;
`;

const Chevron = styled.span<{ open: boolean }>`
  font-size: 1.2rem;
  color: ${colors.muted};
  transform: rotate(${({ open }) => (open ? "180deg" : "0deg")});
  transition: transform 0.25s ease;
  padding-top: 4px;
  min-width: 24px;
  text-align: center;
`;

const Body = styled.div`
  border-top: 1px solid ${colors.border};
  padding: 4px clamp(14px, 3vw, 20px) clamp(14px, 3vw, 18px);
`;

const Field = styled.div`
  padding: 14px 0;
  border-bottom: 1px solid ${colors.border};

  &:last-child {
    border-bottom: none;
  }
`;

const FieldLabel = styled.span<{ accent: string }>`
  display: inline-block;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: ${({ accent }) => accent};
  margin-bottom: 8px;
`;

const FieldList = styled.ul`
  margin: 0;
  padding-left: 18px;
  color: ${colors.muted};
  font-size: clamp(0.82rem, 3.2vw, 0.86rem);
  line-height: 1.6;
  word-break: break-word;

  li + li {
    margin-top: 6px;
  }

  code {
    font-size: 0.78rem;
    background: ${colors.bgElevated};
    padding: 1px 5px;
    border-radius: 4px;
    color: ${colors.text};
    word-break: break-all;
  }

  ${media.sm} {
    padding-left: 16px;
  }
`;

const FIELD_ORDER = [
  "증상",
  "영향 범위",
  "영향",
  "재현 절차",
  "재현",
  "원인",
  "원인(복합)",
  "해결",
  "해결(단계적)",
  "검증",
  "검증(권장)",
  "회귀 방지",
  "Go/No-Go",
];

const FIELD_COLORS: Record<string, string> = {
  증상: colors.symptom,
  "영향 범위": colors.camera,
  영향: colors.camera,
  "재현 절차": "#CA8A04",
  재현: "#CA8A04",
  원인: colors.gesture,
  "원인(복합)": colors.gesture,
  해결: colors.fix,
  "해결(단계적)": colors.fix,
  검증: colors.build,
  "검증(권장)": colors.build,
  "회귀 방지": colors.other,
  "Go/No-Go": colors.accent,
};

function renderInline(text: string) {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, i) => {
    if (part.startsWith("`") && part.endsWith("`")) {
      return <code key={i}>{part.slice(1, -1)}</code>;
    }
    return part;
  });
}

export default function EntryCard({ entry }: { entry: TroubleshootingEntry }) {
  const [open, setOpen] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!bodyRef.current) return;
    if (open) {
      gsap.fromTo(
        bodyRef.current,
        { height: 0, opacity: 0 },
        { height: "auto", opacity: 1, duration: 0.35, ease: "power2.out" },
      );
    }
  }, [open]);

  const fields = FIELD_ORDER.filter((key) => entry.fields[key]?.length);

  return (
    <Card className="ts-entry">
      <Header type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open}>
        <div>
          <Meta>
            <CategoryBadge category={entry.category} variant="solid" />
            <Id>{entry.id}</Id>
            <Date>{formatDate(entry.date)}</Date>
          </Meta>
          <Title>{entry.title}</Title>
        </div>
        <Chevron open={open}>⌄</Chevron>
      </Header>
      {open && (
        <Body ref={bodyRef}>
          {fields.map((key) => (
            <Field key={key}>
              <FieldLabel accent={FIELD_COLORS[key] ?? colors.muted}>
                {key}
              </FieldLabel>
              <FieldList>
                {entry.fields[key].map((line, i) => (
                  <li key={i}>{renderInline(line)}</li>
                ))}
              </FieldList>
            </Field>
          ))}
        </Body>
      )}
    </Card>
  );
}
