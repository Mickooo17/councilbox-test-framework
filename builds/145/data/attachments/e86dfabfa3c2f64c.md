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
- generic [ref=f5e2]:
  - generic [ref=f5e3]:
    - generic [ref=f5e4]:
      - button "" [ref=f5e5] [cursor=pointer]
      - generic [ref=f5e10]:
        - link [ref=f5e12] [cursor=pointer]:
          - /url: /company/1112/activity/dashboardCouncils
          - button " Actividad" [ref=f5e13]:
            - generic [ref=f5e14]: 
            - generic [ref=f5e16]: Actividad
        - link [ref=f5e18] [cursor=pointer]:
          - /url: /company/1112
          - button " Citas" [ref=f5e19]:
            - generic [ref=f5e20]: 
            - generic [ref=f5e22]: Citas
        - link [ref=f5e24] [cursor=pointer]:
          - /url: /company/1112/managements
          - button " Gestiones" [ref=f5e25]:
            - generic [ref=f5e26]: 
            - generic [ref=f5e28]: Gestiones
        - link [ref=f5e30] [cursor=pointer]:
          - /url: /company/1112/procedures
          - button " Trámites" [ref=f5e31]:
            - generic [ref=f5e32]: 
            - generic [ref=f5e34]: Trámites
        - link [ref=f5e36] [cursor=pointer]:
          - /url: /company/1112/drafts
          - button " Plantillas" [ref=f5e37]:
            - generic [ref=f5e38]: 
            - generic [ref=f5e40]: Plantillas
        - link [ref=f5e42] [cursor=pointer]:
          - /url: /company/1112/documentation
          - button " Documentación" [ref=f5e43]:
            - generic [ref=f5e44]: 
            - generic [ref=f5e46]: Documentación
        - link [ref=f5e48] [cursor=pointer]:
          - /url: /company/1112/entities
          - button " Entidades" [ref=f5e49]:
            - generic [ref=f5e50]: 
            - generic [ref=f5e52]: Entidades
        - link [ref=f5e54] [cursor=pointer]:
          - /url: /company/1112/users
          - button " Usuarios" [ref=f5e55]:
            - generic [ref=f5e56]: 
            - generic [ref=f5e58]: Usuarios
      - generic [ref=f5e60]:
        - img "CBX white Logo" [ref=f5e61]
        - generic [ref=f5e62]: © 2026 v8.8.4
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
                - img "Logo Oficina Virtual de Atención al Ciudadano" [ref=f5e89]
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
            - button "Ayuda" [ref=f5e106] [cursor=pointer]:
              - generic [ref=f5e107]: 
            - paragraph [ref=f5e112]: Organización
            - button "Guardar" [ref=f5e114] [cursor=pointer]:
              - generic [ref=f5e115]:
                - generic [ref=f5e117]: 
                - generic [ref=f5e118]: Guardar
        - generic [ref=f5e119]:
          - generic [ref=f5e120]:
            - list [ref=f5e123]:
              - listitem [ref=f5e124]:
                - button "General " [ref=f5e125] [cursor=pointer]:
                  - generic [ref=f5e126]: General
                  - generic [ref=f5e127]: 
              - listitem [ref=f5e129]:
                - button "Administración " [ref=f5e130] [cursor=pointer]:
                  - generic [ref=f5e131]: Administración
                  - generic [ref=f5e132]: 
              - listitem [ref=f5e134]:
                - button "Personalización " [ref=f5e135] [cursor=pointer]:
                  - generic [ref=f5e136]: Personalización
                  - generic [ref=f5e137]: 
            - generic [ref=f5e142]:
              - tablist "Pestañas" [ref=f5e146]:
                - tab [selected] [ref=f5e147] [cursor=pointer]:
                  - paragraph [ref=f5e149]: Detalles
                - tab [ref=f5e150] [cursor=pointer]:
                  - paragraph [ref=f5e152]: Usuarios
                - tab [ref=f5e153] [cursor=pointer]:
                  - paragraph [ref=f5e155]: Plan
                - tab [ref=f5e156] [cursor=pointer]:
                  - paragraph [ref=f5e158]: Marcadores
                - tab [ref=f5e159] [cursor=pointer]:
                  - paragraph [ref=f5e161]: Kioskos
              - generic [ref=f5e168]:
                - button "Ayuda" [ref=f5e170] [cursor=pointer]:
                  - generic [ref=f5e171]: 
                - generic [ref=f5e172]:
                  - heading "Consumos" [level=2] [ref=f5e173]
                  - generic [ref=f5e174]:
                    - generic [ref=f5e181]:
                      - generic [ref=f5e182] [cursor=pointer]:
                        - generic [ref=f5e183]: Este mes
                        - combobox "Fecha": Este mes
                        - generic [ref=f5e184]: Fecha
                      - group [aria-hidden]
                    - generic [ref=f5e187]:
                      - generic [ref=f5e189]:
                        - generic [ref=f5e190]: SMS
                        - generic [ref=f5e191]: "0"
                      - generic [ref=f5e193]:
                        - generic [ref=f5e194]: Uanataca (Firma)
                        - generic [ref=f5e195]: "0"
                      - generic [ref=f5e197]:
                        - generic [ref=f5e198]: Autofirma
                        - generic [ref=f5e199]: "0"
                      - generic [ref=f5e201]:
                        - generic [ref=f5e202]: Biometría
                        - generic [ref=f5e203]: "0"
                    - paragraph [ref=f5e206]: Roles
                    - generic [ref=f5e207]:
                      - generic [ref=f5e208]:
                        - paragraph [ref=f5e209]: Administrador global
                        - generic [ref=f5e210]:
                          - generic [ref=f5e211]: "1"
                          - generic [ref=f5e212]: /1
                          - generic [ref=f5e213]: 
                      - generic [ref=f5e217]:
                        - paragraph [ref=f5e218]: Kiosko
                        - generic [ref=f5e219]:
                          - generic [ref=f5e220]: "0"
                          - generic [ref=f5e221]: /1
                - generic [ref=f5e227]:
                  - heading "Configuración" [level=2] [ref=f5e229]
                  - generic [ref=f5e231]:
                    - generic [ref=f5e232]:
                      - textbox "Nombre / Razón social" [required] [ref=f5e233]:
                        - /placeholder: ""
                        - text: Grupo Castelar Servicios Legales y Financieros S.A
                      - generic [ref=f5e234]:
                        - generic [ref=f5e235]: Nombre / Razón social
                        - generic [aria-hidden] [ref=f5e236]: "*"
                      - group [aria-hidden]
                    - paragraph [ref=f5e239]: Nombre visible de cara al participante en avisos e interfaz
                  - generic [ref=f5e242]:
                    - textbox "NIF" [ref=f5e243]:
                      - /placeholder: ""
                      - text: A82345678
                    - generic [ref=f5e244]: NIF
                    - group [aria-hidden]
                  - generic [ref=f5e248]:
                    - generic [ref=f5e249]:
                      - textbox "Correo electrónico de contacto" [ref=f5e250]:
                        - /placeholder: ""
                        - text: dzenan.dzakmic@councilbox.com
                      - generic [ref=f5e251]: Correo electrónico de contacto
                      - group [aria-hidden]
                    - paragraph [ref=f5e255]: Avisos y comunicaciones internas
                  - generic [ref=f5e257]:
                    - generic [ref=f5e258]:
                      - textbox "Email de soporte" [ref=f5e259]:
                        - /placeholder: ""
                        - text: support_6102@grupocastelar.es
                      - generic [ref=f5e260]: Email de soporte
                      - group [aria-hidden]
                    - paragraph [ref=f5e264]: Correo disponible para contacto de los usuarios
                  - generic [ref=f5e267]:
                    - textbox "Identificador externo" [ref=f5e268]:
                      - /placeholder: ""
                      - text: GRP-CASTELAR-HQ
                    - generic [ref=f5e269]: Identificador externo
                    - group [aria-hidden]
                  - generic [ref=f5e273]:
                    - generic [ref=f5e274]:
                      - textbox "Alias de usuario para videollamadas" [ref=f5e275]:
                        - /placeholder: ""
                        - text: Grupo Castelar - Corporativo
                      - generic [ref=f5e276]: Alias de usuario para videollamadas
                      - group [aria-hidden]
                    - paragraph [ref=f5e280]: El valor de este campo sustituirá el nombre del usuario en la sala de video atención
                - generic [ref=f5e284]:
                  - heading "Ubicación" [level=2] [ref=f5e286]
                  - generic [ref=f5e289]:
                    - textbox "Dirección" [required] [ref=f5e290]:
                      - /placeholder: ""
                      - text: Paseo de la Castellana, 95, Planta 15
                    - generic [ref=f5e291]:
                      - generic [ref=f5e292]: Dirección
                      - generic [aria-hidden] [ref=f5e293]: "*"
                    - group [aria-hidden]
                  - generic [ref=f5e297]:
                    - textbox "Código Postal" [required] [ref=f5e298]:
                      - /placeholder: ""
                      - text: "28046"
                    - generic [ref=f5e299]:
                      - generic [ref=f5e300]: Código Postal
                      - generic [aria-hidden] [ref=f5e301]: "*"
                    - group [aria-hidden]
                  - generic [ref=f5e306]:
                    - generic [ref=f5e307] [cursor=pointer]:
                      - generic [ref=f5e308]: España
                      - combobox "País": España
                      - generic [ref=f5e309]: País
                    - group [aria-hidden]
                  - generic [ref=f5e315]:
                    - generic [ref=f5e316] [cursor=pointer]:
                      - generic [ref=f5e317]: Madrid
                      - combobox "Provincia" [required]: Madrid
                      - generic [ref=f5e318]:
                        - generic [ref=f5e319]: Provincia
                        - generic [aria-hidden] [ref=f5e320]: "*"
                    - group [aria-hidden]
                  - generic [ref=f5e324]:
                    - textbox "Localidad" [required] [ref=f5e325]:
                      - /placeholder: ""
                      - text: Madrid
                    - generic [ref=f5e326]:
                      - generic [ref=f5e327]: Localidad
                      - generic [aria-hidden] [ref=f5e328]: "*"
                    - group [aria-hidden]
                  - generic [ref=f5e331]:
                    - generic [ref=f5e332]:
                      - textbox "Latitud" [ref=f5e333]:
                        - /placeholder: ""
                        - text: "40.4532"
                      - generic [ref=f5e334]: Latitud
                      - group [aria-hidden]
                    - paragraph [ref=f5e338]: Ubicación de citas presenciales
                  - generic [ref=f5e340]:
                    - generic [ref=f5e341]:
                      - textbox "Longitud" [ref=f5e342]:
                        - /placeholder: ""
                        - text: "-3.6904"
                      - generic [ref=f5e343]: Longitud
                      - group [aria-hidden]
                    - paragraph [ref=f5e347]: Ubicación de citas presenciales
                - generic [ref=f5e349]:
                  - generic [ref=f5e351]:
                    - paragraph [ref=f5e352]: Idiomas
                    - heading "Idiomas disponibles para los trámites de la entidad" [level=2] [ref=f5e353]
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
                          - combobox "Idioma principal": English
                          - generic [ref=f5e424]: Idioma principal
                        - group [aria-hidden]
                  - generic [ref=f5e428]:
                    - paragraph [ref=f5e429]: Firma
                    - heading "Sistemas de firma disponibles para los trámites de la entidad." [level=2] [ref=f5e430]
                    - generic [ref=f5e431]:
                      - generic [ref=f5e432]:
                        - paragraph [ref=f5e433]: Firmas disponibles
                        - generic [ref=f5e434]:
                          - generic [ref=f5e436]:
                            - checkbox "Uanataca (Opción comercial)" [checked] [disabled] [ref=f5e439]
                            - paragraph [ref=f5e440]: Uanataca (Opción comercial)
                          - generic [ref=f5e442]:
                            - checkbox "AutoFirma" [checked] [disabled] [ref=f5e445]
                            - paragraph [ref=f5e446]: AutoFirma
                      - generic [ref=f5e447]:
                        - paragraph [ref=f5e448]: Firmas disponibles para el profesional
                        - generic [ref=f5e449]:
                          - generic [ref=f5e451]:
                            - checkbox "Uanataca (Opción comercial)" [disabled] [ref=f5e454]
                            - paragraph [ref=f5e455]: Uanataca (Opción comercial)
                          - generic [ref=f5e457]:
                            - checkbox "AutoFirma" [checked] [disabled] [ref=f5e460]
                            - paragraph [ref=f5e461]: AutoFirma
          - generic [ref=f5e463]:
            - generic [ref=f5e464] [cursor=pointer]: Aviso legal y Términos y condiciones de uso
            - generic [ref=f5e465] [cursor=pointer]: Política de privacidad de Councilbox Technology S.L.
  - generic [ref=f5e466]:
    - generic [ref=f5e470]:
      - generic [ref=f5e471]: Nueva versión OVAC 8.8
      - generic [ref=f5e472]:
        - generic [ref=f5e473]: Hemos actualizado la aplicación a su última versión para ofrecerte una mejor experiencia. Esta actualización incluye importantes mejoras, correcciones de errores y optimizaciones que harán más fácil y agradable su uso.
        - generic [ref=f5e474]: Revisar novedades
    - button [ref=f5e480] [cursor=pointer]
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