# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/templates/templatesTests.spec.ts >> Templates - Text Area Upload Template Tests >> The super administrator/administrator is able to enable/disable template - Templates @OVAC-5518 @regression
- Location: tests/templates/templatesTests.spec.ts:386:7

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('[role="status"], [role="alert"], .Toastify__toast').first()
Expected substring: "Template successfully created"
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toContainText" locator('[role="status"], [role="alert"], .Toastify__toast').first() with timeout 5000ms
  - waiting for locator('[role="status"], [role="alert"], .Toastify__toast').first()

```

```yaml
- button ""
- link " Activity":
  - /url: /company/1112/activity/dashboardCouncils
  - button " Activity"
- link " Appointments":
  - /url: /company/1112
  - button " Appointments"
- link " Processes":
  - /url: /company/1112/managements
  - button " Processes"
- link " Procedures":
  - /url: /company/1112/procedures
  - button " Procedures"
- link " Templates":
  - /url: /company/1112/drafts
  - button " Templates"
- link " Documents":
  - /url: /company/1112/documentation
  - button " Documents"
- link " Entities":
  - /url: /company/1112/entities
  - button " Entities"
- link " Users":
  - /url: /company/1112/users
  - button " Users"
- img "CBX white Logo"
- text: © 2026 v8.8.4
- banner:
  - button "Logo Grupo Castelar Servicios Legales y Financieros S.A":
    - img "Logo Grupo Castelar Servicios Legales y Financieros S.A"
  - text: Grupo Castelar Servicios Legales y Financieros S.A
  - button "Notifications":
    - button "Notifications": 
  - button "Button user":
    - button "Button user":
      - img "Logo Virtual Citizen Service Office"
      - text: 
- tablist "Pestañas":
  - tab "Templates" [selected]:
    - paragraph: Templates
  - tab "Tags":
    - paragraph: Tags
- combobox "Procedure": All
- text: Procedure
- button "Open options"
- button "Botón": 
- text: All
- combobox "Status": All
- text: Status
- combobox "Categories": All
- text: Categories
- button "Open options"
- button "Botón": 
- button "Search": 
- textbox "Search by participant or record":
  - /placeholder: Search templates
