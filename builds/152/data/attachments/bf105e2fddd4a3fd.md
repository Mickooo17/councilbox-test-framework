# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/procedures/procedureTests.spec.ts >> Procedures - Configuration & Documentation Tab Tests >> Without the consents, new procedures can be created - Procedures @XR-2561 @regression
- Location: tests/procedures/procedureTests.spec.ts:233:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('tbody').locator('tr').filter({ hasText: 'Automation Procedure 512098' }).first()
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('tbody').locator('tr').filter({ hasText: 'Automation Procedure 512098' }).first() with timeout 10000ms
  - waiting for locator('tbody').locator('tr').filter({ hasText: 'Automation Procedure 512098' }).first()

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
- text: All
- combobox "Entity": All
- text: Entity All status
- combobox "Status": All status
- text: Status All
- combobox "Types": All
- text: Types All
- combobox "Expiration date": All
- text: Expiration date
- button "Search": 
- textbox "Search by participant or record":
  - /placeholder: Search for procedures
  - text: Automation Procedure 512098
- button "List view"
- button "Help"
- heading "Grupo Castelar Servicios Legales y Financieros S.A" [level=2]
- paragraph: Video-appointment
- text: Automation Procedure 512098
- button "More actions"
- text:  Indefinite Published
- button "Add procedure"
- text: Legal notice and Terms and conditions of use Privacy policy  0 selected SELECT ALL
- img
- text: New version OVAC 8.8 We have updated the app to the latest version to offer you a better experience. This update includes important improvements, error corrections and optimizations so that use will be easier and friendlier. Review upgrades
- button
```

# Test source

```ts
  705 |                 .or(this.page.locator('#modal-button-accept, #modal button.cbx-primary, #alert-confirm button'))
  706 |                 .first();
  707 |             if (await acceptBtn.isVisible({ timeout: 5000 }).catch(() => false)) {
  708 |                 await acceptBtn.click({ force: true });
  709 |             }
  710 | 
  711 |             await this.page.waitForLoadState('domcontentloaded');
  712 |             await this.page.waitForTimeout(2000);
  713 |         });
  714 |     }
  715 | 
  716 |     async verifyNoConsentsAssociatedMessage() {
  717 |         await test.step('Verify message indicating no consents are associated with procedure', async () => {
  718 |             const emptyMessage = this.page.getByText(/The procedure does not require any associated consent|El procedimiento no requiere ningún consentimiento asociado/i).first();
  719 |             await expect(emptyMessage).toBeVisible({ timeout: 10000 });
  720 |         });
  721 |     }
  722 | 
  723 |     async openProcedureFromList(name: string) {
  724 |         await test.step(`Open procedure from list: "${name}"`, async () => {
  725 |             await this.navigateToProcedures();
  726 |             const searchInput = this.page.getByPlaceholder(/Search for procedures|Buscar trámites|Buscar/i).or(this.page.locator('input[placeholder*="Search" i], input[placeholder*="Buscar" i]')).first();
  727 |             await searchInput.waitFor({ state: 'visible', timeout: 10000 });
  728 |             await searchInput.fill(name);
  729 |             await this.page.waitForTimeout(1000);
  730 | 
  731 |             const row = this.tableBody.locator('tr').filter({ hasText: name }).first();
  732 |             await row.waitFor({ state: 'visible', timeout: 10000 });
  733 |             await row.click({ force: true });
  734 |             await this.page.waitForLoadState('networkidle');
  735 |             await this.page.waitForTimeout(1500);
  736 |         });
  737 |     }
  738 | 
  739 |     async clickConsentsTabInWizardOrEdit() {
  740 |         await test.step('Click Consents tab/step in wizard or procedure view', async () => {
  741 |             const consentsStep = this.page.locator('.cbx-stepper-item-text, [role="tab"], .MuiTab-root, nav button')
  742 |                 .filter({ hasText: /Steps of the procedure|Pasos del procedimiento|Consents|Consentimientos/i })
  743 |                 .first();
  744 |             await consentsStep.waitFor({ state: 'visible', timeout: 10000 });
  745 |             await consentsStep.click({ force: true });
  746 |             await this.page.waitForTimeout(1000);
  747 |         });
  748 |     }
  749 | 
  750 |     async clickConfigurationTabInWizardOrEdit() {
  751 |         await test.step('Click Configuration tab/step in wizard or procedure view', async () => {
  752 |             const configStep = this.page.locator('.cbx-stepper-item-text').filter({ hasText: /^Configuration$|^Configuración$/i }).or(
  753 |                 this.page.locator('[role="tab"], .MuiTab-root, p, div').filter({ hasText: /^Configuration$|^Configuración$/i })
  754 |             ).first();
  755 |             await configStep.waitFor({ state: 'visible', timeout: 10000 });
  756 |             await configStep.click({ force: true });
  757 |             await this.page.waitForTimeout(1000);
  758 |             await this.generalHeading.waitFor({ state: 'visible', timeout: 15000 });
  759 |         });
  760 |     }
  761 | 
  762 |     async clickStepperTab(tabName: 'Details' | 'Entities' | 'Consents' | 'Documentation' | 'Configuration' | 'Review') {
  763 |         await test.step(`Click stepper tab: ${tabName}`, async () => {
  764 |             const patterns: Record<string, RegExp> = {
  765 |                 Details: /Details|Detalles/i,
  766 |                 Entities: /Entities|Entidades/i,
  767 |                 Consents: /Consents|Consentimientos|Steps of the procedure|Pasos del procedimiento/i,
  768 |                 Documentation: /Documentation|Documentación/i,
  769 |                 Configuration: /Configuration|Configuración/i,
  770 |                 Review: /Review|Revisión/i,
  771 |             };
  772 |             const pattern = patterns[tabName] || new RegExp(tabName, 'i');
  773 |             const stepTab = this.page.locator('nav button, .cbx-stepper-item-contentText, .cbx-stepper-item-text, [role="tab"]')
  774 |                 .filter({ hasText: pattern })
  775 |                 .first();
  776 |             await stepTab.waitFor({ state: 'visible', timeout: 10000 });
  777 |             await stepTab.click();
  778 |             await this.page.waitForTimeout(1000);
  779 |         });
  780 |     }
  781 | 
  782 |     async clickPrevious() {
  783 |         await test.step('Click Previous button', async () => {
  784 |             const prevBtn = this.page.getByRole('button', { name: /Previous|Anterior/i })
  785 |                 .or(this.page.locator('#procedure-editor-prev'))
  786 |                 .first();
  787 |             await prevBtn.waitFor({ state: 'visible', timeout: 10000 });
  788 |             await prevBtn.click({ force: true });
  789 |             await this.page.waitForTimeout(1000);
  790 |         });
  791 |     }
  792 | 
  793 |     async searchProcedure(name: string) {
  794 |         await test.step(`Search procedure: "${name}"`, async () => {
  795 |             const searchInput = this.page.getByPlaceholder(/Search for procedures|Buscar trámites|Buscar/i).or(this.page.locator('input[placeholder*="Search" i], input[placeholder*="Buscar" i]')).first();
  796 |             await searchInput.waitFor({ state: 'visible', timeout: 10000 });
  797 |             await searchInput.fill(name);
  798 |             await this.page.waitForTimeout(1000);
  799 |         });
  800 |     }
  801 | 
  802 |     async verifyProcedureInTable(name: string) {
  803 |         await test.step(`Verify procedure "${name}" is displayed in table`, async () => {
  804 |             const row = this.tableBody.locator('tr').filter({ hasText: name }).first();
> 805 |             await expect(row).toBeVisible({ timeout: 10000 });
      |                               ^ Error: expect(locator).toBeVisible() failed
  806 |         });
  807 |     }
  808 | 
  809 |     async verifyProcedureNotInTable(name: string) {
  810 |         await test.step(`Verify procedure "${name}" is NOT displayed in table`, async () => {
  811 |             await this.page.waitForTimeout(1000);
  812 |             const row = this.tableBody.locator('tr').filter({ hasText: name });
  813 |             await expect(row).toHaveCount(0, { timeout: 5000 });
  814 |         });
  815 |     }
  816 | 
  817 |     async scrollToProcedureActions(name: string) {
  818 |         await test.step(`Scroll horizontally to 3-dots action button for procedure: "${name}"`, async () => {
  819 |             const row = this.page.getByRole('row', { name: new RegExp(name, 'i') }).or(
  820 |                 this.tableBody.locator('tr').filter({ hasText: name })
  821 |             ).first();
  822 |             await row.waitFor({ state: 'visible', timeout: 10000 });
  823 | 
  824 |             // Hover row to ensure actions are active
  825 |             await row.hover().catch(() => {});
  826 | 
  827 |             // Locate the 3-dots action button
  828 |             const actionButton = row.locator('.cbx-dropdown-container button, button:has(.ri-more-2-fill), button:has(.ri-more-fill)').or(
  829 |                 row.getByRole('button')
  830 |             ).first();
  831 | 
  832 |             await actionButton.scrollIntoViewIfNeeded();
  833 |             await this.page.waitForTimeout(500);
  834 |         });
  835 |     }
  836 | 
  837 |     async openEditProcedureFromRow(name: string) {
  838 |         await test.step(`Open Edit form for procedure: "${name}"`, async () => {
  839 |             const searchInput = this.page.getByPlaceholder(/Search for procedures|Buscar trámites|Buscar/i).or(this.page.locator('input[placeholder*="Search" i], input[placeholder*="Buscar" i]')).first();
  840 |             if (await searchInput.isVisible({ timeout: 5000 }).catch(() => false)) {
  841 |                 await searchInput.fill(name);
  842 |                 await this.page.waitForTimeout(1000);
  843 |             }
  844 |             const row = this.page.getByRole('row', { name: new RegExp(name, 'i') }).or(
  845 |                 this.tableBody.locator('tr').filter({ hasText: name })
  846 |             ).first();
  847 |             await row.waitFor({ state: 'visible', timeout: 10000 });
  848 |             await row.hover().catch(() => {});
  849 | 
  850 |             const actionButton = row.locator('.cbx-dropdown-container button, button:has(.ri-more-2-fill), button:has(.ri-more-fill)').or(
  851 |                 row.getByRole('button')
  852 |             ).first();
  853 |             await actionButton.scrollIntoViewIfNeeded();
  854 |             await actionButton.click();
  855 |             await this.page.waitForTimeout(500);
  856 | 
  857 |             const editMenuItem = this.page.getByRole('button', { name: /Edit|Editar/i })
  858 |                 .or(this.page.getByRole('menuitem', { name: /Edit|Editar/i }))
  859 |                 .or(this.page.getByText(/^Edit$|^Editar$/i))
  860 |                 .first();
  861 |             await editMenuItem.waitFor({ state: 'visible', timeout: 5000 });
  862 |             await editMenuItem.click();
  863 |             await this.page.waitForTimeout(1000);
  864 |         });
  865 |     }
  866 | 
  867 |     async deleteProcedure(name: string, reason: string = 'test something') {
  868 |         await test.step(`Delete procedure: ${name}`, async () => {
  869 |             const searchInput = this.page.getByPlaceholder(/Search for procedures|Buscar trámites|Buscar/i).or(this.page.locator('input[placeholder*="Search" i], input[placeholder*="Buscar" i]')).first();
  870 | 
  871 |             // Only navigate if search input is not already on screen
  872 |             if (!await searchInput.isVisible({ timeout: 1500 }).catch(() => false)) {
  873 |                 await this.navigateToProcedures().catch(() => {});
  874 |                 await this.page.waitForTimeout(1000);
  875 |             }
  876 | 
  877 |             if (await searchInput.isVisible({ timeout: 5000 }).catch(() => false)) {
  878 |                 const currentSearch = await searchInput.inputValue().catch(() => '');
  879 |                 if (!currentSearch.includes(name)) {
  880 |                     await searchInput.fill(name);
  881 |                     await this.page.waitForTimeout(1000);
  882 |                 }
  883 | 
  884 |                 const row = this.page.getByRole('row', { name: new RegExp(name, 'i') }).or(
  885 |                     this.tableBody.locator('tr').filter({ hasText: name })
  886 |                 ).first();
  887 |                 await row.waitFor({ state: 'visible', timeout: 10000 });
  888 | 
  889 |                 // Hover over the row so the button is interactive
  890 |                 await row.hover().catch(() => {});
  891 | 
  892 |                 // Target the 3-dots action button
  893 |                 const actionButton = row.locator('.cbx-dropdown-container button, button:has(.ri-more-2-fill), button:has(.ri-more-fill)').or(
  894 |                     row.getByRole('button')
  895 |                 ).first();
  896 | 
  897 |                 // Scroll horizontally into view
  898 |                 await actionButton.scrollIntoViewIfNeeded();
  899 |                 await this.page.waitForTimeout(400);
  900 | 
  901 |                 // Normal click (allows real browser mouse/pointer events to trigger dropdown)
  902 |                 await actionButton.click();
  903 |                 await this.page.waitForTimeout(500);
  904 | 
  905 |                 // Menu item locator
```