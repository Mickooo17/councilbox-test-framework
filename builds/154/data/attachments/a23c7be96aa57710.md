# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/institutions/institutionsTests.spec.ts >> Institutions - Entities, Licenses & Signing Settings Tests >> User is not able to Add entity without populating required fields - Entities section @OVAC-5267 @regression
- Location: tests/institutions/institutionsTests.spec.ts:379:7

# Error details

```
TimeoutError: locator.waitFor: Timeout 10000ms exceeded.
Call log:
  - waiting for locator('button[aria-label="Actions"], .MuiFab-root, button:has(.ri-add-line)').first() to be visible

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
          - /url: ""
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
        - generic [ref=f5e62]: © 2026 v8.8.5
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
        - generic [ref=f5e95]:
          - generic [ref=f5e97]:
            - generic [ref=f5e101]:
              - button "Search" [ref=f5e103] [cursor=pointer]:
                - generic [ref=f5e104]: 
              - textbox "Search by participant or record" [ref=f5e105]:
                - /placeholder: Search entity...
            - button "Help" [ref=f5e106] [cursor=pointer]:
              - generic [ref=f5e107]: 
          - generic [ref=f5e110]:
            - generic [ref=f5e112]:
              - table [ref=f5e113]:
                - rowgroup [ref=f5e114]:
                  - row [ref=f5e115]:
                    - columnheader "Name Name " [ref=f5e116]:
                      - generic [ref=f5e117]: Name
                      - button "Name " [ref=f5e118] [cursor=pointer]:
                        - generic [ref=f5e119]: Name
                        - generic [ref=f5e120]: 
                    - columnheader "Id Id " [ref=f5e122]:
                      - generic [ref=f5e123]: Id
                      - button "Id " [ref=f5e124] [cursor=pointer]:
                        - generic [ref=f5e125]: Id
                        - generic [ref=f5e126]: 
                    - columnheader "External ID External ID " [ref=f5e128]:
                      - generic [ref=f5e129]: External ID
                      - button "External ID " [ref=f5e130] [cursor=pointer]:
                        - generic [ref=f5e131]: External ID
                        - generic [ref=f5e132]: 
                    - columnheader "Level Level " [ref=f5e134]:
                      - generic [ref=f5e135]: Level
                      - button "Level " [ref=f5e136] [cursor=pointer]:
                        - generic [ref=f5e137]: Level
                        - generic [ref=f5e138]: 
                    - columnheader "Actions" [ref=f5e140]
                - rowgroup [ref=f5e142]:
                  - row [ref=f5e143] [cursor=pointer]:
                    - cell " 1" [ref=f5e144]:
                      - generic [ref=f5e145]:
                        - generic [ref=f5e146]: 
                        - generic [ref=f5e148]: "1"
                    - cell "2530" [ref=f5e150]
                    - cell [ref=f5e152]
                    - cell "Entity" [ref=f5e153]
                    - cell [ref=f5e154]:
                      - button "button" [ref=f5e155]:
                        - generic [ref=f5e156]: 
                  - row [ref=f5e158] [cursor=pointer]:
                    - cell "Catalan Entity" [ref=f5e159]
                    - cell "1633" [ref=f5e164]
                    - cell [ref=f5e166]
                    - cell "Entity" [ref=f5e167]
                    - cell [ref=f5e168]:
                      - button "button" [ref=f5e169]:
                        - generic [ref=f5e170]: 
                  - row [ref=f5e172] [cursor=pointer]:
                    - cell "Edin Dzeko" [ref=f5e173]
                    - cell "1545" [ref=f5e178]
                    - cell [ref=f5e180]
                    - cell "Entity" [ref=f5e181]
                    - cell [ref=f5e182]:
                      - button "button" [ref=f5e183]:
                        - generic [ref=f5e184]: 
                  - row [ref=f5e186] [cursor=pointer]:
                    - cell " Entity with no managment" [ref=f5e187]:
                      - generic [ref=f5e188]:
                        - generic [ref=f5e189]: 
                        - generic [ref=f5e191]: Entity with no managment
                    - cell "2669" [ref=f5e193]
                    - cell [ref=f5e195]
                    - cell "Entity" [ref=f5e196]
                    - cell [ref=f5e197]:
                      - button "button" [ref=f5e198]:
                        - generic [ref=f5e199]: 
                  - row [ref=f5e201] [cursor=pointer]:
                    - cell "FNMT" [ref=f5e202]
                    - cell "1520" [ref=f5e207]
                    - cell [ref=f5e209]
                    - cell "Entity" [ref=f5e210]
                    - cell [ref=f5e211]:
                      - button "button" [ref=f5e212]:
                        - generic [ref=f5e213]: 
                  - row [ref=f5e215]:
                    - cell "Grupo Castelar Servicios Legales y Financieros S.A" [ref=f5e216]
                    - cell "1112" [ref=f5e221]
                    - cell "GRP-CASTELAR-HQ" [ref=f5e223]
                    - cell "Organization" [ref=f5e225]
                    - cell [ref=f5e226]
                  - row [ref=f5e227] [cursor=pointer]:
                    - cell "Kratos" [ref=f5e228]
                    - cell "1367" [ref=f5e233]
                    - cell [ref=f5e235]
                    - cell "Entity" [ref=f5e236]
                    - cell [ref=f5e237]:
                      - button "button" [ref=f5e238]:
                        - generic [ref=f5e239]: 
                  - row [ref=f5e241] [cursor=pointer]:
                    - cell " new ent" [ref=f5e242]:
                      - generic [ref=f5e243]:
                        - generic [ref=f5e244]: 
                        - generic [ref=f5e246]: new ent
                    - cell "2558" [ref=f5e248]
                    - cell [ref=f5e250]
                    - cell "Entity" [ref=f5e251]
                    - cell [ref=f5e252]:
                      - button "button" [ref=f5e253]:
                        - generic [ref=f5e254]: 
                  - row [ref=f5e256] [cursor=pointer]:
                    - cell "Notaría y Servicios Jurídicos Castelar S.L." [ref=f5e257]
                    - cell "2471" [ref=f5e262]
                    - cell "NOT-MAD-2026-01" [ref=f5e264]
                    - cell "Entity" [ref=f5e266]
                    - cell [ref=f5e267]:
                      - button "button" [ref=f5e268]:
                        - generic [ref=f5e269]: 
                  - row [ref=f5e271] [cursor=pointer]:
                    - cell "Patribank Entity" [ref=f5e272]
                    - cell "2200" [ref=f5e277]
                    - cell [ref=f5e279]
                    - cell "Entity" [ref=f5e280]
                    - cell [ref=f5e281]:
                      - button "button" [ref=f5e282]:
                        - generic [ref=f5e283]: 
                  - row [ref=f5e285] [cursor=pointer]:
                    - cell "Plan de recuperación transformación y resiliencia Plan de recuperación transformación y resiliencia" [ref=f5e286]
                    - cell "1422" [ref=f5e291]
                    - cell [ref=f5e293]
                    - cell "Entity" [ref=f5e294]
                    - cell [ref=f5e295]:
                      - button "button" [ref=f5e296]:
                        - generic [ref=f5e297]: 
              - generic [ref=f5e299]: 1 - 11 of 11
            - generic [ref=f5e303]:
              - generic [ref=f5e304] [cursor=pointer]: Legal notice and Terms and conditions of use
              - generic [ref=f5e305] [cursor=pointer]: Privacy policy
        - generic [ref=f5e306]:
          - generic [ref=f5e307]:
            - generic [ref=f5e308] [cursor=pointer]: 
            - generic [ref=f5e310]: 0 selected
          - generic [ref=f5e313] [cursor=pointer]:
            - generic [ref=f5e315]: 
            - generic [ref=f5e316]: SELECT ALL
  - generic [ref=f5e317]:
    - generic [ref=f5e321]:
      - generic [ref=f5e322]: New version OVAC 8.8
      - generic [ref=f5e323]:
        - generic [ref=f5e324]: We have updated the app to the latest version to offer you a better experience. This update includes important improvements, error corrections and optimizations so that use will be easier and friendlier.
        - generic [ref=f5e325]: Review upgrades
    - button [ref=f5e331] [cursor=pointer]
```

