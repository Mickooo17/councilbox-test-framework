# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/procedures/procedureTests.spec.ts >> Procedures - Configuration & Documentation Tab Tests >> Verify new add consent window is added to create the procedures page @OVAC-4890 @regression
- Location: tests/procedures/procedureTests.spec.ts:535:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('dialog').filter({ hasText: /Add procedure step|Consents|Consentimientos|Añadir paso del procedimiento/i }).first()
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('dialog').filter({ hasText: /Add procedure step|Consents|Consentimientos|Añadir paso del procedimiento/i }).first() with timeout 10000ms
  - waiting for getByRole('dialog').filter({ hasText: /Add procedure step|Consents|Consentimientos|Añadir paso del procedimiento/i }).first()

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
- text:   Automation Procedure 674087
- button "Help": 
- paragraph: Video-appointment
- text:  Draft
- button "button": 
- button "Previous"
- button "Continue "
- navigation "Progress":
  - list:
    - listitem:
      - button "Details (done)":
        - paragraph: Details
        - text: (done)
    - listitem:
      - button "Entities (done)":
        - paragraph: Entities
        - text: (done)
    - listitem:
      - button "Steps of the procedure (actual)":
        - paragraph: Steps of the procedure
        - text: (actual)
    - listitem:
      - button "Documentation":
        - paragraph: Documentation
    - listitem:
      - button "Configuration":
        - paragraph: Configuration
    - listitem:
      - button "Review":
        - paragraph: Review
