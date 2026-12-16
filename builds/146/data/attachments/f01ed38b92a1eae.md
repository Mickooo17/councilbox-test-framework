# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/procedures/procedureTests.spec.ts >> Procedures - Configuration & Documentation Tab Tests >> When creating appointment and navigating to the "Documentation" step - the URL is changing properly /documentation is added at the end of the URL @XR-2471 @OVAC-4929 @regression
- Location: tests/procedures/procedureTests.spec.ts:508:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('#cbx-header-third-dropdown-user').or(getByRole('button', { name: 'Actions Button' }).first()).or(locator('header button:has(img)')).or(locator('[class*="dropdown-user"]')).first()
Expected: visible
Timeout: 15000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('#cbx-header-third-dropdown-user').or(getByRole('button', { name: 'Actions Button' }).first()).or(locator('header button:has(img)')).or(locator('[class*="dropdown-user"]')).first() with timeout 15000ms
  - waiting for locator('#cbx-header-third-dropdown-user').or(getByRole('button', { name: 'Actions Button' }).first()).or(locator('header button:has(img)')).or(locator('[class*="dropdown-user"]')).first()

```

```yaml
- banner:
  - button " Entity 1":
    - text: 
    - paragraph: Entity 1
  - img "Logo Virtual Citizen Service Office"
  - button "Button user":
    - button "Button user"
- heading "Grupo Castelar - Legal & Notarial Management Portal" [level=2]
- heading "Login" [level=1]
- text: Email
- textbox "Email"
- text: Password
- textbox "Password"
- button "Toggle password visibility": 
- button "Access"
- img
- paragraph: Access with
- paragraph: Digital Certificate
- text: 
- link "Password recovery":
  - /url: /forgetPwd
- link "Access Councilbox corporate website":
  - /url: https://www.councilbox.com
  - img "Access Councilbox corporate website"
