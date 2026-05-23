import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchSurveys } from '@/api/parentApi';

export function FeedbackPage() {
  const { data: surveys } = useQuery({ queryKey: ['surveys'], queryFn: fetchSurveys });
  const [review, setReview] = useState('');
  const [submitted, setSubmitted] = useState(false);

  return (
    <>
      <div className="page-intro">
        <h1>Обратная связь</h1>
        <p>Опросы и отзывы о преподавателях и школах</p>
      </div>

      <div className="card">
        <div className="card-title">Опросы</div>
        {surveys?.map((s) => (
          <div key={s.id} className="checklist-item">
            <div>
              <p style={{ fontWeight: 500 }}>{s.title}</p>
              <p className="text-muted">{s.centerName}</p>
            </div>
            {s.completed ? (
              <span className="badge badge-green">Пройден</span>
            ) : (
              <button type="button" className="btn btn-primary">Пройти</button>
            )}
          </div>
        ))}
      </div>

      <div className="card">
        <div className="card-title">Отзыв</div>
        {submitted ? (
          <p className="metric-up">Спасибо! Отзыв отправлен (демо).</p>
        ) : (
          <>
            <textarea
              value={review}
              onChange={(e) => setReview(e.target.value)}
              rows={4}
              className="form-input"
              placeholder="Ваш отзыв…"
              style={{ resize: 'none' }}
            />
            <button type="button" className="btn btn-primary" style={{ marginTop: 12 }} onClick={() => review.trim() && setSubmitted(true)}>
              Отправить
            </button>
          </>
        )}
      </div>
    </>
  );
}
