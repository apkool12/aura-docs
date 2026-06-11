import {
  categoryLabels,
  categorySoft,
  categorySolid,
  categoryText,
  colors,
} from "@/lib/theme";
import type { Category } from "@/lib/types";

const VALID: Category[] = ["opt", "build", "camera", "gesture", "other"];

export function normalizeCategory(category: string | undefined): Category {
  if (category && VALID.includes(category as Category)) {
    return category as Category;
  }
  return "other";
}

export function getBadgeColors(category: Category, variant: "soft" | "solid") {
  const cat = normalizeCategory(category);
  if (variant === "solid") {
    return {
      background: categorySolid[cat],
      color: colors.onAccent,
      label: categoryLabels[cat],
    };
  }
  return {
    background: categorySoft[cat],
    color: categoryText[cat],
    label: categoryLabels[cat],
  };
}
