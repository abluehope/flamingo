/**
 * Flamingo Design System - RadioGroup Component
 * 라디오 버튼 그룹 컴포넌트
 */

import React from 'react';
import './RadioGroup.css';

export interface RadioGroupOption {
  label: string;
  value: string;
  disabled?: boolean;
}

export interface RadioGroupProps {
  /** 라디오 그룹 이름 */
  name: string;
  /** 라디오 옵션 목록 */
  options: RadioGroupOption[];
  /** 선택된 값 */
  value?: string;
  /** 값 변경 핸들러 */
  onChange?: (value: string) => void;
  /** 그룹 레이블 */
  label?: string;
  /** 방향 (세로/가로) */
  direction?: 'vertical' | 'horizontal';
  /** 에러 상태 */
  error?: boolean;
  /** 에러 메시지 */
  errorMessage?: string;
  /** 비활성화 */
  disabled?: boolean;
  /** 커스텀 클래스명 */
  className?: string;
}

export const RadioGroup: React.FC<RadioGroupProps> = ({
  name,
  options,
  value,
  onChange,
  label,
  direction = 'vertical',
  error = false,
  errorMessage,
  disabled = false,
  className = '',
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (onChange) {
      onChange(e.target.value);
    }
  };

  const containerClassNames = [
    'flamingo-radio-group',
    `flamingo-radio-group--${direction}`,
    error && 'flamingo-radio-group--error',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <fieldset className={containerClassNames}>
      {label && <legend className="flamingo-radio-group__label">{label}</legend>}
      
      <div className="flamingo-radio-group__options">
        {options.map((option) => (
          <label
            key={option.value}
            className={`flamingo-radio-group__option ${
              (disabled || option.disabled) ? 'flamingo-radio-group__option--disabled' : ''
            }`}
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={handleChange}
              disabled={disabled || option.disabled}
              className="flamingo-radio"
            />
            <span className="flamingo-radio__circle">
              <span className="flamingo-radio__inner" />
            </span>
            <span className="flamingo-radio__label">{option.label}</span>
          </label>
        ))}
      </div>

      {error && errorMessage && (
        <p className="flamingo-radio-group__error-message">{errorMessage}</p>
      )}
    </fieldset>
  );
};

export default RadioGroup;

