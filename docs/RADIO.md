# Radio Button Component

Flamingo Design System의 라디오 버튼 컴포넌트입니다.

## 개요

Radio 컴포넌트는 여러 옵션 중 하나만 선택할 수 있는 폼 요소입니다. 단일 선택이 필요한 상황에서 사용하며, 일반적으로 RadioGroup과 함께 사용합니다.

## Props

### RadioProps

```typescript
interface RadioProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  /** 라디오 버튼 레이블 */
  label?: string;
  
  /** 라디오 버튼 값 (필수) */
  value: string;
  
  /** 에러 상태 */
  error?: boolean;
  
  /** 에러 메시지 */
  errorMessage?: string;
}
```

### RadioGroupProps

```typescript
interface RadioGroupOption {
  label: string;
  value: string;
  disabled?: boolean;
}

interface RadioGroupProps {
  /** 라디오 그룹 이름 (필수) */
  name: string;
  
  /** 라디오 옵션 목록 */
  options: RadioGroupOption[];
  
  /** 선택된 값 */
  value?: string;
  
  /** 값 변경 핸들러 */
  onChange?: (value: string) => void;
  
  /** 그룹 레이블 */
  label?: string;
  
  /** 방향 (세로/가로) */
  direction?: 'vertical' | 'horizontal';
  
  /** 에러 상태 */
  error?: boolean;
  
  /** 에러 메시지 */
  errorMessage?: string;
  
  /** 비활성화 */
  disabled?: boolean;
}
```

## States (상태)

### Normal
기본 상태의 라디오 버튼입니다.

```tsx
<Radio label="옵션" name="group" value="option" />
```

**스타일:**
- Size: 20x20px
- Border: 1px solid #B3ABBC (color-text-tertiary)
- Background: #FFFFFF (color-element-primary)
- Border Radius: 50% (완전히 둥근 형태)

### Hover
마우스 오버 시 표시되는 상태입니다.

**스타일:**
- Border: 1px solid #685879 (color-text-secondary)

### Selected (선택됨)
라디오 버튼이 선택된 상태입니다.

```tsx
<Radio label="선택됨" name="group" value="selected" checked />
```

**스타일:**
- Border: 6px solid #FF2773 (color-brand-primary)
- Background: #FFFFFF
- Inner Circle: 8x8px, #FF2773

### Disabled
비활성화된 라디오 버튼입니다.

```tsx
<Radio label="비활성화" name="group" value="disabled" disabled />
```

**스타일:**
- Background: #EAEAEA (color-element-neutral)
- Border: 1px solid #B3ABBC (color-text-tertiary)
- Cursor: not-allowed

### Disabled Selected
비활성화되고 선택된 상태입니다.

```tsx
<Radio label="비활성화 + 선택" name="group" value="disabled-selected" checked disabled />
```

**스타일:**
- Background: #EAEAEA (color-element-neutral)
- Border: 6px solid #B3ABBC (color-text-tertiary)

## 사용 예시

### 기본 Radio 사용법

```tsx
import { Radio } from './components/Radio';

function MyComponent() {
  return (
    <div>
      <Radio label="옵션 1" name="group" value="option1" />
      <Radio label="옵션 2" name="group" value="option2" />
      <Radio label="옵션 3" name="group" value="option3" />
    </div>
  );
}
```

### 제어 컴포넌트로 사용

```tsx
import { useState } from 'react';
import { Radio } from './components/Radio';

function MyForm() {
  const [selected, setSelected] = useState('option1');

  return (
    <div>
      <Radio 
        label="옵션 1"
        name="controlled"
        value="option1"
        checked={selected === 'option1'}
        onChange={(e) => setSelected(e.target.value)}
      />
      <Radio 
        label="옵션 2"
        name="controlled"
        value="option2"
        checked={selected === 'option2'}
        onChange={(e) => setSelected(e.target.value)}
      />
      <Radio 
        label="옵션 3"
        name="controlled"
        value="option3"
        checked={selected === 'option3'}
        onChange={(e) => setSelected(e.target.value)}
      />
      <p>선택됨: {selected}</p>
    </div>
  );
}
```

### RadioGroup 사용 (권장)

