import 'dotenv/config'
import config from '@payload-config'
import { createLocalReq, getPayload } from 'payload'

import { seed } from './index'

/** Startinhalte ohne Browser einspielen: pnpm seed. Nur für die lokale Datenbank. */
const { hostname } = new URL(process.env.POSTGRES_URL || 'postgresql://fehlt')
if (!['localhost', '127.0.0.1'].includes(hostname))
  throw new Error('pnpm seed läuft nur mit einer lokalen Datenbank.')

const payload = await getPayload({ config })
await payload.db.migrate()
await seed({ payload, req: await createLocalReq({}, payload) })
process.exit(0)
