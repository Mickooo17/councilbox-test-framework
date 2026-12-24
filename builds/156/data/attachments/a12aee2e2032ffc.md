# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/users/usersTests.spec.ts >> Users - Details Page Tests >> On the users page, on the "Activity" tab, the user can hover over the charts @XR-3001 @regression
- Location: tests/users/usersTests.spec.ts:569:7

# Error details

```
TimeoutError: locator.waitFor: Timeout 10000ms exceeded.
Call log:
  - waiting for locator('table tbody tr').filter({ hasText: 'Ammar Professional' }).first() to be visible

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - generic [ref=e3]:
    - generic [ref=e4]:
      - button "" [ref=e5] [cursor=pointer]
      - generic [ref=e10]:
        - link [ref=e12] [cursor=pointer]:
          - /url: /company/1112/activity/dashboardCouncils
          - button " Activity" [ref=e13]:
            - generic [ref=e14]: 
            - generic [ref=e16]: Activity
        - link [ref=e18] [cursor=pointer]:
          - /url: /company/1112
          - button " Appointments" [ref=e19]:
            - generic [ref=e20]: 
            - generic [ref=e22]: Appointments
        - link [ref=e24] [cursor=pointer]:
          - /url: /company/1112/managements
          - button " Processes" [ref=e25]:
            - generic [ref=e26]: 
            - generic [ref=e28]: Processes
        - link [ref=e30] [cursor=pointer]:
          - /url: /company/1112/procedures
          - button " Procedures" [ref=e31]:
            - generic [ref=e32]: 
            - generic [ref=e34]: Procedures
        - link [ref=e36] [cursor=pointer]:
          - /url: /company/1112/drafts
          - button " Templates" [ref=e37]:
            - generic [ref=e38]: 
            - generic [ref=e40]: Templates
        - link [ref=e42] [cursor=pointer]:
          - /url: /company/1112/documentation
          - button " Documents" [ref=e43]:
            - generic [ref=e44]: 
            - generic [ref=e46]: Documents
        - link [ref=e48] [cursor=pointer]:
          - /url: /company/1112/entities
          - button " Entities" [ref=e49]:
            - generic [ref=e50]: 
            - generic [ref=e52]: Entities
        - link [ref=e54] [cursor=pointer]:
          - /url: ""
          - button " Users" [ref=e55]:
            - generic [ref=e56]: 
            - generic [ref=e58]: Users
      - generic [ref=e60]:
        - img "CBX white Logo" [ref=e61]
        - generic [ref=e62]: © 2026 v8.8.5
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
                - img "Logo Virtual Citizen Service Office" [ref=e89]
                - generic [ref=e90]: 
      - generic [ref=e93]:
        - generic [ref=e95]:
          - generic [ref=e96]:
            - generic [ref=e98]:
              - generic [ref=e99]:
                - generic [ref=e104]:
                  - combobox "Entities" [ref=e105]: All entities
                  - generic [ref=e106]: Entities
                  - button "Open options" [ref=e108] [cursor=pointer]
                  - group [aria-hidden]
                  - button "Botón" [ref=e109] [cursor=pointer]:
                    - generic [ref=e110]: 
                - generic [ref=e115]:
                  - generic [ref=e116] [cursor=pointer]:
                    - generic [ref=e117]: All
                    - combobox "Roles": All
                    - generic [ref=e118]: Roles
                  - group [aria-hidden]
                - generic [ref=e124]:
                  - generic [ref=e125] [cursor=pointer]:
                    - generic [ref=e126]: All
                    - combobox "Activity": All
                    - generic [ref=e127]: Activity
                  - group [aria-hidden]
              - button "Botón" [ref=e130] [cursor=pointer]:
                - generic [ref=e131]: 
              - button "Export" [ref=e133] [cursor=pointer]:
                - generic [ref=e134]:
                  - generic [ref=e136]: 
                  - generic [ref=e138]: Export
            - generic [ref=e139]:
              - generic [ref=e143]:
                - button "Search" [ref=e145] [cursor=pointer]:
                  - generic [ref=e146]: 
                - textbox "Search by participant or record" [active] [ref=e147]:
                  - /placeholder: Search users
                  - text: Ammar Professional
              - button "Calendar view" [ref=e148] [cursor=pointer]:
                - generic [ref=e149]: 
              - button "Help" [ref=e150] [cursor=pointer]:
                - generic [ref=e151]: 
          - generic [ref=e154]:
            - generic [ref=e157]:
              - generic [ref=e159]: There are no results for your search. Please, check your selection and try again.
              - generic "Add user" [ref=e160]:
                - button "Floating action button" [ref=e161] [cursor=pointer]:
                  - generic [ref=e162]: 
            - generic [ref=e165]:
              - generic [ref=e166] [cursor=pointer]: Legal notice and Terms and conditions of use
              - generic [ref=e167] [cursor=pointer]: Privacy policy
        - generic [ref=e168]:
          - generic [ref=e170]: There are currently no users for the selected institution
          - button "Add" [ref=e172] [cursor=pointer]
        - generic [ref=e176]:
          - generic [ref=e177] [cursor=pointer]: Legal notice and Terms and conditions of use
          - generic [ref=e178] [cursor=pointer]: Privacy policy
        - generic [ref=e180]:
          - generic [ref=e181] [cursor=pointer]: 
          - generic [ref=e183]: 0 selected
  - generic [ref=e184]:
    - generic [ref=e188]:
      - generic [ref=e189]: New version OVAC 8.8
      - generic [ref=e190]:
        - generic [ref=e191]: We have updated the app to the latest version to offer you a better experience. This update includes important improvements, error corrections and optimizations so that use will be easier and friendlier.
        - generic [ref=e192]: Review upgrades
    - button [ref=e198] [cursor=pointer]
```

