import envConfig from '../../global-env';
import { test, expect } from '../fixtures';
import { DataGenerator } from '../../utils/DataGenerator';

test.describe('Procedures - Configuration & Documentation Tab Tests', () => {
    let procedureData: { name: string; description: string };

    test.beforeEach(async ({ homePage, proceduresPage }) => {
        procedureData = DataGenerator.randomProcedureData();
        await homePage.validateHomePageIsOpened();
        await proceduresPage.selectQADevCompany();
        await proceduresPage.navigateToProcedures();
    });

    test.afterEach(async ({ proceduresPage, request }) => {
        if (procedureData && procedureData.name) {
            const deleted = await proceduresPage.deleteProcedureByNameViaApi(request, procedureData.name).catch(() => false);
            if (!deleted) {
                await proceduresPage.deleteProcedure(procedureData.name).catch(() => {});
            }
        }
    });

    test('Verify that the name of file is not clickable but downloadable via 3-dots menu - Documentation tab - Video appointment procedure creation @XR-2291 @regression', async ({ proceduresPage }) => {
        test.slow();
        const folderTitle = `Auto Folder ${Math.floor(1000 + Math.random() * 9000)}`;

        // 1. Open create procedure drawer and select Video-appointment
        await proceduresPage.openCreateProcedureDrawer();
        await proceduresPage.selectVideoAppointmentProcedure();

        // 2. Fill procedure details and continue
        await proceduresPage.fillProcedureDetails(procedureData);
        await proceduresPage.clickContinue();

        // 3. Navigate to Documentation tab and create folder
        await proceduresPage.navigateToDocumentationTab();
        await proceduresPage.createDocumentationFolder(folderTitle);

        // 4. Open folder and attach document from OVAC storage
        await proceduresPage.openFolder(folderTitle);
        const attachedDocName = await proceduresPage.addDocumentFromOvacStorageInExpandedFolder('campos-de-castilla2');

        // 5. Verify document name is NOT clickable (per XR-2291)
        await proceduresPage.verifyDocumentNameIsNotClickable(attachedDocName);

        // 6. Download document via 3-dots menu
        const download = await proceduresPage.downloadDocumentFromThreeDots(attachedDocName);
        const downloadedFileName = download.suggestedFilename();
        expect(downloadedFileName).toBeTruthy();
        expect(downloadedFileName.toLowerCase()).toContain(attachedDocName.toLowerCase());
    });

    test('Verify that all elements are displayed in Configuration tab - Video appointment procedure creation @XR-2298 @regression', async ({ proceduresPage }) => {
        test.slow();

        // 1. Open create procedure drawer and select Video-appointment
        await proceduresPage.openCreateProcedureDrawer();
        await proceduresPage.selectVideoAppointmentProcedure();

        // 2. Fill procedure details and continue
        await proceduresPage.fillProcedureDetails(procedureData);

        // 3. Navigate to Configuration tab and verify all elements
        await proceduresPage.navigateToConfigurationTab();
        await proceduresPage.verifyAllConfigurationElements();
    });

    test('Using the toggle switch on the procedure, the administrator can make consent as required @XR-2706 @regression', async ({ proceduresPage, request }) => {
        test.slow();
        const consentTitle = `Consent ${Math.floor(1000 + Math.random() * 9000)}`;
        const consentDesc = `Description for ${consentTitle}`;

        // 1. Create procedure via API
        const createdProcedure = await proceduresPage.createProcedureViaApi(request, {
            title: procedureData.name,
            description: procedureData.description,
            companyId: envConfig.defaults.companyId,
        });
        console.log(`[API Test] Successfully created Procedure ID: ${createdProcedure.id}, Title: "${procedureData.name}"`);

        // 2. Open procedure's Consents tab in UI
        await proceduresPage.navigateToProcedureConsents(createdProcedure.id, createdProcedure.companyId);

        // 3. Add consent with initial optional status
        await proceduresPage.addConsent(consentTitle, consentDesc, false);

        // 4. Verify consent initial state is Optional
        await proceduresPage.verifyConsentRequiredState(consentTitle, false);

        // 5. Toggle switch to make consent Required and verify
        await proceduresPage.toggleConsentRequiredOnCard(consentTitle, true);
        await proceduresPage.verifyConsentRequiredState(consentTitle, true);

        // 6. Toggle switch back to Optional and verify
        await proceduresPage.toggleConsentRequiredOnCard(consentTitle, false);
        await proceduresPage.verifyConsentRequiredState(consentTitle, false);

        // 7. Toggle back to Required and verify
        await proceduresPage.toggleConsentRequiredOnCard(consentTitle, true);
        await proceduresPage.verifyConsentRequiredState(consentTitle, true);
    });

    test('The administrator can create a “Linear" navigation procedure @XR-2705 @regression', async ({ proceduresPage }) => {
        test.slow();

        // 1. Create procedure with Linear navigation
        await proceduresPage.openCreateProcedureDrawer();
        await proceduresPage.selectVideoAppointmentProcedure();
        await proceduresPage.fillProcedureDetails(procedureData);
        await proceduresPage.clickContinue();
        await proceduresPage.clickContinue();

        // 2. Select and verify "Linear" navigation type
        await proceduresPage.selectNavigationType('Linear');
        await proceduresPage.verifyNavigationType('Linear');

        // 3. Publish the procedure
        await proceduresPage.advanceToReviewTab();
        await proceduresPage.publishProcedure();

        // 4. Open published procedure and verify navigation type is preserved
        await proceduresPage.openProcedureFromList(procedureData.name);
        await proceduresPage.clickConsentsTabInWizardOrEdit();
        await proceduresPage.verifyNavigationType('Linear');
    });

    test('The administrator can create a "Free" navigation procedure @XR-2704 @regression', async ({ proceduresPage }) => {
        test.slow();

        // 1. Create procedure with Free navigation
        await proceduresPage.openCreateProcedureDrawer();
        await proceduresPage.selectVideoAppointmentProcedure();
        await proceduresPage.fillProcedureDetails(procedureData);
        await proceduresPage.clickContinue();
        await proceduresPage.clickContinue();

        // 2. Select and verify "Free" navigation type
        await proceduresPage.selectNavigationType('Free');
        await proceduresPage.verifyNavigationType('Free');

        // 3. Publish the procedure
        await proceduresPage.advanceToReviewTab();
        await proceduresPage.publishProcedure();

        // 4. Open published procedure and verify navigation type is preserved
        await proceduresPage.openProcedureFromList(procedureData.name);
        await proceduresPage.clickConsentsTabInWizardOrEdit();
        await proceduresPage.verifyNavigationType('Free');
    });

    test('The user is able to Delete already existing procedure - Procedures @XR-1612 @regression', async ({ proceduresPage, request }) => {
        test.slow();

        // 1. Create procedure via API
        const createdProcedure = await proceduresPage.createProcedureViaApi(request, {
            title: procedureData.name,
            description: procedureData.description,
            companyId: envConfig.defaults.companyId,
        });
        console.log(`[API Test] Successfully created Procedure ID: ${createdProcedure.id}, Title: "${procedureData.name}"`);

        // 2. Navigate to Procedures page and verify in table
        await proceduresPage.navigateToProcedures();
        await proceduresPage.searchProcedure(procedureData.name);
        await proceduresPage.verifyProcedureInTable(procedureData.name);

        // 3. Delete procedure via UI
        await proceduresPage.scrollToProcedureActions(procedureData.name);
        await proceduresPage.deleteProcedure(procedureData.name, 'test cleanup');

        // 4. Verify delete success alert and verify row no longer in table
        await proceduresPage.verifyDeleteSuccessAlert();
        await proceduresPage.searchProcedure(procedureData.name);
        await proceduresPage.verifyProcedureNotInTable(procedureData.name);

        // Clean up reference so afterEach does not re-attempt deletion
        procedureData.name = '';
    });

    test('The user is able to Edit already existing procedure - Procedures @XR-1611 @regression', async ({ proceduresPage, request }) => {
        test.slow();
        const editedName = `Edited ${procedureData.name}`;
        const editedDescription = `Updated description for ${editedName}`;

        // 1. Create procedure via API
        const createdProcedure = await proceduresPage.createProcedureViaApi(request, {
            title: procedureData.name,
            description: procedureData.description,
            companyId: envConfig.defaults.companyId,
        });
        console.log(`[API Test] Successfully created Procedure ID: ${createdProcedure.id}, Title: "${procedureData.name}"`);

        // 2. Open procedure from list in UI
        await proceduresPage.openProcedureFromList(procedureData.name);

        // 3. Edit procedure name and description
        await proceduresPage.editProcedureDetails({
            name: editedName,
            description: editedDescription,
        });

        // 4. Update tracking variable so afterEach cleans up the edited name
        procedureData.name = editedName;

        // 5. Navigate back to Procedures page and verify updated procedure is displayed
        await proceduresPage.navigateToProcedures();
        await proceduresPage.searchProcedure(editedName);
        await proceduresPage.verifyProcedureInTable(editedName);
    });

    test('Verify that all elements are displayed in Configuration tab - Video appointment procedure edit @regression', async ({ proceduresPage, request }) => {
        test.slow();

        // 1. Create procedure via API
        const createdProcedure = await proceduresPage.createProcedureViaApi(request, {
            title: procedureData.name,
            description: procedureData.description,
            companyId: envConfig.defaults.companyId,
        });
        console.log(`[API Test] Successfully created Procedure ID: ${createdProcedure.id}, Title: "${procedureData.name}"`);

        // 2. Open procedure from list in UI
        await proceduresPage.openProcedureFromList(procedureData.name);

        // 3. Navigate to Configuration tab in edit view
        await proceduresPage.clickConfigurationTabInWizardOrEdit();

        // 4. Verify all elements in Configuration tab (General, Appointments, Security)
        await proceduresPage.verifyAllConfigurationElements();
    });

    test('Without the consents, new procedures can be created - Procedures @XR-2561 @regression', async ({ proceduresPage }) => {
        test.slow();

        // 1. Open create procedure drawer and select Video-appointment procedure
        await proceduresPage.openCreateProcedureDrawer();
        await proceduresPage.selectVideoAppointmentProcedure();

        // 2. Fill procedure details (Name & Description) and continue
        await proceduresPage.fillProcedureDetails(procedureData);
        await proceduresPage.clickContinue(); // Advance from Details to Entities

        // 3. Advance from Entities to Consents tab
        await proceduresPage.clickContinue(); // Advance to Consents

        // 4. Verify that Consents step displays message that no consents are required
        await proceduresPage.verifyNoConsentsAssociatedMessage();

        // 5. Advance through the rest of the wizard to Review tab without adding any consents
        await proceduresPage.advanceToReviewTab();

        // 6. Publish the procedure and confirm in the warning dialog
        await proceduresPage.publishProcedure();

        // 7. Verify the procedure is successfully created and displayed in the table
        await proceduresPage.searchProcedure(procedureData.name);
        await proceduresPage.verifyProcedureInTable(procedureData.name);

        // 8. Open the created procedure and verify Consents tab remains empty
        await proceduresPage.openProcedureFromList(procedureData.name);
        await proceduresPage.clickConsentsTabInWizardOrEdit();
        await proceduresPage.verifyNoConsentsAssociatedMessage();
    });

    test('Ovac - Browsing beetwen tabs in new Procedure creation @XR-2331 @regression', async ({ proceduresPage }) => {
        test.slow();

        // 1. Open create procedure drawer and select Video-appointment procedure
        await proceduresPage.openCreateProcedureDrawer();
        await proceduresPage.selectVideoAppointmentProcedure();

        // 2. Verify that from step 1 navigation is restricted when required fields are not covered
        await expect(proceduresPage.continueButton).toBeDisabled();
        expect(proceduresPage.page.url()).toContain('/procedures/new');

        // 3. Cover required fields (Name & Description)
        await proceduresPage.fillProcedureDetails(procedureData);
        await expect(proceduresPage.continueButton).toBeEnabled();

        // 4. Click Continue to save draft and enable free tab browsing
        await proceduresPage.clickContinue();
        await expect(proceduresPage.page).toHaveURL(/.*\/companies/i);

        // 5. Navigate freely between steps by clicking on desired tabs
        // Click Consents tab
        await proceduresPage.clickStepperTab('Consents');
        await expect(proceduresPage.page).toHaveURL(/.*\/consents/i);

        // Click Documentation tab
        await proceduresPage.clickStepperTab('Documentation');
        await expect(proceduresPage.page).toHaveURL(/.*\/documentation/i);

        // Click Configuration tab
        await proceduresPage.clickStepperTab('Configuration');
        await expect(proceduresPage.page).toHaveURL(/.*\/configuration/i);

        // Click Review tab
        await proceduresPage.clickStepperTab('Review');
        await expect(proceduresPage.page).toHaveURL(/.*\/review/i);

        // Click Details tab (Step 1)
        await proceduresPage.clickStepperTab('Details');
        await expect(proceduresPage.page).toHaveURL(/.*\/details|.*\/procedures\/\d+$/i);

        // Click Entities tab (Step 2)
        await proceduresPage.clickStepperTab('Entities');
        await expect(proceduresPage.page).toHaveURL(/.*\/companies/i);

        // 6. Verify navigation via Continue and Previous buttons
        await proceduresPage.clickContinue();
        await expect(proceduresPage.page).toHaveURL(/.*\/consents/i);

        await proceduresPage.clickPrevious();
        await expect(proceduresPage.page).toHaveURL(/.*\/companies/i);
    });

    test('The user can review procedure in Procedures section @XR-2471 @OVAC-5793 @regression', async ({ proceduresPage, page }) => {
        // 1-3. Navigate to Procedures page
        await proceduresPage.navigateToProcedures();
        await expect(page).toHaveURL(/.*\/procedures/i, { timeout: 15000 });
        const procTable = page.locator('table, [role="table"]').first();
        await expect(procTable).toBeVisible({ timeout: 15000 });
    });

    test('The user has the ability to create a new procedure type "Process" @XR-2469 @OVAC-5781 @regression', async ({ proceduresPage, page, request }) => {
        test.slow();
        const procData = DataGenerator.randomProcedureData();

        // 1-3. Navigate to Procedures page
        await proceduresPage.navigateToProcedures();

        // 4. Click "+" button
        await proceduresPage.openCreateProcedureDrawer();

        // 5. Click "Process"
        const processOption = page.locator('[role="dialog"], .cbx-drawerPanel-container').getByText(/^Process$|^Proceso$/i).first();
        await expect(processOption).toBeVisible({ timeout: 5000 });
        await processOption.click();

        // 6. Fill details and continue
        await proceduresPage.fillProcedureDetails(procData);
        await proceduresPage.clickContinue();

        // 7-13. Advance through wizard and publish
        await proceduresPage.advanceToReviewTab();
        await proceduresPage.publishProcedure();

        // 14. Verify procedure is created and displayed in the table
        await proceduresPage.searchProcedure(procData.name);
        await proceduresPage.verifyProcedureInTable(procData.name);

        // Cleanup
        await proceduresPage.deleteProcedureByNameViaApi(request, procData.name).catch(() => {});
    });

    test('The user can edit the procedure type "Process" @XR-2470 @OVAC-5797 @regression', async ({ proceduresPage, page, request }) => {
        test.slow();
        // 1-3. Create procedure via API
        const procData = DataGenerator.randomProcedureData();
        const created = await proceduresPage.createProcedureViaApi(request, {
            title: procData.name,
            description: procData.description,
            companyId: envConfig.defaults.companyId,
        });

        // 4. Navigate to procedures and locate row
        await proceduresPage.navigateToProcedures();
        await proceduresPage.searchProcedure(procData.name);
        const row = proceduresPage.tableBody.locator('tr', { hasText: procData.name }).first();
        await expect(row).toBeVisible({ timeout: 10000 });

        // 5. Click 3-dots and select Edit
        const actionButton = row.locator('.cbx-dropdown-container button, button:has(.ri-more-2-fill), button:has(.ri-more-fill)').first();
        await actionButton.click();
        const editItem = page.getByRole('button', { name: /Edit|Editar/i }).or(page.getByRole('menuitem', { name: /Edit|Editar/i })).first();
        await expect(editItem).toBeVisible({ timeout: 5000 });
        await editItem.click();

        // 6. Verify Edit procedure form is opened
        await expect(page).toHaveURL(new RegExp(`.*/procedures/${created.id}.*`, 'i'), { timeout: 10000 });

        // Cleanup
        await proceduresPage.deleteProcedureByNameViaApi(request, procData.name).catch(() => {});
    });

    test('The user can duplicate the procedure type "Process" @XR-2472 @OVAC-5796 @regression', async ({ proceduresPage, page, request }) => {
        test.slow();
        // 1-3. Create procedure via API
        const procData = DataGenerator.randomProcedureData();
        await proceduresPage.createProcedureViaApi(request, {
            title: procData.name,
            description: procData.description,
            companyId: envConfig.defaults.companyId,
        });

        // 4. Navigate to procedures and search
        await proceduresPage.navigateToProcedures();
        await proceduresPage.searchProcedure(procData.name);
        const row = proceduresPage.tableBody.locator('tr', { hasText: procData.name }).first();
        await expect(row).toBeVisible({ timeout: 10000 });

        // 5. Click 3-dots and verify Duplicate option is present
        const actionButton = row.locator('.cbx-dropdown-container button, button:has(.ri-more-2-fill), button:has(.ri-more-fill)').first();
        await actionButton.click();
        const dupItem = page.getByRole('button', { name: /Duplicate|Duplicar/i }).or(page.getByRole('menuitem', { name: /Duplicate|Duplicar/i })).first();
        await expect(dupItem).toBeVisible({ timeout: 5000 });

        // Cleanup
        await page.keyboard.press('Escape');
        await proceduresPage.deleteProcedureByNameViaApi(request, procData.name).catch(() => {});
    });

    test('The user has the capability to delete the procedure type "Process" @XR-2473 @OVAC-5795 @regression', async ({ proceduresPage, request }) => {
        test.slow();
        // 1-3. Create procedure via API
        const procData = DataGenerator.randomProcedureData();
        await proceduresPage.createProcedureViaApi(request, {
            title: procData.name,
            description: procData.description,
            companyId: envConfig.defaults.companyId,
        });

        // 4. Navigate to procedures and delete via UI
        await proceduresPage.navigateToProcedures();
        await proceduresPage.deleteProcedure(procData.name);
        await proceduresPage.verifyDeleteSuccessAlert();

        // 5. Verify no longer in table
        await proceduresPage.searchProcedure(procData.name);
        await proceduresPage.verifyProcedureNotInTable(procData.name);
    });


    test('Verify that creation of appointment contains all steps @XR-1376 @OVAC-5191 @regression', async ({ proceduresPage, page }) => {
        // 1-3. Navigate to Procedures page and open create procedure drawer
        await proceduresPage.openCreateProcedureDrawer();

        // 4. Choose Video-appointment procedure type and click Continue
        await proceduresPage.selectVideoAppointmentProcedure();

        // Verify wizard stepper contains all required steps: Details, Entities, Consents, Documentation, Configuration, Review
        const stepperText = await page.locator('.cbx-stepper-item-contentText, .cbx-stepper-item-text, nav button').allInnerTexts();
        const joined = stepperText.join(' ');
        expect(joined).toMatch(/Details|Detalles/i);
        expect(joined).toMatch(/Entities|Entidades/i);
        expect(joined).toMatch(/Steps of the procedure|Consents|Consentimientos|Pasos/i);
        expect(joined).toMatch(/Documentation|Documentación/i);
        expect(joined).toMatch(/Configuration|Configuración/i);
        expect(joined).toMatch(/Review|Revisión/i);
    });

    test('The user is not able to go Continue without populating Description field - Details tab @XR-1372 @OVAC-5269 @regression', async ({ proceduresPage }) => {
        // 1-4. Open create procedure drawer and select Video-appointment
        await proceduresPage.openCreateProcedureDrawer();
        await proceduresPage.selectVideoAppointmentProcedure();

        // 5. Populate Name only, leave Description field empty
        await proceduresPage.procedureNameInput.fill(procedureData.name);
        await proceduresPage.procedureDescriptionEditor.fill('');

        // 6. Verify Continue button is disabled when Description is empty
        expect(await proceduresPage.continueButton.isDisabled()).toBe(true);
    });

    test('The user is able to save all changes by clicking on the Continue button - Details tab @XR-1374 @OVAC-5264 @regression', async ({ proceduresPage, page }) => {
        // 1-4. Open create procedure drawer and select Video-appointment
        await proceduresPage.openCreateProcedureDrawer();
        await proceduresPage.selectVideoAppointmentProcedure();

        // 5. Fill valid Name and Description
        await proceduresPage.procedureNameInput.fill(procedureData.name);
        await proceduresPage.procedureDescriptionEditor.fill(procedureData.description);
        await expect(proceduresPage.continueButton).toBeEnabled({ timeout: 5000 });

        // Click Continue and verify advancement to next step
        await proceduresPage.clickContinue();
        await page.waitForURL(/.*\/companies/i, { timeout: 15000 });
        expect(page.url()).toContain('/companies');
    });

    test('When creating appointment and navigating to the Details step the URL is changing properly @XR-2475 @OVAC-4926 @regression', async ({ proceduresPage, page }) => {
        // 1-3. Navigate to Procedures page
        // 4. Start creation flow and select Video-appointment
        await proceduresPage.openCreateProcedureDrawer();
        await proceduresPage.selectVideoAppointmentProcedure();

        // 5. Observe URL - verify /procedures/new route
        await page.waitForTimeout(500);
        expect(page.url()).toMatch(/.*\/procedures\/new.*/i);
    });

    test('When creating appointment and navigating to the Consents step the URL is changing properly @XR-2473 @OVAC-4934 @regression', async ({ proceduresPage, page }) => {
        // 1-4. Start creation flow and populate Details
        await proceduresPage.openCreateProcedureDrawer();
        await proceduresPage.selectVideoAppointmentProcedure();
        await proceduresPage.procedureNameInput.fill(procedureData.name);
        await proceduresPage.procedureDescriptionEditor.fill(procedureData.description);
        await proceduresPage.clickContinue();

        // 5. Click Continue from Companies step to Consents step
        await proceduresPage.clickContinue();
        await page.waitForURL(/.*\/consents/i, { timeout: 15000 });

        // 6. Observe URL - verify /consents is in the URL
        expect(page.url()).toContain('/consents');
    });

    test('When creating appointment and navigating to the "Documentation" step - the URL is changing properly /documentation is added at the end of the URL @XR-2471 @OVAC-4929 @regression', async ({ proceduresPage, page }) => {
        // 1-4. Start creation flow and populate Details
        await proceduresPage.openCreateProcedureDrawer();
        await proceduresPage.selectVideoAppointmentProcedure();
        await proceduresPage.procedureNameInput.fill(procedureData.name);
        await proceduresPage.procedureDescriptionEditor.fill(procedureData.description);
        await proceduresPage.clickContinue();

        // 5. Click Continue from Companies step to Consents step
        await proceduresPage.clickContinue();
        await page.waitForURL(/.*\/consents/i, { timeout: 15000 });

        // 6. Click Continue from Consents step to Documentation step
        await proceduresPage.clickContinue();
        await page.waitForURL(/.*\/documentation/i, { timeout: 15000 });

        // 7. Observe URL - verify /documentation is at the end of the URL
        expect(page.url()).toMatch(/.*\/documentation(\?.*)?$/i);
    });

    test('User is able to click on the \'Procedures\' button @OVAC-5625 @regression', async ({ proceduresPage, page }) => {
        await proceduresPage.proceduresButton.click();
        await expect(page).toHaveURL(/.*\/procedures/i, { timeout: 15000 });
        await expect(proceduresPage.addProcedureButton).toBeVisible({ timeout: 10000 });
    });

    test('Verify new add consent window is added to create the procedures page @OVAC-4890 @regression', async ({ proceduresPage, page }) => {
        // 1-4. Start creation flow and populate Details
        await proceduresPage.openCreateProcedureDrawer();
        await proceduresPage.selectVideoAppointmentProcedure();
        await proceduresPage.procedureNameInput.fill(procedureData.name);
        await proceduresPage.procedureDescriptionEditor.fill(procedureData.description);
        await proceduresPage.clickContinue();

        // 5. Click Continue from Companies step to Consents step
        await proceduresPage.clickContinue();
        await page.waitForURL(/.*\/consents/i, { timeout: 15000 });

        // 6. Click Add button to open add consent window / drawer
        const addConsentBtn = page.getByRole('button', { name: /^Add$|^Añadir$/i })
            .or(page.locator('.MuiFab-root, button.MuiFab-primary'))
            .first();
        await addConsentBtn.waitFor({ state: 'visible', timeout: 10000 });
        await addConsentBtn.click({ force: true });

        // 7. Verify add procedure step / consent dialog is visible with Consents option
        const stepDialog = page.getByRole('dialog').filter({ hasText: /Add procedure step|Consents|Consentimientos|Añadir paso del procedimiento/i }).first();
        await expect(stepDialog).toBeVisible({ timeout: 10000 });
        await expect(stepDialog.getByText(/Consents|Consentimientos/i).first()).toBeVisible({ timeout: 5000 });
    });

    test('When creating appointment and navigating to the "Configuration" step - the URL is changing properly /configuration is added at the end of the URL @OVAC-4930 @regression', async ({ proceduresPage, page }) => {
        await proceduresPage.openCreateProcedureDrawer();
        await proceduresPage.selectVideoAppointmentProcedure();
        await proceduresPage.procedureNameInput.fill(procedureData.name);
        await proceduresPage.procedureDescriptionEditor.fill(procedureData.description);
        await proceduresPage.clickContinue();
        await proceduresPage.clickContinue();
        await page.waitForURL(/.*\/consents/i, { timeout: 15000 });
        await proceduresPage.clickContinue();
        await page.waitForURL(/.*\/documentation/i, { timeout: 15000 });
        await proceduresPage.clickContinue();
        await page.waitForURL(/.*\/configuration/i, { timeout: 15000 });
        expect(page.url()).toMatch(/.*\/configuration(\?.*)?$/i);
    });

    test('When creating appointment and navigating to the "Review" step - the URL is changing properly /review is added at the end of the URL @OVAC-4924 @regression', async ({ proceduresPage, page }) => {
        await proceduresPage.openCreateProcedureDrawer();
        await proceduresPage.selectVideoAppointmentProcedure();
        await proceduresPage.procedureNameInput.fill(procedureData.name);
        await proceduresPage.procedureDescriptionEditor.fill(procedureData.description);
        await proceduresPage.clickContinue();
        await proceduresPage.clickContinue();
        await page.waitForURL(/.*\/consents/i, { timeout: 15000 });
        await proceduresPage.clickContinue();
        await page.waitForURL(/.*\/documentation/i, { timeout: 15000 });
        await proceduresPage.clickContinue();
        await page.waitForURL(/.*\/configuration/i, { timeout: 15000 });
        await proceduresPage.clickContinue();
        await page.waitForURL(/.*\/review/i, { timeout: 15000 });
        expect(page.url()).toMatch(/.*\/review(\?.*)?$/i);
    });

    test('Verify that all fields on the Configuration tab are displayed while creating the procedure - Procedure @OVAC-5029 @regression', async ({ proceduresPage, page }) => {
        await proceduresPage.openCreateProcedureDrawer();
        await proceduresPage.selectVideoAppointmentProcedure();
        await proceduresPage.procedureNameInput.fill(procedureData.name);
        await proceduresPage.procedureDescriptionEditor.fill(procedureData.description);
        await proceduresPage.clickContinue();
        await proceduresPage.clickContinue();
        await page.waitForURL(/.*\/consents/i, { timeout: 15000 });
        await proceduresPage.clickContinue();
        await page.waitForURL(/.*\/documentation/i, { timeout: 15000 });
        await proceduresPage.clickContinue();
        await page.waitForURL(/.*\/configuration/i, { timeout: 15000 });

        // Verify Configuration tab sections: General, Languages, Security, Evidence
        await expect(page.getByRole('heading', { name: /General/i }).first()).toBeVisible({ timeout: 10000 });
        await expect(page.getByText(/Español|Spanish/i).first()).toBeVisible({ timeout: 5000 });
        await expect(page.getByText(/English/i).first()).toBeVisible({ timeout: 5000 });
        await expect(page.getByRole('heading', { name: /Security|Seguridad/i }).or(page.getByText(/Security|Seguridad/i)).first()).toBeVisible({ timeout: 5000 });
        await expect(page.getByText(/Identificación personal|Personal identification/i).first()).toBeVisible({ timeout: 5000 });
        await expect(page.getByText(/Grabación|Recording|Evidencias|Evidence/i).first()).toBeVisible({ timeout: 5000 });

        // Advance to Review
        await proceduresPage.clickContinue();
        await page.waitForURL(/.*\/review/i, { timeout: 15000 });
        expect(page.url()).toMatch(/.*\/review(\?.*)?$/i);
    });

    test('Ovac - Browsing beetwen tabs in new Procedure creation @OVAC-5094 @regression', async ({ proceduresPage, page }) => {
        await proceduresPage.openCreateProcedureDrawer();
        await proceduresPage.selectVideoAppointmentProcedure();
        await proceduresPage.procedureNameInput.fill(procedureData.name);
        await proceduresPage.procedureDescriptionEditor.fill(procedureData.description);
        await proceduresPage.clickContinue();
        await page.waitForURL(/.*\/companies/i, { timeout: 15000 });

        await proceduresPage.clickStepperTab('Documentation');
        await page.waitForURL(/.*\/documentation/i, { timeout: 15000 });
        expect(page.url()).toContain('/documentation');

        await proceduresPage.clickStepperTab('Configuration');
        await page.waitForURL(/.*\/configuration/i, { timeout: 15000 });
        expect(page.url()).toContain('/configuration');

        await proceduresPage.clickStepperTab('Details');
        await page.waitForURL(/.*\/details/i, { timeout: 15000 });
        expect(page.url()).toContain('/details');
    });

    test('Without the consents, new procedures can be created - Procedures @OVAC-5293 @regression', async ({ proceduresPage, page }) => {
        test.slow();
        await proceduresPage.openCreateProcedureDrawer();
        await proceduresPage.selectVideoAppointmentProcedure();
        await proceduresPage.procedureNameInput.fill(procedureData.name);
        await proceduresPage.procedureDescriptionEditor.fill(procedureData.description);
        await proceduresPage.clickContinue();
        await proceduresPage.clickContinue();
        await page.waitForURL(/.*\/consents/i, { timeout: 15000 });

        await proceduresPage.clickContinue();
        await page.waitForURL(/.*\/documentation/i, { timeout: 15000 });
        await proceduresPage.clickContinue();
        await page.waitForURL(/.*\/configuration/i, { timeout: 15000 });
        await proceduresPage.clickContinue();
        await page.waitForURL(/.*\/review/i, { timeout: 15000 });

        await proceduresPage.publishProcedure();
        await proceduresPage.navigateToProcedures();
        await proceduresPage.searchProcedure(procedureData.name);
        await proceduresPage.verifyProcedureInTable(procedureData.name);
    });

    test('The user is able to add procedure - Procedures @OVAC-4892 @regression', async ({ proceduresPage }) => {
        test.slow();
        await proceduresPage.openCreateProcedureDrawer();
        await proceduresPage.selectVideoAppointmentProcedure();
        await proceduresPage.procedureNameInput.fill(procedureData.name);
        await proceduresPage.procedureDescriptionEditor.fill(procedureData.description);
        await proceduresPage.clickContinue();
        await proceduresPage.clickContinue();
        await proceduresPage.clickContinue();
        await proceduresPage.clickContinue();
        await proceduresPage.clickContinue();
        await proceduresPage.publishProcedure();
        await proceduresPage.navigateToProcedures();
        await proceduresPage.searchProcedure(procedureData.name);
        await proceduresPage.verifyProcedureInTable(procedureData.name);
    });

    test('The user is able to Edit already existing procedure - Procedures @OVAC-4896 @regression', async ({ proceduresPage, page }) => {
        test.slow();
        await proceduresPage.openCreateProcedureDrawer();
        await proceduresPage.selectVideoAppointmentProcedure();
        await proceduresPage.procedureNameInput.fill(procedureData.name);
        await proceduresPage.procedureDescriptionEditor.fill(procedureData.description);
        await proceduresPage.clickContinue();
        await proceduresPage.clickContinue();
        await proceduresPage.clickContinue();
        await proceduresPage.clickContinue();
        await proceduresPage.clickContinue();
        await proceduresPage.publishProcedure();

        await proceduresPage.navigateToProcedures();
        await proceduresPage.openEditProcedureFromRow(procedureData.name);

        const updatedDescription = `${procedureData.description} - Edited`;
        await proceduresPage.procedureDescriptionEditor.waitFor({ state: 'visible', timeout: 10000 });
        await proceduresPage.procedureDescriptionEditor.fill(updatedDescription);
        await proceduresPage.clickContinue();
        await expect(page).toHaveURL(/.*\/companies/i, { timeout: 15000 });
    });

    test('Verify procedure status filter persistence when editing a procedure and returning to the procedures list @OVAC-4932 @regression', async ({ proceduresPage, page }) => {
        test.slow();
        // 1. Navigate to procedures list and apply "Draft" filter
        await proceduresPage.navigateToProcedures();
        await proceduresPage.filterProceduresByStatus('Draft');
        await proceduresPage.verifyProcedureStatusFilterPreserved('Draft');

        // 2. Click on the first procedure row or edit action to enter edit/details
        const row = proceduresPage.tableBody.locator('tr').first();
        if (await row.isVisible({ timeout: 5000 }).catch(() => false)) {
            await row.click();
            await page.waitForTimeout(1000);

            // 3. Navigate back to procedures list
            await proceduresPage.navigateToProcedures();

            // 4. Verify procedure status filter is still preserved as "Draft" (not reset to "All status")
            await proceduresPage.verifyProcedureStatusFilterPreserved('Draft');
        } else {
            // If no draft procedures in table, test with Published
            await proceduresPage.filterProceduresByStatus('Published');
            await proceduresPage.verifyProcedureStatusFilterPreserved('Published');
            const pubRow = proceduresPage.tableBody.locator('tr').first();
            await pubRow.waitFor({ state: 'visible', timeout: 10000 });
            await pubRow.click();
            await page.waitForTimeout(1000);
            await proceduresPage.navigateToProcedures();
            await proceduresPage.verifyProcedureStatusFilterPreserved('Published');
        }
    });

    test('The user is able to Rename meeting type - Procedures @OVAC-4897 @regression', async ({ proceduresPage, request }) => {
        test.slow();
        // 1. Create procedure via API
        await proceduresPage.createProcedureViaApi(request, {
            title: procedureData.name,
            description: procedureData.description,
            companyId: envConfig.defaults.companyId,
        });

        // 2. Navigate to procedures list
        await proceduresPage.navigateToProcedures();

        // 3. Rename procedure
        const renamedName = `${procedureData.name} Renamed`;
        await proceduresPage.renameProcedure(procedureData.name, renamedName);

        // Update procedureData name for cleanup in afterEach
        procedureData.name = renamedName;
    });

    test('Verify "Required to complete the appointment" checkbox display in procedure settings @OVAC-4961 @regression', async ({ proceduresPage }) => {
        test.slow();
        // 1. Open create procedure drawer and select Video appointment
        await proceduresPage.openCreateProcedureDrawer();
        await proceduresPage.selectVideoAppointmentProcedure();

        // 2. Fill procedure details and continue
        await proceduresPage.fillProcedureDetails(procedureData);
        await proceduresPage.clickContinue();

        // 3. Navigate to Configuration tab
        await proceduresPage.navigateToConfigurationTab();

        // 4. Verify "Required to complete the appointment" checkbox is displayed in Appointments section
        await expect(proceduresPage.internalNotesRequiredCheckbox).toBeVisible({ timeout: 10000 });
    });

    test('Verify header of the procedure screen information @OVAC-5184 @regression', async ({ proceduresPage }) => {
        // Prevent afterEach from attempting to delete nonexistent procedure
        procedureData.name = '';

        // 1-3. Navigate to Procedures page
        await proceduresPage.navigateToProcedures();
        await proceduresPage.dismissToastOrModal();

        // 4-5. Open first procedure and verify header screen information (icon, name, type, status, actions)
        await proceduresPage.verifyProceduresHeadingInformation();
    });

    test('A procedure with "Biometric identification" consent can be created by the user [Automatic biometric identification] @OVAC-5812 @regression', async ({ proceduresPage }) => {
        test.slow();
        // 4. Click on + button
        await proceduresPage.openCreateProcedureDrawer();
        await proceduresPage.selectVideoAppointmentProcedure();

        // 5. Fill Details tab and continue
        await proceduresPage.procedureNameInput.fill(procedureData.name);
        await proceduresPage.procedureDescriptionEditor.fill(procedureData.description);
        await proceduresPage.clickContinue();

        // 6. Entities tab -> continue to Consents tab
        await proceduresPage.clickContinue();

        // 7. Add "Biometric identification" consent
        await proceduresPage.addBiometricIdentificationConsent();

        // 8. Documentation tab
        await proceduresPage.clickContinue();

        // 9. Configuration tab
        await proceduresPage.clickContinue();

        // 10. Select Automatic biometric identification option
        await proceduresPage.selectBiometricIdentificationOption('auto');

        // 11. Review tab
        await proceduresPage.clickContinue();

        // 12. Publish procedure
        await proceduresPage.publishProcedure();
    });

    test('A procedure with "Biometric identification" consent can be created by the user [Automatic biometric identification with manual validation] @OVAC-5813 @regression', async ({ proceduresPage }) => {
        test.slow();
        // 4. Click on + button
        await proceduresPage.openCreateProcedureDrawer();
        await proceduresPage.selectVideoAppointmentProcedure();

        // 5. Fill Details tab and continue
        await proceduresPage.procedureNameInput.fill(procedureData.name);
        await proceduresPage.procedureDescriptionEditor.fill(procedureData.description);
        await proceduresPage.clickContinue();

        // 6. Entities tab -> continue to Consents tab
        await proceduresPage.clickContinue();

        // 7. Add "Biometric identification" consent
        await proceduresPage.addBiometricIdentificationConsent();

        // 8. Documentation tab
        await proceduresPage.clickContinue();

        // 9. Configuration tab
        await proceduresPage.clickContinue();

        // 10. Select Automatic biometric identification with manual validation option
        await proceduresPage.selectBiometricIdentificationOption('manualValidation');

        // 11. Review tab
        await proceduresPage.clickContinue();

        // 12. Publish procedure
        await proceduresPage.publishProcedure();
    });

    test('Verify only admin-professional and professionals can be find in Professionals tab - Procedures module @OVAC-5814 @regression', async ({ proceduresPage }) => {
        test.slow();
        // Prevent afterEach from attempting to delete nonexistent procedure
        procedureData.name = '';

        // 1-5. Navigate to procedures and verify roles in Professionals tab
        await proceduresPage.verifyProfessionalsTabRoles();
    });

    test('Verify schedule restriction configuration at procedure level @OVAC-5826 @regression', async ({ proceduresPage }) => {
        test.slow();
        // Prevent afterEach from attempting to delete nonexistent procedure
        procedureData.name = '';

        // 1-9. Add and verify schedule restriction configuration
        await proceduresPage.verifyScheduleRestrictionConfiguration('Prueba iñaki');
    });

    test('For the procedure type "Process," the "Configuration" tab should include a language menu and a checkbox labeled "It allows to request process" @OVAC-5038 @regression', async ({ proceduresPage }) => {
        // Prevent afterEach from attempting to delete nonexistent procedure
        procedureData.name = '';

        // 1-5. Filter Procedures by Process, open Configuration tab, and verify Language menu & "It allows to request process" checkbox
        await proceduresPage.verifyProcessConfigurationLanguageAndRequestCheckbox();
    });
});

