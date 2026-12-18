export default function SecBar({ n, name, right }: { n: string; name: string; right?: string }) {
  return (
    <div className="sec-bar">
      <span className="sec-n">{n}</span>
      <span className="sec-name">{name}</span>
      {right && <span className="sec-r">{right}</span>}
    </div>
  )
}
