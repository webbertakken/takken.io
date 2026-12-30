import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment'
import { askAgain, type Runtime } from '../domain/pieces/askAgain'
import { lookAheadQuietly } from '../domain/pieces/lookAhead'

/** Webpack writes its runtime in here as it builds the site. */
declare const __webpack_require__: Runtime

// Before Docusaurus asks for the pieces of the first page, for its modules run ahead of that.
if (ExecutionEnvironment.canUseDOM) askAgain(__webpack_require__)

let looksAheadQuietly = false

/** Docusaurus puts its look ahead on the window only after this module ran, and before this. */
export function onRouteDidUpdate(): void {
  if (looksAheadQuietly) return
  looksAheadQuietly = true
  lookAheadQuietly(window)
}
