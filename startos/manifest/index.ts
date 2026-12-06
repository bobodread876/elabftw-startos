import { setupManifest } from '@start9labs/start-sdk'
import { long, short } from './i18n'

export const manifest = setupManifest({
  id: 'elabftw',
  title: 'eLabFTW',
  license: 'AGPL-3.0-or-later',
  packageRepo: 'https://github.com/bobodread876/elabftw-startos',
  upstreamRepo: 'https://github.com/elabftw/elabftw',
  marketingUrl: 'https://www.elabftw.net',
  donationUrl: null,
  description: { short, long },
  volumes: ['database', 'uploads', 'exports', 'startos'],
  images: {
    web: {
      source: { dockerBuild: { dockerfile: 'Dockerfile', workdir: '.' } },
      arch: ['x86_64', 'aarch64'],
    },
    mysql: {
      source: {
        dockerTag:
          'mysql:8.4@sha256:dda33f32f0a2dce4cdbf3ffc3ea4db2a99d8f3fa4f22ad41986995f5b9fa46e5',
      },
      arch: ['x86_64', 'aarch64'],
    },
  },
})
