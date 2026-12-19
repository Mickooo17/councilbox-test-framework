# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/appointments/appointmentsTests.spec.ts >> Appointments Management - Status Verification Tests >> Verify block and unblock actions logging with user details and timestamp in appointment history @OVAC-4939 @regression
- Location: tests/appointments/appointmentsTests.spec.ts:1051:3

# Error details

```
TimeoutError: locator.waitFor: Timeout 15000ms exceeded.
Call log:
  - waiting for locator('tr').filter({ hasText: '69347' }).first() to be visible

```

# Page snapshot

```yaml
- generic [ref=f5e2]:
  - generic [ref=f5e3]:
    - generic [ref=f5e4]:
      - button "" [ref=f5e5] [cursor=pointer]
      - generic [ref=f5e10]:
        - link [ref=f5e12] [cursor=pointer]:
          - /url: /company/1112/activity/dashboardCouncils
          - button " Activity" [ref=f5e13]:
            - generic [ref=f5e14]: 
            - generic [ref=f5e16]: Activity
        - link [ref=f5e18] [cursor=pointer]:
          - /url: /company/1112
          - button " Appointments" [ref=f5e19]:
            - generic [ref=f5e20]: 
            - generic [ref=f5e22]: Appointments
        - link [ref=f5e24] [cursor=pointer]:
          - /url: /company/1112/managements
          - button " Processes" [ref=f5e25]:
            - generic [ref=f5e26]: 
            - generic [ref=f5e28]: Processes
        - link [ref=f5e30] [cursor=pointer]:
          - /url: /company/1112/procedures
          - button " Procedures" [ref=f5e31]:
            - generic [ref=f5e32]: 
            - generic [ref=f5e34]: Procedures
        - link [ref=f5e36] [cursor=pointer]:
          - /url: /company/1112/drafts
          - button " Templates" [ref=f5e37]:
            - generic [ref=f5e38]: 
            - generic [ref=f5e40]: Templates
        - link [ref=f5e42] [cursor=pointer]:
          - /url: /company/1112/documentation
          - button " Documents" [ref=f5e43]:
            - generic [ref=f5e44]: 
            - generic [ref=f5e46]: Documents
        - link [ref=f5e48] [cursor=pointer]:
          - /url: /company/1112/entities
          - button " Entities" [ref=f5e49]:
            - generic [ref=f5e50]: 
            - generic [ref=f5e52]: Entities
        - link [ref=f5e54] [cursor=pointer]:
          - /url: /company/1112/users
          - button " Users" [ref=f5e55]:
            - generic [ref=f5e56]: 
            - generic [ref=f5e58]: Users
      - generic [ref=f5e60]:
        - img "CBX white Logo" [ref=f5e61]
        - generic [ref=f5e62]: © 2026 v8.8.4
    - generic [ref=f5e64]:
      - banner [ref=f5e65]:
        - button [ref=f5e67] [cursor=pointer]:
          - img "Logo Grupo Castelar Servicios Legales y Financieros S.A" [ref=f5e68]
        - generic [ref=f5e69]: Grupo Castelar Servicios Legales y Financieros S.A
        - generic [ref=f5e75]:
          - button [ref=f5e78] [cursor=pointer]:
            - button "Notifications" [ref=f5e79]:
              - generic [ref=f5e80]: 
          - button [ref=f5e82] [cursor=pointer]:
            - button "Button user" [ref=f5e84]:
              - generic [ref=f5e87]:
                - img "Logo Virtual Citizen Service Office" [ref=f5e89]
                - generic [ref=f5e90]: 
      - generic [ref=f5e92]:
        - button "Actions" [ref=f5e95] [cursor=pointer]:
          - generic [ref=f5e96]: 
        - generic [ref=f5e98]:
          - tablist "Pestañas" [ref=f5e102]:
            - tab "Video-appointments" [selected] [ref=f5e103] [cursor=pointer]:
              - paragraph [ref=f5e105]: Video-appointments
            - tab "In-person appointments" [ref=f5e106] [cursor=pointer]:
              - paragraph [ref=f5e108]: In-person appointments
          - generic [ref=f5e110]:
            - generic [ref=f5e112]:
              - generic [ref=f5e113]:
                - generic [ref=f5e115]:
                  - generic [ref=f5e118]:
                    - generic [ref=f5e119] [cursor=pointer]:
                      - generic [ref=f5e121]:
                        - generic [ref=f5e122]: 
                        - generic [ref=f5e123]: List view
                      - combobox "Campo de texto": "[object Object]"
                    - group [aria-hidden]
                  - generic [ref=f5e129]:
                    - generic [ref=f5e130] [cursor=pointer]:
                      - generic [ref=f5e131]: Confirmed, In progress, Pending report, Completed, In pause
                      - combobox "Status": Confirmed, In progress, Pending report, Completed, In pause
                      - generic [ref=f5e132]: Status
                    - group [aria-hidden]
                  - generic [ref=f5e138]:
                    - generic [ref=f5e139] [cursor=pointer]:
                      - generic [ref=f5e140]: This week
                      - combobox "Period": This week
                      - generic [ref=f5e141]: Period
                    - group [aria-hidden]
                  - button "Botón" [ref=f5e145] [cursor=pointer]:
                    - generic [ref=f5e146]: 
                - generic [ref=f5e147]:
                  - generic [ref=f5e148]:
                    - paragraph [ref=f5e149]: Search by participant or record
                    - generic [ref=f5e152]:
                      - button "Search" [ref=f5e154] [cursor=pointer]:
                        - generic [ref=f5e155]: 
                      - textbox "Search by participant or record" [active] [ref=f5e156]:
                        - /placeholder: Search
                        - text: "69347"
                  - button "Help" [ref=f5e157] [cursor=pointer]:
                    - generic [ref=f5e158]: 
              - generic [ref=f5e159]: No appointments available for the selected period and states.
            - generic [ref=f5e166]:
              - generic [ref=f5e167] [cursor=pointer]: Legal notice and Terms and conditions of use
              - generic [ref=f5e168] [cursor=pointer]: Privacy policy
            - generic [ref=f5e170]:
              - generic [ref=f5e171] [cursor=pointer]: 
              - generic [ref=f5e173]: 0 selected
  - generic [ref=f5e174]:
    - generic [ref=f5e178]:
      - generic [ref=f5e179]: New version OVAC 8.8
      - generic [ref=f5e180]:
        - generic [ref=f5e181]: We have updated the app to the latest version to offer you a better experience. This update includes important improvements, error corrections and optimizations so that use will be easier and friendlier.
        - generic [ref=f5e182]: Review upgrades
    - button [ref=f5e188] [cursor=pointer]
```

