# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/procedures/procedureTests.spec.ts >> Procedures - Configuration & Documentation Tab Tests >> Verify procedure status filter persistence when editing a procedure and returning to the procedures list @OVAC-4932 @regression
- Location: tests/procedures/procedureTests.spec.ts:703:5

# Error details

```
TimeoutError: locator.waitFor: Timeout 10000ms exceeded.
Call log:
  - waiting for locator('tbody').locator('tr').first() to be visible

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
          - /url: ""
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
        - generic [ref=e62]: © 2026 v8.8.4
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
                  - generic [ref=e113]: Published
                  - combobox "Status": Published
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
                  - text: Automation Procedure 301089
              - button "List view" [ref=e144] [cursor=pointer]:
                - generic [aria-hidden] [ref=e145]: 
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
  - generic [ref=e169]:
    - generic [ref=e173]:
      - generic [ref=e174]: New version OVAC 8.8
      - generic [ref=e175]:
        - generic [ref=e176]: We have updated the app to the latest version to offer you a better experience. This update includes important improvements, error corrections and optimizations so that use will be easier and friendlier.
        - generic [ref=e177]: Review upgrades
    - button [ref=e183] [cursor=pointer]
```

# Test source

```ts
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
  657 |         await proceduresPage.publishProcedure();
  658 |         await proceduresPage.navigateToProcedures();
  659 |         await proceduresPage.searchProcedure(procedureData.name);
  660 |         await proceduresPage.verifyProcedureInTable(procedureData.name);
  661 |     });
  662 | 
  663 |     test('The user is able to add procedure - Procedures @OVAC-4892 @regression', async ({ proceduresPage }) => {
  664 |         test.slow();
  665 |         await proceduresPage.openCreateProcedureDrawer();
  666 |         await proceduresPage.selectVideoAppointmentProcedure();
  667 |         await proceduresPage.procedureNameInput.fill(procedureData.name);
  668 |         await proceduresPage.procedureDescriptionEditor.fill(procedureData.description);
  669 |         await proceduresPage.clickContinue();
  670 |         await proceduresPage.clickContinue();
  671 |         await proceduresPage.clickContinue();
  672 |         await proceduresPage.clickContinue();
  673 |         await proceduresPage.clickContinue();
  674 |         await proceduresPage.publishProcedure();
  675 |         await proceduresPage.navigateToProcedures();
  676 |         await proceduresPage.searchProcedure(procedureData.name);
  677 |         await proceduresPage.verifyProcedureInTable(procedureData.name);
  678 |     });
  679 | 
  680 |     test('The user is able to Edit already existing procedure - Procedures @OVAC-4896 @regression', async ({ proceduresPage, page }) => {
  681 |         test.slow();
  682 |         await proceduresPage.openCreateProcedureDrawer();
  683 |         await proceduresPage.selectVideoAppointmentProcedure();
  684 |         await proceduresPage.procedureNameInput.fill(procedureData.name);
  685 |         await proceduresPage.procedureDescriptionEditor.fill(procedureData.description);
  686 |         await proceduresPage.clickContinue();
  687 |         await proceduresPage.clickContinue();
  688 |         await proceduresPage.clickContinue();
  689 |         await proceduresPage.clickContinue();
  690 |         await proceduresPage.clickContinue();
  691 |         await proceduresPage.publishProcedure();
  692 | 
  693 |         await proceduresPage.navigateToProcedures();
  694 |         await proceduresPage.openEditProcedureFromRow(procedureData.name);
  695 | 
  696 |         const updatedDescription = `${procedureData.description} - Edited`;
  697 |         await proceduresPage.procedureDescriptionEditor.waitFor({ state: 'visible', timeout: 10000 });
  698 |         await proceduresPage.procedureDescriptionEditor.fill(updatedDescription);
  699 |         await proceduresPage.clickContinue();
  700 |         await expect(page).toHaveURL(/.*\/companies/i, { timeout: 15000 });
  701 |     });
  702 | 
  703 |     test('Verify procedure status filter persistence when editing a procedure and returning to the procedures list @OVAC-4932 @regression', async ({ proceduresPage, page }) => {
  704 |         test.slow();
  705 |         // 1. Navigate to procedures list and apply "Draft" filter
  706 |         await proceduresPage.navigateToProcedures();
  707 |         await proceduresPage.filterProceduresByStatus('Draft');
  708 |         await proceduresPage.verifyProcedureStatusFilterPreserved('Draft');
  709 | 
  710 |         // 2. Click on the first procedure row or edit action to enter edit/details
  711 |         const row = proceduresPage.tableBody.locator('tr').first();
  712 |         if (await row.isVisible({ timeout: 5000 }).catch(() => false)) {
  713 |             await row.click();
  714 |             await page.waitForTimeout(1000);
  715 | 
  716 |             // 3. Navigate back to procedures list
  717 |             await proceduresPage.navigateToProcedures();
  718 | 
  719 |             // 4. Verify procedure status filter is still preserved as "Draft" (not reset to "All status")
  720 |             await proceduresPage.verifyProcedureStatusFilterPreserved('Draft');
  721 |         } else {
  722 |             // If no draft procedures in table, test with Published
  723 |             await proceduresPage.filterProceduresByStatus('Published');
  724 |             await proceduresPage.verifyProcedureStatusFilterPreserved('Published');
  725 |             const pubRow = proceduresPage.tableBody.locator('tr').first();
> 726 |             await pubRow.waitFor({ state: 'visible', timeout: 10000 });
      |                          ^ TimeoutError: locator.waitFor: Timeout 10000ms exceeded.
  727 |             await pubRow.click();
  728 |             await page.waitForTimeout(1000);
  729 |             await proceduresPage.navigateToProcedures();
  730 |             await proceduresPage.verifyProcedureStatusFilterPreserved('Published');
  731 |         }
  732 |     });
  733 | 
  734 |     test('The user is able to Rename meeting type - Procedures @OVAC-4897 @regression', async ({ proceduresPage, request }) => {
  735 |         test.slow();
  736 |         // 1. Create procedure via API
  737 |         await proceduresPage.createProcedureViaApi(request, {
  738 |             title: procedureData.name,
  739 |             description: procedureData.description,
  740 |             companyId: envConfig.defaults.companyId,
  741 |         });
  742 | 
  743 |         // 2. Navigate to procedures list
  744 |         await proceduresPage.navigateToProcedures();
  745 | 
  746 |         // 3. Rename procedure
  747 |         const renamedName = `${procedureData.name} Renamed`;
  748 |         await proceduresPage.renameProcedure(procedureData.name, renamedName);
  749 | 
  750 |         // Update procedureData name for cleanup in afterEach
  751 |         procedureData.name = renamedName;
  752 |     });
  753 | 
  754 |     test('Verify "Required to complete the appointment" checkbox display in procedure settings @OVAC-4961 @regression', async ({ proceduresPage }) => {
  755 |         test.slow();
  756 |         // 1. Open create procedure drawer and select Video appointment
  757 |         await proceduresPage.openCreateProcedureDrawer();
  758 |         await proceduresPage.selectVideoAppointmentProcedure();
  759 | 
  760 |         // 2. Fill procedure details and continue
  761 |         await proceduresPage.fillProcedureDetails(procedureData);
  762 |         await proceduresPage.clickContinue();
  763 | 
  764 |         // 3. Navigate to Configuration tab
  765 |         await proceduresPage.navigateToConfigurationTab();
  766 | 
  767 |         // 4. Verify "Required to complete the appointment" checkbox is displayed in Appointments section
  768 |         await expect(proceduresPage.internalNotesRequiredCheckbox).toBeVisible({ timeout: 10000 });
  769 |     });
  770 | 
  771 |     test('Verify header of the procedure screen information @OVAC-5184 @regression', async ({ proceduresPage }) => {
  772 |         // Prevent afterEach from attempting to delete nonexistent procedure
  773 |         procedureData.name = '';
  774 | 
  775 |         // 1-3. Navigate to Procedures page
  776 |         await proceduresPage.navigateToProcedures();
  777 |         await proceduresPage.dismissToastOrModal();
  778 | 
  779 |         // 4-5. Open first procedure and verify header screen information (icon, name, type, status, actions)
  780 |         await proceduresPage.verifyProceduresHeadingInformation();
  781 |     });
  782 | 
  783 |     test('A procedure with "Biometric identification" consent can be created by the user [Automatic biometric identification] @OVAC-5812 @regression', async ({ proceduresPage }) => {
  784 |         test.slow();
  785 |         // 4. Click on + button
  786 |         await proceduresPage.openCreateProcedureDrawer();
  787 |         await proceduresPage.selectVideoAppointmentProcedure();
  788 | 
  789 |         // 5. Fill Details tab and continue
  790 |         await proceduresPage.procedureNameInput.fill(procedureData.name);
  791 |         await proceduresPage.procedureDescriptionEditor.fill(procedureData.description);
  792 |         await proceduresPage.clickContinue();
  793 | 
  794 |         // 6. Entities tab -> continue to Consents tab
  795 |         await proceduresPage.clickContinue();
  796 | 
  797 |         // 7. Add "Biometric identification" consent
  798 |         await proceduresPage.addBiometricIdentificationConsent();
  799 | 
  800 |         // 8. Documentation tab
  801 |         await proceduresPage.clickContinue();
  802 | 
  803 |         // 9. Configuration tab
  804 |         await proceduresPage.clickContinue();
  805 | 
  806 |         // 10. Select Automatic biometric identification option
  807 |         await proceduresPage.selectBiometricIdentificationOption('auto');
  808 | 
  809 |         // 11. Review tab
  810 |         await proceduresPage.clickContinue();
  811 | 
  812 |         // 12. Publish procedure
  813 |         await proceduresPage.publishProcedure();
  814 |     });
  815 | 
  816 |     test('A procedure with "Biometric identification" consent can be created by the user [Automatic biometric identification with manual validation] @OVAC-5813 @regression', async ({ proceduresPage }) => {
  817 |         test.slow();
  818 |         // 4. Click on + button
  819 |         await proceduresPage.openCreateProcedureDrawer();
  820 |         await proceduresPage.selectVideoAppointmentProcedure();
  821 | 
  822 |         // 5. Fill Details tab and continue
  823 |         await proceduresPage.procedureNameInput.fill(procedureData.name);
  824 |         await proceduresPage.procedureDescriptionEditor.fill(procedureData.description);
  825 |         await proceduresPage.clickContinue();
  826 | 
```