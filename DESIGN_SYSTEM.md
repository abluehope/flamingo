# 🦩 Flamingo Design System - 스키마 가이드

## 개요

Flamingo 디자인 시스템은 JSON 기반의 디자인 토큰 스키마를 사용하여 일관된 디자인 언어를 정의합니다.

## 📁 파일 구조

```
src/
├── design-tokens.json           # 모든 디자인 토큰 정의 (소스)
├── design-system.config.ts      # 디자인 시스템 설정 및 유틸리티
└── types/
    └── design-system.d.ts       # TypeScript 타입 정의

scripts/
├── generate-tokens.ts           # 토큰을 다양한 형식으로 변환
└── validate-tokens.ts           # 토큰 유효성 검증

dist/tokens/                     # 생성된 토큰 파일
├── tokens.scss                  # SCSS 변수
├── tailwind.config.js           # Tailwind CSS 설정
├── FlamingoDesignSystem.swift  # iOS Swift
└── colors.xml                   # Android XML
```

## 🔧 스크립트 사용법

### 토큰 검증

```bash
npm run tokens:validate
```

디자인 토큰의 유효성을 검사합니다:
- 컬러 형식 검증 (HEX, RGBA)
- 픽셀 값 검증
- 폰트 굵기 범위 검증 (100-900)
- 행간 범위 검증 (1-3)

### 토큰 변환

```bash
npm run tokens:generate
```

디자인 토큰을 다양한 플랫폼 형식으로 변환:
- **SCSS**: `dist/tokens/tokens.scss`
- **Tailwind CSS**: `dist/tokens/tailwind.config.js`
- **iOS (Swift)**: `dist/tokens/FlamingoDesignSystem.swift`
- **Android (XML)**: `dist/tokens/colors.xml`

## 📋 스키마 구조

### Design Token 형식

모든 토큰은 다음 형식을 따릅니다:

```json
{
  "value": "실제 값",
  "type": "토큰 타입",
  "description": "토큰 설명 (선택사항)"
}
```

### 토큰 카테고리

#### 1. Colors (컬러)

```json
{
  "colors": {
    "brand": {
      "primary": { "value": "#FF2773", "type": "color" }
    },
    "text": {
      "primary": { "value": "#190134", "type": "color" }
    },
    "element": {
      "primary": { "value": "#FFFFFF", "type": "color" }
    }
  }
}
```

**카테고리:**
- `brand`: 브랜드 컬러 (primary, primaryLight, secondary, secondaryLight)
- `text`: 텍스트 컬러 (primary, secondary, tertiary, success, error, white, link)
- `element`: UI 요소 컬러 (primary, secondary, tertiary, success, error, neutral, overlay)

#### 2. Typography (타이포그래피)

```json
{
  "typography": {
    "fontFamily": {
      "primary": { "value": "Pretendard Variable, ...", "type": "fontFamily" }
    },
    "fontSize": {
      "h1": { "value": "32px", "type": "fontSize" }
    },
    "fontWeight": {
      "regular": { "value": 400, "type": "fontWeight" }
    },
    "lineHeight": {
      "tight": { "value": 1.4, "type": "lineHeight" }
    }
  }
}
```

#### 3. Spacing (간격)

```json
{
  "spacing": {
    "xs": { "value": "4px", "type": "spacing" },
    "sm": { "value": "8px", "type": "spacing" },
    "md": { "value": "16px", "type": "spacing" }
  }
}
```

#### 4. Border Radius (모서리 둥글기)

```json
{
  "borderRadius": {
    "sm": { "value": "4px", "type": "borderRadius" },
    "md": { "value": "8px", "type": "borderRadius" }
  }
}
```

#### 5. Shadows (그림자)

```json
{
  "shadows": {
    "sm": { "value": "0 1px 2px rgba(25, 1, 52, 0.05)", "type": "boxShadow" }
  }
}
```

## 💻 코드에서 사용하기

