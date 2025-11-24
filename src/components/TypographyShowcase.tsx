/**
 * Flamingo Design System - Typography Showcase Component
 * 타이포그래피 시스템을 시각적으로 보여주는 컴포넌트
 */

import './TypographyShowcase.css';

export const TypographyShowcase = () => {
  return (
    <div className="typography-showcase">
      <h1 className="showcase-title">Typography</h1>

      <section className="typo-section">
        <h2 className="section-title">Headings</h2>
        <div className="typo-grid">
          <div className="typo-item">
            <h1 className="typo-example">Heading 1</h1>
            <p className="typo-spec">32px / Heavy / Line Height 1.4</p>
          </div>
          <div className="typo-item">
            <h2 className="typo-example">Heading 2</h2>
            <p className="typo-spec">24px / Heavy / Line Height 1.4</p>
          </div>
          <div className="typo-item">
            <h3 className="typo-example">Heading 3</h3>
            <p className="typo-spec">20px / Heavy / Line Height 1.4</p>
          </div>
          <div className="typo-item">
            <h4 className="typo-example">Heading 4</h4>
            <p className="typo-spec">16px / Heavy / Line Height 1.4</p>
          </div>
          <div className="typo-item">
            <h5 className="typo-example">Heading 5</h5>
            <p className="typo-spec">14px / Heavy / Line Height 1.4</p>
          </div>
          <div className="typo-item">
            <h6 className="typo-example">Heading 6</h6>
            <p className="typo-spec">12px / Heavy / Line Height 1.4</p>
          </div>
        </div>
      </section>

      <section className="typo-section">
        <h2 className="section-title">UI Content</h2>
        <div className="typo-grid">
          <div className="typo-item">
            <p className="typo-example ui-main-content">UI Main Content</p>
            <p className="typo-spec">16px / Regular / Line Height 1.4</p>
          </div>
          <div className="typo-item">
            <p className="typo-example ui-main-content-bold">UI Main Content Bold</p>
            <p className="typo-spec">16px / Bold / Line Height 1.4</p>
          </div>
          <div className="typo-item">
            <p className="typo-example ui-sub-content">UI Sub Content</p>
            <p className="typo-spec">14px / Regular / Line Height 1.4</p>
          </div>
          <div className="typo-item">
            <p className="typo-example ui-sub-content-bold">UI Sub Content Bold</p>
            <p className="typo-spec">14px / Bold / Line Height 1.4</p>
          </div>
          <div className="typo-item">
            <p className="typo-example ui-tiny-content">UI Tiny Content</p>
            <p className="typo-spec">12px / Regular / Line Height 1.4</p>
          </div>
          <div className="typo-item">
            <p className="typo-example ui-tiny-content-bold">UI Tiny Content Bold</p>
            <p className="typo-spec">12px / Bold / Line Height 1.4</p>
          </div>
        </div>
      </section>

      <section className="typo-section">
        <h2 className="section-title">Body / Paragraph</h2>
        <div className="typo-grid">
          <div className="typo-item">
            <p className="typo-example paragraph">Paragraph</p>
            <p className="typo-spec">16px / Regular / Line Height 1.6</p>
          </div>
          <div className="typo-item">
            <p className="typo-example paragraph-bold">Paragraph Bold</p>
            <p className="typo-spec">16px / Bold / Line Height 1.6</p>
          </div>
          <div className="typo-item">
            <a href="#" className="typo-example link">Link</a>
            <p className="typo-spec">16px / Regular / Line Height 1.6 / Underline</p>
          </div>
        </div>
      </section>

      <section className="typo-section">
        <h2 className="section-title">사용 예시</h2>
        <div className="example-content">
          <h2>플라밍고 디자인 시스템에 오신 것을 환영합니다</h2>
          <p className="paragraph">
            이 디자인 시스템은 일관되고 아름다운 사용자 인터페이스를 만들기 위한 
            타이포그래피, 컬러, 컴포넌트 가이드라인을 제공합니다.
          </p>
          <p className="paragraph">
            <strong className="paragraph-bold">Pretendard Variable 폰트</strong>는 한글과 영문 모두에서 
            뛰어난 가독성을 제공하며, 다양한 굵기를 지원합니다. 
            자세한 내용은 <a href="https://github.com/orioncactus/pretendard" target="_blank" rel="noopener noreferrer">공식 저장소</a>를 
            참고하세요.
          </p>
          <h3>주요 특징</h3>
          <ul>
            <li className="ui-main-content">Variable Font 기술 적용</li>
            <li className="ui-main-content">한글 최적화된 폰트</li>
            <li className="ui-main-content">45-920 범위의 가변 굵기</li>
          </ul>
        </div>
      </section>
    </div>
  );
};

export default TypographyShowcase;

