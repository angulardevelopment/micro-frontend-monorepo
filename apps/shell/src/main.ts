import { initFederation } from '@angular-architects/native-federation';

/**
 * Dynamic Host Bootstrap:
 * 1. Fetches '/assets/federation.manifest.json' at runtime (no rebuild needed when remote URLs change).
 * 2. Negotiates shared dependencies (Angular, RxJS, NgRx, @test/shared/data-store) and generates a browser Import Map.
 * 3. Enables Server-Sent Events ({ sse: true }) for automatic shell reload when a remote MFE rebuilds in dev mode.
 * 4. Gracefully proceeds to bootstrap the shell even if one or more remotes are offline during startup.
 */
initFederation('/assets/federation.manifest.json', { sse: true })
  .catch((err) => {
    console.warn(
      '[Native Federation] Some remotes in federation.manifest.json could not be reached at startup. Shell will still bootstrap with fault isolation:',
      err
    );
  })
  .then(() => import('./bootstrap'))
  .catch((err) => console.error(err));