- paragraph: v8.8.4
- text:  Privacy policy Legal notice and Terms and conditions of use
```

# Test source

```ts
  1   | import { Page, Locator, expect, test } from '@playwright/test';
  2   | import { BasePage } from './BasePage';
  3   | 
  4   | export class HomePage extends BasePage {
  5   |   readonly profileIcon: Locator;
  6   | 
  7   |   constructor(page: Page) {
  8   |     super(page);
  9   |     this.profileIcon = page.locator('#cbx-header-third-dropdown-user')
  10  |       .or(page.getByRole('button', { name: 'Actions Button' }).first())
  11  |       .or(page.locator('header button:has(img)'))
  12  |       .or(page.locator('[class*="dropdown-user"]'))
  13  |       .first();
  14  |   }
  15  | 
  16  |   async verifyProfileIconIsAccessible() {
  17  |     await test.step('Verify profile icon is accessible', async () => {
> 18  |       await expect(this.profileIcon).toBeVisible({ timeout: 15000 });
      |                                      ^ Error: expect(locator).toBeVisible() failed
  19  |       await expect(this.profileIcon).toBeEnabled();
  20  |     });
  21  |   }
  22  | 
  23  |   async validateHomePageIsOpened() {
  24  |     await test.step('Validate home page is opened', async () => {
  25  |       const currentUrl = this.page.url();
  26  |       if (!currentUrl.includes('/company') && !currentUrl.includes('/admin')) {
  27  |         await expect(this.page).toHaveURL(/\/company|\/admin/i, { timeout: 15000 });
  28  |       }
  29  |       await this.verifyProfileIconIsAccessible();
  30  |       await this.dismissToastOrModal();
  31  |     });
  32  |   }
  33  | 
  34  |   async verifyHeaderLogoVisible() {
  35  |     await test.step('Verify entity/organization logo is visible at the top of the page', async () => {
  36  |       const logo = this.page.locator('header img, #cbx-header-third-logo-right, img[alt*="Logo"]').first();
  37  |       await expect(logo).toBeVisible({ timeout: 10000 });
  38  |     });
  39  |   }
  40  | 
  41  |   async hoverAccountIcon() {
  42  |     await test.step('Hover over Account icon in header', async () => {
  43  |       await this.profileIcon.waitFor({ state: 'visible', timeout: 10000 });
  44  |       await this.profileIcon.hover();
  45  |     });
  46  |   }
  47  | 
  48  |   async openAccountMenu() {
  49  |     await test.step('Open Account dropdown menu', async () => {
  50  |       await this.profileIcon.waitFor({ state: 'visible', timeout: 10000 });
  51  |       await this.profileIcon.click();
  52  |       // The Account dropdown is open once its items are shown
  53  |       const accountMenu = this.page.locator('#user-menu-settings, .cbx-dropdown-presentation, [role="menu"], .MuiPopover-root')
  54  |         .filter({ visible: true })
  55  |         .first();
  56  |       await expect(accountMenu).toBeVisible({ timeout: 10000 });
  57  |     });
  58  |   }
  59  | 
  60  |   async verifyOrganizationConfigOptionVisible(shouldBeVisible: boolean = true) {
  61  |     await test.step(`Verify organization/entity configuration option in account menu is ${shouldBeVisible ? 'visible' : 'hidden'}`, async () => {
  62  |       const orgOption = this.page.locator('.MuiPopover-root, [role="menu"], .cbx-header-dropdown')
  63  |         .getByText(/Grupo Castelar|Organization|Organisation|Entidad|Organización/i)
  64  |         .first();
  65  | 
  66  |       if (shouldBeVisible) {
  67  |         await expect(orgOption).toBeVisible({ timeout: 5000 });
  68  |       } else {
  69  |         await expect(orgOption).not.toBeVisible({ timeout: 5000 });
  70  |       }
  71  |     });
  72  |   }
  73  | 
  74  |   async clickOrganizationConfigOption() {
  75  |     await test.step('Click organization configuration option in account menu', async () => {
  76  |       const orgOption = this.page.locator('.MuiPopover-root, [role="menu"], .cbx-header-dropdown')
  77  |         .getByText(/Grupo Castelar|Organization|Organisation|Entidad|Organización/i)
  78  |         .first();
  79  |       await expect(orgOption).toBeVisible({ timeout: 5000 });
  80  |       await orgOption.click();
  81  |       await this.page.waitForURL(/.*\/(companies|entities)\/edit\/.*/i, { timeout: 15000 });
  82  |     });
  83  |   }
  84  | 
  85  |   async clickSignOff() {
  86  |     await test.step('Click Sign off button in account menu', async () => {
  87  |       // Intercept Logout mutation to prevent invalidating shared session for parallel test workers
  88  |       await this.page.route('**/graphql', async (route) => {
  89  |         const postData = route.request().postDataJSON();
  90  |         if (postData?.operationName === 'Logout') {
  91  |           await route.fulfill({
  92  |             status: 200,
  93  |             contentType: 'application/json',
  94  |             body: JSON.stringify({ data: { logout: { success: true, __typename: 'LogoutResponse' } } }),
  95  |           });
  96  |         } else {
  97  |           await route.continue();
  98  |         }
  99  |       });
  100 | 
  101 |       const signOffBtn = this.page.locator('.MuiPopover-root, [role="menu"], .cbx-header-dropdown')
  102 |         .getByText(/End session|Cerrar sesión|Sign off|Log out/i)
  103 |         .or(this.page.getByRole('menuitem', { name: /End session|Cerrar sesión|Sign off|Log out/i }))
  104 |         .first();
  105 |       await expect(signOffBtn).toBeVisible({ timeout: 5000 });
  106 |       await signOffBtn.click();
  107 |       await this.page.waitForURL(/.*(\/login|\/admin)/i, { timeout: 15000 });
  108 |       await expect(this.page).toHaveURL(/.*(\/login|\/admin)/i);
  109 |       const loginFormIndicator = this.page.getByRole('heading', { name: /Login/i })
  110 |         .or(this.page.getByRole('button', { name: /Access|Acceder/i }))
  111 |         .or(this.page.getByText(/^Login$/i))
  112 |         .or(this.page.locator('button:has-text("ACCESS"), button[type="submit"], #username, input[type="password"]'))
  113 |         .first();
  114 |       await expect(loginFormIndicator).toBeVisible({ timeout: 15000 });
  115 |     });
  116 |   }
  117 | 
  118 |   async verifyRoleDisplayedOnHover(expectedRolePattern: RegExp = /administrator|admin|super administrator|global administrator|professional|calendar manager/i) {
```