# Card Component

Flamingo Design System의 카드 컴포넌트입니다.

## 개요

Card 컴포넌트는 관련된 콘텐츠를 그룹화하여 표시하는 컨테이너입니다. 다양한 변형과 스타일을 제공하여 여러 상황에서 사용할 수 있습니다.

## Props

### CardProps

```typescript
interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 카드 변형 */
  variant?: "inline" | "elevated" | "outlined" | "selected";

  /** 엘리베이션 레벨 (variant가 'elevated'일 때만 적용) */
  elevation?: 1 | 2;

  /** 클릭 가능 여부 */
  clickable?: boolean;

  /** 호버 효과 */
  hoverable?: boolean;

  /** 카드 내부 패딩 */
  padding?: "none" | "small" | "medium" | "large";

  /** 전체 너비 */
  fullWidth?: boolean;
}
```

## Variants (변형)

### Inline (테두리)

기본적인 테두리 스타일의 카드입니다.

```tsx
<Card variant="inline">
  <h3>Inline Card</h3>
  <p>테두리를 사용한 기본 카드</p>
</Card>
```

**스타일:**

- Background: #FFFFFF (color-element-primary)
- Border: 1px solid #EAEAEA (color-element-neutral)
- Border Radius: 24px

### Elevated (그림자)

그림자 효과가 있는 카드입니다. 2가지 레벨을 지원합니다.

#### Elevation Level 1

```tsx
<Card variant="elevated" elevation={1}>
  <h3>Elevation 1</h3>
  <p>가벼운 그림자 효과</p>
</Card>
```

**스타일:**

- Background: #FFFFFF
- Shadow: 0px 2px 10px 0px rgba(25, 1, 52, 0.12)
- Border Radius: 24px

#### Elevation Level 2

```tsx
<Card variant="elevated" elevation={2}>
  <h3>Elevation 2</h3>
  <p>진한 그림자 효과</p>
</Card>
```

**스타일:**

- Background: #FFFFFF
- Shadow: 0px 4px 10px 0px rgba(25, 1, 52, 0.16)
- Border Radius: 24px

### Selected (선택됨)

선택된 상태의 카드입니다.

```tsx
<Card variant="selected">
  <h3>Selected</h3>
  <p>선택된 상태의 카드</p>
</Card>
```

**스타일:**

- Background: #FFFFFF
- Border: 3px solid #FF2773 (color-brand-primary)
- Border Radius: 24px

## Padding Options (패딩 옵션)

### None

```tsx
<Card padding="none">패딩 없음</Card>
```

- Padding: 0

### Small

```tsx
<Card padding="small">작은 패딩 (16px)</Card>
```

- Padding: 16px

### Medium (기본)

```tsx
<Card padding="medium">중간 패딩 (24px)</Card>
```

- Padding: 24px

### Large

```tsx
<Card padding="large">큰 패딩 (32px)</Card>
```

- Padding: 32px

## 사용 예시

### 기본 사용법

```tsx
import { Card } from "./components/Card";

function MyComponent() {
  return (
    <Card>
      <h3>카드 제목</h3>
      <p>카드 내용입니다.</p>
    </Card>
  );
}
```

### 클릭 가능한 카드

```tsx
import { Card } from "./components/Card";

function ClickableCard() {
  const handleClick = () => {
    console.log("카드 클릭!");
  };

  return (
    <Card clickable onClick={handleClick}>
      <h3>클릭해보세요</h3>
      <p>이 카드는 클릭 가능합니다.</p>
    </Card>
  );
}
```

### 호버 효과가 있는 카드

```tsx
<Card hoverable>
  <h3>호버 카드</h3>
  <p>마우스를 올려보세요!</p>
</Card>
```

### 선택 가능한 카드

```tsx
import { useState } from "react";
import { Card } from "./components/Card";

function SelectableCard() {
  const [selected, setSelected] = useState(false);

  return (
    <Card
      variant={selected ? "selected" : "elevated"}
      clickable
      onClick={() => setSelected(!selected)}
    >
      <h3>선택 가능한 카드</h3>
      <p>상태: {selected ? "선택됨" : "선택 안됨"}</p>
    </Card>
  );
}
```

