# Toggle (Switch) Component

Flamingo Design System의 토글 스위치 컴포넌트입니다.

## 개요

Toggle 컴포넌트는 켜짐/꺼짐 상태를 전환할 수 있는 스위치 UI입니다. 설정 옵션, 기능 활성화/비활성화 등에 주로 사용됩니다.

## Props

### ToggleProps

```typescript
interface ToggleProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
  /** 토글 레이블 */
  label?: string;

  /** 레이블 위치 */
  labelPosition?: "left" | "right";

  /** 크기 */
  size?: "small" | "medium" | "large";

  /** ON/OFF 텍스트 표시 */
  showText?: boolean;

  /** 커스텀 ON 텍스트 */
  onText?: string;

  /** 커스텀 OFF 텍스트 */
  offText?: string;
}
```

## States (상태)

### OFF (기본 상태)

토글이 꺼진 상태입니다.

```tsx
<Toggle label="알림" />
```

**스타일:**

- Track Background: #685879 (color-element-secondary)
- Thumb: 흰색 원, 왼쪽에 위치
- Text: "OFF" 표시

### Hover

마우스 오버 시 표시되는 상태입니다.

**스타일:**

- Track Background: 약간 어두워짐 (opacity: 0.9)

### ON (Active)

토글이 켜진 상태입니다.

```tsx
<Toggle label="알림" checked />
```

**스타일:**

- Track Background: #FF2773 (color-brand-primary)
- Thumb: 흰색 원, 오른쪽으로 이동
- Text: "ON" 표시

### Disabled OFF

비활성화되고 꺼진 상태입니다.

```tsx
<Toggle label="알림" disabled />
```

**스타일:**

- Track Background: #B3ABBC (color-element-tertiary)
- Cursor: not-allowed

### Disabled ON

비활성화되고 켜진 상태입니다.

```tsx
<Toggle label="알림" checked disabled />
```

**스타일:**

- Track Background: #B3ABBC (color-element-tertiary)
- Thumb: 오른쪽에 위치

## Sizes (크기)

### Small

```tsx
<Toggle size="small" label="작은 크기" />
```

- Track: 44x24px
- Thumb: 20x20px

### Medium (기본)

```tsx
<Toggle size="medium" label="중간 크기" />
```

- Track: 54x28px
- Thumb: 24x24px

### Large

```tsx
<Toggle size="large" label="큰 크기" />
```

- Track: 64x32px
- Thumb: 28x28px

## 사용 예시

### 기본 사용법

```tsx
import { Toggle } from "./components/Toggle";

function MyComponent() {
  return <Toggle label="알림 받기" />;
}
```

### 제어 컴포넌트로 사용

```tsx
import { useState } from "react";
import { Toggle } from "./components/Toggle";

function SettingsPanel() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div>
      <Toggle
        label="알림 받기"
        checked={notifications}
        onChange={(e) => setNotifications(e.target.checked)}
      />
      <Toggle
        label="다크 모드"
        checked={darkMode}
        onChange={(e) => setDarkMode(e.target.checked)}
      />
    </div>
  );
}
```

### 레이블 위치 변경

```tsx
// 레이블 오른쪽 (기본)
<Toggle label="설정" />

// 레이블 왼쪽
<Toggle label="설정" labelPosition="left" />
```

### 텍스트 옵션

```tsx
// 텍스트 숨김
<Toggle label="설정" showText={false} />

// 커스텀 텍스트
<Toggle
  label="자동 저장"
  onText="예"
  offText="아니오"
/>

<Toggle
  label="기능"
  onText="활성"
  offText="비활성"
/>
```

### 크기 변경

```tsx
<Toggle size="small" label="작은 토글" />
<Toggle size="medium" label="중간 토글" />
<Toggle size="large" label="큰 토글" />
```

### 설정 패널 예제

```tsx
import { useState } from "react";
import { Toggle } from "./components/Toggle";

function UserSettings() {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    pushNotifications: false,
    autoSave: true,
    darkMode: false,
  });

  const handleToggle = (key: keyof typeof settings) => {
    setSettings((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <div className="settings-panel">
      <h3>알림 설정</h3>
      <Toggle
        label="이메일 알림"
        checked={settings.emailNotifications}
        onChange={() => handleToggle("emailNotifications")}
        size="large"
      />
      <Toggle
        label="푸시 알림"
        checked={settings.pushNotifications}
        onChange={() => handleToggle("pushNotifications")}
        size="large"
      />

      <h3>앱 설정</h3>
      <Toggle
        label="자동 저장"
        checked={settings.autoSave}
        onChange={() => handleToggle("autoSave")}
        size="large"
      />
      <Toggle
        label="다크 모드"
        checked={settings.darkMode}
        onChange={() => handleToggle("darkMode")}
        size="large"
      />
    </div>
  );
}
```

### 비활성화

```tsx
<Toggle label="비활성화" disabled />
<Toggle label="비활성화 + ON" checked disabled />
```

### 즉시 실행 토글

```tsx
function MyComponent() {
  const handleToggle = (checked: boolean) => {
    if (checked) {
      // 켜짐 로직 실행
      console.log("기능 활성화");
    } else {
      // 꺼짐 로직 실행
      console.log("기능 비활성화");
    }
  };

  return (
    <Toggle
      label="기능 활성화"
      onChange={(e) => handleToggle(e.target.checked)}
    />
  );
}
```

## 스타일링

### CSS Custom Properties

Toggle 컴포넌트는 다음 CSS 변수를 사용합니다:

