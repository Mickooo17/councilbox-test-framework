# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/institutions/institutionsTests.spec.ts >> Institutions - Create Institution Tests >> should create a new institution and verify it appears in the list @smoke @regression
- Location: tests/institutions/institutionsTests.spec.ts:24:7

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: getByRole('alert')
Expected substring: "The company has been created successfully. From now on, you can use it normally, or link it to other users by giving them its link code"
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toContainText" getByRole('alert') with timeout 5000ms
  - waiting for getByRole('alert')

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
- text: © 2026 v8.8.2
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
- button "Botón": 
- img "Logo undefined":
  - paragraph: 
- heading "Automation Institution 542978" [level=1]
- button "Help": 
- paragraph: Entity
- button "Save"
- list:
  - listitem:
    - button "General "
  - listitem:
    - button "Administration "
  - listitem:
    - button "Customization "
- tablist "Pestañas":
  - tab "Details" [selected]:
    - paragraph: Details
  - tab "Users":
    - paragraph: Users
- button "Help": 
- heading "Consumptions" [level=2]
- text: This month
- combobox "Date": This month
- text: Date SMS 0 Uanataca (Signature) 0 Autofirma 0 Biometry 0
- heading "Configuration" [level=2]
- textbox "Name / Company name":
  - /placeholder: ""
  - text: Automation Institution 542978
- text: Name / Company name
- paragraph: Name visible to the participant for notifications and interface
- textbox "TIN":
  - /placeholder: ""
  - text: "42688111"
- text: TIN
- textbox "Contact e-mail":
  - /placeholder: ""
- text: Contact e-mail
- paragraph: Notifications and internal communications
- textbox "Support email":
  - /placeholder: ""
- text: Support email
- paragraph: Contact email available to users
- textbox "External ID":
  - /placeholder: ""
- text: External ID
- textbox "User alias for video calls":
  - /placeholder: ""
- text: User alias for video calls
- paragraph: The value of this field will replace the user's name in the video assistance room
- heading "Location" [level=2]
- textbox "Address":
  - /placeholder: ""
  - text: Test Address 9435
- text: Address
- textbox "Zip Code":
  - /placeholder: ""
  - text: "66553"
- text: Zip Code Andorra
- combobox "Country": Andorra
- text: Country
- textbox "Town/City":
  - /placeholder: ""
  - text: Test City 9434
- text: Town/City
- textbox "Latitude":
  - /placeholder: ""
- text: Latitude
- paragraph: Location of in-person appointments
- textbox "Longitude":
  - /placeholder: ""
- text: Longitude
- paragraph: Location of in-person appointments
- paragraph: Languages
- heading "Languages available for the institution's procedures." [level=2]
- img "Logo language-label-es"
- paragraph: Español
- checkbox "Español" [checked] [disabled]
- img "Logo language-label-cat"
- paragraph: Català
- checkbox "Català" [checked] [disabled]
- img "Logo language-label-gal"
- paragraph: Galego
- checkbox "Galego" [checked] [disabled]
- img "Logo language-label-eu"
- paragraph: Euskera
- checkbox "Euskera" [checked] [disabled]
- img "Logo language-label-en"
- paragraph: English
- checkbox "English" [checked] [disabled]
- img "Logo language-label-vl"
- paragraph: Valencià
- checkbox "Valencià" [checked] [disabled]
- img "Logo language-label-it"
- paragraph: Italiano
- checkbox "Italiano" [checked] [disabled]
- text: English
- combobox "Main language": English
- text: Main language
- paragraph: Signature
- heading "Signature systems available for the institution’s procedures." [level=2]
- paragraph: Available signatures
- checkbox "Uanataca (Commercial option)" [checked] [disabled]
- paragraph: Uanataca (Commercial option)
- checkbox "AutoFirma" [checked] [disabled]
- paragraph: AutoFirma
- paragraph: Signatures available for the professional
- checkbox "Uanataca (Commercial option)" [disabled]
- paragraph: Uanataca (Commercial option)
- checkbox "AutoFirma" [checked] [disabled]
- paragraph: AutoFirma
- text: Legal notice and Terms and conditions of use Privacy policy
- status:
  - text: The company has been created successfully. From now on, you can use it normally, or link it to other users by giving them its link code
  - button "Close notification": 