RadioGroup을 사용하면 더 간편하게 라디오 버튼을 관리할 수 있습니다.

```tsx
import { useState } from 'react';
import { RadioGroup } from './components/RadioGroup';

function MyForm() {
  const [plan, setPlan] = useState('basic');

  const planOptions = [
    { label: 'Basic - 무료', value: 'basic' },
    { label: 'Pro - 월 9,900원', value: 'pro' },
    { label: 'Enterprise - 문의', value: 'enterprise' },
  ];

  return (
    <RadioGroup
      name="plan"
      label="요금제를 선택하세요"
      options={planOptions}
      value={plan}
      onChange={setPlan}
    />
  );
}
```

### 가로 방향 RadioGroup

```tsx
<RadioGroup
  name="size"
  label="사이즈 선택"
  options={[
    { label: 'Small', value: 'small' },
    { label: 'Medium', value: 'medium' },
    { label: 'Large', value: 'large' },
  ]}
  value={size}
  onChange={setSize}
  direction="horizontal"
/>
```

### 비활성화된 옵션 포함

```tsx
const paymentOptions = [
  { label: '신용카드', value: 'card' },
  { label: '계좌이체', value: 'bank' },
  { label: '무통장입금 (일시적 사용 불가)', value: 'deposit', disabled: true },
  { label: '페이팔', value: 'paypal' },
];

<RadioGroup
  name="payment"
  label="결제 방법"
  options={paymentOptions}
  value={paymentMethod}
  onChange={setPaymentMethod}
/>
```

### 폼 검증

```tsx
import { useState } from 'react';
import { RadioGroup } from './components/RadioGroup';

function RegistrationForm() {
  const [agreed, setAgreed] = useState('');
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
      <RadioGroup
        name="terms"
        label="약관 동의 (필수)"
        options={[
          { label: '동의합니다', value: 'agree' },
          { label: '동의하지 않습니다', value: 'disagree' },
        ]}
        value={agreed}
        onChange={setAgreed}
        error={submitted && !agreed}
        errorMessage={submitted && !agreed ? '필수 선택 항목입니다' : undefined}
      />
      <button type="submit">가입하기</button>
    </form>
  );
}
```

### 에러 상태

```tsx
<RadioGroup
  name="required"
  label="필수 선택"
  options={options}
  error
  errorMessage="필수 선택 항목입니다"
/>
```

### 전체 비활성화

```tsx
<RadioGroup
  name="disabled-group"
  label="선택 불가"
  options={options}
  value="pro"
  disabled
/>
```

## 스타일링

### CSS Custom Properties

Radio 컴포넌트는 다음 CSS 변수를 사용합니다:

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
--font-weight-bold: 700
--line-height-tight: 1.4

/* Spacing */
--spacing-xs: 4px
--spacing-sm: 8px
--spacing-md: 16px
```

## 접근성 (Accessibility)

Radio 컴포넌트는 다음 접근성 기능을 포함합니다:

1. **키보드 네비게이션**: 
   - Tab 키로 그룹 간 포커스 이동
   - 화살표 키로 그룹 내 옵션 이동
   - Space 키로 선택
2. **포커스 인디케이터**: 포커스 시 명확한 시각적 피드백
3. **Fieldset & Legend**: RadioGroup은 `<fieldset>`과 `<legend>`를 사용하여 그룹화
4. **레이블 연결**: `htmlFor`를 통한 레이블-입력 연결
5. **에러 메시지**: 스크린 리더가 읽을 수 있는 에러 메시지
6. **Disabled 상태**: disabled 속성으로 비활성화 표시

### ARIA 속성 사용 예시

```tsx
<RadioGroup
  name="required"
  label="필수 선택"
  options={options}
  value={value}
  onChange={setValue}
  error={!value}
  errorMessage="필수 선택 항목입니다"
  aria-required="true"
  aria-invalid={!value}
