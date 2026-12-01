import { Link } from 'react-router'

function NotFoundPage() {
  return (
    <div>
      <h1>404 — Сторінку не знайдено</h1>
      <Link to="/">Повернутися на головну</Link>
    </div>
  )
}

export default NotFoundPage