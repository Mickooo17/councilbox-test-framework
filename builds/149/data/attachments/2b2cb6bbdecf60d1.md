# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/procedures/procedureTests.spec.ts >> Procedures - Configuration & Documentation Tab Tests >> Without the consents, new procedures can be created - Procedures @XR-2561 @regression
- Location: tests/procedures/procedureTests.spec.ts:232:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText(/The procedure does not require any associated consent|El procedimiento no requiere ningún consentimiento asociado/i).first()
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByText(/The procedure does not require any associated consent|El procedimiento no requiere ningún consentimiento asociado/i).first() with timeout 10000ms
  - waiting for getByText(/The procedure does not require any associated consent|El procedimiento no requiere ningún consentimiento asociado/i).first()

```

```yaml
- button ""
- link " Activitat":
  - /url: /company/1112/activity/dashboardCouncils
  - button " Activitat"
- link " Cites":
  - /url: /company/1112
  - button " Cites"
- link " Gestions":
  - /url: /company/1112/managements
  - button " Gestions"
- link " Tràmits":
  - /url: /company/1112/procedures
  - button " Tràmits"
- link " Plantilles":
  - /url: /company/1112/drafts
  - button " Plantilles"
- link " Documentació":
  - /url: /company/1112/documentation
  - button " Documentació"
- link " Entitats":
  - /url: /company/1112/entities
  - button " Entitats"
- link " Usuaris":
  - /url: /company/1112/users
  - button " Usuaris"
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
      - img "Logo Oficina Virtual d'Atenció al Ciutadà"
      - text: 
- text:   Automation Procedure 123390
- button "Ajuda": 
- paragraph: Vídeocita
- text:  Esborrany
- button "button": 
- button "Anterior"
- button "Continuar "
- navigation "Progress":
  - list:
    - listitem:
      - button "Detalls (done)":
        - paragraph: Detalls
        - text: (done)
    - listitem:
      - button "Entitats (done)":
        - paragraph: Entitats
        - text: (done)
    - listitem:
      - button "Passos del tràmit (actual)":
        - paragraph: Passos del tràmit
        - text: (actual)
    - listitem:
      - button "Documentació":
        - paragraph: Documentació
    - listitem:
      - button "Configuració":
        - paragraph: Configuració
    - listitem:
      - button "Revisar":
        - paragraph: Revisar
