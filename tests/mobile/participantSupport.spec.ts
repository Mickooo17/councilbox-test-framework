import { test, expect } from './fixtures';
import envConfig from '../../global-env';
import { AppointmentApiHelper } from '../../utils/appointments/AppointmentApiHelper';

const { participant } = envConfig.defaults;

test.describe('Participant contacts support on a phone', { tag: '@mobile' }, () => {
  test('Participant writes to support from the portal, and an empty message is refused @OVAC-4862 @regression', async ({ portal, request, cleanup }) => {
    const appointment = await AppointmentApiHelper.createAppointment(request);
    cleanup.trackAppointment(appointment.id);
    const sent = await portal.interceptSupportMessages();
    await portal.login(participant.dni, appointment.id);
    await portal.acceptLegalTexts(portal.confirmButton);

    const form = await portal.openHelp();
    await expect(form).toContainText('Phone:');
    await form.getByRole('button', { name: 'Send' }).click();
    await expect(form.getByRole('alert').filter({ hasText: 'you must write a message' })).toBeVisible();
    expect(sent, 'An empty message is not sent').toEqual([]);

    const message = `Automated mobile test ${appointment.id}`;
    await form.getByRole('textbox', { name: 'Message' }).fill(message);
    await expect(form).toContainText(`${message.length}/500`);
    await form.getByRole('button', { name: 'Send' }).click();

    await expect(portal.page.getByText('Your message has been successfully sent to support@example.com')).toBeVisible();
    await expect(form).toBeHidden();
    expect(sent).toEqual([message]);
  });
});
