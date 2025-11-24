/**
 * Design Token Generator Script
 * 디자인 토큰을 다양한 형식으로 변환하는 스크립트
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// JSON 토큰 로드
const tokensPath = path.join(__dirname, '../src/design-tokens.json');
const tokens = JSON.parse(fs.readFileSync(tokensPath, 'utf-8'));

/**
 * SCSS 변수로 변환
 */
function generateSCSS(): string {
  const lines: string[] = [
    '// Flamingo Design System - SCSS Variables',
    '// Auto-generated from design-tokens.json',
    '',
  ];

  // Colors
  Object.entries(tokens.tokens.colors).forEach(([category, colors]: [string, any]) => {
    lines.push(`// ${category} colors`);
    Object.entries(colors).forEach(([key, token]: [string, any]) => {
      const varName = `$color-${category}-${key}`;
      lines.push(`${varName}: ${token.value};`);
    });
    lines.push('');
  });

  // Typography
  Object.entries(tokens.tokens.typography).forEach(([category, items]: [string, any]) => {
    lines.push(`// ${category}`);
    Object.entries(items).forEach(([key, token]: [string, any]) => {
      const varName = `$${category}-${key}`;
      lines.push(`${varName}: ${token.value};`);
    });
    lines.push('');
  });

  // Spacing
  lines.push('// Spacing');
  Object.entries(tokens.tokens.spacing).forEach(([key, token]: [string, any]) => {
    lines.push(`$spacing-${key}: ${token.value};`);
  });
  lines.push('');

  // Border Radius
  lines.push('// Border Radius');
  Object.entries(tokens.tokens.borderRadius).forEach(([key, token]: [string, any]) => {
    lines.push(`$radius-${key}: ${token.value};`);
  });
  lines.push('');

  // Shadows
  lines.push('// Shadows');
  Object.entries(tokens.tokens.shadows).forEach(([key, token]: [string, any]) => {
    lines.push(`$shadow-${key}: ${token.value};`);
  });

  return lines.join('\n');
}

/**
 * Tailwind Config로 변환
 */
function generateTailwindConfig(): string {
  const config: any = {
    colors: {},
    fontSize: {},
    fontWeight: {},
    lineHeight: {},
    spacing: {},
    borderRadius: {},
    boxShadow: {},
  };

  // Colors
  Object.entries(tokens.tokens.colors).forEach(([category, colors]: [string, any]) => {
    config.colors[category] = {};
    Object.entries(colors).forEach(([key, token]: [string, any]) => {
      config.colors[category][key] = token.value;
    });
  });

  // Typography
  Object.entries(tokens.tokens.typography.fontSize).forEach(([key, token]: [string, any]) => {
    config.fontSize[key] = token.value;
  });

  Object.entries(tokens.tokens.typography.fontWeight).forEach(([key, token]: [string, any]) => {
    config.fontWeight[key] = token.value;
  });

  Object.entries(tokens.tokens.typography.lineHeight).forEach(([key, token]: [string, any]) => {
    config.lineHeight[key] = token.value;
  });

  // Spacing
  Object.entries(tokens.tokens.spacing).forEach(([key, token]: [string, any]) => {
    config.spacing[key] = token.value;
  });

  // Border Radius
  Object.entries(tokens.tokens.borderRadius).forEach(([key, token]: [string, any]) => {
    config.borderRadius[key] = token.value;
  });

  // Shadows
  Object.entries(tokens.tokens.shadows).forEach(([key, token]: [string, any]) => {
    config.boxShadow[key] = token.value;
  });

  return `// Flamingo Design System - Tailwind Config
// Auto-generated from design-tokens.json

module.exports = {
  theme: {
    extend: ${JSON.stringify(config, null, 2)}
  }
};
`;
}

/**
 * iOS Swift로 변환
 */
function generateSwift(): string {
  const lines: string[] = [
    '// Flamingo Design System - iOS Swift',
    '// Auto-generated from design-tokens.json',
    '',
    'import UIKit',
    '',
    'enum FlamingoDesignSystem {',
    '  enum Colors {',
  ];

  // Colors
  Object.entries(tokens.tokens.colors).forEach(([category, colors]: [string, any]) => {
    lines.push(`    enum ${category.charAt(0).toUpperCase() + category.slice(1)} {`);
    Object.entries(colors).forEach(([key, token]: [string, any]) => {
      const colorValue = token.value;
      if (colorValue.startsWith('#')) {
        const hex = colorValue.replace('#', '');
        lines.push(
          `      static let ${key} = UIColor(hex: "${hex}") // ${token.description || ''}`
        );
      }
    });
    lines.push('    }');
  });

  lines.push('  }');
  lines.push('}');

  return lines.join('\n');
}

/**
 * Android XML로 변환
 */
function generateAndroidXML(): string {
  const lines: string[] = [
    '<?xml version="1.0" encoding="utf-8"?>',
    '<!-- Flamingo Design System - Android Colors -->',
    '<!-- Auto-generated from design-tokens.json -->',
    '<resources>',
  ];

  // Colors
  Object.entries(tokens.tokens.colors).forEach(([category, colors]: [string, any]) => {
    lines.push(`  <!-- ${category} colors -->`);
    Object.entries(colors).forEach(([key, token]: [string, any]) => {
      const colorValue = token.value.startsWith('#')
        ? token.value
        : '#FF000000'; // fallback for rgba
      lines.push(`  <color name="${category}_${key}">${colorValue}</color>`);
    });
  });

  lines.push('</resources>');
  return lines.join('\n');
}

// 파일 생성
const outputDir = path.join(__dirname, '../dist/tokens');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// SCSS 생성
fs.writeFileSync(path.join(outputDir, 'tokens.scss'), generateSCSS());
console.log('✅ Generated: tokens.scss');

// Tailwind Config 생성
fs.writeFileSync(path.join(outputDir, 'tailwind.config.js'), generateTailwindConfig());
console.log('✅ Generated: tailwind.config.js');

// Swift 생성
fs.writeFileSync(path.join(outputDir, 'FlamingoDesignSystem.swift'), generateSwift());
console.log('✅ Generated: FlamingoDesignSystem.swift');

// Android XML 생성
fs.writeFileSync(path.join(outputDir, 'colors.xml'), generateAndroidXML());
console.log('✅ Generated: colors.xml');

console.log('\n🎉 All token files generated successfully!');

