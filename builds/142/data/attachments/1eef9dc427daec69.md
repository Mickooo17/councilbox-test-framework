# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/appointments/appointmentsTests.spec.ts >> Appointments Management - Status Verification Tests >> Verify "Type of meetings" filter contains all available appointment types in the appointment list @OVAC-5142 @regression
- Location: tests/appointments/appointmentsTests.spec.ts:578:7

# Error details

```
TimeoutError: locator.waitFor: Timeout 15000ms exceeded.
Call log:
  - waiting for locator('button:has(.ri-equalizer-line)').first() to be visible

```

# Page snapshot

```yaml
- generic [ref=f1e3]:
  - banner [ref=f1e4]:
    - button " Entity 1" [ref=f1e6] [cursor=pointer]:
      - generic [ref=f1e7]: 
      - paragraph [ref=f1e10]: Entity 1
    - generic [ref=f1e12]:
      - img "Logo Virtual Citizen Service Office" [ref=f1e14]
      - button [ref=f1e17] [cursor=pointer]:
        - button "Button user" [ref=f1e18]:
          - generic [aria-hidden] [ref=f1e19]: 
  - generic [ref=f1e23]:
    - heading "Grupo Castelar - Legal & Notarial Management Portal" [level=2] [ref=f1e27]
    - generic [ref=f1e31]:
      - generic [ref=f1e32]:
        - heading "Login" [level=1] [ref=f1e34]
        - generic [ref=f1e35]:
          - generic [ref=f1e38]:
            - generic [ref=f1e39]: Email
            - textbox "Email" [ref=f1e42]
          - generic [ref=f1e45]:
            - generic [ref=f1e46]: Password
            - generic [ref=f1e48]:
              - textbox "Password" [ref=f1e49]
              - button "Toggle password visibility" [ref=f1e51] [cursor=pointer]:
                - generic [ref=f1e52]: 
        - button "Access" [ref=f1e55] [cursor=pointer]:
          - generic [ref=f1e56]:
            - generic [ref=f1e57]: Access
            - generic [ref=f1e58]: 
        - generic [ref=f1e62]:
          - generic [ref=f1e67]:
            - paragraph [ref=f1e68]: Access with
            - paragraph [ref=f1e69]: Digital Certificate
          - generic [ref=f1e70]: 
        - link "Password recovery" [ref=f1e73] [cursor=pointer]:
          - /url: /forgetPwd
      - generic [ref=f1e76]:
        - generic [ref=f1e78]:
          - link [ref=f1e82] [cursor=pointer]:
            - /url: https://www.councilbox.com
            - img "Access Councilbox corporate website" [ref=f1e83]
          - generic [ref=f1e85]:
            - paragraph [ref=f1e87]: v8.8.3
            - generic "Help" [ref=f1e90] [cursor=pointer]: 
        - generic [ref=f1e94]:
          - generic [ref=f1e95]: Privacy policy
          - generic [ref=f1e98]: Legal notice and Terms and conditions of use
```

# Test source

