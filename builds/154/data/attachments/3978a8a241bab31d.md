# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/institutions/institutionsTests.spec.ts >> Institutions - Full Lifecycle Tests >> should create and delete an institution, then verify it no longer appears @regression
- Location: tests/institutions/institutionsTests.spec.ts:60:7

# Error details

```
Test timeout of 60000ms exceeded.
```

```
Error: locator.click: Test timeout of 60000ms exceeded.
Call log:
  - waiting for locator('#add-company-button, button:has(.ri-add-line), .MuiFab-root').or(getByRole('button', { name: /Actions|Acciones/i })).first()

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
          - /url: ""
          - button " Entities" [active] [ref=e49]:
            - generic [ref=e50]: 
            - generic [ref=e52]: Entities
        - link [ref=e54] [cursor=pointer]:
          - /url: /company/1112/users
          - button " Users" [ref=e55]:
            - generic [ref=e56]: 
            - generic [ref=e58]: Users
      - generic [ref=e60]:
        - img "CBX white Logo" [ref=e61]
        - generic [ref=e62]: © 2026 v8.8.5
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
        - generic [ref=e95]:
          - generic [ref=e97]:
            - generic [ref=e101]:
              - button "Search" [ref=e103] [cursor=pointer]:
                - generic [ref=e104]: 
              - textbox "Search by participant or record" [ref=e105]:
                - /placeholder: Search entity...
            - button "Help" [ref=e106] [cursor=pointer]:
              - generic [ref=e107]: 
          - generic [ref=e110]:
            - generic [ref=e112]:
              - table [ref=e113]:
                - rowgroup [ref=e114]:
                  - row [ref=e115]:
                    - columnheader "Name Name " [ref=e116]:
                      - generic [ref=e117]: Name
                      - button "Name " [ref=e118] [cursor=pointer]:
                        - generic [ref=e119]: Name
                        - generic [ref=e120]: 
                    - columnheader "Id Id " [ref=e122]:
                      - generic [ref=e123]: Id
                      - button "Id " [ref=e124] [cursor=pointer]:
                        - generic [ref=e125]: Id
                        - generic [ref=e126]: 
                    - columnheader "External ID External ID " [ref=e128]:
                      - generic [ref=e129]: External ID
                      - button "External ID " [ref=e130] [cursor=pointer]:
                        - generic [ref=e131]: External ID
                        - generic [ref=e132]: 
                    - columnheader "Level Level " [ref=e134]:
                      - generic [ref=e135]: Level
                      - button "Level " [ref=e136] [cursor=pointer]:
                        - generic [ref=e137]: Level
                        - generic [ref=e138]: 
                    - columnheader "Actions" [ref=e140]
                - rowgroup [ref=e142]:
                  - row [ref=e143] [cursor=pointer]:
                    - cell " 1" [ref=e144]:
                      - generic [ref=e145]:
                        - generic [ref=e146]: 
                        - generic [ref=e148]: "1"
                    - cell "2530" [ref=e150]
                    - cell [ref=e152]
                    - cell "Entity" [ref=e153]
                    - cell [ref=e154]:
                      - button "button" [ref=e155]:
                        - generic [ref=e156]: 
                  - row [ref=e158] [cursor=pointer]:
                    - cell "Catalan Entity" [ref=e159]
                    - cell "1633" [ref=e164]
                    - cell [ref=e166]
                    - cell "Entity" [ref=e167]
                    - cell [ref=e168]:
                      - button "button" [ref=e169]:
                        - generic [ref=e170]: 
                  - row [ref=e172] [cursor=pointer]:
                    - cell "Edin Dzeko" [ref=e173]
                    - cell "1545" [ref=e178]
                    - cell [ref=e180]
                    - cell "Entity" [ref=e181]
                    - cell [ref=e182]:
                      - button "button" [ref=e183]:
                        - generic [ref=e184]: 
                  - row [ref=e186] [cursor=pointer]:
                    - cell " Entity with no managment" [ref=e187]:
                      - generic [ref=e188]:
                        - generic [ref=e189]: 
                        - generic [ref=e191]: Entity with no managment
                    - cell "2669" [ref=e193]
                    - cell [ref=e195]
                    - cell "Entity" [ref=e196]
                    - cell [ref=e197]:
                      - button "button" [ref=e198]:
                        - generic [ref=e199]: 
                  - row [ref=e201] [cursor=pointer]:
                    - cell "FNMT" [ref=e202]
                    - cell "1520" [ref=e207]
                    - cell [ref=e209]
                    - cell "Entity" [ref=e210]
                    - cell [ref=e211]:
                      - button "button" [ref=e212]:
                        - generic [ref=e213]: 
                  - row [ref=e215]:
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=e216]
                    - cell "1112" [ref=e221]
                    - cell "GRP-CASTELAR-HQ" [ref=e223]
                    - cell "Organization" [ref=e225]
                    - cell [ref=e226]
                  - row [ref=e227] [cursor=pointer]:
                    - cell "Kratos" [ref=e228]
                    - cell "1367" [ref=e233]
                    - cell [ref=e235]
                    - cell "Entity" [ref=e236]
                    - cell [ref=e237]:
                      - button "button" [ref=e238]:
                        - generic [ref=e239]: 
                  - row [ref=e241] [cursor=pointer]:
                    - cell " new ent" [ref=e242]:
                      - generic [ref=e243]:
                        - generic [ref=e244]: 
                        - generic [ref=e246]: new ent
                    - cell "2558" [ref=e248]
                    - cell [ref=e250]
                    - cell "Entity" [ref=e251]
                    - cell [ref=e252]:
                      - button "button" [ref=e253]:
                        - generic [ref=e254]: 
                  - row [ref=e256] [cursor=pointer]:
                    - cell "Notaría y Servicios Jurídicos Castelar S.L." [ref=e257]
                    - cell "2471" [ref=e262]
                    - cell "NOT-MAD-2026-01" [ref=e264]
                    - cell "Entity" [ref=e266]
                    - cell [ref=e267]:
                      - button "button" [ref=e268]:
                        - generic [ref=e269]: 
                  - row [ref=e271] [cursor=pointer]:
                    - cell "Patribank Entity" [ref=e272]
                    - cell "2200" [ref=e277]
                    - cell [ref=e279]
                    - cell "Entity" [ref=e280]
                    - cell [ref=e281]:
                      - button "button" [ref=e282]:
                        - generic [ref=e283]: 
                  - row [ref=e285] [cursor=pointer]:
                    - cell "Plan de recuperación transformación y resiliencia Plan de recuperación transformación y resiliencia" [ref=e286]
                    - cell "1422" [ref=e291]
                    - cell [ref=e293]
                    - cell "Entity" [ref=e294]
                    - cell [ref=e295]:
                      - button "button" [ref=e296]:
                        - generic [ref=e297]: 
              - generic [ref=e299]: 1 - 11 of 11
            - generic [ref=e303]:
              - generic [ref=e304] [cursor=pointer]: Legal notice and Terms and conditions of use
              - generic [ref=e305] [cursor=pointer]: Privacy policy
        - generic [ref=e306]:
          - generic [ref=e307]:
            - generic [ref=e308] [cursor=pointer]: 
            - generic [ref=e310]: 0 selected
          - generic [ref=e313] [cursor=pointer]:
            - generic [ref=e315]: 
            - generic [ref=e316]: SELECT ALL
  - generic [ref=e317]:
    - generic [ref=e321]:
      - generic [ref=e322]: New version OVAC 8.8
      - generic [ref=e323]:
        - generic [ref=e324]: We have updated the app to the latest version to offer you a better experience. This update includes important improvements, error corrections and optimizations so that use will be easier and friendlier.
        - generic [ref=e325]: Review upgrades
    - button [ref=e331] [cursor=pointer]
```

