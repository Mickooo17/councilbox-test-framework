# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/appointments/appointmentsTests.spec.ts >> Appointments Management - Status Verification Tests >> Test all columns on the Appointments page: Date, Ref, External ID, Attendees, Procedures, Documents, Professional, Entity, Attendance, Type, Status, Resolution Status, and Actions @OVAC-4949 @regression
- Location: tests/appointments/appointmentsTests.spec.ts:1762:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('table').first()
Expected: visible
Timeout: 15000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('table').first() with timeout 15000ms
  - waiting for locator('table').first()

```

```yaml
- banner:
  - button " Entity 1":
    - text: 
    - paragraph: Entity 1
  - img "Logo Virtual Citizen Service Office"
  - button "Button user":
    - button "Button user"
- heading "Grupo Castelar - Legal & Notarial Management Portal" [level=2]
- heading "Login" [level=1]
- text: Email
- textbox "Email"
- text: Password
- textbox "Password"
- button "Toggle password visibility": 
- button "Access"
- img
- paragraph: Access with
- paragraph: Digital Certificate
- text: 
- link "Password recovery":
  - /url: /forgetPwd
- link "Access Councilbox corporate website":
  - /url: https://www.councilbox.com
  - img "Access Councilbox corporate website"
- paragraph: v8.8.4
- text:  Privacy policy Legal notice and Terms and conditions of use
```

# Test source

```ts
  2735 |         .first();
  2736 |       await expect(tinContainer).toContainText(/Required|Obligatorio/i, { timeout: 5000 });
  2737 |     });
  2738 |   }
  2739 | 
  2740 |   /**
  2741 |    * Navigates to live room Documentation tab for a Linear procedure appointment and verifies
  2742 |    * inherited procedure documentation only exposes "History" (no Edit/Delete) (OVAC-5695).
  2743 |    */
  2744 |   async verifyProcedureDocCannotBeEditedInLiveRoom(appointmentId: number | string, procDocTitle: string, companyId: number = 1112) {
  2745 |     await test.step(`Verify procedure doc "${procDocTitle}" cannot be edited/deleted in live room #${appointmentId}`, async () => {
  2746 |       await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/live`), { waitUntil: 'networkidle' });
  2747 |       await this.dismissToastOrModal();
  2748 | 
  2749 |       const docTab = this.page.locator('button[aria-label="Documentation"], [role="tab"]').filter({ hasText: /Documentation|Documentación/i }).first()
  2750 |         .or(this.page.locator('button[aria-label="Documentation"]').first());
  2751 |       await docTab.waitFor({ state: 'visible', timeout: 15000 });
  2752 |       await docTab.click({ force: true });
  2753 | 
  2754 |       const docHeader = this.page.locator('div, p, span, h6').filter({ hasText: new RegExp(`^${procDocTitle}$`) }).first();
  2755 |       await expect(docHeader).toBeVisible({ timeout: 10000 });
  2756 | 
  2757 |       const cardDots = docHeader
  2758 |         .locator('xpath=ancestor::div[.//button][1]')
  2759 |         .locator('button:has(.ri-more-2-fill), button:has(.ri-more-2-line), button')
  2760 |         .last();
  2761 |       await cardDots.click({ force: true });
  2762 | 
  2763 |       const menu = this.page.locator('.MuiPopover-paper:visible, [role="menu"]:visible').last();
  2764 |       await expect(menu).toBeVisible({ timeout: 5000 });
  2765 |       await expect(menu).toContainText(/History|Historial/i);
  2766 |       await expect(menu).not.toContainText(/Edit|Rename|Delete|Editar|Renombrar|Eliminar/i);
  2767 |       await this.page.keyboard.press('Escape').catch(() => {});
  2768 |     });
  2769 |   }
  2770 | 
  2771 |   /**
  2772 |    * Navigates to live room Documentation tab for a Linear procedure appointment and adds a new documentation section (OVAC-5693).
  2773 |    */
  2774 |   async addNewDocumentationInLiveRoom(appointmentId: number | string, newDocTitle: string, companyId: number = 1112) {
  2775 |     await test.step(`Add new documentation "${newDocTitle}" inside live room #${appointmentId}`, async () => {
  2776 |       await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/live`), { waitUntil: 'networkidle' });
  2777 |       await this.dismissToastOrModal();
  2778 | 
  2779 |       const docTab = this.page.locator('button[aria-label="Documentation"], [role="tab"]').filter({ hasText: /Documentation|Documentación/i }).first()
  2780 |         .or(this.page.locator('button[aria-label="Documentation"]').first());
  2781 |       await docTab.waitFor({ state: 'visible', timeout: 15000 });
  2782 |       await docTab.click({ force: true });
  2783 | 
  2784 |       const addBtn = this.page.locator('#default-page-button:visible, .MuiFab-root:visible, button:has(.ri-add-line):visible').last();
  2785 |       await addBtn.waitFor({ state: 'visible', timeout: 10000 });
  2786 |       await addBtn.click({ force: true });
  2787 | 
  2788 |       const titleInput = this.page.locator('#document-editor-title-input:visible').first();
  2789 |       await titleInput.waitFor({ state: 'visible', timeout: 10000 });
  2790 |       await titleInput.fill(newDocTitle);
  2791 | 
  2792 |       const saveBtn = this.page.locator('#-button-accept:visible, button:visible').filter({ hasText: /^Save$|^Guardar$/i }).last();
  2793 |       await saveBtn.evaluate(el => (el as HTMLElement).click());
  2794 |       await expect(titleInput).toBeHidden({ timeout: 10000 });
  2795 | 
  2796 |       await expect(this.page.getByText(newDocTitle).first()).toBeVisible({ timeout: 10000 });
  2797 |     });
  2798 |   }
  2799 | 
  2800 |   /**
  2801 |    * Toggles a configuration switch on Prepare Configuration tab and clicks Continue to save to Review (OVAC-5171).
  2802 |    */
  2803 |   async saveConfigurationChangesAndContinueToReview(appointmentId: number | string, companyId: number = 1112) {
  2804 |     await test.step(`Toggle option and save Configuration changes via Continue for #${appointmentId}`, async () => {
  2805 |       await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/prepare/configuration`), { waitUntil: 'networkidle' });
  2806 |       await this.dismissToastOrModal();
  2807 | 
  2808 |       const trialLabel = this.page.getByText(/Trial meeting|Cita de prueba/i).first();
  2809 |       await trialLabel.waitFor({ state: 'visible', timeout: 10000 });
  2810 |       const toggle = trialLabel.locator('xpath=ancestor::div[.//input[@type="checkbox" or @role="switch"]][1]').locator('input').first();
  2811 |       const wasChecked = await toggle.isChecked();
  2812 |       await toggle.click({ force: true });
  2813 |       await expect(toggle).toBeChecked({ checked: !wasChecked, timeout: 5000 });
  2814 | 
  2815 |       const continueBtn = this.page.locator('#ordenDelDiaNext').or(this.page.getByRole('button', { name: /^Continue|^Continuar/i })).first();
  2816 |       await continueBtn.click();
  2817 |       await this.page.waitForURL(/\/prepare\/review/i, { timeout: 15000 });
  2818 | 
  2819 |       // Reload configuration page to verify change persisted via Continue
  2820 |       await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/prepare/configuration`), { waitUntil: 'networkidle' });
  2821 |       const persistedToggle = this.page.getByText(/Trial meeting|Cita de prueba/i).first()
  2822 |         .locator('xpath=ancestor::div[.//input[@type="checkbox" or @role="switch"]][1]')
  2823 |         .locator('input')
  2824 |         .first();
  2825 |       await expect(persistedToggle).toBeChecked({ checked: !wasChecked, timeout: 10000 });
  2826 |     });
  2827 |   }
  2828 | 
  2829 |   /**
  2830 |    * Verifies all Appointments grid column options exist in Column Settings and toggling a column hides/restores its header (OVAC-4949).
  2831 |    */
  2832 |   async verifyAllColumnsAndToggleVisibility(companyId: number = 1112) {
  2833 |     await test.step('Verify all column options in Appointments grid and toggle column visibility', async () => {
  2834 |       await this.navigateToAppointmentsPage(companyId);
> 2835 |       await expect(this.appointmentsTable).toBeVisible({ timeout: 15000 });
       |                                            ^ Error: expect(locator).toBeVisible() failed
  2836 | 
  2837 |       const gearIcon = this.page.locator('th .ri-settings-4-line').first();
  2838 |       await gearIcon.waitFor({ state: 'visible', timeout: 10000 });
  2839 |       await gearIcon.click();
  2840 |       await this.page.waitForTimeout(400);
  2841 | 
  2842 |       const optionLocators = this.page.locator('[role="option"]:visible');
  2843 |       await optionLocators.first().waitFor({ state: 'visible', timeout: 5000 });
  2844 |       const optionTexts = (await optionLocators.allInnerTexts()).map(t => t.trim()).filter(Boolean);
  2845 | 
  2846 |       const expectedColumns = [
  2847 |         'Date',
  2848 |         'Ref.',
  2849 |         'External ID',
  2850 |         'Record',
  2851 |         'Attendees',
  2852 |         'Procedure',
  2853 |         'Documents',
  2854 |         'Assigned agent',
  2855 |         'Attendance',
  2856 |         'Type',
  2857 |         'Entity',
  2858 |         'Status',
  2859 |         'Resolution status',
  2860 |         'Actions',
  2861 |       ];
  2862 |       for (const col of expectedColumns) {
  2863 |         expect(optionTexts, `Expected column option "${col}" in [${optionTexts.join(', ')}]`).toContain(col);
  2864 |       }
  2865 | 
  2866 |       // Toggle 'Entity' column off and verify table header hides it, then restore cleanly in finally
  2867 |       const entityOption = this.page.locator('#inputHeader-option-10').first();
  2868 |       await entityOption.waitFor({ state: 'visible', timeout: 5000 });
  2869 |       let toggledOff = false;
  2870 |       try {
  2871 |         await entityOption.click();
  2872 |         toggledOff = true;
  2873 |         await this.page.waitForTimeout(500);
  2874 | 
  2875 |         await expect(this.page.getByRole('columnheader', { name: /^Entity\b/i })).toHaveCount(0, { timeout: 5000 });
  2876 |       } finally {
  2877 |         if (toggledOff) {
  2878 |           await this.page.locator('th .ri-settings-4-line').first().click();
  2879 |           await entityOption.waitFor({ state: 'visible', timeout: 5000 });
  2880 |           await entityOption.click();
  2881 |           await this.page.waitForTimeout(600);
  2882 |         }
  2883 |       }
  2884 | 
  2885 |       await expect(this.page.getByRole('columnheader', { name: /^Entity\b/i }).first()).toBeVisible({ timeout: 10000 });
  2886 |     });
  2887 |   }
  2888 | 
  2889 |   /**
  2890 |    * Verifies searching video-call appointments and in-person appointments by ID/reference/participant (OVAC-4946).
  2891 |    */
  2892 |   async verifySearchVideoAndInPersonAppointments(videoAppointmentId: number | string, companyId: number = 1112) {
  2893 |     await test.step(`Search video appointment #${videoAppointmentId} and verify in-person appointment search`, async () => {
  2894 |       await this.navigateToAppointmentsPage(companyId);
  2895 | 
  2896 |       // 1. Video-appointments tab search
  2897 |       await this.searchAppointment(videoAppointmentId);
  2898 |       const videoRow = await this.getAppointmentRow(videoAppointmentId);
  2899 |       await expect(videoRow).toContainText(String(videoAppointmentId));
  2900 | 
  2901 |       await this.searchAppointment(`NO_MATCH_${Date.now()}`);
  2902 |       await expect(this.page.locator('table tbody tr').filter({ hasText: String(videoAppointmentId) })).toHaveCount(0, { timeout: 5000 });
  2903 | 
  2904 |       // 2. Switch to In-person appointments tab and verify search
  2905 |       const inPersonTab = this.page.getByRole('tab', { name: /In-person appointments|Citas presenciales/i }).first();
  2906 |       await inPersonTab.click();
  2907 |       await this.page.waitForTimeout(1000);
  2908 | 
  2909 |       await this.searchInput.fill('');
  2910 |       await this.searchInput.press('Enter');
  2911 |       await this.page.waitForTimeout(1000);
  2912 | 
  2913 |       // Expand period/status if default filter has no in-person rows
  2914 |       if ((await this.tableRows.count()) === 0) {
  2915 |         await this.periodFilterButton.locator('..').click({ force: true });
  2916 |         await this.page.waitForTimeout(400);
  2917 |         const allPeriodOpt = this.page.locator('[role="option"], li').filter({ hasText: /All|Todos|Year|Año/i }).last();
  2918 |         if (await allPeriodOpt.isVisible({ timeout: 3000 }).catch(() => false)) {
  2919 |           await allPeriodOpt.click();
  2920 |         }
  2921 |         await this.page.keyboard.press('Escape');
  2922 |         await this.page.waitForTimeout(1000);
  2923 |       }
  2924 | 
  2925 |       if ((await this.tableRows.count()) === 0) {
  2926 |         await this.filterByStatus('Completed');
  2927 |       }
  2928 | 
  2929 |       const rowCount = await this.tableRows.count();
  2930 |       expect(rowCount, 'Expected at least one In-person appointment row to verify search').toBeGreaterThan(0);
  2931 | 
  2932 |       const firstRowCells = (await this.tableRows.first().locator('td').allInnerTexts()).map(t => t.trim()).filter(Boolean);
  2933 |       const searchToken =
  2934 |         firstRowCells.find(c => /^\d{4,}$/.test(c)) ??
  2935 |         firstRowCells.find(c => c.length >= 3 && !/^\d{2}\/\d{2}\/\d{4}/.test(c)) ??
```