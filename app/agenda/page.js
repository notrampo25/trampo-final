
export default function Agenda(){
  const days=['Hoje','Amanhã','Sexta','Sábado']
  const slots=['08:00','09:00','10:00','11:00','13:00','15:00','17:00']
  return (
    <main className="container">
      <h1>Agenda do Profissional</h1>
      {days.map(d=>(
        <section key={d} className="card" style={{marginBottom:20}}>
          <h3>{d}</h3>
          <div style={{display:'flex',flexWrap:'wrap',gap:8}}>
            {slots.map(s=>(
              <div key={s} style={{
                padding:'12px 18px',
                borderRadius:14,
                background:'#fff',
                boxShadow:'0 4px 10px rgba(0,0,0,.08)',
                border:'1px solid #eee',
                cursor:'pointer'
              }}>
                {s}
              </div>
            ))}
          </div>
        </section>
      ))}
    </main>
  )
}
