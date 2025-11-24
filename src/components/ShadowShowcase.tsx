/**
 * Flamingo Design System - Shadow Showcase Component
 * 섀도우 시스템을 시각적으로 보여주는 컴포넌트
 */

import './ShadowShowcase.css';

interface ShadowCardProps {
  name: string;
  value: string;
  description: string;
  shadowClass: string;
}

const ShadowCard = ({ name, value, description, shadowClass }: ShadowCardProps) => {
  return (
    <div className="shadow-card-wrapper">
      <div className={`shadow-card ${shadowClass}`}>
        <div className="shadow-card-content">
          <p className="shadow-name">{name}</p>
        </div>
      </div>
      <div className="shadow-info">
        <p className="shadow-description">{description}</p>
        <code className="shadow-value">{value}</code>
      </div>
    </div>
  );
};

export const ShadowShowcase = () => {
  return (
    <div className="shadow-showcase">
      <h1>Shadows</h1>
      <p className="subtitle">그림자 시스템</p>

      <section className="shadow-section">
        <h2>하단 그림자 (Bottom Shadows)</h2>
        <p className="section-description">카드나 팝업 등에 사용되는 아래로 드리워진 그림자</p>
        <div className="shadow-grid">
          <ShadowCard
            name="Shadow Bottom 1"
            value="0px 2px 10px 0px rgba(25, 1, 52, 0.12)"
            description="약한 하단 그림자 - 일반 카드, 버튼에 사용"
            shadowClass="shadow-bottom-1"
          />
          <ShadowCard
            name="Shadow Bottom 2"
            value="0px 4px 10px 0px rgba(25, 1, 52, 0.16)"
            description="강한 하단 그림자 - 플로팅 요소, 모달에 사용"
            shadowClass="shadow-bottom-2"
          />
        </div>
      </section>

      <section className="shadow-section">
        <h2>상단 그림자 (Top Shadows)</h2>
        <p className="section-description">고정 헤더나 툴바에 사용되는 위로 드리워진 그림자</p>
        <div className="shadow-grid">
          <ShadowCard
            name="Shadow Top 1"
            value="0px -2px 10px 0px rgba(25, 1, 52, 0.12)"
            description="약한 상단 그림자 - 고정 푸터에 사용"
            shadowClass="shadow-top-1"
          />
          <ShadowCard
            name="Shadow Top 2"
            value="0px -4px 10px 0px rgba(25, 1, 52, 0.16)"
            description="강한 상단 그림자 - 드롭업 메뉴에 사용"
            shadowClass="shadow-top-2"
          />
        </div>
      </section>

      <section className="shadow-section">
        <h2>테두리 그림자 (Border Shadows)</h2>
        <p className="section-description">얇은 선 효과를 위한 inset 그림자</p>
        <div className="shadow-grid">
          <ShadowCard
            name="Border Bottom"
            value="inset 0px -1px 0px 0px #EAEAEA"
            description="하단 테두리 - 리스트 아이템 구분선"
            shadowClass="shadow-border-bottom"
          />
          <ShadowCard
            name="Border Top"
            value="inset 0px 1px 0px 0px #EAEAEA"
            description="상단 테두리 - 섹션 구분선"
            shadowClass="shadow-border-top"
          />
        </div>
      </section>

      <section className="shadow-section">
        <h2>사용 예시</h2>
        <div className="examples-container">
          <div className="example-box">
            <h3>카드 컴포넌트</h3>
            <div className="example-card shadow-bottom-1">
              <h4>일반 카드</h4>
              <p>Shadow Bottom 1 적용</p>
            </div>
            <div className="example-card shadow-bottom-2">
              <h4>강조 카드</h4>
              <p>Shadow Bottom 2 적용</p>
            </div>
          </div>

          <div className="example-box">
            <h3>네비게이션 바</h3>
            <div className="example-nav shadow-bottom-1">
              <span>고정 헤더 (Shadow Bottom 1)</span>
            </div>
            <div className="example-nav shadow-top-1" style={{ marginTop: '60px' }}>
              <span>고정 푸터 (Shadow Top 1)</span>
            </div>
          </div>

          <div className="example-box">
            <h3>리스트 아이템</h3>
            <div className="example-list">
              <div className="list-item shadow-border-bottom">리스트 아이템 1</div>
              <div className="list-item shadow-border-bottom">리스트 아이템 2</div>
              <div className="list-item shadow-border-bottom">리스트 아이템 3</div>
            </div>
          </div>
        </div>
      </section>

      <section className="shadow-section">
        <h2>CSS 사용법</h2>
        <div className="code-examples">
          <div className="code-example">
            <h4>CSS 변수 사용</h4>
            <pre>
{`.my-card {
  box-shadow: var(--shadow-bottom-1);
}

.my-card:hover {
  box-shadow: var(--shadow-bottom-2);
}

.list-item {
  box-shadow: var(--shadow-border-bottom);
}`}
            </pre>
          </div>

          <div className="code-example">
            <h4>TypeScript/React 사용</h4>
            <pre>
{`import { theme } from './styles/theme';

const Card = () => (
  <div style={{ 
    boxShadow: theme.shadows.bottom1 
  }}>
    Content
  </div>
);`}
            </pre>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ShadowShowcase;

