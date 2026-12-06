import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '6.1.1:1',
  releaseNotes: {
    en_US: 'Cleaned up misleading startup warnings in the service logs.',
    es_ES:
      'Se corrigieron avisos engañosos de inicio en los registros del servicio.',
    de_DE:
      'Irreführende Startwarnungen in den Dienstprotokollen wurden behoben.',
    pl_PL: 'Usunięto mylące ostrzeżenia rozruchowe z dzienników usługi.',
    fr_FR:
      'Les avertissements de démarrage trompeurs ont été corrigés dans les journaux du service.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
