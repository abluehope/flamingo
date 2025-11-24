/**
 * Flamingo Design System - Input Component
 * 입력 필드 컴포넌트
 */

import React, { forwardRef, useState } from 'react';
import './Input.css';

export type InputState = 'error' | 'success';
export type InputType = 'text' | 'password' | 'email' | 'number' | 'search' | 'date' | 'tel' | 'url';

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** 입력 상태 */
  state?: InputState;
  /** 레이블 */
  label?: string;
  /** 에러 메시지 */
  errorMessage?: string;
  /** 성공 메시지 */
  successMessage?: string;
  /** 아이콘 (오른쪽) */
  icon?: React.ReactNode;
  /** 전체 너비 */
  fullWidth?: boolean;
  /** 비밀번호 표시/숨김 토글 */
  showPasswordToggle?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      state,
      label,
      errorMessage,
      successMessage,
      icon,
      fullWidth = false,
      showPasswordToggle = false,
      type = 'text',
      disabled = false,
      className = '',
      ...props
    },
    ref
  ) => {
    const [showPassword, setShowPassword] = useState(false);
    const [isFocused, setIsFocused] = useState(false);

    const inputType = showPasswordToggle && showPassword ? 'text' : type;

    const containerClassNames = [
      'flamingo-input-container',
      fullWidth && 'flamingo-input-container--full-width',
      className,
    ]
      .filter(Boolean)
      .join(' ');

    const wrapperClassNames = [
      'flamingo-input-wrapper',
      state && `flamingo-input-wrapper--${state}`,
      isFocused && 'flamingo-input-wrapper--focused',
      disabled && 'flamingo-input-wrapper--disabled',
    ]
      .filter(Boolean)
      .join(' ');

    const renderIcon = () => {
      if (state === 'error') {
        return (
          <span className="flamingo-input__icon flamingo-input__icon--error">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path
                d="M10 6.5V10.5M10 13.5H10.01M18 10C18 14.4183 14.4183 18 10 18C5.58172 18 2 14.4183 2 10C2 5.58172 5.58172 2 10 2C14.4183 2 18 5.58172 18 10Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        );
      }

      if (state === 'success') {
        return (
          <span className="flamingo-input__icon flamingo-input__icon--success">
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

      if (showPasswordToggle) {
        return (
          <button
            type="button"
            className="flamingo-input__icon flamingo-input__icon--button"
            onClick={() => setShowPassword(!showPassword)}
            tabIndex={-1}
          >
            {showPassword ? (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path
                  d="M2.5 2.5L17.5 17.5M8.82 8.82C8.28 9.36 8 10.13 8 11C8 12.66 9.34 14 11 14C11.87 14 12.64 13.72 13.18 13.18M11.88 6.07C11.59 6.02 11.3 6 11 6C8.24 6 5.89 7.67 4.16 10.16C4.72 11.09 5.42 11.92 6.24 12.6M15.36 12.76C16.22 11.92 16.94 10.93 17.5 9.84C15.77 7.35 13.42 5.68 10.66 5.68C9.97 5.68 9.3 5.79 8.66 5.99"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path
                  d="M10 6C7.24 6 4.89 7.67 3.16 10.16C4.89 12.65 7.24 14.32 10 14.32C12.76 14.32 15.11 12.65 16.84 10.16C15.11 7.67 12.76 6 10 6Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <circle cx="10" cy="10" r="2" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            )}
          </button>
        );
      }

      if (type === 'search') {
        return (
          <span className="flamingo-input__icon">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <circle
                cx="9"
                cy="9"
                r="6"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M13.5 13.5L17 17"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </span>
        );
      }

      if (type === 'date') {
        return (
          <span className="flamingo-input__icon">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <rect
                x="3"
                y="4"
                width="14"
                height="13"
                rx="2"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M3 8H17M7 2V5M13 2V5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </span>
        );
      }

      if (icon) {
        return <span className="flamingo-input__icon">{icon}</span>;
      }

      return null;
    };

    return (
      <div className={containerClassNames}>
        {label && (
          <label className="flamingo-input__label" htmlFor={props.id}>
            {label}
          </label>
        )}
        
        <div className={wrapperClassNames}>
          <input
            ref={ref}
            type={inputType}
            disabled={disabled}
            className="flamingo-input"
            onFocus={(e) => {
              setIsFocused(true);
              props.onFocus?.(e);
            }}
            onBlur={(e) => {
              setIsFocused(false);
              props.onBlur?.(e);
            }}
            {...props}
          />
          {renderIcon()}
        </div>

        {state === 'error' && errorMessage && (
          <p className="flamingo-input__message flamingo-input__message--error">
            {errorMessage}
          </p>
        )}

        {state === 'success' && successMessage && (
          <p className="flamingo-input__message flamingo-input__message--success">
            {successMessage}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;

