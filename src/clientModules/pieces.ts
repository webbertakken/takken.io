import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment'
import { askAgain, type Runtime } from '../domain/pieces/askAgain'

/** Webpack writes its runtime in here as it builds the site. */
declare const __webpack_require__: Runtime

// Before Docusaurus asks for the pieces of the first page, for its modules run ahead of that.
if (ExecutionEnvironment.canUseDOM) askAgain(__webpack_require__)
