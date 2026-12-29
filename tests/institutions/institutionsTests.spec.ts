import envConfig from '../../global-env';
import * as f from '../fixtures';
import { expect } from '@playwright/test';
import { DataGenerator } from '../../utils/DataGenerator';
import { InstitutionData } from '../../pages/institutions/InstitutionsPage';
import { UserApiHelper } from '../../utils/users/UserApiHelper';

f.test.describe('Institutions - Create Institution Tests', () => {
    let institutionData: InstitutionData;

    f.test.beforeEach(async ({ homePage, institutionsPage }) => {
        await homePage.validateHomePageIsOpened();
        await institutionsPage.dismissModal();
        await institutionsPage.selectQADevCompany();
        await institutionsPage.page.waitForLoadState('networkidle');
        await institutionsPage.navigateToInstitutions();
    });

    f.test.afterEach(async ({ institutionsPage }) => {
        if (institutionData?.name) {
            await institutionsPage.deleteInstitution(institutionData.name);
            await institutionsPage.verifyDeleteSuccessAlert();
        }
    });

    f.test('should create a new institution and verify it appears in the list @OVAC-5270 @OVAC-5303 @OVAC-5109 @smoke @regression', async ({ institutionsPage }) => {
        institutionData = DataGenerator.randomInstitutionData();
        await institutionsPage.createInstitution(institutionData);
        await institutionsPage.verifySuccessAlert();
        await institutionsPage.searchInstitution(institutionData.name);
        await institutionsPage.verifyInstitutionInTable(institutionData.name);
    });
});

f.test.describe('Institutions - Search Tests', () => {
    f.test.beforeEach(async ({ homePage, institutionsPage }) => {
        await homePage.validateHomePageIsOpened();
        await institutionsPage.dismissModal();
        await institutionsPage.selectQADevCompany();
        await institutionsPage.page.waitForLoadState('networkidle');
        await institutionsPage.navigateToInstitutions();
    });

    f.test('should search for a non-existent institution and verify no results @regression', async ({ institutionsPage }) => {
        const nonExistentName = `NONEXISTENT_INST_${DataGenerator.randomNumber(10)}`;
        await institutionsPage.searchInstitution(nonExistentName);
        await institutionsPage.verifyNoSearchResults();
    });
});

f.test.describe('Institutions - Full Lifecycle Tests', () => {
    f.test.beforeEach(async ({ homePage, institutionsPage }) => {
        await homePage.validateHomePageIsOpened();
        await institutionsPage.dismissModal();
        await institutionsPage.selectQADevCompany();
        await institutionsPage.page.waitForLoadState('networkidle');
        await institutionsPage.navigateToInstitutions();
    });

    f.test('should create and delete an institution, then verify it no longer appears @OVAC-5307 @OVAC-5046 @regression', async ({ institutionsPage }) => {
        const institutionData = DataGenerator.randomInstitutionData();

        // Create
        await institutionsPage.createInstitution(institutionData);
        await institutionsPage.verifySuccessAlert();

        // Verify it exists
        await institutionsPage.searchInstitution(institutionData.name);
        await institutionsPage.verifyInstitutionInTable(institutionData.name);

        // Delete
        await institutionsPage.deleteInstitution(institutionData.name);
        await institutionsPage.verifyDeleteSuccessAlert();

        // Verify it no longer exists
        await institutionsPage.searchInstitution(institutionData.name);
        await institutionsPage.verifyInstitutionNotInTable(institutionData.name);
    });
});

