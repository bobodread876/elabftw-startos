import { primaryUrl } from './actions/primaryUrl'
import { readStore, store } from './fileModels/store.json'
import { i18n } from './i18n'
import { sdk } from './sdk'
import { databaseName, databasePort, databaseUser, uiPort } from './utils'

export const main = sdk.setupMain(async ({ effects }) => {
  const config = await store
    .read((state) => ({
      dbPassword: state.dbPassword,
      dbRootPassword: state.dbRootPassword,
      secretKey: state.secretKey,
      timeZone: state.timeZone,
      uploadMiB: state.uploadMiB,
      phpWorkers: state.phpWorkers,
    }))
    .const(effects)
  const bootstrap = await readStore.once()
  if (
    !config?.dbPassword ||
    !config.dbRootPassword ||
    !config.secretKey ||
    !bootstrap ||
    (!bootstrap.adminReady && !bootstrap.adminHash)
  ) {
    throw new Error(i18n('Set up an administrator to start the notebook'))
  }
  const siteUrl = await primaryUrl.bestUsable(effects).const()
  const dbEnv = {
    MYSQL_DATABASE: databaseName,
    MYSQL_USER: databaseUser,
    MYSQL_PASSWORD: config.dbPassword,
    MYSQL_ROOT_PASSWORD: config.dbRootPassword,
    TZ: config.timeZone,
  }
  const database = sdk.SubContainer.of(
    effects,
    { imageId: 'mysql' },
    sdk.Mounts.of().mountVolume({
      volumeId: 'database',
      subpath: null,
      mountpoint: '/var/lib/mysql',
      readonly: false,
    }),
    'mysql',
  )
  const web = sdk.SubContainer.of(
    effects,
    { imageId: 'web' },
    sdk.Mounts.of()
      .mountVolume({
        volumeId: 'uploads',
        subpath: null,
        mountpoint: '/var/lib/elabftw/uploads',
        readonly: false,
      })
      .mountVolume({
        volumeId: 'exports',
        subpath: null,
        mountpoint: '/var/lib/elabftw/exports',
        readonly: false,
      }),
    'web',
  )

  return sdk.Daemons.of(effects)
    .addDaemon('mysql', {
      subcontainer: database,
      exec: {
        command: sdk.useEntrypoint([
          'mysqld',
          '--bind-address=127.0.0.1',
          '--mysqlx=OFF',
          '--innodb-buffer-pool-size=128M',
          // The official entrypoint secures root before starting the network listener.
          // The self-signed database CA is used only within the package.
          '--log-error-suppression-list=MY-010453,MY-010068',
        ]),
        runAsInit: true,
        env: dbEnv,
      },
      ready: {
        display: i18n('Private database'),
        fn: () =>
          sdk.healthCheck.checkPortListening(effects, databasePort, {
            successMessage: i18n('The private database is ready'),
            errorMessage: i18n('The private database is not ready'),
          }),
        gracePeriod: 90_000,
      },
      requires: [],
    })
    .addDaemon('web', {
      subcontainer: web,
      exec: {
        command: sdk.useEntrypoint(),
        runAsInit: true,
        env: {
          DB_NAME: databaseName,
          DB_USER: databaseUser,
          DB_PASSWORD: config.dbPassword,
          DB_HOST: '127.0.0.1',
          DB_PORT: String(databasePort),
          SECRET_KEY: config.secretKey,
          SITE_URL: siteUrl ?? 'https://localhost',
          PHP_TIMEZONE: config.timeZone,
          TZ: config.timeZone,
          MAX_UPLOAD_SIZE: `${config.uploadMiB}M`,
          PHP_MAX_CHILDREN: String(config.phpWorkers),
          GENERATE_TLS_CERT: 'true',
          AUTO_DB_INIT: 'true',
          AUTO_DB_UPDATE: 'true',
          STARTOS_ADMIN_EMAIL: bootstrap.adminEmail ?? '',
          STARTOS_ADMIN_HASH: bootstrap.adminHash ?? '',
        },
      },
      ready: {
        display: i18n('Lab notebook'),
        fn: async () => {
          const status = await sdk.healthCheck.checkPortListening(
            effects,
            uiPort,
            {
              successMessage: i18n('The web interface is ready'),
              errorMessage: i18n('The web interface is not ready'),
            },
          )
          if (status.result === 'success' && !bootstrap.adminReady) {
            await store.merge(effects, {
              adminReady: true,
              adminHash: undefined,
            })
            bootstrap.adminReady = true
          }
          return status
        },
        gracePeriod: 240_000,
      },
      requires: ['mysql'],
    })
})
