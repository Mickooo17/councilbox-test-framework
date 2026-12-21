# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/users/usersTests.spec.ts >> Users - Table Header & Display Tests >> Ratings are showing in proper colour on the "Users" page @XR-3060 @regression
- Location: tests/users/usersTests.spec.ts:528:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('table tbody tr span[style*="var(--success)"]').first()
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('table tbody tr span[style*="var(--success)"]').first() with timeout 10000ms
  - waiting for locator('table tbody tr span[style*="var(--success)"]').first()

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
- text: © 2026 v8.8.5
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
- combobox "Entities": All entities
- text: Entities
- button "Open options"
- button "Botón": 
- text: All
- combobox "Roles": All
- text: Roles All
- combobox "Activity": All
- text: Activity
- button "Botón": 
- button "Export"
- button "Search": 
- textbox "Search by participant or record":
  - /placeholder: Search users
  - text: Ammar
- button "Calendar view": 
- button "Select users": 
- button "Help": 
- table:
  - rowgroup:
    - row "Actions  Name  Role Role  Id Id  External ID External ID  Entities Appointments Rating Status Status  Markers Actions  [object Object]":
      - columnheader "Actions  Name ":
        - text: Actions
        - button " Name ":
          - button ""
          - text: Name 
      - columnheader "Role Role ":
        - text: Role
        - button "Role "
      - columnheader "Id Id ":
        - text: Id
        - button "Id "
      - columnheader "External ID External ID ":
        - text: External ID
        - button "External ID "
      - columnheader "Entities"
      - columnheader "Appointments"
      - columnheader "Rating"
      - columnheader "Status Status ":
        - text: Status
        - button "Status "
      - columnheader "Markers"
      - columnheader "Actions  [object Object]":
        - text: Actions 
        - combobox "Settings": "[object Object]"
  - rowgroup:
    - row "AM Ammar Micijevic  Global administrator 5347 1 and 10 More - -  Activated Botón":
      - cell "AM Ammar Micijevic ":
        - img "AM":
          - paragraph: AM
        - text: Ammar Micijevic
        - superscript: 
      - cell "Global administrator":
        - paragraph: Global administrator
      - cell "5347":
        - paragraph: "5347"
      - cell
      - cell "1 and 10 More"
      - cell "-"
      - cell "-"
      - cell " Activated"
      - cell
      - cell "Botón":
        - button "Botón":
          - button "Botón": 
    - row "AA AmmarProfi AmmarProfi  Agent with video attention 3362 Catalan Entity and 10 More 22 -  Activated Lugo 2 more Botón":
      - cell "AA AmmarProfi AmmarProfi ":
        - img "AA":
          - paragraph: AA
        - text: AmmarProfi AmmarProfi
        - superscript: 
      - cell "Agent with video attention":
        - paragraph: Agent with video attention
      - cell "3362":
        - paragraph: "3362"
      - cell
      - cell "Catalan Entity and 10 More"
      - cell "22"
      - cell "-"
      - cell " Activated"
      - cell "Lugo 2 more":
        - paragraph: Lugo
        - text: 2 more
      - cell "Botón":
        - button "Botón":
          - button "Botón": 
    - row "AS Automation SuperAdmin  Global administrator 3364 Grupo Castelar Servicios Legales y Financieros S.A and 6 More - -  Inactive Botón":
      - cell "AS Automation SuperAdmin ":
        - img "AS":
          - paragraph: AS
        - text: Automation SuperAdmin
        - superscript: 
      - cell "Global administrator":
        - paragraph: Global administrator
      - cell "3364":
        - paragraph: "3364"
      - cell
      - cell "Grupo Castelar Servicios Legales y Financieros S.A and 6 More"
      - cell "-"
      - cell "-"
      - cell " Inactive"
      - cell
      - cell "Botón":
        - button "Botón":
          - button "Botón": 
    - row "SC Sele Calendar  Schedule administrator 2518 Grupo Castelar Servicios Legales y Financieros S.A and 6 More 27 -  Inactive Botón":
      - cell "SC Sele Calendar ":
        - img "SC":
          - paragraph: SC
        - text: Sele Calendar
        - superscript: 
      - cell "Schedule administrator":
        - paragraph: Schedule administrator
      - cell "2518":
        - paragraph: "2518"
      - cell
      - cell "Grupo Castelar Servicios Legales y Financieros S.A and 6 More"
      - cell "27"
      - cell "-"
      - cell " Inactive"
      - cell
      - cell "Botón":
        - button "Botón":
          - button "Botón": 
    - button "Floating action button": 
