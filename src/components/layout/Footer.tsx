"use client";

import styled from "@emotion/styled";
import { colors, fonts, pagePadding } from "@/lib/theme";

const Site = styled.footer`
  margin-top: auto;
  border-top: 1px solid ${colors.border};
  padding: 24px ${pagePadding} calc(32px + env(safe-area-inset-bottom));
`;

const Inner = styled.div`
  max-width: 1120px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 0.78rem;
  color: ${colors.subtle};
  line-height: 1.5;
`;

const Code = styled.code`
  font-family: ${fonts.mono};
  background: ${colors.surface};
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 0.72rem;
  color: ${colors.muted};
  word-break: break-all;
`;

export default function Footer({ builtAt }: { builtAt: string }) {
  return (
    <Site>
      <Inner>
        <span>
          Source of Truth · <Code>docs/TROUBLESHOOTING.md</Code>
        </span>
        <span>최종 동기화 {builtAt} · Aura AirTouch Technical Documentation</span>
      </Inner>
    </Site>
  );
}
