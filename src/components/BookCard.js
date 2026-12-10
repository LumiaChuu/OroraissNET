import Link from 'next/link'
import { Card, CardKind, CardTitle, CardDesc, CardFooter } from './Card'

export default function BookCard({ book }) {
  return (
    <Card>
      <CardKind>{book.category}</CardKind>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem', fontSize: '1.3rem', lineHeight: 1 }}>
        <span>{book.cover}</span>
        <CardTitle>{book.title}</CardTitle>
      </div>
      <CardDesc>{book.excerpt}</CardDesc>
      <CardFooter>
        <span>{book.readTime}</span>
        <Link href={`/summaries/${book.slug}`} className="btn btn-outline" style={{ padding: '0.4rem 0.9rem', fontSize: '0.8rem' }}>
          Baca
        </Link>
      </CardFooter>
    </Card>
  )
}
