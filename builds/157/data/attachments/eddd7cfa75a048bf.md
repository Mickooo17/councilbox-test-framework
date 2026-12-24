# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/institutions/institutionsTests.spec.ts >> Institutions - Entities, Licenses & Signing Settings Tests >> For an organisation or entity, the user can enable or disable licenses @OVAC-5393 @regression
- Location: tests/institutions/institutionsTests.spec.ts:387:7

# Error details

```
TimeoutError: locator.waitFor: Timeout 15000ms exceeded.
Call log:
  - waiting for locator('table tbody tr').first() to be visible

```

# Page snapshot

```yaml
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
    - generic [ref=f5e93]:
      - generic [ref=f5e95]:
        - generic [ref=f5e96]:
          - button "Botón" [ref=f5e98] [cursor=pointer]:
            - generic [ref=f5e99]: 
          - generic [ref=f5e100]:
            - img "Logo undefined" [ref=f5e103]
            - heading "Grupo Castelar Servicios Legales y Financieros S.A" [level=1] [ref=f5e104]
        - generic [ref=f5e105]:
          - button "Help" [ref=f5e106] [cursor=pointer]:
            - generic [ref=f5e107]: 
          - paragraph [ref=f5e112]: Organization
          - button "Save" [ref=f5e114] [cursor=pointer]:
            - generic [ref=f5e115]:
              - generic [ref=f5e117]: 
              - generic [ref=f5e118]: Save
      - generic [ref=f5e119]:
        - generic [ref=f5e120]:
          - list [ref=f5e123]:
            - listitem [ref=f5e124]:
              - button "General " [ref=f5e125] [cursor=pointer]:
                - generic [ref=f5e126]: General
                - generic [ref=f5e127]: 
            - listitem [ref=f5e129]:
              - button "Administration " [ref=f5e130] [cursor=pointer]:
                - generic [ref=f5e131]: Administration
                - generic [ref=f5e132]: 
            - listitem [ref=f5e134]:
              - button "Customization " [ref=f5e135] [cursor=pointer]:
                - generic [ref=f5e136]: Customization
                - generic [ref=f5e137]: 
          - generic [ref=f5e142]:
            - tablist "Pestañas" [ref=f5e146]:
              - tab [selected] [ref=f5e147] [cursor=pointer]:
                - paragraph [ref=f5e149]: Details
              - tab [ref=f5e150] [cursor=pointer]:
                - paragraph [ref=f5e152]: Users
              - tab [ref=f5e153] [cursor=pointer]:
                - paragraph [ref=f5e155]: Plan
              - tab [ref=f5e156] [cursor=pointer]:
                - paragraph [ref=f5e158]: Markers
              - tab [ref=f5e159] [cursor=pointer]:
                - paragraph [ref=f5e161]: Kiosks
            - generic [ref=f5e168]:
              - button "Help" [ref=f5e170] [cursor=pointer]:
                - generic [ref=f5e171]: 
              - generic [ref=f5e172]:
                - heading "Consumptions" [level=2] [ref=f5e173]
                - generic [ref=f5e174]:
                  - generic [ref=f5e181]:
                    - generic [ref=f5e182] [cursor=pointer]:
                      - generic [ref=f5e183]: This month
                      - combobox "Date": This month
                      - generic [ref=f5e184]: Date
                    - group [aria-hidden]
                  - generic [ref=f5e187]:
                    - generic [ref=f5e189]:
                      - generic [ref=f5e190]: SMS
                      - generic [ref=f5e191]: "4"
                    - generic [ref=f5e193]:
                      - generic [ref=f5e194]: Uanataca (Signature)
                      - generic [ref=f5e195]: "3"
                    - generic [ref=f5e197]:
                      - generic [ref=f5e198]: Autofirma
                      - generic [ref=f5e199]: "0"
                    - generic [ref=f5e201]:
                      - generic [ref=f5e202]: Biometry
                      - generic [ref=f5e203]: "0"
                  - paragraph [ref=f5e206]: Roles
                  - generic [ref=f5e207]:
                    - generic [ref=f5e208]:
                      - paragraph [ref=f5e209]: Global administrator
                      - generic [ref=f5e210]:
                        - generic [ref=f5e211]: "1"
                        - generic [ref=f5e212]: /1
                        - generic [ref=f5e213]: 
                    - generic [ref=f5e217]:
                      - paragraph [ref=f5e218]: Kiosk
                      - generic [ref=f5e219]:
                        - generic [ref=f5e220]: "0"
                        - generic [ref=f5e221]: /1
              - generic [ref=f5e227]:
                - heading "Configuration" [level=2] [ref=f5e229]
                - generic [ref=f5e231]:
                  - generic [ref=f5e232]:
                    - textbox "Name / Company name" [required] [ref=f5e233]:
                      - /placeholder: ""
                      - text: Grupo Castelar Servicios Legales y Financieros S.A
                    - generic [ref=f5e234]:
                      - generic [ref=f5e235]: Name / Company name
                      - generic [aria-hidden] [ref=f5e236]: "*"
                    - group [aria-hidden]
                  - paragraph [ref=f5e239]: Name visible to the participant for notifications and interface
                - generic [ref=f5e242]:
                  - textbox "TIN" [ref=f5e243]:
                    - /placeholder: ""
                    - text: A82345678
                  - generic [ref=f5e244]: TIN
                  - group [aria-hidden]
                - generic [ref=f5e248]:
                  - generic [ref=f5e249]:
                    - textbox "Contact e-mail" [ref=f5e250]:
                      - /placeholder: ""
                      - text: dzenan.dzakmic@councilbox.com
                    - generic [ref=f5e251]: Contact e-mail
                    - group [aria-hidden]
                  - paragraph [ref=f5e255]: Notifications and internal communications
                - generic [ref=f5e257]:
                  - generic [ref=f5e258]:
                    - textbox "Support email" [ref=f5e259]:
                      - /placeholder: ""
                      - text: edit_4856@grupocastelar.es
                    - generic [ref=f5e260]: Support email
                    - group [aria-hidden]
                  - paragraph [ref=f5e264]: Contact email available to users
                - generic [ref=f5e267]:
                  - textbox "External ID" [ref=f5e268]:
                    - /placeholder: ""
                    - text: GRP-CASTELAR-HQ
                  - generic [ref=f5e269]: External ID
                  - group [aria-hidden]
                - generic [ref=f5e273]:
                  - generic [ref=f5e274]:
                    - textbox "User alias for video calls" [ref=f5e275]:
                      - /placeholder: ""
                      - text: Grupo Castelar - Corporativo
                    - generic [ref=f5e276]: User alias for video calls
                    - group [aria-hidden]
                  - paragraph [ref=f5e280]: The value of this field will replace the user's name in the video assistance room
              - generic [ref=f5e284]:
                - heading "Location" [level=2] [ref=f5e286]
                - generic [ref=f5e289]:
                  - textbox "Address" [required] [ref=f5e290]:
                    - /placeholder: ""
                    - text: Paseo de la Castellana, 95, Planta 15
                  - generic [ref=f5e291]:
                    - generic [ref=f5e292]: Address
                    - generic [aria-hidden] [ref=f5e293]: "*"
                  - group [aria-hidden]
                - generic [ref=f5e297]:
                  - textbox "Zip Code" [required] [ref=f5e298]:
                    - /placeholder: ""
                    - text: "28046"
                  - generic [ref=f5e299]:
                    - generic [ref=f5e300]: Zip Code
                    - generic [aria-hidden] [ref=f5e301]: "*"
                  - group [aria-hidden]
                - generic [ref=f5e306]:
                  - generic [ref=f5e307] [cursor=pointer]:
                    - generic [ref=f5e308]: Spain
                    - combobox "Country": Spain
                    - generic [ref=f5e309]: Country
                  - group [aria-hidden]
                - generic [ref=f5e315]:
                  - generic [ref=f5e316] [cursor=pointer]:
                    - generic [ref=f5e317]: Madrid
                    - combobox "Province" [required]: Madrid
                    - generic [ref=f5e318]:
                      - generic [ref=f5e319]: Province
                      - generic [aria-hidden] [ref=f5e320]: "*"
                  - group [aria-hidden]
                - generic [ref=f5e324]:
                  - textbox "Town/City" [required] [ref=f5e325]:
                    - /placeholder: ""
                    - text: Madrid
                  - generic [ref=f5e326]:
                    - generic [ref=f5e327]: Town/City
                    - generic [aria-hidden] [ref=f5e328]: "*"
                  - group [aria-hidden]
                - generic [ref=f5e331]:
                  - generic [ref=f5e332]:
                    - textbox "Latitude" [ref=f5e333]:
                      - /placeholder: ""
                      - text: "40.4532"
                    - generic [ref=f5e334]: Latitude
                    - group [aria-hidden]
                  - paragraph [ref=f5e338]: Location of in-person appointments
                - generic [ref=f5e340]:
                  - generic [ref=f5e341]:
                    - textbox "Longitude" [ref=f5e342]:
                      - /placeholder: ""
                      - text: "-3.6904"
                    - generic [ref=f5e343]: Longitude
                    - group [aria-hidden]
                  - paragraph [ref=f5e347]: Location of in-person appointments
              - generic [ref=f5e349]:
                - generic [ref=f5e351]:
                  - paragraph [ref=f5e352]: Languages
                  - heading "Languages available for the institution's procedures." [level=2] [ref=f5e353]
                  - generic [ref=f5e354]:
                    - generic [ref=f5e356]:
                      - img "Logo language-label-es" [ref=f5e359]
                      - paragraph [ref=f5e360]: Español
                      - checkbox "Español" [checked] [disabled] [ref=f5e363]
                    - generic [ref=f5e365]:
                      - img "Logo language-label-en" [ref=f5e368]
                      - paragraph [ref=f5e369]: English
                      - checkbox "English" [checked] [disabled] [ref=f5e372]
                    - generic [ref=f5e374]:
                      - img "Logo language-label-gal" [ref=f5e377]
                      - paragraph [ref=f5e378]: Galego
                      - checkbox "Galego" [checked] [disabled] [ref=f5e381]
                    - generic [ref=f5e383]:
                      - img "Logo language-label-vl" [ref=f5e386]
                      - paragraph [ref=f5e387]: Valencià
                      - checkbox "Valencià" [checked] [disabled] [ref=f5e390]
                    - generic [ref=f5e392]:
                      - img "Logo language-label-cat" [ref=f5e395]
                      - paragraph [ref=f5e396]: Català
                      - checkbox "Català" [checked] [disabled] [ref=f5e399]
                    - generic [ref=f5e401]:
                      - img "Logo language-label-it" [ref=f5e404]
                      - paragraph [ref=f5e405]: Italiano
                      - checkbox "Italiano" [checked] [disabled] [ref=f5e408]
                    - generic [ref=f5e410]:
                      - img "Logo language-label-eu" [ref=f5e413]
                      - paragraph [ref=f5e414]: Euskera
                      - checkbox "Euskera" [checked] [disabled] [ref=f5e417]
                    - generic [ref=f5e421]:
                      - generic [ref=f5e422] [cursor=pointer]:
                        - generic [ref=f5e423]: English
                        - combobox "Main language": English
                        - generic [ref=f5e424]: Main language
                      - group [aria-hidden]
                - generic [ref=f5e428]:
                  - paragraph [ref=f5e429]: Signature
                  - heading "Signature systems available for the institution’s procedures." [level=2] [ref=f5e430]
                  - generic [ref=f5e431]:
                    - generic [ref=f5e432]:
                      - paragraph [ref=f5e433]: Available signatures
                      - generic [ref=f5e434]:
                        - generic [ref=f5e436]:
                          - checkbox "Uanataca (Commercial option)" [checked] [disabled] [ref=f5e439]
                          - paragraph [ref=f5e440]: Uanataca (Commercial option)
                        - generic [ref=f5e442]:
                          - checkbox "AutoFirma" [checked] [disabled] [ref=f5e445]
                          - paragraph [ref=f5e446]: AutoFirma
                    - generic [ref=f5e447]:
                      - paragraph [ref=f5e448]: Signatures available for the professional
                      - generic [ref=f5e449]:
                        - generic [ref=f5e451]:
                          - checkbox "Uanataca (Commercial option)" [disabled] [ref=f5e454]
                          - paragraph [ref=f5e455]: Uanataca (Commercial option)
                        - generic [ref=f5e457]:
                          - checkbox "AutoFirma" [checked] [disabled] [ref=f5e460]
                          - paragraph [ref=f5e461]: AutoFirma
        - generic [ref=f5e463]:
          - generic [ref=f5e464] [cursor=pointer]: Legal notice and Terms and conditions of use
          - generic [ref=f5e465] [cursor=pointer]: Privacy policy
```

