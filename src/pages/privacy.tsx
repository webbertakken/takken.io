import CountingSwitch from '@site/src/components/CountingSwitch/CountingSwitch'
import Layout from '@theme/Layout'
import React from 'react'

const Privacy = (): React.ReactElement => {
  return (
    <Layout title="Privacy policy" description="How takken.io handles your data">
      <div className="min-h-screen p-8 md:p-16">
        <div className="mx-auto max-w-3xl">
          <header className="mb-12 text-center">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Privacy policy</h1>
            <p className="mt-4 text-lg text-gray-500 dark:text-gray-400">
              A plain-English overview of what we collect and why.
            </p>
          </header>

          <div className="space-y-10 text-gray-700 dark:text-gray-300">
            <section>
              <h2 className="mb-4 text-2xl font-semibold text-gray-900 dark:text-white">
                What we collect
              </h2>
              <ul className="list-inside list-disc space-y-3">
                <li>
                  <strong>Visits</strong> &mdash; We count visits ourselves, without knowing whose
                  they are.{' '}
                  <a
                    href="#how-visits-are-counted"
                    className="font-medium text-pink underline hover:text-pink-dark"
                  >
                    How that works
                  </a>{' '}
                  is below, with a switch to turn it off.
                </li>
                <li>
                  <strong>Analytics</strong> &mdash; We use Google Analytics, loaded through Google
                  Tag Manager, to understand how the site is used. This includes pages visited, time
                  on site, and general device/browser info. We do not track any personally
                  identifiable information (PII) through analytics. Analytics only load after you
                  accept cookies.
                </li>
                <li>
                  <strong>Search</strong> &mdash; We use Algolia for site search. Search queries are
                  sent to Algolia.
                </li>
                <li>
                  <strong>Cookies</strong> &mdash; We use cookies for preferences, and two for
                  counting visits: one to count them, and one that remembers when you turn that off.
                  Google Analytics may set analytics cookies.
                </li>
              </ul>
            </section>

            <section>
              <h2
                id="how-visits-are-counted"
                className="mb-4 text-2xl font-semibold text-gray-900 dark:text-white"
              >
                How visits are counted
              </h2>
              <ul className="list-inside list-disc space-y-3">
                <li>
                  Your browser carries one cookie with three dates: the day of your last visit, the
                  month of your first, and since when you came every month. It holds no number or
                  name, so it looks the same as that of many others.
                </li>
                <li>
                  When you turn counting off below, a second cookie says that it is off, and nothing
                  more. From then on this browser is not counted. The cookie with the dates is taken
                  away, at the latest with your next visit. Either lasts 400 days from your last
                  visit.
                </li>
                <li>
                  From those dates our server works out one word, such as &ldquo;new&rdquo; or
                  &ldquo;returning&rdquo;, and adds one to a count. The dates themselves are not
                  kept.
                </li>
                <li>
                  We also count which pages are opened, which tools are used and whether they
                  worked, which posts are read to the end, and which of my products are opened from
                  here. Nothing that you type or upload is sent.
                </li>
                <li>
                  When you come from a site that we know, such as a search engine, we count its
                  name. Of any other we only count that it was another site.
                </li>
                <li>
                  When something breaks, we are told in which part of the site, in which browser, on
                  which line of our code, and which known error it was.
                </li>
                <li>
                  Your IP address is used for a minute, to stop floods. It is never written down.
                </li>
              </ul>
              <CountingSwitch />
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-semibold text-gray-900 dark:text-white">
                How we use it
              </h2>
              <ul className="list-inside list-disc space-y-2">
                <li>To understand which content is popular and improve the site</li>
                <li>We never sell your data</li>
              </ul>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-semibold text-gray-900 dark:text-white">
                Your rights
              </h2>
              <p className="mb-3">Under GDPR and CCPA you can:</p>
              <ul className="list-inside list-disc space-y-2">
                <li>Request a copy of your data</li>
                <li>Request deletion of your data</li>
                <li>
                  California residents have additional rights under the CCPA including the right to
                  know, delete, and opt out of data sales (we do not sell data)
                </li>
              </ul>
              <p className="mt-4">
                Contact us at{' '}
                <a
                  href="mailto:privacy@takken.io"
                  className="font-medium text-pink underline hover:text-pink-dark"
                >
                  privacy@takken.io
                </a>
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-semibold text-gray-900 dark:text-white">
                Third parties
              </h2>
              <ul className="list-inside list-disc space-y-2">
                <li>
                  <strong>Google Analytics (Google)</strong> &mdash; analytics
                </li>
                <li>
                  <strong>Google Tag Manager (Google)</strong> &mdash; tag management
                </li>
                <li>
                  <strong>Algolia</strong> &mdash; search
                </li>
              </ul>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-semibold text-gray-900 dark:text-white">Changes</h2>
              <p>We may update this policy. Last updated: December 2026.</p>
            </section>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default Privacy
