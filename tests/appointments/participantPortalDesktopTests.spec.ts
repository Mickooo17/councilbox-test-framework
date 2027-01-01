import { test, expect } from '../fixtures';
import envConfig from '../../global-env';
import { AppointmentApiHelper } from '../../utils/appointments/AppointmentApiHelper';
import { ConsentApiHelper } from '../../utils/appointments/ConsentApiHelper';
import { ProcedureApiHelper } from '../../utils/procedures/ProcedureApiHelper';
import { ParticipantPortalPage } from '../../pages/ParticipantPortalPage';

const { participant } = envConfig.defaults;
const PROCESS = 6;

test.describe('Participant Portal & Two-Context Admin Flows (Desktop)', () => {
  test('Verify participant legal terms dialogs keep scrollbar and checkbox stable while idle, ticked, and scrolled, and ACCEPT stays gated @OVAC-6148 @regression', async ({
    browser,
    request,
    cleanup,
  }) => {
    const appointment = await AppointmentApiHelper.createAppointment(request, {
      observations: 'OVAC-6148 legal terms dialog stability',
    });
    cleanup.trackAppointment(appointment.id);

    const participantContext = await browser.newContext({ viewport: { width: 1920, height: 1080 } });
    try {
      const pPage = await participantContext.newPage();
      const portal = new ParticipantPortalPage(pPage);
      await portal.login(participant.dni, appointment.id);

      await expect(portal.legalAcceptButton).toBeVisible({ timeout: 20000 });
      await expect(portal.legalAcceptButton).toBeDisabled();

      // Walk through every legal terms dialog shown before the portal opens
      let dialogCount = 0;
      while (await portal.legalAcceptButton.isVisible({ timeout: 3000 }).catch(() => false)) {
        dialogCount++;
        const dialog = pPage.getByRole('dialog').filter({ has: portal.legalAcceptButton });
        const heading = (await dialog.getByRole('heading').first().innerText().catch(() => `Dialog ${dialogCount}`)).trim();
        const checkbox = dialog.getByRole('checkbox');

        // Confirm no REJECT button is shown on pre-portal legal terms dialogs
        await expect(dialog.getByRole('button', { name: /^Reject$|^Rechazar$/i })).toHaveCount(0);

        const hasOverflow = await dialog.evaluate(root =>
          [...root.querySelectorAll('*')].some(
            el => el.scrollHeight > el.clientHeight + 2 && /auto|scroll/.test(getComputedStyle(el).overflowY)
          )
        );

        const initialBox = await dialog.boundingBox();

        if (hasOverflow) {
          // CP3: Stay idle at 1920x1080 and 1536x730 — scrollbar stays visible, checkbox hidden, ACCEPT disabled
          await pPage.waitForTimeout(2000);
          await expect(portal.legalAcceptButton).toBeDisabled();
          await expect(checkbox).toBeHidden();

          await pPage.setViewportSize({ width: 1536, height: 730 });
          await pPage.waitForTimeout(2000);
          await expect(portal.legalAcceptButton).toBeDisabled();
          await expect(checkbox).toBeHidden();

          // CP4: Tall viewport 1920x1878 where text fits -> checkbox visible, tick/untick toggles ACCEPT stably
          await pPage.setViewportSize({ width: 1920, height: 1878 });
          await pPage.waitForTimeout(500);
          if (await checkbox.isVisible({ timeout: 2000 }).catch(() => false)) {
            await checkbox.click();
            await pPage.waitForTimeout(1500);
            await expect(checkbox).toBeChecked();
            await expect(portal.legalAcceptButton).toBeEnabled();
            await checkbox.click();
            await expect(checkbox).not.toBeChecked();
            await expect(portal.legalAcceptButton).toBeDisabled();
          }

          // CP5: Back to 1920x1080 -> scroll to end enables ACCEPT
          await pPage.setViewportSize({ width: 1920, height: 1080 });
          await pPage.waitForTimeout(500);
          await expect(portal.legalAcceptButton).toBeDisabled();
          await dialog.evaluate(root => {
            for (const el of root.querySelectorAll('*')) {
              if (el.scrollHeight > el.clientHeight && /auto|scroll/.test(getComputedStyle(el).overflowY)) {
                el.scrollTop = el.scrollHeight;
              }
            }
          });
          await expect(portal.legalAcceptButton).toBeEnabled({ timeout: 5000 });
        } else {
          // CP6/CP7: Short legal dialog — checkbox visible, stays stable while idle and when ticked/unticked
          await expect(checkbox).toBeVisible({ timeout: 5000 });
          await pPage.waitForTimeout(2000);
          await expect(checkbox).toBeVisible();
          await expect(portal.legalAcceptButton).toBeDisabled();

          await checkbox.click();
          await pPage.waitForTimeout(1500);
          await expect(checkbox).toBeChecked();
          await expect(portal.legalAcceptButton).toBeEnabled();

          const afterTickBox = await dialog.boundingBox();
          if (initialBox && afterTickBox) {
            expect(Math.abs(afterTickBox.height - initialBox.height)).toBeLessThanOrEqual(8);
          }

          // Untick re-disables ACCEPT, then tick again to proceed
          await checkbox.click();
          await expect(portal.legalAcceptButton).toBeDisabled();
          await checkbox.click();
          await expect(portal.legalAcceptButton).toBeEnabled();
        }

        await portal.legalAcceptButton.click();
        await expect(portal.dialog(heading)).toBeHidden({ timeout: 10000 });
      }

      expect(dialogCount).toBeGreaterThan(0);
      await expect(portal.confirmButton).toBeVisible({ timeout: 15000 });
      await expect(portal.rescheduleButton).toBeVisible({ timeout: 10000 });

      // CP8: Reload and fresh private context login must NOT show legal dialogs again
      await pPage.reload({ waitUntil: 'domcontentloaded' });
      await expect(portal.confirmButton).toBeVisible({ timeout: 15000 });
      await expect(portal.legalAcceptButton).toBeHidden();
    } finally {
      await participantContext.close();
    }

    const freshContext = await browser.newContext({ viewport: { width: 1920, height: 1080 } });
    try {
      const freshPage = await freshContext.newPage();
      const freshPortal = new ParticipantPortalPage(freshPage);
      await freshPortal.login(participant.dni, appointment.id);
      await expect(freshPortal.confirmButton).toBeVisible({ timeout: 15000 });
      await expect(freshPortal.legalAcceptButton).toBeHidden();
    } finally {
      await freshContext.close();
    }
  });

  test('While participant is in the participant portal, the corresponding icon is visible on the Appointments page @OVAC-4867 @regression', async ({
    browser,
    appointmentsPage,
    page,
    request,
    cleanup,
  }) => {
    const appointment = await AppointmentApiHelper.createAppointment(request, {
      observations: 'OVAC-4867 two-context portal icon test',
    });
    cleanup.trackAppointment(appointment.id);

    const participantContext = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    try {
      const pPage = await participantContext.newPage();
      const portal = new ParticipantPortalPage(pPage);
      await portal.login(participant.dni, appointment.id);
      await portal.acceptLegalTexts(portal.confirmButton);

      await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);
      await appointmentsPage.dismissToastOrModal();

      const row = page.locator('tr').filter({ hasText: String(appointment.id) }).first();
      await expect(row).toBeVisible({ timeout: 15000 });

      const portalIcon = row.locator('i[class*="ri-user"], i[class*="ri-door"], i[class*="ri-login"], svg, [title*="portal" i], [aria-label*="portal" i]');
      await expect(portalIcon.first()).toBeVisible({ timeout: 15000 });
    } finally {
      await participantContext.close();
    }
  });

  test('When admin receives a message from participant, the red dot indicator is displayed on the messages icon @OVAC-5350 @regression', async ({
    browser,
    appointmentsPage,
    page,
    request,
    cleanup,
  }) => {
    const appointment = await AppointmentApiHelper.createAppointment(request, {
      observations: 'OVAC-5350 participant message red dot test',
    });
    cleanup.trackAppointment(appointment.id);

    const participantContext = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    try {
      // Admin opens Live Admin for the appointment
      await page.goto(
        `${envConfig.baseUrl.replace(/\/admin\/?$/, '').replace(/\/$/, '')}/company/${envConfig.defaults.companyId}/council/${appointment.id}/live`,
        { waitUntil: 'domcontentloaded' }
      );
      await appointmentsPage.dismissToastOrModal();
      // Dismiss observations modal if shown
      const obsDialog = page.locator('[role="dialog"]:visible, .cbx-Modal-content:visible').last();
      if (await obsDialog.isVisible({ timeout: 3000 }).catch(() => false)) {
        await page.keyboard.press('Escape');
      }

      const pPage = await participantContext.newPage();
      const portal = new ParticipantPortalPage(pPage);
      await portal.login(participant.dni, appointment.id);
      await portal.acceptLegalTexts(portal.confirmButton);

      const msgText = `QA-TEST msg 5350 ${Date.now()}`;
      const messagesTrigger = pPage.getByText(/^Messages$|^Mensajes$/i).first().locator('xpath=following::button[1]');
      await expect(messagesTrigger).toBeVisible({ timeout: 10000 });
      await messagesTrigger.click();
      const msgPanel = portal.dialog(/^Message/i);
      await expect(msgPanel).toBeVisible({ timeout: 10000 });
      await portal.sendMessage(msgText);
      await expect(msgPanel.getByText(msgText).last()).toBeVisible({ timeout: 15000 });

      // Admin sees red dot / unread indicator on Messages icon (inside Live Admin or header)
      await expect(async () => {
        const hasPendingStatus = await page
          .getByText(/pending notifications|notificaciones pendientes/i)
          .first()
          .isVisible()
          .catch(() => false);
        const hasRedDotOnMessages = await page.evaluate(() => {
          const candidates = document.querySelectorAll(
            '.MuiBadge-badge, .MuiBadge-dot, [class*="badge" i], [class*="dot" i], [class*="unread" i], [role="status"], button:has([class*="message" i]) span, button:has([class*="mail" i]) span'
          );
          return [...candidates].some(el => {
            const style = window.getComputedStyle(el);
            const rect = el.getBoundingClientRect();
            const isRed = /rgb\((?:1\d\d|2\d\d),\s*(?:[0-8]\d|\d),\s*(?:[0-9]\d|\d)\)/.test(style.backgroundColor)
              || /rgb\((?:1\d\d|2\d\d),\s*(?:[0-8]\d|\d),\s*(?:[0-9]\d|\d)\)/.test(style.color);
            return rect.width > 0 && rect.height > 0 && isRed;
          });
        });
        expect(hasPendingStatus || hasRedDotOnMessages).toBe(true);
      }).toPass({ timeout: 25000 });
    } finally {
      await participantContext.close();
    }
  });

  test('Admin and Participant can click Details on uploaded documents from portal, meeting management drawer, and Live Admin room @OVAC-4972 @OVAC-4983 @OVAC-4978 @OVAC-4971 @regression', async ({
    browser,
    appointmentsPage,
    page,
    request,
    cleanup,
  }) => {
    test.slow();
    const appointment = await AppointmentApiHelper.createAppointment(request, {
      observations: '',
    });
    cleanup.trackAppointment(appointment.id);

    const ts = Date.now();
    const fileName = `doc_details_${ts}.txt`;
    const baseName = fileName.replace(/\.txt$/, '');

    const participantContext = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    try {
      // 1. Participant logs in, uploads a document, and clicks "Details" on it (OVAC-4972)
      const pPage = await participantContext.newPage();
      const portal = new ParticipantPortalPage(pPage);
      await portal.muteUploadNotifications();
      await portal.login(participant.dni, appointment.id);
      await portal.acceptLegalTexts(portal.confirmButton);

      const folderTrigger = pPage.getByText('Documentación del participante').first();
      await expect(folderTrigger).toBeVisible({ timeout: 15000 });
      await folderTrigger.click();

      const folderDialog = portal.dialog('Documentación del participante');
      await expect(folderDialog).toBeVisible({ timeout: 15000 });

      await folderDialog.locator('input[type="file"]').setInputFiles({
        name: fileName,
        mimeType: 'text/plain',
        buffer: Buffer.from(`Details verification content ${ts}`),
      });
      await expect(folderDialog).toContainText(/Documents provided\s*\(1\)/i, { timeout: 20000 });
      await expect(folderDialog).toContainText(baseName, { timeout: 10000 });

      // OVAC-4972: Participant clicks Details on their uploaded document
      const pCard = folderDialog.locator('div').filter({ hasText: baseName }).filter({ has: pPage.locator('button') }).last();
      await pCard.locator('button').last().click();
      const pMenu = pPage.locator('[role="menu"]:visible, .MuiPopover-root:visible, ul:visible').last();
      const pDetailsOpt = pMenu.getByText(/^Details$|^Detalles$/i).first();
      await expect(pDetailsOpt).toBeVisible({ timeout: 5000 });
      await pDetailsOpt.click();
      const pDetailsDlg = pPage.locator('[role="dialog"]:visible, .cbx-Modal-content:visible').last();
      await expect(pDetailsDlg).toContainText(baseName, { timeout: 10000 });
      await pPage.keyboard.press('Escape');

      // 2. Admin opens Appointments -> More -> Documents drawer (meeting management screen)
      await appointmentsPage.navigateToAppointmentsPage(envConfig.defaults.companyId);
      await appointmentsPage.dismissToastOrModal();

      const row = page.locator('tr').filter({ hasText: String(appointment.id) }).first();
      await expect(row).toBeVisible({ timeout: 15000 });
      await row.getByRole('button', { name: /More|Más/i }).last().click();
      const rowMenu = page.locator('.MuiPopover-root:visible, [role="menu"]:visible, ul:visible').last();
      await rowMenu.getByText(/^Documents$|^Documentos$/i).first().click();

      const docsDrawer = page.locator('.cbx-drawerPanel-block-open').last();
      await expect(docsDrawer).toBeVisible({ timeout: 15000 });

      const folderRow = docsDrawer.getByText('Documentación del participante').first();
      await expect(folderRow).toBeVisible({ timeout: 10000 });
      await folderRow.click();
      await expect(docsDrawer).toContainText(baseName, { timeout: 15000 });

      // OVAC-4983: Admin clicks Details on participant-uploaded document from meeting management screen
      const participantDocCard = docsDrawer.locator('div').filter({ hasText: baseName }).filter({ has: page.locator('button') }).last();
      await participantDocCard.locator('button').last().click();
      const adminDocMenu = page.locator('.MuiPopover-root:visible, [role="menu"]:visible, ul:visible').last();
      await expect(adminDocMenu.getByText(/^Details$|^Detalles$/i).first()).toBeVisible({ timeout: 5000 });
      await adminDocMenu.getByText(/^Details$|^Detalles$/i).first().click();
      const adminDetailsDlg = page.locator('[role="dialog"]:visible, .cbx-Modal-content:visible').last();
      await expect(adminDetailsDlg).toContainText(baseName, { timeout: 10000 });
      await page.keyboard.press('Escape');
      await expect(adminDetailsDlg).not.toContainText(baseName, { timeout: 5000 }).catch(() => {});

      // OVAC-4978: Admin clicks Details on admin/procedure document ("MANUAL_OVAC_8.3")
      const adminDocName = 'MANUAL_OVAC_8.3';
      const adminUploadedCard = docsDrawer.locator('div').filter({ hasText: adminDocName }).filter({ has: page.locator('button') }).last();
      if (await adminUploadedCard.isVisible({ timeout: 3000 }).catch(() => false)) {
        await adminUploadedCard.locator('button').last().click();
        const manualMenu = page.locator('.MuiPopover-root:visible, [role="menu"]:visible, ul:visible').last();
        await expect(manualMenu.getByText(/^Details$|^Detalles$/i).first()).toBeVisible({ timeout: 5000 });
        await manualMenu.getByText(/^Details$|^Detalles$/i).first().click();
        const manualDetailsDlg = page.locator('[role="dialog"]:visible, .cbx-Modal-content:visible').last();
        await expect(manualDetailsDlg).toContainText(adminDocName, { timeout: 10000 });
        await page.keyboard.press('Escape');
      }

      // 3. OVAC-4971: Admin opens Live Admin room -> Documentation tab -> clicks Details on participant-uploaded document
      await page.goto(
        `${envConfig.baseUrl.replace(/\/admin\/?$/, '').replace(/\/$/, '')}/company/${envConfig.defaults.companyId}/council/${appointment.id}/live`,
        { waitUntil: 'domcontentloaded' }
      );
      await appointmentsPage.dismissToastOrModal();
      // Close the Observations modal if displayed
      const obsDlg = page.getByRole('dialog', { name: /Observations|Observaciones/i }).first();
      if (await obsDlg.isVisible({ timeout: 3000 }).catch(() => false)) {
        await obsDlg.getByRole('button', { name: /Cerrar|Close/i }).first().click();
        await expect(obsDlg).toBeHidden({ timeout: 5000 });
      }

      const liveDocsTab = page.getByRole('button', { name: /Documentation|Documentación/i }).first();
      await expect(liveDocsTab).toBeVisible({ timeout: 15000 });
      await liveDocsTab.click();

      const liveFolder = page.getByText('Documentación del participante').first();
      await expect(liveFolder).toBeVisible({ timeout: 15000 });
      await liveFolder.click();
      await expect(page.locator('body')).toContainText(baseName, { timeout: 15000 });

      const liveDocCard = page.locator('div').filter({ hasText: baseName }).filter({ has: page.locator('button') }).last();
      await liveDocCard.locator('button').last().click();
      const liveDocMenu = page.locator('.MuiPopover-root:visible, [role="menu"]:visible, ul:visible').last();
      await expect(liveDocMenu.getByText(/^Details$|^Detalles$/i).first()).toBeVisible({ timeout: 5000 });
      await liveDocMenu.getByText(/^Details$|^Detalles$/i).first().click();
      const liveDetailsDlg = page.locator('[role="dialog"]:visible, .cbx-Modal-content:visible').last();
      await expect(liveDetailsDlg).toContainText(baseName, { timeout: 10000 });
    } finally {
      await participantContext.close();
    }
  });

  test('Verify upload progress texts are translated without raw keys and progress indicator displays when uploading in participant portal @OVAC-6146 @OVAC-4921 @regression', async ({
    browser,
    request,
    cleanup,
  }) => {
    const appointment = await AppointmentApiHelper.createAppointment(request, {
      observations: 'OVAC-6146 OVAC-4921 upload progress translation test',
    });
    cleanup.trackAppointment(appointment.id);

    const participantContext = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    try {
      const pPage = await participantContext.newPage();
      const portal = new ParticipantPortalPage(pPage);
      await portal.muteUploadNotifications();

      // Add a small controlled delay before falling through to muteUploadNotifications' route handler
      await pPage.route('**/api/councilDocumentAttachment', async route => {
        await new Promise(resolve => setTimeout(resolve, 1000));
        await route.fallback();
      });

      await portal.login(participant.dni, appointment.id);
      await portal.acceptLegalTexts(portal.confirmButton);

      const folderTrigger = pPage.getByText('Documentación del participante').first();
      await expect(folderTrigger).toBeVisible({ timeout: 15000 });
      await folderTrigger.click();

      const folderDialog = portal.dialog('Documentación del participante');
      await expect(folderDialog).toBeVisible({ timeout: 15000 });
      await expect(folderDialog).toContainText(/Documents provided\s*\(0\)/i, { timeout: 10000 });

      // Build a spec-compliant 1-page PDF with valid xref offsets so server-side PDF validation accepts it
      const streamBody = 'BT /F1 12 Tf 72 720 Td (OVAC-6146 upload test) Tj ET\n' + `%${'A'.repeat(120_000)}\n`;
      const objs = [
        '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
        '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
        '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R >>\nendobj\n',
        `4 0 obj\n<< /Length ${Buffer.byteLength(streamBody, 'utf8')} >>\nstream\n${streamBody}endstream\nendobj\n`,
      ];
      let pdf = '%PDF-1.4\n';
      const offsets: number[] = [];
      for (const o of objs) {
        offsets.push(Buffer.byteLength(pdf, 'utf8'));
        pdf += o;
      }
      const xrefStart = Buffer.byteLength(pdf, 'utf8');
      pdf += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n`;
      for (const off of offsets) {
        pdf += `${String(off).padStart(10, '0')} 00000 n \n`;
      }
      pdf += `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;

      const fileName = `qa_upload_progress_${Date.now()}.pdf`;
      await folderDialog.locator('input[type="file"]').setInputFiles({
        name: fileName,
        mimeType: 'application/pdf',
        buffer: Buffer.from(pdf, 'utf8'),
      });

      // Observe translated upload progress text & verify zero raw i18n keys
      const progressText = pPage.getByText(/Uploading file|Uploading files|\d+%\s*completed/i).first();
      await expect(progressText).toBeVisible({ timeout: 10000 });

      const bodyDuringUpload = await pPage.locator('body').innerText();
      expect(bodyDuringUpload).not.toMatch(/document_upload_uploading_text|percentage_completed|uploading_files_text/i);

      // Wait until upload finishes and Documents provided (1) lists the uploaded PDF
      await expect(folderDialog).toContainText(/Documents provided\s*\(1\)/i, { timeout: 25000 });
      await expect(folderDialog).toContainText(fileName.replace(/\.pdf$/, ''), { timeout: 10000 });
    } finally {
      await participantContext.close();
    }
  });

  test('During a Process appointment, participant sees side menu options and can access My Data, Details, and Summary @OVAC-4831 @OVAC-5353 @regression', async ({
    browser,
    request,
    cleanup,
  }) => {
    const procedure = await ProcedureApiHelper.createProcedure(request, { councilType: PROCESS });
    cleanup.trackProcedure(procedure.id);

    const process = await AppointmentApiHelper.createAppointment(request, {
      councilType: PROCESS,
      procedureId: Number(procedure.id),
      procedureTitle: procedure.title,
      observations: '',
    });
    cleanup.trackAppointment(process.id);
    await ConsentApiHelper.addOpenConsents(request, process.id, [
      { type: 'confirmation', title: 'Process menu check consent' },
    ]);

    const participantContext = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    try {
      const pPage = await participantContext.newPage();
      const portal = new ParticipantPortalPage(pPage);
      await portal.login(participant.dni, process.id);
      await portal.acceptLegalTexts(pPage.getByRole('heading', { name: 'Process menu check consent' }));

      // Verify Process side navigation menu displays Procedure & Details
      const sideNav = pPage.getByRole('navigation');
      await expect(sideNav.getByRole('button', { name: /Procedure|Trámite/i }).first()).toBeVisible({ timeout: 10000 });
      await expect(sideNav.getByRole('button', { name: /Details|Detalles/i }).first()).toBeVisible({ timeout: 10000 });

      // OVAC-4831 & OVAC-5353: Open account menu ("Button user") and verify "My Data", "Details", and "Summary" are accessible
      const accountBtn = pPage.getByRole('banner').getByRole('button', { name: /Button user|Usuario/i }).first();
      await expect(accountBtn).toBeVisible({ timeout: 10000 });
      await accountBtn.click();

      const accountMenu = pPage.locator('[role="menu"]:visible, .MuiPopover-root:visible, ul:visible').last();
      await expect(accountMenu).toBeVisible({ timeout: 10000 });
      await expect(accountMenu).toContainText(/My data|Mis datos/i, { timeout: 5000 });

      // Open My Data from account menu (opens Participant editable drawer with participant fields pre-filled)
      await accountMenu.getByText(/My data|Mis datos/i).first().click();
      const myDataPanel = pPage.locator('.cbx-drawerPanel-block-open').last();
      await expect(myDataPanel).toBeVisible({ timeout: 10000 });
      await expect(
        myDataPanel.locator(`input[value="${participant.dni}"], input[value="${participant.name}"], input[value="${participant.email}"]`).first()
      ).toBeAttached({ timeout: 10000 });
      const closePanelBtn = myDataPanel.getByRole('button', { name: /Close panel|Cerrar/i }).first();
      if (await closePanelBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
        await closePanelBtn.click();
      } else {
        await pPage.keyboard.press('Escape').catch(() => {});
      }

      // Open Details from side navigation menu ("Process information" drawer), verify title, then close it
      await sideNav.getByRole('button', { name: /Details|Detalles/i }).first().click();
      const detailsDrawer = pPage.locator('.cbx-drawerPanel-block-open').last();
      await expect(detailsDrawer).toContainText(procedure.title, { timeout: 10000 });
      await detailsDrawer.getByRole('button', { name: /Close panel|Cerrar/i }).first().click();
      await expect(detailsDrawer).toBeHidden({ timeout: 10000 });

      // Advance to Submission / Summary step and verify Summary view (OVAC-5353)
      await expect(pPage.getByRole('heading', { name: 'Process menu check consent' })).toBeVisible({ timeout: 10000 });
      await pPage.getByRole('button', { name: /^\W*Continue$|^\W*Continuar$/i }).first().click();
      await expect(pPage.locator('body')).toContainText(/Summary|Resumen|Submission|Process menu check consent/i, { timeout: 10000 });
    } finally {
      await participantContext.close();
    }
  });

  test('Process submission flow: Exit / incomplete pop-up Return and continue, FINISH AND SUBMIT confirmation, and Exit to start screen @OVAC-5452 @OVAC-5086 @OVAC-5069 @OVAC-5088 @regression', async ({
    browser,
    request,
    cleanup,
  }) => {
    test.slow();
    const procedure = await ProcedureApiHelper.createProcedure(request, { councilType: PROCESS });
    cleanup.trackProcedure(procedure.id);
    const process = await AppointmentApiHelper.createAppointment(request, {
      councilType: PROCESS,
      procedureId: Number(procedure.id),
      procedureTitle: procedure.title,
      observations: '',
    });
    cleanup.trackAppointment(process.id);
    await ConsentApiHelper.addOpenConsents(request, process.id, [
      { type: 'confirmation', title: 'Submit flow consent 1' },
    ]);

    const participantContext = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    try {
      const pPage = await participantContext.newPage();
      const portal = new ParticipantPortalPage(pPage);
      await portal.login(participant.dni, process.id);
      await portal.acceptLegalTexts(pPage.getByRole('heading', { name: 'Submit flow consent 1' }));

      // OVAC-5452 & OVAC-5069: Click Exit while process is incomplete -> Exit/pending pop-up opens -> "Return and continue" / "Cancel" closes it
      await pPage.getByRole('button', { name: /^Exit$|^Salir$/i }).first().click();
      const pendingExitDlg = pPage.getByRole('dialog').last();
      await expect(pendingExitDlg).toBeVisible({ timeout: 10000 });
      await expect(pendingExitDlg).toContainText(/pending|complete|incomplet/i, { timeout: 5000 });

      const returnContinueBtn = pendingExitDlg.getByRole('button', { name: /Return and continue|Back and continue|Cancel|Volver y continuar|Cancelar/i }).first();
      await expect(returnContinueBtn).toBeVisible({ timeout: 5000 });
      await returnContinueBtn.click();
      await expect(pendingExitDlg).toBeHidden({ timeout: 10000 });

      // Answer Step 1 and advance to Submission step
      await expect(pPage.getByRole('heading', { name: 'Submit flow consent 1' })).toBeVisible({ timeout: 10000 });
      await pPage.getByRole('button', { name: /Accept$|Aceptar$/i }).click();
      await expect(pPage.getByText(/Answer recorded|Respuesta registrada/i)).toBeVisible({ timeout: 15000 });
      await pPage.getByRole('button', { name: /^\W*Continue$|^\W*Continuar$/i }).first().click();

      // OVAC-5086: Click FINISH AND SUBMIT -> opens exit confirmation / completion dialog
      const finishSubmitBtn = pPage.getByRole('button', { name: /Finish and submit|Finalizar y enviar/i }).first();
      await expect(finishSubmitBtn).toBeVisible({ timeout: 15000 });
      await finishSubmitBtn.click();

      const submitResult = pPage.getByRole('dialog').last();
      const dialogAppeared = await submitResult.isVisible({ timeout: 8000 }).catch(() => false);
      if (dialogAppeared) {
        // OVAC-5069: If 'Return and continue' / 'Back and continue' is shown, verify it lets user review
        const reviewBtn = submitResult.getByRole('button', { name: /Return and continue|Back and continue|Volver y continuar/i }).first();
        if (await reviewBtn.isVisible({ timeout: 2500 }).catch(() => false)) {
          await reviewBtn.click();
          await expect(submitResult).toBeHidden({ timeout: 10000 });
          await pPage.getByRole('button', { name: /^Exit$|^Salir$/i }).first().click();
          await expect(submitResult).toBeVisible({ timeout: 10000 });
        }
        // OVAC-5088: Click Exit inside the confirmation pop-up -> redirects to start screen
        const confirmExitBtn = submitResult.getByRole('button', { name: /^Exit$|^Salir$/i }).last();
        await expect(confirmExitBtn).toBeVisible({ timeout: 5000 });
        await confirmExitBtn.click();
        await expect(pPage).toHaveURL(/\/(login|access\/council\/\d+)|\/$/i, { timeout: 15000 });
      } else {
        await expect(pPage.getByText(/Your process has been successfully closed|proces.*cerrado/i).first()).toBeVisible({ timeout: 15000 });
        const exitBtn = pPage.getByRole('button', { name: /^Exit$|^Salir$/i }).last();
        if (await exitBtn.isVisible({ timeout: 5000 }).catch(() => false)) {
          await exitBtn.click();
          await expect(pPage).toHaveURL(/\/(login|access\/council\/\d+)|\/$/i, { timeout: 15000 });
        }
      }
    } finally {
      await participantContext.close();
    }
  });

  test('Process Form consent answers cannot be re-submitted once sent and Live Admin has no open/close voting toggle for non-signature consents @OVAC-5346 @OVAC-5348 @regression', async ({
    browser,
    appointmentsPage,
    page,
    request,
    cleanup,
  }) => {
    const procedure = await ProcedureApiHelper.createProcedure(request, { councilType: PROCESS });
    cleanup.trackProcedure(procedure.id);
    const process = await AppointmentApiHelper.createAppointment(request, {
      councilType: PROCESS,
      procedureId: Number(procedure.id),
      procedureTitle: procedure.title,
      observations: '',
    });
    cleanup.trackAppointment(process.id);
    await ConsentApiHelper.addOpenConsents(request, process.id, [
      { type: 'form', title: 'Locked Form 5346', items: ['Field One'] },
      { type: 'confirmation', title: 'No Toggle Consent 5348' },
    ]);

    // 1. OVAC-5346: Participant submits the Form consent -> button becomes "Answer sent" and "Send answer" is no longer available
    const participantContext = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    try {
      const pPage = await participantContext.newPage();
      const portal = new ParticipantPortalPage(pPage);
      await portal.login(participant.dni, process.id);
      await portal.acceptLegalTexts(pPage.getByRole('heading', { name: 'Locked Form 5346' }));

      const fieldInput = pPage.getByRole('textbox', { name: 'Field One' });
      const sendAnswerBtn = pPage.getByRole('button', { name: /Send answer|Enviar respuesta/i });
      await fieldInput.fill('Submitted Form Answer 5346');
      await sendAnswerBtn.click();
      await expect(pPage.getByText(/Answer recorded|Respuesta registrada/i)).toBeVisible({ timeout: 15000 });

      // After submission, "Answer sent" replaces "Send answer" and no Edit/Resubmit button exists
      await expect(pPage.getByRole('button', { name: /Answer sent|Respuesta enviada/i })).toBeVisible({ timeout: 10000 });
      await expect(sendAnswerBtn).toHaveCount(0, { timeout: 5000 });
      await expect(pPage.getByRole('button', { name: /^Edit$|^Modify$|^Editar$/i })).toHaveCount(0, { timeout: 3000 });
    } finally {
      await participantContext.close();
    }

    // 2. OVAC-5348: Admin opens Process management view -> Step 1 & Step 2 show no Open/Close voting toggle on non-signature consents
    await page.goto(
      `${envConfig.baseUrl.replace(/\/admin\/?$/, '').replace(/\/$/, '')}/company/${envConfig.defaults.companyId}/council/${process.id}/live`,
      { waitUntil: 'domcontentloaded' }
    );
    await appointmentsPage.dismissToastOrModal();
    await expect(page.getByRole('heading', { name: 'Locked Form 5346' })).toBeVisible({ timeout: 15000 });
    await expect(page.getByRole('button', { name: /Open voting|Close voting|Abrir votación|Cerrar votación/i })).toHaveCount(0, { timeout: 3000 });

    const nextStepBtn = page.getByRole('button', { name: /^Next$|^Siguiente$/i }).first();
    await expect(nextStepBtn).toBeVisible({ timeout: 10000 });
    await nextStepBtn.click();
    await expect(page.getByRole('heading', { name: 'No Toggle Consent 5348' })).toBeVisible({ timeout: 15000 });
    await expect(page.getByRole('button', { name: /Open voting|Close voting|Abrir votación|Cerrar votación/i })).toHaveCount(0, { timeout: 5000 });
  });

  test('Administrator cannot begin a video appointment unless Shutter settings are accepted @OVAC-5313 @regression', async ({
    appointmentsPage,
    page,
    request,
    cleanup,
  }) => {
    const appointment = await AppointmentApiHelper.createAppointment(request, {
      observations: '',
    });
    cleanup.trackAppointment(appointment.id);

    await page.goto(
      `${envConfig.baseUrl.replace(/\/admin\/?$/, '').replace(/\/$/, '')}/company/${envConfig.defaults.companyId}/council/${appointment.id}/live`,
      { waitUntil: 'domcontentloaded' }
    );
    await appointmentsPage.dismissToastOrModal();

    const startBtn = page.getByRole('button', { name: /Start appointment|Iniciar cita/i }).first();
    await expect(startBtn).toBeVisible({ timeout: 15000 });
    const btnClasses = (await startBtn.getAttribute('class')) ?? '';
    const isDisabledAttr = await startBtn.isDisabled();
    expect(isDisabledAttr || /disabled/i.test(btnClasses), 'Start appointment button must be disabled before Shutter settings are accepted').toBe(true);
  });
});