```

```
Error: expect(locator).toContainText(expected) failed

Locator: getByRole('alert')
Expected substring: "The company has been successfully deleted."
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toContainText" getByRole('alert') with timeout 5000ms
  - waiting for getByRole('alert')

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
- text: © 2026 v8.8.2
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
- button "Actions": 
- button "Search": 
- textbox "Search by participant or record":
  - /placeholder: Search entity...
  - text: Automation Institution 542978
- button "Help": 
- table:
  - rowgroup:
    - row "Name Name  Id Id  External ID External ID  Level Level  Actions":
      - columnheader "Name Name ":
        - text: Name
        - button "Name "
      - columnheader "Id Id ":
        - text: Id
        - button "Id "
      - columnheader "External ID External ID ":
        - text: External ID
        - button "External ID "
      - columnheader "Level Level ":
        - text: Level
        - button "Level "
      - columnheader "Actions"
  - rowgroup
- text: 0 - No results were found Legal notice and Terms and conditions of use Privacy policy  0 selected
- status:
  - text: The company has been successfully deleted.
  - button "Close notification": 
```

# Test source

```ts
  46  |             .or(page.locator('.MuiFormControl-root').filter({ hasText: /Main language|Idioma principal/i }))
  47  |             .or(page.getByText(/EspañolMain language|EspañolIdioma principal/i))
  48  |             .first();
  49  |         this.languageOptionEnglish = page.getByRole('option', { name: 'English' })
  50  |             .or(page.getByRole('listbox').getByText('English'))
  51  |             .or(page.locator('[role="option"]').filter({ hasText: 'English' }))
  52  |             .first();
  53  |         this.createButton = page.getByRole('button', { name: ' Create' });
  54  |         this.successAlert = page.getByRole('alert');
  55  |         this.searchInput = page.getByRole('textbox', { name: /Search entity|Search institution|Buscar/i })
  56  |             .or(page.locator('input[placeholder*="Search" i]'))
  57  |             .or(page.locator('input[placeholder*="Buscar" i]'))
  58  |             .first();
  59  |         this.tableBody = page.locator('tbody');
  60  |         this.deleteInstitutionButton = page.getByRole('button', { name: '' });
  61  |         this.deleteButton = page.getByRole('button', { name: ' Delete' });
  62  |         this.acceptButton = page.getByRole('button', { name: 'Accept' });
  63  |     }
  64  | 
  65  |     async openCreateInstitutionForm() {
  66  |         await test.step('Open create institution form', async () => {
  67  |             await this.actionsButton.click();
  68  |         });
  69  |     }
  70  | 
  71  |     async fillInstitutionDetails(data: InstitutionData) {
  72  |         await test.step(`Fill institution details: ${data.name}`, async () => {
  73  |             await this.businessNameInput.fill(data.name);
  74  |             await this.cifInput.fill(data.cif);
  75  |             await this.addressInput.fill(data.address);
  76  |             await this.zipCodeInput.fill(data.zipCode);
  77  | 
  78  |             await this.countryDropdown.click();
  79  |             await this.countryOptionAndorra.click();
  80  | 
  81  |             await this.cityInput.fill(data.city);
  82  | 
  83  |             await this.dismissToastOrModal();
  84  |             await this.languageDropdown.click();
  85  |             await this.languageOptionEnglish.click();
  86  |         });
  87  |     }
  88  | 
  89  |     async submitCreateForm() {
  90  |         await test.step('Submit create form', async () => {
  91  |             await this.createButton.click();
  92  |         });
  93  |     }
  94  | 
  95  |     async verifySuccessAlert() {
  96  |         await test.step('Verify institution created success alert', async () => {
  97  |             await expect(this.successAlert).toContainText(MESSAGES.INSTITUTION_CREATED);
  98  |         });
  99  |     }
  100 | 
  101 |     async searchInstitution(name: string) {
  102 |         await test.step(`Search for institution: ${name}`, async () => {
  103 |             await this.navigateToInstitutions();
  104 |             await this.searchInput.click();
  105 |             await this.searchInput.fill(name);
  106 |         });
  107 |     }
  108 | 
  109 |     async verifyInstitutionInTable(name: string) {
  110 |         await test.step(`Verify institution "${name}" appears in table`, async () => {
  111 |             await expect(this.tableBody).toContainText(name);
  112 |         });
  113 |     }
  114 | 
  115 |     async createInstitution(data: InstitutionData) {
  116 |         await test.step(`Create institution: ${data.name}`, async () => {
  117 |             await this.openCreateInstitutionForm();
  118 |             await this.fillInstitutionDetails(data);
  119 |             await this.submitCreateForm();
  120 |         });
  121 |     }
  122 | 
  123 |     async deleteInstitution(name: string) {
  124 |         await test.step(`Delete institution: ${name}`, async () => {
  125 |             await this.navigateToInstitutions();
  126 |             await this.searchInput.click();
  127 |             await this.searchInput.fill(name);
  128 |             const targetRow = this.page.locator('tbody tr').filter({ hasText: name }).first();
  129 |             await targetRow.waitFor({ state: 'visible', timeout: 10000 });
  130 |             await targetRow.locator('td:last-child button, button:has(.ri-more-2-line), button:has(.ri-more-fill), button:has(.ri-more-2-fill), button[aria-label*="Actions" i]').first().click();
  131 |             await this.page.waitForTimeout(500);
  132 |             const deleteOption = this.page.getByRole('button', { name: /Delete|Eliminar/i }).first();
  133 |             await deleteOption.waitFor({ state: 'visible', timeout: 5000 });
  134 |             await deleteOption.click();
  135 |             await this.page.waitForTimeout(500);
  136 |             const acceptBtn = this.page.locator('#panel-confirm-button-accept, #modal-button-accept')
  137 |                 .or(this.page.getByRole('dialog').getByRole('button', { name: /Accept|Delete|Aceptar|Eliminar/i }))
  138 |                 .first();
  139 |             await acceptBtn.waitFor({ state: 'visible', timeout: 5000 });
  140 |             await acceptBtn.click();
  141 |         });
  142 |     }
  143 | 
  144 |     async verifyDeleteSuccessAlert() {
  145 |         await test.step('Verify institution deleted success alert', async () => {
> 146 |             await expect(this.successAlert).toContainText(MESSAGES.INSTITUTION_DELETED);
      |                                             ^ Error: expect(locator).toContainText(expected) failed
  147 |         });
  148 |     }
  149 | 
  150 |     async verifyNoSearchResults() {
  151 |         await test.step('Verify no institution search results', async () => {
  152 |             await this.page.waitForTimeout(1000);
  153 |             await expect(this.tableBody).not.toContainText(/Automation Institution/i, { timeout: 5000 });
  154 |         });
  155 |     }
  156 | 
  157 |     async verifyInstitutionNotInTable(name: string) {
  158 |         await test.step(`Verify institution "${name}" is NOT in the table`, async () => {
  159 |             await this.page.waitForTimeout(1000);
  160 |             await expect(this.tableBody).not.toContainText(name, { timeout: 5000 });
  161 |         });
  162 |     }
  163 | 
  164 |     /**
  165 |      * Verifies that the Organization icon differs from the Entity icon (XR-2299).
  166 |      */
  167 |     async verifyOrganizationAndEntityIconsDiffer() {
  168 |         await test.step('Verify Organization icon is different from Entity icon', async () => {
  169 |             const orgRow = this.page.locator('table tbody tr').filter({ hasText: /Organization|Organización/i }).first();
  170 |             const entityRow = this.page.locator('table tbody tr').filter({ hasText: /Entity|Entidad/i }).first();
  171 | 
  172 |             await expect(orgRow).toBeVisible({ timeout: 10000 });
  173 |             await expect(entityRow).toBeVisible({ timeout: 10000 });
  174 | 
  175 |             const orgIconHtml = await orgRow.locator('td:first-child .MuiAvatar-root, td:first-child i, td:first-child img').first().innerHTML();
  176 |             const entityIconHtml = await entityRow.locator('td:first-child .MuiAvatar-root, td:first-child i, td:first-child img').first().innerHTML();
  177 | 
  178 |             expect(orgIconHtml).not.toBe(entityIconHtml);
  179 |         });
  180 |     }
  181 | 
  182 |     /**
  183 |      * Sorts the institutions table by Name column and verifies order changes (XR-2300).
  184 |      */
  185 |     async sortByNameColumn() {
  186 |         await test.step('Sort institutions by Name column', async () => {
  187 |             const nameTh = this.page.locator('table thead th:first-child .cbx-table-sort-label, table thead th:first-child').first();
  188 |             await nameTh.waitFor({ state: 'visible', timeout: 10000 });
  189 | 
  190 |             const getFirstRowName = async () => {
  191 |                 return (await this.page.locator('table tbody tr:first-child td:first-child').innerText().catch(() => '')).trim();
  192 |             };
  193 | 
  194 |             const initialFirst = await getFirstRowName();
  195 |             await nameTh.click();
  196 |             await this.page.waitForTimeout(1000);
  197 |             const afterFirst = await getFirstRowName();
  198 | 
  199 |             expect(afterFirst).toBeTruthy();
  200 |             expect(afterFirst).not.toBe(initialFirst);
  201 | 
  202 |             // Toggle back
  203 |             await nameTh.click();
  204 |             await this.page.waitForTimeout(1000);
  205 |             const returnedFirst = await getFirstRowName();
  206 |             expect(returnedFirst).toBe(initialFirst);
  207 |         });
  208 |     }
  209 | 
  210 |     /**
  211 |      * Sorts the institutions table by Level column and verifies order changes (XR-2301).
  212 |      */
  213 |     async sortByLevelColumn() {
  214 |         await test.step('Sort institutions by Level column', async () => {
  215 |             const levelTh = this.page.locator('table thead th').filter({ hasText: /Level|Nivel/i }).first();
  216 |             await levelTh.waitFor({ state: 'visible', timeout: 10000 });
  217 | 
  218 |             const getFirstRowLevel = async () => {
  219 |                 return (await this.page.locator('table tbody tr:first-child td:nth-child(4)').innerText().catch(() => '')).trim();
  220 |             };
  221 | 
  222 |             const initialLevel = await getFirstRowLevel();
  223 |             await levelTh.click();
  224 |             await this.page.waitForTimeout(1000);
  225 |             const afterLevel = await getFirstRowLevel();
  226 | 
  227 |             // Toggle to opposite direction
  228 |             await levelTh.click();
  229 |             await this.page.waitForTimeout(1000);
  230 |             const toggledLevel = await getFirstRowLevel();
  231 | 
  232 |             expect(toggledLevel).toBeTruthy();
  233 |             expect([initialLevel, afterLevel, toggledLevel].some(lvl => /Organization|Organización|Entity|Entidad/i.test(lvl))).toBe(true);
  234 |         });
  235 |     }
  236 | 
  237 |     /**
  238 |      * Verifies that the Institutions view contains all expected columns and fields (XR-2302).
  239 |      */
  240 |     async verifyInstitutionsTableFields() {
  241 |         await test.step('Verify Institutions table contains all required fields', async () => {
  242 |             await expect(this.searchInput).toBeVisible({ timeout: 10000 });
  243 | 
  244 |             const headers = this.page.locator('table thead th');
  245 |             await expect(headers.filter({ hasText: /Name|Nombre/i })).toBeVisible({ timeout: 5000 });
  246 |             await expect(headers.filter({ hasText: /\bId\b/i })).toBeVisible({ timeout: 5000 });
```