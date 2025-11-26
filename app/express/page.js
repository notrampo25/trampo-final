
import CardExpress from '../../src/components/ui/CardExpress'
import ExpressHeader from '../../src/components/ui/ExpressHeader'
import Navbar from '../../src/components/ui/Navbar'

export default function Express(){
  const pros=[{id:1,name:'Larissa',eta:22},{id:2,name:'Sonia',eta:35}]
  return (
    <main className="container">
      <ExpressHeader title="Trampo Express"/>
      <h2>Disponíveis agora</h2>
      <div className="card">
        {pros.map(p=><a key={p.id} href={"/express/profissional/"+p.id}><CardExpress name={p.name} eta={p.eta}/></a>)}
      </div>
      <Navbar/>
    </main>
  )
}
