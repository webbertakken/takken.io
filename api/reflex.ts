import { SmallAddress } from 'reflex-site'
// Vercel runs this file as it is, so the name of the other one needs its ending.
import { visitorAddress } from '../src/domain/visits/visitorAddress.js'

const { REFLEX_URL, REFLEX_SITE_KEY } = process.env

const answer = REFLEX_URL
  ? SmallAddress.of({ reflex: REFLEX_URL, key: REFLEX_SITE_KEY ?? null, path: '/api/reflex' })
  : async () => new Response('Nothing is counted here.', { status: 404 })

/** Where the pages tell of a visit. It passes that on, and never where it came from. */
export default {
  fetch: (request: Request): Promise<Response> => answer(request, visitorAddress(request.headers)),
}
