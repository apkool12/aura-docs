export const colors = {
  bg: "#FAFAFA",
  bgElevated: "#F3F4F6",
  surface: "#FFFFFF",
  surfaceHover: "#F9FAFB",
  border: "#E5E7EB",
  borderStrong: "#D1D5DB",
  text: "#111827",
  muted: "#6B7280",
  subtle: "#9CA3AF",
  accent: "#00BCD4",
  accentSoft: "#E0F7FA",
  accentStrong: "#0097A7",
  onAccent: "#FFFFFF",
  glow: "rgba(0, 188, 212, 0.18)",
  headerBg: "rgba(255, 255, 255, 0.9)",
  toolbarBg: "rgba(255, 255, 255, 0.96)",
  opt: "#10B981",
  build: "#3B82F6",
  camera: "#F59E0B",
  gesture: "#8B5CF6",
  other: "#6B7280",
  symptom: "#EF4444",
  fix: "#10B981",
} as const;

export const categoryColors: Record<string, string> = {
  opt: colors.opt,
  build: colors.build,
  camera: colors.camera,
  gesture: colors.gesture,
  other: colors.other,
};

/** Light badge backgrounds — matches docs/artifacts/_styles.css */
export const categorySoft: Record<string, string> = {
  opt: "#ECFDF5",
  build: "#EFF6FF",
  camera: "#FFFBEB",
  gesture: "#F5F3FF",
  other: "#F3F4F6",
};

/** Badge label text — darker shade for contrast on soft bg */
export const categoryText: Record<string, string> = {
  opt: "#047857",
  build: "#1D4ED8",
  camera: "#B45309",
  gesture: "#6D28D9",
  other: "#374151",
};

/** Solid badge backgrounds — white label text (troubleshooting cards) */
export const categorySolid: Record<string, string> = {
  opt: "#059669",
  build: "#2563EB",
  camera: "#D97706",
  gesture: "#7C3AED",
  other: "#4B5563",
};

export const categoryLabels: Record<string, string> = {
  opt: "최적화",
  build: "빌드·CI",
  camera: "카메라·MP",
  gesture: "제스처·터치",
  other: "기타",
};

export const fonts = {
  sans:
    '"Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", "Noto Sans KR", sans-serif',
  mono: '"JetBrains Mono", "SF Mono", ui-monospace, Menlo, Consolas, monospace',
};

export const radii = {
  sm: "8px",
  md: "14px",
  lg: "20px",
  pill: "999px",
};

export const shadows = {
  card: "0 1px 2px rgba(17, 24, 39, 0.04), 0 4px 16px rgba(17, 24, 39, 0.06)",
  glow: "0 4px 24px rgba(0, 188, 212, 0.2)",
};

export const breakpoints = {
  sm: 480,
  md: 768,
  lg: 1024,
} as const;

export const media = {
  sm: `@media (max-width: ${breakpoints.sm}px)`,
  md: `@media (max-width: ${breakpoints.md}px)`,
} as const;

export const pagePadding = "clamp(16px, 4vw, 20px)";
export const touchMin = "44px";
