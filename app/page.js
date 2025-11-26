
import Navbar from '../src/components/ui/Navbar'
import CardProfessional from '../src/components/ui/CardProfessional'
import Button from '../src/components/ui/Button'

export default function Home(){
  return (
    <main className="container">
      <section className="hero-premium">
        <h1 className="title">Contrate profissionais confiáveis</h1>
        <p className="subtitle">Rápido, seguro e perto de você.</p>
        <Button variant="solid">Explorar serviços</Button>
      </section>
      <section className="list">
        <CardProfessional name="Maria Diarista" dist="0.5 km" />
        <CardProfessional name="João Serviços" dist="1.2 km" />
      </section>
      <Navbar />
    </main>
  )
}
