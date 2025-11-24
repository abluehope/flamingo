# Checkbox Component

Flamingo Design System의 체크박스 컴포넌트입니다.

## 개요

Checkbox 컴포넌트는 사용자가 옵션을 선택하거나 해제할 수 있는 폼 요소입니다. 개별 선택, 다중 선택, 전체 선택 등 다양한 상황에서 사용할 수 있습니다.

## Props

### CheckboxProps

```typescript
interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  /** 체크박스 레이블 */
  label?: string;
  
  /** 불확정 상태 (일부만 선택된 상태) */
  indeterminate?: boolean;
  
  /** 에러 상태 */
  error?: boolean;
  
  /** 에러 메시지 */
  errorMessage?: string;
}
```

## States (상태)

### Normal
기본 상태의 체크박스입니다.

```tsx
<Checkbox label="옵션" />
```

**스타일:**
- Size: 20x20px
- Border: 1px solid #B3ABBC (color-text-tertiary)
- Background: #FFFFFF (color-element-primary)
- Border Radius: 4px

### Hover
마우스 오버 시 표시되는 상태입니다.

**스타일:**
- Border: 1px solid #685879 (color-text-secondary)

### Checked (선택됨)
체크박스가 선택된 상태입니다.

```tsx
<Checkbox label="선택됨" checked />
```

**스타일:**
- Background: #FF2773 (color-brand-primary)
- Border: None
- Icon: 흰색 체크 아이콘

### Indeterminate (부분 선택)
일부 항목만 선택된 상태입니다. 주로 "전체 선택" 기능에서 사용됩니다.

```tsx
<Checkbox label="전체 선택" indeterminate checked />
```

**스타일:**
- Background: #FF2773 (color-brand-primary)
- Border: None
- Icon: 흰색 마이너스 아이콘

### Disabled
비활성화된 체크박스입니다.

```tsx
<Checkbox label="비활성화" disabled />
```

**스타일:**
- Background: #EAEAEA (color-element-neutral)
- Border: 1px solid #B3ABBC (color-text-tertiary)
- Cursor: not-allowed

### Disabled Checked
비활성화되고 선택된 상태입니다.

```tsx
<Checkbox label="비활성화 + 선택" checked disabled />
```

**스타일:**
- Background: #EAEAEA (color-element-neutral)
- Border: 1px solid #B3ABBC (color-text-tertiary)
- Icon: #DEDEDE 체크 아이콘

### Disabled Indeterminate
비활성화되고 부분 선택된 상태입니다.

```tsx
<Checkbox label="비활성화 + 부분선택" indeterminate checked disabled />
```

**스타일:**
- Background: #EAEAEA (color-element-neutral)
- Border: 1px solid #B3ABBC (color-text-tertiary)
- Icon: #DEDEDE 마이너스 아이콘

## 사용 예시

### 기본 사용법

```tsx
import { Checkbox } from './components/Checkbox';

function MyComponent() {
  return (
    <Checkbox label="동의합니다" />
  );
}
```

### 제어 컴포넌트로 사용

```tsx
import { useState } from 'react';
import { Checkbox } from './components/Checkbox';

function MyForm() {
  const [agreed, setAgreed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreed) {
      alert('약관에 동의해주세요');
      return;
    }
    console.log('Form submitted');
  };

  return (
    <form onSubmit={handleSubmit}>
      <Checkbox 
        label="이용약관에 동의합니다"
        checked={agreed}
        onChange={(e) => setAgreed(e.target.checked)}
      />
      <button type="submit">제출</button>
    </form>
  );
}
```

### 에러 상태

```tsx
<Checkbox 
  label="필수 항목"
  error
  errorMessage="필수 항목입니다"
/>
```

### Select All 패턴

전체 선택 기능을 구현할 때 `indeterminate` 상태를 사용합니다.

