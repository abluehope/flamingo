/**
 * Flamingo Design System - Type Definitions
 * 디자인 시스템 전체 타입 정의
 */

// Design Token Types
export interface DesignToken<T = string> {
  value: T;
  type: string;
  description?: string;
}

// Color Tokens
export interface ColorTokens {
  brand: {
    primary: DesignToken;
    primaryLight: DesignToken;
    secondary: DesignToken;
    secondaryLight: DesignToken;
  };
  text: {
    primary: DesignToken;
    secondary: DesignToken;
    tertiary: DesignToken;
    success: DesignToken;
    error: DesignToken;
    white: DesignToken;
    link: DesignToken;
  };
  element: {
    primary: DesignToken;
    secondary: DesignToken;
    tertiary: DesignToken;
    success: DesignToken;
    error: DesignToken;
    neutral: DesignToken;
    overlay: DesignToken;
  };
}

// Typography Tokens
export interface TypographyTokens {
  fontFamily: {
    primary: DesignToken;
  };
  fontSize: {
    h1: DesignToken;
    h2: DesignToken;
    h3: DesignToken;
    h4: DesignToken;
    h5: DesignToken;
    h6: DesignToken;
    mainContent: DesignToken;
    subContent: DesignToken;
    tinyContent: DesignToken;
    paragraph: DesignToken;
  };
  fontWeight: {
    regular: DesignToken<number>;
    bold: DesignToken<number>;
    heavy: DesignToken<number>;
  };
  lineHeight: {
    tight: DesignToken<number>;
    normal: DesignToken<number>;
  };
}

// Spacing Tokens
export interface SpacingTokens {
  xs: DesignToken;
  sm: DesignToken;
  md: DesignToken;
  lg: DesignToken;
  xl: DesignToken;
  xxl: DesignToken;
}

// Border Radius Tokens
export interface BorderRadiusTokens {
  sm: DesignToken;
  md: DesignToken;
  lg: DesignToken;
  full: DesignToken;
}

// Shadow Tokens
export interface ShadowTokens {
  bottom1: DesignToken;
  bottom2: DesignToken;
  top1: DesignToken;
  top2: DesignToken;
  borderBottom: DesignToken;
  borderTop: DesignToken;
}

// Complete Design System Schema
export interface DesignSystemSchema {
  $schema?: string;
  name: string;
  version: string;
  description: string;
  tokens: {
    colors: ColorTokens;
    typography: TypographyTokens;
    spacing: SpacingTokens;
    borderRadius: BorderRadiusTokens;
    shadows: ShadowTokens;
  };
}

// Utility Types
export type TokenCategory = keyof DesignSystemSchema['tokens'];
export type TokenValue<T extends TokenCategory> = DesignSystemSchema['tokens'][T];

// Color Categories
export type BrandColorKey = keyof ColorTokens['brand'];
export type TextColorKey = keyof ColorTokens['text'];
export type ElementColorKey = keyof ColorTokens['element'];

// Typography Categories
export type FontSizeKey = keyof TypographyTokens['fontSize'];
export type FontWeightKey = keyof TypographyTokens['fontWeight'];
export type LineHeightKey = keyof TypographyTokens['lineHeight'];

// Spacing Categories
export type SpacingKey = keyof SpacingTokens;
export type BorderRadiusKey = keyof BorderRadiusTokens;
export type ShadowKey = keyof ShadowTokens;

