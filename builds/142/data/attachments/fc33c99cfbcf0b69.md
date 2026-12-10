# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/appointments/appointmentsTests.spec.ts >> Appointments Management - Status Verification Tests >> The user is able to search appointments by name via search engine in the Completed appointments tab @XR-1404 @OVAC-5540 @regression
- Location: tests/appointments/appointmentsTests.spec.ts:478:7

# Error details

```
TimeoutError: locator.waitFor: Timeout 10000ms exceeded.
Call log:
  - waiting for getByRole('combobox', { name: /Status|Estado/i }).or(locator('.MuiFormControl-root').filter({ hasText: /Status|Estado/i }).locator('[role="combobox"], [role="button"], input')).first() to be visible

```

# Page snapshot

```yaml
- generic [ref=f1e3]:
  - banner [ref=f1e4]:
    - button " Entity 1" [ref=f1e6] [cursor=pointer]:
      - generic [ref=f1e7]: 
      - paragraph [ref=f1e10]: Entity 1
    - generic [ref=f1e12]:
      - img "Logo Virtual Citizen Service Office" [ref=f1e14]
      - button [ref=f1e17] [cursor=pointer]:
        - button "Button user" [ref=f1e18]:
          - generic [aria-hidden] [ref=f1e19]: 
  - generic [ref=f1e23]:
    - heading "Grupo Castelar - Legal & Notarial Management Portal" [level=2] [ref=f1e27]
    - generic [ref=f1e31]:
      - generic [ref=f1e32]:
        - heading "Login" [level=1] [ref=f1e34]
        - generic [ref=f1e35]:
          - generic [ref=f1e38]:
            - generic [ref=f1e39]: Email
            - textbox "Email" [ref=f1e42]
          - generic [ref=f1e45]:
            - generic [ref=f1e46]: Password
            - generic [ref=f1e48]:
              - textbox "Password" [ref=f1e49]
              - button "Toggle password visibility" [ref=f1e51] [cursor=pointer]:
                - generic [ref=f1e52]: 
        - button "Access" [ref=f1e55] [cursor=pointer]:
          - generic [ref=f1e56]:
            - generic [ref=f1e57]: Access
            - generic [ref=f1e58]: 
        - generic [ref=f1e62]:
          - generic [ref=f1e67]:
            - paragraph [ref=f1e68]: Access with
            - paragraph [ref=f1e69]: Digital Certificate
          - generic [ref=f1e70]: 
        - link "Password recovery" [ref=f1e73] [cursor=pointer]:
          - /url: /forgetPwd
      - generic [ref=f1e76]:
        - generic [ref=f1e78]:
          - link [ref=f1e82] [cursor=pointer]:
            - /url: https://www.councilbox.com
            - img "Access Councilbox corporate website" [ref=f1e83]
          - generic [ref=f1e85]:
            - paragraph [ref=f1e87]: v8.8.3
            - generic "Help" [ref=f1e90] [cursor=pointer]: 
        - generic [ref=f1e94]:
          - generic [ref=f1e95]: Privacy policy
          - generic [ref=f1e98]: Legal notice and Terms and conditions of use
```

# Test source

```ts
  20  |   readonly tableViewButton: Locator;
  21  |   readonly dayViewRadio: Locator;
  22  |   readonly appointmentsTable: Locator;
  23  |   readonly tableRows: Locator;
  24  | 
  25  |   // Appointment Details Window
  26  |   readonly backButton: Locator;
  27  |   readonly appointmentDetailsHeader: Locator;
  28  |   readonly procedureTitleText: Locator;
  29  |   readonly statusSection: Locator;
  30  |   readonly canceledBySection: Locator;
  31  |   readonly reasonSection: Locator;
  32  |   readonly observationsSection: Locator;
  33  |   readonly participantsSection: Locator;
  34  | 
  35  |   // Cancel Appointment Modal elements
  36  |   readonly cancelModal: Locator;
  37  |   readonly cancelObservationsLabel: Locator;
  38  |   readonly cancelObservationsInput: Locator;
  39  |   readonly cancelErrorHelperText: Locator;
  40  |   readonly cancelAcceptButton: Locator;
  41  |   readonly cancelCloseButton: Locator;
  42  | 
  43  |   constructor(page: Page) {
  44  |     super(page);
  45  | 
  46  |     this.statusFilterButton = page.getByRole('combobox', { name: /Status|Estado/i })
  47  |       .or(page.locator('.MuiFormControl-root').filter({ hasText: /Status|Estado/i }).locator('[role="combobox"], [role="button"], input'))
  48  |       .first();
  49  |     this.periodFilterButton = page.getByRole('combobox', { name: /Period|Periodo/i })
  50  |       .or(page.locator('.MuiFormControl-root').filter({ hasText: /Period|Periodo/i }).locator('[role="combobox"], [role="button"], input'))
  51  |       .first();
  52  |     this.searchInput = page.getByRole('textbox', { name: /Search|Buscar/i })
  53  |       .or(page.locator('input[placeholder="Search"], input[placeholder*="participant" i]'))
  54  |       .first();
  55  |     this.viewModeDropdown = page.locator('div').filter({ hasText: /List view|Calendar view|Daily view|Vista de lista|Vista de calendario|Vista diaria/i })
  56  |       .locator('..')
  57  |       .or(page.getByRole('button', { name: /List view|Calendar view|Daily view|Vista de lista|Vista de calendario|Vista diaria/i }))
  58  |       .or(page.locator('text="List view"').locator('..'))
  59  |       .first();
  60  |     this.calendarViewButton = page.getByRole('menuitem', { name: /Calendar view|Vista de calendario/i })
  61  |       .or(page.getByRole('option', { name: /Calendar view|Vista de calendario/i }))
  62  |       .or(page.locator('li, .MuiMenuItem-root').filter({ hasText: /Calendar view|Vista de calendario/i }))
  63  |       .or(page.getByText(/Calendar view|Vista de calendario/i))
  64  |       .first();
  65  |     this.tableViewButton = page.getByRole('menuitem', { name: /List view|Vista de lista/i })
  66  |       .or(page.getByRole('option', { name: /List view|Vista de lista/i }))
  67  |       .or(page.locator('li, .MuiMenuItem-root').filter({ hasText: /List view|Vista de lista/i }))
  68  |       .first();
  69  |     this.dayViewRadio = page.getByRole('radio', { name: /^Day$|^Día$/i })
  70  |       .or(page.locator('label, span').filter({ hasText: /^Day$|^Día$/i }))
  71  |       .first();
  72  |     this.appointmentsTable = page.locator('table').first();
  73  |     this.tableRows = page.locator('tbody tr');
  74  | 
  75  |     // Details view elements
  76  |     this.backButton = page.locator('button:has(.ri-arrow-left-line)').or(page.getByRole('button', { name: /back/i })).first();
  77  |     this.appointmentDetailsHeader = page.getByRole('heading', { name: /Details|Detalles|Appointment|Cita/i })
  78  |       .or(page.getByText(/^Details$|^Detalles$/i))
  79  |       .first();
  80  |     this.procedureTitleText = page.locator('div, p').filter({ hasText: /ALL in ONE/i }).first();
  81  |     this.statusSection = page.locator('div, p').filter({ hasText: /^Status$|^Estado$/i }).or(page.getByText(/^Status$|^Estado$/i)).first();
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
> 120 |       await this.statusFilterButton.waitFor({ state: 'visible', timeout: 10000 });
      |                                     ^ TimeoutError: locator.waitFor: Timeout 10000ms exceeded.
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
  182 |     await row.waitFor({ state: 'visible', timeout: 15000 });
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
```