```tsx
import { useState } from 'react';
import { Checkbox } from './components/Checkbox';

function SelectAllExample() {
  const [selectAll, setSelectAll] = useState(false);
  const [items, setItems] = useState([false, false, false]);

  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    const checked = e.target.checked;
    setSelectAll(checked);
    setItems(items.map(() => checked));
  };

  const handleItemChange = (index: number) => {
    const newItems = [...items];
    newItems[index] = !newItems[index];
    setItems(newItems);

    // Update select all state
    const allChecked = newItems.every((item) => item);
    setSelectAll(allChecked);
  };

  const isIndeterminate = 
    items.some((item) => item) && 
    !items.every((item) => item);

  return (
    <div>
      <Checkbox 
        label="전체 선택"
        checked={selectAll}
        indeterminate={isIndeterminate}
        onChange={handleSelectAll}
      />
      <div style={{ marginLeft: '24px' }}>
        <Checkbox 
          label="항목 1"
          checked={items[0]}
          onChange={() => handleItemChange(0)}
        />
        <Checkbox 
          label="항목 2"
          checked={items[1]}
          onChange={() => handleItemChange(1)}
        />
        <Checkbox 
          label="항목 3"
          checked={items[2]}
          onChange={() => handleItemChange(2)}
        />
      </div>
    </div>
  );
}
```

### 다중 선택 (체크박스 그룹)

```tsx
import { useState } from 'react';
import { Checkbox } from './components/Checkbox';

function InterestsForm() {
  const [interests, setInterests] = useState({
    design: false,
    development: false,
    marketing: false,
  });

  const handleChange = (key: keyof typeof interests) => {
    setInterests(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  return (
    <div>
      <h3>관심 분야를 선택하세요</h3>
      <Checkbox 
        label="디자인"
        checked={interests.design}
        onChange={() => handleChange('design')}
      />
      <Checkbox 
        label="개발"
        checked={interests.development}
        onChange={() => handleChange('development')}
      />
      <Checkbox 
        label="마케팅"
        checked={interests.marketing}
        onChange={() => handleChange('marketing')}
      />
    </div>
  );
}
```

### 폼 검증

```tsx
import { useState } from 'react';
import { Checkbox } from './components/Checkbox';

function RegistrationForm() {
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    if (!agreed) return;
    
    // Submit form
    console.log('Form submitted');
  };

  return (
    <form onSubmit={handleSubmit}>
      <Checkbox 
        label="이용약관에 동의합니다 (필수)"
        checked={agreed}
        onChange={(e) => setAgreed(e.target.checked)}
        error={submitted && !agreed}
        errorMessage={submitted && !agreed ? '필수 항목입니다' : undefined}
      />
      <button type="submit">가입하기</button>
    </form>
  );
}
```

### 비활성화

```tsx
<Checkbox 
  label="비활성화된 옵션"
  disabled 
/>

<Checkbox 
  label="비활성화 + 선택"
  checked
  disabled 
/>
```

### 레이블 없이 사용

```tsx
<Checkbox />
<Checkbox checked />
<Checkbox indeterminate checked />
```

## 스타일링

### CSS Custom Properties

Checkbox 컴포넌트는 다음 CSS 변수를 사용합니다:

```css
/* Colors */
--color-brand-primary: #FF2773
--color-element-primary: #FFFFFF
--color-element-neutral: #EAEAEA
--color-text-primary: #190134
--color-text-secondary: #685879
--color-text-tertiary: #B3ABBC
--color-element-error: #EE7D52

/* Typography */
--font-family-primary: 'Pretendard Variable', sans-serif
--font-size-sub-content: 14px
--font-weight-regular: 400
--line-height-tight: 1.4

/* Spacing */
--spacing-xs: 4px
--spacing-sm: 8px
```

### 커스텀 스타일링

```tsx
<Checkbox 
  label="커스텀 스타일"
  style={{ marginBottom: '16px' }}
/>
```

## 접근성 (Accessibility)

Checkbox 컴포넌트는 다음 접근성 기능을 포함합니다:

1. **키보드 네비게이션**: 
   - Tab 키로 포커스 이동
   - Space 키로 선택/해제
