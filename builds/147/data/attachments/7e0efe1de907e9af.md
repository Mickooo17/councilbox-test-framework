# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/institutions/institutionsTests.spec.ts >> Institutions - Entities, Licenses & Signing Settings Tests >> The "Consumptions" section is presented within the "Details" tab on the institutions page @OVAC-4910 @regression
- Location: tests/institutions/institutionsTests.spec.ts:394:7

# Error details

```
TimeoutError: locator.waitFor: Timeout 10000ms exceeded.
Call log:
  - waiting for locator('button, [role="tab"]').filter({ hasText: /^General$/i }).first() to be visible

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]:
    - button "" [ref=e5] [cursor=pointer]
    - generic [ref=e10]:
      - link [ref=e12] [cursor=pointer]:
        - /url: /company/1112/activity/dashboardCouncils
        - button " Actividade" [ref=e13]:
          - generic [ref=e14]: 
          - generic [ref=e16]: Actividade
      - link [ref=e18] [cursor=pointer]:
        - /url: /company/1112
        - button " Citas" [ref=e19]:
          - generic [ref=e20]: 
          - generic [ref=e22]: Citas
      - link [ref=e24] [cursor=pointer]:
        - /url: /company/1112/managements
        - button " Xestións" [ref=e25]:
          - generic [ref=e26]: 
          - generic [ref=e28]: Xestións
      - link [ref=e30] [cursor=pointer]:
        - /url: /company/1112/procedures
        - button " Trámites" [ref=e31]:
          - generic [ref=e32]: 
          - generic [ref=e34]: Trámites
      - link [ref=e36] [cursor=pointer]:
        - /url: /company/1112/drafts
        - button " Modelos" [ref=e37]:
          - generic [ref=e38]: 
          - generic [ref=e40]: Modelos
      - link [ref=e42] [cursor=pointer]:
        - /url: /company/1112/documentation
        - button " Documentación" [ref=e43]:
          - generic [ref=e44]: 
          - generic [ref=e46]: Documentación
      - link [ref=e48] [cursor=pointer]:
        - /url: /company/1112/entities
        - button " Entidades" [ref=e49]:
          - generic [ref=e50]: 
          - generic [ref=e52]: Entidades
      - link [ref=e54] [cursor=pointer]:
        - /url: /company/1112/users
        - button " Usuarios" [ref=e55]:
          - generic [ref=e56]: 
          - generic [ref=e58]: Usuarios
    - generic [ref=e60]:
      - img "CBX white Logo" [ref=e61]
      - generic [ref=e62]: © 2026 v8.8.4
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
              - img "Logo Oficina Virtual de Atención á Cidadanía" [ref=e89]
              - generic [ref=e90]: 
    - generic [ref=e93]:
      - generic [ref=e95]:
        - generic [ref=e96]:
          - button "Botón" [ref=e98] [cursor=pointer]:
            - generic [ref=e99]: 
          - generic [ref=e100]:
            - img "Logo undefined" [ref=e103]
            - heading "Grupo Castelar Servicios Legales y Financieros S.A" [level=1] [ref=e104]
        - generic [ref=e105]:
          - button "Axuda" [ref=e106] [cursor=pointer]:
            - generic [ref=e107]: 
          - paragraph [ref=e112]: Organización
          - button "Gardar" [ref=e114] [cursor=pointer]:
            - generic [ref=e115]:
              - generic [ref=e117]: 
              - generic [ref=e118]: Gardar
      - generic [ref=e119]:
        - generic [ref=e120]:
          - list [ref=e123]:
            - listitem [ref=e124]:
              - button "Xeral " [ref=e125] [cursor=pointer]:
                - generic [ref=e126]: Xeral
                - generic [ref=e127]: 
            - listitem [ref=e129]:
              - button "Administración " [ref=e130] [cursor=pointer]:
                - generic [ref=e131]: Administración
                - generic [ref=e132]: 
            - listitem [ref=e134]:
              - button "Personalización " [ref=e135] [cursor=pointer]:
                - generic [ref=e136]: Personalización
                - generic [ref=e137]: 
          - generic [ref=e142]:
            - tablist "Pestañas" [ref=e146]:
              - tab [selected] [ref=e147] [cursor=pointer]:
                - paragraph [ref=e149]: Detalles
              - tab [ref=e150] [cursor=pointer]:
                - paragraph [ref=e152]: Usuarios
              - tab [ref=e153] [cursor=pointer]:
                - paragraph [ref=e155]: Plan
              - tab [ref=e156] [cursor=pointer]:
                - paragraph [ref=e158]: Marcadores
              - tab [ref=e159] [cursor=pointer]:
                - paragraph [ref=e161]: Quioscos
            - generic [ref=e168]:
              - button "Axuda" [ref=e170] [cursor=pointer]:
                - generic [ref=e171]: 
              - generic [ref=e172]:
                - heading "Consumos" [level=2] [ref=e173]
                - generic [ref=e174]:
                  - generic [ref=e181]:
                    - generic [ref=e182] [cursor=pointer]:
                      - generic [ref=e183]: Este mes
                      - combobox "Data": Este mes
                      - generic [ref=e184]: Data
                    - group [aria-hidden]
                  - generic [ref=e187]:
                    - generic [ref=e189]:
                      - generic [ref=e190]: SMS
                      - generic [ref=e191]: "0"
                    - generic [ref=e193]:
                      - generic [ref=e194]: Uanataca (sinatura)
                      - generic [ref=e195]: "0"
                    - generic [ref=e197]:
                      - generic [ref=e198]: Autofirma
                      - generic [ref=e199]: "0"
                    - generic [ref=e201]:
                      - generic [ref=e202]: Biometría
                      - generic [ref=e203]: "0"
                  - paragraph [ref=e206]: Roles
                  - generic [ref=e207]:
                    - generic [ref=e208]:
                      - paragraph [ref=e209]: Administrador global
                      - generic [ref=e210]:
                        - generic [ref=e211]: "1"
                        - generic [ref=e212]: /1
                        - generic [ref=e213]: 
                    - generic [ref=e217]:
                      - paragraph [ref=e218]: Quiosco
                      - generic [ref=e219]:
                        - generic [ref=e220]: "0"
                        - generic [ref=e221]: /1
              - generic [ref=e227]:
                - heading "Configuración" [level=2] [ref=e229]
                - generic [ref=e231]:
                  - generic [ref=e232]:
                    - textbox "Nome / Razón social" [required] [ref=e233]:
                      - /placeholder: ""
                      - text: Grupo Castelar Servicios Legales y Financieros S.A
                    - generic [ref=e234]:
                      - generic [ref=e235]: Nome / Razón social
                      - generic [aria-hidden] [ref=e236]: "*"
                    - group [aria-hidden]
                  - paragraph [ref=e239]: Nome visible de cara ao participante en avisos e interface
                - generic [ref=e242]:
                  - textbox "NIF" [ref=e243]:
                    - /placeholder: ""
                    - text: A82345678
                  - generic [ref=e244]: NIF
                  - group [aria-hidden]
                - generic [ref=e248]:
                  - generic [ref=e249]:
                    - textbox "Correo electrónico de contacto" [ref=e250]:
                      - /placeholder: ""
                      - text: dzenan.dzakmic@councilbox.com
                    - generic [ref=e251]: Correo electrónico de contacto
                    - group [aria-hidden]
                  - paragraph [ref=e255]: Avisos e comunicacións internas
                - generic [ref=e257]:
                  - generic [ref=e258]:
                    - textbox "E-mail de soporte" [ref=e259]:
                      - /placeholder: ""
                      - text: support_1350@grupocastelar.es
                    - generic [ref=e260]: E-mail de soporte
                    - group [aria-hidden]
                  - paragraph [ref=e264]: Correo dispoñible para contacto dos usuarios
                - generic [ref=e267]:
                  - textbox "Identificador externo" [ref=e268]:
                    - /placeholder: ""
                    - text: GRP-CASTELAR-HQ
                  - generic [ref=e269]: Identificador externo
                  - group [aria-hidden]
                - generic [ref=e273]:
                  - generic [ref=e274]:
                    - textbox "Alias de usuario para videochamadas" [ref=e275]:
                      - /placeholder: ""
                      - text: Grupo Castelar - Corporativo
                    - generic [ref=e276]: Alias de usuario para videochamadas
                    - group [aria-hidden]
                  - paragraph [ref=e280]: O valor deste campo substituirá o nome do usuario na sala de videoatención.
              - generic [ref=e284]:
                - heading "Localización" [level=2] [ref=e286]
                - generic [ref=e289]:
                  - textbox "Enderezo" [required] [ref=e290]:
                    - /placeholder: ""
                    - text: Paseo de la Castellana, 95, Planta 15
                  - generic [ref=e291]:
                    - generic [ref=e292]: Enderezo
                    - generic [aria-hidden] [ref=e293]: "*"
                  - group [aria-hidden]
                - generic [ref=e297]:
                  - textbox "Código postal" [required] [ref=e298]:
                    - /placeholder: ""
                    - text: "28046"
                  - generic [ref=e299]:
                    - generic [ref=e300]: Código postal
                    - generic [aria-hidden] [ref=e301]: "*"
                  - group [aria-hidden]
                - generic [ref=e306]:
                  - generic [ref=e307] [cursor=pointer]:
                    - generic [ref=e308]: España
                    - combobox "País": España
                    - generic [ref=e309]: País
                  - group [aria-hidden]
                - generic [ref=e315]:
                  - generic [ref=e316] [cursor=pointer]:
                    - generic [ref=e317]: Madrid
                    - combobox "Provincia" [required]: Madrid
                    - generic [ref=e318]:
                      - generic [ref=e319]: Provincia
                      - generic [aria-hidden] [ref=e320]: "*"
                  - group [aria-hidden]
                - generic [ref=e324]:
                  - textbox "Localidade" [required] [ref=e325]:
                    - /placeholder: ""
                    - text: Madrid
                  - generic [ref=e326]:
                    - generic [ref=e327]: Localidade
                    - generic [aria-hidden] [ref=e328]: "*"
                  - group [aria-hidden]
                - generic [ref=e331]:
                  - generic [ref=e332]:
                    - textbox "Latitude" [ref=e333]:
                      - /placeholder: ""
                      - text: "40.4532"
                    - generic [ref=e334]: Latitude
                    - group [aria-hidden]
                  - paragraph [ref=e338]: Localización de citas presenciais
                - generic [ref=e340]:
                  - generic [ref=e341]:
                    - textbox "Lonxitude" [ref=e342]:
                      - /placeholder: ""
                      - text: "-3.6904"
                    - generic [ref=e343]: Lonxitude
                    - group [aria-hidden]
                  - paragraph [ref=e347]: Localización de citas presenciais
              - generic [ref=e349]:
                - generic [ref=e351]:
                  - paragraph [ref=e352]: Idiomas
                  - heading "Idiomas dispoñibles para os trámites da entidade" [level=2] [ref=e353]
                  - generic [ref=e354]:
                    - generic [ref=e356]:
                      - img "Logo language-label-es" [ref=e359]
                      - paragraph [ref=e360]: Español
                      - checkbox "Español" [checked] [disabled] [ref=e363]
                    - generic [ref=e365]:
                      - img "Logo language-label-en" [ref=e368]
                      - paragraph [ref=e369]: English
                      - checkbox "English" [checked] [disabled] [ref=e372]
                    - generic [ref=e374]:
                      - img "Logo language-label-gal" [ref=e377]
                      - paragraph [ref=e378]: Galego
                      - checkbox "Galego" [checked] [disabled] [ref=e381]
                    - generic [ref=e383]:
                      - img "Logo language-label-vl" [ref=e386]
                      - paragraph [ref=e387]: Valencià
                      - checkbox "Valencià" [checked] [disabled] [ref=e390]
                    - generic [ref=e392]:
                      - img "Logo language-label-cat" [ref=e395]
                      - paragraph [ref=e396]: Català
                      - checkbox "Català" [checked] [disabled] [ref=e399]
                    - generic [ref=e401]:
                      - img "Logo language-label-it" [ref=e404]
                      - paragraph [ref=e405]: Italiano
                      - checkbox "Italiano" [checked] [disabled] [ref=e408]
                    - generic [ref=e410]:
                      - img "Logo language-label-eu" [ref=e413]
                      - paragraph [ref=e414]: Euskera
                      - checkbox "Euskera" [checked] [disabled] [ref=e417]
                    - generic [ref=e421]:
                      - generic [ref=e422] [cursor=pointer]:
                        - generic [ref=e423]: English
                        - combobox "Idioma principal": English
                        - generic [ref=e424]: Idioma principal
                      - group [aria-hidden]
                - generic [ref=e428]:
                  - paragraph [ref=e429]: Sinatura
                  - heading "Sistemas de sinatura dispoñibles para os trámites da entidade." [level=2] [ref=e430]
                  - generic [ref=e431]:
                    - generic [ref=e432]:
                      - paragraph [ref=e433]: Sinaturas dispoñibles
                      - generic [ref=e434]:
                        - generic [ref=e436]:
                          - checkbox "Uanataca (Opción comercial)" [checked] [disabled] [ref=e439]
                          - paragraph [ref=e440]: Uanataca (Opción comercial)
                        - generic [ref=e442]:
                          - checkbox "AutoFirma" [checked] [disabled] [ref=e445]
                          - paragraph [ref=e446]: AutoFirma
                    - generic [ref=e447]:
                      - paragraph [ref=e448]: Sinaturas dispoñibles para o profesional
                      - generic [ref=e449]:
                        - generic [ref=e451]:
                          - checkbox "Uanataca (Opción comercial)" [disabled] [ref=e454]
                          - paragraph [ref=e455]: Uanataca (Opción comercial)
                        - generic [ref=e457]:
                          - checkbox "AutoFirma" [checked] [disabled] [ref=e460]
                          - paragraph [ref=e461]: AutoFirma
        - generic [ref=e463]:
          - generic [ref=e464] [cursor=pointer]: Legal notice and Terms and conditions of use
          - generic [ref=e465] [cursor=pointer]: Política de privacidade
```

