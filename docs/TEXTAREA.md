# Textarea Component

Flamingo Design System의 텍스트 영역 컴포넌트입니다.

## 개요

Textarea 컴포넌트는 사용자가 여러 줄의 텍스트를 입력할 수 있는 폼 요소입니다. 다양한 상태와 옵션을 제공하여 다양한 상황에서 사용할 수 있습니다.

## Props

### TextareaProps

```typescript
interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** 텍스트 영역 상태 */
  state?: 'error' | 'success';
  
  /** 레이블 */
  label?: string;
  
  /** 에러 메시지 */
  errorMessage?: string;
  
  /** 성공 메시지 */
  successMessage?: string;
  
  /** 전체 너비 */
  fullWidth?: boolean;
  
  /** 리사이즈 옵션 */
  resize?: 'none' | 'vertical' | 'horizontal' | 'both';
  
  /** 문자 수 카운터 표시 */
  showCharCount?: boolean;
  
  /** 최대 문자 수 */
  maxLength?: number;
}
```

## States (상태)

### Normal
기본 상태의 텍스트 영역입니다.

```tsx
<Textarea placeholder="텍스트를 입력하세요" />
```

**스타일:**
- Border: 1px solid #B3ABBC (color-text-tertiary)
- Background: #FFFFFF (color-element-primary)
- Border Radius: 24px

### Hover
마우스 오버 시 표시되는 상태입니다.

**스타일:**
- Border: 1px solid #685879 (color-text-secondary)

### Active (Focused)
포커스 시 표시되는 상태입니다.

```tsx
<Textarea placeholder="포커스된 상태" autoFocus />
```

**스타일:**
- Border: 2px solid #685879 (color-text-secondary)

### Error
에러 상태의 텍스트 영역입니다. 우측 상단에 에러 아이콘이 표시됩니다.

```tsx
<Textarea 
  placeholder="에러 상태" 
  state="error"
  errorMessage="입력값이 올바르지 않습니다"
/>
```

**스타일:**
- Border: 1px solid #EE7D52 (color-element-error)
- Error Icon: 우측 상단에 표시
- Error Message: 하단에 빨간색 텍스트로 표시

### Success
성공 상태의 텍스트 영역입니다. 우측 상단에 체크 아이콘이 표시됩니다.

```tsx
<Textarea 
  placeholder="성공 상태" 
  state="success"
  successMessage="입력이 완료되었습니다"
/>
```

**스타일:**
- Border: 1px solid #5CC689 (color-element-success)
- Success Icon: 우측 상단에 표시
- Success Message: 하단에 녹색 텍스트로 표시

### Disabled
비활성화된 텍스트 영역입니다.

```tsx
<Textarea 
  placeholder="비활성화 상태" 
  disabled 
/>
```

**스타일:**
- Border: 1px solid #B3ABBC (color-text-tertiary)
- Background: #EAEAEA (color-element-neutral)
- Cursor: not-allowed

## 사용 예시

### 기본 사용법

```tsx
import { Textarea } from './components/Textarea';

function MyComponent() {
  return (
    <Textarea placeholder="텍스트를 입력하세요" />
  );
}
```

### 레이블과 함께 사용

```tsx
<Textarea 
  label="설명"
  placeholder="설명을 입력하세요"
/>
```

### 제어 컴포넌트로 사용

```tsx
import { useState } from 'react';
import { Textarea } from './components/Textarea';

function MyForm() {
  const [description, setDescription] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Description:', description);
  };

  return (
    <form onSubmit={handleSubmit}>
      <Textarea 
        label="설명"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="프로젝트 설명을 입력하세요"
      />
      <button type="submit">제출</button>
    </form>
  );
}
```

### 에러 상태

```tsx
<Textarea 
  label="내용"
  placeholder="내용을 입력하세요"
  state="error"
  errorMessage="필수 입력 항목입니다"
/>
```

### 성공 상태

```tsx
<Textarea 
  label="피드백"
  placeholder="피드백을 입력하세요"
  state="success"
  successMessage="입력이 완료되었습니다"
/>
```

### 문자 수 제한

```tsx
import { useState } from 'react';
import { Textarea } from './components/Textarea';

function CommentForm() {
  const [comment, setComment] = useState('');

  return (
    <Textarea 
      label="댓글"
      value={comment}
      onChange={(e) => setComment(e.target.value)}
      maxLength={200}
      showCharCount
      placeholder="최대 200자까지 입력 가능합니다"
    />
  );
}
```

### 리사이즈 옵션

```tsx
// 리사이즈 불가
<Textarea 
  placeholder="크기 조절 불가"
  resize="none"
/>

// 세로만 리사이즈
<Textarea 
  placeholder="세로로만 크기 조절 가능"
  resize="vertical"
/>

// 가로만 리사이즈
<Textarea 
  placeholder="가로로만 크기 조절 가능"
  resize="horizontal"
/>

// 자유 리사이즈
<Textarea 
  placeholder="자유롭게 크기 조절 가능"
  resize="both"
/>
```

### 크기 지정

```tsx
// 작은 크기 (2줄)
<Textarea 
  placeholder="작은 텍스트 영역"
  rows={2}
  resize="none"
/>

// 중간 크기 (4줄)
<Textarea 
  placeholder="중간 텍스트 영역"
  rows={4}
  resize="none"
/>

// 큰 크기 (8줄)
<Textarea 
  placeholder="큰 텍스트 영역"
  rows={8}
  resize="none"
/>
```

### 유효성 검사