2. **포커스 인디케이터**: 포커스 시 명확한 시각적 피드백
3. **레이블 연결**: `htmlFor`를 통한 레이블-입력 연결
4. **에러 메시지**: 스크린 리더가 읽을 수 있는 에러 메시지
5. **Disabled 상태**: disabled 속성으로 비활성화 표시
6. **Indeterminate 상태**: 네이티브 indeterminate 속성 사용

### ARIA 속성 사용 예시

```tsx
<Checkbox 
  label="필수 항목"
  checked={agreed}
  onChange={(e) => setAgreed(e.target.checked)}
  error={!agreed}
  errorMessage="필수 항목입니다"
  aria-required="true"
  aria-invalid={!agreed}
  aria-describedby="checkbox-error"
/>
```

## 디자인 토큰

Checkbox에서 사용하는 디자인 토큰:

| 토큰 | 값 | 설명 |
|------|-----|------|
| Size | 20x20px | 체크박스 크기 |
| Border Radius | 4px | 모서리 둥근 정도 |
| Border Width | 1px | 테두리 두께 |
| Icon Size | 12x12px | 체크/마이너스 아이콘 크기 |
| Label Gap | 8px | 체크박스와 레이블 간격 |
| Label Font Size | 14px | 레이블 글자 크기 |

## 베스트 프랙티스

### 1. 명확한 레이블 제공
```tsx
// ✅ Good
<Checkbox label="마케팅 정보 수신 동의 (선택)" />

// ❌ Bad
<Checkbox label="동의" />
```

### 2. 그룹화된 체크박스
```tsx
// ✅ Good - 관련된 체크박스를 그룹으로 묶기
<fieldset>
  <legend>알림 설정</legend>
  <Checkbox label="이메일 알림" />
  <Checkbox label="SMS 알림" />
  <Checkbox label="푸시 알림" />
</fieldset>

// ❌ Bad - 그룹화 없이 나열
<Checkbox label="이메일 알림" />
<Checkbox label="SMS 알림" />
<Checkbox label="푸시 알림" />
```

### 3. Select All 패턴 사용
```tsx
// ✅ Good - indeterminate 상태 활용
<Checkbox 
  label="전체 선택"
  checked={allSelected}
  indeterminate={someSelected}
  onChange={handleSelectAll}
/>

// ❌ Bad - indeterminate 없이 구현
<Checkbox 
  label="전체 선택"
  checked={allSelected}
  onChange={handleSelectAll}
/>
```

### 4. 필수/선택 명시
```tsx
// ✅ Good
<Checkbox label="개인정보 처리방침 동의 (필수)" />
<Checkbox label="마케팅 정보 수신 (선택)" />

// ❌ Bad
<Checkbox label="개인정보 처리방침 동의" />
<Checkbox label="마케팅 정보 수신" />
```

### 5. 에러 처리
```tsx
// ✅ Good - 명확한 에러 메시지
<Checkbox 
  label="필수 항목"
  error={submitted && !agreed}
  errorMessage="이 항목은 필수입니다"
/>

// ❌ Bad - 에러 상태만 표시
<Checkbox 
  label="필수 항목"
  error
/>
```

## 주의사항

1. `indeterminate` 상태는 `checked`와 함께 사용해야 합니다.
2. `indeterminate`는 CSS만으로 설정할 수 없으며, JavaScript를 통해 설정됩니다.
3. 체크박스는 boolean 값(true/false)을 다루므로, 3개 이상의 옵션은 라디오 버튼이나 셀렉트를 사용하세요.
4. 레이블은 선택적이지만, 접근성을 위해 항상 제공하는 것을 권장합니다.
5. 체크박스 그룹은 `<fieldset>`과 `<legend>`로 묶어 구조화하세요.

## 브라우저 지원

- Chrome (최신 2개 버전)
- Firefox (최신 2개 버전)
- Safari (최신 2개 버전)
- Edge (최신 2개 버전)

## 관련 컴포넌트

- [Radio](./RADIO.md) - 단일 선택 (개발 예정)
- [Switch](./SWITCH.md) - 토글 스위치 (개발 예정)
- [Button](./BUTTON.md) - 버튼

