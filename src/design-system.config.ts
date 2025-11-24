/**
 * Flamingo Design System - Configuration
 * 디자인 시스템 전체 설정 및 스키마
 */

import type { DesignSystemSchema } from './types/design-system';
import designTokens from './design-tokens.json';

export const designSystemConfig: DesignSystemSchema = designTokens as DesignSystemSchema;

/**
 * 토큰 값을 추출하는 유틸리티 함수
 */
export const getTokenValue = <T extends keyof DesignSystemSchema['tokens']>(
  category: T,
  path: string
): string | number => {
  const keys = path.split('.');
  let value: any = designSystemConfig.tokens[category];

  for (const key of keys) {
    value = value?.[key];
  }

  return value?.value ?? '';
};

/**
 * 컬러 토큰 값 가져오기
 */
export const getColorToken = (category: 'brand' | 'text' | 'element', key: string): string => {
  return getTokenValue('colors', `${category}.${key}`) as string;
};

/**
 * 타이포그래피 토큰 값 가져오기
 */
export const getTypographyToken = (
  category: 'fontFamily' | 'fontSize' | 'fontWeight' | 'lineHeight',
  key: string
): string | number => {
  return getTokenValue('typography', `${category}.${key}`);
};

/**
 * 간격 토큰 값 가져오기
 */
export const getSpacingToken = (key: string): string => {
  return getTokenValue('spacing', key) as string;
};

/**
 * Border Radius 토큰 값 가져오기
 */
export const getBorderRadiusToken = (key: string): string => {
  return getTokenValue('borderRadius', key) as string;
};

/**
 * 그림자 토큰 값 가져오기
 */
export const getShadowToken = (key: string): string => {
  return getTokenValue('shadows', key) as string;
};

/**
 * CSS 변수 이름 생성 유틸리티
 */
export const toCSSVar = (category: string, ...keys: string[]): string => {
  const kebabCase = (str: string) =>
    str.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();
  
  const parts = [category, ...keys].map(kebabCase);
  return `--${parts.join('-')}`;
};

/**
 * 모든 토큰을 CSS 변수로 변환
 */
export const generateCSSVariables = (): string => {
  const lines: string[] = [':root {'];

  // Colors
  Object.entries(designSystemConfig.tokens.colors).forEach(([category, colors]) => {
    Object.entries(colors).forEach(([key, token]) => {
      const cssVar = toCSSVar('color', category, key);
      lines.push(`  ${cssVar}: ${token.value};`);
    });
  });

  // Typography
  Object.entries(designSystemConfig.tokens.typography).forEach(([category, items]) => {
    Object.entries(items).forEach(([key, token]) => {
      const cssVar = toCSSVar(category, key);
      lines.push(`  ${cssVar}: ${token.value};`);
    });
  });

  // Spacing
  Object.entries(designSystemConfig.tokens.spacing).forEach(([key, token]) => {
    const cssVar = toCSSVar('spacing', key);
    lines.push(`  ${cssVar}: ${token.value};`);
  });

  // Border Radius
  Object.entries(designSystemConfig.tokens.borderRadius).forEach(([key, token]) => {
    const cssVar = toCSSVar('radius', key);
    lines.push(`  ${cssVar}: ${token.value};`);
  });

  // Shadows
  Object.entries(designSystemConfig.tokens.shadows).forEach(([key, token]) => {
    const cssVar = toCSSVar('shadow', key);
    lines.push(`  ${cssVar}: ${token.value};`);
  });

  lines.push('}');
  return lines.join('\n');
};

export default designSystemConfig;