/>
```

## 디자인 토큰

Radio에서 사용하는 디자인 토큰:

| 토큰 | 값 | 설명 |
|------|-----|------|
| Size | 20x20px | 라디오 버튼 크기 |
| Border Radius | 50% | 완전히 둥근 형태 |
| Border Width (Normal) | 1px | 일반 테두리 두께 |
| Border Width (Selected) | 6px | 선택 시 테두리 두께 |
| Inner Circle Size | 8x8px | 내부 선택 표시 원 크기 |
| Label Gap | 8px | 라디오와 레이블 간격 |
| Label Font Size | 14px | 레이블 글자 크기 |

## 베스트 프랙티스

### 1. RadioGroup 사용 권장
```tsx
// ✅ Good - RadioGroup으로 간편하게 관리
<RadioGroup
  name="plan"
  label="요금제 선택"
  options={planOptions}
  value={plan}
  onChange={setPlan}
/>

// ❌ Bad - 개별 Radio를 수동으로 관리
<div>
  <Radio name="plan" value="basic" checked={plan === 'basic'} onChange={handleChange} />
  <Radio name="plan" value="pro" checked={plan === 'pro'} onChange={handleChange} />
  <Radio name="plan" value="enterprise" checked={plan === 'enterprise'} onChange={handleChange} />
</div>
```

### 2. 명확한 레이블 제공
```tsx
// ✅ Good
<RadioGroup
  name="shipping"
  label="배송 방법을 선택하세요"
  options={[
    { label: '일반 배송 - 무료 (3-5일)', value: 'standard' },
    { label: '빠른 배송 - 3,000원 (1-2일)', value: 'express' },
  ]}
/>

// ❌ Bad
<RadioGroup
  name="shipping"
  options={[
    { label: '일반', value: 'standard' },
    { label: '빠른', value: 'express' },
  ]}
/>
```

### 3. 적절한 옵션 개수
```tsx
// ✅ Good - 2-5개의 옵션
<RadioGroup options={[...5개 옵션]} />

// ⚠️ Warning - 6개 이상은 Select 고려
<RadioGroup options={[...10개 옵션]} />
```

### 4. 가로 vs 세로 방향
```tsx
// ✅ Good - 짧은 레이블은 가로
<RadioGroup
  options={[
    { label: 'S', value: 's' },
    { label: 'M', value: 'm' },
    { label: 'L', value: 'l' },
  ]}
  direction="horizontal"
/>

// ✅ Good - 긴 레이블은 세로
<RadioGroup
  options={[
    { label: 'Basic - 무료 플랜', value: 'basic' },
    { label: 'Pro - 프리미엄 기능 포함', value: 'pro' },
  ]}
  direction="vertical"
/>
```

### 5. 필수 선택 명시
```tsx
// ✅ Good
<RadioGroup
  label="배송지 선택 (필수)"
  options={options}
  error={!value}
  errorMessage="배송지를 선택해주세요"
/>

// ❌ Bad
<RadioGroup
  label="배송지"
  options={options}
/>
```

## 주의사항

1. **name 속성은 필수**: 같은 그룹의 라디오 버튼은 같은 `name`을 가져야 합니다.
2. **value 속성은 필수**: 각 라디오 버튼은 고유한 `value`를 가져야 합니다.
3. **단일 선택만 가능**: 라디오 버튼은 하나만 선택 가능합니다. 다중 선택은 Checkbox를 사용하세요.
4. **최소 2개 이상**: 라디오 버튼은 최소 2개 이상의 옵션이 있어야 합니다.
5. **기본값 제공 권장**: 일반적으로 하나의 옵션이 미리 선택되어 있는 것이 좋습니다.

## Radio vs Checkbox vs Select

| 특징 | Radio | Checkbox | Select |
|------|-------|----------|--------|
| 선택 개수 | 1개 | 0개 이상 | 1개 |
| 옵션 개수 | 2-5개 권장 | 제한 없음 | 5개 이상 권장 |
| 공간 효율 | 낮음 | 낮음 | 높음 |
| 가시성 | 높음 | 높음 | 낮음 |
| 사용 예 | 성별, 요금제 | 동의사항, 관심분야 | 국가, 연도 |

## 브라우저 지원

- Chrome (최신 2개 버전)
- Firefox (최신 2개 버전)
- Safari (최신 2개 버전)
- Edge (최신 2개 버전)

## 관련 컴포넌트

- [Checkbox](./CHECKBOX.md) - 다중 선택
- [Select](./SELECT.md) - 드롭다운 선택
- [Button](./BUTTON.md) - 버튼

