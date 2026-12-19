import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '6.1.3:0',
  releaseNotes: {
    en_US:
      'Includes PHP 8.4.29 security fixes. Limits what visitors can see without signing in and excludes deleted attachments from ZIP exports.',
    es_ES:
      'Incluye correcciones de seguridad de PHP 8.4.29. Limita lo que los visitantes pueden ver sin iniciar sesión y excluye los adjuntos eliminados de los archivos ZIP.',
    de_DE:
      'Enthält die Sicherheitskorrekturen von PHP 8.4.29. Beschränkt die ohne Anmeldung sichtbaren Daten und lässt gelöschte Anhänge beim ZIP-Export aus.',
    pl_PL:
      'Zawiera poprawki zabezpieczeń PHP 8.4.29. Ogranicza dostęp do danych bez logowania i pomija usunięte załączniki przy eksporcie ZIP.',
    fr_FR:
      'Inclut les correctifs de sécurité de PHP 8.4.29. Limite les données visibles sans connexion et exclut les pièces jointes supprimées des exports ZIP.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
