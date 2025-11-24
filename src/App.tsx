import { useState } from "react";
import LandingPage from "./pages/LandingPage";
import ShowcasePage from "./pages/ShowcasePage";
import "./App.css";

type ViewType = "landing" | "showcase";

function App() {
  const [currentView, setCurrentView] = useState<ViewType>("landing");

  return (
    <div className="App">
      {/* View Switcher */}
      <div className="view-switcher">
        <button
          className={`view-button ${currentView === "landing" ? "active" : ""}`}
          onClick={() => setCurrentView("landing")}
        >
          🏠 랜딩 페이지
        </button>
        <button
          className={`view-button ${
            currentView === "showcase" ? "active" : ""
          }`}
          onClick={() => setCurrentView("showcase")}
        >
          🎨 디자인 시스템
        </button>
      </div>

      {/* Render Current View */}
      {currentView === "landing" && <LandingPage />}
      {currentView === "showcase" && <ShowcasePage />}
    </div>
  );
}

export default App;
