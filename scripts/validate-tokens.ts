/**
 * Design Token Validator Script
 * 디자인 토큰의 유효성을 검사하는 스크립트
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// JSON 토큰 로드
const tokensPath = path.join(__dirname, '../src/design-tokens.json');
const tokens = JSON.parse(fs.readFileSync(tokensPath, 'utf-8'));

interface ValidationError {
  path: string;
  message: string;
}

const errors: ValidationError[] = [];

/**
 * HEX 컬러 검증
 */
function isValidHex(color: string): boolean {
  return /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(color);
}

/**
 * RGBA 컬러 검증
 */
function isValidRGBA(color: string): boolean {
  return /^rgba?\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*(,\s*[\d.]+\s*)?\)$/.test(color);
}

/**
 * 컬러 검증
 */
function validateColor(path: string, value: string): void {
  if (!isValidHex(value) && !isValidRGBA(value)) {
    errors.push({
      path,
      message: `Invalid color format: ${value}`,
    });
  }
}

/**
 * 픽셀 값 검증
 */
function validatePixelValue(path: string, value: string): void {
  if (!/^\d+px$/.test(value) && value !== '9999px') {
    errors.push({
      path,
      message: `Invalid pixel value: ${value}`,
    });
  }
}

/**
 * 숫자 검증
 */
function validateNumber(path: string, value: number, min?: number, max?: number): void {
  if (typeof value !== 'number') {
    errors.push({
      path,
      message: `Expected number, got ${typeof value}`,
    });
    return;
  }

  if (min !== undefined && value < min) {
    errors.push({
      path,
      message: `Value ${value} is less than minimum ${min}`,
    });
  }

  if (max !== undefined && value > max) {
    errors.push({
      path,
      message: `Value ${value} is greater than maximum ${max}`,
    });
  }
}

/**
 * 토큰 검증
 */
function validateTokens(): void {
  // Colors 검증
  Object.entries(tokens.tokens.colors).forEach(([category, colors]: [string, any]) => {
    Object.entries(colors).forEach(([key, token]: [string, any]) => {
      const tokenPath = `colors.${category}.${key}`;
      if (!token.value) {
        errors.push({ path: tokenPath, message: 'Missing value' });
      } else {
        validateColor(tokenPath, token.value);
      }
      if (!token.type) {
        errors.push({ path: tokenPath, message: 'Missing type' });
      }
    });
  });

  // Typography 검증
  const typo = tokens.tokens.typography;

  // Font Sizes
  Object.entries(typo.fontSize).forEach(([key, token]: [string, any]) => {
    const tokenPath = `typography.fontSize.${key}`;
    validatePixelValue(tokenPath, token.value);
  });

  // Font Weights
  Object.entries(typo.fontWeight).forEach(([key, token]: [string, any]) => {
    const tokenPath = `typography.fontWeight.${key}`;
    validateNumber(tokenPath, token.value, 100, 900);
  });

  // Line Heights
  Object.entries(typo.lineHeight).forEach(([key, token]: [string, any]) => {
    const tokenPath = `typography.lineHeight.${key}`;
    validateNumber(tokenPath, token.value, 1, 3);
  });

  // Spacing 검증
  Object.entries(tokens.tokens.spacing).forEach(([key, token]: [string, any]) => {
    const tokenPath = `spacing.${key}`;
    validatePixelValue(tokenPath, token.value);
  });

  // Border Radius 검증
  Object.entries(tokens.tokens.borderRadius).forEach(([key, token]: [string, any]) => {
    const tokenPath = `borderRadius.${key}`;
    validatePixelValue(tokenPath, token.value);
  });

  // Shadows 검증
  Object.entries(tokens.tokens.shadows).forEach(([key, token]: [string, any]) => {
    const tokenPath = `shadows.${key}`;
    if (!token.value.includes('rgba')) {
      errors.push({
        path: tokenPath,
        message: 'Shadow should use rgba format',
      });
    }
  });
}

// 검증 실행
console.log('🔍 Validating design tokens...\n');
validateTokens();

if (errors.length > 0) {
  console.error('❌ Validation failed with errors:\n');
  errors.forEach((error) => {
    console.error(`  ${error.path}: ${error.message}`);
  });
  process.exit(1);
} else {
  console.log('✅ All tokens are valid!\n');
  console.log(`📊 Statistics:`);
  console.log(`  - Colors: ${Object.keys(tokens.tokens.colors.brand).length + Object.keys(tokens.tokens.colors.text).length + Object.keys(tokens.tokens.colors.element).length}`);
  console.log(`  - Typography: ${Object.keys(tokens.tokens.typography.fontSize).length} sizes`);
  console.log(`  - Spacing: ${Object.keys(tokens.tokens.spacing).length} values`);
  console.log(`  - Border Radius: ${Object.keys(tokens.tokens.borderRadius).length} values`);
  console.log(`  - Shadows: ${Object.keys(tokens.tokens.shadows).length} values`);
  process.exit(0);
}

