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
- link " Ekintzak":
  - /url: /company/1112/activity/dashboardCouncils
  - button " Ekintzak"
- link " Hitzorduak":
  - /url: /company/1112
  - button " Hitzorduak"
- link " Kudeaketak":
  - /url: /company/1112/managements
  - button " Kudeaketak"
- link " Izapideak":
  - /url: /company/1112/procedures
  - button " Izapideak"
- link " Txantiloiak":
  - /url: /company/1112/drafts
  - button " Txantiloiak"
- link " Dokumentazioa":
  - /url: /company/1112/documentation
  - button " Dokumentazioa"
- link " Entitateak":
  - /url: /company/1112/entities
  - button " Entitateak"
- link " Erabiltzaileak":
  - /url: /company/1112/users
  - button " Erabiltzaileak"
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
      - img "Logo Herritarren Arretarako Bulego Birtuala"
      - text: 
- text:   Automation Procedure 344135
- button "Laguntza": 
- paragraph: Bideo bidezko hitzordua
- text:  Zirriborroa
- button "button": 
- button "Aurrekoa"
- button "Jarraitu "
- navigation "Progress":
  - list:
    - listitem:
      - button "Xehetasunak (done)":
        - paragraph: Xehetasunak
        - text: (done)
    - listitem:
      - button "Entitateak (done)":
        - paragraph: Entitateak
        - text: (done)
    - listitem:
      - button "Izapidearen urratsak (actual)":
        - paragraph: Izapidearen urratsak
        - text: (actual)
    - listitem:
      - button "Dokumentazioa":
        - paragraph: Dokumentazioa
    - listitem:
      - button "Konfigurazioa":
        - paragraph: Konfigurazioa
    - listitem:
      - button "Berrikusi":
        - paragraph: Berrikusi
