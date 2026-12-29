import { SmallAddress } from '@webbertakken/reflex/site'
// Vercel runs both files as they are, so the name of the other one needs its ending. The package.json
// beside them says that they are modules, for its servers do not find that out by themselves.
import { visitorAddress } from './_visitorAddress.js'

const { REFLEX_URL, REFLEX_SITE_KEY } = process.env

const answer = REFLEX_URL
  ? SmallAddress.of({ reflex: REFLEX_URL, key: REFLEX_SITE_KEY ?? null, path: '/api/reflex' })
  : async () => new Response('Nothing is counted here.', { status: 404 })

/**
 * Fetchers of Google that name themselves neither bot nor crawler, so the package takes them for
 * people. They render a page without all of its files, which breaks it for no visitor.
 */
const UNSAID_ROBOT = /GoogleOther|Google-InspectionTool/

const isUnsaidRobot = ({ headers, method }: Request): boolean =>
  method === 'POST' && UNSAID_ROBOT.test(headers.get('user-agent') ?? '')

/** Where the pages tell of a visit. It passes that on, and never where it came from. */
export default {
  fetch: async (request: Request): Promise<Response> =>
    isUnsaidRobot(request)
      ? new Response(null, { status: 204 })
      : answer(request, visitorAddress(request.headers)),
}
