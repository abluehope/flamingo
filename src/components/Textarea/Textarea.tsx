/**
 * Flamingo Design System - Textarea Component
 * 텍스트 영역 컴포넌트
 */

import React, { forwardRef, useState } from 'react';
import './Textarea.css';

export type TextareaState = 'error' | 'success';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** 텍스트 영역 상태 */
  state?: TextareaState;
  /** 레이블 */
  label?: string;
  /** 에러 메시지 */
  errorMessage?: string;
  /** 성공 메시지 */
  successMessage?: string;
  /** 전체 너비 */
  fullWidth?: boolean;
  /** 리사이즈 옵션 */
  resize?: 'none' | 'vertical' | 'horizontal' | 'both';
  /** 문자 수 카운터 표시 */
  showCharCount?: boolean;
  /** 최대 문자 수 */
  maxLength?: number;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      state,
      label,
      errorMessage,
      successMessage,
      fullWidth = false,
      resize = 'vertical',
      showCharCount = false,
      maxLength,
      disabled = false,
      className = '',
      value,
      onChange,
      ...props
    },
    ref
  ) => {
    const [isFocused, setIsFocused] = useState(false);
    const [charCount, setCharCount] = useState(
      value ? String(value).length : 0
    );

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      setCharCount(e.target.value.length);
      if (onChange) {
        onChange(e);
      }
    };

    const containerClassNames = [
      'flamingo-textarea-container',
      fullWidth && 'flamingo-textarea-container--full-width',
      className,
    ]
      .filter(Boolean)
      .join(' ');

    const wrapperClassNames = [
      'flamingo-textarea-wrapper',
      state && `flamingo-textarea-wrapper--${state}`,
      isFocused && 'flamingo-textarea-wrapper--focused',
      disabled && 'flamingo-textarea-wrapper--disabled',
    ]
      .filter(Boolean)
      .join(' ');

    const renderIcon = () => {
      if (state === 'error') {
        return (
          <span className="flamingo-textarea__icon flamingo-textarea__icon--error">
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

      if (state === 'success') {
        return (
          <span className="flamingo-textarea__icon flamingo-textarea__icon--success">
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

      return null;
    };

    return (
      <div className={containerClassNames}>
        {label && (
          <label className="flamingo-textarea__label" htmlFor={props.id}>
            {label}
          </label>
        )}

        <div className={wrapperClassNames}>
          <textarea
            ref={ref}
            disabled={disabled}
            className={`flamingo-textarea flamingo-textarea--resize-${resize}`}
            maxLength={maxLength}
            value={value}
            onChange={handleChange}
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

        <div className="flamingo-textarea__footer">
          {state === 'error' && errorMessage && (
            <p className="flamingo-textarea__message flamingo-textarea__message--error">
              {errorMessage}
            </p>
          )}

          {state === 'success' && successMessage && (
            <p className="flamingo-textarea__message flamingo-textarea__message--success">
              {successMessage}
            </p>
          )}

          {showCharCount && maxLength && (
            <p className="flamingo-textarea__char-count">
              {charCount} / {maxLength}
            </p>
          )}
        </div>
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';

export default Textarea;

