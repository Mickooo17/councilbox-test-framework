# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/appointments/appointmentsTests.spec.ts >> Appointments Management - Status Verification Tests >> Verify Spain is excluded from the country list when "European Document (CUE)" is selected during appointment creation and management - Participant @OVAC-5616 @regression
- Location: tests/appointments/appointmentsTests.spec.ts:1620:3

# Error details

```
Error: Expected at least one open public booking time slot

expect(received).toBe(expected) // Object.is equality

Expected: true
Received: false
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
    - generic [ref=e92]:
      - button "Actions" [ref=e95] [cursor=pointer]:
        - generic [ref=e96]: 
      - generic [ref=e98]:
        - tablist "Pestañas" [ref=e102]:
          - tab "Video-appointments" [selected] [ref=e103] [cursor=pointer]:
            - paragraph [ref=e105]: Video-appointments
          - tab "In-person appointments" [ref=e106] [cursor=pointer]:
            - paragraph [ref=e108]: In-person appointments
        - generic [ref=e110]:
          - generic [ref=e112]:
            - generic [ref=e113]:
              - generic [ref=e115]:
                - generic [ref=e118]:
                  - generic [ref=e119] [cursor=pointer]:
                    - generic [ref=e121]:
                      - generic [ref=e122]: 
                      - generic [ref=e123]: List view
                    - combobox "Campo de texto": "[object Object]"
                  - group [aria-hidden]
                - generic [ref=e129]:
                  - generic [ref=e130] [cursor=pointer]:
                    - generic [ref=e131]: Confirmed, In progress, Pending report, Completed, In pause
                    - combobox "Status": Confirmed, In progress, Pending report, Completed, In pause
                    - generic [ref=e132]: Status
                  - group [aria-hidden]
                - generic [ref=e138]:
                  - generic [ref=e139] [cursor=pointer]:
                    - generic [ref=e140]: This week
                    - combobox "Period": This week
                    - generic [ref=e141]: Period
                  - group [aria-hidden]
                - button "Botón" [ref=e145] [cursor=pointer]:
                  - generic [ref=e146]: 
              - generic [ref=e147]:
                - generic [ref=e148]:
                  - paragraph [ref=e149]: Search by participant or record
                  - generic [ref=e152]:
                    - button "Search" [ref=e154] [cursor=pointer]:
                      - generic [ref=e155]: 
                    - textbox "Search by participant or record" [ref=e156]:
                      - /placeholder: Search
                - button "Help" [ref=e157] [cursor=pointer]:
                  - generic [ref=e158]: 
            - generic [ref=e159]: No appointments available for the selected period and statuses.
          - generic [ref=e166]:
            - generic [ref=e167] [cursor=pointer]: Legal notice and Terms and conditions of use
            - generic [ref=e168] [cursor=pointer]: Privacy policy
          - generic [ref=e170]:
            - generic [ref=e171] [cursor=pointer]: 
            - generic [ref=e173]: 0 selected
```

# Test source

