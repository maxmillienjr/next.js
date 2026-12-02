import { Suspense } from 'react'

// The boundary itself is only about 1 kB. React still outlines it once the
// rest of the page takes the response past `progressiveChunkSize`, which is
// the usual shape for navigation on a long page.
const sections = Array.from({ length: 30 }, (_, i) => i)
const restOfPage = 'rest-of-the-page '.repeat(1200)

export default function Page() {
  return (
    <main>
      <Suspense fallback={<p id="nav-fallback">Loading navigation</p>}>
        <nav id="nav">
          {sections.map((i) => (
            <a key={i} href={`/section-${i}`}>
              Section {i}
            </a>
          ))}
        </nav>
      </Suspense>
      <article>{restOfPage}</article>
    </main>
  )
}

export function getServerSideProps() {
  return { props: {} }
}
