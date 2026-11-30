import {
  withNativeFederation,
  shareAll,
  autoShareScope,
} from '@angular-architects/native-federation/config';

export default withNativeFederation({
  name: 'shell',

  // Pins shared Angular runtime packages to the same minor release (e.g., "ng22.1")
  // so micro-frontends on different major/minor versions don't collide at runtime.
  shareScope: autoShareScope({ level: 'minor' }),

  shared: {
    ...shareAll(
      {
        singleton: true,
        strictVersion: true,
        requiredVersion: 'auto',
        build: 'package',
      },
      {
        overrides: {
          '@angular/core': {
            singleton: true,
            strictVersion: true,
            requiredVersion: 'auto',
            build: 'package',
            includeSecondaries: { keepAll: true },
          },
        },
      }
    ),
  },

  skip: [
    'rxjs/ajax',
    'rxjs/fetch',
    'rxjs/testing',
    'rxjs/webSocket',
    '@angular-architects/module-federation',
    '@nrwl/angular',
    '@nrwl/devkit',
    '@nrwl/react',
    '@types/three',
    'three',
    'zego-express-engine-webrtc',
    /^@nrwl\//,
    /^@types\//,
  ],

  features: {
    ignoreUnusedDeps: true,
    denseChunking: true,
    denseExternals: true,
  },
});