- text: 1 - 4 of 4 Legal notice and Terms and conditions of use Privacy policy  0 selected SELECT ALL
- img
- text: New version OVAC 8.8 We have updated the app to the latest version to offer you a better experience. This update includes important improvements, error corrections and optimizations so that use will be easier and friendlier. Review upgrades
- button
```

# Test source

```ts
  465 |                 if (await searchInput.isVisible({ timeout: 2000 }).catch(() => false)) {
  466 |                     await searchInput.fill(entityName);
  467 |                     await this.page.waitForTimeout(500);
  468 |                 }
  469 |                 const searchedRow = entitiesTable.locator('tbody tr').filter({ hasText: entityName }).first();
  470 |                 await searchedRow.waitFor({ state: 'visible', timeout: 5000 });
  471 |                 await searchedRow.locator('input[type="checkbox"]').check({ force: true });
  472 |             }
  473 |         });
  474 |     }
  475 | 
  476 |     async submitAddUserStep2() {
  477 |         await test.step('Click Add button in Step 2 of Add User form', async () => {
  478 |             await this.addButton.waitFor({ state: 'visible', timeout: 5000 });
  479 |             await this.addButton.click();
  480 |         });
  481 |     }
  482 | 
  483 |     async cancelUserForm() {
  484 |         await test.step('Cancel user form', async () => {
  485 |             const returnBtn = this.page.locator('[aria-label="Close drawer panel"], [aria-label*="close drawer" i]');
  486 |             if (await returnBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
  487 |                 await returnBtn.click();
  488 |             } else {
  489 |                 await this.page.keyboard.press('Escape');
  490 |             }
  491 |             await this.addUserButton.waitFor({ state: 'visible', timeout: 5000 }).catch(() => {});
  492 |             await this.page.waitForTimeout(500);
  493 |         });
  494 |     }
  495 | 
  496 |     async clickBackButton() {
  497 |         await test.step('Click back button', async () => {
  498 |             if (await this.backButton.isVisible({ timeout: 3000 }).catch(() => false)) {
  499 |                 await this.backButton.click();
  500 |             } else {
  501 |                 await this.page.keyboard.press('Escape');
  502 |             }
  503 |             await this.page.waitForTimeout(500);
  504 |             await this.dismissToastOrModal();
  505 |         });
  506 |     }
  507 | 
  508 |     /**
  509 |      * Creates an Admin Agent user ('professionalAdmin') via GraphQL API.
  510 |      * Can be called directly on usersPage fixture in any test.
  511 |      */
  512 |     async createAdminAgentUserViaApi(options: Omit<CreateUserApiOptions, 'role'> = {}): Promise<CreatedUserData> {
  513 |         return await test.step('Create Admin Agent user via API', async () => {
  514 |             return await UserApiHelper.createAdminAgentUser(this.page.request, options);
  515 |         });
  516 |     }
  517 | 
  518 |     /**
  519 |      * Creates any user with specified role and permissions via GraphQL API.
  520 |      */
  521 |     async createUserViaApi(options: CreateUserApiOptions = {}): Promise<CreatedUserData> {
  522 |         return await test.step(`Create user (${options.role || 'professionalAdmin'}) via API`, async () => {
  523 |             return await UserApiHelper.createUser(this.page.request, options);
  524 |         });
  525 |     }
  526 | 
  527 |     /**
  528 |      * Deletes a user by ID via GraphQL API.
  529 |      */
  530 |     async deleteUserViaApi(userId: number | string): Promise<boolean> {
  531 |         return await test.step(`Delete user #${userId} via API`, async () => {
  532 |             return await UserApiHelper.deleteUser(this.page.request, userId);
  533 |         });
  534 |     }
  535 | 
  536 |     /**
  537 |      * Deletes user(s) by email via GraphQL API.
  538 |      */
  539 |     async deleteUserByEmailViaApi(email: string): Promise<boolean> {
  540 |         return await test.step(`Delete user by email "${email}" via API`, async () => {
  541 |             return await UserApiHelper.deleteUserByEmail(this.page.request, email);
  542 |         });
  543 |     }
  544 | 
  545 |     /**
  546 |      * Verifies that the External ID column header is displayed in the users table (XR-3032).
  547 |      */
  548 |     async verifyExternalIdHeaderDisplayed() {
  549 |         await test.step('Verify External ID header is displayed in the users table', async () => {
  550 |             const externalIdHeader = this.page.locator('table thead th').filter({ hasText: /External ID|ID externo/i }).first();
  551 |             await expect(externalIdHeader).toBeVisible({ timeout: 10000 });
  552 |         });
  553 |     }
  554 | 
  555 |     /**
  556 |      * Verifies that ratings in the users table are shown in the proper colour (XR-3060).
  557 |      */
  558 |     async verifyRatingColorsInTable() {
  559 |         await test.step('Verify ratings are showing in proper colour on the Users page', async () => {
  560 |             let ratingSpan = this.page.locator('table tbody tr span[style*="var(--success)"]').first();
  561 |             if (!await ratingSpan.isVisible({ timeout: 2000 }).catch(() => false)) {
  562 |                 await this.searchUser('Ammar');
  563 |                 ratingSpan = this.page.locator('table tbody tr span[style*="var(--success)"]').first();
  564 |             }
> 565 |             await expect(ratingSpan).toBeVisible({ timeout: 10000 });
      |                                      ^ Error: expect(locator).toBeVisible() failed
  566 |             const color = await ratingSpan.evaluate(el => window.getComputedStyle(el).color);
  567 |             expect(color).toBe('rgb(18, 136, 81)');
  568 |         });
  569 |     }
  570 | 
  571 |     /**
  572 |      * Opens the column sort dropdown in the first table header and selects Name or Surname (XR-2989, XR-2988).
  573 |      */
  574 |     async selectColumnSortOption(option: 'Name' | 'Surname') {
  575 |         await test.step(`Select sort option "${option}" from column header dropdown`, async () => {
  576 |             const dropdownIcon = this.page.locator('th .ri-arrow-up-down-line').first();
  577 |             await dropdownIcon.waitFor({ state: 'visible', timeout: 10000 });
  578 |             await dropdownIcon.click();
  579 |             await this.page.waitForTimeout(400);
  580 | 
  581 |             const pattern = option === 'Name' ? /Name|Nombre/i : /Surnames?|Apellidos?/i;
  582 |             const optionItem = this.page.locator('.cbx-dropdown-options li, .MuiMenu-paper li, ul[role="menu"] li').filter({ hasText: pattern }).first();
  583 |             await optionItem.waitFor({ state: 'visible', timeout: 5000 });
  584 |             await optionItem.click();
  585 |             await this.page.waitForTimeout(500);
  586 | 
  587 |             // Verify header text updated
  588 |             const header = this.page.locator('table thead th').first();
  589 |             await expect(header).toContainText(pattern, { timeout: 5000 });
  590 |         });
  591 |     }
  592 | 
  593 |     /**
  594 |      * Clicks the sort arrow in the first column header to sort table rows (XR-2989, XR-2988).
  595 |      */
  596 |     async clickSortArrowInFirstColumn() {
  597 |         await test.step('Click sort arrow in first column header', async () => {
  598 |             const sortArrow = this.page.locator('th:first-child .cbx-table-sort-label-arrow, th:first-child [class*="cbx-table-sort-label-arrow"]').first();
  599 |             await sortArrow.waitFor({ state: 'visible', timeout: 5000 });
  600 |             await sortArrow.click();
  601 |             await this.page.waitForTimeout(800);
  602 |             await expect(this.page.locator('table tbody tr').first()).toBeVisible({ timeout: 5000 });
  603 |         });
  604 |     }
  605 | 
  606 |     /**
  607 |      * Clicks on a user row in the table to open user details (XR-2967, XR-2999, XR-3000, XR-3001).
  608 |      */
  609 |     async clickUserRow(userName: string) {
  610 |         await test.step(`Click on user row: "${userName}"`, async () => {
  611 |             let row = this.page.locator('table tbody tr').filter({ hasText: userName }).first();
  612 |             if (!await row.isVisible({ timeout: 2000 }).catch(() => false)) {
  613 |                 await this.searchUser(userName);
  614 |                 row = this.page.locator('table tbody tr').filter({ hasText: userName }).first();
  615 |             }
  616 |             await row.waitFor({ state: 'visible', timeout: 10000 });
  617 |             const cell = row.locator('td:first-child');
  618 |             await cell.click();
  619 |             await this.page.waitForURL(/\/users\/\d+\/edit/i, { timeout: 10000 });
  620 |         });
  621 |     }
  622 | 
  623 |     /**
  624 |      * Navigates to Appointments tab on user details page (XR-2967).
  625 |      */
  626 |     async clickAppointmentsTabOnUserDetails() {
  627 |         await test.step('Click Appointments tab on user details', async () => {
  628 |             const appointmentsTab = this.page.locator('[role="tablist"] [role="tab"]')
  629 |                 .filter({ hasText: /^Appointments$|^Citas$/i })
  630 |                 .or(this.page.getByRole('tab', { name: /Appointments|Citas/i }))
  631 |                 .first();
  632 |             await appointmentsTab.waitFor({ state: 'visible', timeout: 10000 });
  633 |             await appointmentsTab.click();
  634 |             await this.page.waitForURL(/\/appointments/i, { timeout: 10000 });
  635 |         });
  636 |     }
  637 | 
  638 |     /**
  639 |      * Verifies that the appointments table is displayed on user details page (XR-2967).
  640 |      */
  641 |     async verifyUserAppointmentsTableDisplayed() {
  642 |         await test.step('Verify user appointments table is displayed with records', async () => {
  643 |             const table = this.page.locator('table').first();
  644 |             await expect(table).toBeVisible({ timeout: 10000 });
  645 |             const headers = this.page.locator('table thead th');
  646 |             await expect(headers.first()).toBeVisible({ timeout: 5000 });
  647 |             const rows = this.page.locator('table tbody tr');
  648 |             await expect(rows.first()).toBeVisible({ timeout: 10000 });
  649 |             const rowCount = await rows.count();
  650 |             expect(rowCount).toBeGreaterThan(0);
  651 |         });
  652 |     }
  653 | 
  654 |     /**
  655 |      * Verifies that the Activity tab is displayed on user details page (XR-2999).
  656 |      */
  657 |     async verifyActivityTabDisplayed() {
  658 |         await test.step('Verify Activity tab is displayed on user details', async () => {
  659 |             const activityTab = this.page.locator('[role="tablist"] [role="tab"]')
  660 |                 .filter({ hasText: /^Activity$|^Actividad$/i })
  661 |                 .or(this.page.getByRole('tab', { name: /Activity|Actividad/i }))
  662 |                 .first();
  663 |             await expect(activityTab).toBeVisible({ timeout: 10000 });
  664 |         });
  665 |     }
```