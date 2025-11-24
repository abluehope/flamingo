/**
 * Flamingo Design System - Textarea Showcase Component
 * 텍스트 영역 컴포넌트를 시각적으로 보여주는 컴포넌트
 */

import { useState } from 'react';
import { Textarea } from './Textarea';
import './TextareaShowcase.css';

export const TextareaShowcase = () => {
  const [comment, setComment] = useState('');
  const [feedback, setFeedback] = useState('');
  const [description, setDescription] = useState('');

  return (
    <div className="textarea-showcase">
      <h1>Textareas</h1>
      <p className="subtitle">텍스트 영역 컴포넌트 시스템</p>

      <section className="textarea-section">
        <h2>Types (타입)</h2>
        <div className="textarea-grid">
          <div className="textarea-demo">
            <Textarea placeholder="Normal" />
            <p className="textarea-demo-label">Normal</p>
          </div>
          <div className="textarea-demo">
            <Textarea placeholder="Hover (마우스 올려보세요)" className="hover-demo" />
            <p className="textarea-demo-label">Hover</p>
          </div>
          <div className="textarea-demo">
            <Textarea placeholder="Active" autoFocus />
            <p className="textarea-demo-label">Active (Focused)</p>
          </div>
        </div>
      </section>

      <section className="textarea-section">
        <h2>States (상태)</h2>
        <div className="textarea-grid">
          <div className="textarea-demo">
            <Textarea 
              placeholder="Error" 
              state="error"
              errorMessage="입력값이 올바르지 않습니다"
            />
            <p className="textarea-demo-label">Error</p>
          </div>
          <div className="textarea-demo">
            <Textarea 
              placeholder="Success" 
              state="success"
              successMessage="입력이 완료되었습니다"
            />
            <p className="textarea-demo-label">Success</p>
          </div>
          <div className="textarea-demo">
            <Textarea 
              placeholder="Disable" 
              disabled
            />
            <p className="textarea-demo-label">Disabled</p>
          </div>
        </div>
      </section>

      <section className="textarea-section">
        <h2>With Label (레이블과 함께)</h2>
        <div className="textarea-grid">
          <div className="textarea-demo">
            <Textarea 
              label="설명"
              placeholder="설명을 입력하세요"
            />
          </div>
          <div className="textarea-demo">
            <Textarea 
              label="피드백"
              placeholder="피드백을 남겨주세요"
            />
          </div>
          <div className="textarea-demo">
            <Textarea 
              label="메모"
              placeholder="메모를 작성하세요"
            />
          </div>
        </div>
      </section>

      <section className="textarea-section">
        <h2>Resize Options (리사이즈 옵션)</h2>
        <div className="textarea-grid">
          <div className="textarea-demo">
            <Textarea 
              label="리사이즈 불가"
              placeholder="크기 조절 불가"
              resize="none"
            />
          </div>
          <div className="textarea-demo">
            <Textarea 
              label="세로만 리사이즈"
              placeholder="세로로만 크기 조절 가능"
              resize="vertical"
            />
          </div>
          <div className="textarea-demo">
            <Textarea 
              label="자유 리사이즈"
              placeholder="자유롭게 크기 조절 가능"
              resize="both"
            />
          </div>
        </div>
      </section>

      <section className="textarea-section">
        <h2>문자 수 제한</h2>
        <div className="textarea-grid">
          <div className="textarea-demo">
            <Textarea 
              label="제한 없음"
              placeholder="자유롭게 입력하세요"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />
            <p className="helper-text">현재 {comment.length}자</p>
          </div>
          <div className="textarea-demo">
            <Textarea 
              label="최대 200자"
              placeholder="최대 200자까지 입력 가능"
              maxLength={200}
              showCharCount
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
            />
          </div>
          <div className="textarea-demo">
            <Textarea 
              label="최대 500자"
              placeholder="최대 500자까지 입력 가능"
              maxLength={500}
              showCharCount
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              state={description.length > 450 ? 'error' : undefined}
              errorMessage={description.length > 450 ? '글자 수가 너무 많습니다' : undefined}
            />
          </div>
        </div>
      </section>

      <section className="textarea-section">
        <h2>사용 예시</h2>
        
        <div className="examples-container">
          <div className="example-box">
            <h3>댓글 작성</h3>
            <Textarea 
              label="댓글"
              placeholder="댓글을 입력하세요..."
              rows={4}
              fullWidth
            />
          </div>

          <div className="example-box">
            <h3>피드백 폼</h3>
            <div className="example-form">
              <Textarea 
                label="제목"
                placeholder="피드백 제목을 입력하세요"
                rows={2}
                resize="none"
                fullWidth
              />
              <Textarea 
                label="내용"
                placeholder="피드백 내용을 상세히 작성해주세요"
                rows={6}
                maxLength={1000}
                showCharCount
                fullWidth
              />
            </div>
          </div>

          <div className="example-box">
            <h3>유효성 검사</h3>
            <Textarea 
              label="필수 입력"
              placeholder="최소 10자 이상 입력하세요"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              state={comment.length > 0 && comment.length < 10 ? 'error' : 
                     comment.length >= 10 ? 'success' : undefined}
              errorMessage={comment.length > 0 && comment.length < 10 ? '최소 10자 이상 입력해주세요' : undefined}
              successMessage={comment.length >= 10 ? '입력이 완료되었습니다' : undefined}
              fullWidth
            />
          </div>
        </div>
      </section>

      <section className="textarea-section">
        <h2>다양한 크기</h2>
        <div className="textarea-grid">
          <div className="textarea-demo">
            <Textarea 
              label="작은 크기"
              placeholder="2줄"
              rows={2}
              resize="none"
              fullWidth
            />
          </div>
          <div className="textarea-demo">
            <Textarea 
              label="중간 크기"
              placeholder="4줄"
              rows={4}
              resize="none"
              fullWidth
            />
          </div>
          <div className="textarea-demo">
            <Textarea 
              label="큰 크기"
              placeholder="8줄"
              rows={8}
              resize="none"
              fullWidth
            />
          </div>
        </div>
      </section>

      <section className="textarea-section">
        <h2>코드 사용법</h2>
        <div className="code-examples">
          <div className="code-example">
            <h4>기본 사용</h4>
            <pre>
{`import { Textarea } from './components/Textarea';

<Textarea 
  placeholder="텍스트 입력" 
/>

<Textarea 
  label="설명"
  placeholder="설명을 입력하세요"
/>`}
            </pre>
          </div>

          <div className="code-example">
            <h4>상태와 메시지</h4>
            <pre>
{`<Textarea 
  state="error"
  errorMessage="올바른 값을 입력하세요"
/>

<Textarea 
  state="success"
  successMessage="입력이 완료되었습니다"
/>`}
            </pre>
          </div>

          <div className="code-example">
            <h4>문자 수 제한</h4>
            <pre>
{`<Textarea 
  maxLength={200}
  showCharCount
  placeholder="최대 200자"
/>`}
            </pre>
          </div>

          <div className="code-example">
            <h4>제어 컴포넌트</h4>
            <pre>
{`const [value, setValue] = useState('');

<Textarea 
  value={value}
  onChange={(e) => setValue(e.target.value)}
  placeholder="제어 컴포넌트"
/>`}
            </pre>
          </div>

          <div className="code-example">
            <h4>리사이즈 옵션</h4>
            <pre>
{`// 리사이즈 불가
<Textarea resize="none" />

// 세로만 리사이즈
<Textarea resize="vertical" />

// 자유 리사이즈
<Textarea resize="both" />`}
            </pre>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TextareaShowcase;

