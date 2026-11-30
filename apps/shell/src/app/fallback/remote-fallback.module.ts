import { Component, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';

@Component({
  selector: 'test-remote-fallback',
  standalone: false,
  template: `
    <div class="fallback-card">
      <div class="fallback-badge">FAULT ISOLATION &amp; ZERO-CRASH FALLBACK ACTIVE</div>
      <h2>Remote Micro-Frontend "{{ remoteName }}" is Currently Offline</h2>
      <p>
        Thanks to <code>@angular-architects/native-federation</code>'s built-in
        <code>loadRemoteModule(&#123; remoteName, exposedModule, fallback &#125;)</code> option,
        the <strong>Shell Host</strong> continues running normally even when an independent team's remote server is stopped or mid-deployment!
      </p>
      <div class="cmd-box">
        <span>To start the <strong>{{ remoteName }}</strong> remote server on port {{ port }}, run:</span>
        <code>npx nx serve {{ remoteName }}</code>
      </div>
      <a routerLink="/" class="back-btn">← Return to Shell Architecture Dashboard</a>
    </div>
  `,
  styles: [
    `
      .fallback-card {
        margin: 1.5rem;
        padding: 2rem;
        border-radius: 12px;
        background: #fffbeb;
        border: 2px solid #f59e0b;
        color: #78350f;
        font-family: system-ui, -apple-system, sans-serif;
      }
      .fallback-badge {
        display: inline-block;
        background: #d97706;
        color: #fff;
        font-size: 0.75rem;
        font-weight: 700;
        padding: 0.25rem 0.65rem;
        border-radius: 999px;
        margin-bottom: 0.75rem;
      }
      h2 {
        margin: 0 0 0.5rem;
      }
      p {
        line-height: 1.5;
        margin-bottom: 1.25rem;
      }
      .cmd-box {
        background: #1e293b;
        color: #f8fafc;
        padding: 1rem;
        border-radius: 8px;
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        margin-bottom: 1.25rem;
      }
      .cmd-box code {
        color: #38bdf8;
        font-size: 1rem;
        font-weight: 700;
      }
      .back-btn {
        display: inline-block;
        text-decoration: none;
        background: #0f172a;
        color: #fff;
        padding: 0.6rem 1.1rem;
        border-radius: 8px;
        font-weight: 600;
      }
    `,
  ],
})
export class RemoteFallbackComponent {
  remoteName = 'remote';
  port = 4201;

  constructor(private route: ActivatedRoute) {
    const path = this.route.snapshot.parent?.routeConfig?.path || 'gallery';
    this.remoteName = path;
    this.port = path === 'admin' ? 4202 : 4201;
  }
}

@NgModule({
  declarations: [RemoteFallbackComponent],
  imports: [
    CommonModule,
    RouterModule.forChild([
      {
        path: '',
        component: RemoteFallbackComponent,
      },
    ]),
  ],
})
export class RemoteFallbackModule {}
