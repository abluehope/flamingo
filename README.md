# 🦩 Flamingo Design System

Flamingo 디자인 시스템을 기반으로 한 React + TypeScript 프로젝트입니다.

## 디자인 시스템 구조

### 📁 파일 구조

```
src/
├── design-tokens.json          # 📋 디자인 토큰 스키마 (소스)
├── design-system.config.ts     # 🔧 디자인 시스템 설정 및 유틸리티
├── types/
│   └── design-system.d.ts      # 📝 TypeScript 타입 정의
├── styles/
│   ├── colors.ts               # 🎨 컬러 정의
│   ├── typography.ts           # ✍️ 타이포그래피 정의
│   ├── theme.ts                # 🎭 전체 테마 통합
│   └── globalStyles.css        # 🌐 전역 CSS 변수
├── hooks/
│   └── useTheme.ts             # 🪝 테마 훅
└── components/
    ├── Button/                 # 🔘 버튼 컴포넌트
    │   ├── Button.tsx
    │   ├── Button.css
    │   └── index.ts
    ├── Input/                  # 📝 인풋 컴포넌트
    │   ├── Input.tsx
    │   ├── Input.css
    │   └── index.ts
    ├── Select/                 # 🔽 셀렉트 컴포넌트
    │   ├── Select.tsx
    │   ├── Select.css
    │   └── index.ts
    ├── Textarea/               # 📄 텍스트영역 컴포넌트
    │   ├── Textarea.tsx
    │   ├── Textarea.css
    │   └── index.ts
    ├── Checkbox/               # ☑️ 체크박스 컴포넌트
    │   ├── Checkbox.tsx
    │   ├── Checkbox.css
    │   └── index.ts
    ├── Radio/                  # 🔘 라디오 버튼 컴포넌트
    │   ├── Radio.tsx
    │   ├── Radio.css
    │   └── index.ts
    ├── RadioGroup/             # 🔘 라디오 그룹 컴포넌트
    │   ├── RadioGroup.tsx
    │   ├── RadioGroup.css
    │   └── index.ts
    ├── Toggle/                 # 🔄 토글 스위치 컴포넌트
    │   ├── Toggle.tsx
    │   ├── Toggle.css
    │   └── index.ts
    ├── Card/                   # 🃏 카드 컴포넌트
    │   ├── Card.tsx
    │   ├── Card.css
    │   └── index.ts
    ├── GNB/                    # 🧭 GNB 컴포넌트
    │   ├── GNB.tsx
    │   ├── GNB.css
    │   └── index.ts
    ├── Footer/                 # 📄 Footer 컴포넌트
    │   ├── Footer.tsx
    │   ├── Footer.css
    │   └── index.ts
    ├── ColorPalette.tsx        # 🎨 컬러 시각화
    ├── TypographyShowcase.tsx  # ✍️ 타이포그래피 시각화
    ├── ShadowShowcase.tsx      # 🌑 섀도우 시각화
    ├── ButtonShowcase.tsx      # 🔘 버튼 시각화
    ├── InputShowcase.tsx       # 📝 인풋 시각화
    ├── SelectShowcase.tsx      # 🔽 셀렉트 시각화
    ├── TextareaShowcase.tsx    # 📄 텍스트영역 시각화
    ├── CheckboxShowcase.tsx    # ☑️ 체크박스 시각화
    ├── RadioShowcase.tsx       # 🔘 라디오 시각화
    ├── ToggleShowcase.tsx      # 🔄 토글 시각화
    ├── CardShowcase.tsx        # 🃏 카드 시각화
    ├── GNBShowcase.tsx         # 🧭 GNB 시각화
    └── FooterShowcase.tsx      # 📄 Footer 시각화

scripts/
├── generate-tokens.ts          # 🔄 토큰 변환 스크립트
└── validate-tokens.ts          # ✅ 토큰 검증 스크립트

public/
└── fonts.css                   # 📝 폰트 로드
```

### 🎯 스키마 시스템

디자인 시스템의 모든 토큰은 `design-tokens.json`에서 중앙 관리됩니다:

