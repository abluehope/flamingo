/**
 * Flamingo Design System - Radio Component
 * 라디오 버튼 컴포넌트
 */

import React, { forwardRef } from 'react';
import './Radio.css';

export interface RadioProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  /** 라디오 버튼 레이블 */
  label?: string;
  /** 라디오 버튼 값 */
  value: string;
  /** 에러 상태 */
  error?: boolean;
  /** 에러 메시지 */
  errorMessage?: string;
}

export const Radio = forwardRef<HTMLInputElement, RadioProps>(
  (
    {
      label,
      value,
      error = false,
      errorMessage,
      disabled = false,
      className = '',
      id,
      ...props
    },
    ref
  ) => {
    const radioId = id || `radio-${value}-${Math.random().toString(36).substr(2, 9)}`;

    const containerClassNames = [
      'flamingo-radio-container',
      error && 'flamingo-radio-container--error',
      className,
    ]
      .filter(Boolean)
      .join(' ');

    const wrapperClassNames = [
      'flamingo-radio-wrapper',
      disabled && 'flamingo-radio-wrapper--disabled',
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <div className={containerClassNames}>
        <label className={wrapperClassNames} htmlFor={radioId}>
          <input
            ref={ref}
            type="radio"
            id={radioId}
            value={value}
            className="flamingo-radio"
            disabled={disabled}
            {...props}
          />
          <span className="flamingo-radio__circle">
            <span className="flamingo-radio__inner" />
          </span>
          {label && <span className="flamingo-radio__label">{label}</span>}
        </label>

        {error && errorMessage && (
          <p className="flamingo-radio__error-message">{errorMessage}</p>
        )}
      </div>
    );
  }
);

Radio.displayName = 'Radio';

export default Radio;

