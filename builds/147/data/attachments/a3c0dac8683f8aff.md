# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/institutions/institutionsTests.spec.ts >> Institutions - Entities, Licenses & Signing Settings Tests >> For an organisation or entity, the user can enable or disable licenses @OVAC-5393 @regression
- Location: tests/institutions/institutionsTests.spec.ts:386:7

# Error details

```
TimeoutError: locator.waitFor: Timeout 15000ms exceeded.
Call log:
  - waiting for locator('table tbody tr').first() to be visible

```

# Page snapshot

```yaml
- generic [ref=f6e2]:
  - generic [ref=f6e3]:
    - generic [ref=f6e4]:
      - button "" [ref=f6e5] [cursor=pointer]
      - generic [ref=f6e10]:
        - link [ref=f6e12] [cursor=pointer]:
          - /url: /company/1112/activity/dashboardCouncils
          - button " Activity" [ref=f6e13]:
            - generic [ref=f6e14]: 
            - generic [ref=f6e16]: Activity
        - link [ref=f6e18] [cursor=pointer]:
          - /url: /company/1112
          - button " Appointments" [ref=f6e19]:
            - generic [ref=f6e20]: 
            - generic [ref=f6e22]: Appointments
        - link [ref=f6e24] [cursor=pointer]:
          - /url: /company/1112/managements
          - button " Processes" [ref=f6e25]:
            - generic [ref=f6e26]: 
            - generic [ref=f6e28]: Processes
        - link [ref=f6e30] [cursor=pointer]:
          - /url: /company/1112/procedures
          - button " Procedures" [ref=f6e31]:
            - generic [ref=f6e32]: 
            - generic [ref=f6e34]: Procedures
        - link [ref=f6e36] [cursor=pointer]:
          - /url: /company/1112/drafts
          - button " Templates" [ref=f6e37]:
            - generic [ref=f6e38]: 
            - generic [ref=f6e40]: Templates
        - link [ref=f6e42] [cursor=pointer]:
          - /url: /company/1112/documentation
          - button " Documents" [ref=f6e43]:
            - generic [ref=f6e44]: 
            - generic [ref=f6e46]: Documents
        - link [ref=f6e48] [cursor=pointer]:
          - /url: /company/1112/entities
          - button " Entities" [ref=f6e49]:
            - generic [ref=f6e50]: 
            - generic [ref=f6e52]: Entities
        - link [ref=f6e54] [cursor=pointer]:
          - /url: /company/1112/users
          - button " Users" [ref=f6e55]:
            - generic [ref=f6e56]: 
            - generic [ref=f6e58]: Users
      - generic [ref=f6e60]:
        - img "CBX white Logo" [ref=f6e61]
        - generic [ref=f6e62]: © 2026 v8.8.4
    - generic [ref=f6e64]:
      - banner [ref=f6e65]:
        - button [ref=f6e67] [cursor=pointer]:
          - img "Logo Grupo Castelar Servicios Legales y Financieros S.A" [ref=f6e68]
        - generic [ref=f6e69]: Grupo Castelar Servicios Legales y Financieros S.A
        - generic [ref=f6e75]:
          - button [ref=f6e78] [cursor=pointer]:
            - button "Notifications" [ref=f6e79]:
              - generic [ref=f6e80]: 
          - button [ref=f6e82] [cursor=pointer]:
            - button "Button user" [ref=f6e84]:
              - generic [ref=f6e87]:
                - img "Logo Virtual Citizen Service Office" [ref=f6e89]
                - generic [ref=f6e90]: 
      - generic [ref=f6e93]:
        - generic [ref=f6e95]:
          - generic [ref=f6e96]:
            - button "Botón" [ref=f6e98] [cursor=pointer]:
              - generic [ref=f6e99]: 
            - generic [ref=f6e100]:
              - img "Logo undefined" [ref=f6e103]
              - heading "Grupo Castelar Servicios Legales y Financieros S.A" [level=1] [ref=f6e104]
          - generic [ref=f6e105]:
            - button "Help" [ref=f6e106] [cursor=pointer]:
              - generic [ref=f6e107]: 
            - paragraph [ref=f6e112]: Organization
            - button "Save" [ref=f6e114] [cursor=pointer]:
              - generic [ref=f6e115]:
                - generic [ref=f6e117]: 
                - generic [ref=f6e118]: Save
        - generic [ref=f6e119]:
          - generic [ref=f6e120]:
            - list [ref=f6e123]:
              - listitem [ref=f6e124]:
                - button "General " [ref=f6e125] [cursor=pointer]:
                  - generic [ref=f6e126]: General
                  - generic [ref=f6e127]: 
              - listitem [ref=f6e129]:
                - button "Administration " [ref=f6e130] [cursor=pointer]:
                  - generic [ref=f6e131]: Administration
                  - generic [ref=f6e132]: 
              - listitem [ref=f6e134]:
                - button "Customization " [ref=f6e135] [cursor=pointer]:
                  - generic [ref=f6e136]: Customization
                  - generic [ref=f6e137]: 
            - generic [ref=f6e142]:
              - tablist "Pestañas" [ref=f6e146]:
                - tab [selected] [ref=f6e147] [cursor=pointer]:
                  - paragraph [ref=f6e149]: Details
                - tab [ref=f6e150] [cursor=pointer]:
                  - paragraph [ref=f6e152]: Users
                - tab [ref=f6e153] [cursor=pointer]:
                  - paragraph [ref=f6e155]: Plan
                - tab [ref=f6e156] [cursor=pointer]:
                  - paragraph [ref=f6e158]: Markers
                - tab [ref=f6e159] [cursor=pointer]:
                  - paragraph [ref=f6e161]: Kiosks
              - generic [ref=f6e168]:
                - button "Help" [ref=f6e170] [cursor=pointer]:
                  - generic [ref=f6e171]: 
                - generic [ref=f6e172]:
                  - heading "Consumptions" [level=2] [ref=f6e173]
                  - generic [ref=f6e174]:
                    - generic [ref=f6e181]:
                      - generic [ref=f6e182] [cursor=pointer]:
                        - generic [ref=f6e183]: This month
                        - combobox "Date": This month
                        - generic [ref=f6e184]: Date
                      - group [aria-hidden]
                    - generic [ref=f6e187]:
                      - generic [ref=f6e189]:
                        - generic [ref=f6e190]: SMS
                        - generic [ref=f6e191]: "0"
                      - generic [ref=f6e193]:
                        - generic [ref=f6e194]: Uanataca (Signature)
                        - generic [ref=f6e195]: "0"
                      - generic [ref=f6e197]:
                        - generic [ref=f6e198]: Autofirma
                        - generic [ref=f6e199]: "0"
                      - generic [ref=f6e201]:
                        - generic [ref=f6e202]: Biometry
                        - generic [ref=f6e203]: "0"
                    - paragraph [ref=f6e206]: Roles
                    - generic [ref=f6e207]:
                      - generic [ref=f6e208]:
                        - paragraph [ref=f6e209]: Global administrator
                        - generic [ref=f6e210]:
                          - generic [ref=f6e211]: "1"
                          - generic [ref=f6e212]: /1
                          - generic [ref=f6e213]: 
                      - generic [ref=f6e217]:
                        - paragraph [ref=f6e218]: Kiosk
                        - generic [ref=f6e219]:
                          - generic [ref=f6e220]: "0"
                          - generic [ref=f6e221]: /1
                - generic [ref=f6e227]:
                  - heading "Configuration" [level=2] [ref=f6e229]
                  - generic [ref=f6e231]:
                    - generic [ref=f6e232]:
                      - textbox "Name / Company name" [required] [ref=f6e233]:
                        - /placeholder: ""
                        - text: Grupo Castelar Servicios Legales y Financieros S.A
                      - generic [ref=f6e234]:
                        - generic [ref=f6e235]: Name / Company name
                        - generic [aria-hidden] [ref=f6e236]: "*"
                      - group [aria-hidden]
                    - paragraph [ref=f6e239]: Name visible to the participant for notifications and interface
                  - generic [ref=f6e242]:
                    - textbox "TIN" [ref=f6e243]:
                      - /placeholder: ""
                      - text: A82345678
                    - generic [ref=f6e244]: TIN
                    - group [aria-hidden]
                  - generic [ref=f6e248]:
                    - generic [ref=f6e249]:
                      - textbox "Contact e-mail" [ref=f6e250]:
                        - /placeholder: ""
                        - text: dzenan.dzakmic@councilbox.com
                      - generic [ref=f6e251]: Contact e-mail
                      - group [aria-hidden]
                    - paragraph [ref=f6e255]: Notifications and internal communications
                  - generic [ref=f6e257]:
                    - generic [ref=f6e258]:
                      - textbox "Support email" [ref=f6e259]:
                        - /placeholder: ""
                        - text: support_1350@grupocastelar.es
                      - generic [ref=f6e260]: Support email
                      - group [aria-hidden]
                    - paragraph [ref=f6e264]: Contact email available to users
                  - generic [ref=f6e267]:
                    - textbox "External ID" [ref=f6e268]:
                      - /placeholder: ""
                      - text: GRP-CASTELAR-HQ
                    - generic [ref=f6e269]: External ID
                    - group [aria-hidden]
                  - generic [ref=f6e273]:
                    - generic [ref=f6e274]:
                      - textbox "User alias for video calls" [ref=f6e275]:
                        - /placeholder: ""
                        - text: Grupo Castelar - Corporativo
                      - generic [ref=f6e276]: User alias for video calls
                      - group [aria-hidden]
                    - paragraph [ref=f6e280]: The value of this field will replace the user's name in the video assistance room
                - generic [ref=f6e284]:
                  - heading "Location" [level=2] [ref=f6e286]
                  - generic [ref=f6e289]:
                    - textbox "Address" [required] [ref=f6e290]:
                      - /placeholder: ""
                      - text: Paseo de la Castellana, 95, Planta 15
                    - generic [ref=f6e291]:
                      - generic [ref=f6e292]: Address
                      - generic [aria-hidden] [ref=f6e293]: "*"
                    - group [aria-hidden]
                  - generic [ref=f6e297]:
                    - textbox "Zip Code" [required] [ref=f6e298]:
                      - /placeholder: ""
                      - text: "28046"
                    - generic [ref=f6e299]:
                      - generic [ref=f6e300]: Zip Code
                      - generic [aria-hidden] [ref=f6e301]: "*"
                    - group [aria-hidden]
                  - generic [ref=f6e306]:
                    - generic [ref=f6e307] [cursor=pointer]:
                      - generic [ref=f6e308]: Spain
                      - combobox "Country": Spain
                      - generic [ref=f6e309]: Country
                    - group [aria-hidden]
                  - generic [ref=f6e315]:
                    - generic [ref=f6e316] [cursor=pointer]:
                      - generic [ref=f6e317]: Madrid
                      - combobox "Province" [required]: Madrid
                      - generic [ref=f6e318]:
                        - generic [ref=f6e319]: Province
                        - generic [aria-hidden] [ref=f6e320]: "*"
                    - group [aria-hidden]
                  - generic [ref=f6e324]:
                    - textbox "Town/City" [required] [ref=f6e325]:
                      - /placeholder: ""
                      - text: Madrid
                    - generic [ref=f6e326]:
                      - generic [ref=f6e327]: Town/City
                      - generic [aria-hidden] [ref=f6e328]: "*"
                    - group [aria-hidden]
                  - generic [ref=f6e331]:
                    - generic [ref=f6e332]:
                      - textbox "Latitude" [ref=f6e333]:
                        - /placeholder: ""
                        - text: "40.4532"
                      - generic [ref=f6e334]: Latitude
                      - group [aria-hidden]
                    - paragraph [ref=f6e338]: Location of in-person appointments
                  - generic [ref=f6e340]:
                    - generic [ref=f6e341]:
                      - textbox "Longitude" [ref=f6e342]:
                        - /placeholder: ""
                        - text: "-3.6904"
                      - generic [ref=f6e343]: Longitude
                      - group [aria-hidden]
                    - paragraph [ref=f6e347]: Location of in-person appointments
                - generic [ref=f6e349]:
                  - generic [ref=f6e351]:
                    - paragraph [ref=f6e352]: Languages
                    - heading "Languages available for the institution's procedures." [level=2] [ref=f6e353]
                    - generic [ref=f6e354]:
                      - generic [ref=f6e356]:
                        - img "Logo language-label-es" [ref=f6e359]
                        - paragraph [ref=f6e360]: Español
                        - checkbox "Español" [checked] [disabled] [ref=f6e363]
                      - generic [ref=f6e365]:
                        - img "Logo language-label-en" [ref=f6e368]
                        - paragraph [ref=f6e369]: English
                        - checkbox "English" [checked] [disabled] [ref=f6e372]
                      - generic [ref=f6e374]:
                        - img "Logo language-label-gal" [ref=f6e377]
                        - paragraph [ref=f6e378]: Galego
                        - checkbox "Galego" [checked] [disabled] [ref=f6e381]
                      - generic [ref=f6e383]:
                        - img "Logo language-label-vl" [ref=f6e386]
                        - paragraph [ref=f6e387]: Valencià
                        - checkbox "Valencià" [checked] [disabled] [ref=f6e390]
                      - generic [ref=f6e392]:
                        - img "Logo language-label-cat" [ref=f6e395]
                        - paragraph [ref=f6e396]: Català
                        - checkbox "Català" [checked] [disabled] [ref=f6e399]
                      - generic [ref=f6e401]:
                        - img "Logo language-label-it" [ref=f6e404]
                        - paragraph [ref=f6e405]: Italiano
                        - checkbox "Italiano" [checked] [disabled] [ref=f6e408]
                      - generic [ref=f6e410]:
                        - img "Logo language-label-eu" [ref=f6e413]
                        - paragraph [ref=f6e414]: Euskera
                        - checkbox "Euskera" [checked] [disabled] [ref=f6e417]
                      - generic [ref=f6e421]:
                        - generic [ref=f6e422] [cursor=pointer]:
                          - generic [ref=f6e423]: English
                          - combobox "Main language": English
                          - generic [ref=f6e424]: Main language
                        - group [aria-hidden]
                  - generic [ref=f6e428]:
                    - paragraph [ref=f6e429]: Signature
                    - heading "Signature systems available for the institution’s procedures." [level=2] [ref=f6e430]
                    - generic [ref=f6e431]:
                      - generic [ref=f6e432]:
                        - paragraph [ref=f6e433]: Available signatures
                        - generic [ref=f6e434]:
                          - generic [ref=f6e436]:
                            - checkbox "Uanataca (Commercial option)" [checked] [disabled] [ref=f6e439]
                            - paragraph [ref=f6e440]: Uanataca (Commercial option)
                          - generic [ref=f6e442]:
                            - checkbox "AutoFirma" [checked] [disabled] [ref=f6e445]
                            - paragraph [ref=f6e446]: AutoFirma
                      - generic [ref=f6e447]:
                        - paragraph [ref=f6e448]: Signatures available for the professional
                        - generic [ref=f6e449]:
                          - generic [ref=f6e451]:
                            - checkbox "Uanataca (Commercial option)" [disabled] [ref=f6e454]
                            - paragraph [ref=f6e455]: Uanataca (Commercial option)
                          - generic [ref=f6e457]:
                            - checkbox "AutoFirma" [checked] [disabled] [ref=f6e460]
                            - paragraph [ref=f6e461]: AutoFirma
          - generic [ref=f6e463]:
            - generic [ref=f6e464] [cursor=pointer]: Legal notice and Terms and conditions of use
            - generic [ref=f6e465] [cursor=pointer]: Privacy policy
  - generic [ref=f6e466]:
    - generic [ref=f6e470]:
      - generic [ref=f6e471]: New version OVAC 8.8
      - generic [ref=f6e472]:
        - generic [ref=f6e473]: We have updated the app to the latest version to offer you a better experience. This update includes important improvements, error corrections and optimizations so that use will be easier and friendlier.
        - generic [ref=f6e474]: Review upgrades
    - button [ref=f6e480] [cursor=pointer]
```

