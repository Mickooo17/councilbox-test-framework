# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/users/usersTests.spec.ts >> Users - Search Tests >> Admin is able to use search engine to find users by user surname @XR-625 @regression
- Location: tests/users/usersTests.spec.ts:152:7

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('[role="status"], [role="alert"], .Toastify__toast').first()
Expected substring: "User successfully deleted"
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toContainText" locator('[role="status"], [role="alert"], .Toastify__toast').first() with timeout 10000ms
  - waiting for locator('[role="status"], [role="alert"], .Toastify__toast').first()
    13 × locator resolved to <div role="status" aria-live="polite" class="cbx-toast cbx-toast-success cbx-toast-right cbx-toast-visible ">…</div>
       - unexpected value "User successfully created"
    - locator resolved to <div role="status" aria-live="polite" class="cbx-toast cbx-toast-success cbx-toast-right  cbx-toast-leaving">…</div>
    - unexpected value "User successfully created"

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
- combobox "Entities": All entities
- text: Entities
- button "Open options"
- button "Botón": 
- text: All
- combobox "Roles": All
- text: Roles All
- combobox "Activity": All
- text: Activity
- button "Botón": 
- button "Export"
- button "Search": 
- textbox "Search by participant or record":
  - /placeholder: Search users
  - text: AUTO_SURNAME_420739
