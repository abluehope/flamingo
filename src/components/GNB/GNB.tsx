/**
 * Flamingo Design System - GNB (Global Navigation Bar) Component
 * 글로벌 네비게이션 바 컴포넌트
 */

import React from "react";
import "./GNB.css";

export interface GNBMenuItem {
  /** 메뉴 아이템 ID */
  id: string;
  /** 메뉴 아이템 레이블 */
  label: string;
  /** 클릭 핸들러 */
  onClick?: () => void;
  /** 활성 상태 */
  active?: boolean;
}

export interface GNBProps {
  /** 로고 클릭 핸들러 */
  onLogoClick?: () => void;
  /** 메뉴 아이템 리스트 */
  menuItems?: GNBMenuItem[];
  /** 사용자 이름 */
  userName?: string;
  /** 사용자 메뉴 클릭 핸들러 */
  onUserMenuClick?: () => void;
  /** 커스텀 로고 컴포넌트 */
  logo?: React.ReactNode;
  /** 커스텀 클래스명 */
  className?: string;
}

export const GNB: React.FC<GNBProps> = ({
  onLogoClick,
  menuItems = [],
  userName,
  onUserMenuClick,
  logo,
  className = "",
}) => {
  const containerClassNames = ["flamingo-gnb", className]
    .filter(Boolean)
    .join(" ");

  return (
    <nav className={containerClassNames}>
      <div className="flamingo-gnb__container">
        {/* Logo */}
        <div
          className="flamingo-gnb__logo"
          onClick={onLogoClick}
          role={onLogoClick ? "button" : undefined}
          tabIndex={onLogoClick ? 0 : undefined}
        >
          {logo || <DefaultLogo />}
        </div>

        {/* Menu Items */}
        {menuItems.length > 0 && (
          <ul className="flamingo-gnb__menu">
            {menuItems.map((item) => (
              <li key={item.id} className="flamingo-gnb__menu-list-item">
                <a
                  className={`flamingo-gnb__menu-item ${
                    item.active ? "flamingo-gnb__menu-item--active" : ""
                  }`}
                  onClick={item.onClick}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      item.onClick?.();
                    }
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        )}

        {/* User Menu */}
        {userName && (
          <div
            className="flamingo-gnb__user"
            onClick={onUserMenuClick}
            role={onUserMenuClick ? "button" : undefined}
            tabIndex={onUserMenuClick ? 0 : undefined}
          >
            <span className="flamingo-gnb__user-name">{userName}</span>
            <svg
              className="flamingo-gnb__user-icon"
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M5 8.33333C5.46024 8.33333 5.83333 7.96024 5.83333 7.5C5.83333 7.03976 5.46024 6.66667 5 6.66667C4.53976 6.66667 4.16667 7.03976 4.16667 7.5C4.16667 7.96024 4.53976 8.33333 5 8.33333Z"
                fill="currentColor"
              />
              <path
                d="M10 8.33333C10.4602 8.33333 10.8333 7.96024 10.8333 7.5C10.8333 7.03976 10.4602 6.66667 10 6.66667C9.53976 6.66667 9.16667 7.03976 9.16667 7.5C9.16667 7.96024 9.53976 8.33333 10 8.33333Z"
                fill="currentColor"
              />
              <path
                d="M15 8.33333C15.4602 8.33333 15.8333 7.96024 15.8333 7.5C15.8333 7.03976 15.4602 6.66667 15 6.66667C14.5398 6.66667 14.1667 7.03976 14.1667 7.5C14.1667 7.96024 14.5398 8.33333 15 8.33333Z"
                fill="currentColor"
              />
            </svg>
          </div>
        )}
      </div>
    </nav>
  );
};

// 기본 로고 컴포넌트
const DefaultLogo: React.FC = () => {
  return (
    <div className="flamingo-gnb__default-logo">
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="36" height="36" rx="8" fill="#FF2773" />
        <path
          d="M18 10C16.067 10 14.5 11.567 14.5 13.5V15.5H13.5C12.6716 15.5 12 16.1716 12 17V24C12 24.8284 12.6716 25.5 13.5 25.5H22.5C23.3284 25.5 24 24.8284 24 24V17C24 16.1716 23.3284 15.5 22.5 15.5H21.5V13.5C21.5 11.567 19.933 10 18 10ZM16 13.5C16 12.3954 16.8954 11.5 18 11.5C19.1046 11.5 20 12.3954 20 13.5V15.5H16V13.5Z"
          fill="white"
        />
      </svg>
    </div>
  );
};

export default GNB;

