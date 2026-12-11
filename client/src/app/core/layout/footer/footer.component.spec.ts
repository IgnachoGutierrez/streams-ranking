import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { AnalyticsService } from '../../analytics/analytics.service';
import { FooterComponent } from './footer.component';

describe('FooterComponent', () => {
  let fixture: ComponentFixture<FooterComponent>;
  let host: HTMLElement;
  const enabled = signal(true);
  const analytics = { enabled, resetConsent: jasmine.createSpy('resetConsent') };

  const cookiesButton = () => host.querySelector('button');

  beforeEach(async () => {
    enabled.set(true);
    analytics.resetConsent.calls.reset();

    await TestBed.configureTestingModule({
      imports: [FooterComponent],
      providers: [provideRouter([]), { provide: AnalyticsService, useValue: analytics }],
    }).compileComponents();

    fixture = TestBed.createComponent(FooterComponent);
    host = fixture.nativeElement;
    fixture.detectChanges();
  });

  it('links to the privacy policy', () => {
    const link = host.querySelector('a');
    expect(link?.textContent?.trim()).toBe('Política de privacidad');
    expect(link?.getAttribute('href')).toBe('/privacidad');
  });

  it('shows the cookie banner again on "Configurar cookies"', () => {
    cookiesButton()!.click();
    expect(analytics.resetConsent).toHaveBeenCalled();
  });

  it('hides "Configurar cookies" when analytics is off', () => {
    enabled.set(false);
    fixture.detectChanges();
    expect(cookiesButton()).toBeNull();
  });
});
