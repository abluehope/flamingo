# 📝 Input Component Guide

Flamingo 디자인 시스템의 입력 필드 컴포넌트 가이드입니다.

## 개요

Input 컴포넌트는 사용자로부터 데이터를 입력받는 핵심 UI 요소입니다. 다양한 타입과 상태를 지원하며, 접근성을 고려하여 설계되었습니다.

## 설치

```tsx
import { Input } from './components/Input';
```

## 기본 사용법

### 기본 Input

```tsx
<Input placeholder="텍스트를 입력하세요" />
```

### 레이블과 함께

```tsx
<Input 
  label="이름"
  placeholder="이름을 입력하세요"
/>
```

### 제어 컴포넌트

```tsx
const [value, setValue] = useState('');

<Input 
  value={value}
  onChange={(e) => setValue(e.target.value)}
  placeholder="제어 컴포넌트"
/>
```

## 상태 (States)

### Error 상태

```tsx
<Input 
  state="error"
  errorMessage="올바른 값을 입력하세요"
  placeholder="에러 상태"
/>
```

에러 상태에서는 빨간색 테두리와 에러 아이콘, 에러 메시지가 표시됩니다.

### Success 상태

```tsx
<Input 
  state="success"
  successMessage="입력이 완료되었습니다"
  placeholder="성공 상태"
/>
```

성공 상태에서는 녹색 테두리와 체크 아이콘, 성공 메시지가 표시됩니다.

### Disabled 상태

```tsx
<Input 
  disabled
  placeholder="비활성화 상태"
/>
```

## Input Types

### Password

```tsx
<Input 
  type="password"
  showPasswordToggle
  placeholder="비밀번호"
/>
```

`showPasswordToggle` prop을 사용하면 비밀번호 표시/숨김 토글 버튼이 나타납니다.

### Search

```tsx
<Input 
  type="search"
  placeholder="검색..."
/>
```

검색 아이콘이 자동으로 표시됩니다.

### Date

```tsx
<Input 
  type="date"
  defaultValue="2024-01-01"
/>
```

날짜 선택기 아이콘이 자동으로 표시됩니다.

### Email

```tsx
<Input 
  type="email"
  placeholder="email@example.com"
/>
```

### Number

```tsx
<Input 
  type="number"
  placeholder="숫자를 입력하세요"
/>
```

### Tel

```tsx
<Input 
  type="tel"
  placeholder="010-1234-5678"
/>
```

### URL

```tsx
<Input 
  type="url"
  placeholder="https://example.com"
/>
```

## 커스텀 아이콘

```tsx
<Input 
  icon={<CustomIcon />}
  placeholder="커스텀 아이콘"
/>
```

## 전체 너비

```tsx
<Input 
  fullWidth
  placeholder="전체 너비 Input"
/>
```

## Props API

### InputProps

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `state` | `'error' \| 'success'` | - | 입력 상태 |
| `label` | `string` | - | 레이블 텍스트 |
| `errorMessage` | `string` | - | 에러 메시지 |
| `successMessage` | `string` | - | 성공 메시지 |
| `icon` | `React.ReactNode` | - | 커스텀 아이콘 |
| `fullWidth` | `boolean` | `false` | 전체 너비 사용 |
| `showPasswordToggle` | `boolean` | `false` | 비밀번호 토글 버튼 표시 |
| `type` | `InputType` | `'text'` | Input 타입 |
| `disabled` | `boolean` | `false` | 비활성화 여부 |

모든 기본 HTML input 속성도 지원합니다 (placeholder, value, onChange, etc.)

### InputType

```typescript
type InputType = 
  | 'text' 
  | 'password' 
  | 'email' 
  | 'number' 
  | 'search' 
  | 'date' 
  | 'tel' 
  | 'url';
```

## 사용 예시

### 로그인 폼

```tsx
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');

<form>
  <Input 
    label="이메일"
    type="email"
    placeholder="이메일을 입력하세요"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    fullWidth
  />
  <Input 
    label="비밀번호"
    type="password"
    showPasswordToggle
    placeholder="비밀번호를 입력하세요"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
    fullWidth
  />
</form>
```

### 유효성 검사

```tsx
const [username, setUsername] = useState('');

const isValid = username.length >= 3;
const hasError = username.length > 0 && !isValid;

<Input 
  label="사용자명"
  value={username}
  onChange={(e) => setUsername(e.target.value)}
  state={hasError ? 'error' : isValid ? 'success' : undefined}
  errorMessage={hasError ? '최소 3자 이상 입력해주세요' : undefined}
  successMessage={isValid ? '사용 가능한 사용자명입니다' : undefined}
  fullWidth
/>
```