```ts
  2574 |       await nameInput.clear();
  2575 |       await nameInput.fill(updatedFirstName);
  2576 | 
  2577 |       const saveBtn = editDialog.getByRole('button', { name: /^Save$|^Guardar$/i }).first();
  2578 |       await saveBtn.click();
  2579 |       await this.page.waitForTimeout(1000);
  2580 | 
  2581 |       await expect(drawer).toContainText(new RegExp(updatedFirstName, 'i'), { timeout: 10000 });
  2582 |       await this.page.keyboard.press('Escape').catch(() => {});
  2583 |     });
  2584 |   }
  2585 | 
  2586 |   /**
  2587 |    * Opens the History/Record drawer from an appointment's 3-dots menu and verifies assignment/audit details (OVAC-5227).
  2588 |    */
  2589 |   async verifyAppointmentHistoryDrawer(appointmentId: number | string) {
  2590 |     await test.step(`Verify Record/History drawer for appointment ${appointmentId}`, async () => {
  2591 |       await this.dismissToastOrModal();
  2592 |       const row = await this.getAppointmentRow(appointmentId);
  2593 |       const menuBtn = row.locator('#appointment-menu, button:has(.ri-more-2-line), button:has(.ri-more-2-fill)').first();
  2594 |       await menuBtn.click();
  2595 |       await this.page.waitForTimeout(400);
  2596 | 
  2597 |       const historyOpt = this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible')
  2598 |         .getByText(/^History$|^Record$|^Historial$/i)
  2599 |         .first();
  2600 |       await expect(historyOpt).toBeVisible({ timeout: 5000 });
  2601 |       await historyOpt.click();
  2602 |       await this.page.waitForTimeout(800);
  2603 | 
  2604 |       const historyDrawer = this.page.locator('.MuiDrawer-root:visible, [role="dialog"]:visible').last();
  2605 |       await expect(historyDrawer).toBeVisible({ timeout: 10000 });
  2606 |       await expect(historyDrawer).toContainText(/Created|Creada|History|Historial|Assigned|Asignad/i, { timeout: 10000 });
  2607 |       await this.page.keyboard.press('Escape').catch(() => {});
  2608 |     });
  2609 |   }
  2610 | 
  2611 |   /**
  2612 |    * Verifies "Prepare room" and "Mark as test appointment" are removed from Appointments grid headers and row 3-dots menu (OVAC-5643).
  2613 |    */
  2614 |   async verifyPrepareRoomAndMarkTestRemovedFromGrid() {
  2615 |     await test.step('Verify "Prepare room" and "Mark as test appointment" are absent from Appointments grid and action menu', async () => {
  2616 |       await this.dismissToastOrModal();
  2617 |       const firstRow = this.tableRows.first();
  2618 |       await firstRow.waitFor({ state: 'visible', timeout: 15000 });
  2619 | 
  2620 |       // Ensure grid table headers and cells do not show removed actions
  2621 |       await expect(this.appointmentsTable).not.toContainText(/Prepare room|Mark as test appointment|Preparar sala|Marcar como cita de prueba/i);
  2622 | 
  2623 |       // Open row 3-dots action menu, verify real menu loaded, and assert removed options are absent
  2624 |       const menuBtn = firstRow.locator('#appointment-menu, button:has(.ri-more-2-line), button:has(.ri-more-2-fill)').first();
  2625 |       await menuBtn.click();
  2626 |       await this.page.waitForTimeout(400);
  2627 | 
  2628 |       const menuPopover = this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible').last();
  2629 |       await expect(menuPopover).toBeVisible({ timeout: 5000 });
  2630 |       await expect(menuPopover).toContainText(/Participants|Participantes/i);
  2631 |       await expect(menuPopover).not.toContainText(/Prepare room|Mark as test appointment|Preparar sala|Marcar como cita de prueba/i);
  2632 |       await this.page.keyboard.press('Escape').catch(() => {});
  2633 |     });
  2634 |   }
  2635 | 
  2636 |   /**
  2637 |    * Opens public appointment booking Step 4 (Personal details) on a fresh unauthenticated page.
  2638 |    */
  2639 |   private async openPublicBookingPersonalDetailsStep(
  2640 |     publicPage: Page,
  2641 |     companyId: number = envConfig.defaults.companyId,
  2642 |     procedureId: number = 3955
  2643 |   ) {
  2644 |     await publicPage.goto(`${resolveOriginUrl()}/appointmentform/new/company/${companyId}/procedure/${procedureId}/date`, {
  2645 |       waitUntil: 'domcontentloaded',
  2646 |     });
  2647 | 
  2648 |     // Pick first available future date with slots
  2649 |     const todayDay = new Date().getDate();
  2650 |     const candidateDays = publicPage.locator('button:visible').filter({ hasText: /^\d{1,2}$/ });
  2651 |     const count = await candidateDays.count();
  2652 |     let slotPicked = false;
  2653 | 
  2654 |     for (let i = 0; i < count; i++) {
  2655 |       const btn = candidateDays.nth(i);
  2656 |       const dayText = (await btn.innerText()).trim();
  2657 |       const dayNum = Number(dayText);
  2658 |       if (!dayNum || dayNum <= todayDay) continue;
  2659 |       if (await btn.isDisabled().catch(() => true)) continue;
  2660 | 
  2661 |       await btn.click({ force: true });
  2662 |       await publicPage.waitForTimeout(800);
  2663 |       const timeSlot = publicPage
  2664 |         .locator('button:visible:not([disabled]), div[role="button"]:visible:not([aria-disabled="true"])')
  2665 |         .filter({ hasText: /\b\d{2}:\d{2}\b/ })
  2666 |         .first();
  2667 |       if (await timeSlot.isVisible({ timeout: 1500 }).catch(() => false)) {
  2668 |         await timeSlot.click({ force: true });
  2669 |         await publicPage.waitForTimeout(300);
  2670 |         slotPicked = true;
  2671 |         break;
  2672 |       }
  2673 |     }
> 2674 |     expect(slotPicked, 'Expected at least one open public booking time slot').toBe(true);
       |                                                                               ^ Error: Expected at least one open public booking time slot
  2675 | 
  2676 |     await publicPage.getByRole('button', { name: /^Continue$|^Continuar$/i }).first().click();
  2677 |     await expect(publicPage.locator('input:visible').first()).toBeVisible({ timeout: 10000 });
  2678 |   }
  2679 | 
  2680 |   /**
  2681 |    * Verifies Spain is excluded when "European document + CUE" is selected on public participant booking (OVAC-5616).
  2682 |    */
  2683 |   async verifyPublicBookingSpainExcludedForCUE(publicPage: Page, companyId: number = envConfig.defaults.companyId, procedureId: number = 3955) {
  2684 |     await test.step('Verify Spain is excluded from Country list when CUE is selected on public booking', async () => {
  2685 |       await this.openPublicBookingPersonalDetailsStep(publicPage, companyId, procedureId);
  2686 | 
  2687 |       const idContainer = publicPage.locator('.cbx-inputText-allContainer, .MuiFormControl-root')
  2688 |         .filter({ hasText: /Identification|Identificación/i })
  2689 |         .first();
  2690 |       await idContainer.locator('[role="combobox"], [role="button"], .cbx-inputText-renderValue-container').first().click({ force: true });
  2691 | 
  2692 |       const cueOption = publicPage.locator('[role="option"], li').filter({ hasText: /CUE|European/i }).first();
  2693 |       await cueOption.waitFor({ state: 'visible', timeout: 5000 });
  2694 |       await cueOption.click();
  2695 |       await expect(cueOption).toBeHidden({ timeout: 5000 });
  2696 | 
  2697 |       const countryContainer = publicPage.locator('.cbx-inputText-allContainer, .MuiFormControl-root')
  2698 |         .filter({ hasText: /Country|País/i })
  2699 |         .first();
  2700 |       await countryContainer.locator('[role="combobox"], [role="button"], .cbx-inputText-renderValue-container').first().click({ force: true });
  2701 | 
  2702 |       const options = publicPage.locator('[role="option"]:visible, li:visible');
  2703 |       await expect(options.filter({ hasText: /Austria|Germany|France|Alemania/i }).first()).toBeVisible({ timeout: 5000 });
  2704 |       const countryNames = await options.allInnerTexts();
  2705 |       expect(countryNames.length, 'Expected EU country options for CUE').toBeGreaterThan(10);
  2706 |       expect(countryNames.some(c => /^Spain$|^España$/i.test(c.trim())), 'Spain must be excluded for CUE').toBe(false);
  2707 |     });
  2708 |   }
  2709 | 
  2710 |   /**
  2711 |    * Verifies public booking cannot continue without populating the required TIN / Identification No. field (OVAC-5525).
  2712 |    */
  2713 |   async verifyPublicBookingRequiresTinField(publicPage: Page, companyId: number = envConfig.defaults.companyId, procedureId: number = 3955) {
  2714 |     await test.step('Verify TIN field is mandatory on public booking Step 4', async () => {
  2715 |       await this.openPublicBookingPersonalDetailsStep(publicPage, companyId, procedureId);
  2716 | 
  2717 |       const fillByLabel = async (labelPattern: RegExp, value: string) => {
  2718 |         const input = publicPage.locator('.cbx-inputText-allContainer, .MuiFormControl-root')
  2719 |           .filter({ hasText: labelPattern })
  2720 |           .first()
  2721 |           .locator('input')
  2722 |           .first();
  2723 |         await input.fill(value);
  2724 |       };
  2725 | 
  2726 |       await fillByLabel(/^Name|^Nombre/i, 'TestUser');
  2727 |       await fillByLabel(/^Surname|^Apellidos?/i, 'Validation');
  2728 |       await fillByLabel(/^Zip Code|^Código Postal/i, '28001');
  2729 |       await fillByLabel(/Mobile phone|Tel[eé]fono/i, '600112233');
  2730 |       await fillByLabel(/E-?mail|Correo/i, `tinvalidation${Date.now()}@test.es`);
  2731 | 
  2732 |       await publicPage.getByRole('button', { name: /^Continue$|^Continuar$/i }).first().click();
  2733 | 
  2734 |       const tinContainer = publicPage.locator('.cbx-inputText-allContainer, .MuiFormControl-root')
  2735 |         .filter({ hasText: /Identification No\.|NIF|Número de identificación/i })
  2736 |         .first();
  2737 |       await expect(tinContainer).toContainText(/Required|Obligatorio/i, { timeout: 5000 });
  2738 |     });
  2739 |   }
  2740 | 
  2741 |   /**
  2742 |    * Navigates to live room Documentation tab for a Linear procedure appointment and verifies
  2743 |    * inherited procedure documentation only exposes "History" (no Edit/Delete) (OVAC-5695).
  2744 |    */
  2745 |   async verifyProcedureDocCannotBeEditedInLiveRoom(appointmentId: number | string, procDocTitle: string, companyId: number = envConfig.defaults.companyId) {
  2746 |     await test.step(`Verify procedure doc "${procDocTitle}" cannot be edited/deleted in live room #${appointmentId}`, async () => {
  2747 |       await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/live`), { waitUntil: 'domcontentloaded' });
  2748 |       await this.dismissToastOrModal();
  2749 | 
  2750 |       const docTab = this.page.locator('button[aria-label="Documentation"], [role="tab"]').filter({ hasText: /Documentation|Documentación/i }).first()
  2751 |         .or(this.page.locator('button[aria-label="Documentation"]').first());
  2752 |       await docTab.waitFor({ state: 'visible', timeout: 15000 });
  2753 |       await docTab.click({ force: true });
  2754 | 
  2755 |       const docHeader = this.page.locator('div, p, span, h6').filter({ hasText: new RegExp(`^${procDocTitle}$`) }).first();
  2756 |       await expect(docHeader).toBeVisible({ timeout: 10000 });
  2757 | 
  2758 |       const cardDots = docHeader
  2759 |         .locator('xpath=ancestor::div[.//button][1]')
  2760 |         .locator('button:has(.ri-more-2-fill), button:has(.ri-more-2-line), button')
  2761 |         .last();
  2762 |       await cardDots.click({ force: true });
  2763 | 
  2764 |       const menu = this.page.locator('.MuiPopover-paper:visible, [role="menu"]:visible').last();
  2765 |       await expect(menu).toBeVisible({ timeout: 5000 });
  2766 |       await expect(menu).toContainText(/History|Historial/i);
  2767 |       await expect(menu).not.toContainText(/Edit|Rename|Delete|Editar|Renombrar|Eliminar/i);
  2768 |       await this.page.keyboard.press('Escape').catch(() => {});
  2769 |     });
  2770 |   }
  2771 | 
  2772 |   /**
  2773 |    * Navigates to live room Documentation tab for a Linear procedure appointment and adds a new documentation section (OVAC-5693).
  2774 |    */
```