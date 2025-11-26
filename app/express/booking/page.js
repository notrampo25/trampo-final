
import ExpressHeader from '../../../src/components/ui/ExpressHeader'
import ButtonExpress from '../../../src/components/ui/ButtonExpress'
import Navbar from '../../../src/components/ui/Navbar'

export default function BookingExpress(){
  return (
    <main className="container">
      <ExpressHeader title="Agendamento Express"/>
      <section className="card">
        <label>Serviço</label>
        <select><option>Limpeza rápida (2h)</option></select>
        <label>Hora</label>
        <input type="time"/>
      </section>
      <ButtonExpress>Confirmar Express</ButtonExpress>
      <Navbar/>
    </main>
  )
}
