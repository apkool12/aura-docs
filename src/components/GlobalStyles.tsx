"use client";

import { Global, css } from "@emotion/react";
import { colors, fonts } from "@/lib/theme";

const globalCss = css`
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  html {
    scroll-behavior: smooth;
    -webkit-text-size-adjust: 100%;
    font-family: ${fonts.sans};
  }

  body,
  button,
  input,
  textarea,
  select {
    font-family: ${fonts.sans};
  }

  body {
    margin: 0;
    min-height: 100vh;
    min-height: 100dvh;
    background: ${colors.bg};
    color: ${colors.text};
    font-size: clamp(14px, 3.6vw, 15px);
    line-height: 1.65;
    font-feature-settings: "ss01", "ss02", "tnum";
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    overflow-x: hidden;
    padding-left: env(safe-area-inset-left);
    padding-right: env(safe-area-inset-right);
  }

  a {
    color: inherit;
    text-decoration: none;
    -webkit-tap-highlight-color: transparent;
  }

  button {
    -webkit-tap-highlight-color: transparent;
    touch-action: manipulation;
  }

  input {
    font-size: 16px;
  }

  code,
  pre,
  kbd {
    font-family: ${fonts.mono};
  }

  ::selection {
    background: ${colors.accentSoft};
    color: ${colors.text};
  }

  .tnum {
    font-variant-numeric: tabular-nums;
  }
`;

export default function GlobalStyles() {
  return <Global styles={globalCss} />;
}
