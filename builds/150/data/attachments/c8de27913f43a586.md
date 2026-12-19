# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/users/usersTests.spec.ts >> Users - Details Page Tests >> The user can choose appointments with a In pause status on the Users page @XR-3275 @OVAC-5734 @regression
- Location: tests/users/usersTests.spec.ts:583:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('combobox', { name: /Status|Estado/i }).or(locator('.MuiFormControl-root').filter({ hasText: /Status|Estado/i }).locator('[role="combobox"], [role="button"]')).first()
Expected: visible
Timeout: 15000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('combobox', { name: /Status|Estado/i }).or(locator('.MuiFormControl-root').filter({ hasText: /Status|Estado/i }).locator('[role="combobox"], [role="button"]')).first() with timeout 15000ms
  - waiting for getByRole('combobox', { name: /Status|Estado/i }).or(locator('.MuiFormControl-root').filter({ hasText: /Status|Estado/i }).locator('[role="combobox"], [role="button"]')).first()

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
- button "Back": 
- img "AS":
  - paragraph: AS
- text: Alexis Sierra
- superscript: 
- button "Help": 
- paragraph: Admin agent
- text:  Activated
- button "Botón":
  - button "Botón": 
- button "Save"
- tablist "Pestañas":
  - tab "Details" [selected]:
    - paragraph: Details
  - tab "Entities":
    - paragraph: Entities
  - tab "Appointments":
    - paragraph: Appointments
  - tab "Processes":
    - paragraph: Processes
  - tab "Activity":
    - paragraph: Activity
  - tab "Connections":
    - paragraph: Connections
- button "Help": 
- text: Creation date 09/12/2026 15:41 Activation date 09/12/2026 15:41 Status  Activated Last connection 17/12/2026 15:21
- textbox "Name" [required]:
  - /placeholder: ""
  - text: Alexis
- text: Name
- textbox "Surname" [required]:
  - /placeholder: ""
  - text: Sierra
- text: Surname
- img "ES"
- text: +
- combobox "Mobile phone" [required]: "34"
- text: Mobile phone
- button "Open options"
- button "Botón": 
- textbox "Campo de texto":
  - /placeholder: ""
  - text: "663583270"
- textbox "DNI" [invalid] [required]:
  - /placeholder: ""
  - text: deleted_45143904X_1796848483170
- text: DNI
- alert: The ID/NIE is invalid.
- text: Español
- combobox "Language": Español
- text: Language
- textbox "E-mail" [disabled] [required]:
  - /placeholder: ""
  - text: alexis.sierra+0209@councilbox.com
- text: E-mail
- textbox "External ID":
  - /placeholder: ""
- text: External ID Admin agent
- combobox "Role": Admin agent
- text: Role
- textbox "User alias for video calls":
  - /placeholder: ""
