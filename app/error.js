'use client';

export default function Error({ error, reset }) {
  return (
    <main>
      <div className="detail-card" style={{ textAlign: 'center' }}>
        <h2>문제가 발생했습니다.</h2>
        <p className="author">{error?.message || '알 수 없는 오류가 발생했습니다.'}</p>
        <button type="button" className="status-btn reading" onClick={() => reset()}>
          다시 시도
        </button>
      </div>
    </main>
  );
}
