/**
 * Flamingo Design System - Select Component
 * 선택 필드 컴포넌트
 */

import React, { forwardRef, useState, useRef, useEffect } from 'react';
import './Select.css';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  /** 선택 옵션들 */
  options: SelectOption[];
  /** 레이블 */
  label?: string;
  /** Placeholder */
  placeholder?: string;
  /** 전체 너비 */
  fullWidth?: boolean;
  /** 에러 메시지 */
  errorMessage?: string;
  /** 에러 상태 */
  error?: boolean;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      options,
      label,
      placeholder = '선택하세요',
      fullWidth = false,
      errorMessage,
      error = false,
      disabled = false,
      className = '',
      value,
      onChange,
      ...props
    },
    ref
  ) => {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedValue, setSelectedValue] = useState(value || '');
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
      if (value !== undefined) {
        setSelectedValue(value);
      }
    }, [value]);

    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
          setIsOpen(false);
        }
      };

      if (isOpen) {
        document.addEventListener('mousedown', handleClickOutside);
      }

      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }, [isOpen]);

    const containerClassNames = [
      'flamingo-select-container',
      fullWidth && 'flamingo-select-container--full-width',
      className,
    ]
      .filter(Boolean)
      .join(' ');

    const wrapperClassNames = [
      'flamingo-select-wrapper',
      isOpen && 'flamingo-select-wrapper--open',
      error && 'flamingo-select-wrapper--error',
      disabled && 'flamingo-select-wrapper--disabled',
    ]
      .filter(Boolean)
      .join(' ');

    const selectedOption = options.find(opt => opt.value === selectedValue);
    const displayText = selectedOption ? selectedOption.label : placeholder;

    const handleToggle = () => {
      if (!disabled) {
        setIsOpen(!isOpen);
      }
    };

    const handleSelect = (option: SelectOption) => {
      if (option.disabled) return;
      
      setSelectedValue(option.value);
      setIsOpen(false);

      // Trigger onChange event
      if (onChange) {
        const event = {
          target: { value: option.value },
          currentTarget: { value: option.value },
        } as React.ChangeEvent<HTMLSelectElement>;
        onChange(event);
      }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
      if (disabled) return;

      switch (e.key) {
        case 'Enter':
        case ' ':
          e.preventDefault();
          setIsOpen(!isOpen);
          break;
        case 'Escape':
          setIsOpen(false);
          break;
        case 'ArrowDown':
          e.preventDefault();
          if (!isOpen) {
            setIsOpen(true);
          } else {
            // Navigate to next option
            const currentIndex = options.findIndex(opt => opt.value === selectedValue);
            const nextIndex = currentIndex < options.length - 1 ? currentIndex + 1 : 0;
            const nextOption = options[nextIndex];
            if (!nextOption.disabled) {
              handleSelect(nextOption);
            }
          }
          break;
        case 'ArrowUp':
          e.preventDefault();
          if (!isOpen) {
            setIsOpen(true);
          } else {
            // Navigate to previous option
            const currentIndex = options.findIndex(opt => opt.value === selectedValue);
            const prevIndex = currentIndex > 0 ? currentIndex - 1 : options.length - 1;
            const prevOption = options[prevIndex];
            if (!prevOption.disabled) {
              handleSelect(prevOption);
            }
          }
          break;
      }
    };

    return (
      <div className={containerClassNames} ref={containerRef}>
        {label && (
          <label className="flamingo-select__label" htmlFor={props.id}>
            {label}
          </label>
        )}

        {/* Hidden native select for form compatibility */}
        <select
          ref={ref}
          value={selectedValue}
          onChange={onChange}
          disabled={disabled}
          className="flamingo-select__native"
          {...props}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map(option => (
            <option key={option.value} value={option.value} disabled={option.disabled}>
              {option.label}
            </option>
          ))}
        </select>

        {/* Custom select UI */}
        <div
          className={wrapperClassNames}
          onClick={handleToggle}
          onKeyDown={handleKeyDown}
          tabIndex={disabled ? -1 : 0}
          role="button"
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-disabled={disabled}
        >
          <span className={`flamingo-select__value ${!selectedValue ? 'flamingo-select__value--placeholder' : ''}`}>
            {displayText}
          </span>
          
          <span className="flamingo-select__icon">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path
                d="M5 7.5L10 12.5L15 7.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </div>

        {/* Dropdown menu */}
        {isOpen && (
          <div className="flamingo-select__dropdown" role="listbox">
            {options.map(option => (
              <div
                key={option.value}
                className={`flamingo-select__option ${
                  option.value === selectedValue ? 'flamingo-select__option--selected' : ''
                } ${option.disabled ? 'flamingo-select__option--disabled' : ''}`}
                onClick={() => handleSelect(option)}
                role="option"
                aria-selected={option.value === selectedValue}
                aria-disabled={option.disabled}
              >
                {option.label}
              </div>
            ))}
          </div>
        )}

        {error && errorMessage && (
          <p className="flamingo-select__message flamingo-select__message--error">
            {errorMessage}
          </p>
        )}
      </div>
    );
  }
);

Select.displayName = 'Select';

export default Select;

