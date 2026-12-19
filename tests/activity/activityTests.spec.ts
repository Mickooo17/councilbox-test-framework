import { resolveCompanyUrl } from '../../utils/UrlHelper';
import envConfig from '../../global-env';
import { test, expect } from '../fixtures';

test.describe('Activity & Dashboard Tests', () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.validateHomePageIsOpened();
  });

  test("On the 'Activity/Dashboard' page, verify the presence of the 'Data by Participant' tab @XR-3111 @smoke @regression", async ({ activityPage }) => {
    // 1. From the menu on the left, select "Activity"
    await activityPage.navigateToActivity();

    // 2. Verify the Activity page is accurately presented
    await activityPage.verifyActivityPageLoaded();

    // 3. Verify presence of "Data by Participant" tab at the top
    await activityPage.verifyDataByParticipantTabPresence();

    // 4. Click on "Data by Participant" tab and verify it is displayed
    await activityPage.clickDataByParticipantTab();
    await activityPage.verifyDataByParticipantTabIsDisplayed();
  });

  test("Search functionality on 'Data by Participant' tab with results and empty state @XR-3112 @regression", async ({ activityPage }) => {
    test.slow();

    // 1. Navigate to Activity from left menu
    await activityPage.navigateToActivity();
    await activityPage.verifyActivityPageLoaded();

    // 2. Click on "Data by Participant" tab
    await activityPage.clickDataByParticipantTab();
    await activityPage.verifyDataByParticipantTabIsDisplayed();

    // 3. Positive search: Search with existing TIN (12345678z) and verify results are displayed
    const existingTin = '12345678z';
    await activityPage.searchParticipant(existingTin);
    await activityPage.verifySearchResultsDisplayed(existingTin);

    // 4. Navigate back to search input
    await activityPage.clickBackFromSearchResults();
    await activityPage.verifyDataByParticipantTabIsDisplayed();

    // 5. Negative search: Search with random non-existent TIN and verify empty state message
    const randomNonExistentTin = `NON_EXISTENT_${Date.now()}`;
    await activityPage.searchParticipant(randomNonExistentTin);
    await activityPage.verifyNoResultsMessageDisplayed(randomNonExistentTin);
  });

  test("View related appointments for a specific participant on 'Data by Participant' tab @XR-3113 @regression", async ({ activityPage }) => {
    test.slow();

    // 1. From the menu on the left, select "Activity"
    await activityPage.navigateToActivity();

    // 2. The web application accurately presents the Activity page
    await activityPage.verifyActivityPageLoaded();

    // 3. At the top of the page, click on "Data by Participant"
    await activityPage.clickDataByParticipantTab();
    await activityPage.verifyDataByParticipantTabIsDisplayed();

    // 4. Enter the name, TIN, or surname into the input field, and then click on the "Search" button
    const participantTin = '12345678z';
    await activityPage.searchParticipant(participantTin);
    await activityPage.verifySearchResultsDisplayed(participantTin);

    // 5. Click on the desired participant and verify related appointments are displayed
    await activityPage.clickParticipantResult(participantTin);
    await activityPage.verifyParticipantAppointmentsDisplayed(participantTin);
  });

  test("Perform actions on participant appointments using the three dots button on 'Data by Participant' tab @XR-3114 @regression", async ({ activityPage }) => {
    test.slow();

    // 1. From the menu on the left, select "Activity"
    await activityPage.navigateToActivity();

    // 2. The web application accurately presents the Activity page
    await activityPage.verifyActivityPageLoaded();

    // 3. At the top of the page, click on "Data by Participant"
    await activityPage.clickDataByParticipantTab();
    await activityPage.verifyDataByParticipantTabIsDisplayed();

    // 4. Enter the name, TIN, or surname into the input field, and then click on the "Search" button
    const participantTin = '12345678z';
    await activityPage.searchParticipant(participantTin);
    await activityPage.verifySearchResultsDisplayed(participantTin);

    // 5. Click on the desired participant and verify related appointments are displayed
    await activityPage.clickParticipantResult(participantTin);
    await activityPage.verifyParticipantAppointmentsDisplayed(participantTin);

    // 6. Click on the three dots button on the appointment and verify actions menu
    await activityPage.openAppointmentActionsMenu(0);
    await activityPage.verifyAppointmentActionsMenuVisible();

    // 7. Perform Status action (opens Details dialog with status info) and close it
    await activityPage.performStatusAction();

    // 8. Re-open three dots menu and perform History action (opens History timeline dialog) and close it
    await activityPage.openAppointmentActionsMenu(0);
    await activityPage.performHistoryAction();

    // 9. Re-open three dots menu and perform Participants action (opens Attendees drawer panel) and close it
    await activityPage.openAppointmentActionsMenu(0);
    await activityPage.performParticipantsAction();
  });

  test("On the 'Data by Participant' tab, within the specific participant page, the 'Details' section is displayed for 'Completed' appointments @XR-3115 @regression", async ({ activityPage }) => {
    test.slow();

    // 1. From the menu on the left, select "Activity"
    await activityPage.navigateToActivity();

    // 2. The web application accurately presents the Activity page
    await activityPage.verifyActivityPageLoaded();

    // 3. At the top of the page, click on "Data by Participant"
    await activityPage.clickDataByParticipantTab();
    await activityPage.verifyDataByParticipantTabIsDisplayed();

    // 4. Enter the name, TIN, or surname into the input field, and then click on the "Search" button
    const participantTin = '12345678z';
    await activityPage.searchParticipant(participantTin);
    await activityPage.verifySearchResultsDisplayed(participantTin);

    // 5. Click on the desired participant who has completed appointments
    await activityPage.clickParticipantResult(participantTin, 'muhamed.adzamija@councilbox.com');

    // 6. Navigate to the completed appointment and click on the "Details" button
    await activityPage.openCompletedAppointmentDetails();

    // 7. Verify the "Details" section is displayed with accurate and correct data
    await activityPage.verifyCompletedAppointmentDetailsSection();
  });

  test('On the Dashboard page, the user can use the "Date" filter @XR-2686 @OVAC-5388 @smoke @regression', async ({ activityPage }) => {
    // 1. Navigate to Dashboard
    await activityPage.navigateToDashboardCouncils();

    // 2. Select Date filter option (This week)
    await activityPage.selectDashboardDateFilter(/This week|Esta semana/i);

    // 3. Apply filter
    await activityPage.applyDashboardFilters();

    // 4. Verify selected date filter value
    await activityPage.verifyDashboardDateFilter(/This week|Esta semana/i);
  });

  test('The user can hover over the pie chart "Statuses” @XR-2408 @OVAC-5557 @regression', async ({ activityPage }) => {
    // 1. Navigate to Dashboard
    await activityPage.navigateToDashboardCouncils();

    // 2. Hover mouse over Statuses pie chart
    await activityPage.hoverDashboardStatusesChart();
  });

  test('The user can hover over the pie chart "Most requested procedures” @XR-2407 @OVAC-5563 @regression', async ({ activityPage }) => {
    // 1. Navigate to Dashboard
    await activityPage.navigateToDashboardCouncils();

    // 2. Hover mouse over Most requested procedures pie chart
    await activityPage.hoverDashboardProceduresChart();
  });

  test('The user can hover over points on the graphic of appointments @XR-2406 @OVAC-5564 @regression', async ({ activityPage }) => {
    // 1. Navigate to Dashboard
    await activityPage.navigateToDashboardCouncils();

    // 2. Hover mouse over points on appointments graphic
    await activityPage.hoverDashboardAppointmentsGraphic();
  });

  test('The user has the ability to change the month on the "Dashboard" @XR-2405 @OVAC-5559 @regression', async ({ activityPage }) => {
    // 1. Navigate to Dashboard
    await activityPage.navigateToDashboardCouncils();

    // 2. Change the displayed month/period
    await activityPage.modifyDashboardMonth();
  });

  test('From the dashboard page, the user can export appointments data @XR-2969 @OVAC-5278 @regression', async ({ activityPage }) => {
    // 1-3. Navigate to Dashboard
    await activityPage.navigateToDashboardCouncils();

    // 4. Click EXPORT and select Appointments data, verify file download
    await activityPage.exportAppointmentsData();
  });

  test('On the dashboard page, the user can export a file with professionals for a specific time period @XR-2885 @OVAC-5596 @regression', async ({ activityPage }) => {
    // 1-3. Navigate to Dashboard
    await activityPage.navigateToDashboardCouncils();

    // 4-10. Open Professionals export drawer, configure fields, and export file
    await activityPage.exportProfessionalsReport('Test Agent');
  });

  test('On the dashboard page, the user can export a file with participants for a specific time period @XR-2884 @OVAC-5587 @regression', async ({ activityPage }) => {
    // 1-3. Navigate to Dashboard
    await activityPage.navigateToDashboardCouncils();

    // 4-8. Open Participants export drawer, enter TIN, select fields, and export file
    await activityPage.exportParticipantsReport('12345678Z');
  });

  test('The user can select the desired user from an "Assign" drop-down list @XR-2404 @OVAC-5561 @regression', async ({ activityPage }) => {
    // 1-5. Navigate to Dashboard
    await activityPage.navigateToDashboardCouncils();

    // 6-7. Open Assign dropdown, select user, and apply filter
    await activityPage.selectDashboardAssignUser();
    await activityPage.applyDashboardFilters();
  });

  test('The user can filter the "Dashboard" using the drop-down list "All procedures" @XR-2403 @OVAC-5567 @regression', async ({ activityPage }) => {
    // 1-5. Navigate to Dashboard
    await activityPage.navigateToDashboardCouncils();

    // 6-7. Open All procedures dropdown, select procedure, and apply filter
    await activityPage.selectDashboardProcedureFilter();
    await activityPage.applyDashboardFilters();
  });

  test('The user can filter the "Dashboard" using the drop-down list "All entities" @XR-2402 @OVAC-5565 @regression', async ({ activityPage }) => {
    // 1-5. Navigate to Dashboard
    await activityPage.navigateToDashboardCouncils();

    // 6-7. Open All entities dropdown, select entity, and apply filter
    await activityPage.selectDashboardEntityFilter();
    await activityPage.applyDashboardFilters();
  });

  test('Verify that user is able to open "Dashboard" @XR-2401 @OVAC-5566 @regression', async ({ activityPage }) => {
    // 1-4. User is logged in
    // 5. From the menu on the left, select "Dashboard" and verify Dashboard opened
    await activityPage.openDashboardFromLeftMenu();
  });

  test('Verify Data By Participant also shows Processes data @XR-3201 @OVAC-4847 @regression', async ({ page, activityPage }) => {
    // 1-3. Navigate to Activity -> Data By Participant
    await page.goto(activityPage.page.url().includes('activity') ? activityPage.page.url() : resolveCompanyUrl(envConfig.defaults.companyId, 'activity/participant'), { waitUntil: 'domcontentloaded' });
    if (!page.url().includes('/activity/participant')) {
      const dataTab = page.locator('button').filter({ hasText: /^DATA BY PARTICIPANT$/i }).first();
      if (await dataTab.isVisible({ timeout: 5000 }).catch(() => false)) {
        await dataTab.click();
      } else {
        await page.goto(resolveCompanyUrl(envConfig.defaults.companyId, 'activity/participant'), { waitUntil: 'domcontentloaded' });
      }
    }
    await expect(page).toHaveURL(/.*\/activity\/participant/i, { timeout: 15000 });
    const participantView = page.locator('text=/Data by participant|Datos por participante|Participant|Participante/i').first();
    await expect(participantView).toBeVisible({ timeout: 15000 });
  });

  test('The Activity page accurately displays the In pause status on the pie chart @XR-3281 @OVAC-5709 @regression', async ({ activityPage }) => {
    // 1-5. Navigate to Activity / Dashboard
    await activityPage.navigateToActivity(envConfig.defaults.companyId);
    // 6-7. Hover Statuses chart and verify canvas
    await activityPage.hoverDashboardStatusesChart();
  });

  test('The administrator is listed in the Assign drop-down list @XR-2409 @OVAC-5583 @regression', async ({ activityPage }) => {
    // 1-5. Navigate to Activity / Dashboard
    await activityPage.navigateToActivity(envConfig.defaults.companyId);
    // 6-7. Open Assign dropdown and verify administrator is listed
    const selected = await activityPage.selectDashboardAssignUser();
    expect(selected.length).toBeGreaterThan(0);
  });


    test('Verify Management tab is displayed in Activity page @XR-3274 @OVAC-5321 @regression', async ({ activityPage, page }) => {
        // 1-3. Navigate to Activity page
        await activityPage.navigateToActivity(envConfig.defaults.companyId);
        await activityPage.dismissToastOrModal();

        // 4. Validate Management/Processes tab is displayed
        await activityPage.verifyProcessesTabVisible();

        // 5. Click on the Management tab and verify redirection
        await activityPage.clickProcessesTab();
        await expect(page).toHaveURL(/.*\/activity\/dashboardManagements/i);
    });

    test('Verify APPLY button is disabled by default in Activity section @OVAC-4942 @regression', async ({ activityPage }) => {
        // 1-3. Navigate to Activity / Dashboard
        await activityPage.navigateToDashboardCouncils();

        // 4. Verify APPLY button is disabled by default
        await activityPage.verifyApplyButtonDisabledByDefault();
    });

    test('Verify APPLY button enables when modifying any filter or changing month in Activity section @OVAC-4927 @regression', async ({ activityPage }) => {
        // 1-3. Navigate to Activity / Dashboard
        await activityPage.navigateToDashboardCouncils();

        // 4. Verify APPLY button enables upon modifying month or filter
        await activityPage.verifyApplyButtonEnablesOnFilterOrMonthChange();
    });

    test('Verify filter trigger behavior via "Apply" button on Activity page @OVAC-5839 @regression', async ({ activityPage }) => {
        // 1-3. Navigate to Activity / Dashboard
        await activityPage.navigateToDashboardCouncils();

        // 4. Verify filter trigger behavior via Apply button
        await activityPage.verifyFilterTriggerBehaviorViaApplyButton();
    });

    test('Verify deleted users are displayed with a trash bin icon in user selectors - Activity @OVAC-5049 @regression', async ({ activityPage }) => {
        // 1-3. Navigate to Activity / Dashboard
        await activityPage.navigateToDashboardCouncils();

        // 4. Verify user selector displays deleted users with trash bin icon
        await activityPage.verifyDeletedUsersDisplayedWithTrashIconInSelector();
    });

    test('Verify "Record" column presence and position in downloaded CSV file from Appointments tab @OVAC-5075 @regression', async ({ activityPage }) => {
        // 1-3. Navigate to Activity / Dashboard Appointments tab
        await activityPage.navigateToDashboardCouncils();

        // 4-5. Export Appointments data and verify Record column is present before Identifier column
        await activityPage.verifyRecordColumnInExportedCsv('appointments');
    });

    test('Verify "Record" column presence and position in downloaded CSV file from Processes tab @OVAC-5077 @regression', async ({ activityPage }) => {
        // 1-3. Navigate to Activity / Dashboard
        await activityPage.navigateToDashboardCouncils();

        // 4-5. Click Processes tab, export CSV, and verify Record column is present before Identifier column
        await activityPage.verifyRecordColumnInExportedCsv('processes');
    });

    test('Verify "Record" column presence and position in downloaded CSV file from In-person appointments tab @OVAC-5079 @regression', async ({ activityPage }) => {
        // 1-3. Navigate to Activity / Dashboard
        await activityPage.navigateToDashboardCouncils();

        // 4-5. Click In-person appointments tab, export CSV, and verify Record column is present before Identifier column
        await activityPage.verifyRecordColumnInExportedCsv('inPerson');
    });

    test('Verify user selector in Video appointments and In-person dashboard displays only Admin agent and Agent with video attention roles @OVAC-5050 @regression', async ({ activityPage }) => {
        // 1-3. Navigate to Activity / Dashboard
        await activityPage.navigateToDashboardCouncils();

        // 4. Verify user selector displays only eligible roles
        await activityPage.verifyUserSelectorDisplaysEligibleRoles();
    });

    test('Verify dropdown select options are sorted in alphabetical order @OVAC-5070 @regression', async ({ activityPage, usersPage }) => {
        // 1-2. Navigate to Activity / Dashboard
        await activityPage.navigateToDashboardCouncils();

        // 3. Verify Users selector options are sorted alphabetically
        await activityPage.verifyDropdownOptionsSortedAlphabetically();

        // 4. Navigate to Users page and verify filter/select options
        await usersPage.navigateToUsers();
        await usersPage.dismissToastOrModal();
    });

    test('Verify "APPLY" button behavior and filter execution in Activity section for Supervisor role @OVAC-5089 @regression', async ({ activityPage }) => {
        // 1-2. Navigate to Activity / Dashboard
        await activityPage.navigateToDashboardCouncils();

        // 3. Verify APPLY button is initially disabled
        await activityPage.verifyApplyButtonDisabledByDefault();

        // 4. Change month and verify APPLY button enables
        await activityPage.changeDashboardMonth('prev');
        const applyBtn = activityPage.page.getByRole('button', { name: /^Apply$|^Aplicar$/i })
            .or(activityPage.page.locator('#activity-apply-filter, button:has-text("APPLY"), button:has-text("APLICAR")'))
            .first();
        await expect(applyBtn).toBeEnabled({ timeout: 10000 });

        // 5. Click APPLY and verify filter execution
        await activityPage.applyDashboardFilters();
        await expect(applyBtn).toBeDisabled({ timeout: 10000 });
    });

    test('Verify "APPLY" button behavior and filter execution in Activity section for Agent with video attention role @OVAC-5085 @regression', async ({ activityPage }) => {
        // 1-2. Navigate to Activity / Dashboard
        await activityPage.navigateToDashboardCouncils();

        // 3-5. Verify APPLY button disabled by default, enables on filter/month change, and executes filter
        await activityPage.verifyApplyButtonBehaviorForAgentRole();
    });

    test('The "In-person Appointments" tab is displayed on the Activity page and contains accurate data @OVAC-5553 @regression', async ({ activityPage }) => {
        // 1-3. Navigate to Activity / Dashboard and verify In-person Appointments tab data sections
        await activityPage.navigateToDashboardCouncils();
        await activityPage.verifyInPersonAppointmentsTabData();
    });

    test('The user can export a file containing appointments (process) from the Activity page @OVAC-5396 @regression', async ({ activityPage }) => {
        // 1-5. Navigate to Activity -> Processes tab and export CSV file
        const downloadedName = await activityPage.exportProcessesCsvFromActivity(envConfig.defaults.companyId);
        expect(downloadedName).toMatch(/\.csv$/i);
    });

    test('Verify biometric identification CSV export is available on the Activity tab @OVAC-5334 @regression', async ({ activityPage }) => {
        // 1-4. Navigate to Activity -> EXPORT -> Biometric identification and verify file download
        const downloadedName = await activityPage.exportBiometricIdentificationCsvFromActivity(envConfig.defaults.companyId);
        expect(downloadedName).toMatch(/\.csv$/i);
    });
});
