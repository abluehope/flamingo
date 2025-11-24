/**
 * Flamingo Design System - Color Palette
 * 디자인 시스템의 모든 컬러 정의
 */

export const colors = {
  // Brand Colors - 브랜드 고유 컬러
  brand: {
    primary: '#FF2773',
    primaryLight: '#FF4D95',
    secondary: '#2B1E70',
    secondaryLight: '#252D9B',
  },

  // UI Text Colors - 텍스트에 사용되는 컬러
  text: {
    primary: '#190134',
    secondary: '#685879',
    tertiary: '#B3ABBC',
    success: '#5CC689',
    error: '#EE7D52',
    white: '#FFFFFF',
    link: '#252D9B',
  },

  // UI Element Colors - UI 요소에 사용되는 컬러
  element: {
    primary: '#FFFFFF',
    secondary: '#685879',
    tertiary: '#B3ABBC',
    success: '#5CC689',
    error: '#EE7D52',
    neutral: '#EAEAEA',
    overlay: 'rgba(43, 30, 112, 0.8)', // #2B1E70 with 80% opacity
  },
} as const;

// TypeScript 타입 정의
export type ColorCategory = keyof typeof colors;
export type BrandColor = keyof typeof colors.brand;
export type TextColor = keyof typeof colors.text;
export type ElementColor = keyof typeof colors.element;

