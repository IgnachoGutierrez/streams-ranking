import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Meta, Title } from '@angular/platform-browser';
import { Router, TitleStrategy, provideRouter } from '@angular/router';

import { APP_NAME, AppTitleStrategy, DEFAULT_DESCRIPTION } from './app-title.strategy';

@Component({ template: '' })
class DummyComponent {}

describe('AppTitleStrategy', () => {
  let router: Router;
  let title: Title;
  let meta: Meta;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          {
            path: 'with',
            title: 'Con',
            data: { description: 'Página con descripción', robots: 'noindex' },
            component: DummyComponent,
          },
          { path: 'without', title: 'Sin', component: DummyComponent },
        ]),
        { provide: TitleStrategy, useClass: AppTitleStrategy },
      ],
    });
    router = TestBed.inject(Router);
    title = TestBed.inject(Title);
    meta = TestBed.inject(Meta);
  });

  it('sets the title and the route description', async () => {
    await router.navigateByUrl('/with');
    expect(title.getTitle()).toBe(`Con | ${APP_NAME}`);
    expect(meta.getTag('name="description"')?.content).toBe('Página con descripción');
    expect(meta.getTag('property="og:title"')?.content).toBe(`Con | ${APP_NAME}`);
    expect(meta.getTag('property="og:description"')?.content).toBe('Página con descripción');
    expect(meta.getTag('name="twitter:description"')?.content).toBe('Página con descripción');
    expect(meta.getTag('name="robots"')?.content).toBe('noindex');
  });

  it('falls back to the default description', async () => {
    await router.navigateByUrl('/with');
    await router.navigateByUrl('/without');
    expect(meta.getTag('name="description"')?.content).toBe(DEFAULT_DESCRIPTION);
    expect(meta.getTag('name="robots"')).toBeNull();
  });
});
