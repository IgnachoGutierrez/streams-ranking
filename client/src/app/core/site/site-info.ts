import { InjectionToken } from '@angular/core';

import { environment } from '../../../environments/environment';

/** Who runs the site, as shown on the privacy policy page. */
export interface SiteInfo {
  /** Person or company responsible for the site; empty when not configured. */
  operator: string;
  /** Contact email for privacy requests; empty when not configured. */
  contactEmail: string;
}

/**
 * Comes from SITE_OPERATOR and SITE_CONTACT_EMAIL at build time (see
 * .env.template and client/Dockerfile). Tests can provide their own value.
 */
export const SITE_INFO = new InjectionToken<SiteInfo>('SITE_INFO', {
  providedIn: 'root',
  factory: () => ({
    operator: environment.siteOperator.trim(),
    contactEmail: environment.siteContactEmail.trim(),
  }),
});
