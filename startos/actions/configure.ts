import { defaultSettings, readStore, store } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'

const { InputSpec, Value } = sdk
const timeZonePattern = '^[A-Za-z][A-Za-z_+-]*(/[A-Za-z0-9_+-]+)*$'

export const configure = sdk.Action.withInput(
  'configure-notebook',
  {
    name: i18n('Configure notebook'),
    description: i18n(
      'Set the time zone, attachment limit and PHP worker count',
    ),
    warning: null,
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  },
  InputSpec.of({
    timeZone: Value.text({
      name: i18n('Time zone'),
      description: i18n('Use an IANA time zone such as America/Caracas or UTC'),
      default: 'UTC',
      required: true,
      masked: false,
      inputmode: 'text',
      minLength: 2,
      maxLength: 64,
      patterns: [
        {
          regex: timeZonePattern,
          description: i18n('Enter an IANA time zone'),
        },
      ],
      immutable: false,
      generate: null,
      warning: null,
      footnote: null,
    }),
    uploadMiB: Value.number({
      name: i18n('Maximum attachment size'),
      description: null,
      default: 100,
      required: true,
      min: 1,
      max: 1024,
      step: 1,
      integer: true,
      units: 'MiB',
    }),
    phpWorkers: Value.number({
      name: i18n('Maximum PHP workers'),
      description: i18n('Use fewer workers on a server with limited memory'),
      default: 8,
      required: true,
      min: 2,
      max: 100,
      step: 1,
      integer: true,
      units: null,
    }),
  }),
  async ({ effects }) => {
    const { timeZone, uploadMiB, phpWorkers } =
      (await readStore.once()) ?? defaultSettings
    return { timeZone, uploadMiB, phpWorkers }
  },
  async ({ effects, input }) => {
    const timezoneIsValid = await sdk.SubContainer.withTemp(
      effects,
      { imageId: 'web' },
      sdk.Mounts.of(),
      'validate-timezone',
      async (sub) => {
        const result = await sub.exec([
          'php',
          '-r',
          'exit(in_array($argv[1], DateTimeZone::listIdentifiers(), true) ? 0 : 1);',
          input.timeZone,
        ])
        return result.exitCode === 0
      },
    )
    if (!timezoneIsValid) throw new Error(i18n('Enter an IANA time zone'))
    await store.merge(effects, input)
  },
)
