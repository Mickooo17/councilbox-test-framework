import { test, expect } from './fixtures';
import envConfig from '../../global-env';
import { ProcedureApiHelper } from '../../utils/procedures/ProcedureApiHelper';

const { companyId, participant } = envConfig.defaults;

const citizen = {
  name: 'Automation',
  surname: 'Mobile',
  zipcode: '28001',
  idNumber: '12345678Z',
  phonePrefix: '387',
  phone: '61123456',
  email: participant.email,
};

// The last step asks for a code sent by e-mail. The tests have no mailbox to read it from, so nothing gets booked.
test.describe('Citizen books on a phone', { tag: '@mobile' }, () => {
  test('Citizen requests a video-appointment up to the e-mail code, and a wrong code is rejected @OVAC-5240 @regression', async ({
    booking,
    request,
    cleanup,
  }) => {
    const procedure = await ProcedureApiHelper.createProcedure(request);
    cleanup.trackProcedure(procedure.id);
    await ProcedureApiHelper.publishProcedure(request, procedure.id);

    await booking.chooseProcedure(companyId, procedure.title);
    await booking.chooseLastSlot();
    await expect(booking.country).toHaveJSProperty('required', true);
    await booking.fillDetails(citizen);
    await booking.submitButton.click();

    await expect(booking.codeDialog).toBeVisible({ timeout: 20000 });
    await expect(booking.codeDialog).toContainText('enter the code you will receive via e-mail');

    await test.step('A wrong code does not book the appointment', async () => {
      await booking.codeDialog.getByRole('textbox', { name: 'Code' }).fill('000000');
      await booking.codeDialog.getByRole('button', { name: /^Confirm$/i }).click();
      await expect(booking.page.getByRole('alert').or(booking.page.getByRole('status')).filter({ hasText: /code/i }).first()).toBeVisible({ timeout: 15000 });
      await expect(booking.codeDialog).toBeVisible();
    });
  });

  test('Citizen requests a process, which has no date step, up to the e-mail code @regression', async ({
    booking,
    request,
    cleanup,
  }) => {
    const procedure = await ProcedureApiHelper.createProcedure(request, { councilType: 6 });
    cleanup.trackProcedure(procedure.id);
    await ProcedureApiHelper.publishProcedure(request, procedure.id);

    await booking.chooseProcedure(companyId, procedure.title);
    await booking.fillDetails(citizen);
    await booking.submitButton.click();

    await expect(booking.codeDialog).toBeVisible({ timeout: 20000 });
  });
});
