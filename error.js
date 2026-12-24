'use client';

export default function Error({ error, reset }) {
  return (
    <div className="status-box">
      <h2>문제가 발생했습니다</h2>
      <p style={{ marginTop: '0.5rem', color: '#6d4c41' }}>
        {error?.message || '데이터를 불러오는 중 오류가 발생했습니다.'}
      </p>
      <button onClick={() => reset()} className="btn">
        다시 시도하기
      </button>
    </div>
  );
}
