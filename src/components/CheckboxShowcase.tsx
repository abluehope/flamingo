/**
 * Flamingo Design System - Checkbox Showcase Component
 * 체크박스 컴포넌트를 시각적으로 보여주는 컴포넌트
 */

import { useState } from 'react';
import { Checkbox } from './Checkbox';
import './CheckboxShowcase.css';

export const CheckboxShowcase = () => {
  const [checked1, setChecked1] = useState(false);
  const [checked2, setChecked2] = useState(true);
  const [checked3, setChecked3] = useState(false);
  const [selectAll, setSelectAll] = useState(false);
  const [items, setItems] = useState([false, false, false]);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  // Select All 로직
  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    const isChecked = e.target.checked;
    setSelectAll(isChecked);
    setItems(items.map(() => isChecked));
  };

  const handleItemChange = (index: number) => {
    const newItems = [...items];
    newItems[index] = !newItems[index];
    setItems(newItems);

    // Update select all state
    const allChecked = newItems.every((item) => item);
    const noneChecked = newItems.every((item) => !item);
    setSelectAll(allChecked);
  };

  const isIndeterminate = items.some((item) => item) && !items.every((item) => item);

  return (
    <div className="checkbox-showcase">
      <h1>Checkboxes</h1>
      <p className="subtitle">체크박스 컴포넌트 시스템</p>

      <section className="checkbox-section">
        <h2>States (상태)</h2>
        <div className="checkbox-demo-grid">
          <div className="checkbox-demo">
            <Checkbox label="Checkbox" />
            <p className="checkbox-demo-label">Normal</p>
          </div>
          <div className="checkbox-demo">
            <Checkbox label="Hover" className="hover-demo" />
            <p className="checkbox-demo-label">Hover</p>
          </div>
          <div className="checkbox-demo">
            <Checkbox label="Disable" disabled />
            <p className="checkbox-demo-label">Disabled</p>
          </div>
          <div className="checkbox-demo">
            <Checkbox label="Selected" checked readOnly />
            <p className="checkbox-demo-label">Selected</p>
          </div>
          <div className="checkbox-demo">
            <Checkbox label="Undetermined" indeterminate checked readOnly />
            <p className="checkbox-demo-label">Indeterminate</p>
          </div>
          <div className="checkbox-demo">
            <Checkbox label="Disable Selected" checked disabled />
            <p className="checkbox-demo-label">Disabled Selected</p>
          </div>
          <div className="checkbox-demo">
            <Checkbox label="Disable Undetermined" indeterminate checked disabled />
            <p className="checkbox-demo-label">Disabled Indeterminate</p>
          </div>
        </div>
      </section>

      <section className="checkbox-section">
        <h2>Interactive Examples (인터랙티브 예제)</h2>
        
        <div className="checkbox-examples">
          <div className="checkbox-example-box">
            <h3>기본 사용</h3>
            <div className="checkbox-list">
              <Checkbox
                label="옵션 1"
                checked={checked1}
                onChange={(e) => setChecked1(e.target.checked)}
              />
              <Checkbox
                label="옵션 2"
                checked={checked2}
                onChange={(e) => setChecked2(e.target.checked)}
              />
              <Checkbox
                label="옵션 3 (비활성화)"
                disabled
              />
            </div>
          </div>

          <div className="checkbox-example-box">
            <h3>Select All (전체 선택)</h3>
            <div className="checkbox-list">
              <Checkbox
                label="전체 선택"
                checked={selectAll}
                indeterminate={isIndeterminate}
                onChange={handleSelectAll}
              />
              <div className="checkbox-sublist">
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
          </div>

          <div className="checkbox-example-box">
            <h3>설정 옵션</h3>
            <div className="checkbox-list">
              <Checkbox label="이메일 알림 받기" />
              <Checkbox label="SMS 알림 받기" />
              <Checkbox label="푸시 알림 받기" defaultChecked />
              <Checkbox label="마케팅 정보 수신 동의" />
            </div>
          </div>

          <div className="checkbox-example-box">
            <h3>폼 검증</h3>
            <div className="checkbox-list">
              <Checkbox
                label="이용약관에 동의합니다 (필수)"
                checked={agreedToTerms}
                onChange={(e) => setAgreedToTerms(e.target.checked)}
                error={!agreedToTerms}
                errorMessage={!agreedToTerms ? '필수 항목입니다' : undefined}
              />
              <Checkbox
                label="개인정보 처리방침에 동의합니다 (필수)"
                error
                errorMessage="필수 항목입니다"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="checkbox-section">
        <h2>With Labels (레이블 예제)</h2>
        <div className="checkbox-examples">
          <div className="checkbox-example-box">
            <h3>짧은 레이블</h3>
            <div className="checkbox-list">
              <Checkbox label="동의" />
              <Checkbox label="거부" />
              <Checkbox label="보류" />
            </div>
          </div>

          <div className="checkbox-example-box">
            <h3>긴 레이블</h3>
            <div className="checkbox-list">
              <Checkbox label="개인정보 수집 및 이용에 동의합니다. 수집된 정보는 서비스 제공을 위해 사용됩니다." />
              <Checkbox label="마케팅 활용 및 광고성 정보 수신에 동의합니다. (선택)" />
            </div>
          </div>

          <div className="checkbox-example-box">
            <h3>레이블 없음</h3>
            <div className="checkbox-list-horizontal">
              <Checkbox />
              <Checkbox checked readOnly />
              <Checkbox indeterminate checked readOnly />
              <Checkbox disabled />
            </div>
          </div>
        </div>
      </section>

      <section className="checkbox-section">
        <h2>그룹 사용</h2>
        <div className="checkbox-examples">
          <div className="checkbox-example-box">
            <h3>관심 분야 선택</h3>
            <div className="checkbox-list">
              <Checkbox label="디자인" defaultChecked />
              <Checkbox label="개발" defaultChecked />
              <Checkbox label="마케팅" />
              <Checkbox label="기획" />
              <Checkbox label="영업" />
            </div>
          </div>

          <div className="checkbox-example-box">
            <h3>언어 선택</h3>
            <div className="checkbox-list">
              <Checkbox label="한국어" defaultChecked />
              <Checkbox label="영어" defaultChecked />
              <Checkbox label="일본어" />
              <Checkbox label="중국어" />
              <Checkbox label="스페인어" />
            </div>
          </div>
        </div>
      </section>

      <section className="checkbox-section">
        <h2>코드 사용법</h2>
        <div className="code-examples">
          <div className="code-example">
            <h4>기본 사용</h4>
            <pre>
{`import { Checkbox } from './components/Checkbox';

<Checkbox label="동의합니다" />

<Checkbox 
  label="선택사항"
  defaultChecked 
/>`}
            </pre>
          </div>

          <div className="code-example">
            <h4>제어 컴포넌트</h4>
            <pre>
{`const [checked, setChecked] = useState(false);

<Checkbox 
  label="옵션"
  checked={checked}
  onChange={(e) => setChecked(e.target.checked)}
/>`}
            </pre>
          </div>

          <div className="code-example">
            <h4>Indeterminate (부분 선택)</h4>
            <pre>
{`<Checkbox 
  label="전체 선택"
  indeterminate
  checked
/>`}
            </pre>
          </div>

          <div className="code-example">
            <h4>에러 상태</h4>
            <pre>
{`<Checkbox 
  label="필수 항목"
  error
  errorMessage="필수 항목입니다"
/>`}
            </pre>
          </div>

          <div className="code-example">
            <h4>비활성화</h4>
            <pre>
{`<Checkbox 
  label="비활성화"
  disabled 
/>

<Checkbox 
  label="비활성화 + 선택"
  checked
  disabled 
/>`}
            </pre>
          </div>

          <div className="code-example">
            <h4>Select All 패턴</h4>
            <pre>
{`const [selectAll, setSelectAll] = useState(false);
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
/>`}
            </pre>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CheckboxShowcase;

