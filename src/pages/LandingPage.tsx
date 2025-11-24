/**
 * Cosmetics Company Landing Page
 * 화장품 회사 랜딩 페이지
 */

import React, { useState } from "react";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { Input } from "../components/Input";
import { GNB } from "../components/GNB";
import { Footer } from "../components/Footer";
import "./LandingPage.css";

function LandingPage() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = () => {
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setEmail("");
      }, 3000);
    }
  };

  const menuItems = [
    { id: "products", label: "제품", onClick: () => {}, active: false },
    { id: "story", label: "브랜드 스토리", onClick: () => {}, active: false },
    { id: "sustainability", label: "지속가능성", onClick: () => {}, active: false },
    { id: "contact", label: "문의", onClick: () => {}, active: false },
  ];

  const footerSections = [
    {
      id: "company",
      title: "회사",
      links: [
        { id: "about", label: "회사 소개", href: "#about" },
        { id: "careers", label: "채용", href: "#careers" },
        { id: "press", label: "보도자료", href: "#press" },
      ],
    },
    {
      id: "support",
      title: "고객 지원",
      links: [
        { id: "faq", label: "자주 묻는 질문", href: "#faq" },
        { id: "shipping", label: "배송 안내", href: "#shipping" },
        { id: "returns", label: "반품/교환", href: "#returns" },
      ],
    },
    {
      id: "legal",
      title: "약관",
      links: [
        { id: "privacy", label: "개인정보 처리방침", href: "#privacy" },
        { id: "terms", label: "이용약관", href: "#terms" },
      ],
    },
  ];

  const products = [
    {
      id: 1,
      name: "라디언스 글로우 세럼",
      description: "빛나는 피부를 위한 영양 세럼",
      price: "89,000원",
      image: "🌟",
    },
    {
      id: 2,
      name: "하이드레이션 미스트",
      description: "24시간 수분 공급 미스트",
      price: "45,000원",
      image: "💧",
    },
    {
      id: 3,
      name: "리바이탈 크림",
      description: "피부 재생 영양 크림",
      price: "125,000원",
      image: "✨",
    },
    {
      id: 4,
      name: "클렌징 오일",
      description: "순한 딥 클렌징 오일",
      price: "38,000원",
      image: "🧴",
    },
  ];

  return (
    <div className="landing-page">
      {/* Navigation */}
      <GNB
        logo={
          <div className="brand-logo">
            <span className="logo-icon">🦩</span>
            <span className="logo-text">FLAMINGO</span>
          </div>
        }
        menuItems={menuItems}
      />

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-background">
          <div className="hero-gradient"></div>
        </div>
        <div className="hero-content">
          <h1 className="hero-title">
            자연에서 찾은
            <br />
            아름다움의 비밀
          </h1>
          <p className="hero-description">
            피부 본연의 건강함과 빛을 되찾아드립니다.
            <br />
            100% 천연 성분으로 만든 프리미엄 스킨케어
          </p>
          <div className="hero-actions">
            <Button size="large" variant="primary">
              제품 둘러보기
            </Button>
            <Button size="large" variant="secondary" buttonType="outline">
              브랜드 스토리
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <h2 className="section-title">왜 FLAMINGO인가요?</h2>
          <div className="features-grid">
            <Card variant="elevated" elevation={1} padding="large">
              <div className="feature-icon">🌿</div>
              <h3 className="feature-title">천연 성분</h3>
              <p className="feature-description">
                피부에 안전한 100% 천연 유래 성분만을 사용합니다.
              </p>
            </Card>
            <Card variant="elevated" elevation={1} padding="large">
              <div className="feature-icon">🔬</div>
              <h3 className="feature-title">과학적 검증</h3>
              <p className="feature-description">
                피부과학 연구소와 함께 임상 테스트를 완료했습니다.
              </p>
            </Card>
            <Card variant="elevated" elevation={1} padding="large">
              <div className="feature-icon">♻️</div>
              <h3 className="feature-title">지속가능성</h3>
              <p className="feature-description">
                환경을 생각하는 재활용 가능 패키징을 사용합니다.
              </p>
            </Card>
            <Card variant="elevated" elevation={1} padding="large">
              <div className="feature-icon">🐰</div>
              <h3 className="feature-title">동물 실험 반대</h3>
              <p className="feature-description">
                모든 제품은 동물 실험 없이 개발됩니다.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="products-section">
        <div className="container">
          <h2 className="section-title">베스트셀러</h2>
          <p className="section-subtitle">
            고객들이 가장 사랑하는 FLAMINGO의 시그니처 제품
          </p>
          <div className="products-grid">
            {products.map((product) => (
              <Card
                key={product.id}
                variant="elevated"
                elevation={1}
                hoverable
                clickable
                padding="none"
              >
                <div className="product-card">
                  <div className="product-image">{product.image}</div>
                  <div className="product-info">
                    <h3 className="product-name">{product.name}</h3>
                    <p className="product-description">{product.description}</p>
                    <div className="product-footer">
                      <span className="product-price">{product.price}</span>
                      <Button size="small" variant="primary">
                        구매하기
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Story Section */}
      <section className="story-section">
        <div className="container">
          <div className="story-content">
            <div className="story-text">
              <h2 className="section-title">우리의 이야기</h2>
              <p className="story-paragraph">
                FLAMINGO는 2020년, 피부 고민을 겪는 모든 이들에게 자연의 해답을
                전하고자 시작되었습니다.
              </p>
              <p className="story-paragraph">
                제주도의 청정 자연에서 영감을 받아, 피부 본연의 건강함을
                회복시키는 것을 목표로 합니다. 우리는 화학 성분 대신 자연이
                선물한 귀한 원료들을 사용하여, 피부가 스스로 빛날 수 있도록
                돕습니다.
              </p>
              <p className="story-paragraph">
                지속 가능한 아름다움을 만들어가는 FLAMINGO의 여정에 함께해주세요.
              </p>
              <Button size="medium" variant="secondary" buttonType="outline">
                자세히 알아보기
              </Button>
            </div>
            <div className="story-visual">
              <div className="story-image-placeholder">
                <span className="story-emoji">🌸</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="newsletter-section">
        <div className="container">
          <Card variant="elevated" elevation={2} padding="large">
            <div className="newsletter-content">
              <h2 className="newsletter-title">뉴스레터 구독</h2>
              <p className="newsletter-description">
                신제품 소식과 특별 할인 정보를 가장 먼저 받아보세요
              </p>
              <div className="newsletter-form">
                <Input
                  type="email"
                  placeholder="이메일 주소를 입력하세요"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  fullWidth
                  state={subscribed ? "success" : undefined}
                  successMessage={subscribed ? "구독이 완료되었습니다!" : undefined}
                />
                <Button
                  size="medium"
                  variant="primary"
                  onClick={handleSubscribe}
                  disabled={!email || subscribed}
                >
                  구독하기
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <Footer
        sections={footerSections}
        copyright="© 2024 FLAMINGO Cosmetics. All rights reserved."
        showAppDownload={false}
        showGoToTop={true}
      />
    </div>
  );
}

export default LandingPage;

