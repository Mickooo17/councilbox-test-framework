# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/appointments/appointmentsTests.spec.ts >> Appointments Management - Status Verification Tests >> The administrator is able to add new documentation during the appointment [Linear navigation procedure] @OVAC-5693 @regression
- Location: tests/appointments/appointmentsTests.spec.ts:1712:3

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
            - /url: https://www.councilbox.com/
            - img "Access Councilbox corporate website" [ref=e83]
          - generic [ref=e85]:
            - paragraph [ref=e87]: v8.8.4
            - generic "Help" [ref=e90] [cursor=pointer]: 
        - generic [ref=e94]:
          - generic [ref=e95]: Privacy policy
          - generic [ref=e98]: Legal notice and Terms and conditions of use
```

# Test source

```ts
  37  |      * Runs `action` and waits for the response of the GraphQL request on `**\/graphql` it triggers.
  38  |      * `request` is matched against the request body: by default any mutation, or e.g. /corporationCompanies/
  39  |      * for one specific operation.
  40  |      */
  41  |     protected async runAndWaitForGraphQL(action: () => Promise<unknown>, request: RegExp = BasePage.GRAPHQL_MUTATION, timeout = 15000) {
  42  |         const response = this.page.waitForResponse(res =>
  43  |             res.url().includes('/graphql') && request.test(res.request().postData() || ''),
  44  |             { timeout });
  45  |         // Avoid an unhandled rejection if `action` throws before the response is awaited
  46  |         response.catch(() => {});
  47  |         await action();
  48  |         return await response;
  49  |     }
  50  | 
  51  |     async dismissModal() {
  52  |         await test.step('Dismiss modal dialog', async () => {
  53  |             const modal = this.page.locator('#alert-confirm, .MuiDialog-root, #modal');
  54  |             if (await modal.first().isVisible({ timeout: 2000 }).catch(() => false)) {
  55  |                 const actionBtn = modal.first().locator('button').first();
  56  |                 if (await actionBtn.isVisible({ timeout: 1000 }).catch(() => false)) {
  57  |                     await actionBtn.click();
  58  |                 } else {
  59  |                     await this.page.keyboard.press('Escape');
  60  |                 }
  61  |                 await modal.first().waitFor({ state: 'hidden', timeout: 5000 }).catch(() => {});
  62  |             }
  63  |         });
  64  |     }
  65  | 
  66  |     async dismissToastOrModal() {
  67  |         await test.step('Dismiss toast or modal banner if present', async () => {
  68  |             const closeBtn = this.page.locator(`
  69  |                 .slide-in button,
  70  |                 .slide-in [class*="close"],
  71  |                 .slide-in [aria-label*="close" i],
  72  |                 .MuiButtonBase-root.MuiIconButton-root.closeIcon,
  73  |                 button.closeIcon,
  74  |                 [class*="toast"] button,
  75  |                 [class*="snackbar"] button,
  76  |                 button[aria-label="close" i],
  77  |                 button[aria-label="Close" i]
  78  |             `).first();
  79  | 
  80  |             if (await closeBtn.isVisible({ timeout: 500 }).catch(() => false)) {
  81  |                 await closeBtn.click({ timeout: 1000, force: true }).catch(() => {});
  82  |             }
  83  | 
  84  |             const versionModal = this.page.locator('.MuiDialog-root, [role="dialog"], .cbx-Modal-container').filter({ hasText: /New version|Nueva versión/i }).first();
  85  |             if (await versionModal.isVisible({ timeout: 500 }).catch(() => false)) {
  86  |                 const closeBtn = versionModal.locator('button').first();
  87  |                 if (await closeBtn.isVisible().catch(() => false)) {
  88  |                     await closeBtn.click().catch(() => {});
  89  |                 } else {
  90  |                     await this.page.keyboard.press('Escape');
  91  |                 }
  92  |             }
  93  | 
  94  |             await this.page.evaluate(() => {
  95  |                 document.querySelectorAll('.slide-in, .cbx-dropdown-backdrop, .cbx-dropdown-presentation, [class*="Toastify__toast"], #modal.cbx-Modal-container, .cbx-Modal-backdrop, .MuiDialog-root, .MuiBackdrop-root').forEach(el => {
  96  |                     if (el.textContent?.includes('New version') || el.classList.contains('MuiBackdrop-root') || el.classList.contains('cbx-Modal-backdrop')) {
  97  |                         (el as HTMLElement).remove();
  98  |                     }
  99  |                 });
  100 |             }).catch(() => {});
  101 |         });
  102 |     }
  103 | 
  104 |     async selectQADevCompany() {
  105 |         await test.step('Select QA DEV company', async () => {
  106 |             await this.dismissToastOrModal();
  107 |             const isMenuOpen = await this.qaDevMenuItem.isVisible({ timeout: 500 }).catch(() => false);
  108 |             if (!isMenuOpen) {
  109 |                 await this.governmentIcon.click();
  110 |             }
  111 |             await this.qaDevMenuItem.waitFor({ state: 'visible', timeout: 10000 });
  112 |             await this.qaDevMenuItem.click();
  113 |             await this.page.waitForTimeout(1000);
  114 |             await this.dismissToastOrModal();
  115 |         });
  116 |     }
  117 | 
  118 |     async navigateToInstitutions() {
  119 |         await test.step('Navigate to Institutions page', async () => {
  120 |             await this.institutionsButton.waitFor({ state: 'visible', timeout: 10000 });
  121 |             await this.institutionsButton.click();
  122 |             await this.page.waitForURL(/\/(companies|entities)/i, { timeout: 10000 }).catch(() => {});
  123 |             await this.page.locator('table tbody tr').first().waitFor({ state: 'visible', timeout: 10000 }).catch(() => {});
  124 |             await this.page.waitForTimeout(500);
  125 |         });
  126 |     }
  127 | 
  128 |     async navigateToTemplates() {
  129 |         await test.step('Navigate to Templates page', async () => {
  130 |             await this.templatesButton.waitFor({ state: 'visible', timeout: 10000 });
  131 |             await this.templatesButton.click();
  132 |         });
  133 |     }
  134 | 
  135 |     async navigateToProcedures() {
  136 |         await test.step('Navigate to Procedures page', async () => {
> 137 |             await this.proceduresButton.waitFor({ state: 'visible', timeout: 10000 });
      |                                         ^ TimeoutError: locator.waitFor: Timeout 10000ms exceeded.
  138 |             await this.proceduresButton.click();
  139 |             await this.page.waitForTimeout(1000);
  140 |         });
  141 |     }
  142 | 
  143 |     async navigateToDocumentation() {
  144 |         await test.step('Navigate to Documentation page', async () => {
  145 |             await this.documentationButton.waitFor({ state: 'visible', timeout: 10000 });
  146 |             await this.documentationButton.click();
  147 |         });
  148 |     }
  149 | 
  150 |     async navigateToUsers() {
  151 |         await test.step('Navigate to Users page', async () => {
  152 |             await this.usersButton.waitFor({ state: 'visible', timeout: 10000 });
  153 |             await this.usersButton.click();
  154 |             await this.page.waitForTimeout(1000);
  155 |         });
  156 |     }
  157 | 
  158 |     async navigateToAppointments() {
  159 |         await test.step('Navigate to Appointments page', async () => {
  160 |             await this.appointmentsButton.waitFor({ state: 'visible', timeout: 10000 });
  161 |             await this.appointmentsButton.click();
  162 |             await this.page.waitForTimeout(1000);
  163 |         });
  164 |     }
  165 | }
  166 | 
```