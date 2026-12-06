import { utils } from '@start9labs/start-sdk'
import { readStore, store } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'

const { InputSpec, Value } = sdk
const emailPattern = '^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$'

export const administrator = sdk.Action.withInput(
  'set-up-administrator',
  async ({ effects }) => ({
    name: i18n('Set up administrator'),
    description: i18n('Create the first eLabFTW administrator'),
    warning: null,
    allowedStatuses: 'only-stopped',
    group: null,
    visibility: (await store.read((state) => state.adminReady).const(effects))
      ? 'hidden'
      : 'enabled',
  }),
  InputSpec.of({
    email: Value.text({
      name: i18n('Email'),
      description: null,
      required: true,
      default: null,
      masked: false,
      inputmode: 'email',
      minLength: 5,
      maxLength: 254,
      patterns: [
        {
          regex: emailPattern,
          description: i18n('Enter a valid email address'),
        },
      ],
      immutable: false,
      generate: null,
      warning: null,
      footnote: null,
    }),
    password: Value.text({
      name: i18n('Password'),
      description: i18n('Save this password before starting the notebook'),
      required: true,
      default: null,
      masked: true,
      inputmode: 'text',
      minLength: 24,
      maxLength: 72,
      patterns: [
        {
          regex: '^[!-~]{24,72}$',
          description: i18n('Use 24 to 72 printable characters without spaces'),
        },
      ],
      immutable: false,
      generate: { charset: 'a-z,A-Z,0-9', len: 32 },
      warning: null,
      footnote: null,
    }),
  }),
  async ({ effects }) => ({
    email: (await readStore.once())?.adminEmail,
  }),
  async ({ effects, input }) => {
    const current = await readStore.once()
    if (current?.adminReady)
      throw new Error(i18n('The administrator already exists'))
    const [passwordHash, secretKey] = await sdk.SubContainer.withTemp(
      effects,
      { imageId: 'web' },
      sdk.Mounts.of(),
      'initialize-notebook-secrets',
      async (sub) => {
        const { stdout } = await sub.execFail(
          [
            'php',
            '-r',
            'require "/elabftw/vendor/autoload.php"; echo (new Elabftw\\Hash\\LocalPasswordHash(getenv("STARTOS_PASSWORD")))->getSafeHash(); echo PHP_EOL, Defuse\\Crypto\\Key::createNewRandomKey()->saveToAsciiSafeString();',
          ],
          { env: { STARTOS_PASSWORD: input.password } },
        )
        return String(stdout).trim().split('\n')
      },
    )
    if (
      !passwordHash?.startsWith('$') ||
      !/^[0-9a-f]{136}$/.test(secretKey ?? '')
    ) {
      throw new Error(i18n('Unable to initialize the notebook credentials'))
    }
    await store.merge(effects, {
      adminEmail: input.email.toLowerCase(),
      adminHash: passwordHash,
      dbPassword:
        current?.dbPassword ??
        utils.getDefaultString({ charset: 'a-z,A-Z,0-9', len: 48 }),
      dbRootPassword:
        current?.dbRootPassword ??
        utils.getDefaultString({ charset: 'a-z,A-Z,0-9', len: 48 }),
      secretKey: current?.secretKey ?? secretKey,
    })
  },
)
