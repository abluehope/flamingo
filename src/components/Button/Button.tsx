/**
 * Flamingo Design System - Button Component
 * 버튼 컴포넌트
 */

import React from 'react';
import './Button.css';

export type ButtonVariant = 'primary' | 'secondary';
export type ButtonType = 'default' | 'outline' | 'minimal';
export type ButtonState = 'success' | 'error' | 'loading';
export type ButtonSize = 'small' | 'medium' | 'large';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** 버튼 변형 */
  variant?: ButtonVariant;
  /** 버튼 타입 */
  buttonType?: ButtonType;
  /** 버튼 상태 */
  state?: ButtonState;
  /** 버튼 크기 */
  size?: ButtonSize;
  /** 아이콘만 표시 */
  iconOnly?: boolean;
  /** 아이콘 (선택사항) */
  icon?: React.ReactNode;
  /** 비활성화 */
  disabled?: boolean;
  /** 전체 너비 */
  fullWidth?: boolean;
  /** 자식 요소 */
  children?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      buttonType = 'default',
      state,
      size = 'medium',
      iconOnly = false,
      icon,
      disabled = false,
      fullWidth = false,
      className = '',
      children,
      ...props
    },
    ref
  ) => {
    const classNames = [
      'flamingo-button',
      `flamingo-button--${variant}`,
      `flamingo-button--${buttonType}`,
      `flamingo-button--${size}`,
      state && `flamingo-button--${state}`,
      iconOnly && 'flamingo-button--icon-only',
      disabled && 'flamingo-button--disabled',
      fullWidth && 'flamingo-button--full-width',
      className,
    ]
      .filter(Boolean)
      .join(' ');

    const renderContent = () => {
      if (state === 'loading') {
        return (
          <span className="flamingo-button__loader">
            <span className="flamingo-button__spinner" />
          </span>
        );
      }

      if (state === 'success') {
        return (
          <span className="flamingo-button__icon">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path
                d="M16.6668 5L7.50016 14.1667L3.3335 10"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        );
      }

      if (state === 'error') {
        return (
          <span className="flamingo-button__icon">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <circle
                cx="10"
                cy="10"
                r="8"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <circle cx="7" cy="8" r="1" fill="currentColor" />
              <circle cx="13" cy="8" r="1" fill="currentColor" />
              <path
                d="M7 13C7.5 12 8.5 11 10 11C11.5 11 12.5 12 13 13"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </span>
        );
      }

      if (iconOnly && icon) {
        return <span className="flamingo-button__icon">{icon}</span>;
      }

      return (
        <>
          {icon && <span className="flamingo-button__icon">{icon}</span>}
          {children && <span className="flamingo-button__label">{children}</span>}
        </>
      );
    };

    return (
      <button
        ref={ref}
        className={classNames}
        disabled={disabled || state === 'loading'}
        {...props}
      >
        {renderContent()}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;