- **단일 소스**: 모든 디자인 토큰을 JSON으로 관리
- **타입 안전**: TypeScript 타입 자동 생성
- **플랫폼 변환**: SCSS, Tailwind, iOS, Android 형식으로 자동 변환
- **검증**: 자동 유효성 검사

자세한 내용은 [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md)를 참고하세요.

## 타이포그래피 시스템

### 폰트 패밀리
**Pretendard Variable** - 한글과 영문 모두에서 뛰어난 가독성을 제공하는 Variable Font

- Variable Font 기술 적용 (45-920 굵기 범위)
- 한글 최적화
- 오픈소스 라이선스

### Headings (제목)

| 스타일 | 크기 | 굵기 | Line Height |
|--------|------|------|-------------|
| H1 | 32px | Heavy (900) | 1.4 |
| H2 | 24px | Heavy (900) | 1.4 |
| H3 | 20px | Heavy (900) | 1.4 |
| H4 | 16px | Heavy (900) | 1.4 |
| H5 | 14px | Heavy (900) | 1.4 |
| H6 | 12px | Heavy (900) | 1.4 |

### UI Content (UI 콘텐츠)

| 스타일 | 크기 | 굵기 | Line Height |
|--------|------|------|-------------|
| Main Content | 16px | Regular (400) | 1.4 |
| Main Content Bold | 16px | Bold (700) | 1.4 |
| Sub Content | 14px | Regular (400) | 1.4 |
| Sub Content Bold | 14px | Bold (700) | 1.4 |
| Tiny Content | 12px | Regular (400) | 1.4 |
| Tiny Content Bold | 12px | Bold (700) | 1.4 |

### Body / Paragraph (본문)

| 스타일 | 크기 | 굵기 | Line Height |
|--------|------|------|-------------|
| Paragraph | 16px | Regular (400) | 1.6 |
| Paragraph Bold | 16px | Bold (700) | 1.6 |
| Link | 16px | Regular (400) | 1.6 (underline) |

## Footer 시스템

### Footer 특징
- Background: #FFFFFF
- Border Top: 1px solid #EAEAEA
- 3-4개 섹션 구성
- 링크 목록 (ul/li 구조)
- 앱 다운로드 버튼
- Go to Top 버튼
- Copyright 정보
- 반응형 디자인

### Footer 구성 요소
- **Sections**: 링크 그룹 (제목 + 링크 리스트)
- **App Download**: App Store, Google Play 버튼
- **Copyright**: 저작권 텍스트
- **Go to Top**: 상단 이동 버튼

## GNB (Global Navigation Bar) 시스템

