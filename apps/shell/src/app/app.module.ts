import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { CommonModule, IMAGE_LOADER, NgOptimizedImage, provideImgixLoader, ImageLoaderConfig } from '@angular/common';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import { loadRemoteModule } from '@angular-architects/native-federation';
import { GalleryStoreModule } from '@test/shared/data-store';

import { AppComponent } from './app.component';
import { HomeComponent } from './home/home.component';
import { RemoteFallbackModule } from './fallback/remote-fallback.module';

@NgModule({
  declarations: [AppComponent, HomeComponent],
  imports: [
    BrowserModule,
    CommonModule,
    FormsModule,
    StoreModule.forRoot({}),
    EffectsModule.forRoot([]),
    GalleryStoreModule,
    RouterModule.forRoot(
      [
        {
          path: '',
          component: HomeComponent,
        },
        {
          path: 'gallery',
          loadChildren: () =>
            loadRemoteModule({
              remoteName: 'gallery',
              exposedModule: './Module',
              fallback: { RemoteEntryModule: RemoteFallbackModule },
            }).then((m) => m.RemoteEntryModule),
        },
        {
          path: 'admin',
          loadChildren: () =>
            loadRemoteModule({
              remoteName: 'admin',
              exposedModule: './Module',
              fallback: { AdminEntryModule: RemoteFallbackModule },
            }).then((m) => m.AdminEntryModule),
        },
      ],
      { initialNavigation: 'enabledBlocking' }
    ),
  ],
   providers: [
    // provideImgixLoader("https://picsum.photos/", {
    //   ensurePreconnect: true
    // }),
    // {
    //   provide: IMAGE_LOADER,
    //   useValue: (config: ImageLoaderConfig) => {
    //     return `https://example.com/images?src=${config.src}&width=${config.width}`
    //     // return `https://picsum.photos/200/300`
    //   }
    //   }
    // {
    //   provide: IMAGE_CONFIG,
    //   useValue: {
    //     breakpoints: [380, 640, 1200, 1920, 2048, 3840],
    // placeholderResolution: 25
    //   }
    // },
    // {
    //   provide: IMAGE_LOADER,
    //   useValue: (config: ImageLoaderConfig) => {
    //     return `https://cdn-images-1.medium.com/max/400/${config.src}`;
    //     // ${config.width} 400
    //   },
    // },
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
