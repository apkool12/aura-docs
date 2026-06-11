"use client";

import styled from "@emotion/styled";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { colors, media, pagePadding, radii, touchMin } from "@/lib/theme";

const Bar = styled.header`
  position: sticky;
  top: 0;
  z-index: 100;
  backdrop-filter: blur(16px);
  background: ${colors.headerBg};
  border-bottom: 1px solid ${colors.border};
  padding-top: env(safe-area-inset-top);
`;

const Inner = styled.div`
  max-width: 1120px;
  margin: 0 auto;
  padding: 12px ${pagePadding};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;

  ${media.md} {
    flex-wrap: wrap;
  }
`;

const Brand = styled(Link)`
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 700;
  font-size: 0.95rem;
  letter-spacing: -0.02em;
  flex-shrink: 0;
  min-height: ${touchMin};
`;

const Mark = styled.span`
  width: 32px;
  height: 32px;
  border-radius: ${radii.sm};
  background: ${colors.accentStrong};
  color: ${colors.onAccent};
  display: grid;
  place-items: center;
  font-weight: 800;
  font-size: 0.85rem;
`;

const BrandText = styled.span`
  ${media.sm} {
    font-size: 0.88rem;
  }
`;

const Nav = styled.nav`
  display: flex;
  gap: 6px;
  flex-wrap: nowrap;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
  max-width: 100%;
  padding: 2px 0;

  &::-webkit-scrollbar {
    display: none;
  }

  ${media.md} {
    width: 100%;
    justify-content: flex-start;
    mask-image: linear-gradient(
      to right,
      black calc(100% - 24px),
      transparent 100%
    );
  }
`;

const NavLink = styled(Link, {
  shouldForwardProp: (prop) => prop !== "active",
})<{ active?: boolean }>`
  padding: 10px 16px;
  min-height: ${touchMin};
  display: inline-flex;
  align-items: center;
  border-radius: ${radii.pill};
  font-size: 0.82rem;
  font-weight: 500;
  white-space: nowrap;
  flex-shrink: 0;
  color: ${({ active }) => (active ? colors.text : colors.muted)};
  background: ${({ active }) => (active ? colors.accentSoft : "transparent")};
  border: 1px solid
    ${({ active }) => (active ? "rgba(0, 188, 212, 0.35)" : "transparent")};
  transition: all 0.2s ease;

  &:hover {
    color: ${colors.text};
    background: ${colors.surfaceHover};
  }

  ${media.sm} {
    padding: 10px 14px;
    font-size: 0.8rem;
  }
`;

const links = [
  { href: "/", label: "개요" },
  { href: "/troubleshooting", label: "트러블슈팅" },
  { href: "/pipeline", label: "아키텍처" },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <Bar>
      <Inner>
        <Brand href="/">
          <Mark>A</Mark>
          <BrandText>Aura Docs</BrandText>
        </Brand>
        <Nav aria-label="primary">
          {links.map((link) => (
            <NavLink
              key={link.href}
              href={link.href}
              active={
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href)
              }
            >
              {link.label}
            </NavLink>
          ))}
        </Nav>
      </Inner>
    </Bar>
  );
}