- text: User alias for video calls
- checkbox "You can create instant appointments." [checked]
- text: You can create instant appointments.
- checkbox "Appointments can be accessed" [checked]
- text: Appointments can be accessed
- checkbox "Processes can be accessed" [checked]
- text: Processes can be accessed Legal notice and Terms and conditions of use Privacy policy
```

# Test source

```ts
  493 |     });
  494 | 
  495 |     f.test('The user is able to change the Language to Espanol @smoke @regression @XR-2543', async ({ usersPage }) => {
  496 |         await usersPage.editUser({ language: 'Español' });
  497 |         await usersPage.verifyUserEditedAlert();
  498 |         await usersPage.verifyLanguageInEditForm('Español');
  499 |         await usersPage.clickBackButton();
  500 | 
  501 |         // Cleanup: re-filter after Back reset and delete the shared user
  502 |         await usersPage.searchUser(sharedUser.email);
  503 |         await usersPage.verifyUserInTable(sharedUser.fullName);
  504 |         await usersPage.deleteUser(sharedUser.fullName);
  505 |         await usersPage.verifyUserDeletedAlert();
  506 |     });
  507 | 
  508 |     f.test.afterAll(async ({ request }) => {
  509 |         if (sharedUser?.id) {
  510 |             await UserApiHelper.deleteUser(request, sharedUser.id).catch(() => {});
  511 |         }
  512 |     });
  513 | });
  514 | 
  515 | f.test.describe('Users - Table Header & Display Tests', () => {
  516 |     f.test.beforeEach(async ({ homePage, usersPage }) => {
  517 |         await homePage.validateHomePageIsOpened();
  518 |         await usersPage.dismissModal();
  519 |         await usersPage.selectQADevCompany();
  520 |         await usersPage.page.waitForLoadState('networkidle');
  521 |         await usersPage.navigateToUsers();
  522 |     });
  523 | 
  524 |     f.test('When opening "Users" page - external ID label is displayed properly in the header @XR-3032 @regression', async ({ usersPage }) => {
  525 |         await usersPage.verifyExternalIdHeaderDisplayed();
  526 |     });
  527 | 
  528 |     f.test('Ratings are showing in proper colour on the "Users" page @XR-3060 @regression', async ({ usersPage }) => {
  529 |         await usersPage.verifyRatingColorsInTable();
  530 |     });
  531 | 
  532 |     f.test('It is possible to filter users by "Name" on the "Users" page @XR-2989 @regression', async ({ usersPage }) => {
  533 |         await usersPage.selectColumnSortOption('Name');
  534 |         await usersPage.clickSortArrowInFirstColumn();
  535 |     });
  536 | 
  537 |     f.test('It is possible to filter users by "Surname" on the "Users" page @XR-2988 @regression', async ({ usersPage }) => {
  538 |         await usersPage.selectColumnSortOption('Surname');
  539 |         await usersPage.clickSortArrowInFirstColumn();
  540 |     });
  541 | });
  542 | 
  543 | f.test.describe('Users - Details Page Tests', () => {
  544 |     f.test.beforeEach(async ({ homePage, usersPage }) => {
  545 |         await homePage.validateHomePageIsOpened();
  546 |         await usersPage.dismissModal();
  547 |         await usersPage.selectQADevCompany();
  548 |         await usersPage.page.waitForLoadState('networkidle');
  549 |         await usersPage.navigateToUsers();
  550 |     });
  551 | 
  552 |     f.test('On the user page, the appointments tab with appointments is displayed @XR-2967 @regression', async ({ usersPage }) => {
  553 |         await usersPage.clickUserRow('Ammar Mičijević');
  554 |         await usersPage.clickAppointmentsTabOnUserDetails();
  555 |         await usersPage.verifyUserAppointmentsTableDisplayed();
  556 |     });
  557 | 
  558 |     f.test('The users page shows the "Activity" tab for users @XR-2999 @regression', async ({ usersPage }) => {
  559 |         await usersPage.clickUserRow('Ammar Professional');
  560 |         await usersPage.verifyActivityTabDisplayed();
  561 |     });
  562 | 
  563 |     f.test('The user can modify the month on the "Activity" tab @XR-3000 @regression', async ({ usersPage }) => {
  564 |         await usersPage.clickUserRow('Ammar Professional');
  565 |         await usersPage.clickActivityTabOnUserDetails();
  566 |         await usersPage.modifyMonthOnActivityTab();
  567 |     });
  568 | 
  569 |     f.test('On the users page, on the "Activity" tab, the user can hover over the charts @XR-3001 @regression', async ({ usersPage }) => {
  570 |         await usersPage.clickUserRow('Ammar Professional');
  571 |         await usersPage.clickActivityTabOnUserDetails();
  572 |         await usersPage.hoverOverActivityChart();
  573 |     });
  574 | 
  575 |     f.test('Verify that "Edit user" page contains all fields @XR-2564 @OVAC-5197 @regression', async ({ usersPage }) => {
  576 |         // 1-3. Logged in and navigate to Users
  577 |         // 4. Click on user row and verify all edit fields and tabs are displayed
  578 |         await usersPage.clickFirstUserRow();
  579 |         await usersPage.verifyEditUserPageContainsAllFieldsAndTabs();
  580 |     });
  581 | 
  582 | 
  583 |     f.test('The user can choose appointments with a In pause status on the Users page @XR-3275 @OVAC-5734 @regression', async ({ usersPage, page }) => {
  584 |         await usersPage.clickFirstUserRow();
  585 |         const appTab = page.locator('[role="tab"], .MuiTab-root, button').filter({ hasText: /^APPOINTMENTS$/i }).first();
  586 |         await appTab.waitFor({ state: 'visible', timeout: 10000 });
  587 |         await appTab.click();
  588 |         await page.waitForTimeout(1000);
  589 | 
  590 |         const statusCombo = page.getByRole('combobox', { name: /Status|Estado/i }).or(
  591 |             page.locator('.MuiFormControl-root').filter({ hasText: /Status|Estado/i }).locator('[role="combobox"], [role="button"]')
  592 |         ).first();
> 593 |         await f.expect(statusCombo).toBeVisible({ timeout: 15000 });
      |                                     ^ Error: expect(locator).toBeVisible() failed
  594 |         await statusCombo.click({ force: true });
  595 |         const inPauseOpt = page.locator('[role="option"], li').filter({ hasText: /In pause|En pausa/i }).first();
  596 |         await f.expect(inPauseOpt).toBeVisible({ timeout: 5000 });
  597 |         await page.keyboard.press('Escape');
  598 |     });
  599 | 
  600 |     f.test('The Activity tab on the Users page displays appointments pie chart @XR-3276 @OVAC-5692 @regression', async ({ usersPage, page }) => {
  601 |         await usersPage.clickFirstUserRow();
  602 |         const appTab = page.locator('[role="tab"], .MuiTab-root, button').filter({ hasText: /^APPOINTMENTS$/i }).first();
  603 |         await appTab.waitFor({ state: 'visible', timeout: 10000 });
  604 |         await appTab.click();
  605 |         await page.waitForTimeout(1000);
  606 | 
  607 |         const charts = page.locator('canvas, svg, [class*="chart" i]').first();
  608 |         await f.expect(charts).toBeVisible({ timeout: 15000 });
  609 |     });
  610 | 
  611 |     f.test('The "Process" tab is visible on the user\'s page @OVAC-5048 @regression', async ({ usersPage }) => {
  612 |         // 1-3. Navigate to Users page and click user
  613 |         await usersPage.clickFirstUserRow();
  614 | 
  615 |         // 4. Verify "Process" / "Processes" tab is displayed
  616 |         await usersPage.verifyProcessesTabDisplayed();
  617 |     });
  618 | 
  619 |     f.test('The "Process" tab accurately displays the count of processes on the user\'s page @OVAC-5047 @regression', async ({ usersPage }) => {
  620 |         // 1-4. Navigate to Users and open user details
  621 |         await usersPage.clickFirstUserRow();
  622 | 
  623 |         // 5. Click on "Process" tab and verify table and process count
  624 |         await usersPage.clickProcessesTabOnUserDetails();
  625 |         const countText = await usersPage.verifyUserProcessesTableDisplayed();
  626 |         f.expect(countText).toBeTruthy();
  627 |     });
  628 | 
  629 |     f.test('The user can access and apply all filters on the "Process" tab of the user\'s page @OVAC-5045 @regression', async ({ usersPage }) => {
  630 |         // 1-4. Navigate to user details
  631 |         await usersPage.clickFirstUserRow();
  632 | 
  633 |         // 5-6. Click Process tab and verify filters can be accessed
  634 |         await usersPage.clickProcessesTabOnUserDetails();
  635 |         await usersPage.verifyProcessesFiltersDisplayed();
  636 |     });
  637 | 
  638 |     f.test('The super administrator or administrator can export a file with users by using a certain filter on the users page @OVAC-5280 @regression', async ({ usersPage }) => {
  639 |         // 1-4. Trigger export procedure on Users page and verify file is downloaded
  640 |         const filename = await usersPage.exportUsersReport();
  641 |         f.expect(filename).toMatch(/\.(csv|xlsx|xls)$/i);
  642 |     });
  643 | 
  644 |     f.test('A file with appointments for a specific user can be exported by the super administrator or administrator @OVAC-5294 @regression', async ({ usersPage, page }) => {
  645 |         // 1-4. Navigate to user details
  646 |         await usersPage.clickUserRow('Ammar Professional');
  647 | 
  648 |         // 5. Navigate to Appointments tab
  649 |         const appTab = page.locator('[role="tab"], .MuiTab-root, button').filter({ hasText: /^APPOINTMENTS$/i }).first();
  650 |         await appTab.waitFor({ state: 'visible', timeout: 10000 });
  651 |         await appTab.click();
  652 |         await page.waitForTimeout(1000);
  653 | 
  654 |         // 6. Initiate export process and verify downloaded file
  655 |         const filename = await usersPage.exportUserAppointments();
  656 |         f.expect(filename).toMatch(/\.csv$/i);
  657 |     });
  658 | 
  659 |     f.test('Verify alphabetical ascending sort by role in user list - Users page @OVAC-5831 @regression', async ({ usersPage }) => {
  660 |         // 1. Navigate to Users page
  661 |         await usersPage.navigateToUsers();
  662 | 
  663 |         // 2. Sort by Role ascending and verify rows
  664 |         await usersPage.sortByRoleAscending();
  665 |     });
  666 | 
  667 |     f.test('Verify "Include deleted users" option is available and functional in user data exports - Users @OVAC-5052 @regression', async ({ usersPage }) => {
  668 |         // 1. Navigate to Users page
  669 |         await usersPage.navigateToUsers();
  670 | 
  671 |         // 2. Verify statuses and inclusion in user data exports
  672 |         await usersPage.verifyIncludeDeletedUsersInExport();
  673 |     });
  674 | 
  675 |     f.test('Verify connected users filter option is available @OVAC-5146 @regression', async ({ usersPage }) => {
  676 |         // 1. Navigate to Users page
  677 |         await usersPage.navigateToUsers();
  678 | 
  679 |         // 2. Verify connected users filter option
  680 |         await usersPage.verifyConnectedUsersFilterAvailable();
  681 |     });
  682 | 
  683 |     f.test('Verify read-only display of user creation date, activation date, and last login details on the User details page @OVAC-5482 @regression', async ({ usersPage }) => {
  684 |         // 1. Navigate to user details
  685 |         await usersPage.clickFirstUserRow();
  686 | 
  687 |         // 2. Verify creation date, activation date, and last connection read-only details
  688 |         await usersPage.verifyUserDetailsInformativeFields();
  689 |     });
  690 | 
  691 |     f.test('Users with the "Supervisor" role can be created by the super administrator and the administrator @OVAC-5800 @regression', async ({ usersPage }) => {
  692 |         // 1-3. Navigate to Users page
  693 |         await usersPage.navigateToUsers();
```