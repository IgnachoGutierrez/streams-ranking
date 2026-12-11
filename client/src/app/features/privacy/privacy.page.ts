import { Component, inject } from '@angular/core';

import { SITE_INFO } from '../../core/site/site-info';
import { APP_NAME } from '../../core/title/app-title.strategy';

const LAST_UPDATED = '3 de diciembre de 2026';

/** Privacy policy. Linked from the footer; required by Google AdSense. */
@Component({
  selector: 'app-privacy-page',
  templateUrl: './privacy.page.html',
  styleUrl: './privacy.page.scss',
})
export class PrivacyPage {
  private readonly site = inject(SITE_INFO);

  protected readonly appName = APP_NAME;
  protected readonly operator = this.site.operator;
  protected readonly contactEmail = this.site.contactEmail;
  protected readonly lastUpdated = LAST_UPDATED;
}
