import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import envConfig from '../../global-env';
import { AppointmentLoginPage } from '../../pages/AppointmentLoginPage';
import { AppointmentsPage } from '../../pages/AppointmentsPage';
import { resolveOriginUrl, resolvePublicLoginUrl } from '../../utils/UrlHelper';

const BOOKING_PROCEDURE_ID = 3955;

/** The page must fit the phone screen: no sideways scrolling, and no field or button cut off at the edge. */
async function expectFitsPhoneScreen(page: Page) {
  const screenWidth = page.viewportSize()!.width;
  const { pageWidth, cutOff } = await page.evaluate(width => ({
    pageWidth: document.documentElement.scrollWidth,
    cutOff: [...document.querySelectorAll<HTMLElement>('button, input, select, textarea, a[href]')]
      .filter(el => el.checkVisibility({ visibilityProperty: true, opacityProperty: true }))
      .map(el => ({ name: el.getAttribute('aria-label') || el.id || el.innerText || el.tagName, box: el.getBoundingClientRect() }))
      .filter(({ box }) => box.width > 0 && box.height > 0 && (box.left < -1 || box.right > width + 1))
      .map(({ name, box }) => `${name.trim().slice(0, 60)} (${Math.round(box.left)}–${Math.round(box.right)}px)`),
  }), screenWidth);

  expect.soft(pageWidth, 'The page must not scroll sideways').toBeLessThanOrEqual(screenWidth);
  expect.soft(cutOff, `Fields and buttons must stay inside the ${screenWidth}px wide screen`).toEqual([]);
}

test.describe('Participant pages on a phone', { tag: '@mobile' }, () => {
  test('Appointment access page fits the phone screen @regression', async ({ participantPage }) => {
    await participantPage.goto(resolvePublicLoginUrl());
    await new AppointmentLoginPage(participantPage).verifyAppointmentAccessElementsVisible();
    await expectFitsPhoneScreen(participantPage);
  });

  test('Public booking calendar and personal details fit the phone screen @regression', async ({ participantPage }) => {
    const { companyId } = envConfig.defaults;

    await test.step('Date and time step', async () => {
      await participantPage.goto(`${resolveOriginUrl()}/appointmentform/new/company/${companyId}/procedure/${BOOKING_PROCEDURE_ID}/date`);
      await expect(participantPage.getByRole('button', { name: /^\d{2}:\d{2} - \d{2}:\d{2}$/ }).first()).toBeVisible({ timeout: 20000 });
      await expectFitsPhoneScreen(participantPage);
    });

    await test.step('Personal details step', async () => {
      await new AppointmentsPage(participantPage).openPublicBookingPersonalDetailsStep(participantPage, companyId, BOOKING_PROCEDURE_ID);
      await expectFitsPhoneScreen(participantPage);
    });
  });
});