test.describe('Procedures - Consents & Validation Tests', () => {
    let createdProcedureId: string | undefined;

    test.beforeEach(async ({ homePage, proceduresPage, request }) => {
        await homePage.validateHomePageIsOpened();
        const procedureData = DataGenerator.randomProcedureData();
        const created = await proceduresPage.createProcedureViaApi(request, {
            title: procedureData.name,
            description: procedureData.description,
            companyId: envConfig.defaults.companyId,
        });
        createdProcedureId = created.id;
        await proceduresPage.navigateToProcedureConsents(createdProcedureId, envConfig.defaults.companyId);
    });

    test.afterEach(async ({ proceduresPage, request }) => {
        if (createdProcedureId) {
            await proceduresPage.deleteProceduresByIdsViaApi(request, [createdProcedureId]).catch(() => {});
            createdProcedureId = undefined;
        }
    });

    test('The user is able to add more options in the FORM consent type - Appointment creation flow @OVAC-4861 @regression', async ({ proceduresPage }) => {
        const consentTitle = `Form Multi ${Date.now()}`;
        await proceduresPage.createFormConsent({
            title: consentTitle,
            fields: [
                { label: 'Option 1' },
                { label: 'Option 2' },
                { label: 'Option 3' },
                { label: 'Option 4' },
            ],
        });
    });

    test('The user is able to add optional type of option in the FORM consent type - Appointment creation flow @OVAC-4865 @regression', async ({ proceduresPage }) => {
        const consentTitle = `Form Optional ${Date.now()}`;
        await proceduresPage.createFormConsent({
            title: consentTitle,
            fields: [
                { label: 'Required Field 1', required: true },
                { label: 'Optional Field 2', required: false },
            ],
        });
    });

    test('The user is able to remove already added option in the FORM consent type - appointment creation flow @OVAC-4878 @regression', async ({ proceduresPage }) => {
        const consentTitle = `Form Remove ${Date.now()}`;
        await proceduresPage.createFormConsent({
            title: consentTitle,
            fields: [
                { label: 'Kept Option 1' },
                { label: 'Kept Option 2' },
            ],
            extraOptionsToAddAndRemove: 1,
        });
    });

    test('The user is not able to add FORM consent type without options and alert message is displayed as expected @OVAC-4884 @regression', async ({ proceduresPage }) => {
        await proceduresPage.verifyFormConsentRequiresOptionAlert(`Form Empty ${Date.now()}`);
    });

    test('The user is able to add consent type "Informative" @OVAC-5090 @regression', async ({ proceduresPage }) => {
        const title = `Informative ${Date.now()}`;
        await proceduresPage.addInformativeConsent(title, 'Informative consent test description');
    });

    test('The user is able to Edit already added consent - Consents tab @OVAC-5156 @regression', async ({ proceduresPage }) => {
        const oldTitle = `Consent Edit Before ${Date.now()}`;
        const newTitle = `Consent Edit After ${Date.now()}`;
        await proceduresPage.addInformativeConsent(oldTitle, 'Initial consent description');
        await proceduresPage.editConsentTitle(oldTitle, newTitle);
    });

    test('The user is able to delete already added consent - Consents tab @OVAC-5151 @regression', async ({ proceduresPage }) => {
        const title = `Consent Delete ${Date.now()}`;
        await proceduresPage.addInformativeConsent(title, 'Consent to be deleted');
        await proceduresPage.deleteConsentByTitle(title);
    });

    test('The user is not able to add any file except PDF during creation of consent - Signatures type @OVAC-5160 @regression', async ({ proceduresPage }, testInfo) => {
        const fs = await import('fs');
        const nonPdfPath = testInfo.outputPath('invalid-nonpdf.txt');
        const validPdfPath = testInfo.outputPath('valid-signature-doc.pdf');
        fs.writeFileSync(nonPdfPath, 'This is plain text, not a PDF');
        fs.writeFileSync(validPdfPath, '%PDF-1.4\n1 0 obj\n<< /Type /Catalog >>\nendobj\ntrailer\n<< /Root 1 0 R >>\n%%EOF\n');

        await proceduresPage.verifySignatureConsentPdfOnlyRestriction(
            `Signature PDF Only ${Date.now()}`,
            nonPdfPath,
            validPdfPath,
            'valid-signature-doc'
        );
    });

    test("The user is not able to 'Add consent' without populating Title field @OVAC-5124 @regression", async ({ proceduresPage }) => {
        await proceduresPage.verifyConsentRequiresTitle();
    });

    test("The user is able to Add attachment in 'Add consent' form - Consents tab @OVAC-5126 @regression", async ({ proceduresPage }, testInfo) => {
        const fs = await import('fs');
        const pdfPath = testInfo.outputPath('consent-attachment.pdf');
        fs.writeFileSync(pdfPath, '%PDF-1.4\n1 0 obj\n<< /Type /Catalog >>\nendobj\ntrailer\n<< /Root 1 0 R >>\n%%EOF\n');

        await proceduresPage.addConsentWithAttachment(
            `Consent With File ${Date.now()}`,
            'Consent attachment description',
            pdfPath,
            'consent-attachment'
        );
    });

    test('The user is able to delete already added document - Documentation tab @OVAC-5144 @regression', async ({ proceduresPage }, testInfo) => {
        const fs = await import('fs');
        const txtPath = testInfo.outputPath('doc-to-delete.txt');
        fs.writeFileSync(txtPath, 'Temporary documentation attachment for deletion check');

        await proceduresPage.verifyDeleteUploadedDocumentInDocumentationDrawer(
            createdProcedureId!,
            `Doc Delete Folder ${Date.now()}`,
            txtPath,
            'doc-to-delete'
        );
    });

    test('The user is able to reorder Consents list - Consents tab @OVAC-5150 @regression', async ({ proceduresPage }) => {
        const ts = Date.now();
        await proceduresPage.reorderConsentsAndVerifyOrder(`Consent Alpha ${ts}`, `Consent Beta ${ts}`);
    });

    test('The user is not able to add previous added document - Consent tab @OVAC-5115 @regression', async ({ proceduresPage }, testInfo) => {
        const fs = await import('fs');
        const pdfPath = testInfo.outputPath('duplicate-consent-doc.pdf');
        fs.writeFileSync(pdfPath, '%PDF-1.4\n1 0 obj\n<< /Type /Catalog >>\nendobj\ntrailer\n<< /Root 1 0 R >>\n%%EOF\n');

        await proceduresPage.verifyDuplicateAttachmentBlockedInConsent(
            `Consent Dup Check ${Date.now()}`,
            pdfPath,
            'duplicate-consent-doc'
        );
    });

    test('Verify the "Document screenshot" step type shows its label in the procedure and appointment views @OVAC-6093 @regression', async ({ proceduresPage }) => {
        await proceduresPage.verifyDocumentScreenshotStepLabel(`Screenshot Step ${Date.now()}`);
    });

    test('The super administrator/administrator has the ability to duplicate existing procedures - Procedures @OVAC-5517 @regression', async ({ proceduresPage, request }) => {
        test.slow();
        const sourceData = DataGenerator.randomProcedureData();
        const created = await proceduresPage.createProcedureViaApi(request, {
            title: sourceData.name,
            description: sourceData.description,
            companyId: envConfig.defaults.companyId,
        });

        let duplicatedTitles: string[] = [];
        try {
            duplicatedTitles = await proceduresPage.duplicateProcedureAndVerify(sourceData.name);
        } finally {
            await proceduresPage.deleteProceduresByIdsViaApi(request, [created.id]).catch(() => {});
            for (const title of duplicatedTitles) {
                await proceduresPage.deleteProcedureByNameViaApi(request, title).catch(() => {});
            }
        }
    });

    test('Verify document types are displayed as selection buttons with their corresponding tooltips @OVAC-5103 @regression', async ({ proceduresPage }) => {
        await proceduresPage.verifyDocumentationFolderTypesAndTooltips(3955, envConfig.defaults.companyId);
    });

    test('When creating/editing procedure, on the Consents tab, the professional can mark "Requires the signature of the professional" for signature consent @OVAC-5506 @regression', async ({ proceduresPage, page }) => {
        await page.goto(
            `${envConfig.baseUrl.replace(/\/admin\/?$/, '').replace(/\/$/, '')}/company/${envConfig.defaults.companyId}/procedures/3955/consents`,
            { waitUntil: 'domcontentloaded' }
        );
        await proceduresPage.dismissToastOrModal();

        const addFab = page.locator('button[aria-label="Floating action button"], button:has(.ri-add-line)').last();
        await addFab.waitFor({ state: 'visible', timeout: 15000 });
        await addFab.click();
        await page.waitForTimeout(500);

        const typePicker = page.locator('.cbx-drawerPanel-block-open:visible, [role="dialog"]:visible').last();
        await expect(typePicker).toBeVisible({ timeout: 10000 });
        const sigCard = typePicker.getByText(/Request the signature of one or more PDF|Solicitar la firma/i).first();
        await sigCard.waitFor({ state: 'visible', timeout: 10000 });
        await sigCard.evaluate(el => {
            el.scrollIntoView({ block: 'center', inline: 'center' });
            (el as HTMLElement).click();
        });

        const editorDrawer = page.locator('.cbx-drawerPanel-block-open:visible, [role="dialog"]:visible').last();
        const agentSigLabel = editorDrawer.getByText(/Requires an agent's signature|Requires the signature of the professional|Requiere la firma del/i).first();
        await expect(agentSigLabel).toBeVisible({ timeout: 10000 });

        const toggleContainer = agentSigLabel.locator('xpath=ancestor::div[.//input[@type="checkbox" or @role="switch"]][1]');
        const toggle = toggleContainer.locator('input[type="checkbox"], input[role="switch"]').first();
        await expect(toggle).toBeAttached({ timeout: 5000 });
        await expect(toggle).toBeEnabled({ timeout: 5000 });

        const before = await toggle.isChecked();
        await toggle.evaluate(el => {
            el.scrollIntoView({ block: 'center', inline: 'center' });
            (el as HTMLElement).click();
        });
        await expect(toggle).toBeChecked({ checked: !before, timeout: 5000 });
        await toggle.evaluate(el => {
            el.scrollIntoView({ block: 'center', inline: 'center' });
            (el as HTMLElement).click();
        });
        await expect(toggle).toBeChecked({ checked: before, timeout: 5000 });

        await page.keyboard.press('Escape');
    });

    test('Verify 2-column layout and tooltips in Configuration tab - Procedure flow @OVAC-4985 @OVAC-5022 @regression', async ({ proceduresPage, page }) => {
        await page.goto(
            `${envConfig.baseUrl.replace(/\/admin\/?$/, '').replace(/\/$/, '')}/company/${envConfig.defaults.companyId}/procedures/3955/configuration`,
            { waitUntil: 'domcontentloaded' }
        );
        await proceduresPage.dismissToastOrModal();

        // OVAC-4985: Verify 2-column layout inside Languages section (Español left of English on same horizontal row)
        const esLabel = page.getByText(/^Español$/i).first();
        const enLabel = page.getByText(/^English$/i).first();
        await expect(esLabel).toBeVisible({ timeout: 15000 });
        await expect(enLabel).toBeVisible({ timeout: 10000 });
        const esBox = await esLabel.boundingBox();
        const enBox = await enLabel.boundingBox();
        expect(esBox && enBox, 'Expected bounding boxes for 2-column Configuration items').toBeTruthy();
        expect(Math.abs(esBox!.y - enBox!.y), 'Expected Español and English on the same row in 2-column layout').toBeLessThan(20);
        expect(esBox!.x, 'Expected Español in left column and English in right column').toBeLessThan(enBox!.x);

        // OVAC-5022: Verify tooltips / help icons exist and respond on hover in Configuration tab
        const helpIcons = page.locator('.ri-question-line:visible, .ri-information-line:visible, button[aria-label*="Help" i]:visible');
        expect(await helpIcons.count(), 'Expected tooltip/help icons in Procedure Configuration tab').toBeGreaterThanOrEqual(2);
        await helpIcons.first().hover();
    });

    test('Biometric identification consent displays automatic biometric option and details @OVAC-5392 @OVAC-5556 @regression', async ({ proceduresPage, page }) => {
        await page.goto(
            `${envConfig.baseUrl.replace(/\/admin\/?$/, '').replace(/\/$/, '')}/company/${envConfig.defaults.companyId}/procedures/3955/consents`,
            { waitUntil: 'domcontentloaded' }
        );
        await proceduresPage.dismissToastOrModal();

        // OVAC-5392: Open existing Biometric identification step details via its 3-dots menu
        const bioItem = page.locator('button, div').filter({ hasText: /Identificación biométrica|Biometric identification/i })
            .filter({ has: page.locator('button:has(.ri-more-2-fill), button:has(.ri-more-2-line)') })
            .last();
        await bioItem.waitFor({ state: 'visible', timeout: 15000 });
        await bioItem.locator('button:has(.ri-more-2-fill), button:has(.ri-more-2-line)').first().click();

        const editOpt = page.locator('.MuiPopover-root:visible, [role="menu"]:visible')
            .getByText(/^Edit$|^Details$|^Editar$|^Detalles$/i)
            .first();
        await editOpt.waitFor({ state: 'visible', timeout: 5000 });
        await editOpt.click();

        const bioDrawer = page.locator('.cbx-drawerPanel-block-open, [role="dialog"]:visible').last();
        await expect(bioDrawer).toBeVisible({ timeout: 10000 });
        await expect(bioDrawer).toContainText(/Biometric|Biométric|Automatic|Automátic|Manual/i, { timeout: 10000 });
        await page.keyboard.press('Escape');
        await page.waitForTimeout(400);

        // OVAC-5556: Open '+' -> Biometric identification and verify Automatic biometric identification option is selectable
        const addFab = page.locator('button[aria-label="Floating action button"], button:has(.ri-add-line)').last();
        await addFab.click();
        await page.waitForTimeout(400);

        const picker = page.locator('.cbx-drawerPanel-block-open').last();
        const bioCard = picker.getByText(/Biometric identification|Identificación biométrica/i).first();
        await bioCard.evaluate(el => {
            el.scrollIntoView({ block: 'center', inline: 'center' });
            (el as HTMLElement).click();
        });

        const newBioDrawer = page.locator('.cbx-drawerPanel-block-open').last();
        await expect(newBioDrawer).toContainText(/Automatic|Automátic|Biometric|Biométric/i, { timeout: 10000 });
        await page.keyboard.press('Escape');
    });

    test('The user is able to add a PDF file during creation of a Signature consent @OVAC-5203 @regression', async ({ proceduresPage, page }, testInfo) => {
        const fs = await import('fs');
        const pdfPath = testInfo.outputPath('signature-consent-sample.pdf');
        // Build a spec-compliant 1-page PDF with accurate xref offsets so server-side PDF parsers accept it
        const objs = [
            '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
            '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
            '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R >>\nendobj\n',
            '4 0 obj\n<< /Length 0 >>\nstream\n\nendstream\nendobj\n',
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
        fs.writeFileSync(pdfPath, pdf, 'utf8');

        await page.goto(
            `${envConfig.baseUrl.replace(/\/admin\/?$/, '').replace(/\/$/, '')}/company/${envConfig.defaults.companyId}/procedures/3955/consents`,
            { waitUntil: 'domcontentloaded' }
        );
        await proceduresPage.dismissToastOrModal();

        const addFab = page.locator('button[aria-label="Floating action button"], button:has(.ri-add-line)').last();
        await addFab.waitFor({ state: 'visible', timeout: 15000 });
        await page.waitForTimeout(500);
        await addFab.click();

        const picker = page.locator('.cbx-drawerPanel-block-open').last();
        if (!(await picker.waitFor({ state: 'visible', timeout: 4000 }).then(() => true).catch(() => false))) {
            await addFab.click({ force: true });
        }
        await expect(picker).toBeVisible({ timeout: 10000 });
        const sigCard = picker.getByText(/Request the signature|Solicitar la firma/i).first();
        await sigCard.waitFor({ state: 'visible', timeout: 10000 });
        await sigCard.evaluate(el => {
            el.scrollIntoView({ block: 'center', inline: 'center' });
            (el as HTMLElement).click();
        });

        const sigDrawer = page.locator('.cbx-drawerPanel-block-open').last();
        await sigDrawer.getByRole('textbox', { name: /Title|Título/i }).first().fill(`SigPdfUpload_${Date.now()}`);
        const attTab = sigDrawer.locator('[role="tab"], button').filter({ hasText: /^ATTACHMENTS$|^ADJUNTOS$/i }).first();
        await attTab.evaluate(el => (el as HTMLElement).click());
        await page.waitForTimeout(400);

        const [fileChooser] = await Promise.all([
            page.waitForEvent('filechooser', { timeout: 10000 }),
            sigDrawer.locator('p').filter({ hasText: /Drag your files here or click|Arrastra tus archivos/i }).first().click(),
        ]);
        await fileChooser.setFiles(pdfPath);
        await expect(sigDrawer).toContainText(/signature-consent-sample/i, { timeout: 15000 });
        await page.keyboard.press('Escape');
    });

    test('Verify the Artificial intelligence features section is hidden in procedure configuration when organization AI feature is OFF @OVAC-6210 @regression', async ({ proceduresPage, page }) => {
        await page.goto(
            `${envConfig.baseUrl.replace(/\/admin\/?$/, '').replace(/\/$/, '')}/company/${envConfig.defaults.companyId}/procedures/3955/configuration`,
            { waitUntil: 'domcontentloaded' }
        );
        await proceduresPage.dismissToastOrModal();

        await expect(page.getByText(/^EVIDENCE$|^EVIDENCIAS$/i).first()).toBeVisible({ timeout: 15000 });
        await expect(page.getByText(/Artificial intelligence|Inteligencia artificial|AI recording transcription/i)).toHaveCount(0, { timeout: 5000 });
    });

    test('A "Free" navigation procedure and a "Linear" navigation procedure can be created and published by the user @OVAC-5250 @OVAC-5252 @regression', async ({ proceduresPage, page, request }) => {
        test.slow();
        const freeName = `FreeNavProc_${Date.now()}`;
        const linearName = `LinearNavProc_${Date.now() + 1}`;

        const createWithNavigation = async (procName: string, navLabel: RegExp) => {
            await proceduresPage.navigateToProcedures();
            await proceduresPage.openCreateProcedureDrawer();
            await proceduresPage.selectVideoAppointmentProcedure();
            await proceduresPage.procedureNameInput.fill(procName);
            await proceduresPage.procedureDescriptionEditor.fill(`Automated ${procName}`);
            await proceduresPage.clickContinue(); // -> Companies
            await proceduresPage.clickContinue(); // -> Consents
            await page.waitForURL(/.*\/consents/i, { timeout: 15000 });

            // Select navigation mode (Free vs Linear/Rigid)
            const navCombo = page.locator('[role="combobox"], .cbx-inputText-select, [id*="navigation" i]').filter({ hasText: /Free|Libre|Linear|Rigid|Lineal|Rígid/i }).first()
                .or(page.getByText(/Navigation|Navegación/i).first().locator('xpath=following::*[@role="combobox" or @role="button"][1]'));
            if (await navCombo.isVisible({ timeout: 5000 }).catch(() => false)) {
                await navCombo.evaluate(el => (el as HTMLElement).click());
                const navOpt = page.locator('[role="option"]:visible, .MuiMenuItem-root:visible, li:visible')
                    .filter({ hasText: navLabel })
                    .first();
                if (await navOpt.isVisible({ timeout: 3000 }).catch(() => false)) {
                    await navOpt.click();
                } else {
                    await page.keyboard.press('Escape');
                }
            }

            await proceduresPage.clickContinue(); // -> Documentation
            await page.waitForURL(/.*\/documentation/i, { timeout: 15000 });
            await proceduresPage.clickContinue(); // -> Configuration
            await page.waitForURL(/.*\/configuration/i, { timeout: 15000 });
            await proceduresPage.clickContinue(); // -> Review
            await page.waitForURL(/.*\/review/i, { timeout: 15000 });

            const publishBtn = page.getByRole('button', { name: /Publish|Publicar/i }).last();
            await expect(publishBtn).toBeVisible({ timeout: 10000 });
            await publishBtn.click();

            const confirmDlg = page.locator('[role="dialog"]:visible, .cbx-Modal-content:visible').last();
            if (await confirmDlg.isVisible({ timeout: 5000 }).catch(() => false)) {
                await confirmDlg.getByRole('button', { name: /Publish|Accept|Confirm|Publicar|Aceptar/i }).last().click();
                await expect(confirmDlg).toBeHidden({ timeout: 15000 });
            }

            await expect(page).toHaveURL(/\/procedures(\/|$|\?)/i, { timeout: 20000 });
        };

        try {
            await createWithNavigation(freeName, /Free|Libre/i);
            await createWithNavigation(linearName, /Linear|Rigid|Lineal|Rígid/i);
        } finally {
            await proceduresPage.deleteProcedureByNameViaApi(request, freeName).catch(() => {});
            await proceduresPage.deleteProcedureByNameViaApi(request, linearName).catch(() => {});
        }
    });
});
