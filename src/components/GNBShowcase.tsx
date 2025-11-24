/**
 * Flamingo Design System - GNB Showcase Component
 * GNB 컴포넌트를 시각적으로 보여주는 컴포넌트
 */

import { useState } from "react";
import { GNB, type GNBMenuItem } from "./GNB";
import "./GNBShowcase.css";

export const GNBShowcase = () => {
  const [activeMenu, setActiveMenu] = useState("dashboard");

  const menuItems: GNBMenuItem[] = [
    { id: "dashboard", label: "Dashboard", active: activeMenu === "dashboard" },
    { id: "earnings", label: "Earnings", active: activeMenu === "earnings" },
    { id: "rides", label: "Rides", active: activeMenu === "rides" },
    { id: "employees", label: "Employees", active: activeMenu === "employees" },
    { id: "vehicles", label: "Vehicles", active: activeMenu === "vehicles" },
    {
      id: "bank-transfers",
      label: "Bank Transfers",
      active: activeMenu === "bank-transfers",
    },
    { id: "invoices", label: "Invoices", active: activeMenu === "invoices" },
  ];

  const handleMenuClick = (id: string) => {
    setActiveMenu(id);
    console.log("메뉴 클릭:", id);
  };

  const menuItemsWithHandlers = menuItems.map((item) => ({
    ...item,
    onClick: () => handleMenuClick(item.id),
  }));

  return (
    <div className="gnb-showcase">
      <h1>GNB (Global Navigation Bar)</h1>
      <p className="subtitle">글로벌 네비게이션 바 컴포넌트</p>

      <section className="gnb-section">
        <h2>기본 GNB</h2>
        <div className="gnb-demo-container">
          <GNB
            onLogoClick={() => console.log("로고 클릭")}
            menuItems={menuItemsWithHandlers}
            userName="홍길동"
            onUserMenuClick={() => console.log("사용자 메뉴 클릭")}
          />
        </div>
        <p className="gnb-description">
          메뉴를 클릭하여 활성 상태를 변경해보세요.
        </p>
      </section>

      <section className="gnb-section">
        <h2>사용자 이름 없이</h2>
        <div className="gnb-demo-container">
          <GNB
            onLogoClick={() => console.log("로고 클릭")}
            menuItems={menuItemsWithHandlers}
          />
        </div>
      </section>

      <section className="gnb-section">
        <h2>메뉴 없이 (로고와 사용자만)</h2>
        <div className="gnb-demo-container">
          <GNB
            onLogoClick={() => console.log("로고 클릭")}
            userName="김철수"
            onUserMenuClick={() => console.log("사용자 메뉴 클릭")}
          />
        </div>
      </section>

      <section className="gnb-section">
        <h2>적은 메뉴 아이템</h2>
        <div className="gnb-demo-container">
          <GNB
            onLogoClick={() => console.log("로고 클릭")}
            menuItems={[
              {
                id: "home",
                label: "Home",
                active: true,
                onClick: () => console.log("Home 클릭"),
              },
              {
                id: "about",
                label: "About",
                onClick: () => console.log("About 클릭"),
              },
              {
                id: "contact",
                label: "Contact",
                onClick: () => console.log("Contact 클릭"),
              },
            ]}
            userName="이영희"
            onUserMenuClick={() => console.log("사용자 메뉴 클릭")}
          />
        </div>
      </section>

      <section className="gnb-section">
        <h2>많은 메뉴 아이템</h2>
        <div className="gnb-demo-container">
          <GNB
            onLogoClick={() => console.log("로고 클릭")}
            menuItems={[
              { id: "1", label: "메뉴 1", active: true },
              { id: "2", label: "메뉴 2" },
              { id: "3", label: "메뉴 3" },
              { id: "4", label: "메뉴 4" },
              { id: "5", label: "메뉴 5" },
              { id: "6", label: "메뉴 6" },
              { id: "7", label: "메뉴 7" },
              { id: "8", label: "메뉴 8" },
              { id: "9", label: "메뉴 9" },
              { id: "10", label: "메뉴 10" },
            ]}
            userName="박민수"
            onUserMenuClick={() => console.log("사용자 메뉴 클릭")}
          />
        </div>
        <p className="gnb-description">
          메뉴가 많을 경우 가로 스크롤이 가능합니다.
        </p>
      </section>

      <section className="gnb-section">
        <h2>반응형 테스트</h2>
        <div className="responsive-demo">
          <div className="device-frame device-frame--desktop">
            <p className="device-label">Desktop (1440px)</p>
            <div className="device-content">
              <GNB
                onLogoClick={() => console.log("로고 클릭")}
                menuItems={menuItemsWithHandlers}
                userName="홍길동"
                onUserMenuClick={() => console.log("사용자 메뉴 클릭")}
              />
            </div>
          </div>

          <div className="device-frame device-frame--tablet">
            <p className="device-label">Tablet (768px)</p>
            <div className="device-content">
              <GNB
                onLogoClick={() => console.log("로고 클릭")}
                menuItems={menuItemsWithHandlers}
                userName="홍길동"
                onUserMenuClick={() => console.log("사용자 메뉴 클릭")}
              />
            </div>
          </div>

          <div className="device-frame device-frame--mobile">
            <p className="device-label">Mobile (375px)</p>
            <div className="device-content">
              <GNB
                onLogoClick={() => console.log("로고 클릭")}
                menuItems={[
                  { id: "home", label: "Home", active: true },
                  { id: "menu", label: "Menu" },
                  { id: "about", label: "About" },
                ]}
                userName="홍길동"
                onUserMenuClick={() => console.log("사용자 메뉴 클릭")}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="gnb-section">
        <h2>코드 사용법</h2>
        <div className="code-examples">
          <div className="code-example">
            <h4>기본 사용</h4>
            <pre>
              {`import { GNB } from './components/GNB';

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', active: true },
  { id: 'earnings', label: 'Earnings' },
  { id: 'rides', label: 'Rides' },
];

<GNB
  onLogoClick={() => navigate('/')}
  menuItems={menuItems}
  userName="홍길동"
  onUserMenuClick={() => openUserMenu()}
/>`}
            </pre>
          </div>

          <div className="code-example">
            <h4>메뉴 클릭 핸들링</h4>
            <pre>
              {`const [activeMenu, setActiveMenu] = useState('dashboard');

const menuItems = [
  { 
    id: 'dashboard', 
    label: 'Dashboard', 
    active: activeMenu === 'dashboard',
    onClick: () => {
      setActiveMenu('dashboard');
      navigate('/dashboard');
    }
  },
  // ... 다른 메뉴들
];

<GNB menuItems={menuItems} />`}
            </pre>
          </div>

          <div className="code-example">
            <h4>커스텀 로고</h4>
            <pre>
              {`<GNB
  logo={<img src="/logo.png" alt="Logo" />}
  menuItems={menuItems}
  userName="홍길동"
/>`}
            </pre>
          </div>

          <div className="code-example">
            <h4>최소 구성</h4>
            <pre>
              {`// 로고만
<GNB onLogoClick={() => navigate('/')} />

// 로고와 메뉴만
<GNB 
  onLogoClick={() => navigate('/')}
  menuItems={menuItems} 
/>

// 로고와 사용자만
<GNB 
  onLogoClick={() => navigate('/')}
  userName="홍길동"
  onUserMenuClick={() => openUserMenu()}
/>`}
            </pre>
          </div>
        </div>
      </section>

      <section className="gnb-section">
        <h2>실전 예제</h2>
        <div className="example-container">
          <h3>Driver Portal 예제</h3>
          <div className="gnb-demo-container">
            <GNB
              onLogoClick={() => alert("홈으로 이동")}
              menuItems={[
                {
                  id: "dashboard",
                  label: "Dashboard",
                  active: activeMenu === "dashboard",
                  onClick: () => {
                    setActiveMenu("dashboard");
                    alert("Dashboard로 이동");
                  },
                },
                {
                  id: "earnings",
                  label: "Earnings",
                  active: activeMenu === "earnings",
                  onClick: () => {
                    setActiveMenu("earnings");
                    alert("Earnings로 이동");
                  },
                },
                {
                  id: "rides",
                  label: "Rides",
                  active: activeMenu === "rides",
                  onClick: () => {
                    setActiveMenu("rides");
                    alert("Rides로 이동");
                  },
                },
                {
                  id: "employees",
                  label: "Employees",
                  active: activeMenu === "employees",
                  onClick: () => {
                    setActiveMenu("employees");
                    alert("Employees로 이동");
                  },
                },
                {
                  id: "vehicles",
                  label: "Vehicles",
                  active: activeMenu === "vehicles",
                  onClick: () => {
                    setActiveMenu("vehicles");
                    alert("Vehicles로 이동");
                  },
                },
                {
                  id: "bank-transfers",
                  label: "Bank Transfers",
                  active: activeMenu === "bank-transfers",
                  onClick: () => {
                    setActiveMenu("bank-transfers");
                    alert("Bank Transfers로 이동");
                  },
                },
                {
                  id: "invoices",
                  label: "Invoices",
                  active: activeMenu === "invoices",
                  onClick: () => {
                    setActiveMenu("invoices");
                    alert("Invoices로 이동");
                  },
                },
              ]}
              userName="Driver Name"
              onUserMenuClick={() => alert("사용자 메뉴 열기")}
            />
          </div>
          <div className="example-content">
            <h4>현재 활성 메뉴: {activeMenu}</h4>
            <p>메뉴를 클릭하여 활성 상태를 변경해보세요.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default GNBShowcase;

