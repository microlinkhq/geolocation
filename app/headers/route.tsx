import { publicHeaders, sendJSON } from '@/lib/utils'

export const GET = (req: Request): Response => sendJSON(publicHeaders(req.headers))
