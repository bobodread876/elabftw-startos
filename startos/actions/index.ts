import { sdk } from '../sdk'
import { administrator } from './administrator'
import { configure } from './configure'
import { primaryUrl } from './primaryUrl'

export const actions = sdk.Actions.of()
  .addAction(administrator)
  .addAction(configure)
  .addAction(primaryUrl.action)
