# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/activity/activityTests.spec.ts >> Activity & Dashboard Tests >> The user can select the desired user from an "Assign" drop-down list @XR-2404 @OVAC-5561 @regression
- Location: tests/activity/activityTests.spec.ts:208:7

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('.cbx-selectInput-container').filter({ hasText: /Users|Usuarios/i }).first()
Expected substring: "Álex González Prof"
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toContainText" locator('.cbx-selectInput-container').filter({ hasText: /Users|Usuarios/i }).first() with timeout 5000ms
  - waiting for locator('.cbx-selectInput-container').filter({ hasText: /Users|Usuarios/i }).first()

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
- text: © 2026 v8.8.1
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
- tablist "Pestañas":
  - tab "Appointments" [selected]:
    - paragraph: Appointments
  - tab "In-person appointments":
    - paragraph: In-person appointments
  - tab "Processes":
    - paragraph: Processes
  - tab "Data by participant":
    - paragraph: Data by participant
  - tab "Record search engine":
    - paragraph: Record search engine
  - tab "Gamification":
    - paragraph: Gamification
- button "Apply"
- text: This month
- combobox "Campo de texto": This month
- text: All entities
- combobox "Entities": All entities
- text: Entities All procedures
- combobox "Types of procedures": All procedures
- text: Types of procedures
- combobox "Users" [expanded]: Álex González Prof
- text: Users
- button "Open options"
- button "Botón": 
- button "Botón": 
- button "Help": 
- button "Export"
- text: November, 2026  
- img
- text: 460 Total appointments
- button "Botón": 
- img
- text: 00:03:00 Average per session
- button "Botón": 
- img
- text: 15:11:00 Average advance
- img
- text: 5.00 High satisfaction
- heading "Appointments" [level=1]
- img
- text: Alerts
- img
- text: · Not designated · In progress · In pause · Without notice · Delay
- button "Details" [disabled]
- text: Total Occupation
- img
- heading "0%" [level=2]
- paragraph: Occupation
- text: · Appointments scheduled · Slots available Most requested procedures
- img
- text: Statuses
- img
- text: · Confirmed · In progress · In pause · Pending report · Completed · Canceled Total Canceled
- img
- heading "20%" [level=2]
- paragraph: Cancellation
- text: · Canceled · Programmed or carried out Reason for the cancellation
- img
- button "Details"
- text: Resolution statuses
- img
- heading "2" [level=2]
- paragraph: Resolution statuses
- text: · In progress - Pending notary review
- img
- text: 92.86% Computer appointments
- img
- text: 7.14% Phone appointments Operating Systems used
- img
- text: Frequently used browsers
- img
- text: Biometric identification
- img
- paragraph
- text: · Canceled by the participant
- button "Details"
- text: Legal notice and Terms and conditions of use Privacy policy
- img
- text: New version OVAC 8.8 We have updated the app to the latest version to offer you a better experience. This update includes important improvements, error corrections and optimizations so that use will be easier and friendlier. Review upgrades
- button
- listbox:
  - option "checkbox All":
    - paragraph:
      - checkbox "checkbox"
      - text: All
  - option "checkbox Admin Prof Mo ":
    - paragraph:
      - checkbox "checkbox"
      - text: Admin Prof Mo 
  - option "checkbox Álex González Prof" [selected]:
    - paragraph:
      - checkbox "checkbox" [checked]
      - text: Álex González Prof
  - option "checkbox Ammar Professional":
    - paragraph:
      - checkbox "checkbox"
      - text: Ammar Professional
  - option "checkbox Ammar Profressional ":
    - paragraph:
      - checkbox "checkbox"
      - text: Ammar Profressional 
  - option "checkbox Ammar Qa ":
    - paragraph:
      - checkbox "checkbox"
      - text: Ammar Qa 
  - option "checkbox AmmarProfi AmmarProfi":
    - paragraph:
      - checkbox "checkbox"
      - text: AmmarProfi AmmarProfi
  - option "checkbox Calendar Useredovs ":
    - paragraph:
      - checkbox "checkbox"
      - text: Calendar Useredovs 
  - option "checkbox dzenan admin agent":
    - paragraph:
      - checkbox "checkbox"
      - text: dzenan admin agent
  - option "checkbox Dzenan Dzakmic Agent with Video":
    - paragraph:
      - checkbox "checkbox"
      - text: Dzenan Dzakmic Agent with Video
  - option "checkbox dzenan ticket dzakmic ":
    - paragraph:
      - checkbox "checkbox"
      - text: dzenan ticket dzakmic 
  - option "checkbox Emiliano R":
    - paragraph:
      - checkbox "checkbox"
      - text: Emiliano R
  - option "checkbox Faruk Kapidzic DIA":
    - paragraph:
      - checkbox "checkbox"
      - text: Faruk Kapidzic DIA
  - option "checkbox Iñaki Agente de cita":
    - paragraph:
      - checkbox "checkbox"
      - text: Iñaki Agente de cita
  - option "checkbox Iñaki Prueba QADEV":
    - paragraph:
      - checkbox "checkbox"
      - text: Iñaki Prueba QADEV
  - option "checkbox Iñaki Villaverde ADMINPROF":
    - paragraph:
      - checkbox "checkbox"
      - text: Iñaki Villaverde ADMINPROF
  - option "checkbox Iñaki Villaverde qadev4":
    - paragraph:
      - checkbox "checkbox"
      - text: Iñaki Villaverde qadev4
  - option "checkbox Jaime Barreiro Villar":
    - paragraph:
      - checkbox "checkbox"
      - text: Jaime Barreiro Villar
  - option "checkbox Jaime Barreiro Villarr":
    - paragraph:
      - checkbox "checkbox"
      - text: Jaime Barreiro Villarr
  - option "checkbox Lex Fridman ":
    - paragraph:
      - checkbox "checkbox"
      - text: Lex Fridman 
  - option "checkbox Mo Professional+1":
    - paragraph:
      - checkbox "checkbox"
      - text: Mo Professional+1
  - option "checkbox Mo Admin Professional + 4":
    - paragraph:
      - checkbox "checkbox"
      - text: Mo Admin Professional + 4
  - option "checkbox Mo Admin-Professional Role":
    - paragraph:
      - checkbox "checkbox"
      - text: Mo Admin-Professional Role
  - option "checkbox Mo Professional":
    - paragraph:
      - checkbox "checkbox"
      - text: Mo Professional
  - option "checkbox Mo Professional + 3":
    - paragraph:
      - checkbox "checkbox"
      - text: Mo Professional + 3
  - option "checkbox New prof npeof":
    - paragraph:
      - checkbox "checkbox"
      - text: New prof npeof
  - option "checkbox ok ok":
    - paragraph:
      - checkbox "checkbox"
      - text: ok ok
  - option "checkbox Patricia Admin Prof":
    - paragraph:
      - checkbox "checkbox"
      - text: Patricia Admin Prof
  - option "checkbox Patricia Professional":
    - paragraph:
      - checkbox "checkbox"
      - text: Patricia Professional
  - option "checkbox PROF PROFA ":
    - paragraph:
      - checkbox "checkbox"
      - text: PROF PROFA 
  - option "checkbox QA QA":
    - paragraph:
      - checkbox "checkbox"
      - text: QA QA
  - option "checkbox Santis AF":
    - paragraph:
      - checkbox "checkbox"
      - text: Santis AF
  - option "checkbox santyi profesional":
    - paragraph:
      - checkbox "checkbox"
      - text: santyi profesional
  - option "checkbox Xose Soporte":
    - paragraph:
      - checkbox "checkbox"
      - text: Xose Soporte
