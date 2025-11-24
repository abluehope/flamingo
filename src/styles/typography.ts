/**
 * Flamingo Design System - Typography
 * 타이포그래피 시스템 정의
 */

export const typography = {
  // Font Family
  fontFamily: {
    primary: "'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, Roboto, 'Helvetica Neue', 'Segoe UI', 'Apple SD Gothic Neo', 'Noto Sans KR', 'Malgun Gothic', 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', sans-serif",
  },

  // Font Sizes
  fontSize: {
    // Headings
    h1: '32px',
    h2: '24px',
    h3: '20px',
    h4: '16px',
    h5: '14px',
    h6: '12px',
    // UI Content
    mainContent: '16px',
    subContent: '14px',
    tinyContent: '12px',
    // Body
    paragraph: '16px',
  },

  // Font Weights
  fontWeight: {
    regular: 400,
    bold: 700,
    heavy: 900,
  },

  // Line Heights
  lineHeight: {
    tight: 1.4,  // For UI and Headings
    normal: 1.6, // For Body/Paragraph
  },
} as const;

// Typography presets for easy use
export const typographyPresets = {
  // Headings
  h1: {
    fontSize: typography.fontSize.h1,
    fontWeight: typography.fontWeight.heavy,
    lineHeight: typography.lineHeight.tight,
  },
  h2: {
    fontSize: typography.fontSize.h2,
    fontWeight: typography.fontWeight.heavy,
    lineHeight: typography.lineHeight.tight,
  },
  h3: {
    fontSize: typography.fontSize.h3,
    fontWeight: typography.fontWeight.heavy,
    lineHeight: typography.lineHeight.tight,
  },
  h4: {
    fontSize: typography.fontSize.h4,
    fontWeight: typography.fontWeight.heavy,
    lineHeight: typography.lineHeight.tight,
  },
  h5: {
    fontSize: typography.fontSize.h5,
    fontWeight: typography.fontWeight.heavy,
    lineHeight: typography.lineHeight.tight,
  },
  h6: {
    fontSize: typography.fontSize.h6,
    fontWeight: typography.fontWeight.heavy,
    lineHeight: typography.lineHeight.tight,
  },
  // UI Content
  uiMainContent: {
    fontSize: typography.fontSize.mainContent,
    fontWeight: typography.fontWeight.regular,
    lineHeight: typography.lineHeight.tight,
  },
  uiMainContentBold: {
    fontSize: typography.fontSize.mainContent,
    fontWeight: typography.fontWeight.bold,
    lineHeight: typography.lineHeight.tight,
  },
  uiSubContent: {
    fontSize: typography.fontSize.subContent,
    fontWeight: typography.fontWeight.regular,
    lineHeight: typography.lineHeight.tight,
  },
  uiSubContentBold: {
    fontSize: typography.fontSize.subContent,
    fontWeight: typography.fontWeight.bold,
    lineHeight: typography.lineHeight.tight,
  },
  uiTinyContent: {
    fontSize: typography.fontSize.tinyContent,
    fontWeight: typography.fontWeight.regular,
    lineHeight: typography.lineHeight.tight,
  },
  uiTinyContentBold: {
    fontSize: typography.fontSize.tinyContent,
    fontWeight: typography.fontWeight.bold,
    lineHeight: typography.lineHeight.tight,
  },
  // Body
  paragraph: {
    fontSize: typography.fontSize.paragraph,
    fontWeight: typography.fontWeight.regular,
    lineHeight: typography.lineHeight.normal,
  },
  paragraphBold: {
    fontSize: typography.fontSize.paragraph,
    fontWeight: typography.fontWeight.bold,
    lineHeight: typography.lineHeight.normal,
  },
  link: {
    fontSize: typography.fontSize.paragraph,
    fontWeight: typography.fontWeight.regular,
    lineHeight: typography.lineHeight.normal,
    textDecoration: 'underline',
  },
} as const;

// TypeScript 타입 정의
export type TypographyPreset = keyof typeof typographyPresets;
export type FontSize = keyof typeof typography.fontSize;
export type FontWeight = keyof typeof typography.fontWeight;
export type LineHeight = keyof typeof typography.lineHeight;

