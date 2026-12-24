# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/users/usersTests.spec.ts >> Users - Details Page Tests >> The user can access and apply all filters on the "Process" tab of the user's page @OVAC-5045 @regression
- Location: tests/users/usersTests.spec.ts:627:7

# Error details

```
TimeoutError: page.waitForURL: Timeout 10000ms exceeded.
=========================== logs ===========================
waiting for navigation until "commit"
============================================================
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
          - /url: /company/1112/users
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
            - button "Back" [ref=e98] [cursor=pointer]:
              - generic [ref=e99]: 
            - generic [ref=e102]:
              - img "AS" [ref=e105]:
                - paragraph [ref=e106]: AS
              - generic [ref=e107]: Alexis Sierra
              - superscript [ref=e108]:
                - generic [ref=e109]: 
          - generic [ref=e111]:
            - button "Help" [ref=e112] [cursor=pointer]:
              - generic [ref=e113]: 
            - paragraph [ref=e118]: Admin agent
            - generic [ref=e120]:
              - generic [ref=e121]: 
              - generic [ref=e122]: Activated
            - button [ref=e126] [cursor=pointer]:
              - button "Botón" [ref=e128]:
                - generic [ref=e129]: 
            - button "Save" [ref=e131] [cursor=pointer]:
              - generic [ref=e132]:
                - generic [ref=e133]: Save
                - generic [ref=e135]: 
        - generic [ref=e137]:
          - tablist "Pestañas" [ref=e140]:
            - tab [selected] [ref=e141] [cursor=pointer]:
              - paragraph [ref=e143]: Details
            - tab [ref=e144] [cursor=pointer]:
              - paragraph [ref=e146]: Entities
            - tab [ref=e147] [cursor=pointer]:
              - paragraph [ref=e149]: Appointments
            - tab [active] [ref=e150] [cursor=pointer]:
              - paragraph [ref=e152]: Processes
            - tab [ref=e153] [cursor=pointer]:
              - paragraph [ref=e155]: Activity
            - tab [ref=e156] [cursor=pointer]:
              - paragraph [ref=e158]: Connections
          - generic [ref=e161]:
            - button "Help" [ref=e163] [cursor=pointer]:
              - generic [ref=e164]: 
            - generic [ref=e166]:
              - generic [ref=e168]:
                - generic [ref=e171]:
                  - generic [ref=e172]: Creation date
                  - generic [ref=e173]: 09/12/2026 15:41
                - generic [ref=e177]:
                  - generic [ref=e178]: Activation date
                  - generic [ref=e179]: 09/12/2026 15:41
                - generic [ref=e183]:
                  - generic [ref=e184]: Status
                  - generic [ref=e187]:
                    - generic [ref=e188]: 
                    - generic [ref=e189]: Activated
                - generic [ref=e193]:
                  - generic [ref=e194]: Last connection
                  - generic [ref=e195]: 22/12/2026 12:24
              - generic [ref=e199]:
                - generic [ref=e202]:
                  - textbox "Name" [required] [ref=e203]:
                    - /placeholder: ""
                    - text: Alexis
                  - generic [ref=e204]:
                    - generic [ref=e205]: Name
                    - generic [aria-hidden] [ref=e206]: "*"
                  - group [aria-hidden]
                - generic [ref=e210]:
                  - textbox "Surname" [required] [ref=e211]:
                    - /placeholder: ""
                    - text: Sierra
                  - generic [ref=e212]:
                    - generic [ref=e213]: Surname
                    - generic [aria-hidden] [ref=e214]: "*"
                  - group [aria-hidden]
                - generic [ref=e220]:
                  - generic [ref=e222]:
                    - img "ES" [ref=e224]
                    - generic [ref=e225]: +
                  - combobox "Mobile phone" [required] [ref=e226]: "34"
                  - generic [ref=e227]:
                    - generic [ref=e228]: Mobile phone
                    - generic [aria-hidden] [ref=e229]: "*"
                  - button "Open options" [ref=e230] [cursor=pointer]
                  - group [aria-hidden]
                  - button "Botón" [ref=e231] [cursor=pointer]:
                    - generic [ref=e232]: 
                - generic [ref=e236]:
                  - textbox "Campo de texto" [ref=e237]:
                    - /placeholder: ""
                    - text: "663583270"
                  - group [aria-hidden]
                - generic [ref=e240]:
                  - generic [ref=e241]:
                    - textbox "DNI" [invalid] [required] [ref=e242]:
                      - /placeholder: ""
                      - text: deleted_45143904X_1796848483170
                    - generic [ref=e243]:
                      - generic [ref=e244]: DNI
                      - generic [aria-hidden] [ref=e245]: "*"
                    - group [aria-hidden]
                    - generic [aria-hidden] [ref=e246]: 
                  - alert [ref=e249]: The ID/NIE is invalid.
                - generic [ref=e253]:
                  - generic [ref=e254] [cursor=pointer]:
                    - generic [ref=e255]: Español
                    - combobox "Language": Español
                    - generic [ref=e256]: Language
                  - group [aria-hidden]
                - generic [ref=e261]:
                  - textbox "E-mail" [disabled] [required] [ref=e262]:
                    - /placeholder: ""
                    - text: alexis.sierra+0209@councilbox.com
                  - generic [ref=e263]:
                    - generic [ref=e264]: E-mail
                    - generic [aria-hidden] [ref=e265]: "*"
                  - group [aria-hidden]
                - generic [ref=e269]:
                  - textbox "External ID" [ref=e270]:
                    - /placeholder: ""
                  - generic: External ID
                  - group [aria-hidden]
                - generic [ref=e275]:
                  - generic [ref=e276] [cursor=pointer]:
                    - generic [ref=e277]: Admin agent
                    - combobox "Role": Admin agent
                    - generic [ref=e278]: Role
                  - group [aria-hidden]
                - generic [ref=e284]:
                  - textbox "User alias for video calls" [ref=e285]:
                    - /placeholder: ""
                  - generic: User alias for video calls
                  - group [aria-hidden]
              - generic [ref=e287]:
                - generic [ref=e289] [cursor=pointer]:
                  - checkbox "You can create instant appointments." [checked] [ref=e291]
                  - generic [ref=e292]: You can create instant appointments.
                - generic [ref=e294] [cursor=pointer]:
                  - checkbox "Appointments can be accessed" [checked] [ref=e296]
                  - generic [ref=e297]: Appointments can be accessed
                - generic [ref=e299] [cursor=pointer]:
                  - checkbox "Processes can be accessed" [checked] [ref=e301]
                  - generic [ref=e302]: Processes can be accessed
        - generic [ref=e304]:
          - generic [ref=e305] [cursor=pointer]: Legal notice and Terms and conditions of use
          - generic [ref=e306] [cursor=pointer]: Privacy policy
  - generic [ref=e307]:
    - generic [ref=e311]:
      - generic [ref=e312]: New version OVAC 8.8
      - generic [ref=e313]:
        - generic [ref=e314]: We have updated the app to the latest version to offer you a better experience. This update includes important improvements, error corrections and optimizations so that use will be easier and friendlier.
        - generic [ref=e315]: Review upgrades
    - button [ref=e321] [cursor=pointer]
```