# Test source

```ts
  839  | 
  840  |             const confirmDialog = this.page.locator('#modal, .MuiDialog-root, [role="dialog"]').filter({ hasText: /Ban|Bloquear|Accept|Aceptar/i }).first();
  841  |             await expect(confirmDialog).toBeVisible({ timeout: 10000 });
  842  |             const acceptBtn = confirmDialog.locator('#modal-button-accept, #alert-confirm-button-accept')
  843  |                 .or(confirmDialog.getByRole('button', { name: /^OK$|^Accept$|^Aceptar$|^Ban$|^Bloquear$/i }))
  844  |                 .last();
  845  |             // Wait until the ban is saved before searching the list again
  846  |             await this.runAndWaitForGraphQL(() => acceptBtn.click());
  847  |             await expect(confirmDialog).toBeHidden({ timeout: 15000 });
  848  | 
  849  |             // Verify banned entity no longer appears in the active Entities table
  850  |             await this.searchInstitution(name);
  851  |             await this.verifyInstitutionNotInTable(name);
  852  |         });
  853  |     }
  854  | 
  855  |     /**
  856  |      * Navigates to Customization -> Appearance and verifies the Translations section and title edit modal (OVAC-4912).
  857  |      */
  858  |     async verifyTranslationsSectionInAppearance(_companyId: number = 1112) {
  859  |         await test.step(`Verify Translations section in Appearance tab for company #${_companyId}`, async () => {
  860  |             await this.openCompanySettingsSection(/Customization|Personalización/i, /^Appearance$|^Apariencia$/i);
  861  | 
  862  |             const translationsHeading = this.page.getByRole('heading', { name: /Translations|Traducciones/i })
  863  |                 .or(this.page.getByText(/Translations|Traducciones/i))
  864  |                 .first();
  865  |             await translationsHeading.scrollIntoViewIfNeeded();
  866  |             await expect(translationsHeading).toBeVisible({ timeout: 10000 });
  867  | 
  868  |             // Verify at least one translation row/item and Edit action opens title edit modal
  869  |             const transRow = this.page.locator('table tbody tr, [role="row"]').filter({ has: this.page.locator('button') }).first();
  870  |             await transRow.waitFor({ state: 'visible', timeout: 10000 });
  871  |             await transRow.locator('button').last().click();
  872  | 
  873  |             const editOption = this.page.getByRole('button', { name: /Edit|Editar/i })
  874  |                 .or(this.page.getByRole('menuitem', { name: /Edit|Editar/i }))
  875  |                 .first();
  876  |             await editOption.waitFor({ state: 'visible', timeout: 5000 });
  877  |             await editOption.click();
  878  | 
  879  |             const editDialog = this.page.locator('[role="dialog"], .MuiDrawer-root:visible').last();
  880  |             await expect(editDialog).toBeVisible({ timeout: 10000 });
  881  |             await expect(editDialog.locator('input, textarea').first()).toBeVisible({ timeout: 5000 });
  882  |             await this.page.keyboard.press('Escape');
  883  |         });
  884  |     }
  885  | 
  886  |     /**
  887  |      * Attempts to add a new entity without filling required fields and verifies validation errors (OVAC-5267).
  888  |      */
  889  |     async verifyAddEntityRequiredFieldsValidation(companyId: number = 1112) {
  890  |         await test.step('Attempt to create entity with empty required fields and verify validation errors', async () => {
  891  |             await this.page.goto(resolveCompanyUrl(companyId, 'entities'), { waitUntil: 'networkidle' });
  892  |             await this.dismissToastOrModal();
  893  | 
  894  |             const fab = this.page.locator('button[aria-label="Actions"], .MuiFab-root, button:has(.ri-add-line)').first();
  895  |             await fab.waitFor({ state: 'visible', timeout: 10000 });
  896  |             await fab.click({ force: true });
  897  | 
  898  |             await this.page.waitForURL(/\/entities\/create/i, { timeout: 15000 });
  899  |             const saveBtn = this.page.getByRole('button', { name: /^Save$|^Guardar$|^Create$|^Crear$/i }).first();
  900  |             await saveBtn.waitFor({ state: 'visible', timeout: 10000 });
  901  |             await saveBtn.click({ force: true });
  902  | 
  903  |             const requiredErrors = this.page.locator('.MuiFormHelperText-root.Mui-error, .Mui-error, [class*="error"], [role="alert"]')
  904  |                 .filter({ hasText: /required|obligatorio|requerido/i });
  905  |             await expect(requiredErrors.first()).toBeVisible({ timeout: 10000 });
  906  |             expect(await requiredErrors.count()).toBeGreaterThanOrEqual(3);
  907  |             await expect(this.page).toHaveURL(/\/entities\/create/i);
  908  |         });
  909  |     }
  910  | 
  911  |     /**
  912  |      * Verifies Licenses tab is present on organization/entity edit page and loads licenses table (OVAC-5395).
  913  |      */
  914  |     async verifyLicensesTabVisible(companyId: number = 1112) {
  915  |         await test.step(`Verify Licenses tab is visible and functional for entity #${companyId}`, async () => {
  916  |             await this.page.goto(resolveCompanyUrl(companyId, `entities/edit/${companyId}/general/settings`), { waitUntil: 'networkidle' });
  917  |             await this.dismissToastOrModal();
  918  | 
  919  |             const licensesTab = this.page.locator('[role="tab"], button').filter({ hasText: /^LICENSES$|^LICENCIAS$/i }).first();
  920  |             await expect(licensesTab).toBeVisible({ timeout: 10000 });
  921  |             await licensesTab.click();
  922  | 
  923  |             await expect(this.page).toHaveURL(/\/general\/licenses/i, { timeout: 10000 });
  924  |             await expect(this.page.getByText(/Show expired licenses|Mostrar licencias caducadas/i).first()).toBeVisible({ timeout: 10000 });
  925  |             await expect(this.page.locator('table thead').getByText(/Code|Código/i).first()).toBeVisible({ timeout: 10000 });
  926  |             await expect(this.page.locator('table tbody tr').first()).toBeVisible({ timeout: 10000 });
  927  |         });
  928  |     }
  929  | 
  930  |     /**
  931  |      * Enables/Disables a license via its 3-dots menu on the Licenses tab and verifies status across Enabled/Disabled filters before restoring original state (OVAC-5393).
  932  |      */
  933  |     async verifyToggleLicenseEnableDisable(companyId: number = 1112) {
  934  |         await test.step(`Toggle license status (Disable -> Enable) for entity #${companyId}`, async () => {
  935  |             await this.page.goto(resolveCompanyUrl(companyId, `entities/edit/${companyId}/general/licenses`), { waitUntil: 'networkidle' });
  936  |             await this.dismissToastOrModal();
  937  | 
  938  |             const firstRow = this.page.locator('table tbody tr').first();
> 939  |             await firstRow.waitFor({ state: 'visible', timeout: 15000 });
       |                            ^ TimeoutError: locator.waitFor: Timeout 15000ms exceeded.
  940  |             const rowText = await firstRow.innerText();
  941  |             const licenseCode = rowText.match(/\d+-\d+/)?.[0];
  942  |             expect(licenseCode, 'Expected an active license code in the first table row').toBeTruthy();
  943  | 
  944  |             const targetRow = this.page.locator('table tbody tr').filter({ hasText: licenseCode! }).first();
  945  |             await expect(targetRow).toContainText(/Active|Activa/i, { timeout: 5000 });
  946  | 
  947  |             const clickLicenseAction = async (actionRegex: RegExp) => {
  948  |                 await targetRow.locator('button').last().click({ force: true });
  949  |                 const menuItem = this.page.locator('.MuiPopover-root, [role="menu"]').last()
  950  |                     .getByText(actionRegex)
  951  |                     .first();
  952  |                 await menuItem.waitFor({ state: 'visible', timeout: 5000 });
  953  |                 const confirmBtn = this.page.locator('#modal-button-accept, .MuiDialog-root button')
  954  |                     .filter({ hasText: /^Accept$|^Confirm$|^Disable$|^Enable$|^Aceptar$|^Desactivar$|^Activar$/i })
  955  |                     .last();
  956  |                 // The status change is saved by a mutation, either right away or after a confirmation dialog
  957  |                 await this.runAndWaitForGraphQL(async () => {
  958  |                     await menuItem.click({ force: true });
  959  |                     if (await confirmBtn.waitFor({ state: 'visible', timeout: 1500 }).then(() => true, () => false)) {
  960  |                         await confirmBtn.click({ force: true });
  961  |                     }
  962  |                 });
  963  |             };
  964  | 
  965  |             const selectStatusFilter = async (currentValueRegex: RegExp, targetOptionRegex: RegExp) => {
  966  |                 const combos = this.page.locator('input[role="combobox"]');
  967  |                 const count = await combos.count();
  968  |                 let clicked = false;
  969  |                 for (let i = 0; i < count; i++) {
  970  |                     const val = await combos.nth(i).inputValue().catch(() => '');
  971  |                     if (currentValueRegex.test(val)) {
  972  |                         await combos.nth(i).click({ force: true });
  973  |                         clicked = true;
  974  |                         break;
  975  |                     }
  976  |                 }
  977  |                 expect(clicked, `Expected status filter combobox matching ${currentValueRegex}`).toBeTruthy();
  978  |                 const opt = this.page.locator('[role="listbox"] [role="option"], [role="option"], .MuiPopover-root div, .MuiPopover-root li')
  979  |                     .filter({ hasText: targetOptionRegex })
  980  |                     .first();
  981  |                 await opt.waitFor({ state: 'visible', timeout: 5000 });
  982  |                 await opt.click({ force: true });
  983  |                 // The list closes and the table reloads with the new filter
  984  |                 await expect(opt).toBeHidden({ timeout: 5000 });
  985  |                 await this.page.waitForLoadState('networkidle');
  986  |             };
  987  | 
  988  |             // 1. Disable the active license -> verify it disappears from Enabled and appears as Inactive under Disabled
  989  |             await clickLicenseAction(/^Disable$|^Desactivar$/i);
  990  |             await selectStatusFilter(/^Enabled$|^Activad/i, /^Disabled$|^Inactive$|^Desactivad/i);
  991  |             await expect(targetRow).toBeVisible({ timeout: 10000 });
  992  |             await expect(targetRow).toContainText(/Disabled|Inactive|Desactivada|Inactiva/i, { timeout: 10000 });
  993  | 
  994  |             // 2. Restore license -> click Enable under Disabled filter, switch back to Enabled and verify Active
  995  |             await clickLicenseAction(/^Enable$|^Activar$/i);
  996  |             await selectStatusFilter(/^Disabled$|^Inactive$|^Desactivad/i, /^Enabled$|^Active$|^Activad/i);
  997  |             await expect(targetRow).toBeVisible({ timeout: 10000 });
  998  |             await expect(targetRow).toContainText(/Active|Activa/i, { timeout: 10000 });
  999  |         });
  1000 |     }
  1001 | 
  1002 |     /**
  1003 |      * Verifies the "Name" column on the Institutions (Entities) page sorts rows ascending and descending (OVAC-5028).
  1004 |      */
  1005 |     async verifyEntitiesNameColumnSortable(companyId: number = 1112) {
  1006 |         await test.step(`Verify Entities Name column sorting for entity #${companyId}`, async () => {
  1007 |             await this.page.goto(resolveCompanyUrl(companyId, 'entities'), { waitUntil: 'networkidle' });
  1008 |             await this.dismissToastOrModal();
  1009 | 
  1010 |             const nameCells = this.page.locator('table tbody tr td:first-child');
  1011 |             await nameCells.first().waitFor({ state: 'visible', timeout: 15000 });
  1012 |             const rowCount = await nameCells.count();
  1013 |             expect(rowCount).toBeGreaterThanOrEqual(2);
  1014 | 
  1015 |             const initialNames = (await nameCells.allInnerTexts()).map(s => s.trim());
  1016 |             const nameHeader = this.page.locator('table thead th').first().locator('span, button, [role="button"], div').first();
  1017 | 
  1018 |             await nameHeader.click({ force: true });
  1019 |             await expect.poll(
  1020 |                 async () => (await nameCells.allInnerTexts()).map(s => s.trim()).join('|'),
  1021 |                 { timeout: 10000 }
  1022 |             ).not.toBe(initialNames.join('|'));
  1023 | 
  1024 |             const sortedOnceNames = (await nameCells.allInnerTexts()).map(s => s.trim());
  1025 |             expect(sortedOnceNames[0]).not.toBe(initialNames[0]);
  1026 | 
  1027 |             // Click again to toggle back to opposite sort direction
  1028 |             await nameHeader.click({ force: true });
  1029 |             await expect.poll(
  1030 |                 async () => (await nameCells.allInnerTexts()).map(s => s.trim()).join('|'),
  1031 |                 { timeout: 10000 }
  1032 |             ).not.toBe(sortedOnceNames.join('|'));
  1033 |         });
  1034 |     }
  1035 | 
  1036 |     /**
  1037 |      * Verifies the Consumptions summary section appears inside the DETAILS tab on Organization settings (OVAC-4910).
  1038 |      */
  1039 |     async verifyConsumptionsSectionInDetailsTab(_companyId: number = 1112) {
```