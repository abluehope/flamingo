# Footer Component

Flamingo Design System의 푸터 컴포넌트입니다.

## 개요

Footer는 웹사이트의 하단에 위치하며, 주요 링크, 법적 정보, 앱 다운로드 버튼 등을 제공합니다. 웹 표준에 맞게 `<ul>`, `<li>` 구조로 구성되어 있습니다.

## Props

### FooterProps

```typescript
interface FooterLink {
  /** 링크 ID */
  id: string;
  /** 링크 레이블 */
  label: string;
  /** 링크 URL 또는 클릭 핸들러 */
  href?: string;
  onClick?: () => void;
}

interface FooterSection {
  /** 섹션 ID */
  id: string;
  /** 섹션 제목 */
  title: string;
  /** 섹션 링크 리스트 */
  links: FooterLink[];
}

interface FooterProps {
  /** 푸터 섹션 리스트 */
  sections?: FooterSection[];
  /** 저작권 텍스트 */
  copyright?: string;
  /** App Store 링크 */
  appStoreUrl?: string;
  /** Google Play 링크 */
  googlePlayUrl?: string;
  /** 앱 다운로드 섹션 표시 여부 */
  showAppDownload?: boolean;
  /** Go to top 버튼 표시 여부 */
  showGoToTop?: boolean;
  /** Go to top 클릭 핸들러 */
  onGoToTop?: () => void;
  /** 커스텀 클래스명 */
  className?: string;
}
```

## 구성 요소

### Sections (섹션)

링크를 그룹화한 섹션들입니다.

