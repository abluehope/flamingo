/**
 * Flamingo Design System - Footer Showcase Component
 * Footer 컴포넌트를 시각적으로 보여주는 컴포넌트
 */

import { Footer, type FooterSection } from "./Footer";
import "./FooterShowcase.css";

export const FooterShowcase = () => {
  const defaultSections: FooterSection[] = [
    {
      id: "help",
      title: "Help center",
      links: [
        {
          id: "faq",
          label: "Frequently Asked Questions",
          onClick: () => console.log("FAQ 클릭"),
        },
        {
          id: "training",
          label: "Driver Training Platform",
          onClick: () => console.log("Training 클릭"),
        },
        {
          id: "support",
          label: "Support",
          onClick: () => console.log("Support 클릭"),
        },
      ],
    },
    {
      id: "company",
      title: "Heetch",
      links: [
        {
          id: "cgu",
          label: "C.G.U",
          onClick: () => console.log("CGU 클릭"),
        },
        {
          id: "privacy",
          label: "Privacy",
          onClick: () => console.log("Privacy 클릭"),
        },
        {
          id: "press",
          label: "Press",
          onClick: () => console.log("Press 클릭"),
        },
        {
          id: "partnership",
          label: "Partnership",
          onClick: () => console.log("Partnership 클릭"),
        },
      ],
    },
  ];

  return (
    <div className="footer-showcase">
      <h1>Footer</h1>
      <p className="subtitle">푸터 컴포넌트</p>

      <section className="footer-section">
        <h2>기본 Footer</h2>
        <div className="footer-demo-container">
          <Footer
            sections={defaultSections}
            copyright="Heetch 2020 ©"
            appStoreUrl="https://apps.apple.com"
            googlePlayUrl="https://play.google.com"
            showAppDownload={true}
            showGoToTop={true}
            onGoToTop={() => console.log("Go to top 클릭")}
          />
        </div>
      </section>

      <section className="footer-section">
        <h2>Go to Top 버튼 없이</h2>
        <div className="footer-demo-container">
          <Footer
            sections={defaultSections}
            copyright="© 2024 Company Name"
            appStoreUrl="https://apps.apple.com"
            googlePlayUrl="https://play.google.com"
            showGoToTop={false}
          />
        </div>
      </section>

      <section className="footer-section">
        <h2>앱 다운로드 섹션 없이</h2>
        <div className="footer-demo-container">
          <Footer
            sections={defaultSections}
            copyright="© 2024 Company Name"
            showAppDownload={false}
            showGoToTop={false}
          />
        </div>
      </section>

      <section className="footer-section">
        <h2>최소 구성</h2>
        <div className="footer-demo-container">
          <Footer
            sections={[
              {
                id: "company",
                title: "Company",
                links: [
                  { id: "about", label: "About", href: "#" },
                  { id: "contact", label: "Contact", href: "#" },
                ],
              },
            ]}
            copyright="© 2024"
            showAppDownload={false}
            showGoToTop={false}
          />
        </div>
      </section>

      <section className="footer-section">
        <h2>많은 섹션</h2>
        <div className="footer-demo-container">
          <Footer
            sections={[
              {
                id: "products",
                title: "Products",
                links: [
                  { id: "product1", label: "Product 1", href: "#" },
                  { id: "product2", label: "Product 2", href: "#" },
                  { id: "product3", label: "Product 3", href: "#" },
                ],
              },
              {
                id: "company",
                title: "Company",
                links: [
                  { id: "about", label: "About Us", href: "#" },
                  { id: "careers", label: "Careers", href: "#" },
                  { id: "contact", label: "Contact", href: "#" },
                ],
              },
              {
                id: "resources",
                title: "Resources",
                links: [
                  { id: "blog", label: "Blog", href: "#" },
                  { id: "docs", label: "Documentation", href: "#" },
                  { id: "support", label: "Support", href: "#" },
                ],
              },
              {
                id: "legal",
                title: "Legal",
                links: [
                  { id: "privacy", label: "Privacy Policy", href: "#" },
                  { id: "terms", label: "Terms of Service", href: "#" },
                ],
              },
            ]}
            copyright="© 2024 Company Name. All rights reserved."
            appStoreUrl="https://apps.apple.com"
            googlePlayUrl="https://play.google.com"
          />
        </div>
      </section>

      <section className="footer-section">
        <h2>코드 사용법</h2>
        <div className="code-examples">
          <div className="code-example">
            <h4>기본 사용</h4>
            <pre>
              {`import { Footer } from './components/Footer';

const sections = [
  {
    id: 'help',
    title: 'Help center',
    links: [
      { id: 'faq', label: 'FAQ', href: '/faq' },
      { id: 'support', label: 'Support', href: '/support' },
    ],
  },
];

<Footer
  sections={sections}
  copyright="© 2024 Company Name"
  appStoreUrl="https://apps.apple.com"
  googlePlayUrl="https://play.google.com"
/>`}
            </pre>
          </div>

          <div className="code-example">
            <h4>클릭 핸들러</h4>
            <pre>
              {`const sections = [
  {
    id: 'help',
    title: 'Help',
    links: [
      { 
        id: 'faq', 
        label: 'FAQ',
        onClick: () => navigate('/faq')
      },
      { 
        id: 'support', 
        label: 'Support',
        onClick: () => openSupportChat()
      },
    ],
  },
];

<Footer sections={sections} />`}
            </pre>
          </div>

          <div className="code-example">
            <h4>Go to Top 커스터마이징</h4>
            <pre>
              {`<Footer
  sections={sections}
  showGoToTop={true}
  onGoToTop={() => {
    window.scrollTo({ 
      top: 0, 
      behavior: 'smooth' 
    });
  }}
/>`}
            </pre>
          </div>

          <div className="code-example">
            <h4>최소 구성</h4>
            <pre>
              {`<Footer
  sections={sections}
  copyright="© 2024"
  showAppDownload={false}
  showGoToTop={false}
/>`}
            </pre>
          </div>
        </div>
      </section>

      <section className="footer-section">
        <h2>실전 예제</h2>
        <div className="example-container">
          <h3>E-commerce 사이트</h3>
          <div className="footer-demo-container">
            <Footer
              sections={[
                {
                  id: "shop",
                  title: "Shop",
                  links: [
                    { id: "all", label: "All Products", href: "#" },
                    { id: "new", label: "New Arrivals", href: "#" },
                    { id: "sale", label: "Sale", href: "#" },
                  ],
                },
                {
                  id: "info",
                  title: "Information",
                  links: [
                    { id: "shipping", label: "Shipping Info", href: "#" },
                    { id: "returns", label: "Returns", href: "#" },
                    { id: "faq", label: "FAQ", href: "#" },
                  ],
                },
                {
                  id: "company",
                  title: "Company",
                  links: [
                    { id: "about", label: "About Us", href: "#" },
                    { id: "contact", label: "Contact", href: "#" },
                  ],
                },
              ]}
              copyright="© 2024 Shop Name. All rights reserved."
              showAppDownload={false}
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default FooterShowcase;