f.test.describe('Institutions - Table Columns & Administration Tests', () => {
    f.test.beforeEach(async ({ homePage, institutionsPage }) => {
        await homePage.validateHomePageIsOpened();
        await institutionsPage.dismissModal();
        await institutionsPage.selectQADevCompany();
        await institutionsPage.page.waitForLoadState('networkidle');
        await institutionsPage.navigateToInstitutions();
    });

    f.test('[Institutions] Verify that "Organization" icon is different from the "Entity" icon @XR-2299 @OVAC-5389 @regression', async ({ institutionsPage }) => {
        await institutionsPage.verifyOrganizationAndEntityIconsDiffer();
    });

    f.test('[Institutions] Verify that "Name" column is sortable @XR-2300 @regression', async ({ institutionsPage }) => {
        await institutionsPage.sortByNameColumn();
    });

    f.test('[Institutions] Verify that there is a "Level" column that is sortable @XR-2301 @regression', async ({ institutionsPage }) => {
        await institutionsPage.sortByLevelColumn();
    });

    f.test('[Institutions] Verify that "Institutions" form contains all fields @XR-2302 @regression', async ({ institutionsPage }) => {
        await institutionsPage.verifyInstitutionsTableFields();
    });

    f.test('[Institutions] Verify that "Level" column display correct value @XR-2303 @regression', async ({ institutionsPage }) => {
        await institutionsPage.verifyLevelColumnValues();
    });

    f.test('On the Institutions page, the administrator can define the minimum advance time for the organization/entity @XR-2697 @regression', async ({ institutionsPage }) => {
        await institutionsPage.openInstitutionDetails('QA DEV');
        await institutionsPage.navigateToAdministrationAgenda();
        await institutionsPage.openEditSchedulePeriod();
        await institutionsPage.setMinimumAdvanceNotice(3);
        await institutionsPage.saveSchedulePeriod();
    });

    f.test('When opening "Institutions" page - external ID label is displayed properly in the header @OVAC-4959 @regression', async ({ institutionsPage }) => {
        await institutionsPage.verifyExternalIdHeaderDisplayed();
    });

    f.test('When logged in to one organization, an admin or superadmin user can view the "Institutions" entry in the left menu @OVAC-5105 @OVAC-5493 @OVAC-5035 @regression', async ({ institutionsPage }) => {
        await expect(institutionsPage.institutionsButton).toBeVisible({ timeout: 10000 });
        await expect(institutionsPage.institutionsButton).toBeEnabled();
    });

    f.test('Verify filter by type and type column in entities table are removed @OVAC-4914 @OVAC-5484 @regression', async ({ page }) => {
        const typeColumn = page.locator('table thead th, .MuiTableHead-root th').filter({ hasText: /^Type$|^Tipo$/i });
        await expect(typeColumn).not.toBeVisible({ timeout: 5000 });
        const filterByType = page.locator('.MuiFormControl-root, .cbx-inputText-container')
            .filter({ hasText: /Filter by type|All type|Filtrar por tipo|Todos los tipos/i });
        await expect(filterByType).not.toBeVisible({ timeout: 5000 });
    });
});

