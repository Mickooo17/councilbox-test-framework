import { test, expect } from './fixtures';
import envConfig from '../../global-env';
import { AppointmentApiHelper } from '../../utils/appointments/AppointmentApiHelper';
import { ConsentApiHelper } from '../../utils/appointments/ConsentApiHelper';
import { ProcedureApiHelper } from '../../utils/procedures/ProcedureApiHelper';

const { participant } = envConfig.defaults;
const PROCESS = 6;

// A process has no video call, so the participant votes on their own, without an agent opening the room
test.describe('Participant votes in a process on a phone', { tag: '@mobile' }, () => {
  test.beforeEach(async ({ request, cleanup, portal }) => {
    const procedure = await ProcedureApiHelper.createProcedure(request, { councilType: PROCESS });
    cleanup.trackProcedure(procedure.id);
    const process = await AppointmentApiHelper.createAppointment(request, {
      councilType: PROCESS,
      procedureId: Number(procedure.id),
      procedureTitle: procedure.title,
    });
    cleanup.trackAppointment(process.id);
    await ConsentApiHelper.addOpenConsents(request, process.id, [
      { type: 'confirmation', title: 'First confirmation' },
      { type: 'confirmation', title: 'Second confirmation' },
      { type: 'multipleAnswers', title: 'Pick one', items: ['Option A', 'Option B'] },
      { type: 'form', title: 'Fill in', items: ['Field A', 'Field B'] },
    ]);
    await portal.login(participant.dni, process.id);
  });

  test('Participant accepts all legal texts, answers every consent and submits the process @OVAC-5140 @OVAC-5228 @regression', async ({ portal }) => {
    const { page } = portal;
    const heading = (title: string) => page.getByRole('heading', { name: title });
    const next = page.getByRole('button', { name: /^\W*Continue$/i });
    const sendAnswer = page.getByRole('button', { name: /Send answer/i });
    const answerRecorded = page.getByText(/Answer recorded/i);

    expect(await portal.acceptLegalTexts(heading('First confirmation'))).toBeGreaterThan(1);

    await test.step('Accept the first consent', async () => {
      await page.getByRole('button', { name: /Accept$/i }).click();
      await expect(answerRecorded).toBeVisible({ timeout: 15000 });
      await next.click();
    });

    await test.step('Reject the second consent', async () => {
      await expect(heading('Second confirmation')).toBeVisible({ timeout: 15000 });
      await expect(answerRecorded).toBeHidden();
      await page.getByRole('button', { name: /Reject$/i }).click();
      await expect(answerRecorded).toBeVisible({ timeout: 15000 });
      await next.click();
    });

    await test.step('Pick one of the answers', async () => {
      await expect(heading('Pick one')).toBeVisible({ timeout: 15000 });
      await expect(sendAnswer).toBeDisabled();
      await page.getByRole('checkbox', { name: 'Option B' }).click();
      await sendAnswer.click();
      await expect(answerRecorded).toBeVisible({ timeout: 15000 });
      await next.click();
    });

    await test.step('Fill in the form', async () => {
      await expect(heading('Fill in')).toBeVisible({ timeout: 15000 });
      await page.getByRole('textbox', { name: 'Field A' }).fill('Answer A');
      await page.getByRole('textbox', { name: 'Field B' }).fill('Answer B');
      await sendAnswer.click();
      await expect(answerRecorded).toBeVisible({ timeout: 15000 });
      await next.click();
    });

    await test.step('Submit the process', async () => {
      await page.getByRole('button', { name: /Finish and submit/i }).click();
      await expect(page.getByText('Your process has been successfully closed')).toBeVisible({ timeout: 15000 });
    });
  });
});
