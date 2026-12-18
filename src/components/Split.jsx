// A heading whose words slide up from behind a mask when it scrolls into view.
export default function Split({ as: Tag = 'h2', children, className = '' }) {
  const words = String(children).trim().split(/\s+/)
  return (
    <Tag className={`split ${className}`.trim()}>
      {words.map((w, i) => (
        <span key={i}>
          <span className="mask"><span>{w}</span></span>{i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  )
}