### 제품 카드 예제

```tsx
import { Card } from "./components/Card";

function ProductCard() {
  return (
    <Card variant="elevated" padding="large" hoverable>
      <div className="card-header">
        <h3>플라밍고 디자인 시스템</h3>
        <span className="badge">NEW</span>
      </div>
      <img src="product.jpg" alt="Product" />
      <p>React와 TypeScript 기반의 현대적인 디자인 시스템</p>
      <div className="card-footer">
        <span className="price">₩29,000</span>
        <button>구매하기</button>
      </div>
    </Card>
  );
}
```

### 프로필 카드 예제

```tsx
import { Card } from "./components/Card";

function ProfileCard() {
  return (
    <Card variant="elevated" padding="large">
      <div className="profile">
        <img src="avatar.jpg" alt="Avatar" />
        <h4>홍길동</h4>
        <p>프론트엔드 개발자</p>
      </div>
      <div className="stats">
        <div>
          <strong>142</strong>
          <span>게시글</span>
        </div>
        <div>
          <strong>1.2K</strong>
          <span>팔로워</span>
        </div>
        <div>
          <strong>324</strong>
          <span>팔로잉</span>
        </div>
      </div>
    </Card>
  );
}
```

### 카드 그리드

```tsx
import { Card } from "./components/Card";

function CardGrid() {
  const items = [1, 2, 3, 4, 5, 6];

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }}>
      {items.map((item) => (
        <Card key={item} variant="elevated" padding="large" hoverable>
          <h3>카드 {item}</h3>
          <p>카드 내용입니다.</p>
        </Card>
      ))}
    </div>
  );
}
```

### 전체 너비 카드

```tsx
<Card fullWidth variant="inline" padding="medium">
  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
    <span>전체 너비 카드</span>
    <button>액션</button>
  </div>
</Card>
```

## 스타일링

### CSS Custom Properties

Card 컴포넌트는 다음 CSS 변수를 사용합니다:

```css
/* Colors */
--color-element-primary: #FFFFFF
--color-element-neutral: #EAEAEA
--color-text-tertiary: #B3ABBC
--color-text-secondary: #685879
--color-brand-primary: #FF2773
--color-brand-primary-light: #FF4D95

/* Shadows */
--shadow-bottom-1: 0px 2px 10px 0px rgba(25, 1, 52, 0.12)
--shadow-bottom-2: 0px 4px 10px 0px rgba(25, 1, 52, 0.16)

/* Spacing */
--spacing-md: 16px
--spacing-lg: 24px
--spacing-xl: 32px
```

## 접근성 (Accessibility)

Card 컴포넌트는 다음 접근성 기능을 포함합니다:

1. **시맨틱 HTML**: `<div>` 요소 기반
2. **키보드 네비게이션**: clickable 시 Tab 키로 포커스 가능
3. **포커스 인디케이터**: 포커스 시 명확한 시각적 피드백
4. **ARIA 속성**: 필요시 추가 가능

### ARIA 속성 사용 예시

```tsx
<Card
  clickable
  onClick={handleClick}
  role="button"
  tabIndex={0}
  aria-label="제품 상세 보기"
>
  <h3>제품명</h3>
  <p>제품 설명</p>
</Card>
```

## 디자인 토큰

Card에서 사용하는 디자인 토큰:

| 토큰                | 값                                           | 설명             |
| ------------------- | -------------------------------------------- | ---------------- |
| Border Radius       | 24px                                         | 모서리 둥근 정도 |
| Border Width        | 1px (Inline), 3px (Selected)                 | 테두리 두께      |
| Shadow Level 1      | 0px 2px 10px 0px rgba(25, 1, 52, 0.12)      | 가벼운 그림자    |
| Shadow Level 2      | 0px 4px 10px 0px rgba(25, 1, 52, 0.16)      | 진한 그림자      |
| Padding None        | 0                                            | 패딩 없음        |
| Padding Small       | 16px                                         | 작은 패딩        |
| Padding Medium      | 24px                                         | 중간 패딩        |
| Padding Large       | 32px                                         | 큰 패딩          |
| Transition Duration | 0.3s                                         | 애니메이션 속도  |

