import { Suspense } from 'react'

// Same boundary as the index page, but the HTML is generated at build time
// with getStaticProps and served from a file.
const largeContent = 'chunk-of-static-text '.repeat(1500)

export default function Page() {
  return (
    <main>
      <Suspense fallback={<p id="fallback">Loading static content</p>}>
        <article id="content">{largeContent}</article>
      </Suspense>
    </main>
  )
}

export function getStaticProps() {
  return { props: {} }
}