# Test source

```ts
  796 |      */
  797 |     async editInstitutionAndVerify(currentName: string, updatedName: string) {
  798 |         await test.step(`Edit entity "${currentName}" to "${updatedName}"`, async () => {
  799 |             await this.searchInstitution(currentName);
  800 |             const row = this.page.locator('table tbody tr').filter({ hasText: currentName }).first();
  801 |             await row.waitFor({ state: 'visible', timeout: 10000 });
  802 | 
  803 |             const actionBtn = row.locator('td:last-child button, button:has(.ri-more-2-line), button:has(.ri-more-fill), button:has(.ri-more-2-fill)').first();
  804 |             await actionBtn.click();
  805 | 
  806 |             const editOption = this.page.getByRole('button', { name: /Edit|Editar/i })
  807 |                 .or(this.page.getByRole('menuitem', { name: /Edit|Editar/i }))
  808 |                 .first();
  809 |             await editOption.waitFor({ state: 'visible', timeout: 5000 });
  810 |             await editOption.click();
  811 |             await this.page.waitForURL(/\/(companies|entities)\/edit\/\d+/i, { timeout: 15000 });
  812 |             await this.dismissToastOrModal();
  813 | 
  814 |             await this.updateCompanyName(updatedName);
  815 |             await this.saveCompanySettings();
  816 |             await this.verifyCompanySettingsSavedAlert();
  817 | 
  818 |             await this.searchInstitution(updatedName);
  819 |             await this.verifyInstitutionInTable(updatedName);
  820 |         });
  821 |     }
  822 | 
  823 |     /**
  824 |      * Bans an existing entity via the Entities list Ban action and verifies it is banned/removed from active list (OVAC-5261).
  825 |      */
  826 |     async banInstitutionAndVerify(name: string) {
  827 |         await test.step(`Ban entity "${name}" and verify it is removed from active list`, async () => {
  828 |             await this.searchInstitution(name);
  829 |             const row = this.page.locator('table tbody tr').filter({ hasText: name }).first();
  830 |             await row.waitFor({ state: 'visible', timeout: 10000 });
  831 | 
  832 |             const actionBtn = row.locator('td:last-child button, button:has(.ri-more-2-line), button:has(.ri-more-fill), button:has(.ri-more-2-fill), button:has-text("button")').last();
  833 |             await actionBtn.click();
  834 | 
  835 |             const banOption = this.page.getByRole('button', { name: /Ban|Bloquear/i })
  836 |                 .or(this.page.getByRole('menuitem', { name: /Ban|Bloquear/i }))
  837 |                 .first();
  838 |             await banOption.waitFor({ state: 'visible', timeout: 5000 });
  839 |             await banOption.click();
  840 | 
  841 |             const confirmDialog = this.page.locator('#modal, .MuiDialog-root, [role="dialog"]').filter({ hasText: /Ban|Bloquear|Accept|Aceptar/i }).first();
  842 |             await expect(confirmDialog).toBeVisible({ timeout: 10000 });
  843 |             const acceptBtn = confirmDialog.locator('#modal-button-accept, #alert-confirm-button-accept')
  844 |                 .or(confirmDialog.getByRole('button', { name: /^OK$|^Accept$|^Aceptar$|^Ban$|^Bloquear$/i }))
  845 |                 .last();
  846 |             // Wait until the ban is saved before searching the list again
  847 |             await this.runAndWaitForGraphQL(() => acceptBtn.click());
  848 |             await expect(confirmDialog).toBeHidden({ timeout: 15000 });
  849 | 
  850 |             // Verify banned entity no longer appears in the active Entities table
  851 |             await this.searchInstitution(name);
  852 |             await this.verifyInstitutionNotInTable(name);
  853 |         });
  854 |     }
  855 | 
  856 |     /**
  857 |      * Navigates to Customization -> Appearance and verifies the Translations section and title edit modal (OVAC-4912).
  858 |      */
  859 |     async verifyTranslationsSectionInAppearance(_companyId: number = envConfig.defaults.companyId) {
  860 |         await test.step(`Verify Translations section in Appearance tab for company #${_companyId}`, async () => {
  861 |             await this.openCompanySettingsSection(/Customization|Personalización/i, /^Appearance$|^Apariencia$/i);
  862 | 
  863 |             const translationsHeading = this.page.getByRole('heading', { name: /Translations|Traducciones/i })
  864 |                 .or(this.page.getByText(/Translations|Traducciones/i))
  865 |                 .first();
  866 |             await translationsHeading.scrollIntoViewIfNeeded();
  867 |             await expect(translationsHeading).toBeVisible({ timeout: 10000 });
  868 | 
  869 |             // Verify at least one translation row/item and Edit action opens title edit modal
  870 |             const transRow = this.page.locator('table tbody tr, [role="row"]').filter({ has: this.page.locator('button') }).first();
  871 |             await transRow.waitFor({ state: 'visible', timeout: 10000 });
  872 |             await transRow.locator('button').last().click();
  873 | 
  874 |             const editOption = this.page.getByRole('button', { name: /Edit|Editar/i })
  875 |                 .or(this.page.getByRole('menuitem', { name: /Edit|Editar/i }))
  876 |                 .first();
  877 |             await editOption.waitFor({ state: 'visible', timeout: 5000 });
  878 |             await editOption.click();
  879 | 
  880 |             const editDialog = this.page.locator('[role="dialog"], .MuiDrawer-root:visible').last();
  881 |             await expect(editDialog).toBeVisible({ timeout: 10000 });
  882 |             await expect(editDialog.locator('input, textarea').first()).toBeVisible({ timeout: 5000 });
  883 |             await this.page.keyboard.press('Escape');
  884 |         });
  885 |     }
  886 | 
  887 |     /**
  888 |      * Attempts to add a new entity without filling required fields and verifies validation errors (OVAC-5267).
  889 |      */
  890 |     async verifyAddEntityRequiredFieldsValidation(companyId: number = envConfig.defaults.companyId) {
  891 |         await test.step('Attempt to create entity with empty required fields and verify validation errors', async () => {
  892 |             await this.page.goto(resolveCompanyUrl(companyId, 'entities'), { waitUntil: 'networkidle' });
  893 |             await this.dismissToastOrModal();
  894 | 
  895 |             const fab = this.page.locator('button[aria-label="Actions"], .MuiFab-root, button:has(.ri-add-line)').first();
> 896 |             await fab.waitFor({ state: 'visible', timeout: 10000 });
      |                       ^ TimeoutError: locator.waitFor: Timeout 10000ms exceeded.
  897 |             await fab.click({ force: true });
  898 | 
  899 |             await this.page.waitForURL(/\/entities\/create/i, { timeout: 15000 });
  900 |             const saveBtn = this.page.getByRole('button', { name: /^Save$|^Guardar$|^Create$|^Crear$/i }).first();
  901 |             await saveBtn.waitFor({ state: 'visible', timeout: 10000 });
  902 |             await saveBtn.click({ force: true });
  903 | 
  904 |             const requiredErrors = this.page.locator('.MuiFormHelperText-root.Mui-error, .Mui-error, [class*="error"], [role="alert"]')
  905 |                 .filter({ hasText: /required|obligatorio|requerido/i });
  906 |             await expect(requiredErrors.first()).toBeVisible({ timeout: 10000 });
  907 |             expect(await requiredErrors.count()).toBeGreaterThanOrEqual(3);
  908 |             await expect(this.page).toHaveURL(/\/entities\/create/i);
  909 |         });
  910 |     }
  911 | 
  912 |     /**
  913 |      * Verifies Licenses tab is present on organization/entity edit page and loads licenses table (OVAC-5395).
  914 |      */
  915 |     async verifyLicensesTabVisible(companyId: number = envConfig.defaults.companyId) {
  916 |         await test.step(`Verify Licenses tab is visible and functional for entity #${companyId}`, async () => {
  917 |             await this.page.goto(resolveCompanyUrl(companyId, `entities/edit/${companyId}/general/settings`), { waitUntil: 'networkidle' });
  918 |             await this.dismissToastOrModal();
  919 | 
  920 |             const licensesTab = this.page.locator('[role="tab"], button').filter({ hasText: /^LICENSES$|^LICENCIAS$/i }).first();
  921 |             await expect(licensesTab).toBeVisible({ timeout: 10000 });
  922 |             await licensesTab.click();
  923 | 
  924 |             await expect(this.page).toHaveURL(/\/general\/licenses/i, { timeout: 10000 });
  925 |             await expect(this.page.getByText(/Show expired licenses|Mostrar licencias caducadas/i).first()).toBeVisible({ timeout: 10000 });
  926 |             await expect(this.page.locator('table thead').getByText(/Code|Código/i).first()).toBeVisible({ timeout: 10000 });
  927 |             await expect(this.page.locator('table tbody tr').first()).toBeVisible({ timeout: 10000 });
  928 |         });
  929 |     }
  930 | 
  931 |     /**
  932 |      * Enables/Disables a license via its 3-dots menu on the Licenses tab and verifies status across Enabled/Disabled filters before restoring original state (OVAC-5393).
  933 |      */
  934 |     async verifyToggleLicenseEnableDisable(companyId: number = envConfig.defaults.companyId) {
  935 |         await test.step(`Toggle license status (Disable -> Enable) for entity #${companyId}`, async () => {
  936 |             await this.page.goto(resolveCompanyUrl(companyId, `entities/edit/${companyId}/general/licenses`), { waitUntil: 'networkidle' });
  937 |             await this.dismissToastOrModal();
  938 | 
  939 |             const firstRow = this.page.locator('table tbody tr').first();
  940 |             await firstRow.waitFor({ state: 'visible', timeout: 15000 });
  941 |             const rowText = await firstRow.innerText();
  942 |             const licenseCode = rowText.match(/\d+-\d+/)?.[0];
  943 |             expect(licenseCode, 'Expected an active license code in the first table row').toBeTruthy();
  944 | 
  945 |             const targetRow = this.page.locator('table tbody tr').filter({ hasText: licenseCode! }).first();
  946 |             await expect(targetRow).toContainText(/Active|Activa/i, { timeout: 5000 });
  947 | 
  948 |             const clickLicenseAction = async (actionRegex: RegExp) => {
  949 |                 await targetRow.locator('button').last().click({ force: true });
  950 |                 const menuItem = this.page.locator('.MuiPopover-root, [role="menu"]').last()
  951 |                     .getByText(actionRegex)
  952 |                     .first();
  953 |                 await menuItem.waitFor({ state: 'visible', timeout: 5000 });
  954 |                 const confirmBtn = this.page.locator('#modal-button-accept, .MuiDialog-root button')
  955 |                     .filter({ hasText: /^Accept$|^Confirm$|^Disable$|^Enable$|^Aceptar$|^Desactivar$|^Activar$/i })
  956 |                     .last();
  957 |                 // The status change is saved by a mutation, either right away or after a confirmation dialog
  958 |                 await this.runAndWaitForGraphQL(async () => {
  959 |                     await menuItem.click({ force: true });
  960 |                     if (await confirmBtn.waitFor({ state: 'visible', timeout: 1500 }).then(() => true, () => false)) {
  961 |                         await confirmBtn.click({ force: true });
  962 |                     }
  963 |                 });
  964 |             };
  965 | 
  966 |             const selectStatusFilter = async (currentValueRegex: RegExp, targetOptionRegex: RegExp) => {
  967 |                 const combos = this.page.locator('input[role="combobox"]');
  968 |                 const count = await combos.count();
  969 |                 let clicked = false;
  970 |                 for (let i = 0; i < count; i++) {
  971 |                     const val = await combos.nth(i).inputValue().catch(() => '');
  972 |                     if (currentValueRegex.test(val)) {
  973 |                         await combos.nth(i).click({ force: true });
  974 |                         clicked = true;
  975 |                         break;
  976 |                     }
  977 |                 }
  978 |                 expect(clicked, `Expected status filter combobox matching ${currentValueRegex}`).toBeTruthy();
  979 |                 const opt = this.page.locator('[role="listbox"] [role="option"], [role="option"], .MuiPopover-root div, .MuiPopover-root li')
  980 |                     .filter({ hasText: targetOptionRegex })
  981 |                     .first();
  982 |                 await opt.waitFor({ state: 'visible', timeout: 5000 });
  983 |                 await opt.click({ force: true });
  984 |                 // The list closes and the table reloads with the new filter
  985 |                 await expect(opt).toBeHidden({ timeout: 5000 });
  986 |                 await this.page.waitForLoadState('networkidle');
  987 |             };
  988 | 
  989 |             // 1. Disable the active license -> verify it disappears from Enabled and appears as Inactive under Disabled
  990 |             await clickLicenseAction(/^Disable$|^Desactivar$/i);
  991 |             await selectStatusFilter(/^Enabled$|^Activad/i, /^Disabled$|^Inactive$|^Desactivad/i);
  992 |             await expect(targetRow).toBeVisible({ timeout: 10000 });
  993 |             await expect(targetRow).toContainText(/Disabled|Inactive|Desactivada|Inactiva/i, { timeout: 10000 });
  994 | 
  995 |             // 2. Restore license -> click Enable under Disabled filter, switch back to Enabled and verify Active
  996 |             await clickLicenseAction(/^Enable$|^Activar$/i);
```