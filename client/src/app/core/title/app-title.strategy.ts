import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, RouterStateSnapshot, TitleStrategy } from '@angular/router';

export const APP_NAME = 'Streams Ranking';

export const DEFAULT_DESCRIPTION =
  'Descubrí tus artistas y canciones más escuchados en Spotify. Tu top 50 del último mes, de los últimos 6 meses y de siempre. Gratis y sin registrarte.';

@Injectable()
export class AppTitleStrategy extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  override updateTitle(snapshot: RouterStateSnapshot): void {
    const pageTitle = this.buildTitle(snapshot);
    const fullTitle = pageTitle ? `${pageTitle} | ${APP_NAME}` : APP_NAME;
    this.title.setTitle(fullTitle);
    this.meta.updateTag({ property: 'og:title', content: fullTitle });
    this.meta.updateTag({ name: 'twitter:title', content: fullTitle });

    const description = this.routeData(snapshot.root, 'description') ?? DEFAULT_DESCRIPTION;
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ name: 'twitter:description', content: description });

    const robots = this.routeData(snapshot.root, 'robots');
    if (robots) {
      this.meta.updateTag({ name: 'robots', content: robots });
    } else {
      this.meta.removeTag('name="robots"');
    }
  }

  // Deepest route defining the key wins, mirroring how the router resolves titles.
  private routeData(route: ActivatedRouteSnapshot, key: string): string | undefined {
    let value: string | undefined;
    for (let current: ActivatedRouteSnapshot | null = route; current; current = current.firstChild) {
      value = current.data[key] ?? value;
    }
    return value;
  }
}
