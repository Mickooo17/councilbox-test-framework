# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/appointments/appointmentsTests.spec.ts >> Appointments Management - Status Verification Tests >> Verify "Cancel" action availability and process cancellation functionality for Agent with video attention role @OVAC-4979 @regression
- Location: tests/appointments/appointmentsTests.spec.ts:1120:3

# Error details

```
TimeoutError: locator.waitFor: Timeout 15000ms exceeded.
Call log:
  - waiting for locator('tr').filter({ hasText: '69263' }).first() to be visible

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
                        - text: "69263"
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
  82  |     this.canceledBySection = page.locator('div, p').filter({ hasText: /^Canceled by$|^Cancelado por$|^Modified by$|^Modificado por$/i })
  83  |       .or(page.getByText(/^Canceled by$|^Cancelado por$|^Modified by$|^Modificado por$/i))
  84  |       .first();
  85  |     this.reasonSection = page.locator('div, p').filter({ hasText: /^Reason$|^Motivo$/i }).or(page.getByText(/^Reason$|^Motivo$/i)).first();
  86  |     this.observationsSection = page.locator('div, p').filter({ hasText: /^Observations$|^Observaciones$/i }).or(page.getByText(/^Observations$|^Observaciones$/i)).first();
  87  |     this.participantsSection = page.locator('div, p').filter({ hasText: /^Participants$|^Participantes$/i }).or(page.getByText(/^Participants$|^Participantes$/i)).first();
  88  | 
  89  |     // Cancel modal elements
  90  |     this.cancelModal = page.locator('.cbx-Modal-content, [class*="Modal-content"], [role="dialog"]')
  91  |       .filter({ hasText: /Cancel the appointment|Cancelar cita/i })
  92  |       .first();
  93  |     this.cancelObservationsLabel = this.cancelModal.locator('text=/Observations|Observaciones/i').first();
  94  |     this.cancelObservationsInput = this.cancelModal.getByRole('textbox').first();
  95  |     this.cancelErrorHelperText = this.cancelModal.locator('[id$="-error"], p.MuiFormHelperText-root, [class*="helper-text"]')
  96  |       .or(this.cancelModal.getByText(/Required|Obligatorio/i))
  97  |       .first();
  98  |     this.cancelAcceptButton = this.cancelModal.getByRole('button', { name: /^ACCEPT$|^Aceptar$/i }).or(
  99  |       this.cancelModal.locator('#modal-button-accept')
  100 |     ).first();
  101 |     this.cancelCloseButton = this.cancelModal.getByRole('button', { name: /^CLOSE$|^Cerrar$/i }).or(
  102 |       this.cancelModal.locator('#modal-button-cancel')
  103 |     ).first();
  104 |   }
  105 | 
  106 |   async navigateToAppointmentsPage(companyId: number = 1112) {
  107 |     await test.step('Navigate to Appointments page', async () => {
  108 |       await this.page.goto(resolveCompanyUrl(companyId), { waitUntil: 'domcontentloaded' });
  109 |       await this.page.waitForLoadState('load');
  110 |       await this.dismissToastOrModal();
  111 |     }, {
  112 |       params: { companyId },
  113 |       subtitle: 'Open company appointments view and wait for data load',
  114 |     });
  115 |   }
  116 | 
  117 |   async filterByStatus(statusName: string = 'Canceled') {
  118 |     await test.step(`Filter appointments by status: "${statusName}"`, async () => {
  119 |       await this.dismissToastOrModal();
  120 |       await this.statusFilterButton.waitFor({ state: 'visible', timeout: 10000 });
  121 |       // Click the parent container of the combobox which has cursor:pointer and handles the click
  122 |       await this.statusFilterButton.locator('..').click({ force: true });
  123 |       await this.page.waitForTimeout(500);
  124 | 
  125 |       const optionRegex = new RegExp(statusName, 'i');
  126 |       const statusOption = this.page.getByRole('option', { name: optionRegex }).or(
  127 |         this.page.locator('li, [role="menuitem"]').filter({ hasText: optionRegex })
  128 |       ).first();
  129 |       await statusOption.waitFor({ state: 'visible', timeout: 5000 });
  130 |       await statusOption.click();
  131 | 
  132 |       // Close dropdown by pressing Escape or clicking outside
  133 |       await this.page.keyboard.press('Escape');
  134 |       await this.page.waitForTimeout(1000);
  135 |       await this.page.waitForLoadState('load');
  136 |     }, {
  137 |       params: { statusName },
  138 |       subtitle: 'Open status filter dropdown, select option, and close menu',
  139 |     });
  140 |   }
  141 | 
  142 |   async filterByPeriod(periodName: string = 'This month') {
  143 |     await test.step(`Filter appointments by period: "${periodName}"`, async () => {
  144 |       await this.dismissToastOrModal();
  145 |       await this.periodFilterButton.waitFor({ state: 'visible', timeout: 10000 });
  146 |       await this.periodFilterButton.locator('..').click({ force: true });
  147 |       await this.page.waitForTimeout(500);
  148 | 
  149 |       const optionRegex = new RegExp(periodName, 'i');
  150 |       const periodOption = this.page.getByRole('option', { name: optionRegex }).or(
  151 |         this.page.locator('li, [role="menuitem"]').filter({ hasText: optionRegex })
  152 |       ).first();
  153 |       await periodOption.waitFor({ state: 'visible', timeout: 5000 });
  154 |       await periodOption.click();
  155 | 
  156 |       await this.page.keyboard.press('Escape');
  157 |       await this.page.waitForTimeout(1000);
  158 |       await this.page.waitForLoadState('load');
  159 |     }, {
  160 |       params: { periodName },
  161 |       subtitle: 'Open period filter dropdown, select option, and close menu',
  162 |     });
  163 |   }
  164 | 
  165 |   async searchAppointment(identifier: string | number) {
  166 |     await test.step(`Search appointment by identifier: "${identifier}"`, async () => {
  167 |       await this.dismissToastOrModal();
  168 |       await this.searchInput.waitFor({ state: 'visible', timeout: 10000 });
  169 |       await this.searchInput.fill(String(identifier));
  170 |       await this.searchInput.press('Enter');
  171 |       await this.page.waitForTimeout(1500);
  172 |       await this.page.waitForLoadState('load');
  173 |     }, {
  174 |       params: { identifier: String(identifier) },
  175 |       subtitle: 'Input identifier into search field and press Enter',
  176 |     });
  177 |   }
  178 | 
  179 |   async getAppointmentRow(identifier: string | number): Promise<Locator> {
  180 |     const idStr = String(identifier);
  181 |     const row = this.page.locator('tr').filter({ hasText: idStr }).first();
> 182 |     await row.waitFor({ state: 'visible', timeout: 15000 });
      |               ^ TimeoutError: locator.waitFor: Timeout 15000ms exceeded.
  183 |     return row;
  184 |   }
  185 | 
  186 |   async clickAppointmentStatus(identifier: string | number) {
  187 |     await test.step(`Click on Status section for appointment "${identifier}"`, async () => {
  188 |       const row = await this.getAppointmentRow(identifier);
  189 |       const statusCell = row.locator('td').filter({ hasText: /Cancel/i }).first();
  190 |       await statusCell.waitFor({ state: 'visible', timeout: 10000 });
  191 |       await statusCell.click();
  192 |       await this.page.waitForLoadState('load');
  193 |       await this.page.waitForTimeout(1500);
  194 |       await this.dismissToastOrModal();
  195 |     }, {
  196 |       params: { identifier: String(identifier) },
  197 |       subtitle: 'Locate appointment row and click its status badge/cell',
  198 |     });
  199 |   }
  200 | 
  201 |   async verifyCanceledAppointmentDetailsWindow(expected?: CanceledAppointmentDetailsExpected) {
  202 |     await test.step('Verify Canceled Appointment Details window appears with correct information', async () => {
  203 |       await this.dismissToastOrModal();
  204 | 
  205 |       // Verify Appointment details header / window is visible
  206 |       await expect(this.appointmentDetailsHeader).toBeVisible({ timeout: 15000 });
  207 | 
  208 |       // Verify Canceled by section and label
  209 |       await expect(this.canceledBySection).toBeVisible({ timeout: 10000 });
  210 |       if (expected?.canceledBy) {
  211 |         await expect(this.page.getByText(expected.canceledBy).first()).toBeVisible({ timeout: 10000 });
  212 |       }
  213 | 
  214 |       // Verify Reason section and label
  215 |       await expect(this.reasonSection).toBeVisible({ timeout: 10000 });
  216 |       if (expected?.reason) {
  217 |         const reasonPattern = new RegExp(expected.reason, 'i');
  218 |         await expect(this.page.getByText(reasonPattern).first()).toBeVisible({ timeout: 10000 });
  219 |       }
  220 | 
  221 |       // Verify Observations section and comments if provided
  222 |       if (expected?.observations) {
  223 |         await expect(this.observationsSection).toBeVisible({ timeout: 10000 });
  224 |         await expect(this.page.getByText(expected.observations).first()).toBeVisible({ timeout: 10000 });
  225 |       }
  226 | 
  227 |       // Verify Participant details
  228 |       if (expected?.participantName) {
  229 |         await expect(this.page.getByText(expected.participantName).first()).toBeVisible({ timeout: 10000 });
  230 |       }
  231 |     }, {
  232 |       params: { expected },
  233 |       subtitle: 'Assert Details window heading, status, canceled by, reason, observations, and participants',
  234 |     });
  235 |   }
  236 | 
  237 |   async switchToCalendarView() {
  238 |     await test.step('Switch to Calendar view (Day view)', async () => {
  239 |       await this.dismissToastOrModal();
  240 |       
  241 |       const currentUrl = this.page.url();
  242 |       if (!currentUrl.includes('/appointments/one_on_one') && !currentUrl.includes('/appointments')) {
  243 |         await this.navigateToAppointmentsPage();
  244 |       }
  245 | 
  246 |       // Check if already in calendar view
  247 |       if (!await this.page.locator('.rbc-calendar, [class*="calendar"], [class*="rbc-"]').isVisible({ timeout: 2000 }).catch(() => false)) {
  248 |         // Click on "List view" text/element directly to open dropdown
  249 |         const listViewLabel = this.page.locator('text="List view"').or(this.page.getByText('List view', { exact: true })).first();
  250 |         await listViewLabel.waitFor({ state: 'visible', timeout: 10000 });
  251 |         await listViewLabel.click();
  252 |         await this.page.waitForTimeout(500);
  253 | 
  254 |         // Click Calendar view
  255 |         const calendarItem = this.page.locator('text="Calendar view"').or(this.page.getByRole('menuitem', { name: /Calendar view/i })).first();
  256 |         await calendarItem.waitFor({ state: 'visible', timeout: 5000 });
  257 |         await calendarItem.click();
  258 |         await this.page.waitForLoadState('load');
  259 |         await this.page.waitForTimeout(1000);
  260 |       }
  261 | 
  262 |       // Switch to 'Day' view if available as described in XR-3139
  263 |       if (await this.dayViewRadio.isVisible({ timeout: 3000 }).catch(() => false)) {
  264 |         await this.dayViewRadio.click();
  265 |         await this.page.waitForLoadState('load');
  266 |         await this.page.waitForTimeout(1000);
  267 |       }
  268 | 
  269 |       await this.dismissToastOrModal();
  270 |     }, {
  271 |       subtitle: 'Open view mode dropdown, select Calendar view, and switch to Day view',
  272 |     });
  273 |   }
  274 | 
  275 |   async verifyAppointmentInCalendarView(participantFullName: string, procedureName: string) {
  276 |     await test.step(`Verify appointment with participant "${participantFullName}" and procedure "${procedureName}" is displayed in Calendar view`, async () => {
  277 |       await this.dismissToastOrModal();
  278 |       // Format expected in Day view: "FIRSTNAME LASTNAME - PROCEDURE" or "PROCEDURE - FIRSTNAME LASTNAME"
  279 |       const expectedTextRegex = new RegExp(`${participantFullName}.*${procedureName}|${procedureName}.*${participantFullName}`, 'i');
  280 |       const calendarItem = this.page.locator('.rbc-event, [class*="event"], [class*="calendar-event"], [class*="appointment-card"], [class*="fc-event"], [role="button"]')
  281 |         .filter({ hasText: expectedTextRegex })
  282 |         .or(this.page.getByText(expectedTextRegex))
```