- text: Free
- combobox "Navigation": Free
- text: Navigation
- button "Help": 
- text: The procedure does not require any associated consent.
- button "Add"
- text: Legal notice and Terms and conditions of use Privacy policy  0 selected
- img
- text: New version OVAC 8.8 We have updated the app to the latest version to offer you a better experience. This update includes important improvements, error corrections and optimizations so that use will be easier and friendlier. Review upgrades
- button
```

# Test source

```ts
  456 |         await proceduresPage.selectVideoAppointmentProcedure();
  457 | 
  458 |         // 5. Populate Name only, leave Description field empty
  459 |         await proceduresPage.procedureNameInput.fill(procedureData.name);
  460 |         await proceduresPage.procedureDescriptionEditor.fill('');
  461 | 
  462 |         // 6. Verify Continue button is disabled when Description is empty
  463 |         expect(await proceduresPage.continueButton.isDisabled()).toBe(true);
  464 |     });
  465 | 
  466 |     test('The user is able to save all changes by clicking on the Continue button - Details tab @XR-1374 @OVAC-5264 @regression', async ({ proceduresPage, page }) => {
  467 |         // 1-4. Open create procedure drawer and select Video-appointment
  468 |         await proceduresPage.openCreateProcedureDrawer();
  469 |         await proceduresPage.selectVideoAppointmentProcedure();
  470 | 
  471 |         // 5. Fill valid Name and Description
  472 |         await proceduresPage.procedureNameInput.fill(procedureData.name);
  473 |         await proceduresPage.procedureDescriptionEditor.fill(procedureData.description);
  474 |         await expect(proceduresPage.continueButton).toBeEnabled({ timeout: 5000 });
  475 | 
  476 |         // Click Continue and verify advancement to next step
  477 |         await proceduresPage.clickContinue();
  478 |         await page.waitForURL(/.*\/companies/i, { timeout: 15000 });
  479 |         expect(page.url()).toContain('/companies');
  480 |     });
  481 | 
  482 |     test('When creating appointment and navigating to the Details step the URL is changing properly @XR-2475 @OVAC-4926 @regression', async ({ proceduresPage, page }) => {
  483 |         // 1-3. Navigate to Procedures page
  484 |         // 4. Start creation flow and select Video-appointment
  485 |         await proceduresPage.openCreateProcedureDrawer();
  486 |         await proceduresPage.selectVideoAppointmentProcedure();
  487 | 
  488 |         // 5. Observe URL - verify /procedures/new route
  489 |         await page.waitForTimeout(500);
  490 |         expect(page.url()).toMatch(/.*\/procedures\/new.*/i);
  491 |     });
  492 | 
  493 |     test('When creating appointment and navigating to the Consents step the URL is changing properly @XR-2473 @OVAC-4934 @regression', async ({ proceduresPage, page }) => {
  494 |         // 1-4. Start creation flow and populate Details
  495 |         await proceduresPage.openCreateProcedureDrawer();
  496 |         await proceduresPage.selectVideoAppointmentProcedure();
  497 |         await proceduresPage.procedureNameInput.fill(procedureData.name);
  498 |         await proceduresPage.procedureDescriptionEditor.fill(procedureData.description);
  499 |         await proceduresPage.clickContinue();
  500 | 
  501 |         // 5. Click Continue from Companies step to Consents step
  502 |         await proceduresPage.clickContinue();
  503 |         await page.waitForURL(/.*\/consents/i, { timeout: 15000 });
  504 | 
  505 |         // 6. Observe URL - verify /consents is in the URL
  506 |         expect(page.url()).toContain('/consents');
  507 |     });
  508 | 
  509 |     test('When creating appointment and navigating to the "Documentation" step - the URL is changing properly /documentation is added at the end of the URL @XR-2471 @OVAC-4929 @regression', async ({ proceduresPage, page }) => {
  510 |         // 1-4. Start creation flow and populate Details
  511 |         await proceduresPage.openCreateProcedureDrawer();
  512 |         await proceduresPage.selectVideoAppointmentProcedure();
  513 |         await proceduresPage.procedureNameInput.fill(procedureData.name);
  514 |         await proceduresPage.procedureDescriptionEditor.fill(procedureData.description);
  515 |         await proceduresPage.clickContinue();
  516 | 
  517 |         // 5. Click Continue from Companies step to Consents step
  518 |         await proceduresPage.clickContinue();
  519 |         await page.waitForURL(/.*\/consents/i, { timeout: 15000 });
  520 | 
  521 |         // 6. Click Continue from Consents step to Documentation step
  522 |         await proceduresPage.clickContinue();
  523 |         await page.waitForURL(/.*\/documentation/i, { timeout: 15000 });
  524 | 
  525 |         // 7. Observe URL - verify /documentation is at the end of the URL
  526 |         expect(page.url()).toMatch(/.*\/documentation(\?.*)?$/i);
  527 |     });
  528 | 
  529 |     test('User is able to click on the \'Procedures\' button @OVAC-5625 @regression', async ({ proceduresPage, page }) => {
  530 |         await proceduresPage.proceduresButton.click();
  531 |         await expect(page).toHaveURL(/.*\/procedures/i, { timeout: 15000 });
  532 |         await expect(proceduresPage.addProcedureButton).toBeVisible({ timeout: 10000 });
  533 |     });
  534 | 
  535 |     test('Verify new add consent window is added to create the procedures page @OVAC-4890 @regression', async ({ proceduresPage, page }) => {
  536 |         // 1-4. Start creation flow and populate Details
  537 |         await proceduresPage.openCreateProcedureDrawer();
  538 |         await proceduresPage.selectVideoAppointmentProcedure();
  539 |         await proceduresPage.procedureNameInput.fill(procedureData.name);
  540 |         await proceduresPage.procedureDescriptionEditor.fill(procedureData.description);
  541 |         await proceduresPage.clickContinue();
  542 | 
  543 |         // 5. Click Continue from Companies step to Consents step
  544 |         await proceduresPage.clickContinue();
  545 |         await page.waitForURL(/.*\/consents/i, { timeout: 15000 });
  546 | 
  547 |         // 6. Click Add button to open add consent window / drawer
  548 |         const addConsentBtn = page.getByRole('button', { name: /^Add$|^Añadir$/i })
  549 |             .or(page.locator('.MuiFab-root, button.MuiFab-primary'))
  550 |             .first();
  551 |         await addConsentBtn.waitFor({ state: 'visible', timeout: 10000 });
  552 |         await addConsentBtn.click({ force: true });
  553 | 
  554 |         // 7. Verify add procedure step / consent dialog is visible with Consents option
  555 |         const stepDialog = page.getByRole('dialog').filter({ hasText: /Add procedure step|Consents|Consentimientos|Añadir paso del procedimiento/i }).first();
> 556 |         await expect(stepDialog).toBeVisible({ timeout: 10000 });
      |                                  ^ Error: expect(locator).toBeVisible() failed
  557 |         await expect(stepDialog.getByText(/Consents|Consentimientos/i).first()).toBeVisible({ timeout: 5000 });
  558 |     });
  559 | 
  560 |     test('When creating appointment and navigating to the "Configuration" step - the URL is changing properly /configuration is added at the end of the URL @OVAC-4930 @regression', async ({ proceduresPage, page }) => {
  561 |         await proceduresPage.openCreateProcedureDrawer();
  562 |         await proceduresPage.selectVideoAppointmentProcedure();
  563 |         await proceduresPage.procedureNameInput.fill(procedureData.name);
  564 |         await proceduresPage.procedureDescriptionEditor.fill(procedureData.description);
  565 |         await proceduresPage.clickContinue();
  566 |         await proceduresPage.clickContinue();
  567 |         await page.waitForURL(/.*\/consents/i, { timeout: 15000 });
  568 |         await proceduresPage.clickContinue();
  569 |         await page.waitForURL(/.*\/documentation/i, { timeout: 15000 });
  570 |         await proceduresPage.clickContinue();
  571 |         await page.waitForURL(/.*\/configuration/i, { timeout: 15000 });
  572 |         expect(page.url()).toMatch(/.*\/configuration(\?.*)?$/i);
  573 |     });
  574 | 
  575 |     test('When creating appointment and navigating to the "Review" step - the URL is changing properly /review is added at the end of the URL @OVAC-4924 @regression', async ({ proceduresPage, page }) => {
  576 |         await proceduresPage.openCreateProcedureDrawer();
  577 |         await proceduresPage.selectVideoAppointmentProcedure();
  578 |         await proceduresPage.procedureNameInput.fill(procedureData.name);
  579 |         await proceduresPage.procedureDescriptionEditor.fill(procedureData.description);
  580 |         await proceduresPage.clickContinue();
  581 |         await proceduresPage.clickContinue();
  582 |         await page.waitForURL(/.*\/consents/i, { timeout: 15000 });
  583 |         await proceduresPage.clickContinue();
  584 |         await page.waitForURL(/.*\/documentation/i, { timeout: 15000 });
  585 |         await proceduresPage.clickContinue();
  586 |         await page.waitForURL(/.*\/configuration/i, { timeout: 15000 });
  587 |         await proceduresPage.clickContinue();
  588 |         await page.waitForURL(/.*\/review/i, { timeout: 15000 });
  589 |         expect(page.url()).toMatch(/.*\/review(\?.*)?$/i);
  590 |     });
  591 | 
  592 |     test('Verify that all fields on the Configuration tab are displayed while creating the procedure - Procedure @OVAC-5029 @regression', async ({ proceduresPage, page }) => {
  593 |         await proceduresPage.openCreateProcedureDrawer();
  594 |         await proceduresPage.selectVideoAppointmentProcedure();
  595 |         await proceduresPage.procedureNameInput.fill(procedureData.name);
  596 |         await proceduresPage.procedureDescriptionEditor.fill(procedureData.description);
  597 |         await proceduresPage.clickContinue();
  598 |         await proceduresPage.clickContinue();
  599 |         await page.waitForURL(/.*\/consents/i, { timeout: 15000 });
  600 |         await proceduresPage.clickContinue();
  601 |         await page.waitForURL(/.*\/documentation/i, { timeout: 15000 });
  602 |         await proceduresPage.clickContinue();
  603 |         await page.waitForURL(/.*\/configuration/i, { timeout: 15000 });
  604 | 
  605 |         // Verify Configuration tab sections: General, Languages, Security, Evidence
  606 |         await expect(page.getByRole('heading', { name: /General/i }).first()).toBeVisible({ timeout: 10000 });
  607 |         await expect(page.getByText(/Español|Spanish/i).first()).toBeVisible({ timeout: 5000 });
  608 |         await expect(page.getByText(/English/i).first()).toBeVisible({ timeout: 5000 });
  609 |         await expect(page.getByRole('heading', { name: /Security|Seguridad/i }).or(page.getByText(/Security|Seguridad/i)).first()).toBeVisible({ timeout: 5000 });
  610 |         await expect(page.getByText(/Identificación personal|Personal identification/i).first()).toBeVisible({ timeout: 5000 });
  611 |         await expect(page.getByText(/Grabación|Recording|Evidencias|Evidence/i).first()).toBeVisible({ timeout: 5000 });
  612 | 
  613 |         // Advance to Review
  614 |         await proceduresPage.clickContinue();
  615 |         await page.waitForURL(/.*\/review/i, { timeout: 15000 });
  616 |         expect(page.url()).toMatch(/.*\/review(\?.*)?$/i);
  617 |     });
  618 | 
  619 |     test('Ovac - Browsing beetwen tabs in new Procedure creation @OVAC-5094 @regression', async ({ proceduresPage, page }) => {
  620 |         await proceduresPage.openCreateProcedureDrawer();
  621 |         await proceduresPage.selectVideoAppointmentProcedure();
  622 |         await proceduresPage.procedureNameInput.fill(procedureData.name);
  623 |         await proceduresPage.procedureDescriptionEditor.fill(procedureData.description);
  624 |         await proceduresPage.clickContinue();
  625 |         await page.waitForURL(/.*\/companies/i, { timeout: 15000 });
  626 | 
  627 |         await proceduresPage.clickStepperTab('Documentation');
  628 |         await page.waitForURL(/.*\/documentation/i, { timeout: 15000 });
  629 |         expect(page.url()).toContain('/documentation');
  630 | 
  631 |         await proceduresPage.clickStepperTab('Configuration');
  632 |         await page.waitForURL(/.*\/configuration/i, { timeout: 15000 });
  633 |         expect(page.url()).toContain('/configuration');
  634 | 
  635 |         await proceduresPage.clickStepperTab('Details');
  636 |         await page.waitForURL(/.*\/details/i, { timeout: 15000 });
  637 |         expect(page.url()).toContain('/details');
  638 |     });
  639 | 
  640 |     test('Without the consents, new procedures can be created - Procedures @OVAC-5293 @regression', async ({ proceduresPage, page }) => {
  641 |         test.slow();
  642 |         await proceduresPage.openCreateProcedureDrawer();
  643 |         await proceduresPage.selectVideoAppointmentProcedure();
  644 |         await proceduresPage.procedureNameInput.fill(procedureData.name);
  645 |         await proceduresPage.procedureDescriptionEditor.fill(procedureData.description);
  646 |         await proceduresPage.clickContinue();
  647 |         await proceduresPage.clickContinue();
  648 |         await page.waitForURL(/.*\/consents/i, { timeout: 15000 });
  649 | 
  650 |         await proceduresPage.clickContinue();
  651 |         await page.waitForURL(/.*\/documentation/i, { timeout: 15000 });
  652 |         await proceduresPage.clickContinue();
  653 |         await page.waitForURL(/.*\/configuration/i, { timeout: 15000 });
  654 |         await proceduresPage.clickContinue();
  655 |         await page.waitForURL(/.*\/review/i, { timeout: 15000 });
  656 | 
```