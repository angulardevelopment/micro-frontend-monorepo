import { Component, OnInit } from '@angular/core';
import { map } from 'rxjs';
import { loadRemoteModule } from '@angular-architects/native-federation';
import { GalleryFacade, GalleryEntity } from '@test/shared/data-store';

interface ImportMapEntry {
  specifier: string;
  url: string;
}

@Component({
  selector: 'test-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
  standalone: false,
})
export class HomeComponent implements OnInit {
  allCats$ = this.galleryFacade.allGallery$;
  selectedCats$ = this.galleryFacade.selectedCats$.pipe(
    map((selectedCats: Map<string, GalleryEntity>) =>
      Array.from(selectedCats.values())
    )
  );

  importMapEntries: ImportMapEntry[] = [];
  importMapFilter = '';
  manifestConfig = {
    gallery: 'http://localhost:4201/remoteEntry.json',
    admin: 'http://localhost:4202/remoteEntry.json',
  };

  probeStatus = '';

  maintenanceHighlights = [
    {
      badge: 'Web Standards (ESM + Import Maps)',
      title: 'Zero Webpack Lock-In',
      detail:
        'Uses browser-native ECMAScript modules and <script type="importmap-shim"> instead of proprietary Webpack runtime globals. Works seamlessly with Angular’s ultra-fast esbuild ApplicationBuilder (@angular/build:application).',
    },
    {
      badge: 'Dynamic Manifest Deployment',
      title: 'Update Remote URLs Without Rebuilding Shell',
      detail:
        'initFederation("/assets/federation.manifest.json") resolves remote endpoints at runtime. DevOps can promote a remote MFE or roll back a release by updating JSON—zero Shell recompilation.',
    },
    {
      badge: 'autoShareScope() & Singleton Safety',
      title: 'Safe Multi-Team Angular Upgrades',
      detail:
        'shareScope: autoShareScope({ level: "minor" }) pins shared dependencies to "ng22.1", preventing version collisions while allowing independent patch deployments.',
    },
    {
      badge: 'Typed loadRemoteModule Fallback',
      title: 'Fault-Isolated Micro-Frontends',
      detail:
        'If a remote service is down or deploying, loadRemoteModule({ remoteName, exposedModule, fallback }) renders a graceful fallback module instead of crashing the host router.',
    },
  ];

  constructor(private galleryFacade: GalleryFacade) {}

  ngOnInit(): void {
    this.inspectBrowserImportMap();
  }

  inspectBrowserImportMap(): void {
    const scripts = Array.from(
      document.querySelectorAll(
        'script[type="importmap-shim"], script[type="importmap"]'
      )
    );
    const entries: ImportMapEntry[] = [];
    for (const script of scripts) {
      try {
        const parsed = JSON.parse(script.textContent || '{}');
        const imports = parsed.imports || {};
        for (const [specifier, url] of Object.entries(imports)) {
          entries.push({ specifier, url: String(url) });
        }
      } catch {
        // Ignore malformed script tag
      }
    }
    if (entries.length === 0) {
      // Provide representative entries when inspected outside es-module-shims runtime
      this.importMapEntries = [
        { specifier: '@angular/core', url: '/_nf-shared/@angular_core.ng22.1.js' },
        { specifier: '@angular/common', url: '/_nf-shared/@angular_common.ng22.1.js' },
        { specifier: '@angular/router', url: '/_nf-shared/@angular_router.ng22.1.js' },
        { specifier: '@ngrx/store', url: '/_nf-shared/@ngrx_store.ng22.1.js' },
        { specifier: '@ngrx/effects', url: '/_nf-shared/@ngrx_effects.ng22.1.js' },
        { specifier: '@test/shared/data-store', url: '/_nf-shared/@test_shared_data-store.js' },
        { specifier: 'rxjs', url: '/_nf-shared/rxjs.ng22.1.js' },
      ];
    } else {
      this.importMapEntries = entries.sort((a, b) =>
        a.specifier.localeCompare(b.specifier)
      );
    }
  }

  get filteredImportMapEntries(): ImportMapEntry[] {
    const q = this.importMapFilter.trim().toLowerCase();
    if (!q) {
      return this.importMapEntries.slice(0, 18);
    }
    return this.importMapEntries.filter(
      (e) =>
        e.specifier.toLowerCase().includes(q) ||
        e.url.toLowerCase().includes(q)
    );
  }

  toggleCatFromHost(cat: GalleryEntity): void {
    this.galleryFacade.toggleSelectCat(cat);
  }

  isSelected(catId: string) {
    return this.galleryFacade.isCatSelected(catId);
  }

  async simulateOfflineRemoteFallback(): Promise<void> {
    this.probeStatus = 'Testing fault-isolated loadRemoteModule() with an unreachable remote...';
    const result = await loadRemoteModule({
      remoteEntry: 'http://localhost:4999/unreachable-remoteEntry.json',
      remoteName: 'billing-mfe',
      exposedModule: './Component',
      fallback: {
        status: 'FALLBACK_ACTIVATED',
        message:
          'Graceful fallback returned! Host application stayed 100% healthy despite remote outage on port 4999.',
      },
    });
    this.probeStatus = `[${result.status}] ${result.message}`;
  }
}
