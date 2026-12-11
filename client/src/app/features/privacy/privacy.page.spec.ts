import { TestBed } from '@angular/core/testing';

import { SITE_INFO, SiteInfo } from '../../core/site/site-info';
import { PrivacyPage } from './privacy.page';

describe('PrivacyPage', () => {
  function render(site: SiteInfo): HTMLElement {
    TestBed.configureTestingModule({
      imports: [PrivacyPage],
      providers: [{ provide: SITE_INFO, useValue: site }],
    });
    const fixture = TestBed.createComponent(PrivacyPage);
    fixture.detectChanges();
    return fixture.nativeElement;
  }

  const headings = (host: HTMLElement) =>
    Array.from(host.querySelectorAll('h2')).map((h) => h.textContent?.trim());
  const mailtoLinks = (host: HTMLElement) =>
    Array.from(host.querySelectorAll<HTMLAnchorElement>('a[href^="mailto:"]'));

  it('shows the operator and contact email when configured', () => {
    const host = render({ operator: 'Ana Pérez', contactEmail: 'privacidad@example.com' });
    expect(headings(host)).toContain('Quién es responsable');
    expect(host.querySelector('.privacy__contact')?.textContent).toContain('Ana Pérez');
    expect(mailtoLinks(host).map((a) => a.getAttribute('href'))).toEqual([
      'mailto:privacidad@example.com',
      'mailto:privacidad@example.com',
    ]);
  });

  it('leaves the contact details out when not configured', () => {
    const host = render({ operator: '', contactEmail: '' });
    expect(headings(host)).not.toContain('Quién es responsable');
    expect(mailtoLinks(host).length).toBe(0);
  });

  it('shows the operator without a contact email', () => {
    const host = render({ operator: 'Ana Pérez', contactEmail: '' });
    expect(host.querySelector('.privacy__contact')?.textContent?.trim()).toBe(
      'El responsable de este sitio es Ana Pérez.',
    );
    expect(mailtoLinks(host).length).toBe(0);
  });

  it('always includes the AdSense opt-out link', () => {
    const host = render({ operator: '', contactEmail: '' });
    expect(host.querySelector('a[href="https://adssettings.google.com"]')).not.toBeNull();
  });
});
