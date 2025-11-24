/**
 * Flamingo Design System - Button Showcase Component
 * 버튼 컴포넌트를 시각적으로 보여주는 컴포넌트
 */

import { Button } from './Button';
import './ButtonShowcase.css';

export const ButtonShowcase = () => {
  return (
    <div className="button-showcase">
      <h1>Buttons</h1>
      <p className="subtitle">버튼 컴포넌트 시스템</p>

      <section className="button-section">
        <h2>Primary 버튼</h2>
        <div className="button-group">
          <div className="button-item">
            <Button variant="primary" buttonType="default">
              Label
            </Button>
            <p className="button-label">Default</p>
          </div>
          <div className="button-item">
            <Button variant="primary" buttonType="outline">
              Label
            </Button>
            <p className="button-label">Outline</p>
          </div>
          <div className="button-item">
            <Button variant="primary" buttonType="minimal">
              Label
            </Button>
            <p className="button-label">Minimal</p>
          </div>
        </div>
      </section>

      <section className="button-section">
        <h2>Secondary 버튼</h2>
        <div className="button-group">
          <div className="button-item">
            <Button variant="secondary" buttonType="default">
              Label
            </Button>
            <p className="button-label">Default</p>
          </div>
          <div className="button-item">
            <Button variant="secondary" buttonType="outline">
              Label
            </Button>
            <p className="button-label">Outline</p>
          </div>
          <div className="button-item">
            <Button variant="secondary" buttonType="minimal">
              Label
            </Button>
            <p className="button-label">Minimal</p>
          </div>
        </div>
      </section>

      <section className="button-section">
        <h2>Icon 버튼</h2>
        <div className="button-group">
          <div className="button-item">
            <Button
              variant="primary"
              buttonType="outline"
              iconOnly
              icon={
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              }
            />
            <p className="button-label">Icon Only</p>
          </div>
          <div className="button-item">
            <Button
              variant="primary"
              buttonType="default"
              icon={
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M10 5v10M5 10h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              }
            >
              With Icon
            </Button>
            <p className="button-label">With Label</p>
          </div>
        </div>
      </section>

      <section className="button-section">
        <h2>States</h2>
        
        <div className="states-subsection">
          <h3>Primary</h3>
          <div className="button-group">
            <div className="button-item">
              <Button variant="primary" buttonType="default">
                Label
              </Button>
              <p className="button-label">Default</p>
            </div>
            <div className="button-item">
              <Button variant="primary" buttonType="default" className="hover-demo">
                Label
              </Button>
              <p className="button-label">Hover</p>
            </div>
            <div className="button-item">
              <Button variant="primary" buttonType="default" state="loading">
                Label
              </Button>
              <p className="button-label">Loading</p>
            </div>
          </div>
        </div>

        <div className="states-subsection">
          <h3>Secondary</h3>
          <div className="button-group">
            <div className="button-item">
              <Button variant="secondary" buttonType="default">
                Label
              </Button>
              <p className="button-label">Default</p>
            </div>
            <div className="button-item">
              <Button variant="secondary" buttonType="default" className="hover-demo">
                Label
              </Button>
              <p className="button-label">Hover</p>
            </div>
            <div className="button-item">
              <Button variant="secondary" buttonType="default" state="loading">
                Label
              </Button>
              <p className="button-label">Loading</p>
            </div>
          </div>
        </div>

        <div className="states-subsection">
          <h3>Global States</h3>
          <div className="button-group">
            <div className="button-item">
              <Button variant="primary" buttonType="default" state="success">
                Label
              </Button>
              <p className="button-label">Success</p>
            </div>
            <div className="button-item">
              <Button variant="primary" buttonType="default" state="error">
                Label
              </Button>
              <p className="button-label">Error</p>
            </div>
            <div className="button-item">
              <Button variant="primary" buttonType="default" disabled>
                Label
              </Button>
              <p className="button-label">Disabled</p>
            </div>
          </div>
        </div>
      </section>

      <section className="button-section">
        <h2>Sizes</h2>
        <div className="button-group">
          <div className="button-item">
            <Button variant="primary" buttonType="default" size="small">
              Small
            </Button>
            <p className="button-label">Small (32px)</p>
          </div>
          <div className="button-item">
            <Button variant="primary" buttonType="default" size="medium">
              Medium
            </Button>
            <p className="button-label">Medium (36px)</p>
          </div>
          <div className="button-item">
            <Button variant="primary" buttonType="default" size="large">
              Large
            </Button>
            <p className="button-label">Large (44px)</p>
          </div>
        </div>
      </section>

      <section className="button-section">
        <h2>Full Width</h2>
        <div className="button-full-width-demo">
          <Button variant="primary" buttonType="default" fullWidth>
            Full Width Button
          </Button>
        </div>
      </section>

      <section className="button-section">
        <h2>사용 예시</h2>
        <div className="examples-container">
          <div className="example-box">
            <h3>기본 사용</h3>
            <div className="example-buttons">
              <Button variant="primary" buttonType="default">
                확인
              </Button>
              <Button variant="secondary" buttonType="outline">
                취소
              </Button>
            </div>
          </div>

          <div className="example-box">
            <h3>폼 버튼</h3>
            <div className="example-form">
              <input type="text" placeholder="이메일을 입력하세요" className="example-input" />
              <Button variant="primary" buttonType="default" fullWidth>
                로그인
              </Button>
            </div>
          </div>

          <div className="example-box">
            <h3>액션 버튼</h3>
            <div className="example-actions">
              <Button
                variant="primary"
                buttonType="default"
                icon={
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M10 5v10M5 10h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                }
              >
                새로 만들기
              </Button>
              <Button variant="secondary" buttonType="minimal">
                자세히 보기
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="button-section">
        <h2>코드 사용법</h2>
        <div className="code-examples">
          <div className="code-example">
            <h4>기본 사용</h4>
            <pre>
{`import { Button } from './components/Button';

<Button variant="primary" buttonType="default">
  확인
</Button>

<Button variant="secondary" buttonType="outline">
  취소
</Button>`}
            </pre>
          </div>

          <div className="code-example">
            <h4>아이콘과 함께 사용</h4>
            <pre>
{`<Button 
  variant="primary" 
  icon={<IconPlus />}
>
  새로 만들기
</Button>

<Button 
  variant="primary" 
  iconOnly 
  icon={<IconClose />}
/>`}
            </pre>
          </div>

          <div className="code-example">
            <h4>상태와 함께 사용</h4>
            <pre>
{`<Button 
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
</Button>`}
            </pre>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ButtonShowcase;

