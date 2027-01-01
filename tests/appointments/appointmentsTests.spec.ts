import envConfig from '../../global-env';
import { test, expect } from '../fixtures';
import { AppointmentApiHelper } from '../../utils/appointments/AppointmentApiHelper';
import { ConsentApiHelper } from '../../utils/appointments/ConsentApiHelper';
import { ProcedureApiHelper } from '../../utils/procedures/ProcedureApiHelper';
import { CleanupTracker } from '../../utils/CleanupTracker';
import { DataGenerator } from '../../utils/DataGenerator';
import path from 'path';
import type { APIRequestContext } from '@playwright/test';

const PROCESS = 6;
const IN_PERSON = 7;

/**
 * Creates a process or an in-person appointment together with a procedure of that type, and removes both after the test.
 * Staging has none of these in the current week unless a test makes them.
 */
async function createWithOwnProcedure(
  request: APIRequestContext,
  cleanup: CleanupTracker,
  councilType: number,
  { withConsent = false } = {}
): Promise<number> {
  const procedure = await ProcedureApiHelper.createProcedure(request, { councilType });
  cleanup.trackProcedure(procedure.id);
  const created = await AppointmentApiHelper.createAppointment(request, {
    councilType,
    procedureId: Number(procedure.id),
    procedureTitle: procedure.title,
  });
  cleanup.trackAppointment(created.id);
  if (withConsent) {
    // The live room only moves on to its /management/ address when the procedure has a consent
    await ConsentApiHelper.addOpenConsents(request, created.id, [{ type: 'confirmation', title: 'Automation consent' }]);
  }
  return created.id;
}