```tsx
import { useState } from 'react';
import { Textarea } from './components/Textarea';

function ValidationForm() {
  const [feedback, setFeedback] = useState('');

  const getState = () => {
    if (feedback.length === 0) return undefined;
    if (feedback.length < 10) return 'error';
    return 'success';
  };

  return (
    <Textarea 
      label="피드백"
      value={feedback}
      onChange={(e) => setFeedback(e.target.value)}
      state={getState()}
      errorMessage={
        feedback.length > 0 && feedback.length < 10
          ? '최소 10자 이상 입력해주세요'
          : undefined
      }
      successMessage={
        feedback.length >= 10
          ? '입력이 완료되었습니다'
          : undefined
      }
      placeholder="최소 10자 이상 입력하세요"
      fullWidth
    />
  );
}
```

### 전체 너비

```tsx
<Textarea 
  placeholder="전체 너비로 표시"
  fullWidth
/>
```

## 스타일링

### CSS Custom Properties

Textarea 컴포넌트는 다음 CSS 변수를 사용합니다:

```css
/* Colors */
--color-element-primary: #FFFFFF
--color-element-neutral: #EAEAEA
--color-element-error: #EE7D52
--color-element-success: #5CC689
--color-text-primary: #190134
--color-text-secondary: #685879
--color-text-tertiary: #B3ABBC

/* Typography */
--font-family-primary: 'Pretendard Variable', sans-serif
--font-size-main-content: 16px
--font-size-sub-content: 14px
--font-weight-regular: 400
--font-weight-bold: 700
--line-height-tight: 1.4

/* Spacing */
--spacing-sm: 8px
--spacing-md: 16px
--spacing-lg: 24px
--spacing-xl: 32px

/* Border Radius */
--radius-sm: 4px
--radius-md: 8px
```

### 커스텀 스타일링

```tsx
<Textarea 
  placeholder="커스텀 스타일"
  style={{
    minHeight: '200px',
    fontFamily: 'monospace'
  }}
/>
```

## 접근성 (Accessibility)

Textarea 컴포넌트는 다음 접근성 기능을 포함합니다:

1. **키보드 네비게이션**: Tab 키로 포커스 이동 가능
2. **포커스 인디케이터**: 포커스 시 명확한 시각적 피드백
3. **레이블 연결**: `htmlFor`를 통한 레이블-입력 연결
4. **에러 메시지**: 스크린 리더가 읽을 수 있는 에러 메시지
5. **Disabled 상태**: disabled 속성으로 비활성화 표시
6. **Placeholder**: 입력 힌트 제공

### ARIA 속성 사용 예시

```tsx
<Textarea 
  label="메시지"
  placeholder="메시지를 입력하세요"
  state="error"
  errorMessage="필수 입력 항목입니다"
  aria-required="true"
  aria-invalid={true}
  aria-describedby="message-error"
/>
```

## 디자인 토큰

Textarea에서 사용하는 디자인 토큰:

| 토큰 | 값 | 설명 |
|------|-----|------|
| Border Radius | 24px | 모서리 둥근 정도 |
| Min Height | 150px | 최소 높이 |
| Padding | 16px | 내부 여백 |
| Font Size | 16px | 글자 크기 |
| Line Height | 1.4 | 줄 높이 |
| Border Width (Normal) | 1px | 일반 테두리 두께 |
| Border Width (Focused) | 2px | 포커스 테두리 두께 |

## 베스트 프랙티스

### 1. 명확한 레이블 제공
```tsx
// ✅ Good
<Textarea 
  label="피드백"
  placeholder="피드백을 남겨주세요"
/>

// ❌ Bad
<Textarea placeholder="입력" />
```

### 2. 적절한 크기 설정
```tsx
// ✅ Good - 입력할 내용에 맞는 크기
<Textarea 
  label="간단한 메모"
  rows={3}
  resize="none"
/>

<Textarea 
  label="상세한 설명"
  rows={8}
  resize="vertical"
/>

// ❌ Bad - 너무 작거나 큰 크기
<Textarea rows={1} />
<Textarea rows={50} />
```

### 3. 문자 수 제한 명시
```tsx
// ✅ Good
<Textarea 
  label="소개글"
  maxLength={500}
  showCharCount
  placeholder="최대 500자까지 입력 가능합니다"
/>

// ❌ Bad - 제한만 있고 표시 없음
<Textarea maxLength={500} />
```

### 4. 유효성 검사 피드백
```tsx
// ✅ Good - 명확한 에러 메시지
<Textarea 
  state="error"
  errorMessage="최소 10자 이상 입력해주세요"
/>

// ❌ Bad - 모호한 에러 메시지
<Textarea 
  state="error"
  errorMessage="잘못된 입력"
/>
```

### 5. 리사이즈 옵션 선택
```tsx
// ✅ Good - 상황에 맞는 리사이즈 옵션
<Textarea 
  label="댓글"
  resize="none"  // 고정 크기가 필요한 경우
/>

<Textarea 
  label="내용"
  resize="vertical"  // 일반적인 경우
/>

// ❌ Bad - 불필요한 리사이즈
<Textarea 
  label="한 줄 입력"
  rows={1}
  resize="both"
/>
```

## 주의사항

1. `state` prop은 `error` 또는 `success`만 가능합니다.
2. `showCharCount`는 `maxLength`가 설정된 경우에만 동작합니다.
3. 아이콘이 표시되는 경우 우측 패딩이 자동으로 조정됩니다.
4. `rows` 속성은 초기 높이만 결정하며, `resize` 옵션에 따라 크기 조절이 가능합니다.
5. `fullWidth` prop을 사용하면 부모 요소의 전체 너비를 차지합니다.

## 브라우저 지원

- Chrome (최신 2개 버전)
- Firefox (최신 2개 버전)
- Safari (최신 2개 버전)
- Edge (최신 2개 버전)

## 관련 컴포넌트

- [Input](./INPUT.md) - 한 줄 텍스트 입력
- [Select](./SELECT.md) - 선택 입력
- [Button](./BUTTON.md) - 버튼

