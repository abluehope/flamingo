/**
 * Flamingo Design System - Color Palette Component
 * 컬러 팔레트를 시각적으로 보여주는 컴포넌트
 */

import { colors } from '../styles/colors';
import './ColorPalette.css';

interface ColorCardProps {
  name: string;
  color: string;
  category: string;
}

const ColorCard = ({ name, color, category }: ColorCardProps) => {
  return (
    <div className="color-card">
      <div className="color-preview" style={{ backgroundColor: color }} />
      <div className="color-info">
        <p className="color-name">{name}</p>
        <p className="color-value">{color}</p>
      </div>
    </div>
  );
};

export const ColorPalette = () => {
  return (
    <div className="color-palette">
      <h1>Flamingo Design System</h1>
      <p className="subtitle">컬러 시스템</p>

      <section className="color-section">
        <h2>Brand</h2>
        <div className="color-grid">
          <ColorCard name="Brand Primary" color={colors.brand.primary} category="brand" />
          <ColorCard name="Brand Primary Light" color={colors.brand.primaryLight} category="brand" />
          <ColorCard name="Brand Secondary" color={colors.brand.secondary} category="brand" />
          <ColorCard name="Brand Secondary Light" color={colors.brand.secondaryLight} category="brand" />
        </div>
      </section>

      <section className="color-section">
        <h2>UI Text</h2>
        <div className="color-grid">
          <ColorCard name="Text Primary" color={colors.text.primary} category="text" />
          <ColorCard name="Text Secondary" color={colors.text.secondary} category="text" />
          <ColorCard name="Text Tertiary" color={colors.text.tertiary} category="text" />
          <ColorCard name="Text Success" color={colors.text.success} category="text" />
          <ColorCard name="Text Error" color={colors.text.error} category="text" />
          <ColorCard name="Text White" color={colors.text.white} category="text" />
          <ColorCard name="Text Link" color={colors.text.link} category="text" />
        </div>
      </section>

      <section className="color-section">
        <h2>UI Element</h2>
        <div className="color-grid">
          <ColorCard name="Element Primary" color={colors.element.primary} category="element" />
          <ColorCard name="Element Secondary" color={colors.element.secondary} category="element" />
          <ColorCard name="Element Tertiary" color={colors.element.tertiary} category="element" />
          <ColorCard name="Element Success" color={colors.element.success} category="element" />
          <ColorCard name="Element Error" color={colors.element.error} category="element" />
          <ColorCard name="Element Neutral" color={colors.element.neutral} category="element" />
          <ColorCard name="Element Overlay" color={colors.element.overlay} category="element" />
        </div>
      </section>
    </div>
  );
};

export default ColorPalette;