- button "Calendar view": 
- button "Help": 
- text: There are no results for your search. Please, check your selection and try again.
- button "Floating action button": 
- text: Legal notice and Terms and conditions of use Privacy policy There are currently no users for the selected institution
- button "Add"
- text: Legal notice and Terms and conditions of use Privacy policy  0 selected
- img
- text: New version OVAC 8.8 We have updated the app to the latest version to offer you a better experience. This update includes important improvements, error corrections and optimizations so that use will be easier and friendlier. Review upgrades
- button
```

# Test source

```ts
  162 |                 .filter({ hasText: new RegExp(`^${role}$`, 'i') }).first();
  163 |             await roleOption.waitFor({ state: 'visible', timeout: 5000 });
  164 |             await roleOption.click();
  165 |             await this.page.waitForTimeout(500);
  166 |         });
  167 |     }
  168 | 
  169 |     async assignInstitutionInStep2(institutionName?: string) {
  170 |         await test.step(`Assign institution in step 2: ${institutionName || 'first available'}`, async () => {
  171 |             await this.addButton.waitFor({ state: 'visible', timeout: 10000 });
  172 |             const entitiesTable = this.page.locator('table').filter({ hasText: /Assignment|Asignación/i })
  173 |                 .or(this.page.locator('.cbx-drawerPanel-container table'))
  174 |                 .first();
  175 |             await entitiesTable.waitFor({ state: 'visible', timeout: 10000 });
  176 | 
  177 |             let row = entitiesTable.locator('tbody tr').first();
  178 |             if (institutionName) {
  179 |                 const searchInput = this.page.locator('input[placeholder*="Search entity" i], input[placeholder*="Buscar" i]').first();
  180 |                 if (await searchInput.isVisible({ timeout: 2000 }).catch(() => false)) {
  181 |                     await searchInput.fill(institutionName);
  182 |                     await this.page.waitForTimeout(500);
  183 |                 }
  184 |                 const matchedRow = entitiesTable.locator('tbody tr').filter({ hasText: new RegExp(institutionName, 'i') }).first();
  185 |                 if (await matchedRow.isVisible({ timeout: 3000 }).catch(() => false)) {
  186 |                     row = matchedRow;
  187 |                 }
  188 |             }
  189 | 
  190 |             const toggle = row.locator('input[type="checkbox"], input[role="switch"], .cbx-switch').first();
  191 |             if (await toggle.isVisible({ timeout: 3000 }).catch(() => false)) {
  192 |                 await toggle.click({ force: true });
  193 |                 await this.page.waitForTimeout(1000);
  194 |             }
  195 |         });
  196 |     }
  197 | 
  198 |     private get toastAlert(): Locator {
  199 |         return this.page.locator('[role="status"], [role="alert"], .Toastify__toast').first();
  200 |     }
  201 | 
  202 |     async submitUserForm() {
  203 |         await test.step('Submit user form (Continue → Add)', async () => {
  204 |             const popover = this.page.locator('.MuiPopover-root, .MuiMenu-root, .cbx-selectInput-backdrop');
  205 |             if (await popover.first().isVisible({ timeout: 500 }).catch(() => false)) {
  206 |                 await this.page.keyboard.press('Escape').catch(() => {});
  207 |                 await popover.first().waitFor({ state: 'hidden', timeout: 3000 }).catch(() => {});
  208 |             }
  209 |             await this.page.waitForTimeout(300);
  210 | 
  211 |             await this.continueButton.waitFor({ state: 'visible', timeout: 10000 });
  212 |             await this.continueButton.click();
  213 | 
  214 |             // Wait for step 2 to appear
  215 |             await this.addButton.waitFor({ state: 'visible', timeout: 10000 });
  216 |             await this.addButton.click();
  217 |         });
  218 |     }
  219 | 
  220 |     async verifyUserCreatedAlert() {
  221 |         await test.step('Verify user created success alert', async () => {
  222 |             await expect(this.toastAlert).toContainText(MESSAGES.USER_CREATED, { timeout: 10000 });
  223 |         });
  224 |     }
  225 | 
  226 |     async searchUser(searchTerm: string) {
  227 |         await test.step(`Search for user: ${searchTerm}`, async () => {
  228 |             await this.searchInput.fill(searchTerm);
  229 |             await this.page.waitForTimeout(1000);
  230 |         });
  231 |     }
  232 | 
  233 |     async verifyUserInTable(fullName: string) {
  234 |         await test.step(`Verify user ${fullName} is in the table`, async () => {
  235 |             await expect(this.page.locator('tbody')).toContainText(fullName, { timeout: 10000 });
  236 |         });
  237 |     }
  238 | 
  239 |     /**
  240 |      * Deletes a specific user from the Users table via the row action menu.
  241 |      * Requires `identifier` (full name or email) so an unfiltered table can never
  242 |      * accidentally delete the wrong row.
  243 |      */
  244 |     async deleteUser(identifier: string) {
  245 |         if (!identifier || !identifier.trim()) {
  246 |             throw new Error('[UsersPage.deleteUser] identifier is required to avoid deleting the wrong user.');
  247 |         }
  248 |         await test.step(`Delete user "${identifier}"`, async () => {
  249 |             const row = this.page.locator('table tbody tr').filter({ hasText: identifier }).first();
  250 |             await row.waitFor({ state: 'visible', timeout: 10000 });
  251 |             const actionBtn = row.locator('td:last-child button, button:has(.ri-more-2-line), button:has(.ri-more-fill), button:has(.ri-more-2-fill)').first();
  252 |             await actionBtn.waitFor({ state: 'visible', timeout: 5000 });
  253 |             await actionBtn.click();
  254 |             await this.page.getByRole('button', { name: /Delete|Eliminar/i }).click();
  255 |             await expect(this.page.locator('#modal')).toContainText(MESSAGES.USER_DELETE_CONFIRMATION);
  256 |             await this.page.getByRole('button', { name: /Delete|Eliminar/i }).click();
  257 |         });
  258 |     }
  259 | 
  260 |     async verifyUserDeletedAlert() {
  261 |         await test.step('Verify user deleted success alert', async () => {
> 262 |             await expect(this.toastAlert).toContainText(MESSAGES.USER_DELETED, { timeout: 10000 });
      |                                           ^ Error: expect(locator).toContainText(expected) failed
  263 |         });
  264 |     }
  265 | 
  266 |     async openEditUserForm() {
  267 |         await test.step('Open user edit form', async () => {
  268 |             const row = this.page.locator('table tbody tr').first();
  269 |             await row.waitFor({ state: 'visible', timeout: 10000 });
  270 |             const actionBtn = row.locator('td:last-child button, button:has(.ri-more-2-line), button:has(.ri-more-fill), button:has(.ri-more-2-fill)').first();
  271 |             await actionBtn.waitFor({ state: 'visible', timeout: 5000 });
  272 |             await actionBtn.click();
  273 |             await this.page.getByRole('button', { name: /Edit|Editar/i }).click();
  274 |             await this.nameInput.waitFor({ state: 'visible', timeout: 10000 });
  275 |         });
  276 |     }
  277 | 
  278 |     async selectLanguageInEditForm(language: string) {
  279 |         await test.step(`Select language in edit form: ${language}`, async () => {
  280 |             const langContainer = this.page.getByRole('combobox', { name: /Language|Idioma/i })
  281 |                 .or(this.languageInput)
  282 |                 .or(this.page.locator('.cbx-inputText-renderValue-container').filter({ hasText: /Language|Idioma/i }))
  283 |                 .first();
  284 |             await langContainer.click();
  285 |             await this.page.waitForTimeout(400);
  286 | 
  287 |             let pattern = language;
  288 |             if (/catala/i.test(language)) pattern = 'Català|Catala';
  289 |             if (/espanol/i.test(language)) pattern = 'Español|Espanol';
  290 |             if (/valencia/i.test(language)) pattern = 'Valencià|Valencia';
  291 |             if (/english/i.test(language)) pattern = 'English';
  292 |             if (/italiano/i.test(language)) pattern = 'Italiano';
  293 | 
  294 |             const option = this.page.getByRole('option', { name: new RegExp(`^(${pattern})$`, 'i') })
  295 |                 .or(this.page.getByRole('menuitem', { name: new RegExp(`^(${pattern})$`, 'i') }))
  296 |                 .or(this.page.locator('.MuiMenuItem-root, [role="option"]').filter({ hasText: new RegExp(`^(${pattern})$`, 'i') }))
  297 |                 .first();
  298 |             await option.click();
  299 |             await this.page.waitForTimeout(300);
  300 |         });
  301 |     }
  302 | 
  303 |     async saveUserEditForm() {
  304 |         await test.step('Save user edit form', async () => {
  305 |             await this.page.waitForTimeout(400);
  306 |             const saveButton = this.page.getByRole('button', { name: /Save|Guardar/i });
  307 |             await saveButton.click();
  308 |         });
  309 |     }
  310 | 
  311 |     async verifyEmailIsDisabled(expectedEmail?: string) {
  312 |         await test.step('Verify email input is disabled/read-only in edit form', async () => {
  313 |             await expect(this.emailInput).toBeDisabled({ timeout: 5000 });
  314 |             if (expectedEmail) {
  315 |                 await expect(this.emailInput).toHaveValue(expectedEmail);
  316 |             }
  317 |         });
  318 |     }
  319 | 
  320 |     async verifyLanguageInEditForm(expectedLanguage: string) {
  321 |         await test.step(`Verify language in edit form is: ${expectedLanguage}`, async () => {
  322 |             let pattern = expectedLanguage;
  323 |             if (/catala/i.test(expectedLanguage)) pattern = 'Català|Catala';
  324 |             if (/espanol/i.test(expectedLanguage)) pattern = 'Español|Espanol';
  325 |             if (/valencia/i.test(expectedLanguage)) pattern = 'Valencià|Valencia';
  326 |             if (/english/i.test(expectedLanguage)) pattern = 'English';
  327 |             if (/italiano/i.test(expectedLanguage)) pattern = 'Italiano';
  328 | 
  329 |             const langInput = this.page.getByRole('combobox', { name: /Language|Idioma/i })
  330 |                 .or(this.languageInput)
  331 |                 .or(this.page.locator('.cbx-inputText-renderValue-container').filter({ hasText: /Language|Idioma/i }).locator('input'))
  332 |                 .first();
  333 |             await expect(langInput).toHaveValue(new RegExp(`^(${pattern})$`, 'i'), { timeout: 5000 });
  334 |         });
  335 |     }
  336 | 
  337 |     async verifyPhoneInEditForm(expectedPhone: string) {
  338 |         await test.step(`Verify phone in edit form contains: ${expectedPhone}`, async () => {
  339 |             await expect(this.phoneInput).toHaveValue(expectedPhone, { timeout: 5000 });
  340 |         });
  341 |     }
  342 | 
  343 |     async editUser(newData: Partial<UserData>) {
  344 |         await test.step(`Edit user with new data`, async () => {
  345 |             // Click the actions menu (Icon Button) on the first user row
  346 |             await this.openEditUserForm();
  347 | 
  348 |             // Fill only the fields that are provided
  349 |             if (newData.name) {
  350 |                 await this.nameInput.clear();
  351 |                 await this.nameInput.fill(newData.name);
  352 |             }
  353 |             if (newData.surname) {
  354 |                 await this.surnameInput.clear();
  355 |                 await this.surnameInput.fill(newData.surname);
  356 |             }
  357 |             if (newData.phone) {
  358 |                 await this.phoneInput.clear();
  359 |                 await this.phoneInput.fill(newData.phone);
  360 |                 await this.phoneInput.blur();
  361 |             } else if (newData.surname) {
  362 |                 await this.surnameInput.blur();
```