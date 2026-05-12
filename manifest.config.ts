import { defineManifest } from '@crxjs/vite-plugin';
import pkg from './package.json';

export default defineManifest({
  manifest_version: 3,
  name: pkg.name,
  description: pkg.description,
  version: pkg.version,
  icons: {
    48: 'public/logo.png',
  },
  action: {
    default_icon: {
      48: 'public/logo.png',
    },
    default_popup: 'src/popup/index.html',
  },
  permissions: ['contentSettings', 'storage'],
  content_scripts: [
    {
      js: ['src/content/main.tsx'],
      matches: ['https://x.com/*', 'https://twitter.com/*'],
      run_at: 'document_idle',
    },
  ],
});
