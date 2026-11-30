import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, map, of } from 'rxjs';

const FALLBACK_GALLERY_ITEMS = [
  {
    id: 'nf-1',
    title: 'Chief Federation Architect (Import Maps Lead)',
    url: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'nf-2',
    title: 'Principal esbuild Optimizer (Zero-Webpack Ops)',
    url: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'nf-3',
    title: 'Singleton State Guardian (NgRx Shared Store)',
    url: 'https://images.unsplash.com/photo-1495360010541-f48722b34f7d?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'nf-4',
    title: 'ShareScope Version Enforcer (autoShareScope)',
    url: 'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&w=400&q=80',
  },
];

@Injectable({
  providedIn: 'root'
})
export class GalleryApiService {

  constructor(private http: HttpClient) {
    console.log('GalleryApiService created');
  }

  getCatsList() {
    console.log('getCatsList called');
    const limit = 20;
    const url = `https://www.reddit.com/r/catswithjobs/.json?limit=${limit}`;
    return this.http.get(url).pipe(
      map((response: any) => {
        const cats = [] as any;
        response?.data?.children?.forEach((res: any) => {
          const title = res.data.title;
          const id = res.data.id;
          const url = res.data.preview?.images[0]?.resolutions[2]?.url;
          if (url) {
            cats.push({
              id,
              title,
              url: url.replaceAll('&amp;', '&')
            });
          }
        });
        return cats.length > 0 ? cats : FALLBACK_GALLERY_ITEMS;
      }),
      catchError(() => of(FALLBACK_GALLERY_ITEMS))
    );
  }
}
