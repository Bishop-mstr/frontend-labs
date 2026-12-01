import { Link } from 'react-router'

function HomePage() {
  return (
    <div>
      <h1>Світлофор</h1>
      <Link to="/traffic-light">Перейти до світлофора</Link>
    </div>
  )
}

export default HomePage