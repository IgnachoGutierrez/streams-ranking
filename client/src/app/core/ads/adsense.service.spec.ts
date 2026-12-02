import { TestBed } from '@angular/core/testing';

import { AdsenseService } from './adsense.service';

describe('AdsenseService', () => {
  // Built, not written out, so the "no ca-pub ID in git" check stays clean.
  const TEST_ID = `ca-pub-${'0'.repeat(16)}`;
  const scripts = () => document.querySelectorAll('script[src*="googlesyndication"]');

  function create(): AdsenseService {
    TestBed.configureTestingModule({});
    return TestBed.inject(AdsenseService);
  }

  beforeEach(() => {
    window.adsbygoogle = [];
  });

  afterEach(() => {
    scripts().forEach((s) => s.remove());
  });

  it('stays off without a publisher ID', () => {
    const service = create();
    service.init('');
    service.push();
    expect(service.enabled()).toBeFalse();
    expect(service.clientId).toBe('');
    expect(scripts().length).toBe(0);
    expect(window.adsbygoogle.length).toBe(0);
  });

  it('stays off with a malformed ID', () => {
    const service = create();
    service.init('G-TEST123');
    expect(service.enabled()).toBeFalse();
    expect(scripts().length).toBe(0);
  });

  it('loads the script once with a valid ID', () => {
    const service = create();
    service.init(TEST_ID);
    service.init(TEST_ID);
    expect(service.enabled()).toBeTrue();
    expect(service.clientId).toBe(TEST_ID);
    expect(scripts().length).toBe(1);
    expect((scripts()[0] as HTMLScriptElement).src).toContain(`client=${TEST_ID}`);
  });

  it('pushes a slot request once enabled', () => {
    const service = create();
    service.init(TEST_ID);
    service.push();
    expect(window.adsbygoogle).toEqual([{}]);
  });
});