# Test source

```ts
  331 |             await this.page.waitForURL(/\/(companies|entities)\/edit\/\d+/i, { timeout: 10000 });
  332 |         });
  333 |     }
  334 | 
  335 |     /**
  336 |      * Navigates to Administration -> Agenda tab (XR-2697).
  337 |      */
  338 |     async navigateToAdministrationAgenda() {
  339 |         await test.step('Navigate to Administration -> Agenda tab', async () => {
  340 |             const adminTab = this.page.getByRole('button', { name: /Administration|Administración/i }).first();
  341 |             await adminTab.waitFor({ state: 'visible', timeout: 10000 });
  342 |             await adminTab.click();
  343 |             // Administration opens one of its sub-tabs (usually /administration/configuration)
  344 |             await this.page.waitForURL(/\/administration(\/|$)/i, { timeout: 10000 });
  345 | 
  346 |             if (!this.page.url().includes('/administration/schedule')) {
  347 |                 const agendaTab = this.page.locator('button[role="tab"]:has-text("Agenda"), [role="tab"]:has-text("Agenda"), button:has-text("Agenda")').first();
  348 |                 await agendaTab.waitFor({ state: 'visible', timeout: 10000 });
  349 |                 await agendaTab.click();
  350 |             }
  351 |             await this.page.waitForURL(/\/administration\/schedule/i, { timeout: 10000 });
  352 |             await this.page.locator('table tbody tr').first().waitFor({ state: 'visible', timeout: 10000 });
  353 |         });
  354 |     }
  355 | 
  356 |     /**
  357 |      * Opens the edit drawer for the first available schedule period (XR-2697).
  358 |      */
  359 |     async openEditSchedulePeriod() {
  360 |         await test.step('Open edit schedule period drawer', async () => {
  361 |             const firstRow = this.page.locator('table tbody tr').first();
  362 |             await firstRow.waitFor({ state: 'visible', timeout: 10000 });
  363 |             const threeDotsBtn = firstRow.locator('td:last-child button, button:has(.ri-more-2-line), button:has(.ri-more-fill), button:has(.ri-more-2-fill), button[aria-label*="Botón" i]').first();
  364 |             await threeDotsBtn.click();
  365 | 
  366 |             const editOption = this.page.getByRole('button', { name: /Edit|Editar/i })
  367 |                 .or(this.page.locator('#schedule_edit_button, button:has-text("Edit"), [role="menuitem"]:has-text("Edit"), [role="button"]:has-text("Edit")'))
  368 |                 .first();
  369 |             await editOption.waitFor({ state: 'visible', timeout: 5000 });
  370 |             await editOption.click();
  371 |             await expect(this.page.locator('.MuiDrawer-root:visible, [role="dialog"]:visible').last()).toBeVisible({ timeout: 10000 });
  372 |         });
  373 |     }
  374 | 
  375 |     /**
  376 |      * Sets the Minimum notice (advance time) in the schedule period edit drawer (XR-2697).
  377 |      */
  378 |     async setMinimumAdvanceNotice(value: string | number) {
  379 |         await test.step(`Set minimum advance notice to ${value}`, async () => {
  380 |             const noticeInput = this.page.getByRole('spinbutton', { name: /Minimum notice|Antelación mínima/i })
  381 |                 .or(this.page.locator('input[name*="notice" i]'))
  382 |                 .or(this.page.locator('.MuiFormControl-root').filter({ hasText: /Minimum notice|Antelación mínima/i }).locator('input'))
  383 |                 .first();
  384 |             await noticeInput.waitFor({ state: 'visible', timeout: 10000 });
  385 |             await noticeInput.clear();
  386 |             await noticeInput.fill(value.toString());
  387 |         });
  388 |     }
  389 | 
  390 |     /**
  391 |      * Saves the schedule period adjustments (XR-2697).
  392 |      */
  393 |     async saveSchedulePeriod() {
  394 |         await test.step('Save schedule period adjustments', async () => {
  395 |             const saveBtn = this.page.getByRole('button', { name: /Save|Guardar/i })
  396 |                 .or(this.page.locator('#panel-confirm-button-accept, button:has-text("SAVE"), button:has-text("GUARDAR")'))
  397 |                 .first();
  398 |             await saveBtn.waitFor({ state: 'visible', timeout: 5000 });
  399 |             await this.runAndWaitForGraphQL(() => saveBtn.click());
  400 |             await this.dismissToastOrModal();
  401 |         });
  402 |     }
  403 | 
  404 |     private inputInFieldContainer(labelPattern: RegExp): Locator {
  405 |         return this.page
  406 |             .locator('.cbx-inputText-allContainer, .cbx-inputText-container, .MuiFormControl-root')
  407 |             .filter({ hasText: labelPattern })
  408 |             .locator('input')
  409 |             .first();
  410 |     }
  411 | 
  412 |     private async openCompanySettingsSection(topTabPattern?: RegExp, subTabPattern?: RegExp) {
  413 |         await this.dismissToastOrModal();
  414 |         if (!/\/entities\/edit\/\d+/i.test(this.page.url())) {
  415 |             const accountBtn = this.page.locator('#cbx-header-third-dropdown-user')
  416 |                 .or(this.page.getByRole('button', { name: 'Actions Button' }).first())
  417 |                 .first();
  418 |             await accountBtn.waitFor({ state: 'visible', timeout: 10000 });
  419 |             await accountBtn.click();
  420 |             const companyMenuItem = this.page.locator('#user-settings-edit-company');
  421 |             await companyMenuItem.waitFor({ state: 'visible', timeout: 5000 });
  422 |             await companyMenuItem.click();
  423 |             await this.page.waitForURL(/\/(companies|entities)\/edit\/\d+/i, { timeout: 15000 });
  424 |             await this.page.waitForLoadState('networkidle');
  425 |             await this.dismissToastOrModal();
  426 |         }
  427 |         if (topTabPattern) {
  428 |             const topTab = this.page.locator('button, [role="tab"]')
  429 |                 .filter({ hasText: topTabPattern })
  430 |                 .first();
> 431 |             await topTab.waitFor({ state: 'visible', timeout: 10000 });
      |                          ^ TimeoutError: locator.waitFor: Timeout 10000ms exceeded.
  432 |             await topTab.click();
  433 |         }
  434 |         if (subTabPattern) {
  435 |             const subTab = this.page.locator('button, [role="tab"]')
  436 |                 .filter({ hasText: subTabPattern })
  437 |                 .first();
  438 |             await subTab.waitFor({ state: 'visible', timeout: 10000 });
  439 |             await subTab.click();
  440 |             await expect(subTab).toHaveAttribute('aria-selected', 'true', { timeout: 10000 });
  441 |             await this.page.waitForLoadState('networkidle');
  442 |             await this.dismissToastOrModal();
  443 |         }
  444 |     }
  445 | 
  446 |     /**
  447 |      * Navigates to the company settings page (XR-2605 / XR-1626).
  448 |      */
  449 |     async navigateToCompanySettings(_companyId: number = 1112) {
  450 |         await test.step(`Navigate to company #${_companyId} settings page`, async () => {
  451 |             await this.openCompanySettingsSection(/^General$/i, /^Details$|^Detalles$/i);
  452 |         });
  453 |     }
  454 | 
  455 |     /**
  456 |      * Gets the Support Email from company settings (XR-2605).
  457 |      */
  458 |     async getSupportEmail(): Promise<string> {
  459 |         return await test.step('Get current support email', async () => {
  460 |             const supportEmailInput = this.inputInFieldContainer(/Support email|Email de soporte/i);
  461 |             await supportEmailInput.waitFor({ state: 'visible', timeout: 10000 });
  462 |             return await supportEmailInput.inputValue();
  463 |         });
  464 |     }
  465 | 
  466 |     /**
  467 |      * Updates the Support Email in company settings (XR-2605).
  468 |      */
  469 |     async updateSupportEmail(email: string) {
  470 |         await test.step(`Update support email to: ${email}`, async () => {
  471 |             const supportEmailInput = this.inputInFieldContainer(/Support email|Email de soporte/i);
  472 |             await supportEmailInput.waitFor({ state: 'visible', timeout: 10000 });
  473 |             await supportEmailInput.fill(email);
  474 |             await supportEmailInput.blur();
  475 |         });
  476 |     }
  477 | 
  478 |     /**
  479 |      * Saves the company settings form (XR-1626 / XR-2605).
  480 |      */
  481 |     async saveCompanySettings() {
  482 |         await test.step('Save company settings', async () => {
  483 |             const saveBtn = this.page.getByRole('button', { name: /^Save$|^Guardar$/i })
  484 |                 .or(this.page.locator('button').filter({ hasText: /^Save$|^Guardar$/i }))
  485 |                 .first();
  486 |             await saveBtn.waitFor({ state: 'visible', timeout: 5000 });
  487 |             // No wait here: Save without changes shows the toast without sending a mutation, and every
  488 |             // caller goes on with verifyCompanySettingsSavedAlert(), which waits for that toast.
  489 |             await saveBtn.click();
  490 |         });
  491 |     }
  492 | 
  493 |     /**
  494 |      * Verifies the success alert after saving company settings (XR-1626 / XR-2605).
  495 |      */
  496 |     async verifyCompanySettingsSavedAlert() {
  497 |         await test.step('Verify company settings saved alert', async () => {
  498 |             const alert = this.page.locator('[role="status"], [role="alert"], [class*="snackbar"], [class*="toast"]')
  499 |                 .filter({ hasText: /saved successfully|guardado con éxito|correctamente/i })
  500 |                 .first();
  501 |             await expect(alert).toBeVisible({ timeout: 10000 });
  502 |             await expect(alert).toContainText(/saved successfully|guardado con éxito|correctamente/i);
  503 |         });
  504 |     }
  505 | 
  506 |     /**
  507 |      * Gets the company Name input value (OVAC-5741 / XR-1630).
  508 |      */
  509 |     async getCompanyName(): Promise<string> {
  510 |         return await test.step('Get company Name', async () => {
  511 |             const input = this.page.locator('input[name*="name" i], [id*="name" i]').or(
  512 |                 this.inputInFieldContainer(/^Name|^Nombre/i)
  513 |             ).first();
  514 |             await input.waitFor({ state: 'visible', timeout: 10000 });
  515 |             return await input.inputValue();
  516 |         });
  517 |     }
  518 | 
  519 |     /**
  520 |      * Updates the company Name input (OVAC-5741 / XR-1630).
  521 |      */
  522 |     async updateCompanyName(name: string) {
  523 |         await test.step(`Update company name to: ${name}`, async () => {
  524 |             const input = this.page.locator('input[name*="name" i], [id*="name" i]').or(
  525 |                 this.inputInFieldContainer(/^Name|^Nombre/i)
  526 |             ).first();
  527 |             await input.waitFor({ state: 'visible', timeout: 10000 });
  528 |             await input.fill(name);
  529 |             await input.blur();
  530 |         });
  531 |     }
```