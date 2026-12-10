import Link from 'next/link'
import { Card, CardKind, CardTitle, CardDesc, CardFooter } from './Card'

export default function ToolCard({ tool }) {
  return (
    <Card>
      <CardKind>{tool.category}</CardKind>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem', fontSize: '1.3rem', lineHeight: 1 }}>
        <span>{tool.icon}</span>
        <CardTitle>{tool.title}</CardTitle>
      </div>
      <CardDesc>{tool.description}</CardDesc>
      <CardFooter>
        <span>{tool.offline ? 'Offline' : 'Online'}</span>
        <Link href={`/tools/${tool.slug}`} className="btn btn-outline" style={{ padding: '0.4rem 0.9rem', fontSize: '0.8rem' }}>
          Buka Tool
        </Link>
      </CardFooter>
    </Card>
  )
}