# Test source

```ts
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
  921  |             await expect(licensesTab).toBeVisible({ timeout: 10000 });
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
> 940  |             await firstRow.waitFor({ state: 'visible', timeout: 15000 });
       |                            ^ TimeoutError: locator.waitFor: Timeout 15000ms exceeded.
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
  1022 |                 { timeout: 10000 }
  1023 |             ).not.toBe(initialNames.join('|'));
  1024 | 
  1025 |             const sortedOnceNames = (await nameCells.allInnerTexts()).map(s => s.trim());
  1026 |             expect(sortedOnceNames[0]).not.toBe(initialNames[0]);
  1027 | 
  1028 |             // Click again to toggle back to opposite sort direction
  1029 |             await nameHeader.click({ force: true });
  1030 |             await expect.poll(
  1031 |                 async () => (await nameCells.allInnerTexts()).map(s => s.trim()).join('|'),
  1032 |                 { timeout: 10000 }
  1033 |             ).not.toBe(sortedOnceNames.join('|'));
  1034 |         });
  1035 |     }
  1036 | 
  1037 |     /**
  1038 |      * Verifies the Consumptions summary section appears inside the DETAILS tab on Organization settings (OVAC-4910).
  1039 |      */
  1040 |     async verifyConsumptionsSectionInDetailsTab(_companyId: number = envConfig.defaults.companyId) {
```