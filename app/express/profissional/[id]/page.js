
import ExpressHeader from '../../../../src/components/ui/ExpressHeader'
import ButtonExpress from '../../../../src/components/ui/ButtonExpress'
import Navbar from '../../../../src/components/ui/Navbar'

export default function ProExpress({params}){
  return (
    <main className="container">
      <ExpressHeader title="Profissional Express"/>
      <section className="card">
        <h2>Larissa P.</h2>
        <p>Chega em 22 min</p>
        <p>⭐ 4.9</p>
      </section>
      <ButtonExpress>Confirmar Express</ButtonExpress>
      <Navbar/>
    </main>
  )
}
