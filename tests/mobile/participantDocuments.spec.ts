import type { Locator } from '@playwright/test';
import { test, expect } from './fixtures';
import envConfig from '../../global-env';
import { AppointmentApiHelper } from '../../utils/appointments/AppointmentApiHelper';

const { participant } = envConfig.defaults;
const FOLDER = 'Documentación del participante';
const FROM_INSTITUTION = 'Available documents';
const FROM_PARTICIPANT = 'Documents provided';

test.describe('Participant documents on a phone', { tag: '@mobile' }, () => {
  let folder: Locator;

  test.beforeEach(async ({ portal, request, cleanup }) => {
    const appointment = await AppointmentApiHelper.createAppointment(request);
    cleanup.trackAppointment(appointment.id);
    await portal.muteUploadNotifications();
    await portal.login(participant.dni, appointment.id);
    await portal.acceptLegalTexts(portal.confirmButton);
    folder = await portal.openFolder(FOLDER);
  });

  test('Participant sees and downloads a document of the institution, but cannot change it @OVAC-4980 @OVAC-5315 @OVAC-5317 @regression', async ({ portal }) => {
    await expect(folder.getByRole('button', { name: `${FROM_INSTITUTION} (1)` })).toBeVisible();
    const fileName = (await folder.getByRole('region', { name: FROM_INSTITUTION }).getByRole('img').getAttribute('alt'))!;

    const menu = await portal.openDocumentMenu(folder, FROM_INSTITUTION);
    await expect(menu.getByRole('menuitem', { name: 'Rename' })).toHaveCount(0);
    await expect(menu.getByRole('menuitem', { name: 'Delete' })).toHaveCount(0);
    const download = portal.page.waitForEvent('download');
    await menu.getByRole('menuitem', { name: 'Download' }).click();
    expect((await download).suggestedFilename()).toBe(fileName);

    await (await portal.openDocumentMenu(folder, FROM_INSTITUTION)).getByRole('menuitem', { name: 'Details' }).click();
    // Not the full name: the portal cuts it at the first dot ("MANUAL_OVAC_8.3 - …" shows as "MANUAL_OVAC_8")
    const details = portal.dialog('Details');
    await expect(details).toContainText(`Format${fileName.split('.').pop()}`);
    await expect(details).toContainText(/Size[\d.]+ MB/);
  });

  test('Participant uploads a document and sees its details @OVAC-4982 @OVAC-5110 @OVAC-5183 @OVAC-5641 @regression', async ({ portal }) => {
    await expect(folder.getByRole('heading', { name: FOLDER })).toBeVisible();
    await expect(folder.getByRole('button', { name: 'Capture image' })).toBeVisible();
    await expect(folder).toContainText('Maximum size: 60 MB');

    await portal.chooseFile(folder, 'mobile-upload.txt', 'Automated mobile test');

    await expect(folder.getByRole('button', { name: `${FROM_PARTICIPANT} (1)` })).toBeVisible({ timeout: 15000 });
    await expect(folder.getByRole('img', { name: 'mobile-upload.txt' })).toBeVisible();
    const menu = await portal.openDocumentMenu(folder, FROM_PARTICIPANT);
    for (const option of ['Download', 'Details', 'Rename', 'Delete', 'History']) {
      await expect(menu.getByRole('menuitem', { name: option })).toBeVisible();
    }
    await menu.getByRole('menuitem', { name: 'Details' }).click();
    const details = portal.dialog('Details');
    await expect(details).toContainText('mobile-upload');
    // The size proves that the whole file arrived
    await expect(details).toContainText('21 B');
  });

  test('Participant renames and deletes their own document @OVAC-5451 @regression', async ({ portal }) => {
    await portal.chooseFile(folder, 'mobile-upload.txt', 'Automated mobile test');
    await expect(folder.getByRole('img', { name: 'mobile-upload.txt' })).toBeVisible({ timeout: 15000 });

    await (await portal.openDocumentMenu(folder, FROM_PARTICIPANT)).getByRole('menuitem', { name: 'Rename' }).click();
    const rename = portal.dialog('Rename');
    await rename.getByRole('textbox', { name: 'Name' }).fill('renamed-on-phone');
    await rename.getByRole('button', { name: 'Rename' }).click();
    await expect(folder.getByRole('img', { name: 'renamed-on-phone.txt' })).toBeVisible({ timeout: 15000 });
    await expect(folder.getByRole('img', { name: 'mobile-upload.txt' })).toHaveCount(0);

    await (await portal.openDocumentMenu(folder, FROM_PARTICIPANT)).getByRole('menuitem', { name: 'Delete' }).click();
    const warning = portal.dialog('Warning');
    await expect(warning).toContainText('Are you sure you want to delete the selected file?');
    await warning.getByRole('button', { name: 'Delete' }).click();
    await expect(folder.getByRole('button', { name: `${FROM_PARTICIPANT} (0)` })).toBeVisible({ timeout: 15000 });
    await expect(folder.getByRole('img', { name: 'renamed-on-phone.txt' })).toHaveCount(0);
  });

  test('Participant cannot upload a file type that is not allowed @regression', async ({ portal }) => {
    await portal.chooseFile(folder, 'not-allowed.exe', 'Automated mobile test', 'application/x-msdownload');
    // The portal goes by the type the browser reports, so a disguised program is up to the server
    await portal.chooseFile(folder, 'disguised.exe', 'Automated mobile test', 'text/plain');
    await expect(portal.page.getByText('File modified')).toBeVisible({ timeout: 15000 });
    // An allowed file sent afterwards proves that the others had their chance
    await portal.chooseFile(folder, 'allowed.txt', 'Automated mobile test');

    await expect(folder.getByRole('img', { name: 'allowed.txt', exact: true })).toBeVisible({ timeout: 15000 });
    await expect(folder.getByRole('button', { name: `${FROM_PARTICIPANT} (1)` })).toBeVisible();
    await expect(folder.getByRole('img', { name: /\.exe$/ })).toHaveCount(0);
  });
});
