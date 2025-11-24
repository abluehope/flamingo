# GNB (Global Navigation Bar) Component

Flamingo Design System의 글로벌 네비게이션 바 컴포넌트입니다.

## 개요

GNB는 애플리케이션의 주요 네비게이션을 제공하는 상단 바입니다. 로고, 메뉴 아이템, 사용자 정보를 포함하며 반응형 디자인을 지원합니다.

## Props

### GNBProps

```typescript
interface GNBMenuItem {
  /** 메뉴 아이템 ID */
  id: string;
  /** 메뉴 아이템 레이블 */
  label: string;
  /** 클릭 핸들러 */
  onClick?: () => void;
  /** 활성 상태 */
  active?: boolean;
}

interface GNBProps {
  /** 로고 클릭 핸들러 */
  onLogoClick?: () => void;
  /** 메뉴 아이템 리스트 */
  menuItems?: GNBMenuItem[];
  /** 사용자 이름 */
  userName?: string;
  /** 사용자 메뉴 클릭 핸들러 */
  onUserMenuClick?: () => void;
  /** 커스텀 로고 컴포넌트 */
  logo?: React.ReactNode;
  /** 커스텀 클래스명 */
  className?: string;
}
```

## 구성 요소

### Logo (로고)

**특징:**
- Size: 36x36px
- 기본 플라밍고 로고 제공
- 커스텀 로고 지원
- 클릭 가능

```tsx
<GNB onLogoClick={() => navigate("/")} />
```

### Menu Items (메뉴 아이템)

