/**
 * Flamingo Design System - Input Showcase Component
 * 입력 필드 컴포넌트를 시각적으로 보여주는 컴포넌트
 */

import { useState } from 'react';
import { Input } from './Input';
import './InputShowcase.css';

export const InputShowcase = () => {
  const [value, setValue] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="input-showcase">
      <h1>Input</h1>
      <p className="subtitle">입력 필드 컴포넌트 시스템</p>

      <section className="input-section">
        <h2>Types (타입)</h2>
        <div className="input-grid">
          <div className="input-demo">
            <Input placeholder="Normal" />
            <p className="input-demo-label">Normal</p>
          </div>
          <div className="input-demo">
            <Input placeholder="Hover (마우스 올려보세요)" className="hover-demo" />
            <p className="input-demo-label">Hover</p>
          </div>
          <div className="input-demo">
            <Input placeholder="Active" autoFocus />
            <p className="input-demo-label">Active (Focused)</p>
          </div>
        </div>
      </section>

      <section className="input-section">
        <h2>States (상태)</h2>
        <div className="input-grid">
          <div className="input-demo">
            <Input 
              placeholder="Error" 
              state="error"
              errorMessage="입력값이 올바르지 않습니다"
            />
            <p className="input-demo-label">Error</p>
          </div>
          <div className="input-demo">
            <Input 
              placeholder="Success" 
              state="success"
              successMessage="입력이 완료되었습니다"
            />
            <p className="input-demo-label">Success</p>
          </div>
          <div className="input-demo">
            <Input 
              placeholder="Disable" 
              disabled
            />
            <p className="input-demo-label">Disabled</p>
          </div>
        </div>
      </section>

      <section className="input-section">
        <h2>Special Types (특수 타입)</h2>
        <div className="input-grid">
          <div className="input-demo">
            <Input 
              type="password"
              placeholder="Password"
              showPasswordToggle
            />
            <p className="input-demo-label">Password (토글 가능)</p>
          </div>
          <div className="input-demo">
            <Input 
              type="date"
              defaultValue="1991-12-02"
            />
            <p className="input-demo-label">Date Picker</p>
          </div>
          <div className="input-demo">
            <Input 
              type="search"
              placeholder="Search..."
            />
            <p className="input-demo-label">Search Field</p>
          </div>
        </div>
      </section>

      <section className="input-section">
        <h2>With Label (레이블과 함께)</h2>
        <div className="input-grid">
          <div className="input-demo">
            <Input 
              label="이름"
              placeholder="이름을 입력하세요"
            />
          </div>
          <div className="input-demo">
            <Input 
              label="이메일"
              type="email"
              placeholder="example@email.com"
            />
          </div>
          <div className="input-demo">
            <Input 
              label="비밀번호"
              type="password"
              showPasswordToggle
              placeholder="비밀번호를 입력하세요"
            />
          </div>
        </div>
      </section>

      <section className="input-section">
        <h2>사용 예시</h2>
        
        <div className="examples-container">
          <div className="example-box">
            <h3>로그인 폼</h3>
            <div className="example-form">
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
                placeholder="비밀번호를 입력하세요"
                showPasswordToggle
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                fullWidth
              />
            </div>
          </div>

          <div className="example-box">
            <h3>검색</h3>
            <Input 
              type="search"
              placeholder="검색어를 입력하세요..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              fullWidth
            />
            {searchQuery && (
              <p className="search-result">검색어: "{searchQuery}"</p>
            )}
          </div>

          <div className="example-box">
            <h3>유효성 검사</h3>
            <Input 
              label="사용자명"
              placeholder="사용자명 입력"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              state={value.length > 0 && value.length < 3 ? 'error' : 
                     value.length >= 3 ? 'success' : undefined}
              errorMessage={value.length > 0 && value.length < 3 ? '최소 3자 이상 입력해주세요' : undefined}
              successMessage={value.length >= 3 ? '사용 가능한 사용자명입니다' : undefined}
              fullWidth
            />
          </div>
        </div>
      </section>

      <section className="input-section">
        <h2>다양한 Input Types</h2>
        <div className="input-grid">
          <div className="input-demo">
            <Input 
              label="텍스트"
              type="text"
              placeholder="텍스트 입력"
              fullWidth
            />
          </div>
          <div className="input-demo">
            <Input 
              label="이메일"
              type="email"
              placeholder="email@example.com"
              fullWidth
            />
          </div>
          <div className="input-demo">
            <Input 
              label="전화번호"
              type="tel"
              placeholder="010-1234-5678"
              fullWidth
            />
          </div>
          <div className="input-demo">
            <Input 
              label="숫자"
              type="number"
              placeholder="숫자 입력"
              fullWidth
            />
          </div>
          <div className="input-demo">
            <Input 
              label="URL"
              type="url"
              placeholder="https://example.com"
              fullWidth
            />
          </div>
          <div className="input-demo">
            <Input 
              label="날짜"
              type="date"
              fullWidth
            />
          </div>
        </div>
      </section>

      <section className="input-section">
        <h2>코드 사용법</h2>
        <div className="code-examples">
          <div className="code-example">
            <h4>기본 사용</h4>
            <pre>
{`import { Input } from './components/Input';

<Input 
  placeholder="텍스트 입력" 
/>

<Input 
  label="이름"
  placeholder="이름을 입력하세요"
/>`}
            </pre>
          </div>

          <div className="code-example">
            <h4>상태와 메시지</h4>
            <pre>
{`<Input 
  state="error"
  errorMessage="올바른 값을 입력하세요"
/>

<Input 
  state="success"
  successMessage="입력이 완료되었습니다"
/>`}
            </pre>
          </div>

          <div className="code-example">
            <h4>특수 타입</h4>
            <pre>
{`<Input 
  type="password"
  showPasswordToggle
  placeholder="비밀번호"
/>

<Input 
  type="search"
  placeholder="검색..."
/>

<Input 
  type="date"
/>`}
            </pre>
          </div>

          <div className="code-example">
            <h4>제어 컴포넌트</h4>
            <pre>
{`const [value, setValue] = useState('');

<Input 
  value={value}
  onChange={(e) => setValue(e.target.value)}
  placeholder="제어 컴포넌트"
/>`}
            </pre>
          </div>
        </div>
      </section>
    </div>
  );
};

export default InputShowcase;