**특징:**
- 제목 (Font: Heavy 16px, Color: #190134)
- 링크 리스트 (Font: Regular 16px, Color: #685879)
- ul/li 구조
- 호버 시 링크 색상 변경

```typescript
const sections = [
  {
    id: 'help',
    title: 'Help center',
    links: [
      { id: 'faq', label: 'FAQ', href: '/faq' },
      { id: 'support', label: 'Support', href: '/support' },
    ],
  },
];
```

### App Download (앱 다운로드)

App Store와 Google Play 다운로드 버튼입니다.

```tsx
<Footer
  appStoreUrl="https://apps.apple.com"
  googlePlayUrl="https://play.google.com"
  showAppDownload={true}
/>
```

### Copyright (저작권)

푸터 하단의 저작권 텍스트입니다.

```tsx
<Footer copyright="© 2024 Company Name" />
```

### Go to Top (상단 이동)

페이지 상단으로 이동하는 버튼입니다.

```tsx
<Footer
  showGoToTop={true}
  onGoToTop={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
/>
```

## 사용 예시

### 기본 사용법

```tsx
import { Footer } from "./components/Footer";

function App() {
  const sections = [
    {
      id: "help",
      title: "Help center",
      links: [
        { id: "faq", label: "FAQ", href: "/faq" },
        { id: "support", label: "Support", href: "/support" },
      ],
    },
    {
      id: "company",
      title: "Company",
      links: [
        { id: "about", label: "About", href: "/about" },
        { id: "contact", label: "Contact", href: "/contact" },
      ],
    },
  ];

  return (
    <Footer
      sections={sections}
      copyright="© 2024 Company Name"
      appStoreUrl="https://apps.apple.com"
      googlePlayUrl="https://play.google.com"
    />
  );
}
```

### 클릭 핸들러 사용

```tsx
import { useNavigate } from "react-router-dom";
import { Footer } from "./components/Footer";

function App() {
  const navigate = useNavigate();

  const sections = [
    {
      id: "help",
      title: "Help",
      links: [
        {
          id: "faq",
          label: "FAQ",
          onClick: () => navigate("/faq"),
        },
        {
          id: "support",
          label: "Support",
          onClick: () => openSupportChat(),
        },
      ],
    },
  ];

  return <Footer sections={sections} />;
}
```

### E-commerce 사이트 예제

```tsx
import { Footer } from "./components/Footer";

function EcommerceSite() {
  const sections = [
    {
      id: "shop",
      title: "Shop",
      links: [
        { id: "all", label: "All Products", href: "/products" },
        { id: "new", label: "New Arrivals", href: "/new" },
        { id: "sale", label: "Sale", href: "/sale" },
      ],
    },
    {
      id: "info",
      title: "Information",
      links: [
        { id: "shipping", label: "Shipping Info", href: "/shipping" },
        { id: "returns", label: "Returns", href: "/returns" },
        { id: "faq", label: "FAQ", href: "/faq" },
      ],
    },
    {
      id: "company",
      title: "Company",
      links: [
        { id: "about", label: "About Us", href: "/about" },
        { id: "contact", label: "Contact", href: "/contact" },
      ],
    },
  ];

  return (
    <Footer
      sections={sections}
      copyright="© 2024 Shop Name. All rights reserved."
      showAppDownload={false}
    />
  );
}
```

### 최소 구성

```tsx
<Footer
  sections={[
    {
      id: "company",
      title: "Company",
      links: [
        { id: "about", label: "About", href: "/about" },
        { id: "contact", label: "Contact", href: "/contact" },
      ],
    },
  ]}
  copyright="© 2024"
  showAppDownload={false}
  showGoToTop={false}
/>
```

## 스타일링

### CSS Custom Properties

```css
/* Colors */
--color-element-primary: #ffffff
--color-element-neutral: #eaeaea
--color-text-primary: #190134
--color-text-secondary: #685879
--color-brand-primary: #ff2773

/* Typography */
--font-family-primary: 'Pretendard Variable', sans-serif
--font-size-h4: 16px
--font-size-main-content: 16px
--font-size-sub-content: 14px
--font-weight-heavy: 800
--font-weight-regular: 400
--line-height-tight: 1.4
```

## 접근성 (Accessibility)

1. **시맨틱 HTML**: `<footer>`, `<ul>`, `<li>` 사용
2. **키보드 네비게이션**: Tab 키로 모든 링크 접근 가능
3. **명확한 링크 텍스트**: 링크 목적이 명확히 전달
4. **ARIA 레이블**: Go to top 버튼에 `aria-label` 적용

## 디자인 토큰

| 토큰 | 값 | 설명 |
|------|-----|------|
| Border Top | 1px solid #EAEAEA | 상단 테두리 |
| Padding | 24px 0 32px | 상하 패딩 |
| Section Gap | 96px | 섹션 간격 |
| Link Gap | 12px | 링크 간격 |
| Title Font Size | 16px | 섹션 제목 크기 |
| Link Font Size | 16px | 링크 크기 |
| Copyright Font Size | 14px | 저작권 크기 |

## 반응형 디자인

### Desktop (> 1024px)
- 섹션 가로 배치
- 섹션 간격: 96px
- Go to top 버튼 표시

### Tablet (≤ 1024px)
- 섹션 간격: 48px
- 작은 패딩

### Mobile (≤ 768px)
- 섹션 세로 배치
- 섹션 간격: 32px
- Go to top 버튼 축소

### Small Mobile (≤ 480px)
- 앱 다운로드 버튼 세로 배치
- Go to top 버튼 숨김

## 베스트 프랙티스

### 1. 명확한 섹션 구성

```tsx
// ✅ Good - 의미있는 섹션 구성
const sections = [
  { id: 'products', title: 'Products', links: [...] },
  { id: 'company', title: 'Company', links: [...] },
  { id: 'legal', title: 'Legal', links: [...] },
];

// ❌ Bad - 너무 많은 섹션
const sections = [/* 10개 이상의 섹션 */];
```

### 2. 링크 vs 버튼

```tsx
// ✅ Good - 페이지 이동은 href 사용
{ id: 'about', label: 'About', href: '/about' }

// ✅ Good - 액션은 onClick 사용
{ id: 'chat', label: 'Live Chat', onClick: openChat }
```

### 3. 저작권 정보

```tsx
// ✅ Good - 명확한 저작권
copyright="© 2024 Company Name. All rights reserved."

// ❌ Bad - 불명확
copyright="2024"
```

## 주의사항

1. **섹션 개수**: 3-4개 권장
2. **링크 개수**: 섹션당 3-5개 권장
3. **저작권**: 반드시 포함
4. **외부 링크**: `target="_blank"` 및 `rel="noopener noreferrer"` 사용
5. **Go to top**: 긴 페이지에서만 사용

## 브라우저 지원

- Chrome (최신 2개 버전)
- Firefox (최신 2개 버전)
- Safari (최신 2개 버전)
- Edge (최신 2개 버전)

## 관련 컴포넌트

- [GNB](./GNB.md) - 상단 네비게이션
- 링크 (개발 예정)