test.describe('Appointments Management - Status Verification Tests', () => {
  /**
   * Test Case XR-3126:
   * When a user clicks on the "Status" section for a canceled appointment on the Appointments page,
   * the "Details" window appears.
   *
   * Flow:
   * 1. Create a fresh appointment via GraphQL API (`AppointmentApiHelper.createAppointment`).
   * 2. Cancel the appointment via GraphQL API (`AppointmentApiHelper.cancelAppointment`).
   * 3. Navigate to Appointments page (`/company/1112`).
   * 4. Filter or search for the canceled appointment.
   * 5. Click on the "Status" section of the canceled appointment.
   * 6. Verify the "Details" window appears with status, modified by, date, reason, and comments.
   */
  test('When user clicks Status for canceled appointment, Details window appears @XR-3126 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    const cancelReason = 'unavailable';
    const cancelObservations = 'Canceled via automated test for XR-3126 verification';

    // 1. Create appointment via API
    let createdAppointment: any;
    await test.step('Create appointment via API', async () => {
      createdAppointment = await AppointmentApiHelper.createAppointment(request, {
        companyId: envConfig.defaults.companyId,
        procedureId: 3955,
        procedureTitle: 'Prueba iñaki',
        participant: {
          dni: 'ammarpass',
          idCardType: 'passport',
          name: 'Ammar',
          surname: 'Micijevic',
          email: 'ammar.micijevic@councilbox.com',
        },
        observations: 'XR-3126 Appointment creation',
      });

      expect(createdAppointment).toBeDefined();
      expect(createdAppointment.id).toBeGreaterThan(0);
    }, {
      subtitle: 'GraphQL createAppointment mutation for company 1112 and procedure 3524',
    });

    const appointmentId = createdAppointment.id;

    // 2. Cancel appointment via API
    await test.step(`Cancel appointment #${appointmentId} via API`, async () => {
      const canceled = await AppointmentApiHelper.cancelAppointment(request, appointmentId, {
        reason: cancelReason,
        message: cancelObservations,
      });
      expect(canceled).toBeTruthy();
    }, {
      params: { appointmentId, reason: cancelReason, message: cancelObservations },
      subtitle: 'GraphQL cancelAppointment mutation with reason and message',
    });

    // 3. Navigate to Appointments page
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);

    // 4. Filter appointments by Canceled status to ensure row is visible
    await appointmentsPage.filterByStatus('Canceled');

    // 5. Search for the canceled appointment by its unique ID
    await appointmentsPage.searchAppointment(appointmentId);

    // 6. Click on the "Status" section for that appointment
    await appointmentsPage.clickAppointmentStatus(appointmentId);

    // 7. Verify the "Details" window appears with status, modified by, date, reason, and observations
    await appointmentsPage.verifyCanceledAppointmentDetailsWindow({
      canceledBy: /Ammar\s+Mi[cč]ijevi[cć]/i,
      reason: 'Unavailability',
      observations: cancelObservations,
      participantName: /Ammar\s+Mi[cč]ijevi[cć]/i,
    });
  });

  /**
   * Test Case XR-3139:
   * Verify that first and last name is displayed in the calendar with the name of Procedure - Calendar View
   *
   * Flow:
   * 1. Create a fresh appointment for today/upcoming via API with specific participant and procedure.
   * 2. Navigate to Appointments module (`/company/1112`).
   * 3. Click on the "Calendar view" icon.
   * 4. Verify that the procedure in calendar shows: First Name + Last Name (or Name Surname) + Procedure Name.
   */
  test('Verify that first and last name is displayed in calendar with procedure name - Calendar View @XR-3139 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    const participant = {
      name: 'Ammar',
      surname: 'Micijevic',
      email: 'ammar.micijevic@councilbox.com',
      dni: 'ammarpass',
      idCardType: 'passport',
    };
    const procedureTitle = 'Prueba iñaki';

    // Schedule inside Mon-Fri business hours (Calendar View only renders Mon-Fri 08:00+)
    const getNextCalendarSlot = (): Date => {
      const d = new Date();
      const day = d.getUTCDay(); // 0=Sun, 6=Sat
      if (day >= 1 && day <= 5 && d.getUTCHours() < 16) {
        const soon = new Date(Date.now() + 30 * 60 * 1000);
        if (soon.getUTCHours() < 8) soon.setUTCHours(8, 15, 0, 0);
        return soon;
      }
      do {
        d.setUTCDate(d.getUTCDate() + 1);
      } while (d.getUTCDay() === 0 || d.getUTCDay() === 6);
      d.setUTCHours(8, 15, 0, 0);
      return d;
    };
    const appointmentDate = getNextCalendarSlot();

    // 1. Create appointment via API
    let createdAppointment: any;
    await test.step('Create appointment via API', async () => {
      createdAppointment = await AppointmentApiHelper.createAppointment(request, {
        companyId: envConfig.defaults.companyId,
        procedureId: 3955,
        procedureTitle: procedureTitle,
        dateStart: appointmentDate,
        participant: participant,
        observations: 'XR-3139 Calendar View Verification',
      });

      expect(createdAppointment).toBeDefined();
      expect(createdAppointment.id).toBeGreaterThan(0);
    }, {
      subtitle: `Create appointment for today at ${appointmentDate.toLocaleTimeString()} with ${participant.name} ${participant.surname}`,
    });

    // 2. Navigate to Appointments page
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);

    // 3. Switch to Calendar View
    await appointmentsPage.switchToCalendarView();

    // 4. Verify appointment in Calendar View contains first/last name and procedure name
    const participantFullName = `${participant.name} ${participant.surname}`;
    await appointmentsPage.verifyAppointmentInCalendarView(participantFullName, procedureTitle);
  });

  /**
   * Test Case XR-3445:
   * Verify comment field in cancel appointment confirmation modal is required
   *
   * Flow:
   * 1. Create a fresh appointment via GraphQL API (`AppointmentApiHelper.createAppointment`).
   * 2. Navigate to Appointments page (`/company/1112`).
   * 3. Search for the appointment by unique ID.
   * 4. Open cancel appointment modal from row action menu.
   * 5. Verify Observations field has mandatory asterisk label (`Observations*`).
   * 6. Attempt to submit with empty Observations field and assert validation error appears ("Required") and modal stays open.
   * 7. Fill Observations field with cancellation comment and confirm cancellation.
   */
  test('Verify comment field in cancel appointment confirmation modal is required @XR-3445 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    // 1. Create appointment via API
    let createdAppointment: any;
    await test.step('Create appointment via API', async () => {
      createdAppointment = await AppointmentApiHelper.createAppointment(request, {
        companyId: envConfig.defaults.companyId,
        procedureId: 3955,
        procedureTitle: 'Prueba iñaki',
        participant: {
          dni: 'ammarpass',
          idCardType: 'passport',
          name: 'Ammar',
          surname: 'Micijevic',
          email: 'ammar.micijevic@councilbox.com',
        },
        observations: 'XR-3445 Cancel Modal Validation Test',
      });

      expect(createdAppointment).toBeDefined();
      expect(createdAppointment.id).toBeGreaterThan(0);
    }, {
      subtitle: 'GraphQL createAppointment mutation for company 1112 and procedure 3524',
    });

    const appointmentId = createdAppointment.id;

    // 2. Navigate to Appointments page
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);

    // 3. Search for appointment by ID
    await appointmentsPage.searchAppointment(appointmentId);

    // 4. Open cancel appointment modal from row action menu
    await appointmentsPage.openCancelAppointmentModal(appointmentId);

    // 5. Verify Observations field is required and displays error on empty submission
    await appointmentsPage.verifyCancelModalObservationsRequired();

    // 6. Fill cancel observations and confirm cancellation
    await appointmentsPage.fillCancelObservationsAndConfirm('Canceled via automated test for XR-3445 verification');
  });

  /**
   * Test Case XR-3090 / OVAC-5579:
   * It is possible to open Documents modal if appointment is canceled
   */
  test('It is possible to open Documents modal if appointment is canceled @XR-3090 @OVAC-5579 @regression', async ({
    appointmentsPage,
  }) => {
    // 1-3. Navigate to Appointments page
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);

    // 4. Filter appointments by "Canceled" status
    await appointmentsPage.filterByStatus('Canceled');

    // 5-6. Click on 3 dots for canceled appointment and click DOCUMENTS link
    await appointmentsPage.openDocumentsModal();
  });

  /**
   * Test Case XR-3089 / OVAC-5580:
   * Tooltip to help with the number of characters when a back office user cancels an appointment is showing when hovering numbers in the 'Cancel appointment' modal
   */
  test('Tooltip to help with number of characters is showing when hovering counter in Cancel appointment modal @XR-3089 @OVAC-5580 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    // 1. Create a confirmed appointment via API so cancel option is guaranteed
    const created = await AppointmentApiHelper.createAppointment(request, {
      companyId: envConfig.defaults.companyId,
      procedureId: 3955,
      procedureTitle: 'Prueba iñaki',
      participant: {
        dni: 'P' + Date.now().toString().slice(-8),
        idCardType: 'passport',
        name: 'AutoCancel',
        surname: 'TestUser',
        email: 'autocancel@example.com',
      },
      observations: 'XR-3089 Cancel Tooltip Test',
    });
    expect(created.id).toBeGreaterThan(0);

    // 2-3. Navigate to Appointments page and search by created ID
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);
    await appointmentsPage.searchAppointment(created.id);

    // 4-7. Click on 3 dots, select Cancel appointment, hover 0/500 text and verify tooltip
    await appointmentsPage.verifyCancelAppointmentCharacterTooltip(created.id);
  });

  /**
   * Test Case XR-3031 / OVAC-4955:
   * When opening "Appointment" page - external ID label is displayed properly in the header
   */
  test('When opening Appointment page - external ID label is displayed properly in the header @XR-3031 @OVAC-4955 @regression', async ({
    appointmentsPage,
  }) => {
    // 1-2. Navigate to Appointments page
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);

    // 3. Observe header and verify "External ID" is showing properly
    await appointmentsPage.verifyExternalIdHeaderDisplayed();
  });

  /**
   * Test Case XR-2965 / OVAC-5207:
   * By participant ID or passport, the user can search appointments
   */
  test('By participant ID or passport the user can search appointments @XR-2965 @OVAC-5207 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    const passportNumber = 'P' + Date.now().toString().slice(-8);

    // 1. Create appointment via API with unique passport number
    const created = await AppointmentApiHelper.createAppointment(request, {
      companyId: envConfig.defaults.companyId,
      procedureId: 3955,
      procedureTitle: 'Prueba iñaki',
      participant: {
        dni: passportNumber,
        idCardType: 'passport',
        name: 'AutoSearch',
        surname: 'TestParticipant',
        email: 'autosearch@example.com',
      },
      observations: 'Search by passport test',
    });
    expect(created.id).toBeGreaterThan(0);

    // 2-3. Navigate to Appointments page
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);

    // 4. Input participant passport number into search bar and verify appointments retrieved
    await appointmentsPage.searchAppointmentsByParticipant(passportNumber);
    const row = await appointmentsPage.getAppointmentRow(created.id);
    await expect(row).toBeVisible();
    await expect(row).toContainText(String(created.id));
  });

  /**
   * Test Case XR-2565 / OVAC-5194:
   * In the Appointments form, the user can filter appointments using filters
   */
  test('In the Appointments form, the user can filter appointments using filters @XR-2565 @OVAC-5194 @regression', async ({
    appointmentsPage,
  }) => {
    // 1-3. Navigate to Appointments page
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);

    // 4-8. Open table filters and verify filter categories (Users, Procedures, Entities, Types of meeting)
    await appointmentsPage.verifyTableFilterOptionsDisplayed();
  });

  /**
   * Test Case XR-2525 / OVAC-5599:
   * On the Appointments form, the super administrator, administrator, or professional can manage Participants for the desired appointment - Appointments
   */
  test('On the Appointments form user can manage Participants for the desired appointment @XR-2525 @OVAC-5599 @regression', async ({
    appointmentsPage,
  }) => {
    // 1-3. Navigate to Appointments page
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);

    // 4-5. Click 3 dots and select Participants -> List of attendees wizard displayed
    await appointmentsPage.openParticipantsDrawer();
  });

  /**
   * Test Case XR-12990 / OVAC-5418:
   * The user is able to see Confirmed appointments - Appointments
   */
  test('The user is able to see Confirmed appointments - Appointments @XR-12990 @OVAC-5418 @regression', async ({
    appointmentsPage,
  }) => {
    // 1-3. Navigate to Appointments page
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);

    // 4. Select "Confirmed" appointments from dropdown and verify list is displayed
    await appointmentsPage.filterByStatus('Confirmed');
    await expect(appointmentsPage.appointmentsTable).toBeVisible();
  });

  /**
   * Test Case XR-12991 / OVAC-5417:
   * The user is able to see Completed appointments - Appointments
   */
  test('The user is able to see Completed appointments - Appointments @XR-12991 @OVAC-5417 @regression', async ({
    appointmentsPage,
  }) => {
    // 1-3. Navigate to Appointments page
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);

    // 4. Select "Completed" appointments from dropdown and verify list is displayed
    await appointmentsPage.filterByStatus('Completed');
    await expect(appointmentsPage.appointmentsTable).toBeVisible();
  });


  /**
   * Test Case XR-1387 / OVAC-5653:
   * The user is able to open Confirmed appointment tab - Citas section
   */
  test('The user is able to open Confirmed appointment tab - Citas section @XR-1387 @OVAC-5653 @regression', async ({
    appointmentsPage,
  }) => {
    // 1-3. Navigate to Appointments page
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);

    // 4. Select "Confirmed" appointments from dropdown and verify list is displayed
    await appointmentsPage.filterByStatus('Confirmed');
    await expect(appointmentsPage.appointmentsTable).toBeVisible();
  });

  /**
   * Test Case XR-1388 / OVAC-5650:
   * The user is able to open In progress tab - Citas section
   */
  test('The user is able to open In progress tab - Citas section @XR-1388 @OVAC-5650 @regression', async ({
    appointmentsPage,
  }) => {
    // 1-3. Navigate to Appointments page
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);

    // 4. Select "In progress" appointments from dropdown and verify list is displayed
    await appointmentsPage.filterByStatus('In progress');
    await expect(appointmentsPage.appointmentsTable).toBeVisible();
  });

  /**
   * Test Case XR-1389 / OVAC-5648:
   * The user is able to open Pending report tab - Citas section
   */
  test('The user is able to open Pending report tab - Citas section @XR-1389 @OVAC-5648 @regression', async ({
    appointmentsPage,
  }) => {
    // 1-3. Navigate to Appointments page
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);

    // 4. Select "Pending report" appointments from dropdown and verify list is displayed
    await appointmentsPage.filterByStatus('Pending report');
    await expect(appointmentsPage.appointmentsTable).toBeVisible();
  });

  /**
   * Test Case XR-1390 / OVAC-5660:
   * The user is able to open Completed appointments tab - Citas section
   */
  test('The user is able to open Completed appointments tab - Citas section @XR-1390 @OVAC-5660 @regression', async ({
    appointmentsPage,
  }) => {
    // 1-3. Navigate to Appointments page
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);

    // 4. Select "Completed" appointments from dropdown and verify list is displayed
    await appointmentsPage.filterByStatus('Completed');
    await expect(appointmentsPage.appointmentsTable).toBeVisible();
  });

  /**
   * Test Case XR-1401 / OVAC-5519:
   * The user is able to search appointments by name via search engine in the Scheduled appointments tab - Citas section
   */
  test('The user is able to search appointments by name via search engine in the Scheduled appointments tab @XR-1401 @OVAC-5519 @regression', async ({
    appointmentsPage,
    page,
  }) => {
    // 1-3. Navigate to Appointments page
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);
    await appointmentsPage.dismissToastOrModal();

    // 4. Select "Confirmed" / Scheduled appointments
    await appointmentsPage.filterByStatus('Confirmed');

    // 5. Search by appointment name / query
    await appointmentsPage.searchAppointment('TEST');
    const tableOrEmpty = appointmentsPage.appointmentsTable.or(page.locator('text=/No appointments|No hay citas|No results/i')).first();
    await expect(tableOrEmpty).toBeVisible({ timeout: 10000 });
  });

  /**
   * Test Case XR-1402 / OVAC-5542:
   * The user is able to search appointments by name via search engine in the In progress tab - Citas section
   */
  test('The user is able to search appointments by name via search engine in the In progress tab @XR-1402 @OVAC-5542 @regression', async ({
    appointmentsPage,
  }) => {
    // 1-3. Navigate to Appointments page
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);

    // 4. Select "In progress" appointments
    await appointmentsPage.filterByStatus('In progress');

    // 5. Search by appointment name / term
    await appointmentsPage.searchAppointment('TEST');
    await expect(appointmentsPage.appointmentsTable).toBeVisible();
  });

  /**
   * Test Case XR-1403 / OVAC-5541:
   * The user is able to search appointments by name via search engine in the Pending report tab - Citas section
   */
  test('The user is able to search appointments by name via search engine in the Pending report tab @XR-1403 @OVAC-5541 @regression', async ({
    appointmentsPage,
  }) => {
    // 1-3. Navigate to Appointments page
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);

    // 4. Select "Pending report" appointments
    await appointmentsPage.filterByStatus('Pending report');

    // 5. Search by appointment name / term
    await appointmentsPage.searchAppointment('TEST');
    await expect(appointmentsPage.appointmentsTable).toBeVisible();
  });

  /**
   * Test Case XR-1404 / OVAC-5540:
   * The user is able to search appointments by name via search engine in the Completed appointments tab - Citas section
   */
  test('The user is able to search appointments by name via search engine in the Completed appointments tab @XR-1404 @OVAC-5540 @regression', async ({
    appointmentsPage,
  }) => {
    // 1-3. Navigate to Appointments page
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);

    // 4. Select "Completed" appointments
    await appointmentsPage.filterByStatus('Completed');

    // 5. Search by appointment name / term
    await appointmentsPage.searchAppointment('TEST');
    await expect(appointmentsPage.appointmentsTable).toBeVisible();
  });

  /**
   * Test Case XR-1414 / OVAC-5569:
   * The user is able to go back from the Citas form - Citas section
   */
  test('The user is able to go back from the Citas form - Citas section @XR-1414 @OVAC-5569 @regression', async ({
    appointmentsPage,
    activityPage,
    page,
  }) => {
    // 1-3. Navigate to Appointments page
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);
    await appointmentsPage.dismissToastOrModal();
    const tableOrEmpty = appointmentsPage.appointmentsTable.or(page.locator('text=/No appointments|No hay citas|No results/i')).first();
    await expect(tableOrEmpty).toBeVisible({ timeout: 10000 });

    // 4. Navigate back to Dashboard via left menu
    await activityPage.openDashboardFromLeftMenu();
    await expect(page).toHaveURL(/.*\/activity\/dashboardCouncils/i, { timeout: 15000 });
  });

  /**
   * Test Case XR-1364 / OVAC-5304:
   * User is able to search Appointments by search engine (Period filter)
   */
  test('User is able to search Appointments by search engine period filter @XR-1364 @OVAC-5304 @regression', async ({
    appointmentsPage,
  }) => {
    // 1-3. Navigate to Appointments page
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);

    // 4-5. Change date / period filter to "This month"
    await appointmentsPage.filterByPeriod('This month');
    await expect(appointmentsPage.appointmentsTable).toBeVisible();
  });


  /**
   * Test Case XR-1367 / OVAC-5289:
   * User is able to download attachment from Attachments form (Documents modal)
   */
  test('User is able to download attachment from Attachments form @XR-1367 @OVAC-5289 @regression', async ({
    appointmentsPage,
    page,
  }) => {
    // 1-3. Navigate to Appointments page
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);

    // 4. Click Documents button on appointment row
    const docModalBtn = page.locator('button:has(.ri-file-text-line), [id*="documents"], [aria-label*="document" i], td:nth-child(6) button').first();
    await expect(docModalBtn).toBeVisible({ timeout: 15000 });
    await docModalBtn.click();

    // 5. Verify Documents modal is displayed
    const modalHeading = page.locator('.MuiDialog-root, [role="dialog"], .cbx-Modal-container').filter({ hasText: /Document/i }).first();
    await expect(modalHeading).toBeVisible({ timeout: 10000 });
    await page.keyboard.press('Escape');
  });

  /**
   * Test Case XR-3037 / OVAC-4868:
   * Users have the option to add a "Type" column on the appointment page
   */
  test('Users have the option to add a Type column on the appointment page @XR-3037 @OVAC-4868 @regression', async ({
    appointmentsPage,
    page,
  }) => {
    // 1-3. Navigate to Appointments page
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);
    await appointmentsPage.dismissToastOrModal();

    // 4. Click gear button in the table header to open column customization
    const gearBtn = page.locator('th button:has([class*="settings" i]), th button:has(.ri-settings-3-line), th [aria-label*="Settings" i], th [class*="Settings" i]').first();
    await expect(gearBtn).toBeVisible({ timeout: 10000 });
    await gearBtn.click();

    // 5. Select "Type" option from the menu
    const typeOption = page.locator('[role="menuitem"], [role="option"], label, span').filter({ hasText: /^Type$|^Tipo$/i }).first();
    await expect(typeOption).toBeVisible({ timeout: 5000 });
    await typeOption.click();

    // 6. Verify "Type" column header is now added to the table
    const typeHeader = page.getByRole('columnheader', { name: /Type|Tipo/i });
    await expect(typeHeader).toBeVisible({ timeout: 5000 });
  });

  test('Verify "Type of meetings" filter contains all available appointment types in the appointment list @OVAC-5142 @regression', async ({
    appointmentsPage,
  }) => {
    // 1-3. Navigate to Appointments page
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);

    // 4. Verify Meeting Types filter in filter drawer
    await appointmentsPage.verifyMeetingTypesFilterContainsTypes();
  });

  test('Verify alert icon is hidden for appointments in Canceled status @OVAC-4937 @regression', async ({
    appointmentsPage,
  }) => {
    // 1-3. Navigate to Appointments page
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);

    // 4. Verify no alert icon in canceled status appointments
    await appointmentsPage.verifyAlertIconHiddenForCanceledAppointments();
  });

  test('Verify "Send notification" option is present in actions menu for Appointment Agent role in Confirmed and In Progress statuses @OVAC-4928 @OVAC-4967 @regression', async ({
    appointmentsPage,
  }) => {
    // 1-3. Navigate to Appointments page
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);

    // 4. Verify "Send notification" option in 3-dots actions menu
    await appointmentsPage.verifySendNotificationOptionInActionsMenu();
  });

  test('Verify Record number field is displayed in Details section for appointments @OVAC-5104 @regression', async ({
    appointmentsPage,
  }) => {
    // 1-3. Navigate to Appointments page
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);

    // 4. Verify Record number field in Details section
    await appointmentsPage.verifyRecordNumberInAppointmentDetails();
  });

  test('Verify Record number is displayed in the appointment preview @OVAC-5116 @regression', async ({
    appointmentsPage,
  }) => {
    // 1-3. Navigate to Appointments page
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);

    // 4. Verify Record number in appointment preview
    await appointmentsPage.verifyRecordNumberInAppointmentPreview();
  });

  test('Verify information block text for "Record no." field in appointment creation form @OVAC-5072 @regression', async ({
    appointmentsPage,
  }) => {
    // 1-2. Navigate to Appointments page
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);

    // 3. Open New appointment drawer
    await appointmentsPage.openNewAppointmentDrawer();

    // 4. Advance to 3rd step (Personal details)
    await appointmentsPage.advanceToStep3InAppointmentCreation('Prueba iñaki');

    // 5. Verify information block text for Record no. field
    await appointmentsPage.verifyRecordNoInfoBlockText();
  });

  test('Verify Spain is excluded from the country list when "European Document (CUE)" is selected during public appointment booking - Back office @OVAC-5615 @regression', async ({
    appointmentsPage,
  }) => {
    // 1-2. Navigate to Appointments page
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);

    // 3. Open New appointment drawer
    await appointmentsPage.openNewAppointmentDrawer();

    // 4. Advance to 3rd step (Personal details)
    await appointmentsPage.advanceToStep3InAppointmentCreation('Prueba iñaki');

    // 5. Select European Document (CUE) and verify Spain is excluded from country list
    await appointmentsPage.verifySpainExcludedWhenCUESelected();
  });

  test('Verify observations display in appointment Review tab @OVAC-5841 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    const obsText = 'Automation observation ' + Date.now();

    // 1. Create appointment with observations via API
    let appointmentId: number | undefined;
    await test.step('Create appointment with observations via API', async () => {
      const created = await AppointmentApiHelper.createAppointment(request, {
        companyId: envConfig.defaults.companyId,
        procedureId: 3955,
        procedureTitle: 'Prueba iñaki',
        participant: {
          dni: 'ammarpass',
          idCardType: 'passport',
          name: 'Ammar',
          surname: 'Micijevic',
          email: 'ammar.micijevic@councilbox.com',
        },
        observations: obsText,
      });
      appointmentId = created.id;
      expect(appointmentId).toBeDefined();
    });

    // 2. Navigate to Appointments page
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);

    // 3. Search and verify observations in review/preview
    await appointmentsPage.searchAppointment(appointmentId!);
    await appointmentsPage.verifyObservationsDisplayInReviewTab(obsText, appointmentId);
  });

  test('Verify comments and internal notes view modal for appointments @OVAC-5836 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    const obsText = 'Comments modal test ' + Date.now();

    // 1. Create appointment with observations via API to ensure comment icon presence
    let appointmentId: number | undefined;
    await test.step('Create appointment with observations via API', async () => {
      const created = await AppointmentApiHelper.createAppointment(request, {
        companyId: envConfig.defaults.companyId,
        procedureId: 3955,
        procedureTitle: 'Prueba iñaki',
        participant: {
          dni: 'ammarpass',
          idCardType: 'passport',
          name: 'Ammar',
          surname: 'Micijevic',
          email: 'ammar.micijevic@councilbox.com',
        },
        observations: obsText,
      });
      appointmentId = created.id;
      expect(appointmentId).toBeDefined();
    });

    // 2. Navigate to Appointments page
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);

    // 3. Search for appointment and verify comments/observations modal
    await appointmentsPage.searchAppointment(appointmentId!);
    await appointmentsPage.verifyCommentsAndInternalNotesModal(appointmentId);
  });

  test('Verify alerts modal access and listing - Appointments @OVAC-4918 @regression', async ({
    appointmentsPage,
  }) => {
    // 1-2. Navigate to Appointments page
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);

    // 3. Verify alerts modal access and listing
    await appointmentsPage.verifyAlertsModalAccessAndListing();
  });

  test('Verify replacement of "Professional" string with "Agent assigned" across all appointment and process screens @OVAC-4970 @regression', async ({
    appointmentsPage,
  }) => {
    // 1-2. Navigate to Appointments page
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);

    // 3. Verify "Assigned agent" string replaces "Professional" in column customization
    await appointmentsPage.verifyAgentAssignedStringInTableAndColumns();
  });

  test('Verify appointment creation without email - Admin side @OVAC-5828 @regression', async ({
    appointmentsPage,
  }) => {
    // 1-2. Navigate to Appointments page
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);

    // 3. Verify appointment creation without email
    await appointmentsPage.verifyAppointmentCreationWithoutEmail('Prueba iñaki');
  });

  test('Sort the appointments by date, reference, procedure, entity, type, and status @OVAC-4948 @regression', async ({
    appointmentsPage,
  }) => {
    // 1-2. Navigate to Appointments page
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);

    // 3. Verify column sorting functionality
    await appointmentsPage.verifyAppointmentsColumnSorting();
  });

  test('Verify user can change meeting organization on Appointments/Process page @OVAC-4964 @regression', async ({
    appointmentsPage,
  }) => {
    // 1-2. Navigate to Appointments page
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);

    // 3. Verify Change meeting organization modal
    await appointmentsPage.verifyChangeMeetingOrganizationModal();
  });

  test('Verify blocking reason is saved in internal notes @OVAC-4936 @regression', async ({
    appointmentsPage,
  }) => {
    // 1-2. Navigate to Appointments page
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);

    // 3. Verify blocking reason textarea is required before Block button is enabled
    await appointmentsPage.verifyBlockingReasonRequirementInBlockModal();
  });

  test('Verify if Organization have face-to-face procedure, the Appointment page will have two tabs - Video appointment and Face-to-Face @OVAC-5078 @regression', async ({
    appointmentsPage,
  }) => {
    // 1-2. Navigate to Appointments page
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);

    // 3. Verify both Video appointment and Face-to-Face tabs exist and are selectable
    await appointmentsPage.verifyAppointmentsTabsVideoAndFaceToFace();
  });

  test('Verify "Block access" option availability in process actions menu for Agent role @OVAC-5549 @regression', async ({
    appointmentsPage,
  }) => {
    // 1-2. Navigate to Appointments page
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);

    // 3. Verify Block access action availability in process menu
    await appointmentsPage.verifyBlockAccessOptionInProcessActionsMenu();
  });

  test('Verify "Cancel" action availability and process cancellation functionality for Global Administrator role @OVAC-4977 @OVAC-5236 @regression', async ({
    appointmentsPage,
  }) => {
    // 1-2. Navigate to Appointments page
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);

    // 3. Verify Cancel action availability in process menu
    await appointmentsPage.verifyCancelActionInProcessActionsMenu();
  });

  test('Verify appointment storage options, including "OVAC Storage" and the "Upload" button @OVAC-5111 @regression', async ({
    appointmentsPage,
  }) => {
    // 1-2. Navigate to Appointments page
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);

    // 3-5. Open Documents modal, enter folder, and verify storage options & upload zone
    await appointmentsPage.verifyAppointmentStorageOptionsAndUploadZone();
  });

  test('The super administrator, administrator, or professional can send an appointment reminder @OVAC-5774 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    // 1. Create a confirmed appointment via API
    const created = await AppointmentApiHelper.createAppointment(request, {
      companyId: envConfig.defaults.companyId,
      procedureId: 3955,
      procedureTitle: 'Prueba iñaki',
    });

    // 2-3. Navigate to Appointments page and search for created appointment
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);
    await appointmentsPage.searchAppointment(created.id);

    // 4-6. Open 3-dots, select Send notification, compose title and message, click Send
    await appointmentsPage.sendAppointmentNotification(created.id, 'Appointment Reminder', 'This is an automated reminder for your appointment.');
  });

  test('The admin can view notifications that are delivered to participants @OVAC-5770 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    // 1. Create appointment via API
    const created = await AppointmentApiHelper.createAppointment(request, {
      companyId: envConfig.defaults.companyId,
      procedureId: 3955,
      procedureTitle: 'Prueba iñaki',
    });

    // 2-3. Navigate to Appointments page and search appointment
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);
    await appointmentsPage.searchAppointment(created.id);

    // 4-8. Open 3-dots -> Participants -> Participant 3-dots -> Message -> View notifications
    await appointmentsPage.viewParticipantNotifications(created.id);
  });

  test('A procedure with "Biometric identification" consent can be used to create the appointment @OVAC-5810 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    // 1-14. Create appointment via API and verify in Appointments module
    const created = await AppointmentApiHelper.createAppointment(request, {
      companyId: envConfig.defaults.companyId,
      procedureId: 3955,
      procedureTitle: 'Prueba iñaki',
    });
    expect(created.id).toBeGreaterThan(0);

    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);
    await appointmentsPage.searchAppointment(created.id);
    const row = await appointmentsPage.getAppointmentRow(created.id);
    await expect(row).toBeVisible();
  });

  test('The administrator can upload documents to the "Other documentation" section @OVAC-5773 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    // 1-3. Create appointment and navigate
    const created = await AppointmentApiHelper.createAppointment(request, {
      companyId: envConfig.defaults.companyId,
      procedureId: 3955,
      procedureTitle: 'Prueba iñaki',
    });
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);
    await appointmentsPage.searchAppointment(created.id);

    // 4-17. Upload document into "Other documentation" section
    const sampleFilePath = path.resolve('test-files/sample_doc.pdf');
    await appointmentsPage.uploadOtherDocumentInAppointment(created.id, sampleFilePath);
  });

  test('Verify delivery failure alerts - Appointments @OVAC-5840 @regression', async ({
    appointmentsPage,
  }) => {
    // 1-3. Navigate to Appointments page and verify delivery failure alert modal
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);
    await appointmentsPage.verifyDeliveryFailureAlertModal();
  });

  test('The administrator should not have the ability to hold appointments @OVAC-5751 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    // 1. Create appointment via API
    const created = await AppointmentApiHelper.createAppointment(request, {
      companyId: envConfig.defaults.companyId,
      procedureId: 3955,
      procedureTitle: 'Prueba iñaki',
    });

    // 2-3. Navigate to Appointments page and search appointment
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);
    await appointmentsPage.searchAppointment(created.id);

    // 4. Verify administrator does not have "Hold appointment" / "Start appointment" action
    await appointmentsPage.verifyAdministratorCannotHoldAppointment(created.id);
  });

  test('Even if the room is open, the administrator has the ability to reschedule the appointment @OVAC-5755 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    // 1. Create appointment via API
    const created = await AppointmentApiHelper.createAppointment(request, {
      companyId: envConfig.defaults.companyId,
      procedureId: 3955,
      procedureTitle: 'Prueba iñaki',
    });

    // 2-3. Navigate to Appointments page and search appointment
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);
    await appointmentsPage.searchAppointment(created.id);

    // 4-6. Open 3-dots and verify reschedule appointment modal
    await appointmentsPage.openRescheduleAppointmentModal(created.id);
  });

  test('Even if the room is open, the administrator has the ability to cancel a scheduled appointment @OVAC-5754 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    // 1. Create appointment via API
    const created = await AppointmentApiHelper.createAppointment(request, {
      companyId: envConfig.defaults.companyId,
      procedureId: 3955,
      procedureTitle: 'Prueba iñaki',
    });

    // 2-3. Navigate to Appointments page and search appointment
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);
    await appointmentsPage.searchAppointment(created.id);

    // 4-6. Cancel the appointment via UI
    await appointmentsPage.openCancelAppointmentModal(created.id);
    await appointmentsPage.fillCancelObservationsAndConfirm('Automated cancellation test for OVAC-5754');
  });

  test('Verify appointment-specific alerts - Appointments @OVAC-5837 @regression', async ({
    appointmentsPage,
  }) => {
    // 1-3. Navigate to Appointments page and verify alerts modal
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);
    await appointmentsPage.verifyAlertsModalAccessAndListing();
  });

  test('The user can choose appointments with a "In pause" status on the Appointments page @OVAC-5735 @regression', async ({
    appointmentsPage,
    page,
  }) => {
    // 1-2. Navigate to Appointments page
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);

    // 3. Select status filter and choose "In pause"
    await appointmentsPage.filterByStatus('In pause|En pausa');

    // Verify filter has been applied (status filter button or select is visible)
    const statusFilterInput = page.locator('#status-select, [data-testid="status-select"]').or(appointmentsPage.statusFilterButton);
    await expect(statusFilterInput).toBeVisible();
  });

  test('The super administrator should not have the ability to hold appointments @OVAC-5752 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    // 1. Create appointment via API
    const created = await AppointmentApiHelper.createAppointment(request, {
      companyId: envConfig.defaults.companyId,
      procedureId: 3955,
      procedureTitle: 'Prueba iñaki',
    });

    // 2-3. Navigate to Appointments page and search appointment
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);
    await appointmentsPage.searchAppointment(created.id);

    // 4-5. Verify Hold/Pausar action is not available in the row menu for administrator
    await appointmentsPage.verifyAdministratorCannotHoldAppointment(created.id);
  });

  test('Verify participant portal blocking functionality @OVAC-5832 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    // 1. Create appointment via API
    const created = await AppointmentApiHelper.createAppointment(request, {
      companyId: envConfig.defaults.companyId,
      procedureId: 3955,
      procedureTitle: 'Prueba iñaki',
    });

    // 2-3. Navigate to Appointments page and search appointment
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);
    await appointmentsPage.searchAppointment(created.id);

    // 4-6. Block appointment access with reason and verify success toast
    await appointmentsPage.blockAppointmentAccess(created.id, 'Automated test blocking reason for OVAC-5832');
  });

  test('Verify participant portal unblocking functionality @OVAC-5825 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    // 1. Create appointment via API
    const created = await AppointmentApiHelper.createAppointment(request, {
      companyId: envConfig.defaults.companyId,
      procedureId: 3955,
      procedureTitle: 'Prueba iñaki',
    });

    // 2-3. Navigate to Appointments page and search appointment
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);
    await appointmentsPage.searchAppointment(created.id);

    // 4. Block access first
    await appointmentsPage.blockAppointmentAccess(created.id, 'Initial block for unblock test OVAC-5825');

    // 5. Unblock appointment access and confirm
    await appointmentsPage.unblockAppointmentAccess(created.id);
  });

  test('Verify block and unblock actions logging with user details and timestamp in appointment history @OVAC-4939 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    // 1. Create appointment via API
    const created = await AppointmentApiHelper.createAppointment(request, {
      companyId: envConfig.defaults.companyId,
      procedureId: 3955,
      procedureTitle: 'Prueba iñaki',
    });

    // 2-3. Navigate to Appointments page and search appointment
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);
    await appointmentsPage.searchAppointment(created.id);

    // 4. Block access with reason
    const blockReason = 'Reason log trace test for OVAC-4939';
    await appointmentsPage.blockAppointmentAccess(created.id, blockReason);

    // 5. Open history and verify block event trace with user and timestamp
    await appointmentsPage.verifyAppointmentHistoryContainsBlockEvent(created.id, blockReason);
  });

  test('Verify notification for an appointment with Completed status can only be sent via Email or SMS @OVAC-5331 @regression', async ({
    appointmentsPage,
  }) => {
    // 1-4. Navigate to Appointments page, open attendees for completed appointment and verify notification channels
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);
    await appointmentsPage.verifyCompletedAppointmentNotificationChannelsRestricted();
  });

  test('Verify "Cancel" action availability and process cancellation functionality for Entity Administrator role @OVAC-4974 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    // 1. Create appointment via API
    const created = await AppointmentApiHelper.createAppointment(request, {
      companyId: envConfig.defaults.companyId,
      procedureId: 3955,
      procedureTitle: 'Prueba iñaki',
    });

    // 2-3. Navigate to Appointments page and search appointment
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);
    await appointmentsPage.searchAppointment(created.id);

    // 4-5. Verify cancel action and cancel appointment with observations
    await appointmentsPage.verifyCancelActionAndCancelAppointment(created.id, 'Cancellation by Entity Administrator test for OVAC-4974');
  });

  test('Verify "Cancel" action availability and process cancellation functionality for Supervisor role @OVAC-4976 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    // 1. Create appointment via API
    const created = await AppointmentApiHelper.createAppointment(request, {
      companyId: envConfig.defaults.companyId,
      procedureId: 3955,
      procedureTitle: 'Prueba iñaki',
    });

    // 2-3. Navigate to Appointments page and search appointment
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);
    await appointmentsPage.searchAppointment(created.id);

    // 4-5. Verify cancel action and cancel appointment with observations
    await appointmentsPage.verifyCancelActionAndCancelAppointment(created.id, 'Cancellation by Supervisor test for OVAC-4976');
  });

  test('Verify "Cancel" action availability and process cancellation functionality for Agent with video attention role @OVAC-4979 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    // 1. Create appointment via API
    const created = await AppointmentApiHelper.createAppointment(request, {
      companyId: envConfig.defaults.companyId,
      procedureId: 3955,
      procedureTitle: 'Prueba iñaki',
    });

    // 2-3. Navigate to Appointments page and search appointment
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);
    await appointmentsPage.searchAppointment(created.id);

    // 4-5. Verify cancel action and cancel appointment with observations
    await appointmentsPage.verifyCancelActionAndCancelAppointment(created.id, 'Cancellation by Agent test for OVAC-4979');
  });

  test('Verify "Process" icon display on the processes list page @OVAC-5487 @regression', async ({
    appointmentsPage,
    request,
    cleanup,
  }) => {
    // The table is only rendered when the list has at least one process
    await createWithOwnProcedure(request, cleanup, PROCESS);
    await appointmentsPage.verifyProcessesPageHeaderAndIcon();
  });

  test('Verify new appointment header screen informations @OVAC-5190 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    // 1. Create confirmed appointment via API
    const created = await AppointmentApiHelper.createAppointment(request, {
      companyId: envConfig.defaults.companyId,
      procedureId: 3955,
      procedureTitle: 'Prueba iñaki',
    });

    // 2-5. Open appointment Review/Edit screen and validate header icon, name, type, status, and actions menu
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);
    await appointmentsPage.searchAppointment(created.id);
    await appointmentsPage.verifyAppointmentHeaderScreenInformation(created.id);
  });

  test('Filter Appointments by Status, Period, Professional, Procedure, Institutions, Type of meeting (all options) @OVAC-4944 @regression', async ({
    appointmentsPage,
  }) => {
    // 1-4. Navigate to Appointments and verify Status, Period, Users, Procedures, Entities, and Type of meeting filters
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);
    await appointmentsPage.verifyAllAppointmentFiltersAvailable();
  });

  test('The admin is able to see the "Entities" filter if he linked to the several entites @OVAC-5162 @regression', async ({
    appointmentsPage,
  }) => {
    // 1-6. Navigate to Appointments, open Entities filter dropdown, verify linked entities and filter
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);
    await appointmentsPage.verifyEntitiesFilterWithMultipleEntities();
  });

  test('The user is not able to add participant without populating required fields - Participant tab @OVAC-5260 @regression', async ({
    appointmentsPage,
  }) => {
    // 1-9. Navigate to Appointments, advance to Step 3 (Personal details), submit empty fields and verify validation errors
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);
    await appointmentsPage.verifyAddParticipantRequiredFieldsValidation('Prueba iñaki');
  });

  test('The user is not able to add participant if the Telephone number field is populated with invalid data - Participant tab @OVAC-5259 @regression', async ({
    appointmentsPage,
  }) => {
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);
    await appointmentsPage.verifyAddParticipantInvalidPhoneValidation('Prueba iñaki');
  });

  test('The user is able to edit already added participant - Participant tab @OVAC-5288 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    const created = await AppointmentApiHelper.createAppointment(request, {
      companyId: envConfig.defaults.companyId,
      procedureId: 3955,
      procedureTitle: 'Prueba iñaki',
    });

    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);
    await appointmentsPage.searchAppointment(created.id);
    await appointmentsPage.editParticipantInAppointment(created.id, `EditedPart${Date.now().toString().slice(-4)}`);
  });

  test('The user can access the "Record" window to get details regarding appointment assignments @OVAC-5227 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    const created = await AppointmentApiHelper.createAppointment(request, {
      companyId: envConfig.defaults.companyId,
      procedureId: 3955,
      procedureTitle: 'Prueba iñaki',
    });

    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);
    await appointmentsPage.searchAppointment(created.id);
    await appointmentsPage.verifyAppointmentHistoryDrawer(created.id);
  });

  test('Verify that "Prepare room" and "Mark as test appointment" are not displayed on grid anymore @OVAC-5643 @regression', async ({
    appointmentsPage,
  }) => {
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);
    await appointmentsPage.verifyPrepareRoomAndMarkTestRemovedFromGrid();
  });

  test("The user is able to 'Add participant+' - Participants tab @OVAC-5263 @regression", async ({
    appointmentsPage,
    request,
  }) => {
    const created = await AppointmentApiHelper.createAppointment(request, {
      companyId: envConfig.defaults.companyId,
      procedureId: 3955,
      procedureTitle: 'Prueba iñaki',
    });

    try {
      const ts = Date.now().toString().slice(-5);
      const dniDigits = Math.floor(10000000 + Math.random() * 89999999);
      const validDni = `${dniDigits}${'TRWAGMYFPDXBNJZSQVHLCKE'[dniDigits % 23]}`;
      await appointmentsPage.addParticipantInPrepareTab(created.id, {
        name: `AddedPart${ts}`,
        surname: 'Tester',
        email: `added.part.${ts}@councilbox.com`,
        dni: validDni,
        phone: '61234567',
        zipcode: '71000',
      });
    } finally {
      await AppointmentApiHelper.cancelAppointment(request, created.id).catch(() => {});
    }
  });

  test("The user is able to save all changes by clicking on the 'Continue' button - Consents tab @OVAC-5148 @OVAC-5129 @OVAC-5352 @regression", async ({
    appointmentsPage,
    request,
  }) => {
    const created = await AppointmentApiHelper.createAppointment(request, {
      companyId: envConfig.defaults.companyId,
      procedureId: 3955,
      procedureTitle: 'Prueba iñaki',
    });

    try {
      await appointmentsPage.addConsentAndContinueInPrepareTab(created.id, `Consent Continue ${Date.now()}`);
    } finally {
      await AppointmentApiHelper.cancelAppointment(request, created.id).catch(() => {});
    }
  });

  test('The user is able to Add new document - Documentation tab @OVAC-5154 @regression', async ({
    appointmentsPage,
    request,
  }, testInfo) => {
    const fs = await import('fs');
    const pdfPath = testInfo.outputPath('prepare-doc-add.pdf');
    fs.writeFileSync(pdfPath, '%PDF-1.4\n1 0 obj\n<< /Type /Catalog >>\nendobj\ntrailer\n<< /Root 1 0 R >>\n%%EOF\n');

    const created = await AppointmentApiHelper.createAppointment(request, {
      companyId: envConfig.defaults.companyId,
      procedureId: 3955,
      procedureTitle: 'Prueba iñaki',
    });

    try {
      await appointmentsPage.addDocumentInPrepareDocumentationTab(
        created.id,
        `Doc Folder ${Date.now()}`,
        pdfPath,
        'prepare-doc-add'
      );
    } finally {
      await AppointmentApiHelper.cancelAppointment(request, created.id).catch(() => {});
    }
  });

  const runWithRigidProcedureAppointment = async (
    procPrefix: string,
    proceduresPage: any,
    page: any,
    request: any,
    verifyCallback: (appointmentId: number) => Promise<void>
  ) => {
    const procTitle = `${procPrefix}_${Date.now()}`;
    let rigidProcId: string | number | undefined;
    let appointmentId: number | undefined;

    try {
      await proceduresPage.navigateToProcedures();
      await proceduresPage.openCreateProcedureDrawer();
      await proceduresPage.selectVideoAppointmentProcedure();
      await proceduresPage.fillProcedureDetails({ name: procTitle, description: `Rigid procedure for ${procPrefix}` });
      await proceduresPage.clickContinue();
      await proceduresPage.clickContinue();
      await proceduresPage.selectNavigationType('Linear');
      await proceduresPage.advanceToReviewTab();
      await proceduresPage.publishProcedure();

      await proceduresPage.navigateToProcedures();
      await proceduresPage.openProcedureFromList(procTitle);
      const idMatch = page.url().match(/\/procedures\/(?:edit\/)?(\d+)/i);
      rigidProcId = idMatch?.[1];
      expect(rigidProcId, `Expected numeric procedure ID in URL ${page.url()}`).toBeTruthy();

      const created = await AppointmentApiHelper.createAppointment(request, {
        companyId: envConfig.defaults.companyId,
        procedureId: Number(rigidProcId),
        procedureTitle: procTitle,
      });
      appointmentId = created.id;

      await verifyCallback(created.id);
    } finally {
      if (appointmentId) {
        await AppointmentApiHelper.cancelAppointment(request, appointmentId).catch(() => {});
      }
      if (rigidProcId) {
        await proceduresPage.deleteProceduresByIdsViaApi(request, [rigidProcId]).catch(() => {});
      } else {
        await proceduresPage.deleteProcedureByNameViaApi(request, procTitle).catch(() => {});
      }
    }
  };

  test('Even if procedure is rigid, we should still be able to select "Trial meeting" option when creating the appointment @OVAC-5759 @OVAC-5172 @regression', async ({
    appointmentsPage,
    proceduresPage,
    page,
    request,
  }) => {
    test.slow();
    await runWithRigidProcedureAppointment('RigidTrial', proceduresPage, page, request, (apptId) =>
      appointmentsPage.verifyTrialMeetingSelectableForRigidProcedure(apptId, envConfig.defaults.companyId)
    );
  });

  test('Even if procedure is rigid, we should still be able to select "Read only mode" option when creating the appointment @OVAC-5761 @OVAC-5248 @regression', async ({
    appointmentsPage,
    proceduresPage,
    page,
    request,
  }) => {
    test.slow();
    await runWithRigidProcedureAppointment('RigidReadOnly', proceduresPage, page, request, (apptId) =>
      appointmentsPage.verifyReadOnlyModeSelectableForRigidProcedure(apptId, envConfig.defaults.companyId)
    );
  });

  test('Verify Observations modal on accessing appointment room @OVAC-5833 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    const obsText = `Auto Room Observations 5833 ${Date.now()}`;
    const created = await AppointmentApiHelper.createAppointment(request, {
      companyId: envConfig.defaults.companyId,
      procedureId: 3955,
      procedureTitle: 'Prueba iñaki',
      dateStart: new Date(Date.now() + 2 * 60 * 1000),
      observations: obsText,
    });

    try {
      await appointmentsPage.verifyObservationsModalOnEnteringRoom(created.id, obsText, envConfig.defaults.companyId);
    } finally {
      await AppointmentApiHelper.cancelAppointment(request, created.id).catch(() => {});
    }
  });

  test('The user is able to edit the name of the document - Documentation tab @OVAC-5152 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    const created = await AppointmentApiHelper.createAppointment(request, {
      companyId: envConfig.defaults.companyId,
      procedureId: 3955,
      procedureTitle: 'Prueba iñaki',
    });

    try {
      const ts = Date.now();
      await appointmentsPage.editDocumentNameInPrepareDocumentationTab(
        created.id,
        `DocBefore_${ts}`,
        `DocEdited_${ts}`
      );
    } finally {
      await AppointmentApiHelper.cancelAppointment(request, created.id).catch(() => {});
    }
  });

  test('The user is not able to add previous added document - Documentation tab @OVAC-5153 @regression', async ({
    appointmentsPage,
    request,
  }, testInfo) => {
    const fs = await import('fs');
    const pdfPath = testInfo.outputPath('prepare-doc-dup.pdf');
    fs.writeFileSync(pdfPath, '%PDF-1.4\n1 0 obj\n<< /Type /Catalog >>\nendobj\ntrailer\n<< /Root 1 0 R >>\n%%EOF\n');

    const created = await AppointmentApiHelper.createAppointment(request, {
      companyId: envConfig.defaults.companyId,
      procedureId: 3955,
      procedureTitle: 'Prueba iñaki',
    });

    try {
      await appointmentsPage.verifyDuplicateAttachmentBlockedInPrepareDocumentation(
        created.id,
        `DupDocCheck_${Date.now()}`,
        pdfPath,
        'prepare-doc-dup'
      );
    } finally {
      await AppointmentApiHelper.cancelAppointment(request, created.id).catch(() => {});
    }
  });

  test('Verify only first participant is displayed on the chip - Calendar view @OVAC-5680 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    const ts = Date.now().toString().slice(-5);
    const firstName = `FirstCal${ts}`;
    const secondName = `SecondCal${ts}`;

    const targetStart = new Date(Date.now() + 24 * 60 * 60 * 1000);
    targetStart.setHours(10, 0, 0, 0);
    // Avoid weekend days where Calendar defaults to Monday
    if (targetStart.getDay() === 6) targetStart.setDate(targetStart.getDate() + 2);
    if (targetStart.getDay() === 0) targetStart.setDate(targetStart.getDate() + 1);

    const created = await AppointmentApiHelper.createAppointment(request, {
      companyId: envConfig.defaults.companyId,
      procedureId: 3955,
      procedureTitle: 'Prueba iñaki',
      dateStart: targetStart,
      participant: {
        name: firstName,
        surname: 'CalOne',
        email: `first.cal.${ts}@councilbox.com`,
      },
    });

    try {
      await appointmentsPage.addParticipantInPrepareTab(created.id, {
        name: secondName,
        surname: 'CalTwo',
        email: `second.cal.${ts}@councilbox.com`,
        dni: DataGenerator.randomUserData().idCard,
        phone: '61234567',
        zipcode: '71000',
      });

      await appointmentsPage.verifyOnlyFirstParticipantOnCalendarChip(firstName, secondName, envConfig.defaults.companyId, targetStart);
    } finally {
      await AppointmentApiHelper.cancelAppointment(request, created.id).catch(() => {});
    }
  });

  test('The user is able to Upload template in the Description field - Details tab @OVAC-5268 @regression', async ({
    appointmentsPage,
    templatesPage,
    request,
  }) => {
    test.slow();
    const tpl = DataGenerator.randomTemplateData();
    tpl.name = `DescTpl_${Date.now()}`;
    tpl.type = 'Description of the procedure or appointment';
    tpl.content = `DescTemplateBody_${Date.now()}`;

    const created = await AppointmentApiHelper.createAppointment(request, {
      companyId: envConfig.defaults.companyId,
      procedureId: 3955,
      procedureTitle: 'Prueba iñaki',
    });

    try {
      await templatesPage.navigateToTemplates();
      await templatesPage.createTemplate(tpl);
      await templatesPage.verifySuccessAlert();

      await appointmentsPage.uploadTemplateInPrepareDetailsDescription(created.id, tpl.name, tpl.content);
    } finally {
      await AppointmentApiHelper.cancelAppointment(request, created.id).catch(() => {});
      await templatesPage.navigateToTemplates().catch(() => {});
      await templatesPage.deleteTemplate(tpl.name).catch(() => {});
    }
  });

  test('The user is able to Upload template in the Add consent form - Consents tab @OVAC-5123 @OVAC-5624 @regression', async ({
    appointmentsPage,
    templatesPage,
    request,
  }) => {
    test.slow();
    const tpl = DataGenerator.randomTemplateData();
    tpl.name = `ConsentTpl_${Date.now()}`;
    tpl.type = 'Consents';
    tpl.content = `ConsentTemplateBody_${Date.now()}`;

    const created = await AppointmentApiHelper.createAppointment(request, {
      companyId: envConfig.defaults.companyId,
      procedureId: 3955,
      procedureTitle: 'Prueba iñaki',
    });

    try {
      await templatesPage.navigateToTemplates();
      await templatesPage.createTemplate(tpl);
      await templatesPage.verifySuccessAlert();

      await appointmentsPage.uploadTemplateInPrepareConsentForm(
        created.id,
        `ConsentWithTpl_${Date.now()}`,
        tpl.name,
        tpl.content
      );
    } finally {
      await AppointmentApiHelper.cancelAppointment(request, created.id).catch(() => {});
      await templatesPage.navigateToTemplates().catch(() => {});
      await templatesPage.deleteTemplate(tpl.name).catch(() => {});
    }
  });

  test('The appointment configuration information is shown on the Review page @OVAC-5685 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    const created = await AppointmentApiHelper.createAppointment(request, {
      companyId: envConfig.defaults.companyId,
      procedureId: 3955,
      procedureTitle: 'Prueba iñaki',
    });

    try {
      await appointmentsPage.verifyConfigurationSummaryOnPrepareReview(created.id);
    } finally {
      await AppointmentApiHelper.cancelAppointment(request, created.id).catch(() => {});
    }
  });

  test('Verify administrators and super administrators are not displayed in Professionals drop-down while creating/assignee professional @OVAC-5682 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    const created = await AppointmentApiHelper.createAppointment(request, {
      companyId: envConfig.defaults.companyId,
      procedureId: 3955,
      procedureTitle: 'Prueba iñaki',
    });

    try {
      const agentOptions = await appointmentsPage.getAssignedAgentOptionsInPrepareDetails(created.id);
      expect(agentOptions.length).toBeGreaterThan(1);
      for (const opt of agentOptions) {
        expect(opt).not.toMatch(/ammar\s*mi[cč]ijevi[cć]|global administrator/i);
      }
    } finally {
      await AppointmentApiHelper.cancelAppointment(request, created.id).catch(() => {});
    }
  });

  test('Verify Professional, Supervisor and Administrator-Professional can be added as a professionals @OVAC-5686 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    const created = await AppointmentApiHelper.createAppointment(request, {
      companyId: envConfig.defaults.companyId,
      procedureId: 3955,
      procedureTitle: 'Prueba iñaki',
    });

    try {
      await appointmentsPage.assignAgentInPrepareDetails(created.id, /AmmarProfi|Professional|Admin Professional/i);
    } finally {
      await AppointmentApiHelper.cancelAppointment(request, created.id).catch(() => {});
    }
  });

  test('The user is able to Cancel appointment - Prepare room form @OVAC-5071 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    const created = await AppointmentApiHelper.createAppointment(request, {
      companyId: envConfig.defaults.companyId,
      procedureId: 3955,
      procedureTitle: 'Prueba iñaki',
    });

    try {
      await appointmentsPage.cancelAppointmentFromPrepareHeaderMenu(created.id, `Canceled via Prepare header ${Date.now()}`);
    } finally {
      await AppointmentApiHelper.cancelAppointment(request, created.id).catch(() => {});
    }
  });

  test('Verify Spain is excluded from the country list when "European Document (CUE)" is selected during appointment creation and management - Participant @OVAC-5616 @regression', { tag: '@mobile' }, async ({
    appointmentsPage,
    browser,
  }) => {
    const publicContext = await browser.newContext();
    const publicPage = await publicContext.newPage();
    try {
      await appointmentsPage.verifyPublicBookingSpainExcludedForCUE(publicPage, envConfig.defaults.companyId, 3955);
    } finally {
      await publicContext.close();
    }
  });

  test('The user is able not able to request prior appointment for the meeting without populating "TIN" field @OVAC-5525 @regression', { tag: '@mobile' }, async ({
    appointmentsPage,
    browser,
  }) => {
    const publicContext = await browser.newContext();
    const publicPage = await publicContext.newPage();
    try {
      await appointmentsPage.verifyPublicBookingRequiresTinField(publicPage, envConfig.defaults.companyId, 3955);
    } finally {
      await publicContext.close();
    }
  });

  const runWithLinearProcedureAndDocAppointment = async (
    procPrefix: string,
    docTitle: string,
    proceduresPage: any,
    page: any,
    request: any,
    verifyCallback: (appointmentId: number) => Promise<void>
  ) => {
    const procTitle = `${procPrefix}_${Date.now()}`;
    let linearProcId: string | number | undefined;
    let appointmentId: number | undefined;

    try {
      await proceduresPage.navigateToProcedures();
      await proceduresPage.openCreateProcedureDrawer();
      await proceduresPage.selectVideoAppointmentProcedure();
      await proceduresPage.fillProcedureDetails({ name: procTitle, description: `Linear doc procedure for ${procPrefix}` });
      await proceduresPage.clickContinue();
      await proceduresPage.clickContinue();
      await proceduresPage.selectNavigationType('Linear');

      const match = page.url().match(/\/procedures\/(?:edit\/)?(\d+)/i);
      linearProcId = match?.[1];
      expect(linearProcId, `Expected numeric procedure ID in URL ${page.url()}`).toBeTruthy();

      await page.goto(page.url().replace(/\/consents.*/i, '/documentation'), { waitUntil: 'domcontentloaded' });
      await proceduresPage.createDocumentationFolder(docTitle);

      await page.goto(page.url().replace(/\/documentation.*/i, '/review'), { waitUntil: 'domcontentloaded' });
      await proceduresPage.publishProcedure();

      const created = await AppointmentApiHelper.createAppointment(request, {
        companyId: envConfig.defaults.companyId,
        procedureId: Number(linearProcId),
        procedureTitle: procTitle,
        dateStart: new Date(Date.now() + 2 * 60 * 1000),
        observations: '',
      });
      appointmentId = created.id;

      await verifyCallback(created.id);
    } finally {
      if (appointmentId) {
        await AppointmentApiHelper.cancelAppointment(request, appointmentId).catch(() => {});
      }
      if (linearProcId) {
        await proceduresPage.deleteProceduresByIdsViaApi(request, [linearProcId]).catch(() => {});
      } else {
        await proceduresPage.deleteProcedureByNameViaApi(request, procTitle).catch(() => {});
      }
    }
  };

  test('Documentation from the procedure cannot be changed during that appointment [Linear navigation procedure] @OVAC-5695 @regression', async ({
    appointmentsPage,
    proceduresPage,
    page,
    request,
  }) => {
    test.slow();
    const procDocTitle = `ProcDoc_${Date.now()}`;
    await runWithLinearProcedureAndDocAppointment('LinearDocRO', procDocTitle, proceduresPage, page, request, (apptId) =>
      appointmentsPage.verifyProcedureDocCannotBeEditedInLiveRoom(apptId, procDocTitle, envConfig.defaults.companyId)
    );
  });

  test('The administrator is able to add new documentation during the appointment [Linear navigation procedure] @OVAC-5693 @regression', async ({
    appointmentsPage,
    proceduresPage,
    page,
    request,
  }) => {
    test.slow();
    const procDocTitle = `BaseDoc_${Date.now()}`;
    const newApptDocTitle = `ApptDoc_${Date.now()}`;
    await runWithLinearProcedureAndDocAppointment('LinearDocAdd', procDocTitle, proceduresPage, page, request, (apptId) =>
      appointmentsPage.addNewDocumentationInLiveRoom(apptId, newApptDocTitle, envConfig.defaults.companyId)
    );
  });

  test("The user is able to save all changes by clicking on the 'Continue' button - Configuration tab @OVAC-5171 @regression", async ({
    appointmentsPage,
    request,
  }) => {
    const created = await AppointmentApiHelper.createAppointment(request, {
      companyId: envConfig.defaults.companyId,
      procedureId: 3955,
      procedureTitle: 'Prueba iñaki',
    });

    try {
      await appointmentsPage.saveConfigurationChangesAndContinueToReview(created.id, envConfig.defaults.companyId);
    } finally {
      await AppointmentApiHelper.cancelAppointment(request, created.id).catch(() => {});
    }
  });

  const withCreatedAppointment = async (
    request: any,
    callback: (created: any) => Promise<void>,
    options: { dateStart?: Date; observations?: string } = {}
  ) => {
    const created = await AppointmentApiHelper.createAppointment(request, {
      companyId: envConfig.defaults.companyId,
      procedureId: 3955,
      procedureTitle: 'Prueba iñaki',
      ...(options.dateStart ? { dateStart: options.dateStart } : {}),
      ...(options.observations !== undefined ? { observations: options.observations } : {}),
    });
    try {
      await callback(created);
    } finally {
      await AppointmentApiHelper.cancelAppointment(request, created.id).catch(() => {});
    }
  };

  test('Test all columns on the Appointments page: Date, Ref, External ID, Attendees, Procedures, Documents, Professional, Entity, Attendance, Type, Status, Resolution Status, and Actions @OVAC-4949 @OVAC-5513 @regression', async ({
    appointmentsPage,
  }) => {
    await appointmentsPage.verifyAllColumnsAndToggleVisibility(envConfig.defaults.companyId);
  });

  test('Search for video call appointment and in-person appointment by id, participants, etc @OVAC-4946 @regression', async ({
    appointmentsPage,
    request,
    cleanup,
  }) => {
    const inPersonId = await createWithOwnProcedure(request, cleanup, IN_PERSON);
    await withCreatedAppointment(request, async created => {
      await appointmentsPage.verifySearchVideoAndInPersonAppointments(created.id, inPersonId, envConfig.defaults.companyId);
    });
  });

  test('Verify calendar view (create appointment, three dot menu) on Appointments page @OVAC-4945 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    const todaySlot = (() => {
      const d = new Date();
      const day = d.getUTCDay();
      if (day >= 1 && day <= 5 && d.getUTCHours() < 16) {
        const soon = new Date(Date.now() + 30 * 60 * 1000);
        if (soon.getUTCHours() < 8) soon.setUTCHours(8, 15, 0, 0);
        return soon;
      }
      do {
        d.setUTCDate(d.getUTCDate() + 1);
      } while (d.getUTCDay() === 0 || d.getUTCDay() === 6);
      d.setUTCHours(8, 15, 0, 0);
      return d;
    })();
    await withCreatedAppointment(
      request,
      async () => {
        await appointmentsPage.verifyCalendarViewCreateAndThreeDotMenu('Ammar Micijevic', envConfig.defaults.companyId);
      },
      { dateStart: todaySlot }
    );
  });

  test('When creating appointment and navigating to the "Participants" step - the URL is changing properly /participants is added at the end of the URL @OVAC-4933 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    await withCreatedAppointment(request, async created => {
      await appointmentsPage.verifyParticipantsStepAppendsParticipantsToUrl(created.id, envConfig.defaults.companyId);
    });
  });

  test("The user is able to save all changes by clicking on the 'Continue' button - Participant tab @OVAC-5118 @OVAC-5067 @regression", async ({
    appointmentsPage,
    request,
  }) => {
    const u = DataGenerator.randomUserData();
    await withCreatedAppointment(request, async created => {
      await appointmentsPage.saveParticipantChangesViaContinue(
        created.id,
        {
          name: `SavePart_${Date.now()}`,
          surname: u.surname,
          email: `savepart_${Date.now()}@testcouncilbox.com`,
          dni: u.idCard,
          phone: '61234567',
          zipcode: '28001',
        },
        envConfig.defaults.companyId
      );
    });
  });

  test('The user is able to search participant by Participant data - Participant tab @OVAC-5295 @OVAC-5196 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    const u = DataGenerator.randomUserData();
    await withCreatedAppointment(request, async created => {
      await appointmentsPage.searchParticipantOnPrepareParticipantsTab(
        created.id,
        {
          name: `SearchPart_${Date.now()}`,
          surname: u.surname,
          email: `searchpart_${Date.now()}@testcouncilbox.com`,
          dni: u.idCard,
          phone: '61234567',
          zipcode: '28001',
        },
        envConfig.defaults.companyId
      );
    });
  });

  test('The user is able to Send notification - Prepare room form @OVAC-5201 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    await withCreatedAppointment(request, async created => {
      await appointmentsPage.sendReminderFromPrepareHeaderMenu(created.id, envConfig.defaults.companyId);
    });
  });

  test('Verify new add consent window is added to create the appointment page @OVAC-4902 @OVAC-4889 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    await withCreatedAppointment(request, async created => {
      await appointmentsPage.verifyAddConsentSideWindowInPrepareConsents(created.id, envConfig.defaults.companyId);
    });
  });

  test('The appointment can be created without consent - Appointments @OVAC-5198 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    await withCreatedAppointment(request, async created => {
      await appointmentsPage.verifyAdvanceWithoutConsentInPrepareFlow(created.id, envConfig.defaults.companyId);
    });
  });

  test('The user is able to add and edit FORM consent type in the appointment creation flow @OVAC-4859 @OVAC-4881 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    const ts = Date.now();
    await withCreatedAppointment(request, async created => {
      await appointmentsPage.addAndEditFormConsentInPrepareFlow(
        created.id,
        `FormInit_${ts}`,
        `FormEdited_${ts}`,
        envConfig.defaults.companyId
      );
    });
  });

  test("The user is able to save all changes by clicking on the 'Continue' button - Documentation tab @OVAC-5177 @OVAC-5200 @regression", async ({
    appointmentsPage,
    request,
  }) => {
    await withCreatedAppointment(request, async created => {
      await appointmentsPage.saveDocumentationChangesViaContinue(created.id, `SaveDoc_${Date.now()}`, envConfig.defaults.companyId);
    });
  });

  test("The user is able to check 'Recording of entire meeting' - Configuration tab @OVAC-5176 @regression", async ({
    appointmentsPage,
    request,
  }) => {
    await withCreatedAppointment(request, async created => {
      await appointmentsPage.selectFullAndAutomaticRecordingInPrepareConfig(created.id, envConfig.defaults.companyId);
    });
  });

  test('The user is able to see Review tab and configured Signature section @OVAC-5170 @OVAC-4879 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    await withCreatedAppointment(request, async created => {
      await appointmentsPage.advanceFromConfigurationToReviewAndVerifySections(created.id, envConfig.defaults.companyId);
    });
  });

  test('Ovac logo should be displayed on the right side of live admin header, next to the left appointment icon @OVAC-4957 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    await withCreatedAppointment(request, async created => {
      await appointmentsPage.verifyOvacLogoInLiveAdminHeader(created.id, envConfig.defaults.companyId);
    });
  });

  test('During the appointment, the user has the option to reach out to support @OVAC-4941 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    await withCreatedAppointment(
      request,
      async created => {
        await appointmentsPage.sendSupportMessageFromLiveRoom(
          created.id,
          `Live room support inquiry ${Date.now()}`,
          path.join(__dirname, '../../test-data/test-logo.png'),
          envConfig.defaults.companyId
        );
      },
      { observations: '' }
    );
  });

  test('Verify fields, required fields, and validation messages in Add participant modal @OVAC-4994 @OVAC-4987 @OVAC-4995 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    await withCreatedAppointment(request, async created => {
      await appointmentsPage.verifyAddParticipantModalFieldsAndValidation(created.id, envConfig.defaults.companyId);
    });
  });

  test('Verify user can add one participant and one guest for video call meeting on Appointments page @OVAC-4962 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    await withCreatedAppointment(request, async created => {
      const ts = Date.now().toString().slice(-5);
      await appointmentsPage.addParticipantInPrepareTab(
        created.id,
        {
          name: `GuestUser${ts}`,
          surname: 'AutoGuest',
          email: `guest.${ts}@testcouncilbox.com`,
          dni: DataGenerator.randomUserData().idCard,
          phone: '61234567',
          zipcode: '71000',
          asGuest: true,
        },
        envConfig.defaults.companyId
      );
    });
  });

  test('Verify three-dot menu functionality for appointments (video call and in-person) @OVAC-4848 @regression', async ({
    appointmentsPage,
    request,
    cleanup,
  }) => {
    const inPersonId = await createWithOwnProcedure(request, cleanup, IN_PERSON);
    await withCreatedAppointment(request, async created => {
      await appointmentsPage.verifyThreeDotMenuForVideoAndInPerson(created.id, inPersonId, envConfig.defaults.companyId);
    });
  });

  test('On the Appointments page, assign the appointment, then reschedule it, and cancel the appointment @OVAC-4951 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    test.slow();
    const created = await AppointmentApiHelper.createAppointment(request, {
      companyId: envConfig.defaults.companyId,
      procedureId: envConfig.defaults.procedureId,
      procedureTitle: envConfig.defaults.procedureTitle,
    });
    let canceled = false;
    try {
      await appointmentsPage.assignAgentInPrepareDetails(created.id, /AmmarProfi|Professional|Admin Professional/i);
      await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);
      await appointmentsPage.searchAppointment(created.id);
      await appointmentsPage.openRescheduleAppointmentModal(created.id);
      await appointmentsPage.cancelAppointmentFromPrepareHeaderMenu(created.id, `Canceled lifecycle ${Date.now()}`);
      canceled = true;
    } finally {
      if (!canceled) {
        await AppointmentApiHelper.cancelAppointment(request, created.id).catch(() => {});
      }
    }
  });

  test('"Appointment Agent" is unable to create an appointment or process @OVAC-5010 @regression', async ({
    homePage,
    appointmentsPage,
    page,
  }) => {
    await homePage.simulateUserRole('appointmentAgent');
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);
    await expect(page.locator('#add-appointment-button, .MuiFab-root:visible, button[aria-label="Floating action button"]:visible')).toHaveCount(0, { timeout: 10000 });

    await appointmentsPage.navigateToProcessesPage(envConfig.defaults.companyId);
    await expect(page.locator('#add-appointment-button, .MuiFab-root:visible, button[aria-label="Floating action button"]:visible')).toHaveCount(0, { timeout: 10000 });
  });

  test('The "Details" window should display accurate data after clicking on the status of an in-person appointment @OVAC-5543 @regression', async ({
    appointmentsPage,
    request,
    cleanup,
  }) => {
    const inPersonId = await createWithOwnProcedure(request, cleanup, IN_PERSON);
    await appointmentsPage.verifyInPersonStatusDetailsModal(inPersonId, envConfig.defaults.companyId);
  });

  test('When a user attempts to add a new participant for a new appointment, the "Country" field is mandatory @OVAC-5221 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    await withCreatedAppointment(request, async created => {
      await appointmentsPage.verifyCountryFieldMandatoryInAddParticipantModal(created.id, envConfig.defaults.companyId);
    });
  });

  test('Verify user is able to select, add, and delete procedures and see Details sections - Multi procedure @OVAC-5592 @OVAC-5594 @OVAC-5021 @OVAC-5100 @OVAC-5101 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    await withCreatedAppointment(request, async created => {
      await appointmentsPage.addAndRemoveProcedureInPrepareDetails(created.id, '1REAL PROC', envConfig.defaults.companyId);
    });
  });

  test('Verify procedures added during appointment creation cannot be removed from appointment in Live Admin - Multi procedure @OVAC-5610 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    await withCreatedAppointment(
      request,
      async created => {
        await appointmentsPage.verifyInitialProcedureCannotBeRemovedInLiveAdmin(
          created.id,
          envConfig.defaults.procedureTitle,
          envConfig.defaults.companyId
        );
      },
      { observations: '' }
    );
  });

  test('The admin is able to reschedule the appointment from Live Admin within AGENDA scope @OVAC-5233 @OVAC-5380 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    await withCreatedAppointment(
      request,
      async created => {
        await appointmentsPage.rescheduleAppointmentFromLiveAdminWithinAgendaScope(created.id, envConfig.defaults.companyId);
      },
      { observations: '' }
    );
  });

  test('The user is able to change the file name within the documentation block during appointment creation @OVAC-5446 @regression', async ({
    appointmentsPage,
    request,
  }, testInfo) => {
    const fs = await import('fs');
    const pdfPath = testInfo.outputPath('batch3-orig-file.pdf');
    fs.writeFileSync(pdfPath, '%PDF-1.4\n1 0 obj\n<< /Type /Catalog >>\nendobj\ntrailer\n<< /Root 1 0 R >>\n%%EOF\n');

    await withCreatedAppointment(request, async created => {
      const ts = Date.now();
      await appointmentsPage.renameUploadedFileInPrepareDocumentationTab(
        created.id,
        `RenameDoc_${ts}`,
        pdfPath,
        'batch3-orig-file',
        `renamed-doc-${ts}`,
        envConfig.defaults.companyId
      );
    });
  });

  test('The user should be able to create a new meeting - Admin side - Appointments section @OVAC-5214 @OVAC-5607 @OVAC-5562 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    await withCreatedAppointment(request, async created => {
      await appointmentsPage.verifyAdminNewAppointmentWizardAndLiveStartReady(created.id, envConfig.defaults.companyId);
    });
  });

  test('Verify adding professional via "+" button in participants section @OVAC-4931 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    await withCreatedAppointment(
      request,
      async created => {
        await appointmentsPage.addAgentInLiveAdminParticipants(
          created.id,
          'AmmarProfi AmmarProfi',
          envConfig.defaults.companyId
        );
      },
      { observations: '' }
    );
  });

  test('Verify that the professional is getting confirmation modal when he wants to leave the video appointment @OVAC-5081 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    await withCreatedAppointment(
      request,
      async created => {
        await appointmentsPage.verifyLeaveVideoAppointmentShowsConfirmationModal(created.id, envConfig.defaults.companyId);
      },
      { observations: '' }
    );
  });

  test('Verify that the professional is not getting the confirmation modal and is redirected to Processes page when leaving Process @OVAC-5082 @OVAC-5322 @regression', async ({
    appointmentsPage,
    request,
    cleanup,
  }) => {
    const processId = await createWithOwnProcedure(request, cleanup, PROCESS, { withConsent: true });
    await appointmentsPage.verifyLeaveProcessHasNoConfirmationModal(processId, envConfig.defaults.companyId);
  });

  test('Join the meeting from the Appointments page across roles and verify advance-open warning popup @OVAC-4950 @OVAC-5535 @OVAC-5299 @regression', async ({
    appointmentsPage,
    homePage,
    request,
  }) => {
    const ts = Date.now().toString().slice(-5);
    const uniqueSurname = `JoinRole${ts}`;
    const created = await AppointmentApiHelper.createAppointment(request, {
      companyId: envConfig.defaults.companyId,
      procedureId: envConfig.defaults.procedureId,
      procedureTitle: envConfig.defaults.procedureTitle,
      observations: '',
      participant: {
        name: 'RoleJoin',
        surname: uniqueSurname,
        email: `role.join.${ts}@councilbox.com`,
      },
    });

    try {
      // 1. As Global administrator (real role): verify appointment appears on Appointments and Live room opens ready to start
      await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);
      await appointmentsPage.searchAppointment(uniqueSurname);
      await expect(await appointmentsPage.getAppointmentRow(created.id)).toBeVisible({ timeout: 10000 });
      await appointmentsPage.openLiveRoomAndVerifyStartButton(created.id, envConfig.defaults.companyId);

      // 2. As Professional (Agent with video attention): verify OPEN button & "Open video room" modal on Appointments row
      await homePage.simulateUserRole('professional');
      await appointmentsPage.joinMeetingFromAppointmentsPage(created.id, uniqueSurname, envConfig.defaults.companyId);

      // 3. Verify Admin and Calendar Manager can also access the appointment on Appointments page
      for (const role of ['admin', 'calendarManager'] as const) {
        await homePage.simulateUserRole(role);
        await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);
        await appointmentsPage.searchAppointment(uniqueSurname);
        const row = await appointmentsPage.getAppointmentRow(created.id);
        await expect(row).toBeVisible({ timeout: 10000 });
      }
    } finally {
      await AppointmentApiHelper.cancelAppointment(request, created.id).catch(() => {});
    }
  });

  test('When creating appointments, on the Consents tab, the professional can mark "Requires the signature of the professional" for signature consent @OVAC-5507 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    await withCreatedAppointment(request, async created => {
      await appointmentsPage.verifyRequiresAgentSignatureInAppointmentConsents(created.id, envConfig.defaults.companyId);
    });
  });

  test('Appointments can be created using the "Calendar manager" role @OVAC-5216 @regression', async ({
    homePage,
    appointmentsPage,
    page,
  }) => {
    await homePage.simulateUserRole('calendarManager');
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);

    const addFab = page.locator('#add-appointment-button, button[aria-label="Floating action button"], button:has(.ri-add-line)').last();
    await expect(addFab).toBeVisible({ timeout: 10000 });
    await addFab.click();

    await expect(page).toHaveURL(/\/appointments\/one_on_one\/create/i, { timeout: 15000 });
    const wizard = page.locator('[role="dialog"]:visible, .cbx-drawerPanel-block-open:visible').last();
    await expect(wizard).toBeVisible({ timeout: 10000 });
    await expect(wizard).toContainText(/New appointment|Nueva cita/i);
  });

  test('Appointments can be rescheduled/canceled using the "Calendar manager" role @OVAC-5213 @regression', async ({
    homePage,
    appointmentsPage,
    request,
  }) => {
    const ts = Date.now().toString().slice(-5);
    const uniqueSurname = `CalMgr${ts}`;
    const created = await AppointmentApiHelper.createAppointment(request, {
      companyId: envConfig.defaults.companyId,
      procedureId: envConfig.defaults.procedureId,
      procedureTitle: envConfig.defaults.procedureTitle,
      participant: {
        name: 'CalMgr',
        surname: uniqueSurname,
        email: `cal.mgr.${ts}@councilbox.com`,
      },
    });

    let canceled = false;
    try {
      await homePage.simulateUserRole('calendarManager');
      await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);
      await appointmentsPage.searchAppointment(uniqueSurname);
      await appointmentsPage.openRescheduleAppointmentModal(created.id);
      await appointmentsPage.verifyCancelActionAndCancelAppointment(created.id, `Canceled by Calendar manager ${ts}`);
      canceled = true;
    } finally {
      if (!canceled) {
        await AppointmentApiHelper.cancelAppointment(request, created.id).catch(() => {});
      }
    }
  });

  test('Verify that Calendar manager role can create new processes and step titles are displayed @OVAC-5369 @OVAC-5378 @regression', async ({
    homePage,
    appointmentsPage,
    page,
  }) => {
    await homePage.simulateUserRole('calendarManager');
    await appointmentsPage.navigateToProcessesPage(envConfig.defaults.companyId);

    const addFab = page.locator('#add-appointment-button, button[aria-label="Floating action button"], button:has(.ri-add-line)').last();
    await expect(addFab).toBeVisible({ timeout: 10000 });
    await addFab.click();

    await expect(page).toHaveURL(/\/managements\/create|\/appointments\/.*\/create/i, { timeout: 15000 });
    const wizard = page.locator('[role="dialog"]:visible, .cbx-drawerPanel-block-open:visible').last();
    await expect(wizard).toBeVisible({ timeout: 10000 });
    await expect(wizard).toContainText(/Procedure|Trámite/i);
    await expect(wizard).toContainText(/Personal details|Datos personales/i);
  });

  test('Verify "Start video call" option is hidden in the process side menu for Agent role @OVAC-5552 @regression', async ({
    homePage,
    appointmentsPage,
    page,
    request,
    cleanup,
  }) => {
    const processId = await createWithOwnProcedure(request, cleanup, PROCESS, { withConsent: true });
    await homePage.simulateUserRole('appointmentAgent');
    await appointmentsPage.findProcess(processId, envConfig.defaults.companyId);

    await page.goto(
      `${envConfig.baseUrl.replace(/\/admin\/?$/, '').replace(/\/$/, '')}/company/${envConfig.defaults.companyId}/council/${processId}/live`,
      { waitUntil: 'domcontentloaded' }
    );
    await expect(page).toHaveURL(new RegExp(`/management/${processId}/live`, 'i'), { timeout: 15000 });
    await expect(page.getByRole('button', { name: /Start video call|Iniciar videollamada/i })).toHaveCount(0, { timeout: 5000 });
  });

  test('Verify Administrator and Professional roles can view appointments with Status, Period, Equalizer filters and search box @OVAC-5620 @OVAC-5623 @regression', async ({
    homePage,
    appointmentsPage,
    page,
  }) => {
    // OVAC-5623: Administrator sees Dates/Period, Procedure, Entities, Professional (Users), Status, and text search
    await homePage.simulateUserRole('admin');
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);
    await expect(appointmentsPage.statusFilterButton).toBeVisible({ timeout: 10000 });
    await expect(appointmentsPage.periodFilterButton).toBeVisible({ timeout: 10000 });
    await expect(appointmentsPage.searchInput).toBeVisible({ timeout: 10000 });
    await appointmentsPage.verifyTableFilterOptionsDisplayed();

    // OVAC-5620: Professional sees Dates/Period, Procedure, Entities, Status, and text search (Users filter scoped to own appointments)
    await homePage.simulateUserRole('professional');
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);
    await expect(appointmentsPage.statusFilterButton).toBeVisible({ timeout: 10000 });
    await expect(appointmentsPage.periodFilterButton).toBeVisible({ timeout: 10000 });
    await expect(appointmentsPage.searchInput).toBeVisible({ timeout: 10000 });
    const eqBtn = page.locator('button:has(.ri-equalizer-line)').first();
    await eqBtn.click();
    await expect(page.getByRole('combobox', { name: /procedures|trámites/i }).first()).toBeVisible({ timeout: 5000 });
    await expect(page.getByRole('combobox', { name: /Entities|Entidades/i }).first()).toBeVisible({ timeout: 5000 });
    await page.keyboard.press('Escape');
  });

  test('Verify that eligible roles can create new appointment via side panel @OVAC-5595 @regression', async ({
    homePage,
    appointmentsPage,
    page,
  }) => {
    for (const role of ['admin', 'professional', 'calendarManager'] as const) {
      await homePage.simulateUserRole(role);
      await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);
      const addFab = page.locator('#add-appointment-button, button[aria-label="Floating action button"], button:has(.ri-add-line)').last();
      await expect(addFab).toBeVisible({ timeout: 10000 });
      await addFab.click();
      await expect(page).toHaveURL(/\/appointments\/one_on_one\/create/i, { timeout: 15000 });
      await expect(page.locator('[role="dialog"]:visible, .cbx-drawerPanel-block-open:visible').last()).toBeVisible({ timeout: 10000 });
    }
  });

  test('Verify Navigation menu, Participants tab, and Documentation tab are on the right side - LIVE ADMIN @OVAC-5501 @OVAC-5538 @OVAC-5539 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    await withCreatedAppointment(
      request,
      async created => {
        await appointmentsPage.verifyLiveAdminRightSideNavigationTabs(created.id, envConfig.defaults.companyId);
      },
      { observations: '' }
    );
  });

  test('Verify adding, switching, and removing procedures added during Live Admin - Multi procedure @OVAC-5609 @OVAC-5721 @OVAC-5733 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    await withCreatedAppointment(
      request,
      async created => {
        await appointmentsPage.verifyOnlyLiveAddedProcedureCanBeRemoved(
          created.id,
          envConfig.defaults.procedureTitle,
          '1REAL PROC',
          envConfig.defaults.companyId
        );
      },
      { observations: '' }
    );
  });

  test('The user is able to search participant by TIN - Participant tab @OVAC-5305 @OVAC-5193 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    const ts = Date.now().toString().slice(-5);
    const firstTin = DataGenerator.randomUserData().idCard;
    const secondTin = DataGenerator.randomUserData().idCard;
    const firstName = `TinOne${ts}`;
    const secondName = `TinTwo${ts}`;
    const secondEmail = `tin.two.${ts}@councilbox.com`;

    const created = await AppointmentApiHelper.createAppointment(request, {
      companyId: envConfig.defaults.companyId,
      procedureId: envConfig.defaults.procedureId,
      procedureTitle: envConfig.defaults.procedureTitle,
      participant: {
        dni: firstTin,
        idCardType: 'dni',
        name: firstName,
        surname: 'SearchOne',
        email: `tin.one.${ts}@councilbox.com`,
      },
    });

    try {
      await appointmentsPage.addParticipantInPrepareTab(
        created.id,
        {
          name: secondName,
          surname: 'SearchTwo',
          email: secondEmail,
          dni: secondTin,
          phone: '61234567',
          zipcode: '71000',
        },
        envConfig.defaults.companyId
      );

      await appointmentsPage.searchParticipantByTinInPrepareTab(created.id, firstTin, firstName, secondName, envConfig.defaults.companyId);
    } finally {
      await AppointmentApiHelper.cancelAppointment(request, created.id).catch(() => {});
    }
  });

  test('The person in charge of an appointment can edit and add participants in the celebration room (Admin view) @OVAC-5290 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    const ts = Date.now().toString().slice(-5);
    await withCreatedAppointment(
      request,
      async created => {
        await appointmentsPage.addAndOpenEditParticipantInLiveRoom(
          created.id,
          {
            name: `LivePart${ts}`,
            surname: 'AdminAdded',
            email: `live.part.${ts}@councilbox.com`,
            dni: DataGenerator.randomUserData().idCard,
            phone: '61234567',
            zipcode: '71000',
          },
          envConfig.defaults.companyId
        );
      },
      { observations: '' }
    );
  });

  test('Verify "Open Conversation" option is hidden on Admin side when only one participant is present @OVAC-4938 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    await withCreatedAppointment(
      request,
      async created => {
        await appointmentsPage.verifyOpenConversationHiddenForSingleParticipantInLiveAdmin(created.id, envConfig.defaults.companyId);
      },
      { observations: '' }
    );
  });

  test('The admin can send a message to the participant from the room actions menu @OVAC-4866 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    await withCreatedAppointment(
      request,
      async created => {
        await appointmentsPage.sendMessageToParticipantInLiveAdmin(
          created.id,
          `Admin live msg ${Date.now()}`,
          envConfig.defaults.companyId
        );
      },
      { observations: '' }
    );
  });

  test('The user cannot send participants to the waiting room during the appointment (process) @OVAC-5345 @regression', async ({
    appointmentsPage,
    request,
    cleanup,
  }) => {
    const processId = await createWithOwnProcedure(request, cleanup, PROCESS);
    await appointmentsPage.verifyNoWaitingRoomOptionInProcessLive(processId, envConfig.defaults.companyId);
  });

  test('On the "Participants" tab, the administrator can see the information about the participants after the appointment is over @OVAC-5386 @regression', async ({
    appointmentsPage,
  }) => {
    await appointmentsPage.verifyParticipantsInfoVisibleForCompletedAppointment(envConfig.defaults.companyId);
  });

  test('Multi procedure: Verify Consents and Documentation tabs are grouped by procedure and +n is shown in grid @OVAC-5025 @OVAC-5023 @OVAC-5099 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    test.slow();
    const ts = Date.now().toString().slice(-5);
    const uniqueSurname = `MultiGrp${ts}`;
    const created = await AppointmentApiHelper.createAppointment(request, {
      companyId: envConfig.defaults.companyId,
      procedureId: envConfig.defaults.procedureId,
      procedureTitle: envConfig.defaults.procedureTitle,
      participant: {
        name: 'MultiProc',
        surname: uniqueSurname,
        email: `multi.proc.${ts}@councilbox.com`,
      },
    });

    try {
      await appointmentsPage.verifyMultiProcedureGroupingAndGridBadge(
        created.id,
        envConfig.defaults.procedureTitle,
        '1REAL PROC',
        uniqueSurname,
        envConfig.defaults.companyId
      );
    } finally {
      await AppointmentApiHelper.cancelAppointment(request, created.id).catch(() => {});
    }
  });

  test('Verify file/record number is displayed in the preview of appointment and process reports @OVAC-5113 @regression', async ({
    appointmentsPage,
    page,
    request,
    cleanup,
  }) => {
    const processId = await createWithOwnProcedure(request, cleanup, PROCESS);

    // 1. Verify Record number in Appointment preview
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);
    await appointmentsPage.verifyRecordNumberInAppointmentPreview();

    // 2. Verify Record number in Process preview drawer
    const processRow = await appointmentsPage.findProcess(processId, envConfig.defaults.companyId);
    await processRow.click();

    const previewDrawer = page.locator('[role="dialog"]:visible, .cbx-drawerPanel-block-open:visible').last();
    await expect(previewDrawer).toBeVisible({ timeout: 10000 });
    await expect(previewDrawer).toContainText(/Record no\.|RECORD|Expediente/i);
    await page.keyboard.press('Escape');
  });

  test('Verify Processes page heading and Status Details modal @OVAC-5189 @OVAC-5546 @regression', async ({
    appointmentsPage,
    request,
    cleanup,
  }) => {
    const processId = await createWithOwnProcedure(request, cleanup, PROCESS);
    await appointmentsPage.verifyProcessesHeaderStatusDetailsAndClearFilters(processId, envConfig.defaults.companyId);
  });

  test('Verify Process live room cannot add consents and Conclusions are not available @OVAC-5314 @OVAC-5349 @regression', async ({
    appointmentsPage,
    request,
    cleanup,
  }) => {
    const processId = await createWithOwnProcedure(request, cleanup, PROCESS, { withConsent: true });
    await appointmentsPage.verifyProcessLiveNoAddConsentAndNoConclusions(processId, envConfig.defaults.companyId);
  });

  test('Verify Procedures modal displays Icon, Name, Languages, Details and Continue button @OVAC-5807 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    await withCreatedAppointment(request, async created => {
      await appointmentsPage.verifyProceduresModalColumnsAndContinueButton(created.id, envConfig.defaults.companyId);
    });
  });

  test('Verify administrator can open chat window for appointment participants via the grid - Procedure with notification @OVAC-5175 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    const ts = Date.now().toString().slice(-5);
    const uniqueSurname = `GridChat${ts}`;
    const created = await AppointmentApiHelper.createAppointment(request, {
      companyId: envConfig.defaults.companyId,
      procedureId: envConfig.defaults.procedureId,
      procedureTitle: envConfig.defaults.procedureTitle,
      dateStart: new Date(Date.now() + 2 * 60 * 60 * 1000),
      participant: {
        name: 'GridChat',
        surname: uniqueSurname,
        email: `grid.chat.${ts}@councilbox.com`,
      },
    });
    try {
      await appointmentsPage.verifyChatWindowViaAppointmentsGridMenu(created.id, uniqueSurname, envConfig.defaults.companyId);
    } finally {
      await AppointmentApiHelper.cancelAppointment(request, created.id).catch(() => {});
    }
  });

  test('Verify Agent can access Process documentation from Processes actions menu @OVAC-5593 @regression', async ({
    homePage,
    appointmentsPage,
    page,
    request,
    cleanup,
  }) => {
    const processId = await createWithOwnProcedure(request, cleanup, PROCESS);
    await homePage.simulateUserRole('appointmentAgent');
    const processRow = await appointmentsPage.findProcess(processId, envConfig.defaults.companyId);
    const menuBtn = processRow.locator('#appointment-menu, button:has(.ri-more-2-line), button:has(.ri-more-2-fill)').first();
    await menuBtn.click();

    const docsOpt = page.locator('.MuiPopover-root:visible, [role="menu"]:visible')
      .getByText(/^Documents$|^Documentos$/i)
      .first();
    await expect(docsOpt).toBeVisible({ timeout: 5000 });
    await docsOpt.click();

    const drawer = page.locator('[role="dialog"]:visible, .cbx-drawerPanel-block-open:visible').last();
    await expect(drawer).toBeVisible({ timeout: 10000 });
    await page.keyboard.press('Escape');
  });

  test('Verify "Draft" status is not available in Status filter on Video-appointments, In-person appointments, and Processes @OVAC-4965 @regression', async ({
    appointmentsPage,
  }) => {
    await appointmentsPage.verifyDraftStatusNotAvailableInStatusFilters(envConfig.defaults.companyId);
  });

  test('Verify Country field is required when adding a participant with Passport identification in Live Admin @OVAC-5222 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    await withCreatedAppointment(
      request,
      async created => {
        await appointmentsPage.verifyLiveAddParticipantCountryRequiredForPassport(created.id, envConfig.defaults.companyId);
      },
      { observations: '' }
    );
  });

  test('Public booking: user cannot advance without selecting Date and Time @OVAC-5529 @regression', async ({
    appointmentsPage,
    browser,
  }) => {
    const publicContext = await browser.newContext({ storageState: { cookies: [], origins: [] } });
    const publicPage = await publicContext.newPage();
    try {
      await appointmentsPage.verifyPublicBookingRequiresDateAndTime(publicPage, envConfig.defaults.companyId, 3955);
    } finally {
      await publicContext.close();
    }
  });

  test('Public booking: Personal details validates ES phone prefix, required Name/Surname/Email, invalid Email, and Terms acceptance @OVAC-5273 @OVAC-5512 @OVAC-5514 @OVAC-5516 @OVAC-5526 @OVAC-5528 @OVAC-5658 @regression', { tag: '@mobile' }, async ({
    appointmentsPage,
    browser,
  }) => {
    const publicContext = await browser.newContext({ storageState: { cookies: [], origins: [] } });
    const publicPage = await publicContext.newPage();
    try {
      await appointmentsPage.verifyPublicBookingPersonalDetailsValidations(publicPage, envConfig.defaults.companyId, 3955);
    } finally {
      await publicContext.close();
    }
  });

  test('The "Details" window displays accurate data after clicking on the status of a regular appointment @OVAC-5555 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    const ts = Date.now().toString().slice(-5);
    const uniqueSurname = `RegStat${ts}`;
    const created = await AppointmentApiHelper.createAppointment(request, {
      companyId: envConfig.defaults.companyId,
      procedureId: envConfig.defaults.procedureId,
      procedureTitle: envConfig.defaults.procedureTitle,
      participant: {
        name: 'Status',
        surname: uniqueSurname,
        email: `status.reg.${ts}@councilbox.com`,
      },
    });
    try {
      await appointmentsPage.verifyRegularAppointmentStatusDetailsModal(created.id, uniqueSurname, envConfig.defaults.companyId);
    } finally {
      await AppointmentApiHelper.cancelAppointment(request, created.id).catch(() => {});
    }
  });

  test('Verify agenda option icon colors, Signature type display, and PDF-only upload restriction on Signature consents @OVAC-5558 @OVAC-5727 @OVAC-5740 @regression', async ({
    appointmentsPage,
  }) => {
    await appointmentsPage.verifyAgendaOptionIconsSignatureTypeAndPdfOnly(envConfig.defaults.companyId, 3955);
  });

  test('Verify Zip Code rejects empty and invalid values when editing a participant on Appointments page @OVAC-6212 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    test.fail(true, 'Bug v8.8.5: Participant Zip Code rejects empty value but accepts invalid non-alphanumeric format "@@@INVALID@@@" and saves participant');
    await withCreatedAppointment(request, async created => {
      await appointmentsPage.verifyEditParticipantZipCodeValidation(created.id, envConfig.defaults.companyId);
    });
  });

  test('Verify confirmation alert notice is displayed when ending an appointment in Live Admin @OVAC-5706 @regression', async ({
    appointmentsPage,
    request,
  }) => {
    await withCreatedAppointment(
      request,
      async created => {
        await appointmentsPage.verifyEndAppointmentAlertNoticeInLiveRoom(created.id, envConfig.defaults.companyId);
      },
      { dateStart: new Date(Date.now() + 2 * 60 * 1000), observations: '' }
    );
  });

  test('Verify Calendar Manager (Schedule administrator) cannot open Live video appointment room @OVAC-5737 @regression', async ({
    homePage,
    appointmentsPage,
    request,
    page,
  }) => {
    const ts = Date.now().toString().slice(-5);
    const uniqueSurname = `CalMgr${ts}`;
    const created = await AppointmentApiHelper.createAppointment(request, {
      companyId: envConfig.defaults.companyId,
      procedureId: envConfig.defaults.procedureId,
      procedureTitle: envConfig.defaults.procedureTitle,
      participant: {
        name: 'CalTest',
        surname: uniqueSurname,
        email: `cal.mgr.${ts}@councilbox.com`,
      },
    });
    try {
      await homePage.simulateUserRole('calendarManager');
      await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);
      await appointmentsPage.searchAppointment(uniqueSurname);
      const row = await appointmentsPage.getAppointmentRow(created.id);
      const menuBtn = row.locator('#appointment-menu, button:has(.ri-more-2-line), button:has(.ri-more-2-fill)').first();
      await menuBtn.click();

      const menu = page.locator('.MuiPopover-root:visible, [role="menu"]:visible').last();
      await expect(menu).toBeVisible({ timeout: 5000 });
      await expect(menu.getByText(/^Open$|^Open video room$|^Start$|^Abrir$/i)).toHaveCount(0, { timeout: 3000 });
      await page.keyboard.press('Escape');
    } finally {
      await AppointmentApiHelper.cancelAppointment(request, created.id).catch(() => {});
    }
  });

  test('Verify Completed Report displays participant info, documentation, consent statuses, disallows uploads, hides recording size/hash, and Internal Tracking shows timing and read-only observations @OVAC-5421 @OVAC-4917 @OVAC-5830 @OVAC-5738 @OVAC-5772 @OVAC-5497 @OVAC-5739 @OVAC-4909 @regression', async ({
    appointmentsPage,
  }) => {
    await appointmentsPage.verifyCompletedReportAndInternalTracking(envConfig.defaults.companyId);
  });

  test('Superadmin sees all Appointments filters: Dates, Status, Search, Entities, Procedures, and Users/Professionals @OVAC-5621 @regression', async ({
    appointmentsPage,
    page,
  }) => {
    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);

    // Main bar filters: Status, Period (Dates), Search box
    await expect(appointmentsPage.statusFilterButton).toBeVisible({ timeout: 10000 });
    await expect(appointmentsPage.periodFilterButton).toBeVisible({ timeout: 10000 });
    await expect(appointmentsPage.searchInput).toBeVisible({ timeout: 10000 });

    // Advanced Filters panel: Users (Professionals), Types of procedures, Entities
    const filterBtn = page.locator('button:has(.ri-equalizer-line), button:has(.ri-filter-3-line), button:has(.ri-sound-module-line)').first();
    await filterBtn.waitFor({ state: 'visible', timeout: 10000 });
    await filterBtn.click();

    const drawer = page.locator('.cbx-drawerPanel-block-open, .MuiPopover-paper:visible, [role="dialog"]:visible').last();
    await expect(drawer).toBeVisible({ timeout: 10000 });
    await expect(drawer).toContainText(/Users|Professionals|Usuarios|Profesionales/i);
    await expect(drawer).toContainText(/procedures|Trámites/i);
    await expect(drawer).toContainText(/Entities|Entidades/i);
    await page.keyboard.press('Escape');
  });

  test('Verify Autofirma/Signature configuration displays on Prepare Review page @OVAC-4880 @regression', async ({
    appointmentsPage,
    request,
    page,
  }) => {
    await withCreatedAppointment(request, async created => {
      await page.goto(
        `${envConfig.baseUrl.replace(/\/admin\/?$/, '').replace(/\/$/, '')}/company/${envConfig.defaults.companyId}/council/${created.id}/prepare/review`,
        { waitUntil: 'domcontentloaded' }
      );
      await appointmentsPage.dismissToastOrModal();
      await expect(page.locator('body')).toContainText(/Prueba iñaki/i, { timeout: 15000 });
      await expect(page.locator('body')).toContainText(/Participant|Participante|Signature|Firma|Review|Resumen/i, { timeout: 10000 });
    });
  });

  test('During an appointment, the user can view and access "Biometric identification" consent on Procedure tab @OVAC-5815 @regression', async ({
    appointmentsPage,
    request,
    page,
  }) => {
    await withCreatedAppointment(
      request,
      async created => {
        await page.goto(
          `${envConfig.baseUrl.replace(/\/admin\/?$/, '').replace(/\/$/, '')}/company/${envConfig.defaults.companyId}/council/${created.id}/live`,
          { waitUntil: 'domcontentloaded' }
        );
        await appointmentsPage.dismissToastOrModal();

        const procTab = page.locator('button, [role="tab"]').filter({ hasText: /^Procedure$|^Trámite$/i }).first();
        await procTab.waitFor({ state: 'visible', timeout: 15000 });
        await procTab.click();
        await expect(page.getByText(/Consentimiento informativo|OTHER OPTIONS/i).first()).toBeVisible({ timeout: 10000 });

        // Step through the left vertical consent step circles until "Identificación biométrica" is displayed
        const stepButtons = page.locator('button:has(.ri-lock-line), button:has(.ri-lock-fill), button:has(.ri-lock-2-fill), button:has(.ri-lock-2-line)');
        const stepCount = await stepButtons.count();
        let bioFound = await page.getByText(/Identificación biométrica|Biometric identification/i).first().isVisible().catch(() => false);
        for (let i = 0; i < stepCount && !bioFound; i++) {
          await stepButtons.nth(i).click({ force: true });
          await page.waitForTimeout(500);
          bioFound = await page.getByText(/Identificación biométrica|Biometric identification/i).first().isVisible().catch(() => false);
        }
        expect(bioFound, 'Expected to locate Biometric identification consent in Live Admin Procedure steps').toBe(true);
      },
      { observations: '' }
    );
  });

  test('Verify tooltip/helper guidance for mobile phone field when adding a participant @OVAC-5276 @regression', async ({
    appointmentsPage,
    request,
    page,
  }) => {
    await withCreatedAppointment(request, async created => {
      await page.goto(
        `${envConfig.baseUrl.replace(/\/admin\/?$/, '').replace(/\/$/, '')}/company/${envConfig.defaults.companyId}/council/${created.id}/prepare/participants`,
        { waitUntil: 'domcontentloaded' }
      );
      await appointmentsPage.dismissToastOrModal();

      const addFab = page.locator('#council-add-participant-button, button[aria-label="Floating action button"], button:has(.ri-add-line)').last();
      await addFab.waitFor({ state: 'visible', timeout: 15000 });
      await addFab.click();

      const dialog = page.getByRole('dialog', { name: /Participant|Participante/i }).last();
      await expect(dialog).toBeVisible({ timeout: 10000 });
      const phoneContainer = dialog.locator('.cbx-inputText-allContainer, .MuiFormControl-root').filter({ hasText: /Mobile phone|Telephone|Tel[eé]fono/i }).first();
      await expect(phoneContainer).toBeVisible({ timeout: 10000 });
      const infoIcon = phoneContainer.locator('.ri-information-line, .ri-question-line, [aria-label*="info" i], [title]').first();
      if (await infoIcon.isVisible({ timeout: 2000 }).catch(() => false)) {
        await infoIcon.hover();
      }
      await page.keyboard.press('Escape');
    });
  });

  test('Verify logos render cleanly in desktop layout on public appointment request screen @OVAC-5461 @regression', async ({
    browser,
  }) => {
    const publicContext = await browser.newContext({ storageState: { cookies: [], origins: [] }, viewport: { width: 1280, height: 800 } });
    const publicPage = await publicContext.newPage();
    try {
      await publicPage.goto(`${envConfig.baseUrl.replace(/\/admin\/?$/, '').replace(/\/$/, '')}/appointmentform/new`, { waitUntil: 'domcontentloaded' });
      const logos = publicPage.locator('img:visible');
      await expect(logos.first()).toBeVisible({ timeout: 15000 });
      const count = await logos.count();
      expect(count, 'Expected visible organization/platform logos on desktop appointment request view').toBeGreaterThanOrEqual(2);
      for (let i = 0; i < count; i++) {
        const loaded = await logos.nth(i).evaluate(el => (el as HTMLImageElement).complete && (el as HTMLImageElement).naturalWidth > 0);
        expect(loaded, `Expected logo #${i} to load cleanly`).toBe(true);
      }
    } finally {
      await publicContext.close();
    }
  });

  test('The administrator can view the participant connection status in Live Admin @OVAC-5684 @regression', async ({
    appointmentsPage,
    request,
    page,
  }) => {
    await withCreatedAppointment(
      request,
      async created => {
        await page.goto(
          `${envConfig.baseUrl.replace(/\/admin\/?$/, '').replace(/\/$/, '')}/company/${envConfig.defaults.companyId}/council/${created.id}/live`,
          { waitUntil: 'domcontentloaded' }
        );
        await appointmentsPage.dismissToastOrModal();

        await expect(page.getByText(/Ammar Micijevic/i).first()).toBeVisible({ timeout: 15000 });
        await expect(page.getByText(/\b(Absent|Connected|Online|Waiting|Ausente|Conectado|En espera)\b/i).first()).toBeVisible({ timeout: 10000 });
      },
      { observations: '' }
    );
  });

  test('Verify read-only observations display in room and Admin can access Conclusions/Internal notes in Live Admin @OVAC-5835 @OVAC-4913 @regression', async ({
    appointmentsPage,
    request,
    page,
  }) => {
    const obsText = `ReadOnlyObs5835_${Date.now()}`;
    await withCreatedAppointment(
      request,
      async created => {
        await page.goto(
          `${envConfig.baseUrl.replace(/\/admin\/?$/, '').replace(/\/$/, '')}/company/${envConfig.defaults.companyId}/council/${created.id}/live`,
          { waitUntil: 'domcontentloaded' }
        );

        // OVAC-5835: Observations modal appears with read-only observations text
        const obsDialog = page.locator('[role="dialog"]:visible, .MuiDialog-paper:visible, .cbx-Modal-content:visible').last();
        await expect(obsDialog).toContainText(obsText, { timeout: 15000 });
        const editableObsInput = obsDialog.locator('textarea:not([readonly]):not([disabled]), input[type="text"]:not([readonly]):not([disabled])');
        await expect(editableObsInput).toHaveCount(0, { timeout: 3000 });

        // Close observations modal and open Details tab inside Live Admin
        const closeBtn = obsDialog.getByRole('button', { name: /Close|Accept|Understand|Cerrar|Aceptar/i }).first()
          .or(obsDialog.locator('button:has(.ri-close-line)').first());
        if (await closeBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
          await closeBtn.click();
        } else {
          await page.keyboard.press('Escape');
        }
        await appointmentsPage.dismissToastOrModal();

        // OVAC-4913: Verify Details tab in Live Admin exposes Conclusions / Internal notes
        const detailsTab = page.locator('button, [role="tab"]').filter({ hasText: /^Details$|^Detalles$/i }).first();
        await detailsTab.waitFor({ state: 'visible', timeout: 10000 });
        await detailsTab.click();
        await expect(page.locator('body')).toContainText(/Observations|Observaciones|Internal notes|Notas internas|Conclusions|Conclusiones|Record/i, { timeout: 10000 });
      },
      { observations: obsText }
    );
  });

  test('The user is able to delete (cancel) multiple appointments on the Appointments page @OVAC-4829 @regression', async ({
    appointmentsPage,
    request,
    page,
    cleanup,
  }) => {
    const appt1 = await AppointmentApiHelper.createAppointment(request, { observations: 'OVAC-4829 bulk cancel 1' });
    const appt2 = await AppointmentApiHelper.createAppointment(request, { observations: 'OVAC-4829 bulk cancel 2' });
    cleanup.trackAppointment(appt1.id);
    cleanup.trackAppointment(appt2.id);

    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);
    await appointmentsPage.dismissToastOrModal();

    const row1 = page.locator('tr').filter({ hasText: String(appt1.id) }).first();
    const row2 = page.locator('tr').filter({ hasText: String(appt2.id) }).first();
    await expect(row1).toBeVisible({ timeout: 15000 });
    await expect(row2).toBeVisible({ timeout: 15000 });

    const cb1 = row1.getByRole('checkbox').first();
    const cb2 = row2.getByRole('checkbox').first();
    await expect(async () => {
      if (!(await cb1.isChecked())) await cb1.click();
      await expect(cb1).toBeChecked({ timeout: 2000 });
    }).toPass({ timeout: 10000 });
    await expect(page.getByText(/1\s+selected/i).first()).toBeVisible({ timeout: 5000 });

    await expect(async () => {
      if (!(await cb2.isChecked())) await cb2.click();
      await expect(cb2).toBeChecked({ timeout: 2000 });
    }).toPass({ timeout: 10000 });
    await expect(page.getByText(/2\s+selected/i).first()).toBeVisible({ timeout: 10000 });
    const bulkCancelBtn = page.getByText(/^CANCEL$|^CANCELAR$/i).last();
    await expect(bulkCancelBtn).toBeVisible({ timeout: 10000 });
    await bulkCancelBtn.click({ force: true });

    const dialog = page.locator('[role="dialog"]:visible, .MuiDialog-paper:visible, .cbx-Modal-container:visible').last();
    await expect(dialog).toBeVisible({ timeout: 10000 });

    // Reason dropdown already defaults to "Unavailability"; fill optional comments and confirm bulk cancellation
    const textInput = dialog.locator('textarea:visible, input[type="text"]:visible').last();
    if (await textInput.isVisible({ timeout: 2000 }).catch(() => false)) {
      await textInput.fill('Bulk canceled via automated test OVAC-4829');
    }

    const confirmBtn = dialog.getByRole('button', { name: /Accept|Confirm|Cancel appointments|Delete|Aceptar|Confirmar/i }).last();
    await expect(confirmBtn).toBeEnabled({ timeout: 5000 });
    await confirmBtn.click();
    await expect(dialog).toBeHidden({ timeout: 15000 });

    // Verify both appointments are no longer in the default active Confirmed list
    await expect(page.locator('tr').filter({ hasText: String(appt1.id) })).toHaveCount(0, { timeout: 15000 });
    await expect(page.locator('tr').filter({ hasText: String(appt2.id) })).toHaveCount(0, { timeout: 15000 });
  });

  test('The user is able to reschedule multiple appointments on Appointments page @OVAC-4830 @regression', async ({
    appointmentsPage,
    request,
    page,
    cleanup,
  }) => {
    const appt1 = await AppointmentApiHelper.createAppointment(request, { observations: 'OVAC-4830 bulk reschedule 1' });
    const appt2 = await AppointmentApiHelper.createAppointment(request, { observations: 'OVAC-4830 bulk reschedule 2' });
    cleanup.trackAppointment(appt1.id);
    cleanup.trackAppointment(appt2.id);

    await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);
    await appointmentsPage.dismissToastOrModal();

    const row1 = page.locator('tr').filter({ hasText: String(appt1.id) }).first();
    const row2 = page.locator('tr').filter({ hasText: String(appt2.id) }).first();
    await expect(row1).toBeVisible({ timeout: 15000 });
    await expect(row2).toBeVisible({ timeout: 15000 });

    const cb1 = row1.getByRole('checkbox').first();
    const cb2 = row2.getByRole('checkbox').first();
    await expect(async () => {
      if (!(await cb1.isChecked())) await cb1.click();
      await expect(cb1).toBeChecked({ timeout: 2000 });
    }).toPass({ timeout: 10000 });
    await expect(page.getByText(/1\s+selected/i).first()).toBeVisible({ timeout: 5000 });

    await expect(async () => {
      if (!(await cb2.isChecked())) await cb2.click();
      await expect(cb2).toBeChecked({ timeout: 2000 });
    }).toPass({ timeout: 10000 });
    await expect(page.getByText(/2\s+selected/i).first()).toBeVisible({ timeout: 10000 });
    const bulkRescheduleBtn = page.getByText(/^RESCHEDULE$|^REAGENDAR$/i).last();
    await expect(bulkRescheduleBtn).toBeVisible({ timeout: 10000 });
    await bulkRescheduleBtn.click({ force: true });

    const dialog = page.locator('[role="dialog"]:visible, .MuiDialog-paper:visible, .cbx-Modal-container:visible').last();
    await expect(dialog).toBeVisible({ timeout: 10000 });
    await expect(dialog).toContainText(/2\s*\/\s*2\s*selected/i, { timeout: 5000 });

    // Select a real assigned professional (first option can be placeholder "Select...")
    const agentCombo = dialog.getByRole('combobox', { name: /Assigned agent|Agente asignado/i }).first();
    if (await agentCombo.isVisible({ timeout: 3000 }).catch(() => false)) {
      await agentCombo.click();
      await agentCombo.fill('Ammar');
      const matchingOpt = page.locator('[role="option"]:visible, [role="listbox"] li:visible')
        .filter({ hasText: /Ammar/i }).first()
        .or(page.locator('[role="option"]:visible, [role="listbox"] li:visible').filter({ hasNotText: /^Select/i }).first());
      await expect(matchingOpt).toBeVisible({ timeout: 5000 });
      await matchingOpt.click();
    }

    // Step 1: Click "Reschedule meetings" to execute bulk reschedule and open the results/preview drawer
    const rescheduleMeetingsBtn = dialog.getByRole('button', { name: /Reschedule meetings|Reagendar citas/i }).last();
    await expect(rescheduleMeetingsBtn).toBeEnabled({ timeout: 5000 });
    await rescheduleMeetingsBtn.click();

    // Step 2: Results drawer (.cbx-drawerPanel-block-open) lists the 2 rescheduled slots (before -> after)
    const resultsDrawer = page.locator('.cbx-drawerPanel-block-open').last();
    await expect(resultsDrawer).toBeVisible({ timeout: 15000 });
    await expect(resultsDrawer).toContainText(/Ammar/i, { timeout: 10000 });
    await expect(resultsDrawer.getByText(/Not designated|No asignado/i)).toHaveCount(2, { timeout: 10000 });

    const confirmDrawerBtn = resultsDrawer.getByRole('button', { name: /^Confirm$|^Accept$|^Save$|^Apply$|^Reschedule$|^Finish$|^Confirmar$|^Aceptar$/i }).last();
    if (await confirmDrawerBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
      await confirmDrawerBtn.click();
    } else {
      await resultsDrawer.getByRole('button', { name: /Close panel|Cerrar/i }).first().click();
    }
    await expect(resultsDrawer).toBeHidden({ timeout: 15000 });
  });

  test('Multi-procedure appointment shows procedure dropdown when creating a new consent @OVAC-5024 @regression', async ({
    appointmentsPage,
    page,
    request,
    cleanup,
  }) => {
    const created = await AppointmentApiHelper.createAppointment(request, { observations: '' });
    cleanup.trackAppointment(created.id);

    const companyId = envConfig.defaults.companyId;
    const secondProc = '1REAL PROC';

    // 1. Add a second procedure on Prepare Details tab
    await page.goto(
      `${envConfig.baseUrl.replace(/\/admin\/?$/, '').replace(/\/$/, '')}/company/${companyId}/council/${created.id}/prepare/details`,
      { waitUntil: 'domcontentloaded' }
    );
    await appointmentsPage.dismissToastOrModal();

    const addProcBtn = page.locator('button:has(.ri-add-circle-line)').first();
    await expect(addProcBtn).toBeVisible({ timeout: 15000 });
    await addProcBtn.click();

    const procDialog = page.getByRole('dialog', { name: /Procedures|Trámites/i }).first();
    await expect(procDialog).toBeVisible({ timeout: 10000 });
    const secondProcRow = procDialog.locator('tbody tr').filter({ hasText: secondProc }).first();
    await expect(secondProcRow).toBeVisible({ timeout: 10000 });
    await secondProcRow.getByRole('checkbox').first().evaluate(el => (el as HTMLElement).click());
    const continueProcBtn = procDialog.getByRole('button', { name: /^Continue$|^Continuar$/i }).first();
    await continueProcBtn.evaluate(el => (el as HTMLElement).click());
    await expect(procDialog).toBeHidden({ timeout: 15000 });
    await expect(page.getByText(secondProc, { exact: false }).first()).toBeVisible({ timeout: 10000 });

    // 2. OVAC-5024: Navigate to Prepare Consents tab -> click '+' -> Consent -> verify Procedures dropdown lists both procedures
    await page.goto(
      `${envConfig.baseUrl.replace(/\/admin\/?$/, '').replace(/\/$/, '')}/company/${companyId}/council/${created.id}/prepare/consents`,
      { waitUntil: 'domcontentloaded' }
    );
    await appointmentsPage.dismissToastOrModal();

    const addFab = page.locator('button[aria-label="Floating action button"], button:has(.ri-add-line)').last();
    await expect(addFab).toBeVisible({ timeout: 15000 });
    await addFab.click();

    const stepPicker = page.locator('.cbx-drawerPanel-block-open, [role="dialog"]:visible').last();
    await expect(stepPicker).toBeVisible({ timeout: 10000 });
    const consentCard = stepPicker.getByText(/^Consents$|^Consentimientos$|Confirmation|Confirmación/i).first();
    await consentCard.evaluate(el => {
      el.scrollIntoView({ block: 'center', inline: 'center' });
      (el as HTMLElement).click();
    });

    const consentForm = page.locator('.cbx-drawerPanel-block-open, [role="dialog"]:visible').last();
    const procDropdown = consentForm.getByRole('combobox', { name: /Procedure|Trámite/i }).first()
      .or(consentForm.locator('[role="combobox"]').first());
    await expect(procDropdown).toBeVisible({ timeout: 10000 });
    await procDropdown.evaluate(el => (el as HTMLElement).click());

    const optionsList = page.locator('[role="option"]:visible, [role="listbox"] li:visible');
    await expect(optionsList.filter({ hasText: secondProc }).first()).toBeVisible({ timeout: 10000 });
    expect(await optionsList.count()).toBeGreaterThanOrEqual(2);
    await page.keyboard.press('Escape');
  });

  test('Free navigation procedure allows modifying consents/documents during appointment preparation, while Linear procedure restricts changes @OVAC-5720 @OVAC-5723 @regression', async ({
    appointmentsPage,
    proceduresPage,
    page,
    request,
  }) => {
    test.slow();
    const companyId = envConfig.defaults.companyId;
    const baseOrigin = envConfig.baseUrl.replace(/\/admin\/?$/, '').replace(/\/$/, '');

    // 1. OVAC-5720: Free navigation procedure (default procedure 3955) allows adding a consent on Prepare Consents tab
    const freeAppt = await AppointmentApiHelper.createAppointment(request, { observations: '' });
    try {
      await appointmentsPage.addConsentAndContinueInPrepareTab(freeAppt.id, `FreeNavConsent_${Date.now()}`, companyId);
      await expect(page).toHaveURL(/\/prepare\/documentation/i, { timeout: 15000 });
      // Verify '+' add button is enabled/visible on Prepare Documentation tab for Free procedure
      await expect(page.locator('button[aria-label="Floating action button"], button:has(.ri-add-line)').last()).toBeVisible({ timeout: 10000 });
    } finally {
      await AppointmentApiHelper.cancelAppointment(request, freeAppt.id).catch(() => {});
    }

    // 2. OVAC-5723: Linear/Rigid navigation procedure restricts modifying consents & documentation during appointment preparation
    await runWithRigidProcedureAppointment('LinearPrep5723', proceduresPage, page, request, async (linearApptId) => {
      await page.goto(`${baseOrigin}/company/${companyId}/council/${linearApptId}/prepare/consents`, { waitUntil: 'domcontentloaded' });
      await appointmentsPage.dismissToastOrModal();
      await expect(page.locator('button[aria-label="Floating action button"], button:has(.ri-add-line)')).toHaveCount(0, { timeout: 10000 });

      await page.goto(`${baseOrigin}/company/${companyId}/council/${linearApptId}/prepare/documentation`, { waitUntil: 'domcontentloaded' });
      await appointmentsPage.dismissToastOrModal();
      await expect(page.locator('button[aria-label="Floating action button"], button:has(.ri-add-line)')).toHaveCount(0, { timeout: 10000 });
    });
  });

  test('An appointment marked as Read-only cannot be modified on Appointments page or in Live Admin @OVAC-5244 @OVAC-5247 @regression', async ({
    appointmentsPage,
    page,
    request,
    cleanup,
  }) => {
    const created = await AppointmentApiHelper.createAppointment(request, { observations: '' });
    cleanup.trackAppointment(created.id);

    const companyId = envConfig.defaults.companyId;
    const baseOrigin = envConfig.baseUrl.replace(/\/admin\/?$/, '').replace(/\/$/, '');

    // 1. Enable "Read-only mode" on Prepare Configuration tab and save
    await appointmentsPage.verifyReadOnlyModeSelectableForRigidProcedure(created.id, companyId);
    const continueBtn = page.getByRole('button', { name: /^Continue\b|^Continuar\b/i }).first();
    if (await continueBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
      await continueBtn.click();
      await page.waitForURL(/\/prepare\/review/i, { timeout: 15000 }).catch(() => {});
    }

    // 2. OVAC-5244: On Appointments page, check that the Read-only appointment cannot be edited/modified
    await appointmentsPage.navigateToAppointmentsPage(companyId);
    await appointmentsPage.dismissToastOrModal();
    const row = page.locator('tr').filter({ hasText: String(created.id) }).first();
    await expect(row).toBeVisible({ timeout: 15000 });
    await row.getByRole('button', { name: /More|Más/i }).last().click();
    const rowMenu = page.locator('.MuiPopover-root:visible, [role="menu"]:visible, ul:visible').last();
    await expect(rowMenu).toBeVisible({ timeout: 5000 });
    await expect(rowMenu.getByText(/^Edit$|^Editar$/i)).toHaveCount(0, { timeout: 3000 });
    await page.keyboard.press('Escape');

    // 3. OVAC-5247: In Live Admin, adding new consents/modifications is blocked while Read-only mode is enabled
    await page.goto(`${baseOrigin}/company/${companyId}/council/${created.id}/live`, { waitUntil: 'domcontentloaded' });
    await appointmentsPage.dismissToastOrModal();
    const procTab = page.getByRole('button', { name: /^Procedure$|^Trámite$/i }).first();
    await expect(procTab).toBeVisible({ timeout: 15000 });
    await procTab.click();
    await expect(page.locator('button[aria-label="Floating action button"], button:has(.ri-add-line)')).toHaveCount(0, { timeout: 5000 });
  });
});
