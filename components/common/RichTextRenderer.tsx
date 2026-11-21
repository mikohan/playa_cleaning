import ReactMarkdown from "react-markdown"

export function RichTextRenderer({ content }: { content: string }) {
  if (!content) return null

  return (
    // The 'prose' class now has real HTML tags to style!
    <div className="prose prose-slate dark:prose-invert">
      {/* Pages already have their own H1, so a CMS level-1 heading renders as H2 */}
      <ReactMarkdown components={{ h1: ({ children }) => <h2>{children}</h2> }}>
        {content}
      </ReactMarkdown>
    </div>
  )
}