f.test.describe('Institutions - Organization & Company Settings Tests', () => {
    f.test.beforeEach(async ({ homePage }) => {
        await homePage.validateHomePageIsOpened();
    });

    f.test('The user can add or edit support email for organization @XR-2605 @OVAC-5387 @smoke @regression', async ({ institutionsPage }) => {
        // 1. Navigate to company configuration settings
        await institutionsPage.navigateToCompanySettings();

        // 2. Read existing support email
        const originalEmail = await institutionsPage.getSupportEmail();

        // 3. Update support email and save
        const newSupportEmail = `support_${DataGenerator.randomNumber(4)}@grupocastelar.es`;
        await institutionsPage.updateSupportEmail(newSupportEmail);
        await institutionsPage.saveCompanySettings();
        await institutionsPage.verifyCompanySettingsSavedAlert();

        // 4. Restore original support email to avoid side effects
        await institutionsPage.updateSupportEmail(originalEmail);
        await institutionsPage.saveCompanySettings();
        await institutionsPage.verifyCompanySettingsSavedAlert();
    });

    f.test('The user is able to save all changes by clicking on the \'Save\' button - Company settings section @XR-1626 @OVAC-5767 @OVAC-5306 @regression', async ({ institutionsPage }) => {
        // 1. Navigate to company settings
        await institutionsPage.navigateToCompanySettings();

        // 2. Read original support email
        const originalEmail = await institutionsPage.getSupportEmail();

        // 3. Edit field with updated value
        const updatedEmail = `edit_${DataGenerator.randomNumber(4)}@grupocastelar.es`;
        await institutionsPage.updateSupportEmail(updatedEmail);

        // 4. Click Save and verify confirmation alert
        await institutionsPage.saveCompanySettings();
        await institutionsPage.verifyCompanySettingsSavedAlert();

        // 5. Verify the updated value persisted
        const savedEmail = await institutionsPage.getSupportEmail();
        expect(savedEmail).toBe(updatedEmail);

        // 6. Cleanup: restore original email and save
        await institutionsPage.updateSupportEmail(originalEmail);
        await institutionsPage.saveCompanySettings();
        await institutionsPage.verifyCompanySettingsSavedAlert();
    });

    f.test('Verify there is Process Created notification option @XR-3277 @OVAC-5224 @regression', async ({ institutionsPage, page }) => {
        // 1-3. Navigate to Company settings -> Customization -> Notifications
        await institutionsPage.navigateToCustomizationNotifications(envConfig.defaults.companyId);

        // 4. Verify Process Created notification option is displayed
        const processCreatedOption = page.locator('text=/Process created|Proceso creado/i').first();
        await expect(processCreatedOption).toBeVisible({ timeout: 10000 });
    });

    f.test('The user is able to change the Name of the company - Company settings section @XR-1630 @OVAC-5741 @regression', async ({ institutionsPage }) => {
        // 1-3. Navigate to Company settings
        await institutionsPage.navigateToCompanySettings(envConfig.defaults.companyId);

        // 4. Get current name and verify it can be updated
        const originalName = await institutionsPage.getCompanyName();
        expect(originalName).toBeTruthy();

        const testName = `${originalName} Test`;
        await institutionsPage.updateCompanyName(testName);
        const updatedName = await institutionsPage.getCompanyName();
        expect(updatedName).toBe(testName);

        // Restore original name
        await institutionsPage.updateCompanyName(originalName);
    });

    f.test('The user is able to change the VAT NO/CIF - Company settings section @XR-1629 @OVAC-5746 @regression', async ({ institutionsPage }) => {
        // 1-3. Navigate to Company settings
        await institutionsPage.navigateToCompanySettings(envConfig.defaults.companyId);

        // 4. Get current CIF and verify it can be edited
        const originalCif = await institutionsPage.getCompanyCif();
        expect(originalCif).toBeTruthy();

        const testCif = 'B12345678';
        await institutionsPage.updateCompanyCif(testCif);
        const updatedCif = await institutionsPage.getCompanyCif();
        expect(updatedCif).toBe(testCif);

        // Restore original CIF
        await institutionsPage.updateCompanyCif(originalCif);
    });

    f.test('The user is able to change the contact e-mail - Company settings section @XR-1628 @OVAC-5745 @regression', async ({ institutionsPage }) => {
        // 1-3. Navigate to Company settings
        await institutionsPage.navigateToCompanySettings(envConfig.defaults.companyId);

        // 4. Get current contact email and verify it can be edited
        const originalContactEmail = await institutionsPage.getCompanyContactEmail();
        expect(originalContactEmail).toBeTruthy();

        const testEmail = `contact_${DataGenerator.randomNumber(4)}@grupocastelar.es`;
        await institutionsPage.updateCompanyContactEmail(testEmail);
        const updatedEmail = await institutionsPage.getCompanyContactEmail();
        expect(updatedEmail).toBe(testEmail);

        // Restore original email
        await institutionsPage.updateCompanyContactEmail(originalContactEmail);
    });

    f.test('The user is able to change the language to English - Company settings section @XR-1627 @OVAC-5768 @regression', async ({ institutionsPage }) => {
        // 1-4. Navigate to Company Settings
        await institutionsPage.navigateToCompanySettings(envConfig.defaults.companyId);

        // 5. Modify Main language field to English and save
        await institutionsPage.updateCompanyMainLanguage('English');
        await institutionsPage.saveCompanySettings();
        await institutionsPage.verifyCompanySettingsSavedAlert();

        // Verify the Main language reflects English
        const currentLang = await institutionsPage.getCompanyMainLanguage();
        expect(currentLang).toContain('English');
    });

    f.test('The user is able to change the Organization logo - Company settings section @XR-1632 @OVAC-5769 @regression', async ({ institutionsPage }) => {
        // 1-4. Navigate to Customization -> Appearance
        await institutionsPage.navigateToCustomizationAppearance(envConfig.defaults.companyId);

        // 5-7. Upload organization logo and save
        await institutionsPage.uploadOrganizationLogo('test-data/test-logo.png');
        await institutionsPage.saveCompanySettings();
        await institutionsPage.verifyCompanySettingsSavedAlert();
    });

    f.test('Verify Entity header screen informations @OVAC-5180 @regression', async ({ institutionsPage }) => {
        // 1-3. Navigate to Entities / Company edit and verify header screen information (icon, name, type, status, actions)
        await institutionsPage.verifyEntitiesHeadingInformation(envConfig.defaults.companyId);
    });

    f.test('The fields for the "Message" email notification should have default texts if the notification is not modified @OVAC-5714 @regression', async ({ institutionsPage }) => {
        // 1-4. Navigate to Customization -> Notifications and open Message notification
        await institutionsPage.navigateToCustomizationNotifications(envConfig.defaults.companyId);
        await institutionsPage.verifyNotificationDefaultTemplateText('Message|Mensaje', ['{{', 'name']);
    });

    f.test('The fields for the "Process created" email notification should have default texts if the notification is not modified @OVAC-5726 @regression', async ({ institutionsPage }) => {
        // 1-4. Navigate to Customization -> Notifications and open Process created notification
        await institutionsPage.navigateToCustomizationNotifications(envConfig.defaults.companyId);
        await institutionsPage.verifyNotificationDefaultTemplateText('Process created|Proceso creado', ['{{', 'councilId']);
    });

    f.test('The fields for the "Documents added" email notification should have default texts if the notification is not modified @OVAC-5678 @regression', async ({ institutionsPage }) => {
        // 1-4. Navigate to Customization -> Notifications and open Documents added notification
        await institutionsPage.navigateToCustomizationNotifications(envConfig.defaults.companyId);
        await institutionsPage.verifyNotificationDefaultTemplateText('Documents added|Documentos añadidos', ['{{', 'councilId']);
    });

    f.test('The fields for the "Meeting canceled" email notification should have default texts if the notification is not modified @OVAC-5674 @regression', async ({ institutionsPage }) => {
        // 1-4. Navigate to Customization -> Notifications and open Meeting canceled notification
        await institutionsPage.navigateToCustomizationNotifications(envConfig.defaults.companyId);
        await institutionsPage.verifyNotificationDefaultTemplateText('Meeting canceled|Reunión cancelada|Cita cancelada', ['{{', 'name']);
    });

    f.test('The fields for the "Meeting rescheduled" email notification should have default texts if the notification is not modified @OVAC-5672 @regression', async ({ institutionsPage }) => {
        // 1-4. Navigate to Customization -> Notifications and open Meeting rescheduled notification
        await institutionsPage.navigateToCustomizationNotifications(envConfig.defaults.companyId);
        await institutionsPage.verifyNotificationDefaultTemplateText('Meeting rescheduled|Reunión reprogramada|Cita reagendada', ['{{', 'name']);
    });

    f.test('Verify error message display when attempting to create a schedule without assigned professionals during entity creation @OVAC-5185 @regression', async ({ institutionsPage }) => {
        // 1-4. Navigate to Administration -> Schedule and verify available period validation
        await institutionsPage.verifyScheduleCreationWithoutProfessionalsShowsError(envConfig.defaults.companyId);
    });

    f.test('The fields for the "Documents rejected" email notification should have default texts if the notification is not modified @OVAC-5679 @regression', async ({ institutionsPage }) => {
        // 1-6. Navigate to Customization -> Notifications and open Document/Documents rejected notification
        await institutionsPage.navigateToCustomizationNotifications(envConfig.defaults.companyId);
        await institutionsPage.verifyNotificationDefaultTemplateText('Documents? rejected|Documentos rechazados', ['{{', 'councilId', 'message']);
    });

    f.test('The fields for the "Meeting created" email notification should have default texts if the notification is not modified @OVAC-5671 @regression', async ({ institutionsPage }) => {
        // 1-6. Navigate to Customization -> Notifications and open Meeting created notification
        await institutionsPage.navigateToCustomizationNotifications(envConfig.defaults.companyId);
        await institutionsPage.verifyNotificationDefaultTemplateText('Meeting created|Reunión creada|Cita creada', ['{{', 'dateTime', 'councilId']);
    });

    f.test('Verify Consumptions tab is refined and contains Role (total vs max users), Storage and External Services sections @OVAC-5377 @OVAC-5376 @regression', async ({ institutionsPage }) => {
        // 1-3. Open Organization settings and verify Consumptions section cards, Roles & Date filter
        await institutionsPage.verifyConsumptionsSectionRefined(envConfig.defaults.companyId);
    });

    f.test('The user is able to Edit Entity - Entities section @OVAC-5298 @regression', async ({ institutionsPage }) => {
        // 1. Create a fresh entity to avoid mutating shared entities
        const instData = DataGenerator.randomInstitutionData();
        const updatedName = `${instData.name} Edited`;
        await institutionsPage.navigateToInstitutions();
        await institutionsPage.createInstitution(instData);
        await institutionsPage.verifySuccessAlert();

        try {
            // 2-5. Edit the created entity, save, and verify updated name in table
            await institutionsPage.editInstitutionAndVerify(instData.name, updatedName);
        } finally {
            // Cleanup: delete whichever name exists
            await institutionsPage.deleteInstitution(updatedName).catch(async () => {
                await institutionsPage.deleteInstitution(instData.name).catch(() => {});
            });
        }
    });

    f.test('The fields for the "Intention to attend" email notification should have default texts if the notification is not modified @OVAC-5713 @OVAC-4845 @regression', async ({ institutionsPage }) => {
        // 1-6. Navigate to Customization -> Notifications and open Intention to attend notification
        await institutionsPage.navigateToCustomizationNotifications(envConfig.defaults.companyId);
        await institutionsPage.verifyNotificationDefaultTemplateText('Intention to attend|Intención de asistir', ['{{', 'name']);
    });

    f.test('The fields for the "Reminder" email notification should have default texts if the notification is not modified @OVAC-5717 @regression', async ({ institutionsPage }) => {
        // 1-6. Navigate to Customization -> Notifications and open Reminder notification
        await institutionsPage.navigateToCustomizationNotifications(envConfig.defaults.companyId);
        await institutionsPage.verifyNotificationDefaultTemplateText('^Reminder$|^Recordatorio$', ['{{']);
    });

    f.test('The user is able to Ban Entity - Entities section @OVAC-5261 @regression', async ({ institutionsPage }) => {
        // 1. Create a fresh test institution so shared data stays clean
        const instData = DataGenerator.randomInstitutionData();
        await institutionsPage.navigateToInstitutions();
        await institutionsPage.createInstitution(instData);
        await institutionsPage.verifySuccessAlert();

        // 2-5. Ban entity and verify it is removed from active list
        await institutionsPage.banInstitutionAndVerify(instData.name);
    });

    f.test('The "Translations" section has been included within the "Appearance" tab, enabling users to edit titles @OVAC-4912 @regression', async ({ institutionsPage }) => {
        // 1-7. Open Appearance tab, verify Translations section and open title Edit dialog
        await institutionsPage.verifyTranslationsSectionInAppearance(envConfig.defaults.companyId);
    });
});

