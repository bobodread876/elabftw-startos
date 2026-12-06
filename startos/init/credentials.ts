import { administrator } from '../actions/administrator'
import { defaultSettings, readStore } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'

export const credentials = sdk.setupOnInit(async (effects) => {
  const { adminReady, adminHash } =
    (await readStore.const(effects)) ?? defaultSettings
  if (!adminReady && !adminHash) {
    await sdk.action.createOwnTask(effects, administrator, 'critical', {
      reason: i18n('Set up an administrator to start the notebook'),
    })
  }
})
