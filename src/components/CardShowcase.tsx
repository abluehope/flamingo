/**
 * Flamingo Design System - Card Showcase Component
 * 카드 컴포넌트를 시각적으로 보여주는 컴포넌트
 */

import { useState } from "react";
import { Card } from "./Card";
import "./CardShowcase.css";

export const CardShowcase = () => {
  const [selectedCard, setSelectedCard] = useState<number | null>(null);

  return (
    <div className="card-showcase">
      <h1>Cards</h1>
      <p className="subtitle">카드 컴포넌트 시스템</p>

      <section className="card-section">
        <h2>Variants (변형)</h2>
        <div className="card-demo-grid">
          <div className="card-demo-wrapper">
            <Card variant="inline" padding="large">
              <h3>Inline Card</h3>
              <p>테두리를 사용한 기본 카드</p>
            </Card>
            <p className="card-demo-label">Inline (테두리)</p>
          </div>

          <div className="card-demo-wrapper">
            <Card variant="elevated" elevation={1} padding="large">
              <h3>Elevation 1</h3>
              <p>가벼운 그림자 효과</p>
            </Card>
            <p className="card-demo-label">Elevation Level 1</p>
          </div>

          <div className="card-demo-wrapper">
            <Card variant="elevated" elevation={2} padding="large">
              <h3>Elevation 2</h3>
              <p>진한 그림자 효과</p>
            </Card>
            <p className="card-demo-label">Elevation Level 2</p>
          </div>

          <div className="card-demo-wrapper">
            <Card variant="selected" padding="large">
              <h3>Selected</h3>
              <p>선택된 상태의 카드</p>
            </Card>
            <p className="card-demo-label">Selected</p>
          </div>
        </div>
      </section>

      <section className="card-section">
        <h2>Padding Options (패딩 옵션)</h2>
        <div className="card-demo-grid">
          <Card variant="elevated" padding="none">
            <div style={{ padding: "8px", background: "#f0f0f0" }}>
              <p>No Padding</p>
            </div>
          </Card>

          <Card variant="elevated" padding="small">
            <p>Small Padding (16px)</p>
          </Card>

          <Card variant="elevated" padding="medium">
            <p>Medium Padding (24px)</p>
          </Card>

          <Card variant="elevated" padding="large">
            <p>Large Padding (32px)</p>
          </Card>
        </div>
      </section>

      <section className="card-section">
        <h2>Interactive Cards (인터랙티브 카드)</h2>
        <div className="card-demo-grid">
          <Card variant="elevated" clickable padding="large">
            <h3>Clickable Card</h3>
            <p>클릭 가능한 카드입니다.</p>
            <p className="hint">클릭 시 스케일 효과</p>
          </Card>

          <Card variant="elevated" clickable hoverable padding="large">
            <h3>Hoverable Card</h3>
            <p>호버와 클릭이 가능합니다.</p>
            <p className="hint">마우스를 올려보세요</p>
          </Card>

          <Card
            variant={selectedCard === 1 ? "selected" : "elevated"}
            clickable
            padding="large"
            onClick={() => setSelectedCard(selectedCard === 1 ? null : 1)}
          >
            <h3>Selectable Card</h3>
            <p>클릭하여 선택 상태를 변경합니다.</p>
            <p className="status">{selectedCard === 1 ? "선택됨" : "선택 안됨"}</p>
          </Card>
        </div>
      </section>

      <section className="card-section">
        <h2>Content Examples (콘텐츠 예시)</h2>

        <div className="examples-grid">
          <Card variant="elevated" padding="large">
            <div className="card-header">
              <h3>제품 카드</h3>
              <span className="badge">NEW</span>
            </div>
            <div className="card-image-placeholder">이미지 영역</div>
            <h4>플라밍고 디자인 시스템</h4>
            <p className="card-description">
              React와 TypeScript 기반의 현대적인 디자인 시스템
            </p>
            <div className="card-footer">
              <span className="price">₩29,000</span>
              <button className="card-button">구매하기</button>
            </div>
          </Card>

          <Card variant="elevated" padding="large">
            <h3>프로필 카드</h3>
            <div className="profile-section">
              <div className="avatar">👤</div>
              <div className="profile-info">
                <h4>홍길동</h4>
                <p>프론트엔드 개발자</p>
              </div>
            </div>
            <div className="stats">
              <div className="stat-item">
                <strong>142</strong>
                <span>게시글</span>
              </div>
              <div className="stat-item">
                <strong>1.2K</strong>
                <span>팔로워</span>
              </div>
              <div className="stat-item">
                <strong>324</strong>
                <span>팔로잉</span>
              </div>
            </div>
          </Card>

          <Card variant="elevated" padding="large">
            <h3>통계 카드</h3>
            <div className="metric">
              <span className="metric-value">12,345</span>
              <span className="metric-change positive">+12.5%</span>
            </div>
            <p className="metric-label">이번 달 방문자</p>
            <div className="chart-placeholder">📊 차트 영역</div>
          </Card>

          <Card variant="inline" padding="large">
            <h3>알림 카드</h3>
            <div className="notification-item">
              <span className="notification-icon">📧</span>
              <div className="notification-content">
                <p>
                  <strong>새 메시지</strong>
                </p>
                <p className="notification-text">
                  홍길동님이 메시지를 보냈습니다.
                </p>
                <p className="notification-time">5분 전</p>
              </div>
            </div>
          </Card>
        </div>
      </section>

      <section className="card-section">
        <h2>Selectable Grid (선택 가능한 그리드)</h2>
        <div className="selectable-grid">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <Card
              key={item}
              variant={selectedCard === item ? "selected" : "elevated"}
              clickable
              padding="large"
              onClick={() => setSelectedCard(selectedCard === item ? null : item)}
            >
              <h4>옵션 {item}</h4>
              <p>클릭하여 선택하세요</p>
              {selectedCard === item && (
                <span className="check-icon">✓ 선택됨</span>
              )}
            </Card>
          ))}
        </div>
      </section>

      <section className="card-section">
        <h2>List Layout (리스트 레이아웃)</h2>
        <div className="card-list">
          {["첫 번째 항목", "두 번째 항목", "세 번째 항목"].map(
            (item, index) => (
              <Card
                key={index}
                variant="inline"
                clickable
                hoverable
                padding="medium"
                fullWidth
              >
                <div className="list-item">
                  <span className="list-icon">📄</span>
                  <span className="list-content">{item}</span>
                  <span className="list-arrow">→</span>
                </div>
              </Card>
            )
          )}
        </div>
      </section>

      <section className="card-section">
        <h2>코드 사용법</h2>
        <div className="code-examples">
          <div className="code-example">
            <h4>기본 사용</h4>
            <pre>
              {`import { Card } from './components/Card';

<Card variant="elevated">
  <h3>카드 제목</h3>
  <p>카드 내용</p>
</Card>`}
            </pre>
          </div>

          <div className="code-example">
            <h4>변형 타입</h4>
            <pre>
              {`// Inline (테두리)
<Card variant="inline">내용</Card>

// Elevated (그림자)
<Card variant="elevated" elevation={1}>내용</Card>
<Card variant="elevated" elevation={2}>내용</Card>

// Selected (선택됨)
<Card variant="selected">내용</Card>`}
            </pre>
          </div>

          <div className="code-example">
            <h4>패딩 옵션</h4>
            <pre>
              {`<Card padding="none">패딩 없음</Card>
<Card padding="small">작은 패딩</Card>
<Card padding="medium">중간 패딩</Card>
<Card padding="large">큰 패딩</Card>`}
            </pre>
          </div>

          <div className="code-example">
            <h4>인터랙티브</h4>
            <pre>
              {`// 클릭 가능
<Card clickable onClick={handleClick}>
  클릭 가능한 카드
</Card>

// 호버 효과
<Card hoverable>
  호버 효과가 있는 카드
</Card>

// 선택 가능
<Card 
  variant={selected ? "selected" : "elevated"}
  clickable
  onClick={() => setSelected(!selected)}
>
  선택 가능한 카드
</Card>`}
            </pre>
          </div>

          <div className="code-example">
            <h4>전체 너비</h4>
            <pre>
              {`<Card fullWidth>
  전체 너비 카드
</Card>`}
            </pre>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CardShowcase;