### GNB 특징
- Height: 52px
- Background: #FFFFFF
- Border Bottom: 1px solid #EAEAEA
- Menu Items: 텍스트 형태 (ul/li 구조)
- Active State: 핑크색 텍스트 + 하단 언더라인 (#FF2773)
- Font: Bold 14px (#2B1E70)
- 반응형 디자인 지원
- 로고, 메뉴, 사용자 정보 표시

### GNB 구성 요소
- **Logo**: 브랜드 로고 (36x36px)
- **Menu Items**: 네비게이션 메뉴 아이템 (ul/li)
- **User Menu**: 사용자 이름 + 옵션 아이콘

## 카드 시스템

### Card Variants (변형)
- **Inline**: 테두리 카드 (border: 1px solid #EAEAEA)
- **Elevated Level 1**: 섀도우 레벨 1 (shadow: 0px 2px 10px rgba(25,1,52,0.12))
- **Elevated Level 2**: 섀도우 레벨 2 (shadow: 0px 4px 10px rgba(25,1,52,0.16))
- **Selected**: 선택된 카드 (border: 3px solid #FF2773)

### Card 특징
- Border Radius: 24px
- Background: #FFFFFF
- 패딩 옵션 (none, small, medium, large)
- 클릭/호버 가능
- 다양한 콘텐츠 레이아웃 지원
- 전체 너비 옵션
- 선택 가능한 카드

## 토글 시스템

### Toggle States (상태)
- **OFF**: 기본 상태 (background: #685879, 원은 왼쪽)
- **Hover**: 마우스 오버 (약간 어두워짐)
- **ON (Active)**: 활성 상태 (background: #FF2773, 원은 오른쪽)
- **Disabled OFF**: 비활성화 + OFF (background: #B3ABBC)
- **Disabled ON**: 비활성화 + ON (background: #B3ABBC)

### Toggle 특징
- Sizes: Small (44x24px), Medium (54x28px), Large (64x32px)
- Border Radius: 24px (캡슐 형태)
- ON/OFF 텍스트 표시
- 레이블 위치 설정 (좌/우)
- 부드러운 애니메이션 전환
- 키보드 네비게이션 지원
- 설정 토글에 최적화

## 라디오 버튼 시스템

### Radio States (상태)
- **Normal**: 기본 상태 (border: 1px solid #B3ABBC, background: #FFFFFF)
- **Hover**: 마우스 오버 (border: 1px solid #685879)
- **Selected**: 선택 상태 (border: 6px solid #FF2773, 내부 원)
- **Disabled**: 비활성화 (background: #EAEAEA)
- **Disabled Selected**: 비활성화 + 선택 (background: #EAEAEA, border: 6px #B3ABBC)

### Radio 특징
- Size: 20x20px
- Border Radius: 50% (완전히 둥근 형태)
- 레이블 지원
- 에러 메시지 표시
- RadioGroup 컴포넌트로 그룹 관리
- 가로/세로 방향 지원
- 키보드 네비게이션 지원
- 애니메이션 효과

## 체크박스 시스템

### Checkbox States (상태)
- **Normal**: 기본 상태 (border: 1px solid #B3ABBC, background: #FFFFFF)
- **Hover**: 마우스 오버 (border: 1px solid #685879)
- **Checked**: 선택 상태 (background: #FF2773, 흰색 체크 아이콘)
- **Indeterminate**: 부분 선택 (background: #FF2773, 흰색 마이너스 아이콘)
- **Disabled**: 비활성화 (background: #EAEAEA)
- **Disabled Checked**: 비활성화 + 선택 (background: #EAEAEA, #DEDEDE 체크)
- **Disabled Indeterminate**: 비활성화 + 부분선택 (background: #EAEAEA, #DEDEDE 마이너스)

### Checkbox 특징
- Size: 20x20px
- Border Radius: 4px
- 레이블 지원
- 에러 메시지 표시
- Indeterminate 상태 지원 (Select All 패턴)
- 키보드 네비게이션 지원
- 애니메이션 효과

## 텍스트영역 시스템

### Textarea States (상태)
- **Normal**: 기본 상태 (border: 1px solid #B3ABBC)
- **Hover**: 마우스 오버 (border: 1px solid #685879)
- **Active/Focused**: 포커스 상태 (border: 2px solid #685879)
- **Error**: 에러 상태 (border: #EE7D52 + 에러 아이콘)
- **Success**: 성공 상태 (border: #5CC689 + 체크 아이콘)
- **Disabled**: 비활성화 (background: #EAEAEA)

### Textarea 특징
- Border Radius: 24px
- Min Height: 150px
- Padding: 16px
- Font Size: 16px
- 레이블 지원
- 에러/성공 메시지 표시
- 문자 수 카운터
- 리사이즈 옵션 (none, vertical, horizontal, both)
- 전체 너비 옵션
- 스크롤바 스타일링

## 셀렉트 시스템

### Select States (상태)
- **Normal**: 기본 상태 (border: 1px solid #B3ABBC)
- **Hover**: 마우스 오버 (border: 1px solid #685879)
- **Active/Open**: 열린 상태 (border: 2px solid #685879)
- **Disabled**: 비활성화 (background: #EAEAEA)

### Select 특징
- Border Radius: 24px
- Height: 38px
- Padding: 8px 16px
- Font Size: 16px
- 드롭다운 아이콘 (chevron)
- 키보드 네비게이션 지원
- 레이블 지원
- 에러 메시지 표시
- 비활성화 옵션 지원
- 스크롤 가능한 드롭다운
- 전체 너비 옵션

## 인풋 시스템

### Input States (상태)
- **Normal**: 기본 상태 (border: 1px solid #B3ABBC)
- **Hover**: 마우스 오버 (border: 1px solid #685879)
- **Active/Focused**: 포커스 상태 (border: 2px solid #685879)
- **Error**: 에러 상태 (border: #EE7D52 + 에러 아이콘)
- **Success**: 성공 상태 (border: #5CC689 + 체크 아이콘)
- **Disabled**: 비활성화 (background: #EAEAEA)

### Input Types (타입)
- **Text**: 일반 텍스트 입력
- **Password**: 비밀번호 (표시/숨김 토글)
- **Email**: 이메일 주소
- **Search**: 검색 필드 (검색 아이콘)
- **Date**: 날짜 선택 (달력 아이콘)
- **Number**: 숫자 입력
- **Tel**: 전화번호
- **URL**: 웹 주소

### Input 특징
- Border Radius: 24px
- Height: 38px
- Padding: 8px 16px
- Font Size: 16px
- 레이블 지원
- 에러/성공 메시지 표시
- 아이콘 지원 (우측)
- 전체 너비 옵션

## 버튼 시스템

### 버튼 Variants (변형)

#### Primary 버튼
- **Default**: 브랜드 primary 배경 (#FF2773)
- **Outline**: 흰 배경 + primary 테두리
- **Minimal**: 투명 배경 + primary 텍스트

#### Secondary 버튼
- **Default**: 브랜드 secondary 배경 (#2B1E70)
- **Outline**: 흰 배경 + secondary 테두리
- **Minimal**: 투명 배경 + secondary 텍스트

### 버튼 States (상태)
- **Default**: 기본 상태
- **Hover**: 마우스 오버 시 (Primary Light/Secondary Light)
- **Active**: 클릭 시
- **Loading**: 로딩 스피너 표시
- **Success**: 성공 상태 (#5CC689)
- **Error**: 에러 상태 (#EE7D52)
- **Disabled**: 비활성화 상태

### 버튼 Sizes (크기)
- **Small**: 32px 높이
- **Medium**: 36px 높이 (기본)
- **Large**: 44px 높이

### 버튼 특징
- Border Radius: 24px (완전히 둥근 형태)
- Padding: 8px 16px (Medium 기준)
- Font: 14px Bold
- 아이콘 지원
- 전체 너비 옵션

## 섀도우 시스템

### Bottom Shadows (하단 그림자)
- **Bottom 1**: `0px 2px 10px 0px rgba(25, 1, 52, 0.12)` - 일반 카드, 버튼
- **Bottom 2**: `0px 4px 10px 0px rgba(25, 1, 52, 0.16)` - 플로팅 요소, 모달

### Top Shadows (상단 그림자)
- **Top 1**: `0px -2px 10px 0px rgba(25, 1, 52, 0.12)` - 고정 푸터
- **Top 2**: `0px -4px 10px 0px rgba(25, 1, 52, 0.16)` - 드롭업 메뉴

### Border Shadows (테두리 그림자)
- **Border Bottom**: `inset 0px -1px 0px 0px #EAEAEA` - 하단 테두리 (리스트 구분선)
- **Border Top**: `inset 0px 1px 0px 0px #EAEAEA` - 상단 테두리 (섹션 구분선)

## 컬러 시스템

### Brand Colors (브랜드 컬러)
- **Primary**: `#FF2773` - 메인 브랜드 핑크
- **Primary Light**: `#FF4D95` - 밝은 핑크
- **Secondary**: `#2B1E70` - 다크 퍼플
- **Secondary Light**: `#252D9B` - 블루

### UI Text Colors (텍스트 컬러)
- **Primary**: `#190134` - 기본 텍스트
- **Secondary**: `#685879` - 보조 텍스트
- **Tertiary**: `#B3ABBC` - 3차 텍스트
- **Success**: `#5CC689` - 성공 메시지
- **Error**: `#EE7D52` - 에러 메시지
- **White**: `#FFFFFF` - 흰색 텍스트
- **Link**: `#252D9B` - 링크

### UI Element Colors (UI 요소 컬러)
- **Primary**: `#FFFFFF` - 기본 배경
- **Secondary**: `#685879` - 보조 요소
- **Tertiary**: `#B3ABBC` - 3차 요소
- **Success**: `#5CC689` - 성공 상태
- **Error**: `#EE7D52` - 에러 상태
- **Neutral**: `#EAEAEA` - 중립 요소
- **Overlay**: `rgba(43, 30, 112, 0.8)` - 오버레이

## 사용 방법

### 1. TypeScript에서 사용

```typescript
import { colors } from './styles/colors';
import { theme } from './styles/theme';

// 컬러 직접 사용
const brandColor = colors.brand.primary; // '#FF2773'

// 타이포그래피 사용
const headingSize = theme.typography.fontSize.h1; // '32px'
const primaryFont = theme.typography.fontFamily.primary;
```

### 2. CSS 변수로 사용

```css
.my-component {
  /* 컬러 */
  color: var(--color-brand-primary);
  background-color: var(--color-element-neutral);
  
  /* 타이포그래피 */
  font-family: var(--font-family-primary);
  font-size: var(--font-size-h2);
  font-weight: var(--font-weight-heavy);
  line-height: var(--line-height-tight);
}
```

### 3. HTML 시맨틱 태그 사용

```tsx
const MyComponent = () => {
  return (
    <div>
      <h1>이것은 Heading 1 입니다</h1>
      <h2>이것은 Heading 2 입니다</h2>
      <p>이것은 본문 텍스트입니다.</p>
      <a href="#">링크 텍스트</a>
    </div>
  );
};
```

### 6. 섀도우 사용

```tsx
// TypeScript에서
import { theme } from './styles/theme';

const Card = () => (
  <div style={{ boxShadow: theme.shadows.bottom1 }}>
    카드 콘텐츠
  </div>
);

// CSS에서
.card {
  box-shadow: var(--shadow-bottom-1);
}

.card:hover {
  box-shadow: var(--shadow-bottom-2);
}
```

### 7. 버튼 컴포넌트 사용

```tsx
import { Button } from './components/Button';

// 기본 사용
<Button variant="primary" buttonType="default">
  확인
</Button>

<Button variant="secondary" buttonType="outline">
  취소
</Button>

// 아이콘과 함께
<Button 
  variant="primary" 
  icon={<IconPlus />}
>
  새로 만들기
</Button>

// 상태와 함께
<Button 
  variant="primary" 
  state="loading"
>
  처리중...
</Button>

<Button 
  variant="primary" 
  disabled
>
  비활성화
</Button>

// 크기 변경
<Button variant="primary" size="large">
  큰 버튼
</Button>

// 전체 너비
<Button variant="primary" fullWidth>
  전체 너비 버튼
</Button>
```

### 8. 인풋 컴포넌트 사용

```tsx
import { Input } from './components/Input';

// 기본 사용
<Input placeholder="텍스트 입력" />

// 레이블과 함께
<Input 
  label="이메일"
  type="email"
  placeholder="email@example.com"
/>

// 상태와 메시지
<Input 
  state="error"
  errorMessage="올바른 값을 입력하세요"
/>

<Input 
  state="success"
  successMessage="입력이 완료되었습니다"
/>

// 비밀번호 (표시/숨김 토글)
<Input 
  type="password"
  showPasswordToggle
  placeholder="비밀번호"
/>

// 검색 필드
<Input 
  type="search"
  placeholder="검색..."
/>

// 제어 컴포넌트
const [value, setValue] = useState('');

<Input 
  value={value}
  onChange={(e) => setValue(e.target.value)}
  placeholder="제어 컴포넌트"
/>

// 전체 너비
<Input fullWidth />
```

### 9. 셀렉트 컴포넌트 사용

```tsx
import { Select } from './components/Select';

// 옵션 정의
const options = [
  { value: 'kr', label: '대한민국' },
  { value: 'us', label: '미국' },
  { value: 'jp', label: '일본' },
];

// 기본 사용
<Select 
  options={options}
  placeholder="선택하세요"
/>

// 레이블과 함께
<Select 
  label="국가"
  options={options}
  placeholder="국가를 선택하세요"
/>

// 제어 컴포넌트
const [value, setValue] = useState('');

<Select 
  options={options}
  value={value}
  onChange={(e) => setValue(e.target.value)}
/>

// 에러 상태
<Select 
  options={options}
  error
  errorMessage="필수 항목입니다"
/>

// 비활성화된 옵션
const options = [
  { value: '1', label: '옵션 1' },
  { value: '2', label: '옵션 2', disabled: true },
  { value: '3', label: '옵션 3' },
];

<Select 
  options={options}
  placeholder="선택하세요"
/>

// 전체 너비
<Select options={options} fullWidth />
```

### 10. 텍스트영역 컴포넌트 사용

```tsx
import { Textarea } from './components/Textarea';

// 기본 사용
<Textarea placeholder="텍스트 입력" />

// 레이블과 함께
<Textarea 
  label="설명"
  placeholder="설명을 입력하세요"
/>

// 상태와 메시지
<Textarea 
  state="error"
  errorMessage="올바른 값을 입력하세요"
/>

<Textarea 
  state="success"
  successMessage="입력이 완료되었습니다"
/>

// 문자 수 제한
<Textarea 
  maxLength={200}
  showCharCount
  placeholder="최대 200자"
/>

// 제어 컴포넌트
const [value, setValue] = useState('');

<Textarea 
  value={value}
  onChange={(e) => setValue(e.target.value)}
  placeholder="제어 컴포넌트"
/>

// 리사이즈 옵션
<Textarea resize="none" />        // 리사이즈 불가
<Textarea resize="vertical" />    // 세로만
<Textarea resize="horizontal" />  // 가로만
<Textarea resize="both" />        // 자유 리사이즈

// 크기 지정
<Textarea rows={4} />
<Textarea rows={8} />

// 전체 너비
<Textarea fullWidth />
```

### 11. 체크박스 컴포넌트 사용

```tsx
import { Checkbox } from './components/Checkbox';

// 기본 사용
<Checkbox label="동의합니다" />

// 제어 컴포넌트
const [checked, setChecked] = useState(false);

<Checkbox 
  label="옵션"
  checked={checked}
  onChange={(e) => setChecked(e.target.checked)}
/>

// Indeterminate (부분 선택)
<Checkbox 
  label="전체 선택"
  indeterminate
  checked
/>

// 에러 상태
<Checkbox 
  label="필수 항목"
  error
  errorMessage="필수 항목입니다"
/>

// 비활성화
<Checkbox label="비활성화" disabled />
<Checkbox label="비활성화 + 선택" checked disabled />

// Select All 패턴
const [selectAll, setSelectAll] = useState(false);
const [items, setItems] = useState([false, false, false]);

const handleSelectAll = (e) => {
  const checked = e.target.checked;
  setSelectAll(checked);
  setItems(items.map(() => checked));
};

const isIndeterminate = 
  items.some(item => item) && 
  !items.every(item => item);

<Checkbox 
  label="전체 선택"
  checked={selectAll}
  indeterminate={isIndeterminate}
  onChange={handleSelectAll}
/>
```

### 12. 라디오 버튼 컴포넌트 사용

```tsx
import { Radio } from './components/Radio';
import { RadioGroup } from './components/RadioGroup';

// 기본 Radio 사용
<Radio 
  label="옵션 1"
  name="group"
  value="option1"
/>

// 제어 컴포넌트
const [value, setValue] = useState('');

<Radio 
  label="옵션 1"
  name="controlled"
  value="option1"
  checked={value === 'option1'}
  onChange={(e) => setValue(e.target.value)}
/>

// RadioGroup 사용
const options = [
  { label: '옵션 1', value: '1' },
  { label: '옵션 2', value: '2' },
  { label: '옵션 3', value: '3' },
];

<RadioGroup 
  name="group"
  label="선택하세요"
  options={options}
  value={selectedValue}
  onChange={setSelectedValue}
/>

// 가로 방향
<RadioGroup 
  name="horizontal"
  options={options}
  direction="horizontal"
/>

// 비활성화 옵션
const options = [
  { label: '사용 가능', value: '1' },
  { label: '사용 불가', value: '2', disabled: true },
];

<RadioGroup 
  name="disabled-options"
  options={options}
/>

// 에러 상태
<RadioGroup 
  name="validation"
  label="필수 선택"
  options={options}
  error
  errorMessage="필수 항목입니다"
/>
```

### 13. 토글 스위치 컴포넌트 사용

```tsx
import { Toggle } from './components/Toggle';

// 기본 사용
<Toggle />

<Toggle label="알림 받기" />

// 제어 컴포넌트
const [checked, setChecked] = useState(false);

<Toggle 
  label="다크 모드"
  checked={checked}
  onChange={(e) => setChecked(e.target.checked)}
/>

// 크기 변경
<Toggle size="small" label="작은 크기" />
<Toggle size="medium" label="중간 크기" />
<Toggle size="large" label="큰 크기" />

// 레이블 위치
<Toggle label="설정" labelPosition="left" />
<Toggle label="설정" labelPosition="right" />

// 텍스트 옵션
<Toggle label="설정" showText={false} />  // 텍스트 숨김
<Toggle label="설정" onText="예" offText="아니오" />  // 커스텀 텍스트

// 비활성화
<Toggle label="비활성화" disabled />
<Toggle label="비활성화 + ON" checked disabled />

// 실전 예제
<Toggle 
  label="자동 저장"
  size="large"
  checked={autoSave}
  onChange={(e) => setAutoSave(e.target.checked)}
/>
```

### 14. 카드 컴포넌트 사용

```tsx
import { Card } from './components/Card';

// 기본 사용 (Elevated)
<Card>
  <h3>카드 제목</h3>
  <p>카드 내용</p>
</Card>

// Inline (테두리)
<Card variant="inline">내용</Card>

// Elevated (그림자)
<Card variant="elevated" elevation={1}>내용</Card>
<Card variant="elevated" elevation={2}>내용</Card>

// Selected (선택됨)
<Card variant="selected">내용</Card>

// 패딩 옵션
<Card padding="none">패딩 없음</Card>
<Card padding="small">작은 패딩</Card>
<Card padding="medium">중간 패딩</Card>
<Card padding="large">큰 패딩</Card>

// 클릭 가능
<Card clickable onClick={handleClick}>
  클릭 가능한 카드
</Card>

// 호버 효과
<Card hoverable>호버 효과 카드</Card>

// 선택 가능한 카드
<Card 
  variant={selected ? "selected" : "elevated"}
  clickable
  onClick={() => setSelected(!selected)}
>
  선택 가능한 카드
</Card>

// 전체 너비
<Card fullWidth>전체 너비 카드</Card>
```

### 15. GNB (Global Navigation Bar) 사용

```tsx
import { GNB } from './components/GNB';

// 기본 사용
const menuItems = [
  { id: 'dashboard', label: 'Dashboard', active: true },
  { id: 'earnings', label: 'Earnings' },
  { id: 'rides', label: 'Rides' },
  { id: 'employees', label: 'Employees' },
  { id: 'vehicles', label: 'Vehicles' },
  { id: 'bank-transfers', label: 'Bank Transfers' },
  { id: 'invoices', label: 'Invoices' },
];

<GNB
  onLogoClick={() => navigate('/')}
  menuItems={menuItems}
  userName="홍길동"
  onUserMenuClick={() => openUserMenu()}
/>

// 메뉴 클릭 핸들링
const [activeMenu, setActiveMenu] = useState('dashboard');

const menuItems = [
  { 
    id: 'dashboard', 
    label: 'Dashboard', 
    active: activeMenu === 'dashboard',
    onClick: () => {
      setActiveMenu('dashboard');
      navigate('/dashboard');
    }
  },
  // ... 다른 메뉴들
];

<GNB menuItems={menuItems} />

// 커스텀 로고
<GNB
  logo={<img src="/logo.png" alt="Logo" />}
  menuItems={menuItems}
  userName="홍길동"
/>

// 최소 구성
<GNB onLogoClick={() => navigate('/')} />  // 로고만
<GNB menuItems={menuItems} />  // 로고와 메뉴만
```

### 16. Footer 사용

```tsx
import { Footer } from './components/Footer';

// 기본 사용
const sections = [
  {
    id: 'help',
    title: 'Help center',
    links: [
      { id: 'faq', label: 'FAQ', href: '/faq' },
      { id: 'support', label: 'Support', href: '/support' },
    ],
  },
  {
    id: 'company',
    title: 'Company',
    links: [
      { id: 'about', label: 'About', href: '/about' },
      { id: 'contact', label: 'Contact', href: '/contact' },
    ],
  },
];

<Footer
  sections={sections}
  copyright="© 2024 Company Name"
  appStoreUrl="https://apps.apple.com"
  googlePlayUrl="https://play.google.com"
/>

// 클릭 핸들러
const sections = [
  {
    id: 'help',
    title: 'Help',
    links: [
      { 
        id: 'faq', 
        label: 'FAQ',
        onClick: () => navigate('/faq')
      },
    ],
  },
];

<Footer sections={sections} />

// Go to Top 커스터마이징
<Footer
  sections={sections}
  showGoToTop={true}
  onGoToTop={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
/>

// 최소 구성
<Footer
  sections={sections}
  copyright="© 2024"
  showAppDownload={false}
  showGoToTop={false}
/>
```

### 4. CSS 클래스 사용

```tsx
const MyComponent = () => {
  return (
    <div>
      <p className="ui-main-content">메인 콘텐츠</p>
      <p className="ui-sub-content">서브 콘텐츠</p>
      <p className="paragraph">본문 단락</p>
      <p className="paragraph-bold">굵은 본문</p>
    </div>
  );
};
```

### 5. useTheme 훅 사용

```tsx
import useTheme from './hooks/useTheme';

const MyComponent = () => {
  const theme = useTheme();
  
  return (
    <div style={{ 
      color: theme.colors.text.primary,
      fontSize: theme.typography.fontSize.h3
    }}>
      Themed Component
    </div>
  );
};
```

## 설치 및 실행

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev

# 빌드
npm run build

# 디자인 토큰 검증
npm run tokens:validate

# 디자인 토큰을 다양한 형식으로 변환 (SCSS, Tailwind, iOS, Android)
npm run tokens:generate
```

## 디자인 토큰 스키마

### 구조

모든 디자인 토큰은 `src/design-tokens.json`에서 관리됩니다:

```json
{
  "name": "Flamingo Design System",
  "version": "1.0.0",
  "tokens": {
    "colors": { ... },
    "typography": { ... },
    "spacing": { ... },
    "borderRadius": { ... },
    "shadows": { ... }
  }
}
```

### 스키마 활용

**검증하기:**
```bash
npm run tokens:validate
```

**다른 플랫폼으로 변환:**
```bash
npm run tokens:generate
```

생성되는 파일:
- `dist/tokens/tokens.scss` - SCSS 변수
- `dist/tokens/tailwind.config.js` - Tailwind CSS 설정
- `dist/tokens/FlamingoDesignSystem.swift` - iOS Swift
- `dist/tokens/colors.xml` - Android XML

자세한 내용은 [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md)를 참고하세요.

## 디자인 시스템 참고

원본 Figma 디자인: [Flamingo Design System](https://www.figma.com/design/Wws6CEjdj6xjjfN039eZuT/%F0%9F%A6%A9-Flamingo-Design-System--Community-)

## 기술 스택

- React 18
- TypeScript
- Vite
- CSS Custom Properties
- Pretendard Variable Font

## 라이선스

Community Design System
