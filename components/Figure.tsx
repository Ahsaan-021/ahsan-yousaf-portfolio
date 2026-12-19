import type { Block } from '@/lib/posts'

export default function Figure({ b }: { b: Extract<Block, { t: 'fig' }> }) {
  return (
    <figure className="fig">
      <figcaption className="fig-t">{b.title}</figcaption>
      {b.kind === 'steps' ? (
        <ol className="fig-steps">{b.items.map((i, k) => <li key={i}><span>{k + 1}</span>{i}</li>)}</ol>
      ) : (
        <div className="fig-cmp">
          <div><h4>{b.label1}</h4><ul>{b.items.map((i) => <li key={i}>{i}</li>)}</ul></div>
          <div><h4>{b.label2}</h4><ul>{(b.items2 || []).map((i) => <li key={i}>{i}</li>)}</ul></div>
        </div>
      )}
    </figure>
  )
}
