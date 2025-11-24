/**
 * Flamingo Design System - Theme Configuration
 * 전체 테마 설정 및 디자인 토큰
 */

import { colors } from "./colors";
import { typography, typographyPresets } from "./typography";

export const theme = {
  colors,
  typography,
  typographyPresets,

  // Spacing - 간격 설정
  spacing: {
    xs: "4px",
    sm: "8px",
    md: "16px",
    lg: "24px",
    xl: "32px",
    xxl: "48px",
  },

  // Border Radius - 모서리 둥글기
  borderRadius: {
    sm: "4px",
    md: "8px",
    lg: "12px",
    full: "9999px",
  },

  // Shadows - 그림자
  shadows: {
    bottom1: "0px 2px 10px 0px rgba(25, 1, 52, 0.12)",
    bottom2: "0px 4px 10px 0px rgba(25, 1, 52, 0.16)",
    top1: "0px -2px 10px 0px rgba(25, 1, 52, 0.12)",
    top2: "0px -4px 10px 0px rgba(25, 1, 52, 0.16)",
    borderBottom: "inset 0px -1px 0px 0px #EAEAEA",
    borderTop: "inset 0px 1px 0px 0px #EAEAEA",
  },
} as const;

export type Theme = typeof theme;
