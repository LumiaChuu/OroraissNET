export function Card({ children, className }) {
  return (
    <article className={`card ${className || ''}`}>
      {children}
    </article>
  )
}

export default Card

export function CardKind({ children }) {
  return <span className="card-kind">{children}</span>
}

export function CardTitle({ children }) {
  return <h3>{children}</h3>
}

export function CardDesc({ children }) {
  return <p>{children}</p>
}

export function CardFooter({ children }) {
  return <div className="card-footer">{children}</div>
}