```

# Test source

```ts
  300 |       // Verify core labels in the Details section
  301 |       await expect(accordionDetails.getByText(/Dates|Fechas/i).first()).toBeVisible({ timeout: 5000 });
  302 |       await expect(accordionDetails.getByText(/Assignment|Asignación/i).first()).toBeVisible({ timeout: 5000 });
  303 |       await expect(accordionDetails.getByText(/Request|Petición/i).first()).toBeVisible({ timeout: 5000 });
  304 |       await expect(accordionDetails.getByText(/Appointment|Cita/i).first()).toBeVisible({ timeout: 5000 });
  305 |       await expect(accordionDetails.getByText(/Duration|Duración/i).first()).toBeVisible({ timeout: 5000 });
  306 |     }, {
  307 |       subtitle: 'Validate Dates, Assignment, Request, Appointment, and Duration'
  308 |     });
  309 |   }
  310 | 
  311 |   /**
  312 |    * Navigates directly to the Dashboard Councils view (XR-2686 / XR-2408 / XR-2407 / XR-2406 / XR-2405 / XR-2404).
  313 |    */
  314 |   async navigateToDashboardCouncils(companyId: number = 1112) {
  315 |     await test.step(`Navigate to Dashboard Councils page for company #${companyId}`, async () => {
  316 |       await this.dismissToastOrModal();
  317 |       await this.page.goto(resolveCompanyUrl(companyId, 'activity/dashboardCouncils'), { waitUntil: 'domcontentloaded' });
  318 |       await this.page.waitForURL(/.*\/activity\/dashboardCouncils/i, { timeout: 15000 });
  319 |       await this.dismissToastOrModal();
  320 |       await this.page.locator('.MuiCircularProgress-root').waitFor({ state: 'hidden', timeout: 15000 }).catch(() => {});
  321 |       await this.page.waitForTimeout(500);
  322 |     });
  323 |   }
  324 | 
  325 |   /**
  326 |    * Opens the Date filter on Dashboard and selects an option (XR-2686).
  327 |    */
  328 |   async selectDashboardDateFilter(optionText: string | RegExp = /This week|Esta semana/i) {
  329 |     await test.step(`Select Dashboard Date filter option: ${optionText}`, async () => {
  330 |       await this.dismissToastOrModal();
  331 |       const dateContainer = this.page.locator('.cbx-selectInput-container').filter({ hasText: /month|mes|hoy|today|week|semana/i }).first();
  332 |       await dateContainer.waitFor({ state: 'visible', timeout: 10000 });
  333 |       await dateContainer.click();
  334 |       await this.page.waitForTimeout(400);
  335 | 
  336 |       const option = this.page.locator('[role="option"], li.MuiMenuItem-root').filter({ hasText: optionText }).first();
  337 |       await option.waitFor({ state: 'visible', timeout: 5000 });
  338 |       await option.click();
  339 |       await this.page.waitForTimeout(400);
  340 |     });
  341 |   }
  342 | 
  343 |   /**
  344 |    * Applies the selected filters on the Dashboard (XR-2686 / XR-2404).
  345 |    */
  346 |   async applyDashboardFilters() {
  347 |     await test.step('Apply Dashboard filters', async () => {
  348 |       const applyBtn = this.page.getByRole('button', { name: /^Apply$|^Aplicar$/i }).first();
  349 |       if (await applyBtn.isEnabled({ timeout: 2000 }).catch(() => false)) {
  350 |         await applyBtn.click();
  351 |         await this.page.waitForTimeout(1000);
  352 |       }
  353 |     });
  354 |   }
  355 | 
  356 |   /**
  357 |    * Verifies that the Date filter displays the selected option (XR-2686).
  358 |    */
  359 |   async verifyDashboardDateFilter(expectedText: string | RegExp) {
  360 |     await test.step(`Verify Dashboard Date filter displays: ${expectedText}`, async () => {
  361 |       const dateContainer = this.page.locator('.cbx-selectInput-container').filter({ hasText: /month|mes|hoy|today|week|semana/i }).first();
  362 |       await expect(dateContainer).toContainText(expectedText, { timeout: 5000 });
  363 |     });
  364 |   }
  365 | 
  366 |   /**
  367 |    * Selects an assign user from the Assign dropdown filter on Dashboard (XR-2404 / OVAC-5561).
  368 |    */
  369 |   async selectDashboardAssignUser(userText?: string | RegExp): Promise<string> {
  370 |     return await test.step('Select user from Assign dropdown filter', async () => {
  371 |       await this.dismissToastOrModal();
  372 |       const userContainer = this.page.getByRole('combobox', { name: /Users|Usuarios/i })
  373 |         .or(this.page.locator('.cbx-selectInput-container').filter({ hasText: /Users|Usuarios/i }))
  374 |         .first();
  375 |       await userContainer.waitFor({ state: 'visible', timeout: 10000 });
  376 |       await userContainer.click();
  377 |       await this.page.waitForTimeout(400);
  378 | 
  379 |       const optionsContainer = this.page.locator('[role="listbox"], .cbx-selectInput-options-container-open, ul.cbx-selectInput-options').first();
  380 |       if (!(await optionsContainer.isVisible().catch(() => false))) {
  381 |         await userContainer.click();
  382 |         await this.page.waitForTimeout(400);
  383 |       }
  384 |       await expect(optionsContainer).toBeVisible({ timeout: 5000 });
  385 | 
  386 |       const targetOption = userText
  387 |         ? optionsContainer.locator('li[role="option"]').filter({ hasText: userText }).first()
  388 |         : optionsContainer.locator('li[role="option"]').nth(1);
  389 | 
  390 |       await targetOption.waitFor({ state: 'visible', timeout: 5000 });
  391 |       const selectedText = (await targetOption.innerText()).trim();
  392 |       await targetOption.click();
  393 |       await this.page.waitForTimeout(300);
  394 | 
  395 |       // Close dropdown
  396 |       await this.page.keyboard.press('Escape');
  397 |       await this.page.waitForTimeout(400);
  398 | 
  399 |       // Verify user container reflects selected option
> 400 |       await expect(this.page.locator('.cbx-selectInput-container').filter({ hasText: /Users|Usuarios/i }).first()).toContainText(selectedText, { timeout: 5000 });
      |                                                                                                                    ^ Error: expect(locator).toContainText(expected) failed
  401 |       return selectedText;
  402 |     });
  403 |   }
  404 | 
  405 |   /**
  406 |    * Selects an entity from the All Entities dropdown filter on Dashboard (XR-2402 / OVAC-5565).
  407 |    */
  408 |   async selectDashboardEntityFilter(entityText?: string | RegExp): Promise<string> {
  409 |     return await test.step('Select entity from All Entities dropdown filter', async () => {
  410 |       await this.dismissToastOrModal();
  411 |       const entityContainer = this.page.getByRole('combobox', { name: /Entities|Entidades/i })
  412 |         .or(this.page.locator('.cbx-selectInput-container').filter({ hasText: /Entities|Entidades/i }))
  413 |         .first();
  414 |       await entityContainer.waitFor({ state: 'visible', timeout: 10000 });
  415 |       await entityContainer.click();
  416 |       await this.page.waitForTimeout(400);
  417 | 
  418 |       const optionsContainer = this.page.locator('[role="listbox"], .cbx-selectInput-options-container-open, ul.cbx-selectInput-options').first();
  419 |       if (!(await optionsContainer.isVisible().catch(() => false))) {
  420 |         await entityContainer.click();
  421 |         await this.page.waitForTimeout(400);
  422 |       }
  423 |       await expect(optionsContainer).toBeVisible({ timeout: 5000 });
  424 | 
  425 |       const targetOption = entityText
  426 |         ? optionsContainer.locator('li[role="option"]').filter({ hasText: entityText }).first()
  427 |         : optionsContainer.locator('li[role="option"]').nth(1);
  428 | 
  429 |       await targetOption.waitFor({ state: 'visible', timeout: 5000 });
  430 |       const selectedText = (await targetOption.innerText()).trim();
  431 |       await targetOption.click();
  432 |       await this.page.waitForTimeout(300);
  433 | 
  434 |       // Close dropdown
  435 |       await this.page.keyboard.press('Escape');
  436 |       await this.page.waitForTimeout(400);
  437 | 
  438 |       // Verify entity container reflects selection
  439 |       await expect(this.page.locator('.cbx-selectInput-container').filter({ hasText: /Entities|Entidades/i }).first()).toContainText(selectedText, { timeout: 5000 });
  440 |       return selectedText;
  441 |     });
  442 |   }
  443 | 
  444 |   /**
  445 |    * Selects a procedure from the All Procedures dropdown filter on Dashboard (XR-2403 / OVAC-5567).
  446 |    */
  447 |   async selectDashboardProcedureFilter(procText?: string | RegExp): Promise<string> {
  448 |     return await test.step('Select procedure from All Procedures dropdown filter', async () => {
  449 |       await this.dismissToastOrModal();
  450 |       const procContainer = this.page.getByRole('combobox', { name: /Types of procedures|procedimientos/i })
  451 |         .or(this.page.locator('.cbx-selectInput-container').filter({ hasText: /procedures|procedimientos/i }))
  452 |         .first();
  453 |       await procContainer.waitFor({ state: 'visible', timeout: 10000 });
  454 |       await procContainer.click();
  455 |       await this.page.waitForTimeout(400);
  456 | 
  457 |       const optionsContainer = this.page.locator('[role="listbox"], .cbx-selectInput-options-container-open, ul.cbx-selectInput-options').first();
  458 |       if (!(await optionsContainer.isVisible().catch(() => false))) {
  459 |         await procContainer.click();
  460 |         await this.page.waitForTimeout(400);
  461 |       }
  462 |       await expect(optionsContainer).toBeVisible({ timeout: 5000 });
  463 | 
  464 |       const targetOption = procText
  465 |         ? optionsContainer.locator('li[role="option"]').filter({ hasText: procText }).first()
  466 |         : optionsContainer.locator('li[role="option"]').nth(1);
  467 | 
  468 |       await targetOption.waitFor({ state: 'visible', timeout: 5000 });
  469 |       const selectedText = (await targetOption.innerText()).trim();
  470 |       await targetOption.click();
  471 |       await this.page.waitForTimeout(300);
  472 | 
  473 |       // Close dropdown
  474 |       await this.page.keyboard.press('Escape');
  475 |       await this.page.waitForTimeout(400);
  476 | 
  477 |       // Verify procedure container reflects selection
  478 |       await expect(this.page.locator('.cbx-selectInput-container').filter({ hasText: /procedures|procedimientos/i }).first()).toContainText(selectedText, { timeout: 5000 });
  479 |       return selectedText;
  480 |     });
  481 |   }
  482 | 
  483 |   /**
  484 |    * Opens the Dashboard EXPORT button dropdown menu (XR-2969, XR-2884, XR-2885).
  485 |    */
  486 |   async openExportMenu() {
  487 |     await test.step('Open Dashboard Export dropdown menu', async () => {
  488 |       await this.dismissToastOrModal();
  489 |       const exportBtn = this.page.getByRole('button', { name: /^EXPORT$|^EXPORTAR$/i }).first();
  490 |       await exportBtn.waitFor({ state: 'visible', timeout: 10000 });
  491 |       await exportBtn.click();
  492 |       await this.page.waitForTimeout(500);
  493 |     });
  494 |   }
  495 | 
  496 |   /**
  497 |    * Exports Appointments data directly from Dashboard export menu (XR-2969 / OVAC-5278).
  498 |    */
  499 |   async exportAppointmentsData() {
  500 |     await test.step('Click Appointments data in export menu and verify file download', async () => {
```