- button "Help": 
- table:
  - rowgroup:
    - row "Name Name  Procedure Categories Status Status  Actions":
      - columnheader "Name Name ":
        - text: Name
        - button "Name "
      - columnheader "Procedure"
      - columnheader "Categories"
      - columnheader "Status Status ":
        - text: Status
        - button "Status "
      - columnheader "Actions"
  - rowgroup:
    - row "[object Object] ALL Intro 19 juni rigid and 178 more Introduction and 1 more  Activated button":
      - cell "[object Object] ALL Intro":
        - img "[object Object]":
          - paragraph: 
        - text: ALL Intro
      - cell "19 juni rigid and 178 more"
      - cell "Introduction and 1 more"
      - cell " Activated"
      - cell "button":
        - button "button": 
    - row "[object Object] ALL Intro 15 Jan 26 and 253 more -  Activated button":
      - cell "[object Object] ALL Intro":
        - img "[object Object]":
          - paragraph: 
        - text: ALL Intro
      - cell "15 Jan 26 and 253 more"
      - cell "-"
      - cell " Activated"
      - cell "button":
        - button "button": 
    - row "[object Object] ALL Notification Asesoría Jurídica y Notarial por Videollamada Notification header  Activated button":
      - cell "[object Object] ALL Notification":
        - img "[object Object]":
          - paragraph: 
        - text: ALL Notification
      - cell "Asesoría Jurídica y Notarial por Videollamada"
      - cell "Notification header"
      - cell " Activated"
      - cell "button":
        - button "button": 
    - row "[object Object] asdasdadsaas 15 Jan 26 and 210 more -  Activated button":
      - cell "[object Object] asdasdadsaas":
        - img "[object Object]":
          - paragraph: 
        - text: asdasdadsaas
      - cell "15 Jan 26 and 210 more"
      - cell "-"
      - cell " Activated"
      - cell "button":
        - button "button": 
    - row "[object Object] Automation Template 011061 15 Jan 26 and 241 more Post-appointment instructions  Activated button":
      - cell "[object Object] Automation Template 011061":
        - img "[object Object]":
          - paragraph: 
        - text: Automation Template 011061
      - cell "15 Jan 26 and 241 more"
      - cell "Post-appointment instructions"
      - cell " Activated"
      - cell "button":
        - button "button": 
    - row "[object Object] Automation Template 016371 15 Jan 26 and 209 more Description of the procedure or appointment  Activated button":
      - cell "[object Object] Automation Template 016371":
        - img "[object Object]":
          - paragraph: 
        - text: Automation Template 016371
      - cell "15 Jan 26 and 209 more"
      - cell "Description of the procedure or appointment"
      - cell " Activated"
      - cell "button":
        - button "button": 
    - row "[object Object] Automation Template 024737 15 Jan 26 and 209 more Notification  Activated button":
      - cell "[object Object] Automation Template 024737":
        - img "[object Object]":
          - paragraph: 
        - text: Automation Template 024737
      - cell "15 Jan 26 and 209 more"
      - cell "Notification"
      - cell " Activated"
      - cell "button":
        - button "button": 
    - row "[object Object] Automation Template 025349 15 Jan 26 and 209 more Consents  Activated button":
      - cell "[object Object] Automation Template 025349":
        - img "[object Object]":
          - paragraph: 
        - text: Automation Template 025349
      - cell "15 Jan 26 and 209 more"
      - cell "Consents"
      - cell " Activated"
      - cell "button":
        - button "button": 
    - row "[object Object] Automation Template 027307 15 Jan 26 and 209 more Conclusion  Activated button":
      - cell "[object Object] Automation Template 027307":
        - img "[object Object]":
          - paragraph: 
        - text: Automation Template 027307
      - cell "15 Jan 26 and 209 more"
      - cell "Conclusion"
      - cell " Activated"
      - cell "button":
        - button "button": 
    - row "[object Object] Automation Template 033547 15 Jan 26 and 210 more Post-appointment instructions  Activated button":
      - cell "[object Object] Automation Template 033547":
        - img "[object Object]":
          - paragraph: 
        - text: Automation Template 033547
      - cell "15 Jan 26 and 210 more"
      - cell "Post-appointment instructions"
      - cell " Activated"
      - cell "button":
        - button "button": 
    - row "[object Object] Automation Template 052908_EDITED 15 Jan 26 and 209 more Description of the procedure or appointment  Activated button":
      - cell "[object Object] Automation Template 052908_EDITED":
        - img "[object Object]":
          - paragraph: 
        - text: Automation Template 052908_EDITED
      - cell "15 Jan 26 and 209 more"
      - cell "Description of the procedure or appointment"
      - cell " Activated"
      - cell "button":
        - button "button": 
    - row "[object Object] Automation Template 078620 15 Jan 26 and 241 more Consents  Activated button":
      - cell "[object Object] Automation Template 078620":
        - img "[object Object]":
          - paragraph: 
        - text: Automation Template 078620
      - cell "15 Jan 26 and 241 more"
      - cell "Consents"
      - cell " Activated"
      - cell "button":
        - button "button": 
    - row "[object Object] Automation Template 105921 15 Jan 26 and 212 more Warning  Activated button":
      - cell "[object Object] Automation Template 105921":
        - img "[object Object]":
          - paragraph: 
        - text: Automation Template 105921
      - cell "15 Jan 26 and 212 more"
      - cell "Warning"
      - cell " Activated"
      - cell "button":
        - button "button": 
    - row "[object Object] Automation Template 110925 15 Jan 26 and 209 more Warning  Activated button":
      - cell "[object Object] Automation Template 110925":
        - img "[object Object]":
          - paragraph: 
        - text: Automation Template 110925
      - cell "15 Jan 26 and 209 more"
      - cell "Warning"
      - cell " Activated"
      - cell "button":
        - button "button": 
    - row "[object Object] Automation Template 113527 15 Jan 26 and 212 more Post-appointment instructions  Activated button":
      - cell "[object Object] Automation Template 113527":
        - img "[object Object]":
          - paragraph: 
        - text: Automation Template 113527
      - cell "15 Jan 26 and 212 more"
      - cell "Post-appointment instructions"
      - cell " Activated"
      - cell "button":
        - button "button": 
    - row "[object Object] Automation Template 129097 15 Jan 26 and 212 more Notification  Activated button":
      - cell "[object Object] Automation Template 129097":
        - img "[object Object]":
          - paragraph: 
        - text: Automation Template 129097
      - cell "15 Jan 26 and 212 more"
      - cell "Notification"
      - cell " Activated"
      - cell "button":
        - button "button": 
    - row "[object Object] Automation Template 180668 15 Jan 26 and 210 more Description of the procedure or appointment  Activated button":
      - cell "[object Object] Automation Template 180668":
        - img "[object Object]":
          - paragraph: 
        - text: Automation Template 180668
      - cell "15 Jan 26 and 210 more"
      - cell "Description of the procedure or appointment"
      - cell " Activated"
      - cell "button":
        - button "button": 
    - row "[object Object] Automation Template 193404 15 Jan 26 and 209 more Description of the procedure or appointment  Activated button":
      - cell "[object Object] Automation Template 193404":
        - img "[object Object]":
          - paragraph: 
        - text: Automation Template 193404
      - cell "15 Jan 26 and 209 more"
      - cell "Description of the procedure or appointment"
      - cell " Activated"
      - cell "button":
        - button "button": 
    - row "[object Object] Automation Template 206154 15 Jan 26 and 209 more Conclusion  Activated button":
      - cell "[object Object] Automation Template 206154":
        - img "[object Object]":
          - paragraph: 
        - text: Automation Template 206154
      - cell "15 Jan 26 and 209 more"
      - cell "Conclusion"
      - cell " Activated"
      - cell "button":
        - button "button": 
    - row "[object Object] Automation Template 220187 15 Jan 26 and 209 more Description of the procedure or appointment  Activated button":
      - cell "[object Object] Automation Template 220187":
        - img "[object Object]":
          - paragraph: 
        - text: Automation Template 220187
      - cell "15 Jan 26 and 209 more"
      - cell "Description of the procedure or appointment"
      - cell " Activated"
      - cell "button":
        - button "button": 
    - row "[object Object] Automation Template 223542 15 Jan 26 and 209 more Notification  Activated button":
      - cell "[object Object] Automation Template 223542":
        - img "[object Object]":
          - paragraph: 
        - text: Automation Template 223542
      - cell "15 Jan 26 and 209 more"
      - cell "Notification"
      - cell " Activated"
      - cell "button":
        - button "button": 
    - row "[object Object] Automation Template 225498 15 Jan 26 and 209 more Warning  Activated button":
      - cell "[object Object] Automation Template 225498":
        - img "[object Object]":
          - paragraph: 
        - text: Automation Template 225498
      - cell "15 Jan 26 and 209 more"
      - cell "Warning"
      - cell " Activated"
      - cell "button":
        - button "button": 
    - row "[object Object] Automation Template 240958 15 Jan 26 and 210 more Consents  Activated button":
      - cell "[object Object] Automation Template 240958":
        - img "[object Object]":
          - paragraph: 
        - text: Automation Template 240958
      - cell "15 Jan 26 and 210 more"
      - cell "Consents"
      - cell " Activated"
      - cell "button":
        - button "button": 
    - row "[object Object] Automation Template 245351 15 Jan 26 and 209 more Conclusion  Activated button":
      - cell "[object Object] Automation Template 245351":
        - img "[object Object]":
          - paragraph: 
        - text: Automation Template 245351
      - cell "15 Jan 26 and 209 more"
      - cell "Conclusion"
      - cell " Activated"
      - cell "button":
        - button "button": 
    - row "[object Object] Automation Template 250203 15 Jan 26 and 209 more Post-appointment instructions  Activated button":
      - cell "[object Object] Automation Template 250203":
        - img "[object Object]":
          - paragraph: 
        - text: Automation Template 250203
      - cell "15 Jan 26 and 209 more"
      - cell "Post-appointment instructions"
      - cell " Activated"
      - cell "button":
        - button "button": 
