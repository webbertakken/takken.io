import Head from '@docusaurus/Head'
import Layout from '@theme/Layout'
import React from 'react'
import BookSpread from './BookSpread/BookSpread'
import { chapters } from './chapters'

const Index = (): React.ReactElement => (
  <Layout
    title="About me"
    description="Webber's notes, writing, drawings and free tools, from someone still learning."
  >
    <Head>
      <link
        rel="preload"
        as="font"
        type="font/woff2"
        href="/fonts/shantell-sans.woff2"
        crossOrigin="anonymous"
      />
    </Head>
    <main className="px-3 sm:px-8">
      <BookSpread chapters={chapters} />
    </main>
  </Layout>
)

export default Index