# Test source

```ts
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
  722 | 
  723 |     /**
  724 |      * Hovers over the charts on the Activity tab (XR-3001).
  725 |      */
  726 |     async hoverOverActivityChart() {
  727 |         await test.step('Hover over charts on Activity tab', async () => {
  728 |             const chart = this.page.locator('svg[viewBox="0 0 583 360"], svg:has(path[fill]), .recharts-surface').first();
  729 |             await chart.waitFor({ state: 'visible', timeout: 10000 });
  730 |             await chart.hover();
  731 |             await this.page.waitForTimeout(500);
  732 |             await expect(chart).toBeVisible();
  733 |         });
  734 |     }
  735 | 
  736 |     /**
  737 |      * Clicks on the first user row in the table (XR-2564 / OVAC-5197).
  738 |      */
  739 |     async clickFirstUserRow() {
  740 |         await test.step('Click on first user row in the table', async () => {
  741 |             await this.dismissModal();
  742 |             const row = this.page.locator('table tbody tr').first();
  743 |             await row.waitFor({ state: 'visible', timeout: 10000 });
  744 |             const cell = row.locator('td:first-child');
  745 |             await cell.click();
  746 |             await this.page.waitForURL(/\/users\/\d+\/edit/i, { timeout: 10000, waitUntil: 'commit' });
  747 |         });
  748 |     }
  749 | 
  750 |     /**
  751 |      * Verifies that the Edit User page contains all required fields and tabs (XR-2564 / OVAC-5197).
  752 |      */
  753 |     async verifyEditUserPageContainsAllFieldsAndTabs() {
  754 |         await test.step('Verify Edit User page contains all fields and tabs', async () => {
  755 |             await this.dismissModal();
  756 |             // Verify tabs
  757 |             const tabsContainer = this.page.locator('.MuiTabs-root, nav, [role="tablist"]').first();
  758 |             await expect(tabsContainer).toBeVisible({ timeout: 10000 });
  759 |             await expect(this.page.locator('[role="tab"], button').filter({ hasText: /^DETAILS$|^DETALLES$/i }).first()).toBeVisible();
  760 |             await expect(this.page.locator('[role="tab"], button').filter({ hasText: /^ENTITIES$|^ENTIDADES$|^INSTITUTIONS$/i }).first()).toBeVisible();
  761 |             await expect(this.page.locator('[role="tab"], button').filter({ hasText: /^APPOINTMENTS$|^CITAS$/i }).first()).toBeVisible();
  762 | 
  763 |             // Verify form fields
  764 |             await expect(this.page.locator('label, div').filter({ hasText: /^Name|^Nombre/i }).first()).toBeVisible();
  765 |             await expect(this.page.locator('label, div').filter({ hasText: /^Surname|^Apellidos/i }).first()).toBeVisible();
  766 |             await expect(this.page.locator('label, div').filter({ hasText: /^Mobile phone|^Teléfono/i }).first()).toBeVisible();
  767 |             await expect(this.page.locator('label, div').filter({ hasText: /^DNI|^TIN|^NIF/i }).first()).toBeVisible();
  768 |             await expect(this.page.locator('label, div').filter({ hasText: /^Language|^Idioma/i }).first()).toBeVisible();
  769 |             await expect(this.page.locator('label, div').filter({ hasText: /^E-mail|^Email|^Correo/i }).first()).toBeVisible();
  770 |             await expect(this.page.locator('label, div').filter({ hasText: /^External ID|^ID externo/i }).first()).toBeVisible();
  771 |         });
  772 |     }
  773 | 
  774 |     /**
  775 |      * Verifies that the Process / Processes tab is visible on the user edit page (OVAC-5048).
  776 |      */
  777 |     async verifyProcessesTabDisplayed() {
  778 |         await test.step('Verify Process tab is displayed on user edit page', async () => {
  779 |             const processTab = this.page.locator('[role="tab"]').filter({ hasText: /^PROCESSES$|^PROCESS$|^PROCESOS$/i }).first();
  780 |             await expect(processTab).toBeVisible({ timeout: 10000 });
  781 |         });
  782 |     }
  783 | 
  784 |     /**
  785 |      * Navigates to the Processes / Managements tab on the user details page (OVAC-5047, OVAC-5045).
  786 |      */
  787 |     async clickProcessesTabOnUserDetails() {
  788 |         await test.step('Click Processes tab on user details', async () => {
  789 |             await this.dismissModal();
  790 |             const processTab = this.page.locator('[role="tab"]').filter({ hasText: /^PROCESSES$|^PROCESS$|^PROCESOS$/i }).first();
  791 |             await processTab.waitFor({ state: 'visible', timeout: 10000 });
  792 |             await processTab.click();
  793 |             // Retry click once if React tab handler wasn't hydrated yet on SPA transition
  794 |             if (await processTab.getAttribute('aria-selected') !== 'true') {
  795 |                 await this.page.waitForTimeout(500);
  796 |                 await processTab.click({ force: true });
  797 |             }
> 798 |             await this.page.waitForURL(/\/(managements|processes)/i, { timeout: 10000, waitUntil: 'commit' });
      |                             ^ TimeoutError: page.waitForURL: Timeout 10000ms exceeded.
  799 |         });
  800 |     }
  801 | 
  802 |     /**
  803 |      * Verifies that the user processes table and accurate process count are displayed (OVAC-5047).
  804 |      */
  805 |     async verifyUserProcessesTableDisplayed(): Promise<string> {
  806 |         return await test.step('Verify user processes table and process count are displayed', async () => {
  807 |             const table = this.page.locator('table').first();
  808 |             await expect(table).toBeVisible({ timeout: 10000 });
  809 | 
  810 |             const countLocator = this.page.locator('.MuiTablePagination-root, [class*="pagination"]').or(
  811 |                 this.page.getByText(/No results were found/i)
  812 |             ).first();
  813 |             await expect(countLocator).toBeVisible({ timeout: 10000 });
  814 |             const countText = await countLocator.innerText();
  815 |             expect(countText).toBeTruthy();
  816 |             return countText;
  817 |         });
  818 |     }
  819 | 
  820 |     /**
  821 |      * Verifies that filters on the Processes tab can be accessed and used (OVAC-5045).
  822 |      */
  823 |     async verifyProcessesFiltersDisplayed() {
  824 |         await test.step('Verify procedure type and entity filters on Processes tab', async () => {
  825 |             const statusFilter = this.page.getByRole('combobox', { name: /Status|Estado/i }).or(
  826 |                 this.page.locator('.MuiFormControl-root, .cbx-inputText-container').filter({ hasText: /Status|Estado/i })
  827 |             ).first();
  828 |             await expect(statusFilter).toBeVisible({ timeout: 10000 });
  829 | 
  830 |             const procTypeFilter = this.page.getByRole('combobox', { name: /Types of procedures|Tipos de procedimientos/i }).or(
  831 |                 this.page.locator('.MuiFormControl-root, .cbx-inputText-container').filter({ hasText: /Types of procedures|Tipos de procedimientos/i })
  832 |             ).first();
  833 |             await expect(procTypeFilter).toBeVisible({ timeout: 10000 });
  834 | 
  835 |             const entityFilter = this.page.getByRole('combobox', { name: /Entities|Entidades/i }).or(
  836 |                 this.page.locator('.MuiFormControl-root, .cbx-inputText-container').filter({ hasText: /Entities|Entidades/i })
  837 |             ).first();
  838 |             await expect(entityFilter).toBeVisible({ timeout: 10000 });
  839 |         });
  840 |     }
  841 | 
  842 |     /**
  843 |      * Triggers export on the Users page via the User reports modal (OVAC-5280).
  844 |      */
  845 |     async exportUsersReport(): Promise<string> {
  846 |         return await test.step('Export users file via User reports modal', async () => {
  847 |             await this.dismissModal();
  848 |             const openExportBtn = this.page.getByRole('button', { name: /Export|Exportar/i })
  849 |                 .or(this.page.locator('button:has(.ri-download-line)'))
  850 |                 .first();
  851 |             await openExportBtn.waitFor({ state: 'visible', timeout: 10000 });
  852 |             await openExportBtn.click();
  853 | 
  854 |             const modal = this.page.locator('[role="dialog"], .cbx-Modal-container')
  855 |                 .filter({ hasText: /User reports|Informes de usuarios/i })
  856 |                 .first();
  857 |             await expect(modal).toBeVisible({ timeout: 10000 });
  858 | 
  859 |             const modalExportBtn = modal.getByRole('button', { name: /Export|Exportar/i }).first();
  860 |             await modalExportBtn.waitFor({ state: 'visible', timeout: 5000 });
  861 | 
  862 |             const [download] = await Promise.all([
  863 |                 this.page.waitForEvent('download', { timeout: 15000 }),
  864 |                 modalExportBtn.click(),
  865 |             ]);
  866 | 
  867 |             return download.suggestedFilename();
  868 |         });
  869 |     }
  870 | 
  871 |     /**
  872 |      * Triggers export of appointments history on a specific user's page (OVAC-5294).
  873 |      */
  874 |     async exportUserAppointments(): Promise<string> {
  875 |         return await test.step('Export appointments history for user', async () => {
  876 |             const exportBtn = this.page.getByRole('button', { name: /Export|Exportar/i })
  877 |                 .or(this.page.locator('button:has(.ri-download-line)'))
  878 |                 .first();
  879 |             await exportBtn.waitFor({ state: 'visible', timeout: 10000 });
  880 | 
  881 |             const [download] = await Promise.all([
  882 |                 this.page.waitForEvent('download', { timeout: 15000 }),
  883 |                 exportBtn.click(),
  884 |             ]);
  885 | 
  886 |             return download.suggestedFilename();
  887 |         });
  888 |     }
  889 | 
  890 |     /**
  891 |      * Sorts the user list alphabetically ascending by role (OVAC-5831).
  892 |      */
  893 |     async sortByRoleAscending() {
  894 |         await test.step('Sort user list alphabetically ascending by role', async () => {
  895 |             const roleButton = this.page.getByRole('columnheader', { name: /Role/i }).getByRole('button').or(
  896 |                 this.page.locator('th button').filter({ hasText: /Role|Rol/i })
  897 |             ).first();
  898 |             await roleButton.waitFor({ state: 'visible', timeout: 10000 });
```