## 베스트 프랙티스

### 1. 적절한 변형 선택

```tsx
// ✅ Good - 중요한 콘텐츠는 Elevated
<Card variant="elevated" elevation={2}>
  <h3>중요 공지</h3>
  <p>중요한 내용입니다.</p>
</Card>

// ✅ Good - 일반 콘텐츠는 Inline
<Card variant="inline">
  <p>일반 정보</p>
</Card>
```

### 2. 클릭 가능한 카드는 명확하게

```tsx
// ✅ Good - 호버 효과로 클릭 가능함을 표시
<Card clickable hoverable onClick={handleClick}>
  <h3>클릭 가능한 카드</h3>
</Card>

// ❌ Bad - 클릭 가능하지만 표시 없음
<Card clickable onClick={handleClick}>
  <h3>클릭 가능한 카드</h3>
</Card>
```

### 3. 적절한 패딩 사용

```tsx
// ✅ Good - 이미지 카드는 padding="none"
<Card padding="none">
  <img src="image.jpg" alt="..." style={{ width: '100%' }} />
  <div style={{ padding: '16px' }}>
    <h3>이미지 카드</h3>
  </div>
</Card>

// ✅ Good - 텍스트 콘텐츠는 적절한 패딩
<Card padding="large">
  <h3>제목</h3>
  <p>내용</p>
</Card>
```

### 4. 일관된 간격 유지

```tsx
// ✅ Good - 그리드 간격 일관성
<div style={{ display: "grid", gap: "24px" }}>
  <Card>내용 1</Card>
  <Card>내용 2</Card>
  <Card>내용 3</Card>
</div>
```

### 5. 선택 상태 명확히 표시

```tsx
// ✅ Good - 선택 상태를 variant로 표시
<Card
  variant={selected ? "selected" : "elevated"}
  clickable
  onClick={() => setSelected(!selected)}
>
  {selected && <span>✓ 선택됨</span>}
  <p>옵션</p>
</Card>
```

## 사용 시나리오

### 대시보드

통계, 차트, KPI 등을 표시하는 카드

```tsx
<Card variant="elevated" padding="large">
  <h3>이번 달 방문자</h3>
  <p className="metric">12,345</p>
  <p className="change">+12.5%</p>
</Card>
```

### 제품 목록

제품 그리드나 리스트

```tsx
<Card variant="elevated" hoverable clickable onClick={goToDetail}>
  <img src="product.jpg" />
  <h4>제품명</h4>
  <p>설명</p>
  <span>₩29,000</span>
</Card>
```

### 설정 패널

설정 옵션을 그룹화

```tsx
<Card variant="inline" padding="large">
  <h3>알림 설정</h3>
  <Toggle label="이메일 알림" />
  <Toggle label="푸시 알림" />
</Card>
```

### 선택 가능한 옵션

사용자가 선택할 수 있는 옵션들

```tsx
<Card
  variant={selected === "option1" ? "selected" : "elevated"}
  clickable
  onClick={() => setSelected("option1")}
>
  <h4>옵션 1</h4>
  <p>설명</p>
</Card>
```

## 주의사항

1. **과도한 중첩 피하기**: 카드 안에 카드를 넣는 것은 피하세요.
2. **일관된 패딩**: 같은 레이아웃에서는 동일한 패딩을 사용하세요.
3. **적절한 그림자 레벨**: elevation 2는 중요한 콘텐츠에만 사용하세요.
4. **반응형 디자인**: fullWidth 옵션을 활용하여 반응형으로 만드세요.
5. **접근성**: 클릭 가능한 카드는 적절한 ARIA 속성을 추가하세요.

## 브라우저 지원

- Chrome (최신 2개 버전)
- Firefox (최신 2개 버전)
- Safari (최신 2개 버전)
- Edge (최신 2개 버전)

## 관련 컴포넌트

- [Button](./BUTTON.md) - 액션 버튼
- [Toggle](./TOGGLE.md) - 토글 스위치
- 리스트 아이템 (개발 예정)

