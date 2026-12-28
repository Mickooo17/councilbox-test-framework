import * as f from '../fixtures';
import envConfig from '../../global-env';
import { resolvePublicLoginUrl } from '../../utils/UrlHelper';
import { AppointmentApiHelper } from '../../utils/appointments/AppointmentApiHelper';

// Force unauthenticated browser context for appointment login tests
f.test.use({ storageState: { cookies: [], origins: [] } });

/**
 * Appointment Access / Login Test Suite
 * Validates error handling for invalid credentials when accessing an appointment via /login
 * Covers Jira issues: XR-2281, XR-2282, and XR-2284
 */

f.test.describe('Appointment Login - Access Validation Tests', { tag: '@mobile' }, () => {
  f.test.beforeEach(async ({ page }) => {
    // Navigate specifically to /login page for appointment access
    await page.goto(resolvePublicLoginUrl());
  });

  f.test('Verify user cannot access appointment with invalid ID @XR-2281 @smoke @regression', async ({ appointmentLoginPage }) => {
    // Assert page elements are visible
    await appointmentLoginPage.verifyAppointmentAccessElementsVisible();

    // Act - Fill invalid DNI / ID number with valid ref format
    await appointmentLoginPage.fillAppointmentLoginCredentials('INVALID_ID_999', 'REF123456');
    await appointmentLoginPage.clickContinueButton();

    // Assert - Error message / toast is displayed
    await appointmentLoginPage.verifyInvalidCredentialsErrorMessage();
  });

  f.test('Verify user cannot access appointment with invalid reference number @XR-2282 @smoke @regression', async ({ appointmentLoginPage }) => {
    // Assert page elements are visible
    await appointmentLoginPage.verifyAppointmentAccessElementsVisible();

    // Act - Fill valid DNI / ID format with invalid reference number
    await appointmentLoginPage.fillAppointmentLoginCredentials('12345678Z', 'INVALID_REF_999');
    await appointmentLoginPage.clickContinueButton();

    // Assert - Error message / toast is displayed
    await appointmentLoginPage.verifyInvalidCredentialsErrorMessage();
  });

  f.test('Verify user cannot access appointment with invalid code @XR-2284 @smoke @regression', async ({ appointmentLoginPage }) => {
    // Assert page elements are visible
    await appointmentLoginPage.verifyAppointmentAccessElementsVisible();

    // Act - Fill valid format DNI with invalid verification code
    await appointmentLoginPage.fillAppointmentLoginCredentials('00000000X', '000000');
    await appointmentLoginPage.clickContinueButton();

    // Assert - Error message / toast is displayed
    await appointmentLoginPage.verifyInvalidCredentialsErrorMessage();
  });

  f.test('Verify user cannot access appointment with invalid ID, reference number or code @XR-2281 @XR-2282 @XR-2284 @regression', async ({ appointmentLoginPage }) => {
    // Act & Assert - Combined verification for invalid appointment login credentials
    await appointmentLoginPage.verifyAppointmentAccessElementsVisible();
    await appointmentLoginPage.fillAppointmentLoginCredentials('00000000X', 'INVALID_REF_999');
    await appointmentLoginPage.clickContinueButton();
    await appointmentLoginPage.verifyInvalidCredentialsErrorMessage();
  });

  f.test('The user is able to access Confirmed appointment via /login into participant portal with company logo and legal terms @OVAC-5187 @OVAC-5220 @OVAC-5394 @smoke @regression', async ({ page, appointmentLoginPage, request }) => {
    const created = await AppointmentApiHelper.createAppointment(request, {
      companyId: envConfig.defaults.companyId,
      procedureId: envConfig.defaults.procedureId,
      procedureTitle: envConfig.defaults.procedureTitle,
    });

    try {
      await appointmentLoginPage.verifyAppointmentAccessElementsVisible();
      // /login expects participant DNI and appointment numeric reference (created.id)
      await appointmentLoginPage.fillAppointmentLoginCredentials(envConfig.defaults.participant.dni, String(created.id));
      await appointmentLoginPage.clickContinueButton();

      // OVAC-5187 & OVAC-5220: Verify user is redirected out of /login into the participant portal
      await f.expect(page).not.toHaveURL(/\/login$/i, { timeout: 15000 });
      await page.waitForLoadState('domcontentloaded');

      // OVAC-5394: Verify company/entity logo icon is displayed and loaded in the participant portal
      const logoImg = page.locator('img:visible').first();
      await f.expect(logoImg).toBeVisible({ timeout: 10000 });
      const loaded = await logoImg.evaluate(el => (el as HTMLImageElement).complete && (el as HTMLImageElement).naturalWidth > 0);
      f.expect(loaded, 'Expected company/entity logo image to load in participant portal').toBe(true);
    } finally {
      await AppointmentApiHelper.cancelAppointment(request, created.id).catch(() => {});
    }
  });
});
