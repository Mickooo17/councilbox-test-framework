# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/procedures/procedureTests.spec.ts >> Procedures - Configuration & Documentation Tab Tests >> The user has the ability to create a new procedure type "Process" @XR-2469 @OVAC-5781 @regression
- Location: tests/procedures/procedureTests.spec.ts:325:9

# Error details

```
TimeoutError: page.waitForURL: Timeout 15000ms exceeded.
=========================== logs ===========================
waiting for navigation until "load"
============================================================
```

# Page snapshot

```yaml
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
      - generic [ref=e62]: © 2026 v8.8.2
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
    - generic [ref=e92]:
      - generic [ref=e95]:
        - generic [ref=e96]:
          - generic [ref=e98]:
            - generic [ref=e102]:
              - generic [ref=e103] [cursor=pointer]:
                - generic [ref=e104]: All
                - combobox "Entity": All
                - generic [ref=e105]: Entity
              - group [aria-hidden]
            - generic [ref=e111]:
              - generic [ref=e112] [cursor=pointer]:
                - generic [ref=e113]: All status
                - combobox "Status": All status
                - generic [ref=e114]: Status
              - group [aria-hidden]
            - generic [ref=e120]:
              - generic [ref=e121] [cursor=pointer]:
                - generic [ref=e122]: All
                - combobox "Types": All
                - generic [ref=e123]: Types
              - group [aria-hidden]
            - generic [ref=e129]:
              - generic [ref=e130] [cursor=pointer]:
                - generic [ref=e131]: All
                - combobox "Expiration date": All
                - generic [ref=e132]: Expiration date
              - group [aria-hidden]
          - generic [ref=e135]:
            - generic [ref=e139]:
              - button "Search" [ref=e141] [cursor=pointer]:
                - generic [ref=e142]: 
              - textbox "Search by participant or record" [active] [ref=e143]:
                - /placeholder: Search for procedures
                - text: Automation Procedure 824251
            - button "Mosaic view" [ref=e144] [cursor=pointer]:
              - generic [aria-hidden] [ref=e145]: 
            - button "Help" [ref=e146] [cursor=pointer]:
              - generic [aria-hidden] [ref=e147]: 
        - generic [ref=e150]:
          - generic [ref=e153]:
            - generic [ref=e155]: There are no results for your search. Please, check your selection and try again.
            - generic "Add procedure" [ref=e156]:
              - button "Floating action button" [ref=e157] [cursor=pointer]:
                - generic [aria-hidden] [ref=e159]: 
          - generic [ref=e161]:
            - generic [ref=e162] [cursor=pointer]: Legal notice and Terms and conditions of use
            - generic [ref=e163] [cursor=pointer]: Privacy policy
      - generic [ref=e165]:
        - generic [ref=e166] [cursor=pointer]: 
        - generic [ref=e168]: 0 selected
```

# Test source

```ts
  588 | 
  589 |             return selectedDocName;
  590 |         });
  591 |     }
  592 | 
  593 |     async verifyDocumentNameIsNotClickable(docName: string) {
  594 |         await test.step(`Verify document name "${docName}" is not clickable`, async () => {
  595 |             const docNameElement = this.page.getByText(docName).first();
  596 |             await expect(docNameElement).toBeVisible({ timeout: 10000 });
  597 | 
  598 |             // Verify it is not an anchor tag (<a>) and not a button link
  599 |             const isClickable = await docNameElement.evaluate((el) => {
  600 |                 const computed = window.getComputedStyle(el);
  601 |                 const isLink = el.tagName.toLowerCase() === 'a' || el.closest('a') !== null;
  602 |                 const isPointer = computed.cursor === 'pointer';
  603 |                 const hasClickRole = el.getAttribute('role') === 'button' || el.getAttribute('role') === 'link';
  604 |                 return isLink || (isPointer && hasClickRole);
  605 |             });
  606 | 
  607 |             expect(isClickable).toBeFalsy();
  608 |         });
  609 |     }
  610 | 
  611 |     async downloadDocumentFromThreeDots(docName: string): Promise<Download> {
  612 |         return await test.step(`Download document "${docName}" via 3-dots menu`, async () => {
  613 |             await this.dismissToastOrModal();
  614 | 
  615 |             const docElement = this.page.getByText(docName).first();
  616 |             await docElement.waitFor({ state: 'visible', timeout: 10000 });
  617 | 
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
> 688 |             await this.page.waitForURL(/.*\/review/i, { timeout: 15000 });
      |                             ^ TimeoutError: page.waitForURL: Timeout 15000ms exceeded.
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
  718 |             await expect(emptyMessage).toBeVisible({ timeout: 10000 });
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
```