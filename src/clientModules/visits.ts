import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment'
import siteConfig from '@generated/docusaurus.config'
import routes from '@generated/routes'
import { senderOf } from '../domain/visits/cameFrom'
import { pagesIn } from '../domain/visits/pagesIn'
import { Visits } from '../domain/visits/Visits'

/** How Docusaurus begins the line about an error that React recovered from. */
const RECOVERED = 'Docusaurus React Root onRecoverableError:'

/** Docusaurus writes these in the console and nowhere else, so that is where they are heard. */
const hearRecovered = (): void => {
  const write = console.error.bind(console)
  console.error = (...said: unknown[]) => {
    write(...said)
    if (said[0] === RECOVERED) Visits.error(said[1])
  }
}

if (ExecutionEnvironment.canUseDOM) {
  Visits.start(siteConfig.customFields?.version, pagesIn(routes))
  hearRecovered()
  // Whoever loads a page again came before.
  const [load] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[]
  const sender = senderOf(document.referrer, location.hostname)
  if (load?.type === 'navigate' && sender !== null) Visits.event('arrival', 'from', sender)
}