# Test source

```ts
  83  |     this.canceledBySection = page.locator('div, p').filter({ hasText: /^Canceled by$|^Cancelado por$|^Modified by$|^Modificado por$/i })
  84  |       .or(page.getByText(/^Canceled by$|^Cancelado por$|^Modified by$|^Modificado por$/i))
  85  |       .first();
  86  |     this.reasonSection = page.locator('div, p').filter({ hasText: /^Reason$|^Motivo$/i }).or(page.getByText(/^Reason$|^Motivo$/i)).first();
  87  |     this.observationsSection = page.locator('div, p').filter({ hasText: /^Observations$|^Observaciones$/i }).or(page.getByText(/^Observations$|^Observaciones$/i)).first();
  88  |     this.participantsSection = page.locator('div, p').filter({ hasText: /^Participants$|^Participantes$/i }).or(page.getByText(/^Participants$|^Participantes$/i)).first();
  89  | 
  90  |     // Cancel modal elements
  91  |     this.cancelModal = page.locator('.cbx-Modal-content, [class*="Modal-content"], [role="dialog"]')
  92  |       .filter({ hasText: /Cancel the appointment|Cancelar cita/i })
  93  |       .first();
  94  |     this.cancelObservationsLabel = this.cancelModal.locator('text=/Observations|Observaciones/i').first();
  95  |     this.cancelObservationsInput = this.cancelModal.getByRole('textbox').first();
  96  |     this.cancelErrorHelperText = this.cancelModal.locator('[id$="-error"], p.MuiFormHelperText-root, [class*="helper-text"]')
  97  |       .or(this.cancelModal.getByText(/Required|Obligatorio/i))
  98  |       .first();
  99  |     this.cancelAcceptButton = this.cancelModal.getByRole('button', { name: /^ACCEPT$|^Aceptar$/i }).or(
  100 |       this.cancelModal.locator('#modal-button-accept')
  101 |     ).first();
  102 |     this.cancelCloseButton = this.cancelModal.getByRole('button', { name: /^CLOSE$|^Cerrar$/i }).or(
  103 |       this.cancelModal.locator('#modal-button-cancel')
  104 |     ).first();
  105 |   }
  106 | 
  107 |   async navigateToAppointmentsPage(companyId: number = envConfig.defaults.companyId) {
  108 |     await test.step('Navigate to Appointments page', async () => {
  109 |       await this.page.goto(resolveCompanyUrl(companyId), { waitUntil: 'domcontentloaded' });
  110 |       await this.page.waitForLoadState('load');
  111 |       await this.dismissToastOrModal();
  112 |     }, {
  113 |       params: { companyId },
  114 |       subtitle: 'Open company appointments view and wait for data load',
  115 |     });
  116 |   }
  117 | 
  118 |   async filterByStatus(statusName: string = 'Canceled') {
  119 |     await test.step(`Filter appointments by status: "${statusName}"`, async () => {
  120 |       await this.dismissToastOrModal();
  121 |       await this.statusFilterButton.waitFor({ state: 'visible', timeout: 10000 });
  122 |       // Click the parent container of the combobox which has cursor:pointer and handles the click
  123 |       await this.statusFilterButton.locator('..').click({ force: true });
  124 |       await this.page.waitForTimeout(500);
  125 | 
  126 |       const optionRegex = new RegExp(statusName, 'i');
  127 |       const statusOption = this.page.getByRole('option', { name: optionRegex }).or(
  128 |         this.page.locator('li, [role="menuitem"]').filter({ hasText: optionRegex })
  129 |       ).first();
  130 |       await statusOption.waitFor({ state: 'visible', timeout: 5000 });
  131 |       await statusOption.click();
  132 | 
  133 |       // Close dropdown by pressing Escape or clicking outside
  134 |       await this.page.keyboard.press('Escape');
  135 |       await this.page.waitForTimeout(1000);
  136 |       await this.page.waitForLoadState('load');
  137 |     }, {
  138 |       params: { statusName },
  139 |       subtitle: 'Open status filter dropdown, select option, and close menu',
  140 |     });
  141 |   }
  142 | 
  143 |   async filterByPeriod(periodName: string = 'This month') {
  144 |     await test.step(`Filter appointments by period: "${periodName}"`, async () => {
  145 |       await this.dismissToastOrModal();
  146 |       await this.periodFilterButton.waitFor({ state: 'visible', timeout: 10000 });
  147 |       await this.periodFilterButton.locator('..').click({ force: true });
  148 |       await this.page.waitForTimeout(500);
  149 | 
  150 |       const optionRegex = new RegExp(periodName, 'i');
  151 |       const periodOption = this.page.getByRole('option', { name: optionRegex }).or(
  152 |         this.page.locator('li, [role="menuitem"]').filter({ hasText: optionRegex })
  153 |       ).first();
  154 |       await periodOption.waitFor({ state: 'visible', timeout: 5000 });
  155 |       await periodOption.click();
  156 | 
  157 |       await this.page.keyboard.press('Escape');
  158 |       await this.page.waitForTimeout(1000);
  159 |       await this.page.waitForLoadState('load');
  160 |     }, {
  161 |       params: { periodName },
  162 |       subtitle: 'Open period filter dropdown, select option, and close menu',
  163 |     });
  164 |   }
  165 | 
  166 |   async searchAppointment(identifier: string | number) {
  167 |     await test.step(`Search appointment by identifier: "${identifier}"`, async () => {
  168 |       await this.dismissToastOrModal();
  169 |       await this.searchInput.waitFor({ state: 'visible', timeout: 10000 });
  170 |       await this.searchInput.fill(String(identifier));
  171 |       await this.searchInput.press('Enter');
  172 |       await this.page.waitForTimeout(1500);
  173 |       await this.page.waitForLoadState('load');
  174 |     }, {
  175 |       params: { identifier: String(identifier) },
  176 |       subtitle: 'Input identifier into search field and press Enter',
  177 |     });
  178 |   }
  179 | 
  180 |   async getAppointmentRow(identifier: string | number): Promise<Locator> {
  181 |     const idStr = String(identifier);
  182 |     const row = this.page.locator('tr').filter({ hasText: idStr }).first();
> 183 |     await row.waitFor({ state: 'visible', timeout: 15000 });
      |               ^ TimeoutError: locator.waitFor: Timeout 15000ms exceeded.
  184 |     return row;
  185 |   }
  186 | 
  187 |   async clickAppointmentStatus(identifier: string | number) {
  188 |     await test.step(`Click on Status section for appointment "${identifier}"`, async () => {
  189 |       const row = await this.getAppointmentRow(identifier);
  190 |       const statusCell = row.locator('td').filter({ hasText: /Cancel/i }).first();
  191 |       await statusCell.waitFor({ state: 'visible', timeout: 10000 });
  192 |       await statusCell.click();
  193 |       await this.page.waitForLoadState('load');
  194 |       await this.page.waitForTimeout(1500);
  195 |       await this.dismissToastOrModal();
  196 |     }, {
  197 |       params: { identifier: String(identifier) },
  198 |       subtitle: 'Locate appointment row and click its status badge/cell',
  199 |     });
  200 |   }
  201 | 
  202 |   async verifyCanceledAppointmentDetailsWindow(expected?: CanceledAppointmentDetailsExpected) {
  203 |     await test.step('Verify Canceled Appointment Details window appears with correct information', async () => {
  204 |       await this.dismissToastOrModal();
  205 | 
  206 |       // Verify Appointment details header / window is visible
  207 |       await expect(this.appointmentDetailsHeader).toBeVisible({ timeout: 15000 });
  208 | 
  209 |       // Verify Canceled by section and label
  210 |       await expect(this.canceledBySection).toBeVisible({ timeout: 10000 });
  211 |       if (expected?.canceledBy) {
  212 |         await expect(this.page.getByText(expected.canceledBy).first()).toBeVisible({ timeout: 10000 });
  213 |       }
  214 | 
  215 |       // Verify Reason section and label
  216 |       await expect(this.reasonSection).toBeVisible({ timeout: 10000 });
  217 |       if (expected?.reason) {
  218 |         const reasonPattern = new RegExp(expected.reason, 'i');
  219 |         await expect(this.page.getByText(reasonPattern).first()).toBeVisible({ timeout: 10000 });
  220 |       }
  221 | 
  222 |       // Verify Observations section and comments if provided
  223 |       if (expected?.observations) {
  224 |         await expect(this.observationsSection).toBeVisible({ timeout: 10000 });
  225 |         await expect(this.page.getByText(expected.observations).first()).toBeVisible({ timeout: 10000 });
  226 |       }
  227 | 
  228 |       // Verify Participant details
  229 |       if (expected?.participantName) {
  230 |         await expect(this.page.getByText(expected.participantName).first()).toBeVisible({ timeout: 10000 });
  231 |       }
  232 |     }, {
  233 |       params: { expected },
  234 |       subtitle: 'Assert Details window heading, status, canceled by, reason, observations, and participants',
  235 |     });
  236 |   }
  237 | 
  238 |   async switchToCalendarView() {
  239 |     await test.step('Switch to Calendar view (Day view)', async () => {
  240 |       await this.dismissToastOrModal();
  241 |       
  242 |       const currentUrl = this.page.url();
  243 |       if (!currentUrl.includes('/appointments/one_on_one') && !currentUrl.includes('/appointments')) {
  244 |         await this.navigateToAppointmentsPage();
  245 |       }
  246 | 
  247 |       // Check if already in calendar view
  248 |       if (!await this.page.locator('.rbc-calendar, [class*="calendar"], [class*="rbc-"]').isVisible({ timeout: 2000 }).catch(() => false)) {
  249 |         // Click on "List view" text/element directly to open dropdown
  250 |         const listViewLabel = this.page.locator('text="List view"').or(this.page.getByText('List view', { exact: true })).first();
  251 |         await listViewLabel.waitFor({ state: 'visible', timeout: 10000 });
  252 |         await listViewLabel.click();
  253 |         await this.page.waitForTimeout(500);
  254 | 
  255 |         // Click Calendar view
  256 |         const calendarItem = this.page.locator('text="Calendar view"').or(this.page.getByRole('menuitem', { name: /Calendar view/i })).first();
  257 |         await calendarItem.waitFor({ state: 'visible', timeout: 5000 });
  258 |         await calendarItem.click();
  259 |         await this.page.waitForLoadState('load');
  260 |         await this.page.waitForTimeout(1000);
  261 |       }
  262 | 
  263 |       // Switch to 'Day' view if available as described in XR-3139
  264 |       if (await this.dayViewRadio.isVisible({ timeout: 3000 }).catch(() => false)) {
  265 |         await this.dayViewRadio.click();
  266 |         await this.page.waitForLoadState('load');
  267 |         await this.page.waitForTimeout(1000);
  268 |       }
  269 | 
  270 |       await this.dismissToastOrModal();
  271 |     }, {
  272 |       subtitle: 'Open view mode dropdown, select Calendar view, and switch to Day view',
  273 |     });
  274 |   }
  275 | 
  276 |   async verifyAppointmentInCalendarView(participantFullName: string, procedureName: string) {
  277 |     await test.step(`Verify appointment with participant "${participantFullName}" and procedure "${procedureName}" is displayed in Calendar view`, async () => {
  278 |       await this.dismissToastOrModal();
  279 |       // Format expected in Day view: "FIRSTNAME LASTNAME - PROCEDURE" or "PROCEDURE - FIRSTNAME LASTNAME"
  280 |       const expectedTextRegex = new RegExp(`${participantFullName}.*${procedureName}|${procedureName}.*${participantFullName}`, 'i');
  281 |       const calendarItem = this.page.locator('.rbc-event, [class*="event"], [class*="calendar-event"], [class*="appointment-card"], [class*="fc-event"], [role="button"]')
  282 |         .filter({ hasText: expectedTextRegex })
  283 |         .or(this.page.getByText(expectedTextRegex))
```