# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/appointments/appointmentsTests.spec.ts >> Appointments Management - Status Verification Tests >> Verify calendar view (create appointment, three dot menu) on Appointments page @OVAC-4945 @regression
- Location: tests/appointments/appointmentsTests.spec.ts:1777:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('.cbx-Modal-content:visible').last()
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('.cbx-Modal-content:visible').last() with timeout 10000ms
  - waiting for locator('.cbx-Modal-content:visible').last()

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
- text: © 2026 v8.8.5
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
- button "Actions": 
- tablist "Pestañas":
  - tab "Video-appointments" [selected]:
    - paragraph: Video-appointments
  - tab "In-person appointments":
    - paragraph: In-person appointments
- text:  Calendar view
- combobox "Campo de texto": "[object Object]"
- text: Confirmed, In progress, Pending report, Completed, In pause
- combobox "Status": Confirmed, In progress, Pending report, Completed, In pause
- text: Status
- button "Botón": 
- button "Search": 
- textbox "Search by participant or record":
  - /placeholder: Search
- button "Help": 
- button "December 2026":
  - text: December 2026
  - img
- radio "Month"
- radio "Week"
- radio "Day" [checked]
- button "Previous page":
  - img
- button "Today"
- button "Next page":
  - img
- button "Monday, December 21, 2026"
- button "Tuesday, December 22, 2026"
- button "Wednesday, December 23, 2026"
- button "Thursday, December 24, 2026" [pressed]
- button "Friday, December 25, 2026"
- text: "Ammar Micijevic - Prueba iñaki, Start: Thursday, December 24, 2026, 9:49 AM, End: Thursday, December 24, 2026, 10:04 AM Ammar Micijevic - Prueba iñaki, Start: Thursday, December 24, 2026, 10:00 AM, End: Thursday, December 24, 2026, 10:15 AM Ammar Micijevic - Prueba iñaki, Start: Thursday, December 24, 2026, 10:00 AM, End: Thursday, December 24, 2026, 10:15 AM Ammar Micijevic - Prueba iñaki, Start: Thursday, December 24, 2026, 10:00 AM, End: Thursday, December 24, 2026, 10:15 AM Ammar Micijevic - Prueba iñaki, Start: Thursday, December 24, 2026, 10:00 AM, End: Thursday, December 24, 2026, 10:15 AM Ammar Micijevic - Prueba iñaki, Start: Thursday, December 24, 2026, 10:00 AM, End: Thursday, December 24, 2026, 10:15 AM Ammar Micijevic - Prueba iñaki, Start: Thursday, December 24, 2026, 10:00 AM, End: Thursday, December 24, 2026, 10:15 AM Ammar Micijevic - Prueba iñaki, Start: Thursday, December 24, 2026, 10:00 AM, End: Thursday, December 24, 2026, 10:15 AM Ammar Micijevic - Prueba iñaki, Start: Thursday, December 24, 2026, 10:00 AM, End: Thursday, December 24, 2026, 10:15 AM Ammar Micijevic - Prueba iñaki, Start: Thursday, December 24, 2026, 10:00 AM, End: Thursday, December 24, 2026, 10:15 AM Ammar Micijevic - Prueba iñaki, Start: Thursday, December 24, 2026, 10:00 AM, End: Thursday, December 24, 2026, 10:15 AM Ammar Micijevic - Prueba iñaki, Start: Thursday, December 24, 2026, 10:00 AM, End: Thursday, December 24, 2026, 10:15 AM Ammar Micijevic - Prueba iñaki, Start: Thursday, December 24, 2026, 10:00 AM, End: Thursday, December 24, 2026, 10:15 AM Ammar Micijevic - Prueba iñaki, Start: Thursday, December 24, 2026, 10:00 AM, End: Thursday, December 24, 2026, 10:15 AM Ammar Micijevic - Prueba iñaki, Start: Thursday, December 24, 2026, 10:00 AM, End: Thursday, December 24, 2026, 10:15 AM Ammar Micijevic - Prueba iñaki, Start: Thursday, December 24, 2026, 10:00 AM, End: Thursday, December 24, 2026, 10:15 AM Ammar Micijevic - Prueba iñaki, Start: Thursday, December 24, 2026, 10:00 AM, End: Thursday, December 24, 2026, 10:15 AM Ammar Micijevic - Prueba iñaki, Start: Thursday, December 24, 2026, 10:00 AM, End: Thursday, December 24, 2026, 10:15 AM Ammar Micijevic - Prueba iñaki, Start: Thursday, December 24, 2026, 10:00 AM, End: Thursday, December 24, 2026, 10:15 AM Ammar Micijevic - Prueba iñaki, Start: Thursday, December 24, 2026, 10:00 AM, End: Thursday, December 24, 2026, 10:15 AM Ammar Micijevic - Prueba iñaki, Start: Thursday, December 24, 2026, 10:00 AM, End: Thursday, December 24, 2026, 10:15 AM Ammar Micijevic - Prueba iñaki, Start: Thursday, December 24, 2026, 10:00 AM, End: Thursday, December 24, 2026, 10:15 AM AutoCancel TestUser - Prueba iñaki, Start: Thursday, December 24, 2026, 10:00 AM, End: Thursday, December 24, 2026, 10:15 AM AutoSearch TestParticipant - Prueba iñaki, Start: Thursday, December 24, 2026, 10:00 AM, End: Thursday, December 24, 2026, 10:15 AM EDITEDPART4405 Micijevic - Prueba iñaki, Start: Thursday, December 24, 2026, 10:00 AM, End: Thursday, December 24, 2026, 10:15 AM QA-TEST REG 8.8.4 GLOBALADMIN M03-001 - QA-TEST procedure type 5 261205-153958, Start: Thursday, December 24, 2026, 1:15 PM, End: Thursday, December 24, 2026, 1:30 PM QA-TEST REG 8.8.4 ENTITYADMIN M03-001 - QA-TEST procedure type 5 261205-153958, Start: Thursday, December 24, 2026, 1:30 PM, End: Thursday, December 24, 2026, 1:45 PM QA-TEST REG 8.8.4 scheduleAdmin M03-005 - QA-TEST REG 8.8.4 scheduleAdmin M03-005, Start: Thursday, December 24, 2026, 3:45 PM, End: Thursday, December 24, 2026, 4:00 PM QA-TEST REG 8.8.4 entityAdmin M03-005 - QA-TEST REG 8.8.4 entityAdmin M03-005, Start: Thursday, December 24, 2026, 4:30 PM, End: Thursday, December 24, 2026, 4:45 PM Legal notice and Terms and conditions of use Privacy policy"
```

# Test source

```ts
  2886 |       await expect(this.page.getByRole('columnheader', { name: /^Entity\b/i }).first()).toBeVisible({ timeout: 10000 });
  2887 |     });
  2888 |   }
  2889 | 
  2890 |   /**
  2891 |    * Verifies searching video-call appointments and in-person appointments by ID/reference/participant (OVAC-4946).
  2892 |    */
  2893 |   async verifySearchVideoAndInPersonAppointments(videoAppointmentId: number | string, companyId: number = envConfig.defaults.companyId) {
  2894 |     await test.step(`Search video appointment #${videoAppointmentId} and verify in-person appointment search`, async () => {
  2895 |       await this.navigateToAppointmentsPage(companyId);
  2896 | 
  2897 |       // 1. Video-appointments tab search
  2898 |       await this.searchAppointment(videoAppointmentId);
  2899 |       const videoRow = await this.getAppointmentRow(videoAppointmentId);
  2900 |       await expect(videoRow).toContainText(String(videoAppointmentId));
  2901 | 
  2902 |       await this.searchAppointment(`NO_MATCH_${Date.now()}`);
  2903 |       await expect(this.page.locator('table tbody tr').filter({ hasText: String(videoAppointmentId) })).toHaveCount(0, { timeout: 5000 });
  2904 | 
  2905 |       // 2. Switch to In-person appointments tab and verify search
  2906 |       const inPersonTab = this.page.getByRole('tab', { name: /In-person appointments|Citas presenciales/i }).first();
  2907 |       await inPersonTab.click();
  2908 |       await this.page.waitForTimeout(1000);
  2909 | 
  2910 |       await this.searchInput.fill('');
  2911 |       await this.searchInput.press('Enter');
  2912 |       await this.page.waitForTimeout(1000);
  2913 | 
  2914 |       // Expand period/status if default filter has no in-person rows
  2915 |       if ((await this.tableRows.count()) === 0) {
  2916 |         await this.periodFilterButton.locator('..').click({ force: true });
  2917 |         await this.page.waitForTimeout(400);
  2918 |         const allPeriodOpt = this.page.locator('[role="option"], li').filter({ hasText: /All|Todos|Year|Año/i }).last();
  2919 |         if (await allPeriodOpt.isVisible({ timeout: 3000 }).catch(() => false)) {
  2920 |           await allPeriodOpt.click();
  2921 |         }
  2922 |         await this.page.keyboard.press('Escape');
  2923 |         await this.page.waitForTimeout(1000);
  2924 |       }
  2925 | 
  2926 |       if ((await this.tableRows.count()) === 0) {
  2927 |         await this.filterByStatus('Completed');
  2928 |       }
  2929 | 
  2930 |       const rowCount = await this.tableRows.count();
  2931 |       expect(rowCount, 'Expected at least one In-person appointment row to verify search').toBeGreaterThan(0);
  2932 | 
  2933 |       const firstRowCells = (await this.tableRows.first().locator('td').allInnerTexts()).map(t => t.trim()).filter(Boolean);
  2934 |       const searchToken =
  2935 |         firstRowCells.find(c => /^\d{4,}$/.test(c)) ??
  2936 |         firstRowCells.find(c => c.length >= 3 && !/^\d{2}\/\d{2}\/\d{4}/.test(c)) ??
  2937 |         firstRowCells[1] ??
  2938 |         firstRowCells[0] ??
  2939 |         '';
  2940 |       expect(searchToken.length).toBeGreaterThan(0);
  2941 | 
  2942 |       await this.searchAppointment(searchToken);
  2943 |       await expect(this.tableRows.filter({ hasText: searchToken }).first()).toBeVisible({ timeout: 10000 });
  2944 | 
  2945 |       await this.searchAppointment(`NO_MATCH_${Date.now()}`);
  2946 |       await expect(this.tableRows.filter({ hasText: searchToken })).toHaveCount(0, { timeout: 5000 });
  2947 |     });
  2948 |   }
  2949 | 
  2950 |   /**
  2951 |    * Verifies Calendar view displays the create appointment drawer and event 3-dots action menu (OVAC-4945).
  2952 |    */
  2953 |   async verifyCalendarViewCreateAndThreeDotMenu(participantFullName: string, companyId: number = envConfig.defaults.companyId) {
  2954 |     await test.step('Verify Calendar view create appointment drawer and 3-dot menu', async () => {
  2955 |       await this.navigateToAppointmentsPage(companyId);
  2956 |       await this.switchToCalendarView();
  2957 | 
  2958 |       const calendarContainer = this.page.locator('.rbc-calendar, [class*="calendar"], [class*="rbc-"]').first();
  2959 |       await expect(calendarContainer).toBeVisible({ timeout: 10000 });
  2960 | 
  2961 |       // Open Create Appointment drawer from Calendar view '+' FAB and close cleanly
  2962 |       const addFab = this.page.locator('button[aria-label="Floating action button"], .MuiFab-root, button:has(.ri-add-line)').first();
  2963 |       await addFab.waitFor({ state: 'visible', timeout: 10000 });
  2964 |       await addFab.click();
  2965 | 
  2966 |       const createDrawer = this.page.locator('[role="dialog"]:visible, .MuiDrawer-paper:visible').last();
  2967 |       await expect(createDrawer).toBeVisible({ timeout: 10000 });
  2968 |       await expect(createDrawer).toContainText(/procedure|trámite|Add procedure|Select/i, { timeout: 5000 });
  2969 |       await this.page.waitForTimeout(500);
  2970 | 
  2971 |       const closeBtn = createDrawer.locator('button[aria-label="Close panel"], button:has(.ri-close-line)').first();
  2972 |       if (await closeBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
  2973 |         await closeBtn.click();
  2974 |       } else {
  2975 |         await this.page.keyboard.press('Escape');
  2976 |       }
  2977 |       await expect(createDrawer).toBeHidden({ timeout: 10000 });
  2978 | 
  2979 |       // Locate event chip in Calendar view -> open Appointment information modal -> open its 3-dots menu
  2980 |       const eventChip = this.page.locator('.mbsc-schedule-event').first();
  2981 |       await expect(eventChip).toBeVisible({ timeout: 15000 });
  2982 |       await eventChip.click({ force: true });
  2983 |       await this.page.waitForTimeout(500);
  2984 | 
  2985 |       const infoModal = this.page.locator('.cbx-Modal-content:visible').last();
> 2986 |       await expect(infoModal).toBeVisible({ timeout: 10000 });
       |                               ^ Error: expect(locator).toBeVisible() failed
  2987 |       await expect(infoModal).toContainText(/Appointment information|Información de la cita/i, { timeout: 5000 });
  2988 | 
  2989 |       const modalMoreBtn = infoModal.locator('button:has(i[class*="more"])').first();
  2990 |       await modalMoreBtn.waitFor({ state: 'visible', timeout: 5000 });
  2991 |       await modalMoreBtn.click();
  2992 |       await this.page.waitForTimeout(400);
  2993 | 
  2994 |       const menuPopover = this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible').last();
  2995 |       await expect(menuPopover).toBeVisible({ timeout: 10000 });
  2996 |       await expect(menuPopover).toContainText(/Participants|Review|Reschedule|Cancel|History|Prepare|Participantes|Cancelar|Reprogramar|Historial/i, { timeout: 5000 });
  2997 |       await this.page.keyboard.press('Escape').catch(() => {});
  2998 |       await this.page.keyboard.press('Escape').catch(() => {});
  2999 |     });
  3000 |   }
  3001 | 
  3002 |   /**
  3003 |    * Verifies navigating from Prepare Details to Participants updates the URL to end with /participants (OVAC-4933).
  3004 |    */
  3005 |   async verifyParticipantsStepAppendsParticipantsToUrl(appointmentId: number | string, companyId: number = envConfig.defaults.companyId) {
  3006 |     await test.step(`Verify navigating from Details to Participants appends /participants for #${appointmentId}`, async () => {
  3007 |       await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/prepare/details`), { waitUntil: 'domcontentloaded' });
  3008 |       await this.dismissToastOrModal();
  3009 |       await expect(this.page).toHaveURL(new RegExp(`/council/${appointmentId}/prepare/details$`, 'i'));
  3010 | 
  3011 |       await this.page.getByRole('button', { name: /^Continue\b|^Continuar\b/i }).first().click();
  3012 |       await expect(this.page).toHaveURL(new RegExp(`/council/${appointmentId}/prepare/participants$`, 'i'), { timeout: 15000 });
  3013 |     });
  3014 |   }
  3015 | 
  3016 |   /**
  3017 |    * Adds a participant on Prepare Participants tab, clicks Continue to save changes, and verifies persistence (OVAC-5118).
  3018 |    */
  3019 |   async saveParticipantChangesViaContinue(
  3020 |     appointmentId: number | string,
  3021 |     participant: { name: string; surname: string; email: string; dni?: string; phone?: string; zipcode?: string },
  3022 |     companyId: number = envConfig.defaults.companyId
  3023 |   ) {
  3024 |     await test.step(`Add participant and save changes via Continue for #${appointmentId}`, async () => {
  3025 |       await this.addParticipantInPrepareTab(appointmentId, participant, companyId);
  3026 | 
  3027 |       const continueBtn = this.page.locator('#censoSiguienteNew')
  3028 |         .or(this.page.getByRole('button', { name: /^Continue\b|^Continuar\b/i }))
  3029 |         .first();
  3030 |       await continueBtn.click();
  3031 |       await this.page.waitForURL(/\/prepare\/consents/i, { timeout: 15000 });
  3032 | 
  3033 |       await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/prepare/participants`), { waitUntil: 'domcontentloaded' });
  3034 |       await expect(this.page.getByText(participant.email).first()).toBeVisible({ timeout: 10000 });
  3035 |     });
  3036 |   }
  3037 | 
  3038 |   /**
  3039 |    * Adds a participant and verifies search filters by participant data on Prepare Participants tab (OVAC-5295).
  3040 |    */
  3041 |   async searchParticipantOnPrepareParticipantsTab(
  3042 |     appointmentId: number | string,
  3043 |     participant: { name: string; surname: string; email: string; dni?: string; phone?: string; zipcode?: string },
  3044 |     companyId: number = envConfig.defaults.companyId
  3045 |   ) {
  3046 |     await test.step(`Search participant "${participant.name}" on Prepare Participants tab`, async () => {
  3047 |       await this.addParticipantInPrepareTab(appointmentId, participant, companyId);
  3048 | 
  3049 |       const searchToggle = this.page.locator('button[aria-label="Search"]').first();
  3050 |       const visibleSearchInput = this.page.locator('input[placeholder*="Search" i]:visible, input[placeholder*="Buscar" i]:visible').first();
  3051 |       if (!await visibleSearchInput.isVisible({ timeout: 1000 }).catch(() => false)) {
  3052 |         await searchToggle.click();
  3053 |       }
  3054 |       await visibleSearchInput.waitFor({ state: 'visible', timeout: 5000 });
  3055 | 
  3056 |       await visibleSearchInput.fill(participant.name);
  3057 |       await visibleSearchInput.press('Enter').catch(() => {});
  3058 |       await this.page.waitForTimeout(800);
  3059 |       await expect(this.page.getByText(participant.email).first()).toBeVisible({ timeout: 10000 });
  3060 | 
  3061 |       await visibleSearchInput.fill(`NO_PARTICIPANT_${Date.now()}`);
  3062 |       await visibleSearchInput.press('Enter').catch(() => {});
  3063 |       await this.page.waitForTimeout(800);
  3064 |       await expect(this.page.getByText(participant.email)).toHaveCount(0, { timeout: 10000 });
  3065 |     });
  3066 |   }
  3067 | 
  3068 |   /**
  3069 |    * Opens Prepare Review header 3-dots menu, clicks "Send reminder", confirms, and verifies API + modal completion (OVAC-5201).
  3070 |    */
  3071 |   async sendReminderFromPrepareHeaderMenu(appointmentId: number | string, companyId: number = envConfig.defaults.companyId) {
  3072 |     await test.step(`Send reminder from Prepare header 3-dots menu for #${appointmentId}`, async () => {
  3073 |       await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/prepare/review`), { waitUntil: 'domcontentloaded' });
  3074 |       await this.dismissToastOrModal();
  3075 | 
  3076 |       const headerMenuBtn = this.page.locator('button:has(.ri-more-2-fill), button:has(.ri-more-2-line)').first();
  3077 |       await headerMenuBtn.waitFor({ state: 'visible', timeout: 10000 });
  3078 |       await headerMenuBtn.click();
  3079 |       await this.page.waitForTimeout(400);
  3080 | 
  3081 |       const reminderOpt = this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible')
  3082 |         .getByText(/Send reminder|Enviar recordatorio/i)
  3083 |         .first();
  3084 |       await reminderOpt.waitFor({ state: 'visible', timeout: 5000 });
  3085 |       await reminderOpt.click();
  3086 | 
```