### 1. TypeScript에서 토큰 가져오기

```typescript
import { designSystemConfig, getColorToken } from './design-system.config';

// 직접 접근
const primaryColor = designSystemConfig.tokens.colors.brand.primary.value;

// 유틸리티 함수 사용
const textColor = getColorToken('text', 'primary');
```

### 2. CSS 변수 자동 생성

```typescript
import { generateCSSVariables } from './design-system.config';

const cssVars = generateCSSVariables();
console.log(cssVars);
```

### 3. 토큰 값 추출

```typescript
import { getTokenValue } from './design-system.config';

// 컬러
const brandPrimary = getTokenValue('colors', 'brand.primary');

// 타이포그래피
const h1Size = getTokenValue('typography', 'fontSize.h1');

// 간격
const mediumSpacing = getTokenValue('spacing', 'md');
```

## 🎨 새로운 토큰 추가하기

1. **`src/design-tokens.json` 편집**

```json
{
  "tokens": {
    "colors": {
      "brand": {
        "newColor": {
          "value": "#123456",
          "type": "color",
          "description": "새로운 브랜드 컬러"
        }
      }
    }
  }
}
```

2. **타입 정의 업데이트** (선택사항)

`src/types/design-system.d.ts`에서 타입 추가

3. **검증 실행**

```bash
npm run tokens:validate
```

4. **다른 형식으로 변환**

```bash
npm run tokens:generate
```

## 🔄 통합 워크플로우

```bash
# 1. 토큰 수정
# src/design-tokens.json 편집

# 2. 유효성 검증
npm run tokens:validate

# 3. 다양한 형식으로 변환
npm run tokens:generate

# 4. 개발 서버에서 확인
npm run dev
```

## 📊 Design Tokens 표준

이 스키마는 [Design Tokens W3C Community Group](https://github.com/design-tokens/community-group) 명세를 참고하여 작성되었습니다.

### 지원하는 토큰 타입

- `color`: 컬러 값
- `fontFamily`: 폰트 패밀리
- `fontSize`: 폰트 크기
- `fontWeight`: 폰트 굵기
- `lineHeight`: 행간
- `spacing`: 간격
- `borderRadius`: 모서리 둥글기
- `boxShadow`: 그림자

## 🚀 확장하기

### 새로운 플랫폼 지원 추가

`scripts/generate-tokens.ts`에 새로운 변환 함수 추가:

```typescript
function generateFlutter(): string {
  // Flutter Dart 코드 생성
}
```

### 커스텀 유틸리티 함수

`src/design-system.config.ts`에 추가:

```typescript
export const getButtonStyles = (variant: 'primary' | 'secondary') => {
  return {
    backgroundColor: getColorToken('brand', variant),
    padding: getSpacingToken('md'),
    borderRadius: getBorderRadiusToken('sm'),
  };
};
```

## 📝 베스트 프랙티스

1. **일관성**: 모든 토큰에 `description` 추가
2. **명명 규칙**: kebab-case 또는 camelCase 일관되게 사용
3. **시맨틱**: 역할 기반 네이밍 (예: `primary`, `secondary`)
4. **검증**: 변경 후 항상 `tokens:validate` 실행
5. **버전 관리**: 중요한 변경 시 `version` 필드 업데이트

## 🆘 문제 해결

### 검증 실패 시

```bash
npm run tokens:validate
```

오류 메시지를 확인하고 해당 토큰 수정

### TypeScript 타입 오류

`src/types/design-system.d.ts` 파일이 최신 상태인지 확인

### CSS 변수 적용 안 됨

브라우저 개발자 도구에서 `:root` 스타일 확인

## 📚 참고 자료

- [Design Tokens Format Module](https://tr.designtokens.org/format/)
- [Style Dictionary](https://amzn.github.io/style-dictionary/)
- [Theo by Salesforce](https://github.com/salesforce-ux/theo)

