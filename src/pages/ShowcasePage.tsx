/**
 * Showcase Page - 디자인 시스템 컴포넌트 쇼케이스
 */

import { useState } from "react";
import ColorPalette from "../components/ColorPalette";
import TypographyShowcase from "../components/TypographyShowcase";
import ShadowShowcase from "../components/ShadowShowcase";
import ButtonShowcase from "../components/ButtonShowcase";
import InputShowcase from "../components/InputShowcase";
import SelectShowcase from "../components/SelectShowcase";
import TextareaShowcase from "../components/TextareaShowcase";
import CheckboxShowcase from "../components/CheckboxShowcase";
import RadioShowcase from "../components/RadioShowcase";
import ToggleShowcase from "../components/ToggleShowcase";
import CardShowcase from "../components/CardShowcase";
import GNBShowcase from "../components/GNBShowcase";
import FooterShowcase from "../components/FooterShowcase";
import "./ShowcasePage.css";

type TabType =
  | "colors"
  | "typography"
  | "shadows"
  | "buttons"
  | "inputs"
  | "selects"
  | "textareas"
  | "checkboxes"
  | "radios"
  | "toggles"
  | "cards"
  | "gnb"
  | "footer";

function ShowcasePage() {
  const [activeTab, setActiveTab] = useState<TabType>("colors");

  return (
    <div className="showcase-page">
      <nav className="showcase-nav">
        <button
          className={`nav-button ${activeTab === "colors" ? "active" : ""}`}
          onClick={() => setActiveTab("colors")}
        >
          컬러
        </button>
        <button
          className={`nav-button ${activeTab === "typography" ? "active" : ""}`}
          onClick={() => setActiveTab("typography")}
        >
          타이포그래피
        </button>
        <button
          className={`nav-button ${activeTab === "shadows" ? "active" : ""}`}
          onClick={() => setActiveTab("shadows")}
        >
          섀도우
        </button>
        <button
          className={`nav-button ${activeTab === "buttons" ? "active" : ""}`}
          onClick={() => setActiveTab("buttons")}
        >
          버튼
        </button>
        <button
          className={`nav-button ${activeTab === "inputs" ? "active" : ""}`}
          onClick={() => setActiveTab("inputs")}
        >
          인풋
        </button>
        <button
          className={`nav-button ${activeTab === "selects" ? "active" : ""}`}
          onClick={() => setActiveTab("selects")}
        >
          셀렉트
        </button>
        <button
          className={`nav-button ${activeTab === "textareas" ? "active" : ""}`}
          onClick={() => setActiveTab("textareas")}
        >
          텍스트영역
        </button>
        <button
          className={`nav-button ${activeTab === "checkboxes" ? "active" : ""}`}
          onClick={() => setActiveTab("checkboxes")}
        >
          체크박스
        </button>
        <button
          className={`nav-button ${activeTab === "radios" ? "active" : ""}`}
          onClick={() => setActiveTab("radios")}
        >
          라디오
        </button>
        <button
          className={`nav-button ${activeTab === "toggles" ? "active" : ""}`}
          onClick={() => setActiveTab("toggles")}
        >
          토글
        </button>
        <button
          className={`nav-button ${activeTab === "cards" ? "active" : ""}`}
          onClick={() => setActiveTab("cards")}
        >
          카드
        </button>
        <button
          className={`nav-button ${activeTab === "gnb" ? "active" : ""}`}
          onClick={() => setActiveTab("gnb")}
        >
          GNB
        </button>
        <button
          className={`nav-button ${activeTab === "footer" ? "active" : ""}`}
          onClick={() => setActiveTab("footer")}
        >
          Footer
        </button>
      </nav>

      {activeTab === "colors" && <ColorPalette />}
      {activeTab === "typography" && <TypographyShowcase />}
      {activeTab === "shadows" && <ShadowShowcase />}
      {activeTab === "buttons" && <ButtonShowcase />}
      {activeTab === "inputs" && <InputShowcase />}
      {activeTab === "selects" && <SelectShowcase />}
      {activeTab === "textareas" && <TextareaShowcase />}
      {activeTab === "checkboxes" && <CheckboxShowcase />}
      {activeTab === "radios" && <RadioShowcase />}
      {activeTab === "toggles" && <ToggleShowcase />}
      {activeTab === "cards" && <CardShowcase />}
      {activeTab === "gnb" && <GNBShowcase />}
      {activeTab === "footer" && <FooterShowcase />}
    </div>
  );
}

export default ShowcasePage;

