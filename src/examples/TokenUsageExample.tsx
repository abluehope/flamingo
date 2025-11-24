/**
 * Design Token Usage Example
 * 디자인 토큰 사용 예시 컴포넌트
 */

import { designSystemConfig, getColorToken, getTypographyToken } from '../design-system.config';
import { useTheme } from '../hooks/useTheme';

export const TokenUsageExample = () => {
  const theme = useTheme();

  // 방법 1: designSystemConfig에서 직접 가져오기
  const brandPrimary = designSystemConfig.tokens.colors.brand.primary.value;
  
  // 방법 2: 유틸리티 함수 사용
  const textColor = getColorToken('text', 'primary');
  const h1Size = getTypographyToken('fontSize', 'h1');
  
  // 방법 3: useTheme 훅 사용
  const spacing = theme.spacing.md;

  return (
    <div style={{ padding: spacing }}>
      <h1 style={{ 
        color: brandPrimary,
        fontSize: h1Size as string,
        marginBottom: spacing
      }}>
        디자인 토큰 사용 예시
      </h1>
      
      <div style={{ 
        backgroundColor: '#f5f5f5',
        padding: spacing,
        borderRadius: theme.borderRadius.md
      }}>
        <h2>방법 1: 직접 접근</h2>
        <pre style={{ 
          fontSize: '14px',
          color: textColor,
          backgroundColor: 'white',
          padding: '12px',
          borderRadius: '4px',
          overflow: 'auto'
        }}>
{`const brandPrimary = designSystemConfig
  .tokens.colors.brand.primary.value;
// Result: ${brandPrimary}`}
        </pre>
      </div>

      <div style={{ 
        backgroundColor: '#f5f5f5',
        padding: spacing,
        borderRadius: theme.borderRadius.md,
        marginTop: spacing
      }}>
        <h2>방법 2: 유틸리티 함수</h2>
        <pre style={{ 
          fontSize: '14px',
          color: textColor,
          backgroundColor: 'white',
          padding: '12px',
          borderRadius: '4px',
          overflow: 'auto'
        }}>
{`const textColor = getColorToken('text', 'primary');
const h1Size = getTypographyToken('fontSize', 'h1');
// Results:
// textColor: ${textColor}
// h1Size: ${h1Size}`}
        </pre>
      </div>

      <div style={{ 
        backgroundColor: '#f5f5f5',
        padding: spacing,
        borderRadius: theme.borderRadius.md,
        marginTop: spacing
      }}>
        <h2>방법 3: useTheme 훅</h2>
        <pre style={{ 
          fontSize: '14px',
          color: textColor,
          backgroundColor: 'white',
          padding: '12px',
          borderRadius: '4px',
          overflow: 'auto'
        }}>
{`const theme = useTheme();
const spacing = theme.spacing.md;
const borderRadius = theme.borderRadius.md;
// Results:
// spacing: ${spacing}
// borderRadius: ${theme.borderRadius.md}`}
        </pre>
      </div>

      <div style={{ 
        backgroundColor: '#f5f5f5',
        padding: spacing,
        borderRadius: theme.borderRadius.md,
        marginTop: spacing
      }}>
        <h2>방법 4: CSS 변수</h2>
        <div 
          className="css-var-example"
          style={{
            backgroundColor: 'white',
            padding: '12px',
            borderRadius: '4px'
          }}
        >
          <p style={{ color: 'var(--color-brand-primary)' }}>
            CSS 변수를 사용한 브랜드 컬러 텍스트
          </p>
          <p style={{ 
            fontSize: 'var(--font-size-h3)',
            fontWeight: 'var(--font-weight-heavy)'
          }}>
            CSS 변수를 사용한 H3 스타일
          </p>
        </div>
        <pre style={{ 
          fontSize: '14px',
          color: textColor,
          backgroundColor: 'white',
          padding: '12px',
          borderRadius: '4px',
          marginTop: '8px',
          overflow: 'auto'
        }}>
{`.my-element {
  color: var(--color-brand-primary);
  font-size: var(--font-size-h3);
  font-weight: var(--font-weight-heavy);
}`}
        </pre>
      </div>
    </div>
  );
};

export default TokenUsageExample;

