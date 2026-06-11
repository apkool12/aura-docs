"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import styled from "@emotion/styled";
import gsap from "gsap";
import { categoryLabels, colors, media, pagePadding, radii, touchMin } from "@/lib/theme";
import type { Category, TroubleshootingEntry } from "@/lib/types";
import EntryCard from "./EntryCard";

const Page = styled.div`
  max-width: 1120px;
  margin: 0 auto;
  padding: clamp(32px, 8vw, 48px) ${pagePadding} clamp(56px, 10vw, 80px);
`;

const Head = styled.div`
  margin-bottom: clamp(24px, 5vw, 32px);
`;

const Title = styled.h1`
  margin: 0 0 10px;
  font-size: clamp(1.6rem, 5vw, 2.4rem);
  font-weight: 800;
  letter-spacing: -0.03em;
`;

const Sub = styled.p`
  margin: 0;
  color: ${colors.muted};
  font-size: clamp(0.88rem, 3.5vw, 0.95rem);
  line-height: 1.65;
  max-width: 56ch;

  ${media.sm} {
    max-width: none;
  }
`;

const Toolbar = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-bottom: 24px;
  position: sticky;
  top: calc(56px + env(safe-area-inset-top));
  z-index: 50;
  padding: 14px;
  border-radius: ${radii.md};
  background: ${colors.toolbarBg};
  backdrop-filter: blur(12px);
  border: 1px solid ${colors.border};

  ${media.sm} {
    top: calc(52px + env(safe-area-inset-top));
    padding: 12px;
    margin-left: -4px;
    margin-right: -4px;
    border-radius: ${radii.sm};
  }
`;

const Tabs = styled.div`
  display: flex;
  flex-wrap: nowrap;
  gap: 8px;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
  padding-bottom: 2px;
  mask-image: linear-gradient(
    to right,
    black calc(100% - 20px),
    transparent 100%
  );

  &::-webkit-scrollbar {
    display: none;
  }
`;

const Tab = styled.button<{ active: boolean }>`
  padding: 10px 16px;
  min-height: ${touchMin};
  border-radius: ${radii.pill};
  border: 1px solid
    ${({ active }) => (active ? "rgba(0, 188, 212, 0.4)" : colors.border)};
  background: ${({ active }) => (active ? colors.accentSoft : "transparent")};
  color: ${({ active }) => (active ? colors.text : colors.muted)};
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
  font-family: inherit;
  white-space: nowrap;
  flex-shrink: 0;

  ${media.sm} {
    padding: 10px 14px;
    font-size: 0.78rem;
  }
`;

const SearchRow = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;

  @media (min-width: 480px) {
    flex-direction: row;
    align-items: center;
    gap: 12px;
  }
`;

const Input = styled.input`
  flex: 1;
  width: 100%;
  min-height: ${touchMin};
  padding: 12px 14px;
  border-radius: ${radii.sm};
  border: 1px solid ${colors.border};
  background: ${colors.bgElevated};
  color: ${colors.text};
  font-family: inherit;
  font-size: 16px;

  &::placeholder {
    color: ${colors.subtle};
  }

  &:focus {
    outline: none;
    border-color: rgba(0, 188, 212, 0.5);
  }
`;

const Count = styled.span`
  font-size: 0.82rem;
  color: ${colors.muted};
  white-space: nowrap;
  text-align: right;

  ${media.sm} {
    text-align: left;
  }
`;

const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const Empty = styled.p`
  text-align: center;
  padding: 48px 20px;
  color: ${colors.muted};
`;

const TABS: Array<{ key: Category | "all"; label: string }> = [
  { key: "all", label: "전체" },
  { key: "opt", label: categoryLabels.opt },
  { key: "build", label: categoryLabels.build },
  { key: "camera", label: categoryLabels.camera },
  { key: "gesture", label: categoryLabels.gesture },
  { key: "other", label: categoryLabels.other },
];

export default function TroubleshootingView({
  entries,
}: {
  entries: TroubleshootingEntry[];
}) {
  const [tab, setTab] = useState<Category | "all">("all");
  const [query, setQuery] = useState("");
  const listRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return entries.filter((e) => {
      if (tab !== "all" && e.category !== tab) return false;
      if (!q) return true;
      const hay = `${e.id} ${e.title} ${JSON.stringify(e.fields)}`.toLowerCase();
      return hay.includes(q);
    });
  }, [entries, tab, query]);

  useEffect(() => {
    if (!listRef.current) return;
    gsap.fromTo(
      listRef.current.children,
      { y: 16, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.4, stagger: 0.04, ease: "power2.out" },
    );
  }, [filtered]);

  return (
    <Page>
      <Head>
        <Title>트러블슈팅 문서</Title>
        <Sub>
          증상, 원인, 해결, 검증, Go/No-Go 기준을 체계적으로 기록한{" "}
          {entries.length}건의 기술 문서입니다. 각 항목은 재현 조건과 정량
          검증 지표를 포함합니다.
        </Sub>
      </Head>

      <Toolbar>
        <Tabs role="tablist">
          {TABS.map((t) => (
            <Tab
              key={t.key}
              role="tab"
              active={tab === t.key}
              onClick={() => setTab(t.key)}
            >
              {t.label}
            </Tab>
          ))}
        </Tabs>
        <SearchRow>
          <Input
            type="search"
            placeholder="ID, 증상, 파일명 검색"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            enterKeyHint="search"
          />
          <Count className="tnum">
            {filtered.length} / {entries.length} 표시
          </Count>
        </SearchRow>
      </Toolbar>

      {filtered.length === 0 ? (
        <Empty>일치하는 항목이 없습니다.</Empty>
      ) : (
        <List ref={listRef}>
          {filtered.map((entry) => (
            <EntryCard key={entry.id} entry={entry} />
          ))}
        </List>
      )}
    </Page>
  );
}
