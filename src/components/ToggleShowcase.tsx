/**
 * Flamingo Design System - Toggle Showcase Component
 * 토글 스위치 컴포넌트를 시각적으로 보여주는 컴포넌트
 */

import { useState } from "react";
import { Toggle } from "./Toggle";
import "./ToggleShowcase.css";

export const ToggleShowcase = () => {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [autoSave, setAutoSave] = useState(true);
  const [bluetooth, setBluetooth] = useState(false);
  const [wifi, setWifi] = useState(true);

  return (
    <div className="toggle-showcase">
      <h1>Toggles</h1>
      <p className="subtitle">토글 스위치 컴포넌트 시스템</p>

      <section className="toggle-section">
        <h2>States (상태)</h2>
        <div className="toggle-demo-grid">
          <div className="toggle-demo">
            <Toggle />
            <p className="toggle-demo-label">Toggle (OFF)</p>
          </div>
          <div className="toggle-demo">
            <Toggle className="hover-demo" />
            <p className="toggle-demo-label">Hover</p>
          </div>
          <div className="toggle-demo">
            <Toggle checked readOnly />
            <p className="toggle-demo-label">Active (ON)</p>
          </div>
          <div className="toggle-demo">
            <Toggle disabled />
            <p className="toggle-demo-label">Disable OFF</p>
          </div>
          <div className="toggle-demo">
            <Toggle checked disabled />
            <p className="toggle-demo-label">Disable ON</p>
          </div>
        </div>
      </section>

      <section className="toggle-section">
        <h2>Sizes (크기)</h2>
        <div className="toggle-demo-grid">
          <div className="toggle-demo">
            <Toggle size="small" label="Small" />
          </div>
          <div className="toggle-demo">
            <Toggle size="medium" label="Medium (기본)" />
          </div>
          <div className="toggle-demo">
            <Toggle size="large" label="Large" />
          </div>
        </div>
      </section>

      <section className="toggle-section">
        <h2>With Labels (레이블)</h2>
        <div className="toggle-examples">
          <div className="toggle-example-box">
            <h3>레이블 오른쪽 (기본)</h3>
            <div className="toggle-list">
              <Toggle label="알림 받기" />
              <Toggle label="다크 모드" />
              <Toggle label="자동 저장" checked readOnly />
            </div>
          </div>

          <div className="toggle-example-box">
            <h3>레이블 왼쪽</h3>
            <div className="toggle-list">
              <Toggle label="알림 받기" labelPosition="left" />
              <Toggle label="다크 모드" labelPosition="left" />
              <Toggle label="자동 저장" labelPosition="left" checked readOnly />
            </div>
          </div>

          <div className="toggle-example-box">
            <h3>레이블 없음</h3>
            <div className="toggle-list-horizontal">
              <Toggle />
              <Toggle checked readOnly />
              <Toggle disabled />
            </div>
          </div>
        </div>
      </section>

      <section className="toggle-section">
        <h2>Text Options (텍스트 옵션)</h2>
        <div className="toggle-examples">
          <div className="toggle-example-box">
            <h3>기본 ON/OFF</h3>
            <div className="toggle-list">
              <Toggle label="기본 텍스트" />
              <Toggle label="ON 상태" checked readOnly />
            </div>
          </div>

          <div className="toggle-example-box">
            <h3>텍스트 숨김</h3>
            <div className="toggle-list">
              <Toggle label="텍스트 없음" showText={false} />
              <Toggle
                label="텍스트 없음 ON"
                showText={false}
                checked
                readOnly
              />
            </div>
          </div>

          <div className="toggle-example-box">
            <h3>커스텀 텍스트</h3>
            <div className="toggle-list">
              <Toggle label="예/아니오" onText="예" offText="아니오" />
              <Toggle
                label="활성/비활성"
                onText="활성"
                offText="비활성"
                checked
                readOnly
              />
            </div>
          </div>
        </div>
      </section>

      <section className="toggle-section">
        <h2>Interactive Examples (인터랙티브 예제)</h2>

        <div className="toggle-examples">
          <div className="toggle-example-box">
            <h3>설정 토글</h3>
            <div className="toggle-list">
              <Toggle
                label="알림 받기"
                checked={notifications}
                onChange={(e) => setNotifications(e.target.checked)}
              />
              <Toggle
                label="다크 모드"
                checked={darkMode}
                onChange={(e) => setDarkMode(e.target.checked)}
              />
              <Toggle
                label="자동 저장"
                checked={autoSave}
                onChange={(e) => setAutoSave(e.target.checked)}
              />
            </div>
            <div className="settings-summary">
              <p>알림: {notifications ? "켜짐" : "꺼짐"}</p>
              <p>다크모드: {darkMode ? "켜짐" : "꺼짐"}</p>
              <p>자동저장: {autoSave ? "켜짐" : "꺼짐"}</p>
            </div>
          </div>

          <div className="toggle-example-box">
            <h3>연결 설정</h3>
            <div className="toggle-list">
              <Toggle
                label="Wi-Fi"
                checked={wifi}
                onChange={(e) => setWifi(e.target.checked)}
                size="large"
              />
              <Toggle
                label="Bluetooth"
                checked={bluetooth}
                onChange={(e) => setBluetooth(e.target.checked)}
                size="large"
              />
              <Toggle label="비행기 모드" disabled size="large" />
            </div>
          </div>

          <div className="toggle-example-box">
            <h3>권한 설정</h3>
            <div className="toggle-list">
              <Toggle label="카메라 접근" defaultChecked />
              <Toggle label="마이크 접근" defaultChecked />
              <Toggle label="위치 정보" />
              <Toggle label="연락처 접근" />
            </div>
          </div>
        </div>
      </section>

      <section className="toggle-section">
        <h2>실전 예제</h2>
        <div className="examples-container">
          <div className="example-box">
            <h3>사용자 프로필 설정</h3>
            <div className="settings-group">
              <div className="setting-item">
                <div className="setting-info">
                  <h4>이메일 알림</h4>
                  <p>새로운 메시지가 도착하면 이메일로 알림을 받습니다.</p>
                </div>
                <Toggle size="large" defaultChecked />
              </div>
              <div className="setting-item">
                <div className="setting-info">
                  <h4>푸시 알림</h4>
                  <p>앱에서 실시간 푸시 알림을 받습니다.</p>
                </div>
                <Toggle size="large" />
              </div>
              <div className="setting-item">
                <div className="setting-info">
                  <h4>프로필 공개</h4>
                  <p>다른 사용자에게 내 프로필을 공개합니다.</p>
                </div>
                <Toggle size="large" defaultChecked />
              </div>
            </div>
          </div>

          <div className="example-box">
            <h3>앱 설정</h3>
            <div className="settings-group">
              <div className="setting-item">
                <div className="setting-info">
                  <h4>자동 업데이트</h4>
                  <p>앱을 자동으로 업데이트합니다.</p>
                </div>
                <Toggle size="large" defaultChecked />
              </div>
              <div className="setting-item">
                <div className="setting-info">
                  <h4>데이터 절약 모드</h4>
                  <p>모바일 데이터 사용량을 줄입니다.</p>
                </div>
                <Toggle size="large" />
              </div>
            </div>
          </div>

          <div className="example-box">
            <h3>개인정보 설정</h3>
            <div className="settings-group">
              <div className="setting-item">
                <div className="setting-info">
                  <h4>쿠키 허용</h4>
                  <p>웹사이트 쿠키를 허용합니다.</p>
                </div>
                <Toggle size="large" defaultChecked />
              </div>
              <div className="setting-item">
                <div className="setting-info">
                  <h4>위치 추적</h4>
                  <p>위치 기반 서비스를 사용합니다.</p>
                </div>
                <Toggle size="large" />
              </div>
              <div className="setting-item">
                <div className="setting-info">
                  <h4>마케팅 정보 수신</h4>
                  <p>마케팅 및 프로모션 정보를 받습니다.</p>
                </div>
                <Toggle size="large" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="toggle-section">
        <h2>코드 사용법</h2>
        <div className="code-examples">
          <div className="code-example">
            <h4>기본 사용</h4>
            <pre>
              {`import { Toggle } from './components/Toggle';

<Toggle />

<Toggle label="알림 받기" />`}
            </pre>
          </div>

          <div className="code-example">
            <h4>제어 컴포넌트</h4>
            <pre>
              {`const [checked, setChecked] = useState(false);

<Toggle 
  label="다크 모드"
  checked={checked}
  onChange={(e) => setChecked(e.target.checked)}
/>`}
            </pre>
          </div>

          <div className="code-example">
            <h4>크기 변경</h4>
            <pre>
              {`<Toggle size="small" label="작은 크기" />
<Toggle size="medium" label="중간 크기" />
<Toggle size="large" label="큰 크기" />`}
            </pre>
          </div>

          <div className="code-example">
            <h4>레이블 위치</h4>
            <pre>
              {`// 레이블 오른쪽 (기본)
<Toggle label="설정" />

// 레이블 왼쪽
<Toggle 
  label="설정" 
  labelPosition="left" 
/>`}
            </pre>
          </div>

          <div className="code-example">
            <h4>텍스트 옵션</h4>
            <pre>
              {`// 텍스트 숨김
<Toggle 
  label="설정" 
  showText={false} 
/>

// 커스텀 텍스트
<Toggle 
  label="설정"
  onText="예"
  offText="아니오"
/>`}
            </pre>
          </div>

          <div className="code-example">
            <h4>비활성화</h4>
            <pre>
              {`<Toggle label="비활성화" disabled />

<Toggle 
  label="비활성화 + ON"
  checked
  disabled 
/>`}
            </pre>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ToggleShowcase;