f.test.describe('Institutions - Entities, Licenses & Signing Settings Tests', () => {
    f.test.beforeEach(async ({ homePage }) => {
        await homePage.validateHomePageIsOpened();
    });

    f.test('User is not able to Add entity without populating required fields - Entities section @OVAC-5267 @regression', async ({ institutionsPage }) => {
        await institutionsPage.verifyAddEntityRequiredFieldsValidation(envConfig.defaults.companyId);
    });

    f.test('The organisation or entity page shows the licenses tab @OVAC-5395 @regression', async ({ institutionsPage }) => {
        await institutionsPage.verifyLicensesTabVisible(envConfig.defaults.companyId);
    });

    f.test('For an organisation or entity, the user can enable or disable licenses @OVAC-5393 @regression', async ({ institutionsPage }) => {
        await institutionsPage.verifyToggleLicenseEnableDisable(envConfig.defaults.companyId);
    });

    f.test('[Institutions] Verify that "Name" column is sortable @OVAC-5028 @regression', async ({ institutionsPage }) => {
        await institutionsPage.verifyEntitiesNameColumnSortable(envConfig.defaults.companyId);
    });

    f.test('The "Consumptions" section is presented within the "Details" tab on the institutions page @OVAC-4910 @OVAC-5212 @OVAC-5232 @OVAC-5208 @OVAC-5235 @OVAC-5373 @regression', async ({ institutionsPage }) => {
        await institutionsPage.verifyConsumptionsSectionInDetailsTab(envConfig.defaults.companyId);
    });

    f.test('User is not able to Add entity with invalid Zip code input - Entities section @OVAC-5266 @regression', async ({ institutionsPage }) => {
        f.test.fail(true, 'Bug v8.8.2: Zip code field accepts invalid input "test" without validation error and creates the entity');
        const instData = DataGenerator.randomInstitutionData();
        try {
            await institutionsPage.verifyAddEntityInvalidZipCode(instData, 'test', envConfig.defaults.companyId);
        } finally {
            await institutionsPage.deleteInstitution(instData.name).catch(() => {});
        }
    });

    f.test('The user is able to change Entity logo - Entities section @OVAC-5262 @OVAC-5265 @OVAC-5297 @regression', async ({ institutionsPage }, testInfo) => {
        f.test.slow();
        const fs = await import('fs');
        const zlib = await import('zlib');

        // Build a valid 320x100 RGB PNG matching the minimum 300x96px requirement
        const width = 320;
        const height = 100;
        const crcTable = new Uint32Array(256).map((_, n) => {
            let c = n;
            for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
            return c >>> 0;
        });
        const crc32 = (buf: Buffer) => {
            let c = 0xffffffff;
            for (const b of buf) c = crcTable[(c ^ b) & 0xff]! ^ (c >>> 8);
            return (c ^ 0xffffffff) >>> 0;
        };
        const chunk = (type: string, data: Buffer) => {
            const len = Buffer.alloc(4); len.writeUInt32BE(data.length, 0);
            const t = Buffer.from(type, 'ascii');
            const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(Buffer.concat([t, data])), 0);
            return Buffer.concat([len, t, data, crc]);
        };
        const ihdr = Buffer.alloc(13);
        ihdr.writeUInt32BE(width, 0); ihdr.writeUInt32BE(height, 4);
        ihdr[8] = 8; ihdr[9] = 2; // 8-bit RGB
        const raw = Buffer.alloc(height * (1 + width * 3), 0x44);
        for (let y = 0; y < height; y++) raw[y * (1 + width * 3)] = 0;
        const png = Buffer.concat([
            Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
            chunk('IHDR', ihdr),
            chunk('IDAT', zlib.deflateSync(raw)),
            chunk('IEND', Buffer.alloc(0)),
        ]);
        const logoPath = testInfo.outputPath('entity-logo-320x100.png');
        fs.writeFileSync(logoPath, png);

        const instData = DataGenerator.randomInstitutionData();
        await institutionsPage.navigateToInstitutions();
        await institutionsPage.createInstitution(instData);
        await institutionsPage.verifySuccessAlert();

        try {
            await institutionsPage.verifyEntityLogoUploadOnEntity(instData.name, logoPath);
        } finally {
            await institutionsPage.deleteInstitution(instData.name).catch(() => {});
        }
    });

    f.test('The fields for the "Room Access" email notification should have default texts if the notification is not modified @OVAC-5670 @regression', async ({ institutionsPage }) => {
        await institutionsPage.verifyNotificationDefaultTemplateText('^Room Access$|^Acceso a la sala$', ['{{', 'councilId', 'clientURL']);
    });

    f.test('Verify that Maximum time in advance for opening appointments is displayed on the Edit Agenda page @OVAC-5015 @regression', async ({ institutionsPage }) => {
        await institutionsPage.navigateToInstitutions();
        await institutionsPage.verifyMaximumAdvanceTimeOnEditAgenda();
    });

    f.test('The administrator has the capability to create a new user for the organization/entity - ROOT @OVAC-5722 @regression', async ({ institutionsPage, page }) => {
        const u = DataGenerator.randomUserData();
        const email = `entuser_${Date.now()}@testcouncilbox.com`;
        try {
            await institutionsPage.createUserFromEntityUsersTab(
                { name: u.name, surname: u.surname, phone: u.phone, dni: u.idCard, email },
                'Grupo Castelar'
            );
        } finally {
            await UserApiHelper.deleteUserByEmail(page.request, email).catch(() => {});
        }
    });

    f.test('The administrator can assign a new user to the organization/entity - ROOT @OVAC-5719 @regression', async ({ institutionsPage, page, request }) => {
        const instData = DataGenerator.randomInstitutionData();
        const createdUser = await UserApiHelper.createUser(request, {
            name: 'AssignEnt',
            surname: `User${Date.now().toString().slice(-4)}`,
            preferredLanguage: 'en',
        });

        await institutionsPage.navigateToInstitutions();
        await institutionsPage.createInstitution(instData);
        await institutionsPage.verifySuccessAlert();

        let targetEntityId: string | undefined;
        try {
            await institutionsPage.openInstitutionDetails(instData.name);
            targetEntityId = page.url().match(/\/entities\/edit\/(\d+)/i)?.[1];
            await institutionsPage.assignUserToEntityViaAssignEntities(instData.name, createdUser.email, targetEntityId);
        } finally {
            await institutionsPage.deleteInstitution(instData.name).catch(() => {});
            await UserApiHelper.deleteUser(request, createdUser.id).catch(() => {});
        }
    });

    f.test('Verify order of location data input fields in Location block for an organization @OVAC-5108 @regression', async ({ institutionsPage }) => {
        await institutionsPage.verifyLocationBlockFieldsOrder(envConfig.defaults.companyId);
    });

    f.test('The user can select the professional document signing method during appointments on the organization page @OVAC-5398 @regression', async ({ institutionsPage }) => {
        await institutionsPage.verifyProfessionalSigningMethodSelection(envConfig.defaults.companyId);
    });

    f.test('The user has the ability to edit the "Reminder of appointment to the designated professional" notification @OVAC-5630 @regression', async ({ institutionsPage }) => {
        await institutionsPage.navigateToCustomizationNotifications(envConfig.defaults.companyId);
        await institutionsPage.verifyNotificationDefaultTemplateText(
            /Reminder of appointment to the designated|Reminder.*professional|Recordatorio.*profesional|Reminder.*agent/i,
            ['{{']
        );
    });

    f.test('The user has the ability to edit the "Reminder of pending signature" notification @OVAC-5454 @regression', async ({ institutionsPage }) => {
        await institutionsPage.verifyNotificationDefaultTemplateText(
            /Reminder of pending signature|Recordatorio de firma pendiente/i,
            ['{{']
        );
    });

    f.test('The user is able to use pagination in Entities table @OVAC-5301 @regression', async ({ institutionsPage }) => {
        await institutionsPage.verifyEntitiesPagination();
    });

    f.test('Verify user can filter users by ROLE and STATUS on Organization Users tab @OVAC-5245 @OVAC-5256 @regression', async ({ institutionsPage }) => {
        await institutionsPage.verifyEntityUsersRoleAndStatusFilters(envConfig.defaults.companyId);
    });

    f.test('On the Institutions page, the "Kiosks" tab is shown only for the Super Administrator @OVAC-5681 @regression', async ({ homePage, institutionsPage, page }) => {
        const companyId = envConfig.defaults.companyId;
        const settingsUrl = `${envConfig.baseUrl.replace(/\/admin\/?$/, '').replace(/\/$/, '')}/company/${companyId}/entities/edit/${companyId}/general/settings`;

        // 1. As Global administrator (Superadmin): KIOSKS tab must be visible
        await page.goto(settingsUrl, { waitUntil: 'domcontentloaded' });
        await institutionsPage.dismissToastOrModal();
        const kiosksTab = page.locator('[role="tab"], button').filter({ hasText: /^KIOSKS?$|^QUIOSCOS?$/i }).first();
        await expect(kiosksTab).toBeVisible({ timeout: 15000 });

        // 2. As Entity administrator (non-Superadmin): KIOSKS tab must NOT be visible
        await homePage.simulateUserRole('admin');
        await page.goto(settingsUrl, { waitUntil: 'domcontentloaded' });
        await institutionsPage.dismissToastOrModal();
        await page.waitForTimeout(1500);
        await expect(kiosksTab).toHaveCount(0, { timeout: 5000 });
    });
});
