# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/appointments/appointmentsTests.spec.ts >> Appointments Management - Status Verification Tests >> Documentation from the procedure cannot be changed during that appointment [Linear navigation procedure] @OVAC-5695 @regression
- Location: tests/appointments/appointmentsTests.spec.ts:1699:7

# Error details

```
TimeoutError: locator.waitFor: Timeout 10000ms exceeded.
Call log:
  - waiting for locator('a[href*="/procedures"]').or(getByRole('button', { name: /Procedures|Procedimientos/i })).first() to be visible

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - banner [ref=e4]:
    - button " Entity 1" [ref=e6] [cursor=pointer]:
      - generic [ref=e7]: 
      - paragraph [ref=e10]: Entity 1
    - generic [ref=e12]:
      - img "Logo Virtual Citizen Service Office" [ref=e14]
      - button [ref=e17] [cursor=pointer]:
        - button "Button user" [ref=e18]:
          - generic [aria-hidden] [ref=e19]: 
  - generic [ref=e23]:
    - heading "Grupo Castelar - Legal & Notarial Management Portal" [level=2] [ref=e27]
    - generic [ref=e31]:
      - generic [ref=e32]:
        - heading "Login" [level=1] [ref=e34]
        - generic [ref=e35]:
          - generic [ref=e38]:
            - generic [ref=e39]: Email
            - textbox "Email" [ref=e42]
          - generic [ref=e45]:
            - generic [ref=e46]: Password
            - generic [ref=e48]:
              - textbox "Password" [ref=e49]
              - button "Toggle password visibility" [ref=e51] [cursor=pointer]:
                - generic [ref=e52]: 
        - button "Access" [ref=e55] [cursor=pointer]:
          - generic [ref=e56]:
            - generic [ref=e57]: Access
            - generic [ref=e58]: 
        - generic [ref=e62]:
          - generic [ref=e67]:
            - paragraph [ref=e68]: Access with
            - paragraph [ref=e69]: Digital Certificate
          - generic [ref=e70]: 
        - link "Password recovery" [ref=e73] [cursor=pointer]:
          - /url: /forgetPwd
      - generic [ref=e76]:
        - generic [ref=e78]:
          - link [ref=e82] [cursor=pointer]:
            - /url: https://www.councilbox.com
            - img "Access Councilbox corporate website" [ref=e83]
          - generic [ref=e85]:
            - paragraph [ref=e87]: v8.8.3
            - generic "Help" [ref=e90] [cursor=pointer]: 
        - generic [ref=e94]:
          - generic [ref=e95]: Privacy policy
          - generic [ref=e98]: Legal notice and Terms and conditions of use
```

# Test source