```ts
  432 |    */
  433 |   async verifyExternalIdHeaderDisplayed() {
  434 |     await test.step('Observe header and verify External ID label is displayed properly', async () => {
  435 |       await this.dismissToastOrModal();
  436 |       const extIdHeader = this.appointmentsTable.locator('th').filter({ hasText: /External ID/i }).first();
  437 |       await expect(extIdHeader).toBeVisible({ timeout: 15000 });
  438 |     });
  439 |   }
  440 | 
  441 |   /**
  442 |    * Searches appointments by participant ID / passport / TIN (XR-2965 / OVAC-5207).
  443 |    */
  444 |   async searchAppointmentsByParticipant(idOrPassport: string) {
  445 |     await test.step(`Search appointments by participant ID/passport: "${idOrPassport}"`, async () => {
  446 |       await this.searchAppointment(idOrPassport);
  447 |       await this.page.waitForTimeout(1000);
  448 |       const rows = this.tableRows;
  449 |       const rowCount = await rows.count();
  450 |       if (rowCount > 0) {
  451 |         await expect(rows.first()).toBeVisible();
  452 |       } else {
  453 |         const noData = this.page.locator('text=/No appointments|No hay citas|No results|No se encontraron/i').first();
  454 |         await expect(noData).toBeVisible({ timeout: 5000 });
  455 |       }
  456 |     });
  457 |   }
  458 | 
  459 |   /**
  460 |    * Opens table filters via the equalizer button and verifies filter options (XR-2565 / OVAC-5194).
  461 |    */
  462 |   async verifyTableFilterOptionsDisplayed() {
  463 |     await test.step('Open table filters via Equalizer button and verify filter categories', async () => {
  464 |       await this.dismissToastOrModal();
  465 |       const eqBtn = this.page.locator('button:has(.ri-equalizer-line)').first();
  466 |       await expect(eqBtn).toBeVisible({ timeout: 10000 });
  467 |       await eqBtn.click();
  468 |       await this.page.waitForTimeout(500);
  469 | 
  470 |       const heading = this.page.getByRole('heading', { name: /Filters|Filtros/i }).first();
  471 |       await expect(heading).toBeVisible({ timeout: 10000 });
  472 | 
  473 |       // Verify filter sections
  474 |       await expect(this.page.getByRole('combobox', { name: /Users|Usuarios/i }).first()).toBeVisible();
  475 |       await expect(this.page.getByRole('combobox', { name: /procedures|trámites/i }).first()).toBeVisible();
  476 |       await expect(this.page.getByRole('combobox', { name: /Entities|Entidades/i }).first()).toBeVisible();
  477 | 
  478 |       // Close filter panel using Escape key
  479 |       await this.page.keyboard.press('Escape');
  480 |       await this.page.waitForTimeout(500);
  481 |     });
  482 |   }
  483 | 
  484 |   /**
  485 |    * Opens Participants drawer from appointment 3-dots menu (XR-2525 / OVAC-5599).
  486 |    */
  487 |   async openParticipantsDrawer(identifier?: string | number) {
  488 |     await test.step('Open Participants drawer from appointment 3-dots menu', async () => {
  489 |       await this.dismissToastOrModal();
  490 |       let targetRow;
  491 |       if (identifier) {
  492 |         targetRow = await this.getAppointmentRow(identifier);
  493 |       } else {
  494 |         targetRow = this.tableRows.first();
  495 |       }
  496 |       await targetRow.waitFor({ state: 'visible', timeout: 15000 });
  497 |       const menuBtn = targetRow.locator('#appointment-menu').or(
  498 |         targetRow.locator('button:has(.ri-more-2-line), button:has(.ri-more-2-fill), [id^="appointment-menu"]')
  499 |       ).first();
  500 |       await menuBtn.click();
  501 |       await this.page.waitForTimeout(500);
  502 | 
  503 |       const partOption = this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible')
  504 |         .getByText(/^Participants$|^Participantes$/i).first();
  505 |       await partOption.waitFor({ state: 'visible', timeout: 5000 });
  506 |       await partOption.click();
  507 | 
  508 |       // Verify attendees drawer is open
  509 |       const drawer = this.page.locator('.MuiDrawer-root:visible, [role="dialog"]:visible')
  510 |         .filter({ hasText: /List of attendees|Participantes|Attendees/i }).first();
  511 |       await expect(drawer).toBeVisible({ timeout: 15000 });
  512 | 
  513 |       // Close drawer
  514 |       const closeBtn = drawer.locator('button:has(.ri-close-line), button[aria-label*="close" i]').first();
  515 |       if (await closeBtn.isVisible().catch(() => false)) {
  516 |         await closeBtn.click();
  517 |       } else {
  518 |         await this.page.keyboard.press('Escape');
  519 |       }
  520 |       await this.page.waitForTimeout(500);
  521 |     });
  522 |   }
  523 | 
  524 |   /**
  525 |    * Verifies "Type of meetings" filter contains all available appointment types (OVAC-5142).
  526 |    */
  527 |   async verifyMeetingTypesFilterContainsTypes() {
  528 |     await test.step('Verify "Type of meetings" filter contains all available appointment types in the appointment list', async () => {
  529 |       await this.dismissToastOrModal();
  530 |       await this.page.locator('.MuiCircularProgress-root').waitFor({ state: 'hidden', timeout: 15000 }).catch(() => {});
  531 |       const eqBtn = this.page.locator('button:has(.ri-equalizer-line)').first();
> 532 |       await eqBtn.waitFor({ state: 'visible', timeout: 15000 });
      |                   ^ TimeoutError: locator.waitFor: Timeout 15000ms exceeded.
  533 |       await eqBtn.click();
  534 |       await this.page.waitForTimeout(500);
  535 | 
  536 |       const filterDialog = this.page.getByRole('dialog').filter({ hasText: /Filters|Filtros/i }).first();
  537 |       await expect(filterDialog).toBeVisible({ timeout: 10000 });
  538 | 
  539 |       // In the filter drawer, find the combobox for Type of meeting
  540 |       const meetingTypeCombo = filterDialog.getByRole('combobox', { name: /Type of meeting|Tipo de cita/i });
  541 |       await meetingTypeCombo.waitFor({ state: 'attached', timeout: 5000 });
  542 |       await meetingTypeCombo.evaluate((el: HTMLElement) => {
  543 |         el.scrollIntoView();
  544 |         el.click();
  545 |       });
  546 |       await this.page.waitForTimeout(500);
  547 | 
  548 |       const listbox = this.page.locator('ul[role="listbox"], [role="listbox"]').last();
  549 |       await expect(listbox).toBeVisible({ timeout: 5000 });
  550 | 
  551 |       const options = listbox.locator('[role="option"], li');
  552 |       const count = await options.count();
  553 |       expect(count).toBeGreaterThan(1);
  554 | 
  555 |       await this.page.keyboard.press('Escape');
  556 |       await this.page.waitForTimeout(300);
  557 |       await this.page.keyboard.press('Escape');
  558 |     });
  559 |   }
  560 | 
  561 |   /**
  562 |    * Verifies alert icon is hidden for appointments in Canceled status (OVAC-4937).
  563 |    */
  564 |   async verifyAlertIconHiddenForCanceledAppointments() {
  565 |     await test.step('Verify alert icon is hidden for appointments in Canceled status', async () => {
  566 |       await this.dismissToastOrModal();
  567 |       await this.filterByStatus('Canceled');
  568 |       await this.page.waitForTimeout(1000);
  569 | 
  570 |       const row = this.tableRows.filter({ hasText: /Canceled|Cancelada/i }).first();
  571 |       await row.waitFor({ state: 'visible', timeout: 15000 });
  572 | 
  573 |       // Verify alert icon is hidden / not displayed in canceled rows
  574 |       const alertIcon = row.locator('.ri-alert-line, .ri-error-warning-line, svg[data-testid*="Warning"], .cbx-table-alert');
  575 |       const count = await alertIcon.count();
  576 |       expect(count).toBe(0);
  577 |     });
  578 |   }
  579 | 
  580 |   /**
  581 |    * Verifies "Send notification" option is present in actions menu in Confirmed status (OVAC-4928).
  582 |    */
  583 |   async verifySendNotificationOptionInActionsMenu(identifier?: string | number) {
  584 |     await test.step('Verify "Send notification" option is present in actions menu in Confirmed status', async () => {
  585 |       await this.dismissToastOrModal();
  586 |       let targetRow;
  587 |       if (identifier) {
  588 |         targetRow = await this.getAppointmentRow(identifier);
  589 |       } else {
  590 |         targetRow = this.tableRows.first();
  591 |       }
  592 |       await targetRow.waitFor({ state: 'visible', timeout: 15000 });
  593 |       const menuBtn = targetRow.locator('#appointment-menu').or(
  594 |         targetRow.locator('button:has(.ri-more-2-line), button:has(.ri-more-2-fill), [id^="appointment-menu"]')
  595 |       ).first();
  596 |       await menuBtn.click();
  597 |       await this.page.waitForTimeout(500);
  598 | 
  599 |       const sendNotifOption = this.page.getByText(/^Send notification$|^Enviar notificación$/i).or(
  600 |         this.page.locator('li, [role="menuitem"], button').filter({ hasText: /Send notification|Enviar notificación/i })
  601 |       ).first();
  602 |       await expect(sendNotifOption).toBeVisible({ timeout: 5000 });
  603 | 
  604 |       await this.page.keyboard.press('Escape');
  605 |     });
  606 |   }
  607 | 
  608 |   /**
  609 |    * Sends an appointment reminder / notification to participant (OVAC-5774).
  610 |    */
  611 |   async sendAppointmentNotification(identifier: string | number, title: string, message: string) {
  612 |     await test.step(`Send appointment notification: "${title}"`, async () => {
  613 |       await this.dismissToastOrModal();
  614 |       const targetRow = await this.getAppointmentRow(identifier);
  615 |       await targetRow.waitFor({ state: 'visible', timeout: 15000 });
  616 | 
  617 |       const menuBtn = targetRow.locator('#appointment-menu').or(
  618 |         targetRow.locator('button:has(.ri-more-2-line), button:has(.ri-more-2-fill), [id^="appointment-menu"]')
  619 |       ).first();
  620 |       await menuBtn.click();
  621 |       await this.page.waitForTimeout(500);
  622 | 
  623 |       const sendNotifOption = this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible')
  624 |         .getByText(/^Send notification$|^Enviar notificación$/i).first();
  625 |       await sendNotifOption.waitFor({ state: 'visible', timeout: 5000 });
  626 |       await sendNotifOption.click();
  627 |       await this.page.waitForTimeout(1000);
  628 | 
  629 |       const modal = this.page.locator('.MuiDialog-root:visible, [role="dialog"]:visible').first();
  630 |       await expect(modal).toBeVisible({ timeout: 10000 });
  631 | 
  632 |       // Fill Title
```