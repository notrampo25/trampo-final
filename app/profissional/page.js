
import Gallery from '../../src/components/ui/Gallery'
import Navbar from '../../src/components/ui/Navbar'

export default function Profissional(){
  const imgs=['/public/images_opt/home_mockup.webp']
  return (
    <main className="container">
      <header className="profile-header">
        <h1 className="title">Larissa P.</h1>
        <p className="subtitle">Diarista • ⭐ 4.9</p>
      </header>
      <Gallery images={imgs} />
      <Navbar />
    </main>
  )
}
