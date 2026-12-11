import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '6.1.2:0',
  releaseNotes: {
    en_US: 'Updates nginx to 1.30.9 and fixes bugs in the notebook.',
    es_ES: 'Actualiza nginx a 1.30.9 y corrige errores en el cuaderno.',
    de_DE: 'Aktualisiert nginx auf 1.30.9 und behebt Fehler im Laborbuch.',
    pl_PL: 'Aktualizuje nginx do wersji 1.30.9 i poprawia błędy w notatniku.',
    fr_FR:
      'Met à jour nginx vers la version 1.30.9 et corrige des erreurs du cahier.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
