import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '6.1.3:0',
  releaseNotes: {
    en_US:
      'Includes PHP 8.4.29 security fixes. Blocks anonymous access to submodels and excludes deleted attachments from ZIP exports.',
    es_ES:
      'Incluye correcciones de seguridad de PHP 8.4.29. Bloquea el acceso anónimo a los submodelos y excluye los adjuntos eliminados de los archivos ZIP.',
    de_DE:
      'Enthält die Sicherheitskorrekturen von PHP 8.4.29. Sperrt den anonymen Zugriff auf Untermodelle und lässt gelöschte Anhänge beim ZIP-Export aus.',
    pl_PL:
      'Zawiera poprawki zabezpieczeń PHP 8.4.29. Blokuje anonimowy dostęp do podmodeli i pomija usunięte załączniki przy eksporcie ZIP.',
    fr_FR:
      'Inclut les correctifs de sécurité de PHP 8.4.29. Bloque l’accès anonyme aux sous-modèles et exclut les pièces jointes supprimées des exports ZIP.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
