/**
 * Renders a JSON-LD block. The value is serialised with JSON.stringify, so only
 * pass data you build yourself — never raw HTML from a CMS.
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}
