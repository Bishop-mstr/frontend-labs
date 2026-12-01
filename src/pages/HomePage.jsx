import { Link } from 'react-router'

function HomePage() {
  return (
    <div>
      <h1>Світлофор — SPA</h1>
      <p>Односторінковий застосунок із маршрутизацією та спільним станом.</p>
      <Link to="/traffic-light">Перейти до світлофора</Link>
    </div>
  )
}

export default HomePage