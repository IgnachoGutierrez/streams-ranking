import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { AnalyticsService } from '../../analytics/analytics.service';
import { APP_NAME } from '../../title/app-title.strategy';

/** Site footer: links to the privacy policy and lets users change their cookie choice. */
@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  protected readonly analytics = inject(AnalyticsService);
  protected readonly appName = APP_NAME;
  protected readonly year = new Date().getFullYear();

  /** Shows the cookie banner again. */
  protected changeCookies(): void {
    this.analytics.resetConsent();
  }
}
