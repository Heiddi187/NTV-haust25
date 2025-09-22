

function Card({title, details}) {
  
  return (
    <div>
      <h3>{title}</h3>
      <ul>
        {details.map((detail) => (
          <li>{detail}</li>
        ))}
      </ul>
    </div>
  )
}

export default Card
