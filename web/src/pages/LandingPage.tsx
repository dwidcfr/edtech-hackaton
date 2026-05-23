import { Link } from 'react-router-dom';

export function LandingPage() {
  return (
    <div className="landing">
      <div className="landing-card">
        <div className="landing-logo">E</div>
        <h1 className="landing-title">EduPlatform</h1>
        <p className="landing-desc">
          Выберите кабинет для входа. Регистрация не требуется — демо-режим.
        </p>
        <div className="landing-actions">
          <Link to="/parent" className="btn btn-primary">
            Кабинет родителя
          </Link>
          <Link to="/student" className="btn btn-primary">
            Кабинет студента
          </Link>
          <Link to="/teacher" className="btn btn-primary">
            Кабинет преподавателя
          </Link>
          <Link to="/manager" className="btn">
            Кабинет менеджера
          </Link>
        </div>
      </div>
    </div>
  );
}
