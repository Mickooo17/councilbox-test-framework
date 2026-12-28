import * as f from './fixtures';
import { resolvePublicLoginUrl } from '../utils/UrlHelper';

// Force unauthenticated browser context for login tests
f.test.use({ storageState: { cookies: [], origins: [] } });

/**
 * Login Page Test Suite
 * Contains all tests related to user login functionality
 */

f.test.describe('LoginPage - Authentication Tests', () => {
  f.test('should successfully login with valid credentials @OVAC-5360 @OVAC-5604 @OVAC-5785 @smoke @regression', async ({ loginPage, homePage }) => {
    // Arrange
    const username = f.adminProfessionalUser.username;
    const password = f.adminProfessionalUser.password;

    // Act
    await loginPage.login(username, password);

    // Assert
    await homePage.validateHomePageIsOpened();
  });
});

f.test.describe('LoginPage - Validation Tests', () => {
  f.test('should display error with empty credentials @OVAC-4838 @regression', async ({ loginPage }) => {
    // Arrange - empty credentials
    const username = '';
    const password = '';

    // Act
    await loginPage.login(username, password, false);

    // Assert
    await loginPage.validateErrorMessage();
  });

  f.test('should display error with empty username @regression', async ({ loginPage }) => {
    // Arrange
    const username = '';
    const password = f.adminUser.password;

    // Act
    await loginPage.login(username, password, false);

    // Assert
    await loginPage.validateErrorMessage();
  });

  f.test('should display error with empty password @regression', async ({ loginPage }) => {
    // Arrange
    const username = f.adminUser.username;
    const password = '';

    // Act
    await loginPage.login(username, password, false);

    // Assert
    await loginPage.validateErrorMessage();
  });

  f.test('should display error with invalid credentials @regression', async ({ loginPage }) => {
    // Arrange
    const username = `invalid.user+${Date.now()}@example.com`;
    const password = 'wrongPassword123';

    // Act
    await loginPage.login(username, password, false);

    // Assert
    await loginPage.validateErrorMessageForInvalidCredentials();
  });
});

f.test.describe('LoginPage - UI Tests', () => {
  f.test('Verify that "/login" page contains all fields and buttons @XR-2280 @smoke @regression', async ({ loginPage }) => {
    // Assert - Verify that login page contains all fields, buttons, and links
    await loginPage.verifyAllLoginFieldsAndButtonsVisible();
  });

  f.test('should verify footer links are present @regression', async ({ loginPage }) => {
    // Assert - Privacy policy and Legal notice links should be visible
    await loginPage.verifyFooterLinks();
  });

  f.test('should have all required appointment access elements visible @smoke', { tag: '@mobile' }, async ({ page, appointmentLoginPage }) => {
    // Act - Fixture opens /admin, so we need to navigate specifically to /login
    await page.goto(resolvePublicLoginUrl());

    // Assert
    await appointmentLoginPage.verifyAppointmentAccessElementsVisible();
  });

  f.test('Verify user cannot access appointment with invalid ID, reference number or code @XR-2281 @XR-2282 @XR-2284 @regression', async ({ page, appointmentLoginPage }) => {
    // Act - Fixture opens /admin, so we navigate specifically to /login
    await page.goto(resolvePublicLoginUrl());

    // Act - Fill invalid appointment credentials (invalid DNI/ID & reference number)
    await appointmentLoginPage.fillAppointmentLoginCredentials('00000000X', 'INVALID_REF_999');

    // Act - Click Continue
    await appointmentLoginPage.clickContinueButton();

    // Assert - Verify "Invalid credentials" error message is displayed
    await appointmentLoginPage.verifyInvalidCredentialsErrorMessage();
  });
});

f.test.describe('LoginPage - Password Recovery Tests', () => {
  f.test('should navigate to password recovery page @regression', async ({ loginPage }) => {
    // Act
    await loginPage.clickPasswordRecoveryLink();

    // Assert
    await loginPage.verifyPasswordRecoveryPage();
  });
});

f.test.describe('LoginPage - Password Visibility Tests', () => {
  f.test('should toggle password visibility @regression', async ({ loginPage }) => {
    // Arrange - type something in the password field first
    await loginPage.passwordInput.fill('testPassword123');

    // Assert - password is hidden by default
    await loginPage.verifyPasswordHidden();

    // Act - toggle visibility
    await loginPage.togglePasswordVisibility();

    // Assert - password is now visible
    await loginPage.verifyPasswordVisible();

    // Act - toggle back
    await loginPage.togglePasswordVisibility();

    // Assert - password is hidden again
    await loginPage.verifyPasswordHidden();
  });
});

