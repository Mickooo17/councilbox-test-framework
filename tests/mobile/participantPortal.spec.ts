import { test, expect } from './fixtures';
import envConfig from '../../global-env';
import { AppointmentApiHelper } from '../../utils/appointments/AppointmentApiHelper';
import type { CreatedAppointmentData } from '../../utils/appointments/AppointmentDataStore';

const { participant } = envConfig.defaults;

test.describe('Participant portal on a phone', { tag: '@mobile' }, () => {
  let appointment: CreatedAppointmentData;

  test.beforeEach(async ({ request, cleanup, portal }) => {
    appointment = await AppointmentApiHelper.createAppointment(request);
    cleanup.trackAppointment(appointment.id);
    await portal.login(participant.dni, appointment.id);
  });

  test('Participant must accept the legal texts to enter, and is not asked again the next time @OVAC-4860 @OVAC-5218 @regression', async ({ portal }) => {
    await expect(portal.legalAcceptButton).toBeVisible({ timeout: 20000 });
    await expect(portal.legalAcceptButton).toBeDisabled();
    expect(await portal.acceptLegalTexts(portal.confirmButton)).toBeGreaterThan(0);

    const legalTextsChecked = portal.page.waitForResponse(response =>
      response.request().postData()?.includes('ParticipantAcceptedTermsAndConditions') ?? false);
    await portal.login(participant.dni, appointment.id);
    await legalTextsChecked;
    await expect(portal.confirmButton).toBeVisible({ timeout: 20000 });
    await expect(portal.legalAcceptButton).toBeHidden();
  });

  test('Participant confirms attendance @regression', async ({ portal }) => {
    await portal.acceptLegalTexts(portal.confirmButton);
    await expect(portal.page.getByText('Attendance not confirmed')).toBeVisible();

    await portal.confirmAttendance();

    await expect(portal.page.getByText('Confirmed', { exact: true })).toBeVisible({ timeout: 15000 });
    await expect(portal.page.getByText('Attendance not confirmed')).toBeHidden();
    await expect(portal.confirmButton).toBeHidden();
  });

  test('Participant reschedules the appointment @OVAC-5234 @OVAC-5652 @regression', async ({ portal }) => {
    await portal.acceptLegalTexts(portal.rescheduleButton);

    const newTime = await portal.rescheduleToLastSlot();

    await expect(portal.page.getByText(new RegExp(`\\b${newTime}\\b`)).first()).toBeVisible({ timeout: 15000 });
  });

  test('Participant cancels the appointment @OVAC-5238 @OVAC-5649 @regression', async ({ portal }) => {
    await portal.acceptLegalTexts(portal.cancelButton);

    await portal.cancelAppointment('Automated mobile test');

    await expect(portal.page.getByText(/cancell?ed/i).first()).toBeVisible({ timeout: 15000 });
    await expect(portal.confirmButton).toBeHidden();
  });

  test('Participant sees the procedure, its details and their own data @OVAC-5318 @OVAC-5354 @OVAC-5367 @OVAC-5544 @regression', async ({ portal }) => {
    await portal.acceptLegalTexts(portal.confirmButton);

    await portal.openSection('procedure');
    await expect(portal.page.getByRole('heading', { name: appointment.procedureTitle })).toBeVisible();
    await expect(portal.page.getByText(String(appointment.id), { exact: true })).toBeVisible();

    await portal.page.getByRole('button', { name: 'More details' }).click();
    const details = portal.dialog('Details');
    await expect(details.getByRole('heading', { name: appointment.procedureTitle }).first()).toBeVisible();
    await expect(details).toContainText('Video-appointment');
    await details.getByRole('button', { name: 'Close panel' }).click();
    await expect(details).toBeHidden();

    await portal.openSection('myData');
    for (const value of [participant.dni, participant.name, participant.surname, participant.email]) {
      await expect(portal.page.getByText(value).first()).toBeVisible();
    }
  });

  test('Participant gets the automatic message and sends their own @OVAC-5282 @OVAC-5357 @regression', async ({ portal }) => {
    await portal.acceptLegalTexts(portal.confirmButton);

    await portal.openSection('messages');
    const panel = portal.dialog(/^Message/);
    await expect(panel).toContainText('this is an automated message from the system', { timeout: 15000 });

    const message = `Automated mobile message ${appointment.id}`;
    await portal.sendMessage(message);

    // The collapsed list of conversations above repeats the latest message
    await expect(panel.getByText(message).last()).toBeVisible({ timeout: 15000 });
    await expect(panel.getByRole('textbox')).toHaveValue('');
  });
});
