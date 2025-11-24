/**
 * Flamingo Design System - Toggle (Switch) Component
 * 토글 스위치 컴포넌트
 */

import React, { forwardRef } from "react";
import "./Toggle.css";

export interface ToggleProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
  /** 토글 레이블 */
  label?: string;
  /** 레이블 위치 */
  labelPosition?: "left" | "right";
  /** 크기 */
  size?: "small" | "medium" | "large";
  /** ON/OFF 텍스트 표시 */
  showText?: boolean;
  /** 커스텀 ON 텍스트 */
  onText?: string;
  /** 커스텀 OFF 텍스트 */
  offText?: string;
}

export const Toggle = forwardRef<HTMLInputElement, ToggleProps>(
  (
    {
      label,
      labelPosition = "right",
      size = "medium",
      showText = true,
      onText = "ON",
      offText = "OFF",
      disabled = false,
      className = "",
      id,
      checked,
      ...props
    },
    ref
  ) => {
    const toggleId = id || `toggle-${Math.random().toString(36).substr(2, 9)}`;

    const containerClassNames = [
      "flamingo-toggle-container",
      `flamingo-toggle-container--label-${labelPosition}`,
      className,
    ]
      .filter(Boolean)
      .join(" ");

    const wrapperClassNames = [
      "flamingo-toggle-wrapper",
      `flamingo-toggle-wrapper--${size}`,
      disabled && "flamingo-toggle-wrapper--disabled",
    ]
      .filter(Boolean)
      .join(" ");

    const trackClassNames = [
      "flamingo-toggle__track",
      `flamingo-toggle__track--${size}`,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <div className={containerClassNames}>
        {label && labelPosition === "left" && (
          <label className="flamingo-toggle__label" htmlFor={toggleId}>
            {label}
          </label>
        )}

        <label className={wrapperClassNames} htmlFor={toggleId}>
          <input
            ref={ref}
            type="checkbox"
            id={toggleId}
            className="flamingo-toggle"
            disabled={disabled}
            checked={checked}
            {...props}
          />
          <span className={trackClassNames}>
            {showText && (
              <>
                <span className="flamingo-toggle__text flamingo-toggle__text--on">
                  {onText}
                </span>
                <span className="flamingo-toggle__text flamingo-toggle__text--off">
                  {offText}
                </span>
              </>
            )}
            <span
              className={`flamingo-toggle__thumb flamingo-toggle__thumb--${size}`}
            />
          </span>
        </label>

        {label && labelPosition === "right" && (
          <label className="flamingo-toggle__label" htmlFor={toggleId}>
            {label}
          </label>
        )}
      </div>
    );
  }
);

Toggle.displayName = "Toggle";

export default Toggle;
