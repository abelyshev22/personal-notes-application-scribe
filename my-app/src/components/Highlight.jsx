// Highlight.jsx — wraps matching text in <mark> tags during search
// Takes the full text and the search query, returns highlighted JSX
export default function Highlight({ text, query }) {
  if (!query.trim()) return <span>{text}</span>

  const escapedQuery = query.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

  // Split the text into parts — matched and unmatched
  const regex = new RegExp(`(${escapedQuery})`, 'gi')
  const parts = text.split(regex)

  return (
    <span>
      {parts.map((part, index) =>
        regex.test(part)
          ? <mark key={index} className="search-highlight">{part}</mark>
          : <span key={index}>{part}</span>
      )}
    </span>
  )
}