- text: 1 - 25 of 100
- navigation "Paginación de resultados":
  - button "Página 1": "1"
  - button "Página 2": "2"
  - button "Página 3": "3"
  - button "Página 4": "4"
  - button "Página siguiente"
- button "Floating action button": 
- text: Legal notice and Terms and conditions of use Privacy policy
```

# Test source

```ts
  5   | export interface TemplateData {
  6   |     name: string;
  7   |     content: string;
  8   |     type: string;
  9   | }
  10  | 
  11  | export class TemplatesPage extends BasePage {
  12  |     // Action buttons
  13  |     readonly createButton: Locator;
  14  | 
  15  |     // Form fields
  16  |     readonly templateNameInput: Locator;
  17  |     readonly contentEditor: Locator;
  18  | 
  19  |     // Search & Table
  20  |     readonly searchInput: Locator;
  21  |     readonly tableBody: Locator;
  22  | 
  23  |     // Alerts
  24  |     readonly alertMessage: Locator;
  25  | 
  26  |     // Delete
  27  |     readonly deleteButton: Locator;
  28  |     readonly confirmDeleteButton: Locator;
  29  | 
  30  |     constructor(page: Page) {
  31  |         super(page);
  32  |         this.createButton = page.getByRole('button', { name: /Create|Crear/i })
  33  |             .or(page.locator('#panel-confirm-button-accept, #modal-button-accept, button:has-text("CREATE"), button:has-text("CREAR")'))
  34  |             .first();
  35  |         this.templateNameInput = page.getByRole('textbox', { name: /Title|Título/i })
  36  |             .or(page.locator('#draft-name, input[name="name"], input[name="title"]'))
  37  |             .first();
  38  |         this.contentEditor = page.locator('#draft-editor-text div, [contenteditable="true"], .ql-editor, .ProseMirror, #draft-editor-text').first();
  39  |         this.searchInput = page.getByRole('textbox', { name: /Search templates|Search by participant or record|Buscar/i })
  40  |             .or(page.getByPlaceholder(/Search templates|Buscar plantillas|Search|Buscar/i))
  41  |             .or(page.locator('input[placeholder*="Search" i], input[placeholder*="Buscar" i]'))
  42  |             .first();
  43  |         this.tableBody = page.locator('tbody');
  44  |         this.alertMessage = page.locator('[role="status"], [role="alert"], .Toastify__toast').first();
  45  |         this.deleteButton = page.getByRole('button', { name: /Delete|Eliminar/i })
  46  |             .or(page.locator('[role="menuitem"]').filter({ hasText: /Delete|Eliminar/i }))
  47  |             .first();
  48  |         this.confirmDeleteButton = page.locator('#panel-confirm-button-accept, #modal-button-accept')
  49  |             .or(page.getByRole('dialog').getByRole('button', { name: /Delete|Eliminar|Accept|Aceptar/i }))
  50  |             .first();
  51  |     }
  52  | 
  53  |     async openCreateTemplateForm() {
  54  |         await test.step('Open create template form', async () => {
  55  |             await this.dismissToastOrModal();
  56  |             const fabButton = this.page.locator('#add-procedure-button, .MuiFab-root, button:has(.ri-add-line)').first();
  57  |             await fabButton.waitFor({ state: 'visible', timeout: 10000 });
  58  |             await fabButton.click();
  59  |         });
  60  |     }
  61  | 
  62  |     async fillTemplateDetails(data: TemplateData) {
  63  |         await test.step(`Fill template details: ${data.name}`, async () => {
  64  |             await this.dismissToastOrModal();
  65  |             await this.templateNameInput.waitFor({ state: 'visible', timeout: 10000 });
  66  |             await this.templateNameInput.fill(data.name);
  67  | 
  68  |             if (await this.contentEditor.isVisible({ timeout: 2000 }).catch(() => false)) {
  69  |                 await this.dismissToastOrModal();
  70  |                 const richEditor = this.page.locator('#draft-editor-text[contenteditable="true"], #draft-editor-text').or(this.contentEditor).first();
  71  |                 await richEditor.scrollIntoViewIfNeeded().catch(() => {});
  72  |                 await richEditor.fill(data.content);
  73  |                 if (!(await richEditor.innerText().catch(() => '')).includes(data.content)) {
  74  |                     await richEditor.evaluate(el => (el as HTMLElement).focus());
  75  |                     await this.page.keyboard.type(data.content);
  76  |                 }
  77  |             }
  78  | 
  79  |             // Select template category/type
  80  |             const typeOption = this.page.locator('button, [role="button"]').filter({ hasText: new RegExp(data.type, 'i') }).first();
  81  |             if (await typeOption.isVisible({ timeout: 3000 }).catch(() => false)) {
  82  |                 await typeOption.click({ force: true });
  83  |             }
  84  |         });
  85  |     }
  86  | 
  87  |     async submitCreateForm() {
  88  |         await test.step('Submit create form and wait for drawer to close', async () => {
  89  |             await this.createButton.click();
  90  |             await this.page.waitForURL(/\/drafts$/i, { timeout: 10000 }).catch(() => {});
  91  |             await this.dismissToastOrModal();
  92  |         });
  93  |     }
  94  | 
  95  |     async createTemplate(data: TemplateData) {
  96  |         await test.step(`Create template: ${data.name}`, async () => {
  97  |             await this.openCreateTemplateForm();
  98  |             await this.fillTemplateDetails(data);
  99  |             await this.submitCreateForm();
  100 |         });
  101 |     }
  102 | 
  103 |     async verifySuccessAlert() {
  104 |         await test.step('Verify template created success alert', async () => {
> 105 |             await expect(this.alertMessage).toContainText(MESSAGES.TEMPLATE_CREATED);
      |                                             ^ Error: expect(locator).toContainText(expected) failed
  106 |         });
  107 |     }
  108 | 
  109 |     async searchTemplate(name: string) {
  110 |         await test.step(`Search for template: ${name}`, async () => {
  111 |             await this.searchInput.fill(name);
  112 |         });
  113 |     }
  114 | 
  115 |     async verifyTemplateInTable(name: string) {
  116 |         await test.step(`Verify template "${name}" appears in table`, async () => {
  117 |             await expect(this.tableBody).toContainText(name);
  118 |         });
  119 |     }
  120 | 
  121 |     async deleteTemplate(name: string) {
  122 |         await test.step(`Delete template: ${name}`, async () => {
  123 |             await this.searchTemplate(name);
  124 |             // Click the 3-dot actions button on the found row
  125 |             const row = this.tableBody.locator('tr', { hasText: name });
  126 |             await row.waitFor({ state: 'visible', timeout: 5000 });
  127 |             await row.locator('td:last-child button, button:has(.ri-more-2-line), button:has(.ri-more-fill), button:has(.ri-more-2-fill), button').first().click();
  128 |             await this.deleteButton.waitFor({ state: 'visible', timeout: 5000 });
  129 |             await this.deleteButton.click();
  130 |             await this.confirmDeleteButton.waitFor({ state: 'visible', timeout: 5000 });
  131 |             await this.confirmDeleteButton.click();
  132 |         });
  133 |     }
  134 | 
  135 |     async verifyDeleteSuccessAlert() {
  136 |         await test.step('Verify template deleted success alert', async () => {
  137 |             await expect(this.alertMessage).toContainText(MESSAGES.TEMPLATE_DELETED);
  138 |         });
  139 |     }
  140 | 
  141 |     async verifyNoSearchResults() {
  142 |         await test.step('Verify no template search results', async () => {
  143 |             const emptyMsg = this.page.getByText(/There are no results for your search|No hay resultados para su búsqueda|No hay resultados/i).first();
  144 |             // The search is debounced: give the empty state time to show up after typing
  145 |             const emptyShown = await emptyMsg.waitFor({ state: 'visible', timeout: 5000 }).then(() => true, () => false);
  146 |             if (emptyShown) {
  147 |                 await expect(emptyMsg).toBeVisible();
  148 |             } else {
  149 |                 await expect(this.tableBody).not.toContainText(/NONEXISTENT/i, { timeout: 5000 });
  150 |             }
  151 |         });
  152 |     }
  153 | 
  154 |     async verifyTemplateNotInTable(name: string) {
  155 |         await test.step(`Verify template "${name}" is NOT in the table`, async () => {
  156 |             // After deletion + search, page may show empty state (no tbody) OR a table without the name.
  157 |             // Wait until no table body lists the name any more (covers both cases), then check which one it is.
  158 |             await expect(this.tableBody.filter({ hasText: name })).toHaveCount(0, { timeout: 10000 });
  159 |             const tbodyCount = await this.tableBody.count();
  160 |             if (tbodyCount === 0) {
  161 |                 // No tbody means the page is in empty state — template is gone
  162 |                 await expect(this.page.getByText('There are no results for your search. Please, check your selection and try again.')).toBeVisible({ timeout: 5000 });
  163 |             }
  164 |         });
  165 |     }
  166 | 
  167 |     /**
  168 |      * Verifies that title field required error is displayed when trying to save empty template (OVAC-4875).
  169 |      */
  170 |     async verifyTitleRequiredError() {
  171 |         await test.step('Verify title required error is displayed', async () => {
  172 |             const errorHelper = this.page.locator('#draft-name-helper-text, .Mui-error, [role="alert"]').filter({ hasText: /Required field|Campo requerido|form has errors/i }).first();
  173 |             await expect(errorHelper).toBeVisible({ timeout: 10000 });
  174 |         });
  175 |     }
  176 | 
  177 |     /**
  178 |      * Gets pagination text from the templates table (OVAC-4876).
  179 |      */
  180 |     async getPaginationText(): Promise<string> {
  181 |         return await test.step('Get pagination range text', async () => {
  182 |             const paginationEl = this.page.getByText(/\d+\s*-\s*\d+\s+of\s+\d+|\d+\s*-\s*\d+\s+de\s+\d+/i).first();
  183 |             await paginationEl.waitFor({ state: 'visible', timeout: 10000 });
  184 |             return (await paginationEl.innerText()).trim();
  185 |         });
  186 |     }
  187 | 
  188 |     /**
  189 |      * Switches to next pagination page (OVAC-4876).
  190 |      */
  191 |     async clickNextPaginationPage() {
  192 |         await test.step('Click next pagination page', async () => {
  193 |             await this.dismissToastOrModal();
  194 |             const nextButton = this.page.getByRole('button', { name: /siguiente|next/i })
  195 |                 .or(this.page.getByRole('button', { name: '2' }))
  196 |                 .or(this.page.locator('nav button:last-child'))
  197 |                 .first();
  198 |             await nextButton.waitFor({ state: 'visible', timeout: 10000 });
  199 |             const paginationEl = this.page.getByText(/\d+\s*-\s*\d+\s+of\s+\d+|\d+\s*-\s*\d+\s+de\s+\d+/i).first();
  200 |             const rangeBefore = (await paginationEl.innerText().catch(() => '')).trim();
  201 |             await nextButton.scrollIntoViewIfNeeded();
  202 |             await nextButton.click({ force: true });
  203 |             // Wait for the next page to load: the "x - y of z" range changes
  204 |             if (rangeBefore) {
  205 |                 await expect(paginationEl).not.toHaveText(rangeBefore, { timeout: 10000 });
```