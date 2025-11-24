/**
 * Flamingo Design System - Checkbox Component
 * 체크박스 컴포넌트
 */

import React, { forwardRef } from 'react';
import './Checkbox.css';

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  /** 체크박스 레이블 */
  label?: string;
  /** 불확정 상태 (일부만 선택된 상태) */
  indeterminate?: boolean;
  /** 에러 상태 */
  error?: boolean;
  /** 에러 메시지 */
  errorMessage?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      label,
      indeterminate = false,
      error = false,
      errorMessage,
      disabled = false,
      className = '',
      id,
      ...props
    },
    ref
  ) => {
    const checkboxId = id || `checkbox-${Math.random().toString(36).substr(2, 9)}`;

    const containerClassNames = [
      'flamingo-checkbox-container',
      error && 'flamingo-checkbox-container--error',
      className,
    ]
      .filter(Boolean)
      .join(' ');

    const wrapperClassNames = [
      'flamingo-checkbox-wrapper',
      disabled && 'flamingo-checkbox-wrapper--disabled',
    ]
      .filter(Boolean)
      .join(' ');

    const checkboxClassNames = [
      'flamingo-checkbox',
      indeterminate && 'flamingo-checkbox--indeterminate',
    ]
      .filter(Boolean)
      .join(' ');

    // indeterminate 상태는 ref를 통해 설정해야 함
    const checkboxRef = React.useCallback(
      (node: HTMLInputElement | null) => {
        if (node) {
          node.indeterminate = indeterminate;
        }
        if (typeof ref === 'function') {
          ref(node);
        } else if (ref) {
          ref.current = node;
        }
      },
      [indeterminate, ref]
    );

    return (
      <div className={containerClassNames}>
        <label className={wrapperClassNames} htmlFor={checkboxId}>
          <input
            ref={checkboxRef}
            type="checkbox"
            id={checkboxId}
            className={checkboxClassNames}
            disabled={disabled}
            {...props}
          />
          <span className="flamingo-checkbox__checkmark">
            {/* Check icon */}
            <svg
              className="flamingo-checkbox__icon flamingo-checkbox__icon--check"
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
            >
              <path
                d="M10 2L4.5 8.5L2 6"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {/* Minus icon for indeterminate */}
            <svg
              className="flamingo-checkbox__icon flamingo-checkbox__icon--minus"
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
            >
              <path
                d="M2 6H10"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </span>
          {label && <span className="flamingo-checkbox__label">{label}</span>}
        </label>

        {error && errorMessage && (
          <p className="flamingo-checkbox__error-message">{errorMessage}</p>
        )}
      </div>
    );
  }
);

Checkbox.displayName = 'Checkbox';

export default Checkbox;

