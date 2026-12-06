export const DEFAULT_LANG = 'en_US'
const dict = {
  'Lab notebook': 0,
  'Open the electronic lab notebook': 1,
  'The web interface is ready': 2,
  'The web interface is not ready': 3,
  'Private database': 4,
  'The private database is ready': 5,
  'The private database is not ready': 6,
  'Set up administrator': 7,
  'Create the first eLabFTW administrator': 8,
  'Set up an administrator to start the notebook': 9,
  'The administrator already exists': 10,
  Email: 11,
  Password: 12,
  'Enter a valid email address': 13,
  'Save this password before starting the notebook': 14,
  'Use 24 to 72 printable characters without spaces': 15,
  'Set primary URL': 16,
  'Choose the address used in notebook links and notifications': 17,
  Address: 18,
  'Configure notebook': 19,
  'Set the time zone, attachment limit and PHP worker count': 20,
  'Time zone': 21,
  'Enter an IANA time zone': 22,
  'Use an IANA time zone such as America/Caracas or UTC': 23,
  'Maximum attachment size': 24,
  'Maximum PHP workers': 25,
  'Use fewer workers on a server with limited memory': 26,
  'Unable to initialize the notebook credentials': 27,
} as const
export type I18nKey = keyof typeof dict
export type LangDict = Record<(typeof dict)[I18nKey], string>
export default dict
