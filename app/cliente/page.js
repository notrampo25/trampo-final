
import CardProfessional from '../../src/components/ui/CardProfessional'
import Navbar from '../../src/components/ui/Navbar'

export default function Cliente(){
  return (
    <main className="container">
      <h2 className="title">Profissionais perto de você</h2>
      <div className="grid">
        <CardProfessional name="Diarista Premium" dist="0.8 km" />
        <CardProfessional name="Cuidadora Experiente" dist="1.5 km" />
      </div>
      <Navbar />
    </main>
  )
}
