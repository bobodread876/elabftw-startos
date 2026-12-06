import { i18n } from './i18n'
import { sdk } from './sdk'
import { hostId, interfaceId, uiPort } from './utils'

export const setInterfaces = sdk.setupInterfaces(async ({ effects }) => {
  const host = sdk.MultiHost.of(effects, hostId)
  const origin = await host.bindPort(uiPort, {
    protocol: 'https',
    addSsl: { upstreamCertValidation: 'disable' },
  })

  return [
    await origin.export([
      sdk.createInterface(effects, {
        id: interfaceId,
        name: i18n('Lab notebook'),
        description: i18n('Open the electronic lab notebook'),
        type: 'ui',
        masked: false,
        schemeOverride: null,
        username: null,
        path: '',
        query: {},
      }),
    ]),
  ]
})
