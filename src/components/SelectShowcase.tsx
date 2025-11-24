/**
 * Flamingo Design System - Select Showcase Component
 * 선택 필드 컴포넌트를 시각적으로 보여주는 컴포넌트
 */

import { useState } from 'react';
import { Select, type SelectOption } from './Select';
import './SelectShowcase.css';

const countryOptions: SelectOption[] = [
  { value: 'kr', label: '대한민국' },
  { value: 'us', label: '미국' },
  { value: 'jp', label: '일본' },
  { value: 'cn', label: '중국' },
  { value: 'uk', label: '영국' },
  { value: 'fr', label: '프랑스' },
  { value: 'de', label: '독일' },
];

const fruitOptions: SelectOption[] = [
  { value: 'apple', label: '사과' },
  { value: 'banana', label: '바나나' },
  { value: 'orange', label: '오렌지' },
  { value: 'grape', label: '포도' },
  { value: 'strawberry', label: '딸기' },
  { value: 'watermelon', label: '수박' },
];

const roleOptions: SelectOption[] = [
  { value: 'admin', label: '관리자' },
  { value: 'user', label: '일반 사용자' },
  { value: 'guest', label: '게스트' },
  { value: 'moderator', label: '운영자' },
];

const priorityOptions: SelectOption[] = [
  { value: 'high', label: '높음' },
  { value: 'medium', label: '보통' },
  { value: 'low', label: '낮음' },
];

export const SelectShowcase = () => {
  const [country, setCountry] = useState('');
  const [fruit, setFruit] = useState('');
  const [role, setRole] = useState('');
  const [priority, setPriority] = useState('');

  return (
    <div className="select-showcase">
      <h1>Select</h1>
      <p className="subtitle">선택 필드 컴포넌트 시스템</p>

      <section className="select-section">
        <h2>States (상태)</h2>
        <div className="select-grid">
          <div className="select-demo">
            <Select options={countryOptions} placeholder="Normal" />
            <p className="select-demo-label">Normal</p>
          </div>
          <div className="select-demo">
            <Select options={countryOptions} placeholder="Hover (마우스 올려보세요)" className="hover-demo" />
            <p className="select-demo-label">Hover</p>
          </div>
          <div className="select-demo">
            <Select options={countryOptions} placeholder="Active (클릭해보세요)" />
            <p className="select-demo-label">Active</p>
          </div>
          <div className="select-demo">
            <Select options={countryOptions} placeholder="Disable" disabled />
            <p className="select-demo-label">Disabled</p>
          </div>
        </div>
      </section>

      <section className="select-section">
        <h2>With Label (레이블과 함께)</h2>
        <div className="select-grid">
          <div className="select-demo">
            <Select 
              label="국가"
              options={countryOptions}
              placeholder="국가를 선택하세요"
            />
          </div>
          <div className="select-demo">
            <Select 
              label="좋아하는 과일"
              options={fruitOptions}
              placeholder="과일을 선택하세요"
            />
          </div>
          <div className="select-demo">
            <Select 
              label="사용자 역할"
              options={roleOptions}
              placeholder="역할을 선택하세요"
            />
          </div>
        </div>
      </section>

      <section className="select-section">
        <h2>사용 예시</h2>
        
        <div className="examples-container">
          <div className="example-box">
            <h3>폼 입력</h3>
            <div className="example-form">
              <Select 
                label="국가"
                options={countryOptions}
                placeholder="국가를 선택하세요"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                fullWidth
              />
              <Select 
                label="좋아하는 과일"
                options={fruitOptions}
                placeholder="과일을 선택하세요"
                value={fruit}
                onChange={(e) => setFruit(e.target.value)}
                fullWidth
              />
              {country && fruit && (
                <div className="form-result">
                  <p>선택한 국가: {countryOptions.find(c => c.value === country)?.label}</p>
                  <p>선택한 과일: {fruitOptions.find(f => f.value === fruit)?.label}</p>
                </div>
              )}
            </div>
          </div>

          <div className="example-box">
            <h3>필터링</h3>
            <div className="example-filter">
              <Select 
                label="역할 필터"
                options={roleOptions}
                placeholder="역할 선택"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                fullWidth
              />
              <Select 
                label="우선순위 필터"
                options={priorityOptions}
                placeholder="우선순위 선택"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                fullWidth
              />
              {(role || priority) && (
                <div className="filter-result">
                  <p><strong>활성 필터:</strong></p>
                  {role && <p>역할: {roleOptions.find(r => r.value === role)?.label}</p>}
                  {priority && <p>우선순위: {priorityOptions.find(p => p.value === priority)?.label}</p>}
                </div>
              )}
            </div>
          </div>

          <div className="example-box">
            <h3>비활성화된 옵션</h3>
            <Select 
              label="옵션 선택"
              options={[
                { value: 'option1', label: '옵션 1' },
                { value: 'option2', label: '옵션 2 (비활성)', disabled: true },
                { value: 'option3', label: '옵션 3' },
                { value: 'option4', label: '옵션 4 (비활성)', disabled: true },
                { value: 'option5', label: '옵션 5' },
              ]}
              placeholder="옵션을 선택하세요"
              fullWidth
            />
            <p className="helper-text">일부 옵션은 비활성화되어 선택할 수 없습니다.</p>
          </div>
        </div>
      </section>

      <section className="select-section">
        <h2>에러 상태</h2>
        <div className="select-grid">
          <div className="select-demo">
            <Select 
              label="필수 선택 항목"
              options={countryOptions}
              placeholder="국가를 선택하세요"
              error
              errorMessage="국가를 선택해주세요"
              fullWidth
            />
          </div>
        </div>
      </section>

      <section className="select-section">
        <h2>긴 옵션 리스트</h2>
        <div className="select-grid">
          <div className="select-demo">
            <Select 
              label="많은 옵션"
              options={Array.from({ length: 20 }, (_, i) => ({
                value: `option-${i + 1}`,
                label: `옵션 ${i + 1}`,
              }))}
              placeholder="스크롤이 가능합니다"
              fullWidth
            />
          </div>
        </div>
      </section>

      <section className="select-section">
        <h2>코드 사용법</h2>
        <div className="code-examples">
          <div className="code-example">
            <h4>기본 사용</h4>
            <pre>
{`import { Select } from './components/Select';

const options = [
  { value: 'kr', label: '대한민국' },
  { value: 'us', label: '미국' },
  { value: 'jp', label: '일본' },
];

<Select 
  options={options}
  placeholder="선택하세요"
/>`}
            </pre>
          </div>

          <div className="code-example">
            <h4>레이블과 함께</h4>
            <pre>
{`<Select 
  label="국가"
  options={countryOptions}
  placeholder="국가를 선택하세요"
/>`}
            </pre>
          </div>

          <div className="code-example">
            <h4>제어 컴포넌트</h4>
            <pre>
{`const [value, setValue] = useState('');

<Select 
  options={options}
  value={value}
  onChange={(e) => setValue(e.target.value)}
/>`}
            </pre>
          </div>

          <div className="code-example">
            <h4>에러 상태</h4>
            <pre>
{`<Select 
  options={options}
  error
  errorMessage="필수 항목입니다"
/>`}
            </pre>
          </div>

          <div className="code-example">
            <h4>비활성화된 옵션</h4>
            <pre>
{`const options = [
  { value: '1', label: '옵션 1' },
  { value: '2', label: '옵션 2', disabled: true },
  { value: '3', label: '옵션 3' },
];`}
            </pre>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SelectShowcase;

