import {
  withNativeFederation,
  shareAll,
  autoShareScope,
} from '@angular-architects/native-federation/config';

export default withNativeFederation({
  name: 'gallery',

  // Pin shared packages to the same Angular minor release scope ("ng22.1")
  shareScope: autoShareScope({ level: 'minor' }),

  exposes: {
    './Module': './apps/gallery/src/app/entry/remote-entry.module.ts',
    './Component': './apps/gallery/src/app/entry/entry.component.ts',
  },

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
