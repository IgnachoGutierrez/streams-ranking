import { DOCUMENT, Injectable, inject, signal } from '@angular/core';

import { environment } from '../../../environments/environment';

declare global {
  interface Window {
    adsbygoogle: unknown[];
  }
}

const CLIENT_ID_PATTERN = /^ca-pub-\d{16}$/;

/**
 * Google AdSense (adsbygoogle.js). Does nothing unless the build received a
 * publisher ID (see ADSENSE_CLIENT_ID in .env.template and client/Dockerfile).
 */
@Injectable({ providedIn: 'root' })
export class AdsenseService {
  private readonly document = inject(DOCUMENT);

  private readonly _enabled = signal(false);
  private _clientId = '';

  /** True once adsbygoogle.js is set up, i.e. the build has a publisher ID. */
  readonly enabled = this._enabled.asReadonly();

  get clientId(): string {
    return this._clientId;
  }

  init(id: string = environment.adsenseClientId): void {
    const win = this.document.defaultView;
    if (this._enabled() || !win || !CLIENT_ID_PATTERN.test(id)) return;
    this._enabled.set(true);
    this._clientId = id;

    win.adsbygoogle = win.adsbygoogle || [];

    const script = this.document.createElement('script');
    script.async = true;
    script.crossOrigin = 'anonymous';
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${id}`;
    this.document.head.appendChild(script);
  }

  /** Fills one <ins class="adsbygoogle"> slot. Call once per rendered slot. */
  push(): void {
    if (this._enabled()) (window.adsbygoogle = window.adsbygoogle || []).push({});
  }
}
