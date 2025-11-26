
export default function CardProfessional({name, dist, price='R$ 80-150', rating='4.9'}) {
  return (
    <div className="card-pro">
      <h3>{name}</h3>
      <p>{dist} • ⭐ {rating}</p>
      <strong>{price}</strong>
    </div>
  );
}