```ts
  15  |         this.closeModalButton = page.locator('.MuiButtonBase-root.MuiIconButton-root.closeIcon');
  16  |         this.appointmentsButton = page.locator('a[href*="/company/"][href*="appointments"]').or(page.locator('a[href*="/company/"]')).or(page.getByRole('button', { name: /Appointments|Citas/i })).or(page.locator('.ri-calendar-line, [class*="calendar"]').locator('..')).first();
  17  |         this.institutionsButton = page.locator('a[href*="/entities"], a[href*="/companies"]').or(page.getByRole('button', { name: /Entities|Institutions|Entidades|Instituciones/i })).first();
  18  |         this.templatesButton = page.locator('a[href*="/drafts"]').or(page.getByRole('button', { name: /Templates|Plantillas/i })).first();
  19  |         this.proceduresButton = page.locator('a[href*="/procedures"]').or(page.getByRole('button', { name: /Procedures|Procedimientos/i })).first();
  20  |         this.documentationButton = page.locator('a[href*="/documentation"]').or(page.locator('#documentation-link')).first();
  21  |         this.usersButton = page.locator('a[href*="/users"]').or(page.getByRole('button', { name: /Users|Usuarios/i })).first();
  22  |         this.governmentIcon = page.locator('.ri-government-line, [class*="government"]').first();
  23  |         this.qaDevMenuItem = page.getByRole('menuitem', { name: /company-logo QA DEV|QA DEV|Grupo Castelar/i })
  24  |             .or(page.locator('[role="menuitem"]').filter({ hasText: /QA DEV|Grupo Castelar/i }))
  25  |             .or(page.getByText(/QA DEV|Grupo Castelar/i))
  26  |             .first();
  27  |     }
  28  | 
  29  |     async dismissModal() {
  30  |         await test.step('Dismiss modal dialog', async () => {
  31  |             const modal = this.page.locator('#alert-confirm, .MuiDialog-root, #modal');
  32  |             if (await modal.first().isVisible({ timeout: 2000 }).catch(() => false)) {
  33  |                 const actionBtn = modal.first().locator('button').first();
  34  |                 if (await actionBtn.isVisible({ timeout: 1000 }).catch(() => false)) {
  35  |                     await actionBtn.click();
  36  |                 } else {
  37  |                     await this.page.keyboard.press('Escape');
  38  |                 }
  39  |                 await modal.first().waitFor({ state: 'hidden', timeout: 5000 }).catch(() => {});
  40  |             }
  41  |         });
  42  |     }
  43  | 
  44  |     async dismissToastOrModal() {
  45  |         await test.step('Dismiss toast or modal banner if present', async () => {
  46  |             const closeBtn = this.page.locator(`
  47  |                 .slide-in button,
  48  |                 .slide-in [class*="close"],
  49  |                 .slide-in [aria-label*="close" i],
  50  |                 .MuiButtonBase-root.MuiIconButton-root.closeIcon,
  51  |                 button.closeIcon,
  52  |                 [class*="toast"] button,
  53  |                 [class*="snackbar"] button,
  54  |                 button[aria-label="close" i],
  55  |                 button[aria-label="Close" i]
  56  |             `).first();
  57  | 
  58  |             if (await closeBtn.isVisible({ timeout: 500 }).catch(() => false)) {
  59  |                 await closeBtn.click({ timeout: 1000, force: true }).catch(() => {});
  60  |             }
  61  | 
  62  |             const versionModal = this.page.locator('.MuiDialog-root, [role="dialog"], .cbx-Modal-container').filter({ hasText: /New version|Nueva versión/i }).first();
  63  |             if (await versionModal.isVisible({ timeout: 500 }).catch(() => false)) {
  64  |                 const closeBtn = versionModal.locator('button').first();
  65  |                 if (await closeBtn.isVisible().catch(() => false)) {
  66  |                     await closeBtn.click().catch(() => {});
  67  |                 } else {
  68  |                     await this.page.keyboard.press('Escape');
  69  |                 }
  70  |             }
  71  | 
  72  |             await this.page.evaluate(() => {
  73  |                 document.querySelectorAll('.slide-in, .cbx-dropdown-backdrop, .cbx-dropdown-presentation, [class*="Toastify__toast"], #modal.cbx-Modal-container, .cbx-Modal-backdrop, .MuiDialog-root, .MuiBackdrop-root').forEach(el => {
  74  |                     if (el.textContent?.includes('New version') || el.classList.contains('MuiBackdrop-root') || el.classList.contains('cbx-Modal-backdrop')) {
  75  |                         (el as HTMLElement).remove();
  76  |                     }
  77  |                 });
  78  |             }).catch(() => {});
  79  |         });
  80  |     }
  81  | 
  82  |     async selectQADevCompany() {
  83  |         await test.step('Select QA DEV company', async () => {
  84  |             await this.dismissToastOrModal();
  85  |             const isMenuOpen = await this.qaDevMenuItem.isVisible({ timeout: 500 }).catch(() => false);
  86  |             if (!isMenuOpen) {
  87  |                 await this.governmentIcon.click();
  88  |             }
  89  |             await this.qaDevMenuItem.waitFor({ state: 'visible', timeout: 10000 });
  90  |             await this.qaDevMenuItem.click();
  91  |             await this.page.waitForTimeout(1000);
  92  |             await this.dismissToastOrModal();
  93  |         });
  94  |     }
  95  | 
  96  |     async navigateToInstitutions() {
  97  |         await test.step('Navigate to Institutions page', async () => {
  98  |             await this.institutionsButton.waitFor({ state: 'visible', timeout: 10000 });
  99  |             await this.institutionsButton.click();
  100 |             await this.page.waitForURL(/\/(companies|entities)/i, { timeout: 10000 }).catch(() => {});
  101 |             await this.page.locator('table tbody tr').first().waitFor({ state: 'visible', timeout: 10000 }).catch(() => {});
  102 |             await this.page.waitForTimeout(500);
  103 |         });
  104 |     }
  105 | 
  106 |     async navigateToTemplates() {
  107 |         await test.step('Navigate to Templates page', async () => {
  108 |             await this.templatesButton.waitFor({ state: 'visible', timeout: 10000 });
  109 |             await this.templatesButton.click();
  110 |         });
  111 |     }
  112 | 
  113 |     async navigateToProcedures() {
  114 |         await test.step('Navigate to Procedures page', async () => {
> 115 |             await this.proceduresButton.waitFor({ state: 'visible', timeout: 10000 });
      |                                         ^ TimeoutError: locator.waitFor: Timeout 10000ms exceeded.
  116 |             await this.proceduresButton.click();
  117 |             await this.page.waitForTimeout(1000);
  118 |         });
  119 |     }
  120 | 
  121 |     async navigateToDocumentation() {
  122 |         await test.step('Navigate to Documentation page', async () => {
  123 |             await this.documentationButton.waitFor({ state: 'visible', timeout: 10000 });
  124 |             await this.documentationButton.click();
  125 |         });
  126 |     }
  127 | 
  128 |     async navigateToUsers() {
  129 |         await test.step('Navigate to Users page', async () => {
  130 |             await this.usersButton.waitFor({ state: 'visible', timeout: 10000 });
  131 |             await this.usersButton.click();
  132 |             await this.page.waitForTimeout(1000);
  133 |         });
  134 |     }
  135 | 
  136 |     async navigateToAppointments() {
  137 |         await test.step('Navigate to Appointments page', async () => {
  138 |             await this.appointmentsButton.waitFor({ state: 'visible', timeout: 10000 });
  139 |             await this.appointmentsButton.click();
  140 |             await this.page.waitForTimeout(1000);
  141 |         });
  142 |     }
  143 | }
  144 | 
```