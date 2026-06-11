"use client";

import styled from "@emotion/styled";
import { getBadgeColors, normalizeCategory } from "@/lib/categoryBadge";
import { radii } from "@/lib/theme";
import type { Category } from "@/lib/types";

const Badge = styled.span<{
  $background: string;
  $color: string;
}>`
  display: inline-flex;
  align-items: center;
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.03em;
  padding: 4px 10px;
  border-radius: ${radii.pill};
  background: ${({ $background }) => $background};
  color: ${({ $color }) => $color};
`;

export default function CategoryBadge({
  category,
  variant = "soft",
}: {
  category: Category | string | undefined;
  variant?: "soft" | "solid";
}) {
  const cat = normalizeCategory(category);
  const { background, color, label } = getBadgeColors(cat, variant);

  return (
    <Badge $background={background} $color={color}>
      {label}
    </Badge>
  );
}
