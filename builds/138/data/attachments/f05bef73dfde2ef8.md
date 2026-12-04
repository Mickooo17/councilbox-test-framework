# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/procedures/procedureTests.spec.ts >> Procedures - Configuration & Documentation Tab Tests >> The user can review procedure in Procedures section @XR-2471 @OVAC-5793 @regression
- Location: tests/procedures/procedureTests.spec.ts:317:9

# Error details

```
Test timeout of 60000ms exceeded while running "beforeEach" hook.
```

```
Error: locator.click: Test timeout of 60000ms exceeded.
Call log:
  - waiting for getByRole('menuitem', { name: /company-logo QA DEV|QA DEV|Grupo Castelar/i }).or(locator('[role="menuitem"]').filter({ hasText: /QA DEV|Grupo Castelar/i })).or(getByText(/QA DEV|Grupo Castelar/i)).first()
    - locator resolved to <li tabindex="-1" role="menuitem" aria-disabled="false" class="MuiButtonBase-root MuiListItem-root MuiMenuItem-root Mui-selected MuiMenuItem-gutters MuiListItem-gutters MuiListItem-button Mui-selected">…</li>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is not visible
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is not visible
    - retrying click action
      - waiting 100ms
    131 × waiting for element to be visible, enabled and stable
        - element is not visible
      - retrying click action
        - waiting 500ms

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - generic [ref=e3]:
    - generic [ref=e4]:
      - button "" [ref=e5] [cursor=pointer]
      - generic [ref=e10]:
        - link [ref=e12] [cursor=pointer]:
          - /url: /company/1112/activity/dashboardCouncils
          - button " Activity" [ref=e13]:
            - generic [ref=e14]: 
            - generic [ref=e16]: Activity
        - link [ref=e18] [cursor=pointer]:
          - /url: /company/1112
          - button " Appointments" [ref=e19]:
            - generic [ref=e20]: 
            - generic [ref=e22]: Appointments
        - link [ref=e24] [cursor=pointer]:
          - /url: /company/1112/managements
          - button " Processes" [ref=e25]:
            - generic [ref=e26]: 
            - generic [ref=e28]: Processes
        - link [ref=e30] [cursor=pointer]:
          - /url: /company/1112/procedures
          - button " Procedures" [ref=e31]:
            - generic [ref=e32]: 
            - generic [ref=e34]: Procedures
        - link [ref=e36] [cursor=pointer]:
          - /url: /company/1112/drafts
          - button " Templates" [ref=e37]:
            - generic [ref=e38]: 
            - generic [ref=e40]: Templates
        - link [ref=e42] [cursor=pointer]:
          - /url: /company/1112/documentation
          - button " Documents" [ref=e43]:
            - generic [ref=e44]: 
            - generic [ref=e46]: Documents
        - link [ref=e48] [cursor=pointer]:
          - /url: /company/1112/entities
          - button " Entities" [ref=e49]:
            - generic [ref=e50]: 
            - generic [ref=e52]: Entities
        - link [ref=e54] [cursor=pointer]:
          - /url: /company/1112/users
          - button " Users" [ref=e55]:
            - generic [ref=e56]: 
            - generic [ref=e58]: Users
      - generic [ref=e60]:
        - img "CBX white Logo" [ref=e61]
        - generic [ref=e62]: © 2026 v8.8.2
    - generic [ref=e64]:
      - banner [ref=e65]:
        - button [ref=e67] [cursor=pointer]:
          - img "Logo Grupo Castelar Servicios Legales y Financieros S.A" [ref=e68]
        - generic [ref=e69]: Grupo Castelar Servicios Legales y Financieros S.A
        - generic [ref=e75]:
          - button [ref=e78] [cursor=pointer]:
            - button "Notifications" [ref=e79]:
              - generic [ref=e80]: 
          - button [ref=e82] [cursor=pointer]:
            - button "Button user" [ref=e84]:
              - generic [ref=e87]:
                - img "Logo Virtual Citizen Service Office" [ref=e89]
                - generic [ref=e90]: 
      - generic [ref=e92]:
        - button "Actions" [ref=e95] [cursor=pointer]:
          - generic [ref=e96]: 
        - generic [ref=e98]:
          - tablist "Pestañas" [ref=e102]:
            - tab "Video-appointments" [selected] [ref=e103] [cursor=pointer]:
              - paragraph [ref=e105]: Video-appointments
            - tab "In-person appointments" [ref=e106] [cursor=pointer]:
              - paragraph [ref=e108]: In-person appointments
          - generic [ref=e110]:
            - generic [ref=e112]:
              - generic [ref=e113]:
                - generic [ref=e115]:
                  - generic [ref=e118]:
                    - generic [ref=e119] [cursor=pointer]:
                      - generic [ref=e121]:
                        - generic [ref=e122]: 
                        - generic [ref=e123]: List view
                      - combobox "Campo de texto": "[object Object]"
                    - group [aria-hidden]
                  - generic [ref=e129]:
                    - generic [ref=e130] [cursor=pointer]:
                      - generic [ref=e131]: Confirmed, In progress, Pending report, Completed, In pause
                      - combobox "Status": Confirmed, In progress, Pending report, Completed, In pause
                      - generic [ref=e132]: Status
                    - group [aria-hidden]
                  - generic [ref=e138]:
                    - generic [ref=e139] [cursor=pointer]:
                      - generic [ref=e140]: This week
                      - combobox "Period": This week
                      - generic [ref=e141]: Period
                    - group [aria-hidden]
                  - button "Botón" [ref=e145] [cursor=pointer]:
                    - generic [ref=e146]: 
                - generic [ref=e147]:
                  - generic [ref=e148]:
                    - paragraph [ref=e149]: Search by participant or record
                    - generic [ref=e152]:
                      - button "Search" [ref=e154] [cursor=pointer]:
                        - generic [ref=e155]: 
                      - textbox "Search by participant or record" [active] [ref=e156]:
                        - /placeholder: Search
                        - text: Automation Procedure 051059
                  - button "Help" [ref=e157] [cursor=pointer]:
                    - generic [ref=e158]: 
              - generic [ref=e159]: No appointments available for the selected period and states.
            - generic [ref=e166]:
              - generic [ref=e167] [cursor=pointer]: Legal notice and Terms and conditions of use
              - generic [ref=e168] [cursor=pointer]: Privacy policy
            - generic [ref=e170]:
              - generic [ref=e171] [cursor=pointer]: 
              - generic [ref=e173]: 0 selected
  - generic [ref=e174]:
    - generic [ref=e178]:
      - generic [ref=e179]: New version OVAC 8.8
      - generic [ref=e180]:
        - generic [ref=e181]: We have updated the app to the latest version to offer you a better experience. This update includes important improvements, error corrections and optimizations so that use will be easier and friendlier.
        - generic [ref=e182]: Review upgrades
    - button [ref=e188] [cursor=pointer]
```

# Test source

```ts
  1   | import { Page, Locator, test } from '@playwright/test';
  2   | 
  3   | export class BasePage {
  4   |     readonly closeModalButton: Locator;
  5   |     readonly institutionsButton: Locator;
  6   |     readonly templatesButton: Locator;
  7   |     readonly proceduresButton: Locator;
  8   |     readonly documentationButton: Locator;
  9   |     readonly usersButton: Locator;
  10  |     readonly appointmentsButton: Locator;
  11  |     readonly governmentIcon: Locator;
  12  |     readonly qaDevMenuItem: Locator;
  13  | 
  14  |     constructor(public page: Page) {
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
> 90  |             await this.qaDevMenuItem.click();
      |                                      ^ Error: locator.click: Test timeout of 60000ms exceeded.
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
  115 |             await this.proceduresButton.waitFor({ state: 'visible', timeout: 10000 });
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