
export default function CardExpress({name,eta,rating='4.9'}){
  return (
    <div className="card-pro" style={{borderLeft:'6px solid var(--trampo-orange)'}}>
      <h3>{name} <span style={{color:'var(--trampo-orange)'}}>• EXPRESS</span></h3>
      <p>⭐ {rating} • Chega em {eta} min</p>
    </div>
  )
}
