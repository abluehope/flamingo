# 🔘 Button Component Guide

Flamingo 디자인 시스템의 버튼 컴포넌트 가이드입니다.

## 개요

버튼 컴포넌트는 사용자 액션을 트리거하는 핵심 UI 요소입니다. Primary, Secondary 변형과 다양한 상태를 지원합니다.

## 설치

```tsx
import { Button } from './components/Button';
```

## 기본 사용법

### Primary 버튼

```tsx
// Default - 가장 중요한 액션에 사용
<Button variant="primary" buttonType="default">
  확인
</Button>

// Outline - 중요도가 낮은 Primary 액션
<Button variant="primary" buttonType="outline">
  자세히 보기
</Button>

// Minimal - 최소한의 스타일로 강조가 적은 액션
<Button variant="primary" buttonType="minimal">
  건너뛰기
</Button>
```

### Secondary 버튼

```tsx
// Default
<Button variant="secondary" buttonType="default">
  저장
</Button>

// Outline
<Button variant="secondary" buttonType="outline">
  편집
</Button>

// Minimal
<Button variant="secondary" buttonType="minimal">
  더보기
</Button>
```

## 아이콘

### 아이콘과 텍스트

```tsx
<Button 
  variant="primary" 
  icon={
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M10 5v10M5 10h10" stroke="currentColor" strokeWidth="2" />
    </svg>
  }
>
  새로 만들기
</Button>
```

### 아이콘만

```tsx
<Button 
  variant="primary"
  buttonType="outline"
  iconOnly
  icon={<IconClose />}
/>
```

## 상태 (States)

### Loading

```tsx
<Button 
  variant="primary" 
  state="loading"
>
  처리중...
</Button>
```

로딩 상태에서는 자동으로 로딩 스피너가 표시되고 버튼이 비활성화됩니다.

### Success

```tsx
<Button 
  variant="primary" 
  state="success"
>
  완료
</Button>
```

성공 상태 - 체크 아이콘과 녹색 배경이 표시됩니다.

### Error

```tsx
<Button 
  variant="primary" 
  state="error"
>
  실패
</Button>
```

에러 상태 - 에러 아이콘과 오렌지색 배경이 표시됩니다.

### Disabled

```tsx
<Button 
  variant="primary" 
  disabled
>
  비활성화
</Button>
```

## 크기 (Sizes)

```tsx
// Small - 32px
<Button variant="primary" size="small">
  Small
</Button>

// Medium - 36px (기본)
<Button variant="primary" size="medium">
  Medium
</Button>

// Large - 44px
<Button variant="primary" size="large">
  Large
</Button>
```

## 전체 너비

```tsx
<Button variant="primary" fullWidth>
  전체 너비 버튼
</Button>
```

## Props API

### ButtonProps

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'primary' \| 'secondary'` | `'primary'` | 버튼 변형 |
| `buttonType` | `'default' \| 'outline' \| 'minimal'` | `'default'` | 버튼 타입 |
| `state` | `'success' \| 'error' \| 'loading'` | - | 버튼 상태 |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | 버튼 크기 |
| `iconOnly` | `boolean` | `false` | 아이콘만 표시 |
| `icon` | `React.ReactNode` | - | 아이콘 요소 |
| `disabled` | `boolean` | `false` | 비활성화 여부 |
| `fullWidth` | `boolean` | `false` | 전체 너비 사용 |
| `children` | `React.ReactNode` | - | 버튼 텍스트/내용 |

모든 기본 HTML button 속성도 지원합니다 (onClick, type, etc.)

## 사용 예시

### 폼 액션

```tsx
<form onSubmit={handleSubmit}>
  <input type="email" placeholder="이메일" />
  <div className="button-group">
    <Button 
      variant="primary" 
      type="submit"
      fullWidth
    >
      로그인
    </Button>
    <Button 
      variant="secondary" 
      buttonType="outline"
      fullWidth
    >
      회원가입
    </Button>
  </div>
</form>
```

### 모달 액션

```tsx
<div className="modal-footer">
  <Button 
    variant="secondary" 
    buttonType="minimal"
    onClick={onCancel}
  >
    취소
  </Button>
  <Button 
    variant="primary"
    onClick={onConfirm}
  >
    확인
  </Button>
</div>
```

### 비동기 액션

```tsx
const [loading, setLoading] = useState(false);

const handleClick = async () => {
  setLoading(true);
  try {
    await saveData();
  } finally {
    setLoading(false);
  }
};

<Button 
  variant="primary"
  state={loading ? 'loading' : undefined}
  onClick={handleClick}
>
  저장
</Button>
```

### 조건부 상태

```tsx
const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

<Button 
  variant="primary"
  state={status === 'loading' ? 'loading' : 
         status === 'success' ? 'success' :
         status === 'error' ? 'error' : undefined}
  onClick={handleAction}
>
  {status === 'success' ? '완료!' : 
   status === 'error' ? '실패' : '제출'}
</Button>
```

## 스타일 커스터마이징

### CSS 변수로 커스터마이징

```css
.custom-button {
  --color-brand-primary: #your-color;
  --font-weight-bold: 600;
}
```

### className으로 확장

```tsx
<Button 
  variant="primary"
  className="my-custom-button"
>
  커스텀 버튼
</Button>
```

```css
.my-custom-button {
  min-width: 120px;
  text-transform: uppercase;
}
```

## 접근성 (Accessibility)

- 키보드 네비게이션 지원 (Tab, Enter, Space)
- Focus 상태 시각적 표시
- ARIA 속성 지원 (aria-label, aria-disabled 등)
- 스크린 리더 지원

### 접근성 예시

```tsx
<Button 
  variant="primary"
  iconOnly
  icon={<IconClose />}
  aria-label="닫기"
/>

<Button 
  variant="primary"
  state="loading"
  aria-busy="true"
>
  처리중...
</Button>
```

## 베스트 프랙티스

### ✅ 권장사항

1. **Primary 버튼은 한 화면에 하나만**
   - 가장 중요한 액션에만 사용

2. **명확한 레이블 사용**
   ```tsx
   // Good
   <Button>저장</Button>
   <Button>제출</Button>
   
   // Bad
   <Button>확인</Button>
   <Button>OK</Button>
   ```

3. **로딩 상태 표시**
   ```tsx
   <Button state={isLoading ? 'loading' : undefined}>
     저장
   </Button>
   ```

4. **적절한 크기 사용**
   - 모바일: Large 사용
   - 데스크톱: Medium 사용

### ❌ 피해야 할 것

1. **너무 많은 Primary 버튼**
2. **불명확한 레이블**
3. **로딩 상태 없는 비동기 액션**
4. **너무 작은 터치 영역 (모바일)**

## 디자인 토큰

버튼은 다음 디자인 토큰을 사용합니다:

```typescript
// Colors
colors.brand.primary        // #FF2773
colors.brand.primaryLight   // #FF4D95
colors.brand.secondary      // #2B1E70
colors.brand.secondaryLight // #252D9B
colors.element.success      // #5CC689
colors.element.error        // #EE7D52
colors.text.white          // #FFFFFF
colors.text.tertiary       // #B3ABBC

// Typography
typography.fontSize.subContent  // 14px
typography.fontWeight.bold      // 700

// Border Radius
borderRadius: 24px

// Spacing
padding: 8px 16px (medium)
```

## 참고 자료

- [Figma 디자인](https://www.figma.com/design/Wws6CEjdj6xjjfN039eZuT/%F0%9F%A6%A9-Flamingo-Design-System--Community-?node-id=53-412)
- [디자인 시스템 문서](../DESIGN_SYSTEM.md)
- [React Button Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/button/)