# Test source

```ts
  1   | import envConfig from '../../global-env';
  2   | import * as path from 'path';
  3   | import { Page, Locator, expect, test } from '@playwright/test';
  4   | import { BasePage } from '../BasePage';
  5   | import { MESSAGES } from '../../utils/Constants';
  6   | import { resolveCompanyUrl } from '../../utils/UrlHelper';
  7   | 
  8   | export interface InstitutionData {
  9   |     name: string;
  10  |     cif: string;
  11  |     address: string;
  12  |     zipCode: string;
  13  |     city: string;
  14  | }
  15  | 
  16  | export class InstitutionsPage extends BasePage {
  17  |     readonly actionsButton: Locator;
  18  |     readonly businessNameInput: Locator;
  19  |     readonly cifInput: Locator;
  20  |     readonly addressInput: Locator;
  21  |     readonly zipCodeInput: Locator;
  22  |     readonly cityInput: Locator;
  23  |     readonly countryDropdown: Locator;
  24  |     readonly countryOptionAndorra: Locator;
  25  |     readonly languageDropdown: Locator;
  26  |     readonly languageOptionEnglish: Locator;
  27  |     readonly createButton: Locator;
  28  |     readonly successAlert: Locator;
  29  |     readonly searchInput: Locator;
  30  |     readonly tableBody: Locator;
  31  |     readonly deleteInstitutionButton: Locator;
  32  |     readonly deleteButton: Locator;
  33  |     readonly acceptButton: Locator;
  34  | 
  35  |     constructor(page: Page) {
  36  |         super(page);
  37  |         this.actionsButton = page.locator('#add-company-button, button:has(.ri-add-line), .MuiFab-root').or(page.getByRole('button', { name: /Actions|Acciones/i })).first();
  38  |         this.businessNameInput = page.locator('#business-name');
  39  |         this.cifInput = page.locator('#addSociedadCIF');
  40  |         this.addressInput = page.locator('#addSociedadDireccion');
  41  |         this.zipCodeInput = page.locator('#addSociedadCP');
  42  |         this.cityInput = page.locator('#addSociedadLocalidad');
  43  |         this.countryDropdown = page.getByText('SpainCountry');
  44  |         this.countryOptionAndorra = page.getByText('Andorra');
  45  |         this.languageDropdown = page.getByRole('combobox', { name: /Main language|Idioma principal/i })
  46  |             .or(page.locator('#mui-component-select-idLanguage, [aria-labelledby*="idLanguage" i]'))
  47  |             .or(page.locator('.MuiFormControl-root').filter({ hasText: /Main language|Idioma principal/i }))
  48  |             .or(page.getByText(/EspañolMain language|EspañolIdioma principal/i))
  49  |             .first();
  50  |         this.languageOptionEnglish = page.getByRole('option', { name: 'English' })
  51  |             .or(page.getByRole('listbox').getByText('English'))
  52  |             .or(page.locator('[role="option"]').filter({ hasText: 'English' }))
  53  |             .first();
  54  |         this.createButton = page.getByRole('button', { name: ' Create' });
  55  |         this.successAlert = page.locator('[role="status"], [role="alert"], .Toastify__toast').first();
  56  |         this.searchInput = page.getByRole('textbox', { name: /Search entity|Search institution|Buscar/i })
  57  |             .or(page.locator('input[placeholder*="Search" i]'))
  58  |             .or(page.locator('input[placeholder*="Buscar" i]'))
  59  |             .first();
  60  |         this.tableBody = page.locator('tbody');
  61  |         this.deleteInstitutionButton = page.getByRole('button', { name: '' });
  62  |         this.deleteButton = page.getByRole('button', { name: ' Delete' });
  63  |         this.acceptButton = page.getByRole('button', { name: 'Accept' });
  64  |     }
  65  | 
  66  |     async openCreateInstitutionForm() {
  67  |         await test.step('Open create institution form', async () => {
> 68  |             await this.actionsButton.click();
      |                                      ^ Error: locator.click: Test timeout of 60000ms exceeded.
  69  |         });
  70  |     }
  71  | 
  72  |     async fillInstitutionDetails(data: InstitutionData) {
  73  |         await test.step(`Fill institution details: ${data.name}`, async () => {
  74  |             await this.businessNameInput.fill(data.name);
  75  |             await this.cifInput.fill(data.cif);
  76  |             await this.addressInput.fill(data.address);
  77  |             await this.zipCodeInput.fill(data.zipCode);
  78  | 
  79  |             await this.countryDropdown.click();
  80  |             await this.countryOptionAndorra.click();
  81  | 
  82  |             await this.cityInput.fill(data.city);
  83  | 
  84  |             await this.dismissToastOrModal();
  85  |             await this.languageDropdown.click();
  86  |             await this.languageOptionEnglish.click();
  87  |         });
  88  |     }
  89  | 
  90  |     async submitCreateForm() {
  91  |         await test.step('Submit create form', async () => {
  92  |             await this.createButton.click();
  93  |         });
  94  |     }
  95  | 
  96  |     async verifySuccessAlert() {
  97  |         await test.step('Verify institution created success alert', async () => {
  98  |             await expect(this.successAlert).toContainText(MESSAGES.INSTITUTION_CREATED);
  99  |         });
  100 |     }
  101 | 
  102 |     async searchInstitution(name: string) {
  103 |         await test.step(`Search for institution: ${name}`, async () => {
  104 |             await this.navigateToInstitutions();
  105 |             await this.searchInput.click();
  106 |             await this.searchInput.fill(name);
  107 |         });
  108 |     }
  109 | 
  110 |     async verifyInstitutionInTable(name: string) {
  111 |         await test.step(`Verify institution "${name}" appears in table`, async () => {
  112 |             await expect(this.tableBody).toContainText(name);
  113 |         });
  114 |     }
  115 | 
  116 |     async createInstitution(data: InstitutionData) {
  117 |         await test.step(`Create institution: ${data.name}`, async () => {
  118 |             await this.openCreateInstitutionForm();
  119 |             await this.fillInstitutionDetails(data);
  120 |             await this.submitCreateForm();
  121 |         });
  122 |     }
  123 | 
  124 |     async deleteInstitution(name: string) {
  125 |         await test.step(`Delete institution: ${name}`, async () => {
  126 |             await this.navigateToInstitutions();
  127 |             await this.searchInput.click();
  128 |             await this.searchInput.fill(name);
  129 |             const targetRow = this.page.locator('tbody tr').filter({ hasText: name }).first();
  130 |             await targetRow.waitFor({ state: 'visible', timeout: 10000 });
  131 |             await targetRow.locator('td:last-child button, button:has(.ri-more-2-line), button:has(.ri-more-fill), button:has(.ri-more-2-fill), button[aria-label*="Actions" i]').first().click();
  132 |             const deleteOption = this.page.getByRole('button', { name: /Delete|Eliminar/i }).first();
  133 |             await deleteOption.waitFor({ state: 'visible', timeout: 5000 });
  134 |             await deleteOption.click();
  135 |             const acceptBtn = this.page.locator('#panel-confirm-button-accept, #modal-button-accept')
  136 |                 .or(this.page.getByRole('dialog').getByRole('button', { name: /Accept|Delete|Aceptar|Eliminar/i }))
  137 |                 .first();
  138 |             await acceptBtn.waitFor({ state: 'visible', timeout: 5000 });
  139 |             await acceptBtn.click();
  140 |         });
  141 |     }
  142 | 
  143 |     async verifyDeleteSuccessAlert() {
  144 |         await test.step('Verify institution deleted success alert', async () => {
  145 |             await expect(this.successAlert).toContainText(MESSAGES.INSTITUTION_DELETED);
  146 |         });
  147 |     }
  148 | 
  149 |     async verifyNoSearchResults() {
  150 |         await test.step('Verify no institution search results', async () => {
  151 |             // Retries until the (debounced) search has re-rendered the table
  152 |             await expect(this.tableBody).not.toContainText(/Automation Institution/i, { timeout: 10000 });
  153 |         });
  154 |     }
  155 | 
  156 |     async verifyInstitutionNotInTable(name: string) {
  157 |         await test.step(`Verify institution "${name}" is NOT in the table`, async () => {
  158 |             // Retries until the (debounced) search has re-rendered the table
  159 |             await expect(this.tableBody).not.toContainText(name, { timeout: 10000 });
  160 |         });
  161 |     }
  162 | 
  163 |     /**
  164 |      * Verifies that the Organization icon differs from the Entity icon (XR-2299).
  165 |      */
  166 |     async verifyOrganizationAndEntityIconsDiffer() {
  167 |         await test.step('Verify Organization icon is different from Entity icon', async () => {
  168 |             const orgRow = this.page.locator('table tbody tr').filter({ hasText: /Organization|Organización/i }).first();
```