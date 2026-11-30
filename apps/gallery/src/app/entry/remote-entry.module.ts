import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { EntryComponent } from './entry.component';
import { GalleryStoreModule } from '@test/shared/data-store';

@NgModule({
  declarations: [EntryComponent],
  imports: [
    CommonModule,
    GalleryStoreModule,
    RouterModule.forChild([
      {
        path: '',
        component: EntryComponent,
      },
    ]),
  ],
  exports: [EntryComponent],
})
export class RemoteEntryModule {}
