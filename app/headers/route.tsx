import { getHeaders, publicHeaders, sendJSON } from '@/lib/utils'

export const GET = (req: Request): Response => sendJSON(publicHeaders(getHeaders(Object.fromEntries(req.headers))))
