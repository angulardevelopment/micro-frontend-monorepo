import { Component, OnInit } from '@angular/core';
import { GalleryFacade, GalleryEntity } from '@test/shared/data-store';

@Component({
  selector: 'test-entry',
  templateUrl: './entry.component.html',
  styleUrls: ['./entry.component.css'],
  standalone: false,
})
export class EntryComponent implements OnInit {
  cats = this.galleryFacade.allGallery$;
  selectedCats = this.galleryFacade.selectedCats$;

  remoteMetadata = {
    name: 'gallery',
    port: 4201,
    exposedModule: './Module (RemoteEntryModule)',
    shareScope: 'ng22.1 (autoShareScope)',
    sharedStore: '@test/shared/data-store (Singleton NgRx Store)',
  };

  constructor(private galleryFacade: GalleryFacade) {
      this.cats.subscribe((cats) => {
      console.log('cats', cats);
    });
  }

  ngOnInit(): void {
    this.galleryFacade.init();
  }

  toggleSelectCat(cat: GalleryEntity): void {
    this.galleryFacade.toggleSelectCat(cat);
  }

  isSelected(catId: string) {
    return this.galleryFacade.isCatSelected(catId);
  }
}
