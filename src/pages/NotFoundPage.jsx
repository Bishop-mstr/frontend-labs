import { Link } from 'react-router'

function NotFoundPage() {
  return (
    <section className="card bg-base-100 shadow-sm">
      <div className="card-body gap-4">
        <h1 className="card-title text-2xl">404: Сторінку не знайдено</h1>
        <p className="text-base-content/80">
          Такого маршруту у застосунку немає.
        </p>
        <div className="card-actions">
          <Link to="/" className="btn btn-primary">
            Повернутися на головну
          </Link>
        </div>
      </div>
    </section>
  )
}

export default NotFoundPage