```css
/* Colors */
--color-brand-primary: #FF2773
--color-element-primary: #FFFFFF
--color-element-secondary: #685879
--color-element-tertiary: #B3ABBC
--color-text-primary: #190134
--color-text-tertiary: #B3ABBC
--color-text-white: #FFFFFF

/* Typography */
--font-family-primary: 'Pretendard Variable', sans-serif
--font-size-sub-content: 14px
--font-weight-regular: 400
--font-weight-bold: 700
--line-height-tight: 1.4

/* Spacing */
--spacing-sm: 8px
```

## 접근성 (Accessibility)

Toggle 컴포넌트는 다음 접근성 기능을 포함합니다:

1. **키보드 네비게이션**:
   - Tab 키로 포커스 이동
   - Space 키로 켜기/끄기
2. **포커스 인디케이터**: 포커스 시 명확한 시각적 피드백
3. **레이블 연결**: `htmlFor`를 통한 레이블-입력 연결
4. **Disabled 상태**: disabled 속성으로 비활성화 표시
5. **시각적 피드백**: 애니메이션으로 상태 변화 명확히 표시

### ARIA 속성 사용 예시

```tsx
<Toggle
  label="알림 받기"
  checked={notifications}
  onChange={(e) => setNotifications(e.target.checked)}
  aria-label="알림 수신 설정"
  aria-describedby="notification-description"
/>
<p id="notification-description">
  새로운 메시지가 도착하면 알림을 받습니다.
</p>
```

## 디자인 토큰

Toggle에서 사용하는 디자인 토큰:

| 토큰                  | 값      | 설명                |
| --------------------- | ------- | ------------------- |
| Track Width (Small)   | 44px    | 작은 크기 트랙 너비 |
| Track Width (Medium)  | 54px    | 중간 크기 트랙 너비 |
| Track Width (Large)   | 64px    | 큰 크기 트랙 너비   |
| Track Height (Small)  | 24px    | 작은 크기 트랙 높이 |
| Track Height (Medium) | 28px    | 중간 크기 트랙 높이 |
| Track Height (Large)  | 32px    | 큰 크기 트랙 높이   |
| Thumb Size (Small)    | 20x20px | 작은 크기 엄지      |
| Thumb Size (Medium)   | 24x24px | 중간 크기 엄지      |
| Thumb Size (Large)    | 28x28px | 큰 크기 엄지        |
| Border Radius         | 24px    | 캡슐 형태           |
| Transition Duration   | 0.3s    | 애니메이션 속도     |

## 베스트 프랙티스

### 1. 명확한 레이블 제공

```tsx
// ✅ Good
<Toggle label="이메일 알림 받기" />

// ❌ Bad
<Toggle label="알림" />
```

### 2. 즉시 실행되는 작업에 사용

```tsx
// ✅ Good - 토글은 즉시 실행
<Toggle
  label="다크 모드"
  checked={darkMode}
  onChange={(e) => setDarkMode(e.target.checked)}
/>

// ❌ Bad - 폼 제출이 필요한 경우는 체크박스 사용
<form onSubmit={handleSubmit}>
  <Toggle label="약관 동의" />
  <button type="submit">제출</button>
</form>
```

### 3. 적절한 크기 선택

```tsx
// ✅ Good - 중요한 설정은 큰 크기
<Toggle size="large" label="데이터 동기화" />

// ✅ Good - 보조 설정은 작은 크기
<Toggle size="small" label="사운드 효과" />
```

### 4. 상태 설명 제공

```tsx
// ✅ Good
<div>
  <Toggle
    label="자동 저장"
    checked={autoSave}
    onChange={(e) => setAutoSave(e.target.checked)}
  />
  <p className="description">
    {autoSave ? '변경사항이 자동으로 저장됩니다' : '수동으로 저장해야 합니다'}
  </p>
</div>

// ❌ Bad
<Toggle label="자동 저장" />
```

### 5. 그룹화

```tsx
// ✅ Good
<div className="settings-group">
  <h3>알림 설정</h3>
  <Toggle label="이메일 알림" />
  <Toggle label="푸시 알림" />
  <Toggle label="SMS 알림" />
</div>

<div className="settings-group">
  <h3>개인정보 설정</h3>
  <Toggle label="프로필 공개" />
  <Toggle label="활동 내역 표시" />
</div>
```

## Toggle vs Checkbox

| 특징          | Toggle             | Checkbox                          |
| ------------- | ------------------ | --------------------------------- |
| **용도**      | 즉시 실행 설정     | 폼 선택 항목                      |
| **실행 시점** | 클릭 즉시          | 폼 제출 시                        |
| **피드백**    | 시각적 상태 변화   | 체크 표시                         |
| **사용 예**   | 다크모드, 알림설정 | 약관동의, 옵션선택                |
| **상태 수**   | 2개 (ON/OFF)       | 2-3개 (선택/미선택/indeterminate) |

## 주의사항

1. **즉시 실행**: Toggle은 클릭 즉시 작업이 실행되어야 합니다. 폼 제출이 필요한 경우 Checkbox를 사용하세요.
2. **레이블 필수**: 접근성을 위해 항상 레이블을 제공하세요.
3. **상태 명확성**: ON/OFF 텍스트나 레이블을 통해 현재 상태를 명확히 전달하세요.
4. **되돌리기 가능**: Toggle 작업은 쉽게 되돌릴 수 있어야 합니다.
5. **확인 다이얼로그**: 중요한 설정 변경 시 확인 다이얼로그를 표시하세요.

## 브라우저 지원

- Chrome (최신 2개 버전)
- Firefox (최신 2개 버전)
- Safari (최신 2개 버전)
- Edge (최신 2개 버전)

## 관련 컴포넌트

- [Checkbox](./CHECKBOX.md) - 폼 선택용
- [Radio](./RADIO.md) - 단일 선택
- [Button](./BUTTON.md) - 액션 버튼
