/**
 * Flamingo Design System - Card Component
 * 카드 컴포넌트
 */

import React, { forwardRef } from "react";
import "./Card.css";

export type CardVariant = "inline" | "elevated" | "outlined" | "selected";
export type CardElevation = 1 | 2;

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 카드 변형 */
  variant?: CardVariant;
  /** 엘리베이션 레벨 (variant가 'elevated'일 때만 적용) */
  elevation?: CardElevation;
  /** 클릭 가능 여부 */
  clickable?: boolean;
  /** 호버 효과 */
  hoverable?: boolean;
  /** 카드 내부 패딩 */
  padding?: "none" | "small" | "medium" | "large";
  /** 전체 너비 */
  fullWidth?: boolean;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      variant = "elevated",
      elevation = 1,
      clickable = false,
      hoverable = true,
      padding = "medium",
      fullWidth = false,
      className = "",
      children,
      ...props
    },
    ref
  ) => {
    const classNames = [
      "flamingo-card",
      `flamingo-card--${variant}`,
      variant === "elevated" && `flamingo-card--elevation-${elevation}`,
      clickable && "flamingo-card--clickable",
      hoverable && "flamingo-card--hoverable",
      `flamingo-card--padding-${padding}`,
      fullWidth && "flamingo-card--full-width",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <div ref={ref} className={classNames} {...props}>
        {children}
      </div>
    );
  }
);

Card.displayName = "Card";

export default Card;