f.test.describe('LoginPage - Language Selection Tests', () => {
  const languages = [
    { name: 'Español', code: 'ES', tag: '@XR-3038' },
    { name: 'Català', code: 'CA', tag: '@OVAC-4828 @regression' },
    { name: 'Galego', code: 'GL', tag: '@OVAC-4825 @regression' },
    { name: 'Euskera', code: 'EU', tag: '@OVAC-4827 @regression' },
    { name: 'English', code: 'EN', tag: '@OVAC-4851 @regression' },
    { name: 'Valencià', code: 'VA', tag: '@OVAC-4988 @regression' },
    { name: 'Italiano', code: 'IT', tag: '@OVAC-4853 @regression' },
  ] as const;

  for (const lang of languages) {
    f.test(`should select ${lang.name} language on the /login screen and display content properly ${lang.tag}`, { tag: '@mobile' }, async ({ page, loginPage }) => {
      // Act - Navigate to the /login screen
      await page.goto(resolvePublicLoginUrl());

      // Act - Click globe icon and select language
      await loginPage.selectLanguage(lang.name);

      // Assert - Verify page content is translated into selected language
      await loginPage.verifyLanguageSelected(lang.name);
    });
  }

  f.test('Title in the back office homepage changes across all supported languages (ES, EN, CAT, GAL, EU, IT) @OVAC-5409 @OVAC-5410 @OVAC-5411 @OVAC-5430 @OVAC-5432 @OVAC-5433 @regression', async ({ page }) => {
    const cases: Array<{ lang: string; expectedTitle: RegExp }> = [
      { lang: 'Español', expectedTitle: /Portal de Gestión Jurídica y Notarial|Acceso/i },
      { lang: 'English', expectedTitle: /Legal & Notarial Management Portal|Login/i },
      { lang: 'Català', expectedTitle: /Portal de Gestió Jurídica i Notarial|Accés/i },
      { lang: 'Galego', expectedTitle: /Portal de Xestión Xurídica e Notarial|Acceso/i },
      { lang: 'Euskera', expectedTitle: /Kudeaketa Juridiko eta Notarialerako Ataria|Sarrera/i },
      { lang: 'Italiano', expectedTitle: /Portale di Gestione Giuridica e Notarile|Accesso/i },
    ];

    const globeIcon = page.locator('.ri-global-line, i.ri-global-line, [class*="ri-global"]').first();
    await globeIcon.waitFor({ state: 'visible', timeout: 10000 });

    for (const c of cases) {
      await globeIcon.click();
      const opt = page.getByText(c.lang, { exact: true }).first();
      await opt.waitFor({ state: 'visible', timeout: 5000 });
      await opt.click();
      await f.expect(page.locator('body')).toContainText(c.expectedTitle, { timeout: 10000 });
    }
  });

  f.test('Appointment request home screen title and privacy policy link update across languages (ES, EN, CAT, GAL, EU, IT) @OVAC-5401 @OVAC-5402 @OVAC-5405 @OVAC-5406 @OVAC-5415 @OVAC-5707 @OVAC-5431 @OVAC-5434 @OVAC-5435 @OVAC-5436 @OVAC-5437 @OVAC-5438 @regression', { tag: '@mobile' }, async ({ page }) => {
    await page.goto(resolvePublicLoginUrl(), { waitUntil: 'domcontentloaded' });
    const globeIcon = page.locator('.ri-global-line, i.ri-global-line, [class*="ri-global"]').first();
    await globeIcon.waitFor({ state: 'visible', timeout: 10000 });

    const cases: Array<{ lang: string; expectedPrompt: RegExp; expectedPrivacy: RegExp }> = [
      { lang: 'Español', expectedPrompt: /Referencia de cita|CONTINUAR/i, expectedPrivacy: /Política de privacidad/i },
      { lang: 'English', expectedPrompt: /Appointment reference|CONTINUE/i, expectedPrivacy: /Privacy policy/i },
      { lang: 'Català', expectedPrompt: /Referència|cita|CONTINUAR/i, expectedPrivacy: /Política de privaci(tat|dad)/i },
      { lang: 'Galego', expectedPrompt: /Referencia da cita|CONTINUAR/i, expectedPrivacy: /Política de privacidade/i },
      { lang: 'Euskera', expectedPrompt: /JARRAITU|Hitzordu|Referencia|Sarrera/i, expectedPrivacy: /Pribatutasun-politika|Política de privacidad/i },
      { lang: 'Italiano', expectedPrompt: /Riferimento|CONTINUA|Accesso/i, expectedPrivacy: /Informativa sulla privacy/i },
    ];

    for (const c of cases) {
      await globeIcon.click();
      const opt = page.getByText(c.lang, { exact: true }).first();
      await opt.waitFor({ state: 'visible', timeout: 5000 });
      await opt.click();
      await f.expect(page.locator('body')).toContainText(c.expectedPrompt, { timeout: 10000 });
      await f.expect(page.locator('body')).toContainText(c.expectedPrivacy, { timeout: 10000 });
    }
  });
});

f.test.describe('LoginPage - Scroll Tests', () => {
  f.test('Verify scroll is removed from login page @XR-3083 @smoke @regression', async ({ loginPage }) => {
    // Assert - Verify login page does not have unnecessary vertical scrollbar
    await loginPage.verifyScrollIsRemoved();
  });
});



