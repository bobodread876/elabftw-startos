import { FileHelper, z } from '@start9labs/start-sdk'
import { sdk } from '../sdk'

const shape = z.object({
  dbPassword: z.string().optional(),
  dbRootPassword: z.string().optional(),
  secretKey: z.string().optional(),
  adminEmail: z.string().optional(),
  adminHash: z.string().optional(),
  adminReady: z.boolean().catch(false),
  primaryUrl: z.string().optional(),
  timeZone: z.string().catch('UTC'),
  uploadMiB: z.number().int().min(1).max(1024).catch(100),
  phpWorkers: z.number().int().min(2).max(100).catch(8),
})

export const store = FileHelper.json(
  { base: sdk.volumes.startos, subpath: 'store.json' },
  shape,
)

export const defaultSettings = shape.parse({})
export const readStore = store.read((state) => state ?? shape.parse({}))