- text: Lliure
- combobox "Navegació": Lliure
- text: Navegació
- button "Ajuda": 
- text: La gestió no disposa de cap consentiment associat.
- button "Afegir"
- text: Aviso legal y Términos y condiciones de uso Política de privacidad de Councilbox Technology S.L.  0 seleccionats
```

# Test source

```ts
  618 |             // Click 3-dots dropdown menu button for the document
  619 |             const threeDotsButton = docElement.locator('..').locator('button, [role="button"]')
  620 |                 .or(this.page.locator('div[style*="height: 44px"]').filter({ has: docElement }).locator('.cbx-dropdown-container button, button:has(.ri-more-2-fill), button'))
  621 |                 .first();
  622 |             await threeDotsButton.waitFor({ state: 'visible', timeout: 5000 });
  623 |             await threeDotsButton.click({ force: true });
  624 |             await this.page.waitForTimeout(500);
  625 | 
  626 |             // Set up download listener
  627 |             const downloadPromise = this.page.waitForEvent('download');
  628 | 
  629 |             // Click Download option from the cbx dropdown menu
  630 |             const downloadMenuItem = this.page.locator('li[id^="download"], .cbx-menuItem:has-text("Download")')
  631 |                 .or(this.page.getByRole('menuitem', { name: /Download|Descargar/i }))
  632 |                 .or(this.page.getByRole('button', { name: /Download|Descargar/i }))
  633 |                 .first();
  634 |             if (!await downloadMenuItem.isVisible({ timeout: 3000 }).catch(() => false)) {
  635 |                 await threeDotsButton.click({ force: true });
  636 |                 await this.page.waitForTimeout(500);
  637 |             }
  638 |             await downloadMenuItem.waitFor({ state: 'visible', timeout: 10000 });
  639 |             await downloadMenuItem.click({ force: true });
  640 | 
  641 |             const download = await downloadPromise;
  642 |             return download;
  643 |         });
  644 |     }
  645 | 
  646 |     async selectNavigationType(type: 'Linear' | 'Free') {
  647 |         await test.step(`Select Navigation type: ${type}`, async () => {
  648 |             const select = this.page.getByRole('combobox', { name: /Navigation|Navegación/i })
  649 |                 .or(this.page.locator('#mui-component-select-Navigation, #mui-component-select-Navegación, [aria-labelledby*="select-Navig" i], [aria-labelledby*="select-Naveg" i]'))
  650 |                 .first();
  651 |             await select.waitFor({ state: 'visible', timeout: 10000 });
  652 |             await select.click({ force: true });
  653 |             await this.page.waitForTimeout(500);
  654 | 
  655 |             const typeRegex = new RegExp(`^${type}$|^${type === 'Linear' ? 'Lineal' : 'Libre'}$`, 'i');
  656 |             const option = this.page.locator('li[role="option"], .MuiMenuItem-root, [role="option"]').filter({ hasText: typeRegex }).first();
  657 |             await option.waitFor({ state: 'visible', timeout: 5000 });
  658 |             await option.click({ force: true });
  659 |             await this.page.waitForTimeout(1000);
  660 |         });
  661 |     }
  662 | 
  663 |     async verifyNavigationType(expectedType: 'Linear' | 'Free') {
  664 |         await test.step(`Verify Navigation type is ${expectedType}`, async () => {
  665 |             const select = this.page.getByRole('combobox', { name: /Navigation|Navegación/i })
  666 |                 .or(this.page.locator('#mui-component-select-Navigation, #mui-component-select-Navegación, [aria-labelledby*="select-Navig" i], [aria-labelledby*="select-Naveg" i]'))
  667 |                 .first();
  668 |             await select.waitFor({ state: 'visible', timeout: 10000 });
  669 |             const expectedRegex = new RegExp(`${expectedType}|${expectedType === 'Linear' ? 'Lineal' : 'Libre'}`, 'i');
  670 |             try {
  671 |                 await expect(select).toHaveValue(expectedRegex, { timeout: 3000 });
  672 |             } catch {
  673 |                 await expect(select).toHaveText(expectedRegex);
  674 |             }
  675 |         });
  676 |     }
  677 | 
  678 |     async advanceToReviewTab() {
  679 |         await test.step('Advance wizard to Review tab', async () => {
  680 |             for (let i = 0; i < 6; i++) {
  681 |                 if (this.page.url().includes('/review')) break;
  682 |                 const nextBtn = this.page.locator('#procedure-editor-next').or(this.page.getByRole('button', { name: /Continue|Continuar/i })).first();
  683 |                 if (await nextBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
  684 |                     await nextBtn.click({ force: true });
  685 |                     await this.page.waitForTimeout(1000);
  686 |                 }
  687 |             }
  688 |             await this.page.waitForURL(/.*\/review/i, { timeout: 15000 });
  689 |         });
  690 |     }
  691 | 
  692 |     async publishProcedure() {
  693 |         await test.step('Publish procedure from Review tab', async () => {
  694 |             const publishBtn = this.page.getByRole('button', { name: /Publish|Publicar/i })
  695 |                 .or(this.page.locator('#council-editor-publish, button:has-text("PUBLISH"), button:has-text("PUBLICAR")'))
  696 |                 .first();
  697 |             await publishBtn.waitFor({ state: 'visible', timeout: 10000 });
  698 |             await publishBtn.click({ force: true });
  699 |             await this.page.waitForTimeout(1000);
  700 | 
  701 |             // Confirm publish in modal dialog
  702 |             const dialog = this.page.locator('#modal, .MuiDialog-root, [role="dialog"]').first();
  703 |             const acceptBtn = dialog.getByRole('button', { name: /Publish|Publicar|Accept|Aceptar/i })
  704 |                 .or(this.page.locator('#modal-button-accept, #modal button.cbx-primary, #alert-confirm button'))
  705 |                 .first();
  706 |             if (await acceptBtn.isVisible({ timeout: 5000 }).catch(() => false)) {
  707 |                 await acceptBtn.click({ force: true });
  708 |             }
  709 | 
  710 |             await this.page.waitForLoadState('domcontentloaded');
  711 |             await this.page.waitForTimeout(2000);
  712 |         });
  713 |     }
  714 | 
  715 |     async verifyNoConsentsAssociatedMessage() {
  716 |         await test.step('Verify message indicating no consents are associated with procedure', async () => {
  717 |             const emptyMessage = this.page.getByText(/The procedure does not require any associated consent|El procedimiento no requiere ningún consentimiento asociado/i).first();
> 718 |             await expect(emptyMessage).toBeVisible({ timeout: 10000 });
      |                                        ^ Error: expect(locator).toBeVisible() failed
  719 |         });
  720 |     }
  721 | 
  722 |     async openProcedureFromList(name: string) {
  723 |         await test.step(`Open procedure from list: "${name}"`, async () => {
  724 |             await this.navigateToProcedures();
  725 |             const searchInput = this.page.getByPlaceholder(/Search for procedures|Buscar trámites|Buscar/i).or(this.page.locator('input[placeholder*="Search" i], input[placeholder*="Buscar" i]')).first();
  726 |             await searchInput.waitFor({ state: 'visible', timeout: 10000 });
  727 |             await searchInput.fill(name);
  728 |             await this.page.waitForTimeout(1000);
  729 | 
  730 |             const row = this.tableBody.locator('tr').filter({ hasText: name }).first();
  731 |             await row.waitFor({ state: 'visible', timeout: 10000 });
  732 |             await row.click({ force: true });
  733 |             await this.page.waitForLoadState('networkidle');
  734 |             await this.page.waitForTimeout(1500);
  735 |         });
  736 |     }
  737 | 
  738 |     async clickConsentsTabInWizardOrEdit() {
  739 |         await test.step('Click Consents tab/step in wizard or procedure view', async () => {
  740 |             const consentsStep = this.page.locator('.cbx-stepper-item-text, [role="tab"], .MuiTab-root, nav button')
  741 |                 .filter({ hasText: /Steps of the procedure|Pasos del procedimiento|Consents|Consentimientos/i })
  742 |                 .first();
  743 |             await consentsStep.waitFor({ state: 'visible', timeout: 10000 });
  744 |             await consentsStep.click({ force: true });
  745 |             await this.page.waitForTimeout(1000);
  746 |         });
  747 |     }
  748 | 
  749 |     async clickConfigurationTabInWizardOrEdit() {
  750 |         await test.step('Click Configuration tab/step in wizard or procedure view', async () => {
  751 |             const configStep = this.page.locator('.cbx-stepper-item-text').filter({ hasText: /^Configuration$|^Configuración$/i }).or(
  752 |                 this.page.locator('[role="tab"], .MuiTab-root, p, div').filter({ hasText: /^Configuration$|^Configuración$/i })
  753 |             ).first();
  754 |             await configStep.waitFor({ state: 'visible', timeout: 10000 });
  755 |             await configStep.click({ force: true });
  756 |             await this.page.waitForTimeout(1000);
  757 |             await this.generalHeading.waitFor({ state: 'visible', timeout: 15000 });
  758 |         });
  759 |     }
  760 | 
  761 |     async clickStepperTab(tabName: 'Details' | 'Entities' | 'Consents' | 'Documentation' | 'Configuration' | 'Review') {
  762 |         await test.step(`Click stepper tab: ${tabName}`, async () => {
  763 |             const patterns: Record<string, RegExp> = {
  764 |                 Details: /Details|Detalles/i,
  765 |                 Entities: /Entities|Entidades/i,
  766 |                 Consents: /Consents|Consentimientos|Steps of the procedure|Pasos del procedimiento/i,
  767 |                 Documentation: /Documentation|Documentación/i,
  768 |                 Configuration: /Configuration|Configuración/i,
  769 |                 Review: /Review|Revisión/i,
  770 |             };
  771 |             const pattern = patterns[tabName] || new RegExp(tabName, 'i');
  772 |             const stepTab = this.page.locator('nav button, .cbx-stepper-item-contentText, .cbx-stepper-item-text, [role="tab"]')
  773 |                 .filter({ hasText: pattern })
  774 |                 .first();
  775 |             await stepTab.waitFor({ state: 'visible', timeout: 10000 });
  776 |             await stepTab.click();
  777 |             await this.page.waitForTimeout(1000);
  778 |         });
  779 |     }
  780 | 
  781 |     async clickPrevious() {
  782 |         await test.step('Click Previous button', async () => {
  783 |             const prevBtn = this.page.getByRole('button', { name: /Previous|Anterior/i })
  784 |                 .or(this.page.locator('#procedure-editor-prev'))
  785 |                 .first();
  786 |             await prevBtn.waitFor({ state: 'visible', timeout: 10000 });
  787 |             await prevBtn.click({ force: true });
  788 |             await this.page.waitForTimeout(1000);
  789 |         });
  790 |     }
  791 | 
  792 |     async searchProcedure(name: string) {
  793 |         await test.step(`Search procedure: "${name}"`, async () => {
  794 |             const searchInput = this.page.getByPlaceholder(/Search for procedures|Buscar trámites|Buscar/i).or(this.page.locator('input[placeholder*="Search" i], input[placeholder*="Buscar" i]')).first();
  795 |             await searchInput.waitFor({ state: 'visible', timeout: 10000 });
  796 |             await searchInput.fill(name);
  797 |             await this.page.waitForTimeout(1000);
  798 |         });
  799 |     }
  800 | 
  801 |     async verifyProcedureInTable(name: string) {
  802 |         await test.step(`Verify procedure "${name}" is displayed in table`, async () => {
  803 |             const row = this.tableBody.locator('tr').filter({ hasText: name }).first();
  804 |             await expect(row).toBeVisible({ timeout: 10000 });
  805 |         });
  806 |     }
  807 | 
  808 |     async verifyProcedureNotInTable(name: string) {
  809 |         await test.step(`Verify procedure "${name}" is NOT displayed in table`, async () => {
  810 |             await this.page.waitForTimeout(1000);
  811 |             const row = this.tableBody.locator('tr').filter({ hasText: name });
  812 |             await expect(row).toHaveCount(0, { timeout: 5000 });
  813 |         });
  814 |     }
  815 | 
  816 |     async scrollToProcedureActions(name: string) {
  817 |         await test.step(`Scroll horizontally to 3-dots action button for procedure: "${name}"`, async () => {
  818 |             const row = this.page.getByRole('row', { name: new RegExp(name, 'i') }).or(
```