### 검색 기능

```tsx
const [query, setQuery] = useState('');

<Input 
  type="search"
  placeholder="검색어를 입력하세요..."
  value={query}
  onChange={(e) => setQuery(e.target.value)}
  fullWidth
/>
```

### 날짜 선택

```tsx
const [date, setDate] = useState('');

<Input 
  label="생년월일"
  type="date"
  value={date}
  onChange={(e) => setDate(e.target.value)}
  fullWidth
/>
```

## 스타일 커스터마이징

### CSS 변수로 커스터마이징

```css
.custom-input {
  --color-text-secondary: #your-color;
  --font-size-main-content: 18px;
}
```

### className으로 확장

```tsx
<Input 
  className="my-custom-input"
  placeholder="커스텀 Input"
/>
```

```css
.my-custom-input .flamingo-input {
  font-weight: 500;
}
```

## 접근성 (Accessibility)

- 키보드 네비게이션 지원 (Tab)
- Focus 상태 시각적 표시
- Label과 Input 연결 (htmlFor)
- ARIA 속성 지원
- 스크린 리더 지원

### 접근성 예시

```tsx
<Input 
  id="email-input"
  label="이메일"
  type="email"
  aria-required="true"
  aria-invalid={hasError}
  aria-describedby="email-error"
/>
{hasError && (
  <p id="email-error" role="alert">
    올바른 이메일을 입력하세요
  </p>
)}
```

## 베스트 프랙티스

### ✅ 권장사항

1. **항상 Label 사용**
   ```tsx
   // Good
   <Input label="이메일" type="email" />
   
   // Bad (접근성 문제)
   <Input type="email" />
   ```

2. **명확한 Placeholder**
   ```tsx
   // Good
   <Input placeholder="example@email.com" />
   
   // Bad
   <Input placeholder="입력" />
   ```

3. **유효성 검사 피드백**
   ```tsx
   <Input 
     state={hasError ? 'error' : 'success'}
     errorMessage="구체적인 에러 메시지"
   />
   ```

4. **적절한 Input Type 사용**
   ```tsx
   // Good
   <Input type="email" />
   <Input type="tel" />
   <Input type="url" />
   
   // Bad (모두 text)
   <Input type="text" />
   ```

### ❌ 피해야 할 것

1. **Label 없는 Input**
2. **불명확한 에러 메시지**
3. **잘못된 Input Type**
4. **필수 필드 표시 없음**

## 디자인 토큰

Input은 다음 디자인 토큰을 사용합니다:

```typescript
// Colors
colors.element.primary      // #FFFFFF (background)
colors.element.neutral      // #EAEAEA (disabled)
colors.text.secondary       // #685879 (text, border)
colors.text.tertiary        // #B3ABBC (border normal)
colors.element.error        // #EE7D52 (error)
colors.element.success      // #5CC689 (success)

// Typography
typography.fontSize.mainContent  // 16px
typography.fontWeight.regular    // 400

// Sizes
height: 38px
borderRadius: 24px
padding: 8px 16px

// Border
normal: 1px solid
active: 2px solid
```

## Form 통합

### React Hook Form과 함께

```tsx
import { useForm } from 'react-hook-form';

const { register, formState: { errors } } = useForm();

<Input 
  {...register('email', { 
    required: '이메일은 필수입니다',
    pattern: {
      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
      message: '올바른 이메일 형식이 아닙니다'
    }
  })}
  label="이메일"
  type="email"
  state={errors.email ? 'error' : undefined}
  errorMessage={errors.email?.message}
/>
```

### Formik과 함께

```tsx
import { useFormik } from 'formik';

const formik = useFormik({
  initialValues: { email: '' },
  validate: values => {
    const errors = {};
    if (!values.email) {
      errors.email = '이메일은 필수입니다';
    }
    return errors;
  },
});

<Input 
  name="email"
  value={formik.values.email}
  onChange={formik.handleChange}
  onBlur={formik.handleBlur}
  label="이메일"
  type="email"
  state={formik.errors.email && formik.touched.email ? 'error' : undefined}
  errorMessage={formik.errors.email}
/>
```

## 참고 자료

- [Figma 디자인](https://www.figma.com/design/Wws6CEjdj6xjjfN039eZuT/%F0%9F%A6%A9-Flamingo-Design-System--Community-?node-id=53-504)
- [디자인 시스템 문서](../DESIGN_SYSTEM.md)
- [W3C Input Guidelines](https://www.w3.org/WAI/WCAG21/Understanding/labels-or-instructions.html)

