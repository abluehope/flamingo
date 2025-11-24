/**
 * Flamingo Design System - Radio Showcase Component
 * 라디오 버튼 컴포넌트를 시각적으로 보여주는 컴포넌트
 */

import { useState } from 'react';
import { Radio } from './Radio';
import { RadioGroup } from './RadioGroup';
import './RadioShowcase.css';

export const RadioShowcase = () => {
  const [gender, setGender] = useState('');
  const [plan, setPlan] = useState('basic');
  const [notification, setNotification] = useState('email');
  const [size, setSize] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('');

  const planOptions = [
    { label: 'Basic - 무료', value: 'basic' },
    { label: 'Pro - 월 9,900원', value: 'pro' },
    { label: 'Enterprise - 문의', value: 'enterprise' },
  ];

  const notificationOptions = [
    { label: '이메일', value: 'email' },
    { label: 'SMS', value: 'sms' },
    { label: '푸시 알림', value: 'push' },
    { label: '알림 받지 않음', value: 'none' },
  ];

  const sizeOptions = [
    { label: 'Small', value: 'small' },
    { label: 'Medium', value: 'medium' },
    { label: 'Large', value: 'large' },
    { label: 'X-Large', value: 'xlarge' },
  ];

  const paymentOptions = [
    { label: '신용카드', value: 'card' },
    { label: '계좌이체', value: 'bank' },
    { label: '무통장입금 (일시적 사용 불가)', value: 'deposit', disabled: true },
    { label: '페이팔', value: 'paypal' },
  ];

  return (
    <div className="radio-showcase">
      <h1>Radio Buttons</h1>
      <p className="subtitle">라디오 버튼 컴포넌트 시스템</p>

      <section className="radio-section">
        <h2>States (상태)</h2>
        <div className="radio-demo-grid">
          <div className="radio-demo">
            <Radio label="Radio" name="demo-normal" value="normal" />
            <p className="radio-demo-label">Normal</p>
          </div>
          <div className="radio-demo">
            <Radio label="Hover" name="demo-hover" value="hover" className="hover-demo" />
            <p className="radio-demo-label">Hover</p>
          </div>
          <div className="radio-demo">
            <Radio label="Selected" name="demo-selected" value="selected" checked readOnly />
            <p className="radio-demo-label">Selected</p>
          </div>
          <div className="radio-demo">
            <Radio label="Disable" name="demo-disabled" value="disabled" disabled />
            <p className="radio-demo-label">Disabled</p>
          </div>
          <div className="radio-demo">
            <Radio label="Disable Selected" name="demo-disabled-selected" value="disabled-selected" checked disabled />
            <p className="radio-demo-label">Disabled Selected</p>
          </div>
        </div>
      </section>

      <section className="radio-section">
        <h2>Basic Radio (기본 라디오)</h2>
        <div className="radio-examples">
          <div className="radio-example-box">
            <h3>성별 선택</h3>
            <div className="radio-list">
              <Radio
                label="남성"
                name="gender"
                value="male"
                checked={gender === 'male'}
                onChange={(e) => setGender(e.target.value)}
              />
              <Radio
                label="여성"
                name="gender"
                value="female"
                checked={gender === 'female'}
                onChange={(e) => setGender(e.target.value)}
              />
              <Radio
                label="기타"
                name="gender"
                value="other"
                checked={gender === 'other'}
                onChange={(e) => setGender(e.target.value)}
              />
            </div>
            {gender && <p className="selected-value">선택됨: {gender}</p>}
          </div>

          <div className="radio-example-box">
            <h3>레이블 없음</h3>
            <div className="radio-list-horizontal">
              <Radio name="no-label" value="1" />
              <Radio name="no-label" value="2" />
              <Radio name="no-label" value="3" checked readOnly />
              <Radio name="no-label" value="4" disabled />
            </div>
          </div>
        </div>
      </section>

      <section className="radio-section">
        <h2>RadioGroup (라디오 그룹)</h2>
        
        <div className="radio-examples">
          <div className="radio-example-box">
            <h3>요금제 선택</h3>
            <RadioGroup
              name="plan"
              label="요금제를 선택하세요"
              options={planOptions}
              value={plan}
              onChange={setPlan}
            />
            <p className="selected-value">선택된 플랜: {plan}</p>
          </div>

          <div className="radio-example-box">
            <h3>알림 설정</h3>
            <RadioGroup
              name="notification"
              label="알림 수신 방법"
              options={notificationOptions}
              value={notification}
              onChange={setNotification}
            />
          </div>

          <div className="radio-example-box">
            <h3>가로 방향</h3>
            <RadioGroup
              name="size"
              label="사이즈 선택"
              options={sizeOptions}
              value={size}
              onChange={setSize}
              direction="horizontal"
            />
          </div>

          <div className="radio-example-box">
            <h3>비활성화된 옵션 포함</h3>
            <RadioGroup
              name="payment"
              label="결제 방법"
              options={paymentOptions}
              value={paymentMethod}
              onChange={setPaymentMethod}
            />
          </div>
        </div>
      </section>

      <section className="radio-section">
        <h2>Form Validation (폼 검증)</h2>
        <div className="radio-examples">
          <div className="radio-example-box">
            <h3>필수 선택</h3>
            <RadioGroup
              name="required"
              label="약관 동의 (필수)"
              options={[
                { label: '동의합니다', value: 'agree' },
                { label: '동의하지 않습니다', value: 'disagree' },
              ]}
              error
              errorMessage="필수 선택 항목입니다"
            />
          </div>

          <div className="radio-example-box">
            <h3>개별 라디오 에러</h3>
            <div className="radio-list">
              <Radio
                label="옵션 1"
                name="validation"
                value="option1"
                error
                errorMessage="이 옵션은 선택할 수 없습니다"
              />
              <Radio
                label="옵션 2"
                name="validation"
                value="option2"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="radio-section">
        <h2>비활성화 상태</h2>
        <div className="radio-examples">
          <div className="radio-example-box">
            <h3>전체 비활성화</h3>
            <RadioGroup
              name="disabled-group"
              label="선택 불가"
              options={planOptions}
              value="pro"
              disabled
            />
          </div>

          <div className="radio-example-box">
            <h3>개별 비활성화</h3>
            <div className="radio-list">
              <Radio
                label="사용 가능"
                name="individual-disabled"
                value="available"
              />
              <Radio
                label="일시적 사용 불가"
                name="individual-disabled"
                value="temporarily-unavailable"
                disabled
              />
              <Radio
                label="영구 사용 불가"
                name="individual-disabled"
                value="permanently-unavailable"
                disabled
              />
            </div>
          </div>
        </div>
      </section>

      <section className="radio-section">
        <h2>실전 예제</h2>
        <div className="examples-container">
          <div className="example-box">
            <h3>배송 옵션</h3>
            <RadioGroup
              name="shipping"
              label="배송 방법을 선택하세요"
              options={[
                { label: '일반 배송 - 무료 (3-5일)', value: 'standard' },
                { label: '빠른 배송 - 3,000원 (1-2일)', value: 'express' },
                { label: '당일 배송 - 5,000원', value: 'same-day' },
              ]}
              value="standard"
            />
          </div>

          <div className="example-box">
            <h3>정렬 순서</h3>
            <RadioGroup
              name="sort"
              label="정렬"
              options={[
                { label: '최신순', value: 'latest' },
                { label: '인기순', value: 'popular' },
                { label: '가격 낮은순', value: 'price-low' },
                { label: '가격 높은순', value: 'price-high' },
              ]}
              direction="horizontal"
            />
          </div>

          <div className="example-box">
            <h3>회원 유형</h3>
            <RadioGroup
              name="user-type"
              label="가입 유형"
              options={[
                { label: '개인 회원', value: 'individual' },
                { label: '사업자 회원', value: 'business' },
                { label: '법인 회원', value: 'corporate' },
              ]}
            />
          </div>
        </div>
      </section>

      <section className="radio-section">
        <h2>코드 사용법</h2>
        <div className="code-examples">
          <div className="code-example">
            <h4>기본 Radio 사용</h4>
            <pre>
{`import { Radio } from './components/Radio';

<Radio 
  label="옵션"
  name="group"
  value="option1"
/>

<Radio 
  label="옵션 2"
  name="group"
  value="option2"
  checked
/>`}
            </pre>
          </div>

          <div className="code-example">
            <h4>제어 컴포넌트</h4>
            <pre>
{`const [value, setValue] = useState('');

<Radio 
  label="옵션 1"
  name="controlled"
  value="option1"
  checked={value === 'option1'}
  onChange={(e) => setValue(e.target.value)}
/>`}
            </pre>
          </div>

          <div className="code-example">
            <h4>RadioGroup 사용</h4>
            <pre>
{`import { RadioGroup } from './components/RadioGroup';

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
/>`}
            </pre>
          </div>

          <div className="code-example">
            <h4>가로 방향</h4>
            <pre>
{`<RadioGroup 
  name="horizontal"
  options={options}
  direction="horizontal"
/>`}
            </pre>
          </div>

          <div className="code-example">
            <h4>에러 상태</h4>
            <pre>
{`<RadioGroup 
  name="validation"
  label="필수 선택"
  options={options}
  error
  errorMessage="필수 항목입니다"
/>`}
            </pre>
          </div>

          <div className="code-example">
            <h4>비활성화 옵션</h4>
            <pre>
{`const options = [
  { label: '사용 가능', value: '1' },
  { 
    label: '사용 불가', 
    value: '2', 
    disabled: true 
  },
];

<RadioGroup 
  name="disabled-options"
  options={options}
/>`}
            </pre>
          </div>
        </div>
      </section>
    </div>
  );
};

export default RadioShowcase;