- text: Aske
- combobox "Nabigazioa": Aske
- text: Nabigazioa
- button "Laguntza": 
- text: Kudeaketak ez du erlazionatutako baimenik.
- button "Gehitu"
- text: Aviso legal y Términos y condiciones de uso Política de privacidad de Councilbox Technology S.L.  0 hautatuta
- img
- text: Bertsio berria OVAC 8.8 Aplikazioa azken bertsiora eguneratu dugu esperientziarik onena eskaintzeko. Eguneraketa honek hobekuntza garrantzitsuak, akatsen zuzenketak eta optimizazioak dakartza, erabiltzeko atseginagoa eta errazagoa izan dadin. Ikusi berritasunak
- button
```

# Test source

```ts
  619 |             // Click 3-dots dropdown menu button for the document
  620 |             const threeDotsButton = docElement.locator('..').locator('button, [role="button"]')
  621 |                 .or(this.page.locator('div[style*="height: 44px"]').filter({ has: docElement }).locator('.cbx-dropdown-container button, button:has(.ri-more-2-fill), button'))
  622 |                 .first();
  623 |             await threeDotsButton.waitFor({ state: 'visible', timeout: 5000 });
  624 |             await threeDotsButton.click({ force: true });
  625 |             await this.page.waitForTimeout(500);
  626 | 
  627 |             // Set up download listener
  628 |             const downloadPromise = this.page.waitForEvent('download');
  629 | 
  630 |             // Click Download option from the cbx dropdown menu
  631 |             const downloadMenuItem = this.page.locator('li[id^="download"], .cbx-menuItem:has-text("Download")')
  632 |                 .or(this.page.getByRole('menuitem', { name: /Download|Descargar/i }))
  633 |                 .or(this.page.getByRole('button', { name: /Download|Descargar/i }))
  634 |                 .first();
  635 |             if (!await downloadMenuItem.isVisible({ timeout: 3000 }).catch(() => false)) {
  636 |                 await threeDotsButton.click({ force: true });
  637 |                 await this.page.waitForTimeout(500);
  638 |             }
  639 |             await downloadMenuItem.waitFor({ state: 'visible', timeout: 10000 });
  640 |             await downloadMenuItem.click({ force: true });
  641 | 
  642 |             const download = await downloadPromise;
  643 |             return download;
  644 |         });
  645 |     }
  646 | 
  647 |     async selectNavigationType(type: 'Linear' | 'Free') {
  648 |         await test.step(`Select Navigation type: ${type}`, async () => {
  649 |             const select = this.page.getByRole('combobox', { name: /Navigation|Navegación/i })
  650 |                 .or(this.page.locator('#mui-component-select-Navigation, #mui-component-select-Navegación, [aria-labelledby*="select-Navig" i], [aria-labelledby*="select-Naveg" i]'))
  651 |                 .first();
  652 |             await select.waitFor({ state: 'visible', timeout: 10000 });
  653 |             await select.click({ force: true });
  654 |             await this.page.waitForTimeout(500);
  655 | 
  656 |             const typeRegex = new RegExp(`^${type}$|^${type === 'Linear' ? 'Lineal' : 'Libre'}$`, 'i');
  657 |             const option = this.page.locator('li[role="option"], .MuiMenuItem-root, [role="option"]').filter({ hasText: typeRegex }).first();
  658 |             await option.waitFor({ state: 'visible', timeout: 5000 });
  659 |             await option.click({ force: true });
  660 |             await this.page.waitForTimeout(1000);
  661 |         });
  662 |     }
  663 | 
  664 |     async verifyNavigationType(expectedType: 'Linear' | 'Free') {
  665 |         await test.step(`Verify Navigation type is ${expectedType}`, async () => {
  666 |             const select = this.page.getByRole('combobox', { name: /Navigation|Navegación/i })
  667 |                 .or(this.page.locator('#mui-component-select-Navigation, #mui-component-select-Navegación, [aria-labelledby*="select-Navig" i], [aria-labelledby*="select-Naveg" i]'))
  668 |                 .first();
  669 |             await select.waitFor({ state: 'visible', timeout: 10000 });
  670 |             const expectedRegex = new RegExp(`${expectedType}|${expectedType === 'Linear' ? 'Lineal' : 'Libre'}`, 'i');
  671 |             try {
  672 |                 await expect(select).toHaveValue(expectedRegex, { timeout: 3000 });
  673 |             } catch {
  674 |                 await expect(select).toHaveText(expectedRegex);
  675 |             }
  676 |         });
  677 |     }
  678 | 
  679 |     async advanceToReviewTab() {
  680 |         await test.step('Advance wizard to Review tab', async () => {
  681 |             for (let i = 0; i < 6; i++) {
  682 |                 if (this.page.url().includes('/review')) break;
  683 |                 const nextBtn = this.page.locator('#procedure-editor-next').or(this.page.getByRole('button', { name: /Continue|Continuar/i })).first();
  684 |                 if (await nextBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
  685 |                     await nextBtn.click({ force: true });
  686 |                     await this.page.waitForTimeout(1000);
  687 |                 }
  688 |             }
  689 |             await this.page.waitForURL(/.*\/review/i, { timeout: 15000 });
  690 |         });
  691 |     }
  692 | 
  693 |     async publishProcedure() {
  694 |         await test.step('Publish procedure from Review tab', async () => {
  695 |             const publishBtn = this.page.getByRole('button', { name: /Publish|Publicar/i })
  696 |                 .or(this.page.locator('#council-editor-publish, button:has-text("PUBLISH"), button:has-text("PUBLICAR")'))
  697 |                 .first();
  698 |             await publishBtn.waitFor({ state: 'visible', timeout: 10000 });
  699 |             await publishBtn.click({ force: true });
  700 |             await this.page.waitForTimeout(1000);
  701 | 
  702 |             // Confirm publish in modal dialog
  703 |             const dialog = this.page.locator('#modal, .MuiDialog-root, [role="dialog"]').first();
  704 |             const acceptBtn = dialog.getByRole('button', { name: /Publish|Publicar|Accept|Aceptar/i })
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
> 719 |             await expect(emptyMessage).toBeVisible({ timeout: 10000 });
      |                                        ^ Error: expect(locator).toBeVisible() failed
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
  805 |             await expect(row).toBeVisible({ timeout: 10000 });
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
```