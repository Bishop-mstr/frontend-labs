import { Link } from 'react-router'

function HomePage() {
  return (
    <section className="card bg-base-100 shadow-sm">
      <div className="card-body gap-4">
        <h1 className="card-title text-2xl">Світлофор</h1>
        <p className="text-base-content/80">
          Навчальний застосунок керування світлофором та перегляду статистики.
        </p>
        <div className="card-actions flex flex-wrap gap-2">
          <Link to="/traffic-light" className="btn btn-primary">
            Перейти до світлофора
          </Link>
          <Link to="/stats" className="btn btn-outline">
            Переглянути статистику
          </Link>
        </div>
      </div>
    </section>
  )
}

export default HomePage