**특징:**
- Height: 36px
- Border Radius: 24px (pill shape)
- Font: Bold 14px
- Color: #2B1E70 (Brand Secondary)
- Active State: 핑크색 배경 (#FF2773)

```tsx
const menuItems = [
  { id: "dashboard", label: "Dashboard", active: true },
  { id: "earnings", label: "Earnings" },
  { id: "rides", label: "Rides" },
];

<GNB menuItems={menuItems} />;
```

### User Menu (사용자 메뉴)

**특징:**
- Height: 36px
- Border: 1px solid #EAEAEA
- Border Radius: 24px
- 사용자 이름 + 옵션 아이콘
- 반응형: 모바일에서는 아이콘만 표시

```tsx
<GNB userName="홍길동" onUserMenuClick={() => openUserMenu()} />
```

## 사용 예시

### 기본 사용법

```tsx
import { GNB } from "./components/GNB";

function App() {
  const menuItems = [
    { id: "dashboard", label: "Dashboard", active: true },
    { id: "earnings", label: "Earnings" },
    { id: "rides", label: "Rides" },
  ];

  return (
    <GNB
      onLogoClick={() => navigate("/")}
      menuItems={menuItems}
      userName="홍길동"
      onUserMenuClick={() => openUserMenu()}
    />
  );
}
```

### 메뉴 클릭 핸들링

```tsx
import { useState } from "react";
import { GNB, GNBMenuItem } from "./components/GNB";

function App() {
  const [activeMenu, setActiveMenu] = useState("dashboard");

  const menuItems: GNBMenuItem[] = [
    {
      id: "dashboard",
      label: "Dashboard",
      active: activeMenu === "dashboard",
      onClick: () => {
        setActiveMenu("dashboard");
        navigate("/dashboard");
      },
    },
    {
      id: "earnings",
      label: "Earnings",
      active: activeMenu === "earnings",
      onClick: () => {
        setActiveMenu("earnings");
        navigate("/earnings");
      },
    },
    // ... 다른 메뉴들
  ];

  return <GNB menuItems={menuItems} userName="홍길동" />;
}
```

### 커스텀 로고

```tsx
<GNB
  logo={<img src="/custom-logo.png" alt="Logo" style={{ width: 36, height: 36 }} />}
  menuItems={menuItems}
  userName="홍길동"
/>
```

### React Router와 함께 사용

```tsx
import { useNavigate, useLocation } from "react-router-dom";
import { GNB } from "./components/GNB";

function Navigation() {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    {
      id: "dashboard",
      label: "Dashboard",
      active: location.pathname === "/dashboard",
      onClick: () => navigate("/dashboard"),
    },
    {
      id: "earnings",
      label: "Earnings",
      active: location.pathname === "/earnings",
      onClick: () => navigate("/earnings"),
    },
    {
      id: "rides",
      label: "Rides",
      active: location.pathname === "/rides",
      onClick: () => navigate("/rides"),
    },
  ];

  return (
    <GNB
      onLogoClick={() => navigate("/")}
      menuItems={menuItems}
      userName="홍길동"
      onUserMenuClick={() => navigate("/profile")}
    />
  );
}
```

### Driver Portal 예제

```tsx
import { GNB } from "./components/GNB";

function DriverPortal() {
  const menuItems = [
    { id: "dashboard", label: "Dashboard", active: true },
    { id: "earnings", label: "Earnings" },
    { id: "rides", label: "Rides" },
    { id: "employees", label: "Employees" },
    { id: "vehicles", label: "Vehicles" },
    { id: "bank-transfers", label: "Bank Transfers" },
    { id: "invoices", label: "Invoices" },
  ];

  return (
    <div>
      <GNB
        onLogoClick={() => console.log("Go to home")}
        menuItems={menuItems}
        userName="Driver Name"
        onUserMenuClick={() => console.log("Open user menu")}
      />
      {/* 페이지 컨텐츠 */}
    </div>
  );
}
```

## 스타일링

### CSS Custom Properties

GNB 컴포넌트는 다음 CSS 변수를 사용합니다:

```css
/* Colors */
--color-element-primary: #ffffff;
--color-element-neutral: #eaeaea;
--color-brand-secondary: #2b1e70;
--color-brand-primary: #ff2773;
--color-brand-primary-light: #ff4d95;
--color-text-white: #ffffff;
--color-text-tertiary: #b3abbc;

/* Typography */
--font-family-primary: "Pretendard Variable", sans-serif;
--font-size-sub-content: 14px;
--font-weight-bold: 700;
--line-height-tight: 1.4;
```

## 접근성 (Accessibility)

GNB 컴포넌트는 다음 접근성 기능을 포함합니다:

1. **시맨틱 HTML**: `<nav>` 요소 사용
2. **키보드 네비게이션**:
   - Tab 키로 포커스 이동
   - Enter/Space 키로 메뉴 클릭
3. **포커스 인디케이터**: 포커스 시 명확한 시각적 피드백
4. **ARIA 속성**: 필요시 추가 가능

### ARIA 속성 사용 예시

```tsx
<GNB
  menuItems={menuItems}
  userName="홍길동"
  onUserMenuClick={() => console.log("User menu")}
  className="main-navigation"
  aria-label="Main navigation"
/>
```

## 디자인 토큰

GNB에서 사용하는 디자인 토큰:

| 토큰                   | 값                   | 설명                |
| ---------------------- | -------------------- | ------------------- |
| Height                 | 52px                 | GNB 높이            |
| Logo Size              | 36x36px              | 로고 크기           |
| Menu Item Height       | 36px                 | 메뉴 아이템 높이    |
| Menu Item Border Radius | 24px                 | 메뉴 둥근 정도      |
| Menu Item Padding      | 8px 16px             | 메뉴 내부 패딩      |
| Border Bottom          | 1px solid #EAEAEA    | 하단 테두리         |
| Font Size              | 14px                 | 메뉴 폰트 크기      |
| Font Weight            | 700 (Bold)           | 메뉴 폰트 굵기      |
| Gap                    | 8px                  | 메뉴 아이템 간격    |
| Transition Duration    | 0.2s                 | 애니메이션 속도     |

## 반응형 디자인

### Desktop (> 768px)

- 모든 요소 표시
- 메뉴 아이템 간격: 8px
- 사용자 이름 표시

### Tablet (≤ 768px)

- 약간 작은 패딩
- 메뉴 아이템 간격: 6px
- 폰트 크기: 13px

### Mobile (≤ 480px)

- 사용자 이름 숨김 (아이콘만 표시)
- 더 작은 패딩

## 베스트 프랙티스

### 1. 명확한 메뉴 구조

```tsx
// ✅ Good - 명확한 메뉴 구조
const menuItems = [
  { id: "dashboard", label: "Dashboard" },
  { id: "analytics", label: "Analytics" },
  { id: "settings", label: "Settings" },
];

// ❌ Bad - 너무 많은 메뉴
const menuItems = [
  /* 15개 이상의 메뉴 아이템... */
];
```

### 2. 활성 상태 관리

```tsx
// ✅ Good - 활성 상태 명확히 관리
const currentPath = location.pathname;
const menuItems = menus.map((menu) => ({
  ...menu,
  active: currentPath === menu.path,
}));

// ❌ Bad - 활성 상태 없음
const menuItems = menus; // active 속성 없음
```

### 3. 적절한 핸들러

```tsx
// ✅ Good - 모든 인터랙션에 핸들러 제공
<GNB
  onLogoClick={() => navigate("/")}
  menuItems={menuItemsWithHandlers}
  userName="홍길동"
  onUserMenuClick={() => openUserMenu()}
/>

// ❌ Bad - 핸들러 없음
<GNB menuItems={menuItems} userName="홍길동" />
```

### 4. 접근성 고려

```tsx
// ✅ Good - 키보드 네비게이션 지원
menuItems.forEach((item) => {
  item.onClick = () => navigate(item.path);
});

// ✅ Good - 의미있는 레이블
<GNB menuItems={menuItems} aria-label="Main navigation" />
```

## 사용 시나리오

### 대시보드 애플리케이션

```tsx
<GNB
  menuItems={[
    { id: "overview", label: "Overview", active: true },
    { id: "analytics", label: "Analytics" },
    { id: "reports", label: "Reports" },
  ]}
  userName="관리자"
/>
```

### E-commerce 플랫폼

```tsx
<GNB
  menuItems={[
    { id: "products", label: "Products" },
    { id: "orders", label: "Orders" },
    { id: "customers", label: "Customers" },
    { id: "inventory", label: "Inventory" },
  ]}
  userName="판매자"
/>
```

### SaaS 서비스

```tsx
<GNB
  menuItems={[
    { id: "dashboard", label: "Dashboard" },
    { id: "projects", label: "Projects" },
    { id: "team", label: "Team" },
    { id: "settings", label: "Settings" },
  ]}
  userName="사용자"
/>
```

## 주의사항

1. **메뉴 개수**: 너무 많은 메뉴는 UX를 해칩니다. 7개 이하 권장.
2. **활성 상태**: 현재 페이지를 명확히 표시하세요.
3. **로고 크기**: 36x36px 권장.
4. **반응형**: 모바일에서는 중요한 메뉴만 표시하세요.
5. **고정 위치**: `position: sticky` 또는 `fixed`로 상단 고정 권장.

## 브라우저 지원

- Chrome (최신 2개 버전)
- Firefox (최신 2개 버전)
- Safari (최신 2개 버전)
- Edge (최신 2개 버전)

## 관련 컴포넌트

- [Button](./BUTTON.md) - 액션 버튼
- 사이드바 (개발 예정)
- 드롭다운 메뉴 (개발 예정)

