import { execFileSync } from 'node:child_process';
import { loadPublicEnv } from './load-public-env.mjs';

loadPublicEnv();
if (process.env.PUBLIC_SITE_LIVE === 'true') {
  execFileSync(process.execPath, ['scripts/check-launch.mjs'], { stdio: 'inherit' });
} else {
  console.log('Building non-indexable preview (PUBLIC_SITE_LIVE != true).');
}