# Test source

```ts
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
  565 |             await expect(ratingSpan).toBeVisible({ timeout: 10000 });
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
  609 |     async clickUserRow(userName: string | RegExp) {
  610 |         await test.step(`Click on user row: "${userName}"`, async () => {
  611 |             const searchQuery = typeof userName === 'string'
  612 |                 ? userName
  613 |                 : userName.source
  614 |                     .replace(/\\s\+/g, ' ')
  615 |                     .replace(/\[([^\]]+)\]/g, (_, chars: string) => chars[0] || '');
  616 |             let row = this.page.locator('table tbody tr').filter({ hasText: userName }).first();
  617 |             if (!await row.isVisible({ timeout: 2000 }).catch(() => false)) {
  618 |                 await this.searchUser(searchQuery.trim());
  619 |                 row = this.page.locator('table tbody tr').filter({ hasText: userName }).first();
  620 |             }
> 621 |             await row.waitFor({ state: 'visible', timeout: 10000 });
      |                       ^ TimeoutError: locator.waitFor: Timeout 10000ms exceeded.
  622 |             const cell = row.locator('td:first-child');
  623 |             await cell.click();
  624 |             await this.page.waitForURL(/\/users\/\d+\/edit/i, { timeout: 10000, waitUntil: 'commit' });
  625 |         });
  626 |     }
  627 | 
  628 |     /**
  629 |      * Navigates to Appointments tab on user details page (XR-2967).
  630 |      */
  631 |     async clickAppointmentsTabOnUserDetails() {
  632 |         await test.step('Click Appointments tab on user details', async () => {
  633 |             const appointmentsTab = this.page.locator('[role="tablist"] [role="tab"]')
  634 |                 .filter({ hasText: /^Appointments$|^Citas$/i })
  635 |                 .or(this.page.getByRole('tab', { name: /Appointments|Citas/i }))
  636 |                 .first();
  637 |             await appointmentsTab.waitFor({ state: 'visible', timeout: 10000 });
  638 |             await appointmentsTab.click();
  639 |             await this.page.waitForURL(/\/appointments/i, { timeout: 10000, waitUntil: 'commit' });
  640 |         });
  641 |     }
  642 | 
  643 |     /**
  644 |      * Verifies that the appointments table is displayed on user details page (XR-2967).
  645 |      */
  646 |     async verifyUserAppointmentsTableDisplayed() {
  647 |         await test.step('Verify user appointments table is displayed with records', async () => {
  648 |             const table = this.page.locator('table').first();
  649 |             await expect(table).toBeVisible({ timeout: 10000 });
  650 |             const headers = this.page.locator('table thead th');
  651 |             await expect(headers.first()).toBeVisible({ timeout: 5000 });
  652 |             const rows = this.page.locator('table tbody tr');
  653 |             await expect(rows.first()).toBeVisible({ timeout: 10000 });
  654 |             const rowCount = await rows.count();
  655 |             expect(rowCount).toBeGreaterThan(0);
  656 |         });
  657 |     }
  658 | 
  659 |     /**
  660 |      * Verifies that the Activity tab is displayed on user details page (XR-2999).
  661 |      */
  662 |     async verifyActivityTabDisplayed() {
  663 |         await test.step('Verify Activity tab is displayed on user details', async () => {
  664 |             const activityTab = this.page.locator('[role="tablist"] [role="tab"]')
  665 |                 .filter({ hasText: /^Activity$|^Actividad$/i })
  666 |                 .or(this.page.getByRole('tab', { name: /Activity|Actividad/i }))
  667 |                 .first();
  668 |             await expect(activityTab).toBeVisible({ timeout: 10000 });
  669 |         });
  670 |     }
  671 | 
  672 |     /**
  673 |      * Clicks the Activity tab on user details page (XR-3000, XR-3001).
  674 |      */
  675 |     async clickActivityTabOnUserDetails() {
  676 |         await test.step('Click Activity tab on user details', async () => {
  677 |             const activityTab = this.page.locator('[role="tablist"] [role="tab"]')
  678 |                 .filter({ hasText: /^Activity$|^Actividad$/i })
  679 |                 .or(this.page.getByRole('tab', { name: /Activity|Actividad/i }))
  680 |                 .first();
  681 |             await activityTab.waitFor({ state: 'visible', timeout: 10000 });
  682 |             await activityTab.click();
  683 |             await this.page.waitForURL(/\/activity/i, { timeout: 10000 });
  684 |         });
  685 |     }
  686 | 
  687 |     /**
  688 |      * Modifies month on Activity tab using < and > buttons (XR-3000).
  689 |      */
  690 |     async modifyMonthOnActivityTab() {
  691 |         await test.step('Modify month on Activity tab using < and > buttons', async () => {
  692 |             const leftArrow = this.page.locator('.ri-arrow-left-s-line').first();
  693 |             const rightArrow = this.page.locator('.ri-arrow-right-s-line').first();
  694 |             await leftArrow.waitFor({ state: 'visible', timeout: 10000 });
  695 |             await rightArrow.waitFor({ state: 'visible', timeout: 10000 });
  696 | 
  697 |             // Read container text that holds the month and year
  698 |             const getMonthText = async () => {
  699 |                 return await this.page.evaluate(() => {
  700 |                     const arrow = document.querySelector('.ri-arrow-left-s-line');
  701 |                     const container = arrow?.closest('div[style*="flex"]')?.parentElement;
  702 |                     return container?.innerText.replace(/\s+/g, ' ').trim() || '';
  703 |                 });
  704 |             };
  705 | 
  706 |             const initialMonth = await getMonthText();
  707 |             expect(initialMonth).toBeTruthy();
  708 | 
  709 |             // Click left arrow (<) to go to previous month
  710 |             await leftArrow.click();
  711 |             await this.page.waitForTimeout(500);
  712 |             const prevMonth = await getMonthText();
  713 |             expect(prevMonth).not.toBe(initialMonth);
  714 | 
  715 |             // Click right arrow (>) to return to original month
  716 |             await rightArrow.click();
  717 |             await this.page.waitForTimeout(500);
  718 |             const returnedMonth = await getMonthText();
  719 |             expect(returnedMonth).toBe(initialMonth);
  720 |         });
  721 |     }
```