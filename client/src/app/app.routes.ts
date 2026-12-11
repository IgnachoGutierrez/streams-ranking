import { Routes } from '@angular/router';

import { authGuard } from './core/auth/auth.guard';

export const routes: Routes = [
  {
    path: '',
    title: 'Inicio',
    data: {
      description:
        'Descubrí tus artistas y canciones más escuchados en Spotify. Tu top 50 del último mes, de los últimos 6 meses y de siempre. Gratis y sin registrarte.',
    },
    loadComponent: () =>
      import('./features/landing/landing.page').then((m) => m.LandingPage),
  },
  {
    path: 'most-listened',
    title: 'Lo que más escuchaste',
    data: {
      description:
        'Tu ranking personal de Spotify: tus 50 artistas y canciones más escuchados del último mes, de los últimos 6 meses y de siempre.',
      // Requires login, so there is nothing for search engines to index.
      robots: 'noindex',
    },
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/most-listened/most-listened.page').then((m) => m.MostListenedPage),
  },
  {
    path: 'privacidad',
    title: 'Política de privacidad',
    data: {
      description:
        'Qué datos usa Streams Ranking, para qué, y qué cookies usan Spotify, Google Analytics y Google AdSense en este sitio.',
    },
    loadComponent: () => import('./features/privacy/privacy.page').then((m) => m.PrivacyPage),
  },
];
