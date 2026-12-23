# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/institutions/institutionsTests.spec.ts >> Institutions - Table Columns & Administration Tests >> On the Institutions page, the administrator can define the minimum advance time for the organization/entity @XR-2697 @regression
- Location: tests/institutions/institutionsTests.spec.ts:110:7

# Error details

```
TimeoutError: locator.waitFor: Timeout 5000ms exceeded.
Call log:
  - waiting for locator('table tbody tr').filter({ hasText: /QA DEV|Grupo Castelar/i }).first().locator('td:last-child button, button:has(.ri-more-2-line), button:has(.ri-more-fill), button:has(.ri-more-2-fill), button[aria-label*="Botón" i]').first() to be visible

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
  222 |             };
  223 | 
  224 |             // Sorting reloads the rows from the server: wait for the corporationCompanies query each time
  225 |             const initialLevel = await getFirstRowLevel();
  226 |             await this.runAndWaitForGraphQL(() => levelTh.click(), /corporationCompanies/);
  227 |             await expect(this.page.locator('table tbody tr').first()).toBeVisible({ timeout: 10000 });
  228 |             const afterLevel = await getFirstRowLevel();
  229 | 
  230 |             // Toggle to opposite direction
  231 |             await this.runAndWaitForGraphQL(() => levelTh.click(), /corporationCompanies/);
  232 |             await expect(this.page.locator('table tbody tr').first()).toBeVisible({ timeout: 10000 });
  233 |             const toggledLevel = await getFirstRowLevel();
  234 | 
  235 |             expect(toggledLevel).toBeTruthy();
  236 |             expect([initialLevel, afterLevel, toggledLevel].some(lvl => /Organization|Organización|Entity|Entidad/i.test(lvl))).toBe(true);
  237 |         });
  238 |     }
  239 | 
  240 |     /**
  241 |      * Verifies that the Institutions view contains all expected columns and fields (XR-2302).
  242 |      */
  243 |     async verifyInstitutionsTableFields() {
  244 |         await test.step('Verify Institutions table contains all required fields', async () => {
  245 |             await expect(this.searchInput).toBeVisible({ timeout: 10000 });
  246 | 
  247 |             const headers = this.page.locator('table thead th');
  248 |             await expect(headers.filter({ hasText: /Name|Nombre/i })).toBeVisible({ timeout: 5000 });
  249 |             await expect(headers.filter({ hasText: /\bId\b/i })).toBeVisible({ timeout: 5000 });
  250 |             await expect(headers.filter({ hasText: /External ID|ID externo/i })).toBeVisible({ timeout: 5000 });
  251 |             await expect(headers.filter({ hasText: /Level|Nivel/i })).toBeVisible({ timeout: 5000 });
  252 | 
  253 |             // Wait for rows to load from network
  254 |             const firstRow = this.page.locator('table tbody tr').first();
  255 |             await firstRow.waitFor({ state: 'visible', timeout: 10000 });
  256 |             const rowCount = await this.page.locator('table tbody tr').count();
  257 |             expect(rowCount).toBeGreaterThan(0);
  258 |         });
  259 |     }
  260 | 
  261 |     /**
  262 |      * Observes header and verifies that External ID label is displayed properly in Institutions table (OVAC-4959).
  263 |      */
  264 |     async verifyExternalIdHeaderDisplayed() {
  265 |         await test.step('Observe header and verify External ID label is displayed properly in Institutions table', async () => {
  266 |             const externalIdHeader = this.page.locator('table thead th, .MuiTableHead-root th')
  267 |                 .filter({ hasText: /External ID|ID externo/i })
  268 |                 .first();
  269 |             await expect(externalIdHeader).toBeVisible({ timeout: 10000 });
  270 |         });
  271 |     }
  272 | 
  273 |     /**
  274 |      * Verifies that the Level column displays correct values (Entity / Organization) (XR-2303).
  275 |      */
  276 |     async verifyLevelColumnValues() {
  277 |         await test.step('Verify Level column displays correct values', async () => {
  278 |             // Wait for rows to load from network
  279 |             const firstRow = this.page.locator('table tbody tr').first();
  280 |             await firstRow.waitFor({ state: 'visible', timeout: 10000 });
  281 | 
  282 |             const levelCells = this.page.locator('table tbody tr td:nth-child(4)');
  283 |             const count = await levelCells.count();
  284 |             expect(count).toBeGreaterThan(0);
  285 | 
  286 |             const values: string[] = [];
  287 |             for (let i = 0; i < count; i++) {
  288 |                 const text = (await levelCells.nth(i).innerText()).trim();
  289 |                 values.push(text);
  290 |                 expect(text).toMatch(/^(Entity|Organization|Entidad|Organización)$/i);
  291 |             }
  292 | 
  293 |             expect(values.some(v => /Entity|Entidad/i.test(v))).toBe(true);
  294 |             expect(values.some(v => /Organization|Organización/i.test(v))).toBe(true);
  295 |         });
  296 |     }
  297 | 
  298 |     /**
  299 |      * Opens details/settings for a specific institution (XR-2697).
  300 |      */
  301 |     async openInstitutionDetails(name: string) {
  302 |         await test.step(`Open institution details for "${name}"`, async () => {
  303 |             const isQADev = /QA DEV/i.test(name);
  304 |             const searchPattern = isQADev ? /QA DEV|Grupo Castelar/i : new RegExp(name, 'i');
  305 |             let row = this.page.locator('table tbody tr').filter({ hasText: searchPattern }).first();
  306 |             if (!await row.isVisible({ timeout: 2000 }).catch(() => false)) {
  307 |                 await this.searchInstitution(isQADev ? 'Grupo Castelar' : name);
  308 |                 row = this.page.locator('table tbody tr').filter({ hasText: searchPattern }).first();
  309 |             }
  310 |             if (!await row.isVisible({ timeout: 2000 }).catch(() => false)) {
  311 |                 await this.searchInstitution(name);
  312 |                 row = this.page.locator('table tbody tr').filter({ hasText: searchPattern }).first();
  313 |             }
  314 |             if (isQADev && !await row.isVisible({ timeout: 2000 }).catch(() => false)) {
  315 |                 await this.openCompanySettingsSection();
  316 |                 return;
  317 |             }
  318 |             await row.waitFor({ state: 'visible', timeout: 10000 });
  319 | 
  320 |             // Click 3-dots menu button on row to access Edit option
  321 |             const threeDotsBtn = row.locator('td:last-child button, button:has(.ri-more-2-line), button:has(.ri-more-fill), button:has(.ri-more-2-fill), button[aria-label*="Botón" i]').first();
> 322 |             await threeDotsBtn.waitFor({ state: 'visible', timeout: 5000 });
      |                                ^ TimeoutError: locator.waitFor: Timeout 5000ms exceeded.
  323 |             await threeDotsBtn.click();
  324 | 
  325 |             // Click Edit button in row dropdown menu
  326 |             const editBtn = this.page.getByRole('button', { name: /Edit|Editar/i })
  327 |                 .or(this.page.locator('[role="menuitem"]:has-text("Edit"), button:has-text("Edit")'))
  328 |                 .first();
  329 |             await editBtn.waitFor({ state: 'visible', timeout: 5000 });
  330 |             await editBtn.click();
  331 | 
  332 |             await this.page.waitForURL(/\/(companies|entities)\/edit\/\d+/i, { timeout: 10000 });
  333 |         });
  334 |     }
  335 | 
  336 |     /**
  337 |      * Navigates to Administration -> Agenda tab (XR-2697).
  338 |      */
  339 |     async navigateToAdministrationAgenda() {
  340 |         await test.step('Navigate to Administration -> Agenda tab', async () => {
  341 |             const adminTab = this.page.getByRole('button', { name: /Administration|Administración/i }).first();
  342 |             await adminTab.waitFor({ state: 'visible', timeout: 10000 });
  343 |             await adminTab.click();
  344 |             // Administration opens one of its sub-tabs (usually /administration/configuration)
  345 |             await this.page.waitForURL(/\/administration(\/|$)/i, { timeout: 10000 });
  346 | 
  347 |             if (!this.page.url().includes('/administration/schedule')) {
  348 |                 const agendaTab = this.page.locator('button[role="tab"]:has-text("Agenda"), [role="tab"]:has-text("Agenda"), button:has-text("Agenda")').first();
  349 |                 await agendaTab.waitFor({ state: 'visible', timeout: 10000 });
  350 |                 await agendaTab.click();
  351 |             }
  352 |             await this.page.waitForURL(/\/administration\/schedule/i, { timeout: 10000 });
  353 |             await this.page.locator('table tbody tr').first().waitFor({ state: 'visible', timeout: 10000 });
  354 |         });
  355 |     }
  356 | 
  357 |     /**
  358 |      * Opens the edit drawer for the first available schedule period (XR-2697).
  359 |      */
  360 |     async openEditSchedulePeriod() {
  361 |         await test.step('Open edit schedule period drawer', async () => {
  362 |             const firstRow = this.page.locator('table tbody tr').first();
  363 |             await firstRow.waitFor({ state: 'visible', timeout: 10000 });
  364 |             const threeDotsBtn = firstRow.locator('td:last-child button, button:has(.ri-more-2-line), button:has(.ri-more-fill), button:has(.ri-more-2-fill), button[aria-label*="Botón" i]').first();
  365 |             await threeDotsBtn.click();
  366 | 
  367 |             const editOption = this.page.getByRole('button', { name: /Edit|Editar/i })
  368 |                 .or(this.page.locator('#schedule_edit_button, button:has-text("Edit"), [role="menuitem"]:has-text("Edit"), [role="button"]:has-text("Edit")'))
  369 |                 .first();
  370 |             await editOption.waitFor({ state: 'visible', timeout: 5000 });
  371 |             await editOption.click();
  372 |             await expect(this.page.locator('.MuiDrawer-root:visible, [role="dialog"]:visible').last()).toBeVisible({ timeout: 10000 });
  373 |         });
  374 |     }
  375 | 
  376 |     /**
  377 |      * Sets the Minimum notice (advance time) in the schedule period edit drawer (XR-2697).
  378 |      */
  379 |     async setMinimumAdvanceNotice(value: string | number) {
  380 |         await test.step(`Set minimum advance notice to ${value}`, async () => {
  381 |             const noticeInput = this.page.getByRole('spinbutton', { name: /Minimum notice|Antelación mínima/i })
  382 |                 .or(this.page.locator('input[name*="notice" i]'))
  383 |                 .or(this.page.locator('.MuiFormControl-root').filter({ hasText: /Minimum notice|Antelación mínima/i }).locator('input'))
  384 |                 .first();
  385 |             await noticeInput.waitFor({ state: 'visible', timeout: 10000 });
  386 |             await noticeInput.clear();
  387 |             await noticeInput.fill(value.toString());
  388 |         });
  389 |     }
  390 | 
  391 |     /**
  392 |      * Saves the schedule period adjustments (XR-2697).
  393 |      */
  394 |     async saveSchedulePeriod() {
  395 |         await test.step('Save schedule period adjustments', async () => {
  396 |             const saveBtn = this.page.getByRole('button', { name: /Save|Guardar/i })
  397 |                 .or(this.page.locator('#panel-confirm-button-accept, button:has-text("SAVE"), button:has-text("GUARDAR")'))
  398 |                 .first();
  399 |             await saveBtn.waitFor({ state: 'visible', timeout: 5000 });
  400 |             await this.runAndWaitForGraphQL(() => saveBtn.click());
  401 |             await this.dismissToastOrModal();
  402 |         });
  403 |     }
  404 | 
  405 |     private inputInFieldContainer(labelPattern: RegExp): Locator {
  406 |         return this.page
  407 |             .locator('.cbx-inputText-allContainer, .cbx-inputText-container, .MuiFormControl-root')
  408 |             .filter({ hasText: labelPattern })
  409 |             .locator('input')
  410 |             .first();
  411 |     }
  412 | 
  413 |     private async openCompanySettingsSection(topTabPattern?: RegExp, subTabPattern?: RegExp) {
  414 |         await this.dismissToastOrModal();
  415 |         if (!/\/entities\/edit\/\d+/i.test(this.page.url())) {
  416 |             const accountBtn = this.page.locator('#cbx-header-third-dropdown-user')
  417 |                 .or(this.page.getByRole('button', { name: 'Actions Button' }).first())
  418 |                 .first();
  419 |             await accountBtn.waitFor({ state: 'visible', timeout: 10000 });
  420 |             await accountBtn.click();
  421 |             const companyMenuItem = this.page.locator('#user-settings-edit-company');
  422 |             await companyMenuItem.waitFor({ state: 'visible', timeout: 5000 });
```