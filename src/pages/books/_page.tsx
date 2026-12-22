import Layout from '@theme/Layout'
import type { ReactNode } from 'react'
import React from 'react'

const BookPage = ({ children }: { children: ReactNode }): React.JSX.Element => (
  <Layout
    title="About me"
    description="Webber's notes, writing, drawings and free tools, from someone still learning."
  >
    <main className="px-3 sm:px-8">{children}</main>
  </Layout>
)

export default BookPage
