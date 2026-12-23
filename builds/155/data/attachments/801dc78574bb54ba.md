# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/institutions/institutionsTests.spec.ts >> Institutions - Entities, Licenses & Signing Settings Tests >> The organisation or entity page shows the licenses tab @OVAC-5395 @regression
- Location: tests/institutions/institutionsTests.spec.ts:383:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('[role="tab"], button').filter({ hasText: /^LICENSES$|^LICENCIAS$/i }).first()
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('[role="tab"], button').filter({ hasText: /^LICENSES$|^LICENCIAS$/i }).first() with timeout 10000ms
  - waiting for locator('[role="tab"], button').filter({ hasText: /^LICENSES$|^LICENCIAS$/i }).first()

```

# Test source

```ts
  821  |     }
  822  | 
  823  |     /**
  824  |      * Bans an existing entity via the Entities list Ban action and verifies it is banned/removed from active list (OVAC-5261).
  825  |      */
  826  |     async banInstitutionAndVerify(name: string) {
  827  |         await test.step(`Ban entity "${name}" and verify it is removed from active list`, async () => {
  828  |             await this.searchInstitution(name);
  829  |             const row = this.page.locator('table tbody tr').filter({ hasText: name }).first();
  830  |             await row.waitFor({ state: 'visible', timeout: 10000 });
  831  | 
  832  |             const actionBtn = row.locator('td:last-child button, button:has(.ri-more-2-line), button:has(.ri-more-fill), button:has(.ri-more-2-fill), button:has-text("button")').last();
  833  |             await actionBtn.click();
  834  | 
  835  |             const banOption = this.page.getByRole('button', { name: /Ban|Bloquear/i })
  836  |                 .or(this.page.getByRole('menuitem', { name: /Ban|Bloquear/i }))
  837  |                 .first();
  838  |             await banOption.waitFor({ state: 'visible', timeout: 5000 });
  839  |             await banOption.click();
  840  | 
  841  |             const confirmDialog = this.page.locator('#modal, .MuiDialog-root, [role="dialog"]').filter({ hasText: /Ban|Bloquear|Accept|Aceptar/i }).first();
  842  |             await expect(confirmDialog).toBeVisible({ timeout: 10000 });
  843  |             const acceptBtn = confirmDialog.locator('#modal-button-accept, #alert-confirm-button-accept')
  844  |                 .or(confirmDialog.getByRole('button', { name: /^OK$|^Accept$|^Aceptar$|^Ban$|^Bloquear$/i }))
  845  |                 .last();
  846  |             // Wait until the ban is saved before searching the list again
  847  |             await this.runAndWaitForGraphQL(() => acceptBtn.click());
  848  |             await expect(confirmDialog).toBeHidden({ timeout: 15000 });
  849  | 
  850  |             // Verify banned entity no longer appears in the active Entities table
  851  |             await this.searchInstitution(name);
  852  |             await this.verifyInstitutionNotInTable(name);
  853  |         });
  854  |     }
  855  | 
  856  |     /**
  857  |      * Navigates to Customization -> Appearance and verifies the Translations section and title edit modal (OVAC-4912).
  858  |      */
  859  |     async verifyTranslationsSectionInAppearance(_companyId: number = envConfig.defaults.companyId) {
  860  |         await test.step(`Verify Translations section in Appearance tab for company #${_companyId}`, async () => {
  861  |             await this.openCompanySettingsSection(/Customization|Personalización/i, /^Appearance$|^Apariencia$/i);
  862  | 
  863  |             const translationsHeading = this.page.getByRole('heading', { name: /Translations|Traducciones/i })
  864  |                 .or(this.page.getByText(/Translations|Traducciones/i))
  865  |                 .first();
  866  |             await translationsHeading.scrollIntoViewIfNeeded();
  867  |             await expect(translationsHeading).toBeVisible({ timeout: 10000 });
  868  | 
  869  |             // Verify at least one translation row/item and Edit action opens title edit modal
  870  |             const transRow = this.page.locator('table tbody tr, [role="row"]').filter({ has: this.page.locator('button') }).first();
  871  |             await transRow.waitFor({ state: 'visible', timeout: 10000 });
  872  |             await transRow.locator('button').last().click();
  873  | 
  874  |             const editOption = this.page.getByRole('button', { name: /Edit|Editar/i })
  875  |                 .or(this.page.getByRole('menuitem', { name: /Edit|Editar/i }))
  876  |                 .first();
  877  |             await editOption.waitFor({ state: 'visible', timeout: 5000 });
  878  |             await editOption.click();
  879  | 
  880  |             const editDialog = this.page.locator('[role="dialog"], .MuiDrawer-root:visible').last();
  881  |             await expect(editDialog).toBeVisible({ timeout: 10000 });
  882  |             await expect(editDialog.locator('input, textarea').first()).toBeVisible({ timeout: 5000 });
  883  |             await this.page.keyboard.press('Escape');
  884  |         });
  885  |     }
  886  | 
  887  |     /**
  888  |      * Attempts to add a new entity without filling required fields and verifies validation errors (OVAC-5267).
  889  |      */
  890  |     async verifyAddEntityRequiredFieldsValidation(companyId: number = envConfig.defaults.companyId) {
  891  |         await test.step('Attempt to create entity with empty required fields and verify validation errors', async () => {
  892  |             await this.page.goto(resolveCompanyUrl(companyId, 'entities'), { waitUntil: 'networkidle' });
  893  |             await this.dismissToastOrModal();
  894  | 
  895  |             const fab = this.page.locator('button[aria-label="Actions"], .MuiFab-root, button:has(.ri-add-line)').first();
  896  |             await fab.waitFor({ state: 'visible', timeout: 10000 });
  897  |             await fab.click({ force: true });
  898  | 
  899  |             await this.page.waitForURL(/\/entities\/create/i, { timeout: 15000 });
  900  |             const saveBtn = this.page.getByRole('button', { name: /^Save$|^Guardar$|^Create$|^Crear$/i }).first();
  901  |             await saveBtn.waitFor({ state: 'visible', timeout: 10000 });
  902  |             await saveBtn.click({ force: true });
  903  | 
  904  |             const requiredErrors = this.page.locator('.MuiFormHelperText-root.Mui-error, .Mui-error, [class*="error"], [role="alert"]')
  905  |                 .filter({ hasText: /required|obligatorio|requerido/i });
  906  |             await expect(requiredErrors.first()).toBeVisible({ timeout: 10000 });
  907  |             expect(await requiredErrors.count()).toBeGreaterThanOrEqual(3);
  908  |             await expect(this.page).toHaveURL(/\/entities\/create/i);
  909  |         });
  910  |     }
  911  | 
  912  |     /**
  913  |      * Verifies Licenses tab is present on organization/entity edit page and loads licenses table (OVAC-5395).
  914  |      */
  915  |     async verifyLicensesTabVisible(companyId: number = envConfig.defaults.companyId) {
  916  |         await test.step(`Verify Licenses tab is visible and functional for entity #${companyId}`, async () => {
  917  |             await this.page.goto(resolveCompanyUrl(companyId, `entities/edit/${companyId}/general/settings`), { waitUntil: 'networkidle' });
  918  |             await this.dismissToastOrModal();
  919  | 
  920  |             const licensesTab = this.page.locator('[role="tab"], button').filter({ hasText: /^LICENSES$|^LICENCIAS$/i }).first();
> 921  |             await expect(licensesTab).toBeVisible({ timeout: 10000 });
       |                                       ^ Error: expect(locator).toBeVisible() failed
  922  |             await licensesTab.click();
  923  | 
  924  |             await expect(this.page).toHaveURL(/\/general\/licenses/i, { timeout: 10000 });
  925  |             await expect(this.page.getByText(/Show expired licenses|Mostrar licencias caducadas/i).first()).toBeVisible({ timeout: 10000 });
  926  |             await expect(this.page.locator('table thead').getByText(/Code|Código/i).first()).toBeVisible({ timeout: 10000 });
  927  |             await expect(this.page.locator('table tbody tr').first()).toBeVisible({ timeout: 10000 });
  928  |         });
  929  |     }
  930  | 
  931  |     /**
  932  |      * Enables/Disables a license via its 3-dots menu on the Licenses tab and verifies status across Enabled/Disabled filters before restoring original state (OVAC-5393).
  933  |      */
  934  |     async verifyToggleLicenseEnableDisable(companyId: number = envConfig.defaults.companyId) {
  935  |         await test.step(`Toggle license status (Disable -> Enable) for entity #${companyId}`, async () => {
  936  |             await this.page.goto(resolveCompanyUrl(companyId, `entities/edit/${companyId}/general/licenses`), { waitUntil: 'networkidle' });
  937  |             await this.dismissToastOrModal();
  938  | 
  939  |             const firstRow = this.page.locator('table tbody tr').first();
  940  |             await firstRow.waitFor({ state: 'visible', timeout: 15000 });
  941  |             const rowText = await firstRow.innerText();
  942  |             const licenseCode = rowText.match(/\d+-\d+/)?.[0];
  943  |             expect(licenseCode, 'Expected an active license code in the first table row').toBeTruthy();
  944  | 
  945  |             const targetRow = this.page.locator('table tbody tr').filter({ hasText: licenseCode! }).first();
  946  |             await expect(targetRow).toContainText(/Active|Activa/i, { timeout: 5000 });
  947  | 
  948  |             const clickLicenseAction = async (actionRegex: RegExp) => {
  949  |                 await targetRow.locator('button').last().click({ force: true });
  950  |                 const menuItem = this.page.locator('.MuiPopover-root, [role="menu"]').last()
  951  |                     .getByText(actionRegex)
  952  |                     .first();
  953  |                 await menuItem.waitFor({ state: 'visible', timeout: 5000 });
  954  |                 const confirmBtn = this.page.locator('#modal-button-accept, .MuiDialog-root button')
  955  |                     .filter({ hasText: /^Accept$|^Confirm$|^Disable$|^Enable$|^Aceptar$|^Desactivar$|^Activar$/i })
  956  |                     .last();
  957  |                 // The status change is saved by a mutation, either right away or after a confirmation dialog
  958  |                 await this.runAndWaitForGraphQL(async () => {
  959  |                     await menuItem.click({ force: true });
  960  |                     if (await confirmBtn.waitFor({ state: 'visible', timeout: 1500 }).then(() => true, () => false)) {
  961  |                         await confirmBtn.click({ force: true });
  962  |                     }
  963  |                 });
  964  |             };
  965  | 
  966  |             const selectStatusFilter = async (currentValueRegex: RegExp, targetOptionRegex: RegExp) => {
  967  |                 const combos = this.page.locator('input[role="combobox"]');
  968  |                 const count = await combos.count();
  969  |                 let clicked = false;
  970  |                 for (let i = 0; i < count; i++) {
  971  |                     const val = await combos.nth(i).inputValue().catch(() => '');
  972  |                     if (currentValueRegex.test(val)) {
  973  |                         await combos.nth(i).click({ force: true });
  974  |                         clicked = true;
  975  |                         break;
  976  |                     }
  977  |                 }
  978  |                 expect(clicked, `Expected status filter combobox matching ${currentValueRegex}`).toBeTruthy();
  979  |                 const opt = this.page.locator('[role="listbox"] [role="option"], [role="option"], .MuiPopover-root div, .MuiPopover-root li')
  980  |                     .filter({ hasText: targetOptionRegex })
  981  |                     .first();
  982  |                 await opt.waitFor({ state: 'visible', timeout: 5000 });
  983  |                 await opt.click({ force: true });
  984  |                 // The list closes and the table reloads with the new filter
  985  |                 await expect(opt).toBeHidden({ timeout: 5000 });
  986  |                 await this.page.waitForLoadState('networkidle');
  987  |             };
  988  | 
  989  |             // 1. Disable the active license -> verify it disappears from Enabled and appears as Inactive under Disabled
  990  |             await clickLicenseAction(/^Disable$|^Desactivar$/i);
  991  |             await selectStatusFilter(/^Enabled$|^Activad/i, /^Disabled$|^Inactive$|^Desactivad/i);
  992  |             await expect(targetRow).toBeVisible({ timeout: 10000 });
  993  |             await expect(targetRow).toContainText(/Disabled|Inactive|Desactivada|Inactiva/i, { timeout: 10000 });
  994  | 
  995  |             // 2. Restore license -> click Enable under Disabled filter, switch back to Enabled and verify Active
  996  |             await clickLicenseAction(/^Enable$|^Activar$/i);
  997  |             await selectStatusFilter(/^Disabled$|^Inactive$|^Desactivad/i, /^Enabled$|^Active$|^Activad/i);
  998  |             await expect(targetRow).toBeVisible({ timeout: 10000 });
  999  |             await expect(targetRow).toContainText(/Active|Activa/i, { timeout: 10000 });
  1000 |         });
  1001 |     }
  1002 | 
  1003 |     /**
  1004 |      * Verifies the "Name" column on the Institutions (Entities) page sorts rows ascending and descending (OVAC-5028).
  1005 |      */
  1006 |     async verifyEntitiesNameColumnSortable(companyId: number = envConfig.defaults.companyId) {
  1007 |         await test.step(`Verify Entities Name column sorting for entity #${companyId}`, async () => {
  1008 |             await this.page.goto(resolveCompanyUrl(companyId, 'entities'), { waitUntil: 'networkidle' });
  1009 |             await this.dismissToastOrModal();
  1010 | 
  1011 |             const nameCells = this.page.locator('table tbody tr td:first-child');
  1012 |             await nameCells.first().waitFor({ state: 'visible', timeout: 15000 });
  1013 |             const rowCount = await nameCells.count();
  1014 |             expect(rowCount).toBeGreaterThanOrEqual(2);
  1015 | 
  1016 |             const initialNames = (await nameCells.allInnerTexts()).map(s => s.trim());
  1017 |             const nameHeader = this.page.locator('table thead th').first().locator('span, button, [role="button"], div').first();
  1018 | 
  1019 |             await nameHeader.click({ force: true });
  1020 |             await expect.poll(
  1021 |                 async () => (await nameCells.allInnerTexts()).map(s => s.trim()).join('|'),
```