/**
 * Flamingo Design System - Footer Component
 * 푸터 컴포넌트
 */

import React from "react";
import "./Footer.css";

export interface FooterLink {
  /** 링크 ID */
  id: string;
  /** 링크 레이블 */
  label: string;
  /** 링크 URL 또는 클릭 핸들러 */
  href?: string;
  onClick?: () => void;
}

export interface FooterSection {
  /** 섹션 ID */
  id: string;
  /** 섹션 제목 */
  title: string;
  /** 섹션 링크 리스트 */
  links: FooterLink[];
}

export interface FooterProps {
  /** 푸터 섹션 리스트 */
  sections?: FooterSection[];
  /** 저작권 텍스트 */
  copyright?: string;
  /** App Store 링크 */
  appStoreUrl?: string;
  /** Google Play 링크 */
  googlePlayUrl?: string;
  /** 앱 다운로드 섹션 표시 여부 */
  showAppDownload?: boolean;
  /** Go to top 버튼 표시 여부 */
  showGoToTop?: boolean;
  /** Go to top 클릭 핸들러 */
  onGoToTop?: () => void;
  /** 커스텀 클래스명 */
  className?: string;
}

export const Footer: React.FC<FooterProps> = ({
  sections = [],
  copyright = "© 2024",
  appStoreUrl,
  googlePlayUrl,
  showAppDownload = true,
  showGoToTop = true,
  onGoToTop,
  className = "",
}) => {
  const containerClassNames = ["flamingo-footer", className]
    .filter(Boolean)
    .join(" ");

  const handleGoToTop = () => {
    if (onGoToTop) {
      onGoToTop();
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className={containerClassNames}>
      <div className="flamingo-footer__container">
        {/* Footer Sections */}
        <div className="flamingo-footer__sections">
          {sections.map((section) => (
            <div key={section.id} className="flamingo-footer__section">
              <h3 className="flamingo-footer__section-title">{section.title}</h3>
              <ul className="flamingo-footer__links">
                {section.links.map((link) => (
                  <li key={link.id} className="flamingo-footer__link-item">
                    {link.href ? (
                      <a
                        href={link.href}
                        className="flamingo-footer__link"
                        onClick={link.onClick}
                      >
                        {link.label}
                      </a>
                    ) : (
                      <button
                        className="flamingo-footer__link"
                        onClick={link.onClick}
                      >
                        {link.label}
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* App Download Section */}
          {showAppDownload && (appStoreUrl || googlePlayUrl) && (
            <div className="flamingo-footer__section">
              <h3 className="flamingo-footer__section-title">
                Download the application
              </h3>
              <div className="flamingo-footer__app-buttons">
                {appStoreUrl && (
                  <a
                    href={appStoreUrl}
                    className="flamingo-footer__app-button"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <AppStoreButton />
                  </a>
                )}
                {googlePlayUrl && (
                  <a
                    href={googlePlayUrl}
                    className="flamingo-footer__app-button"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <GooglePlayButton />
                  </a>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Copyright */}
        <div className="flamingo-footer__bottom">
          <p className="flamingo-footer__copyright">{copyright}</p>
        </div>

        {/* Go to Top */}
        {showGoToTop && (
          <button
            className="flamingo-footer__go-to-top"
            onClick={handleGoToTop}
            aria-label="Go to top"
          >
            <GoToTopIcon />
          </button>
        )}
      </div>
    </footer>
  );
};

// App Store 버튼 컴포넌트
const AppStoreButton: React.FC = () => (
  <div className="app-store-button">
    <svg width="96" height="32" viewBox="0 0 96 32" fill="none">
      <rect width="96" height="32" rx="6" fill="black" />
      <text x="48" y="20" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">
        App Store
      </text>
    </svg>
  </div>
);

// Google Play 버튼 컴포넌트
const GooglePlayButton: React.FC = () => (
  <div className="google-play-button">
    <svg width="108" height="32" viewBox="0 0 108 32" fill="none">
      <rect width="108" height="32" rx="6" fill="black" />
      <text x="54" y="20" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">
        Google Play
      </text>
    </svg>
  </div>
);

// Go to Top 아이콘
const GoToTopIcon: React.FC = () => (
  <svg
    width="80"
    height="100"
    viewBox="0 0 80 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M40 60C40 82.091 22.091 100 0 100H80C57.909 100 40 82.091 40 60Z"
      fill="#8B7FE8"
    />
    <circle cx="35" cy="35" r="25" fill="#7C6FDD" />
    <circle cx="50" cy="40" r="20" fill="#9B8FF5" />
    <path
      d="M30 40L40 30L50 40"
      stroke="white"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="25" cy="15" r="8" fill="#FFB84D" />
    <circle cx="55" cy="20" r="6" fill="#FFB84D" />
  </svg>
);

export default Footer;

