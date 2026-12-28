import type { Page } from '@playwright/test';
import { test as base, expect } from '../fixtures';
import { ParticipantPortalPage } from '../../pages/ParticipantPortalPage';
import { PublicBookingPage } from '../../pages/PublicBookingPage';

// Participants have no account, while the shared `page` fixture opens the admin login with a session token
export const test = base.extend<{
  participantPage: Page;
  portal: ParticipantPortalPage;
  booking: PublicBookingPage;
}>({
  participantPage: async ({ browser }, use) => {
    const context = await browser.newContext({ storageState: { cookies: [], origins: [] } });
    await use(await context.newPage());
    await context.close();
  },
  portal: async ({ participantPage }, use) => {
    await use(new ParticipantPortalPage(participantPage));
  },
  booking: async ({ participantPage }, use) => {
    await use(new PublicBookingPage(participantPage));
  },
});

export { expect };
