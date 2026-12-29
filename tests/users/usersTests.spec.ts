import * as f from '../fixtures';
import { expect } from '../fixtures';
import { DataGenerator } from '../../utils/DataGenerator';
import { UserDataStore } from '../../utils/users/UserDataStore';
import { UserApiHelper, CreatedUserData } from '../../utils/users/UserApiHelper';

f.test.describe('Users - Add User Tests', () => {
    f.test.beforeEach(async ({ homePage, usersPage }) => {
        await homePage.validateHomePageIsOpened();
        await usersPage.dismissModal();
        await usersPage.selectQADevCompany();
        await usersPage.page.waitForLoadState('domcontentloaded');
        await usersPage.navigateToUsers();
    });

    f.test('should add a new user with English language and verify it appears in the list @smoke @regression @XR-1618 @OVAC-5617 @OVAC-5637', async ({ usersPage }) => {
        const userData = DataGenerator.randomUserData();

        // Add user
        await usersPage.clickAddUser();
        await usersPage.fillUserForm(userData);
        await usersPage.selectLanguage('English');
        await usersPage.submitUserForm();
        await usersPage.verifyUserCreatedAlert();

        // Verify user in table
        const fullName = `${userData.name} ${userData.surname}`;
        await usersPage.searchUser(userData.name);
        await usersPage.verifyUserInTable(fullName);

        // Cleanup: delete the user
        await usersPage.deleteUser(fullName);
        await usersPage.verifyUserDeletedAlert();
    });

    f.test('Admin is able to create new user with \'Spanish\' language in the Users form @XR-633 @regression', async ({ usersPage }) => {
        const userData = DataGenerator.randomUserData();

        // Add user with Spanish language
        await usersPage.clickAddUser();
        await usersPage.fillUserForm(userData);
        await usersPage.selectLanguage('Spanish');
        await usersPage.submitUserForm();
        await usersPage.verifyUserCreatedAlert();

        // Verify user in table
        const fullName = `${userData.name} ${userData.surname}`;
        await usersPage.searchUser(userData.name);
        await usersPage.verifyUserInTable(fullName);

        // Cleanup: delete the user
        await usersPage.deleteUser(fullName);
        await usersPage.verifyUserDeletedAlert();
    });

    f.test('Admin is able to create new user with \'Catala\' language in the Users form @XR-626 @regression', async ({ usersPage }) => {
        const userData = DataGenerator.randomUserData();

        // Add user with Catala language
        await usersPage.clickAddUser();
        await usersPage.fillUserForm(userData);
        await usersPage.selectLanguage('Catala');
        await usersPage.submitUserForm();
        await usersPage.verifyUserCreatedAlert();

        // Verify user in table
        const fullName = `${userData.name} ${userData.surname}`;
        await usersPage.searchUser(userData.name);
        await usersPage.verifyUserInTable(fullName);

        // Cleanup: delete the user
        await usersPage.deleteUser(fullName);
        await usersPage.verifyUserDeletedAlert();
    });

    f.test('Admin is able to click the \'Return\' button in the \'Add user\' form @XR-634 @regression', async ({ usersPage }) => {
        // Open Add user form
        await usersPage.clickAddUser();

        // Click Return / Back button
        await usersPage.clickReturnFromAddUser();

        // Verify returned to Users table
        await expect(usersPage.addUserButton).toBeVisible();
    });

    f.test('The admin is able to choose entities when adding the user - Add user form @XR-1619 @regression', async ({ usersPage }) => {
        const userData = DataGenerator.randomUserData();

        // 1. Open add user form and populate step 1 fields
        await usersPage.clickAddUser();
        await usersPage.fillUserForm(userData);
        await usersPage.selectLanguage('English');

        // 2. Click Continue to proceed to Step 2 (Entities)
        await usersPage.clickContinue();

        // 3. Choose entity
        await usersPage.selectEntityInStep2('Catalan Entity');

        // 4. Click Add / Finalize button
        await usersPage.submitAddUserStep2();
        await usersPage.verifyUserCreatedAlert();

        // 5. Verify user in table
        const fullName = `${userData.name} ${userData.surname}`;
        await usersPage.searchUser(userData.name);
        await usersPage.verifyUserInTable(fullName);

        // 6. Cleanup: delete the user
        await usersPage.deleteUser(fullName);
        await usersPage.verifyUserDeletedAlert();
    });
});

f.test.describe('Users - Search Tests', () => {
    f.test.beforeEach(async ({ homePage, usersPage }) => {
        await homePage.validateHomePageIsOpened();
        await usersPage.dismissModal();
        await usersPage.selectQADevCompany();
        await usersPage.page.waitForLoadState('domcontentloaded');
        await usersPage.navigateToUsers();
    });

    f.test('should search for a non-existent user and verify no results @regression', async ({ usersPage }) => {
        // Search for a user that definitely doesn't exist
        const nonExistentName = `NONEXISTENT_USER_${DataGenerator.randomNumber(10)}`;
        await usersPage.searchUser(nonExistentName);
        await usersPage.verifyNoSearchResults();
    });

    f.test('Admin is able to use search engine to find users by user name @XR-624 @regression', async ({ usersPage }) => {
        const userData = DataGenerator.randomUserData();

        // Create user
        await usersPage.clickAddUser();
        await usersPage.fillUserForm(userData);
        await usersPage.selectLanguage('English');
        await usersPage.submitUserForm();
        await usersPage.verifyUserCreatedAlert();

        // Search by user name
        const fullName = `${userData.name} ${userData.surname}`;
        await usersPage.searchUser(userData.name);
        await usersPage.verifyUserInTable(fullName);

        // Cleanup
        await usersPage.deleteUser(fullName);
        await usersPage.verifyUserDeletedAlert();
    });

    f.test('Admin is able to use search engine to find users by user surname @XR-625 @regression', async ({ usersPage }) => {
        const userData = DataGenerator.randomUserData();

        // Create user
        await usersPage.clickAddUser();
        await usersPage.fillUserForm(userData);
        await usersPage.selectLanguage('English');
        await usersPage.submitUserForm();
        await usersPage.verifyUserCreatedAlert();

        // Search by user surname
        const fullName = `${userData.name} ${userData.surname}`;
        await usersPage.searchUser(userData.surname);
        await usersPage.verifyUserInTable(fullName);

        // Cleanup
        await usersPage.deleteUser(fullName);
        await usersPage.verifyUserDeletedAlert();
    });
});

f.test.describe('Users - Validation Tests', () => {
    f.test.beforeEach(async ({ homePage, usersPage }) => {
        await homePage.validateHomePageIsOpened();
        await usersPage.dismissModal();
        await usersPage.selectQADevCompany();
        await usersPage.page.waitForLoadState('domcontentloaded');
        await usersPage.navigateToUsers();
    });

    f.test('should show validation errors when submitting empty user form @regression', async ({ usersPage }) => {
        // Open add user form
        await usersPage.clickAddUser();

        // Try to submit without filling any fields
        await usersPage.verifyUserFormValidation();

        // Cancel the form
        await usersPage.cancelUserForm();
    });

    f.test('The admin is not able to create a user without populating the Name field - Add user form @XR-1614 @regression', async ({ usersPage }) => {
        const userData = DataGenerator.randomUserData();

        // Open add user form
        await usersPage.clickAddUser();

        // Populate all required fields except the Name field
        await usersPage.surnameInput.fill(userData.surname);
        await usersPage.phoneInput.fill(userData.phone);
        await usersPage.idCardInput.fill(userData.idCard);
        await usersPage.emailInput.fill(userData.email);

        // Click Continue
        await usersPage.clickContinue();

        // Verify error message is displayed below the Name field
        await usersPage.verifyNameError();

        // Cancel the form
        await usersPage.cancelUserForm();
    });

    f.test('The admin is not able to create a user without populating the Surname field - Add user form @XR-1615 @regression', async ({ usersPage }) => {
        const userData = DataGenerator.randomUserData();

        // Open add user form
        await usersPage.clickAddUser();

        // Populate all required fields except the Surname field
        await usersPage.nameInput.fill(userData.name);
        await usersPage.phoneInput.fill(userData.phone);
        await usersPage.idCardInput.fill(userData.idCard);
        await usersPage.emailInput.fill(userData.email);

        // Click Continue
        await usersPage.clickContinue();

        // Verify error message is displayed below the Surname field
        await usersPage.verifySurnameError();

        // Cancel the form
        await usersPage.cancelUserForm();
    });

    f.test('The admin is not able to create a user without populating the E-mail field - Add user form @XR-1616 @regression', async ({ usersPage }) => {
        const userData = DataGenerator.randomUserData();

        // Open add user form
        await usersPage.clickAddUser();

        // Populate all required fields except the E-mail field
        await usersPage.nameInput.fill(userData.name);
        await usersPage.surnameInput.fill(userData.surname);
        await usersPage.phoneInput.fill(userData.phone);
        await usersPage.idCardInput.fill(userData.idCard);

        // Click Continue
        await usersPage.clickContinue();

        // Verify error message is displayed below the E-mail field
        await usersPage.verifyEmailError();

        // Cancel the form
        await usersPage.cancelUserForm();
    });

    f.test('The admin is not able to create a user with invalid Telephone number field - Add user form @XR-1617 @regression', async ({ usersPage }) => {
        const userData = DataGenerator.randomUserData();

        // Open add user form
        await usersPage.clickAddUser();

        // Populate all required fields with invalid input on the Telephone field
        await usersPage.nameInput.fill(userData.name);
        await usersPage.surnameInput.fill(userData.surname);
        await usersPage.phoneInput.fill('invalid_phone');
        await usersPage.idCardInput.fill(userData.idCard);
        await usersPage.emailInput.fill(userData.email);

        // Click Continue
        await usersPage.clickContinue();

        // Verify error message is displayed below the Telephone field
        await usersPage.verifyPhoneError();

        // Cancel the form
        await usersPage.cancelUserForm();
    });
});

f.test.describe('Users - Edit User Tests', () => {
    f.test.beforeEach(async ({ homePage, usersPage }) => {
        await homePage.validateHomePageIsOpened();
        await usersPage.dismissModal();
        await usersPage.selectQADevCompany();
        await usersPage.page.waitForLoadState('domcontentloaded');
        await usersPage.navigateToUsers();
    });

    f.test('The user is able to change the Name - Users settings section @smoke @regression @XR-1630 @OVAC-5639', async ({ usersPage }) => {
        // 1. Create Admin Agent user via API (automatically stored in UserDataStore)
        const user = await usersPage.createAdminAgentUserViaApi();
        expect(user).toBeDefined();
        expect(user.id).toBeGreaterThan(0);

        // 2. Search for the user in UI
        await usersPage.searchUser(user.email);
        await usersPage.verifyUserInTable(user.fullName);

        // 3. Edit user's name
        const newName = `EDITED_${DataGenerator.randomNumber(6)}`;
        await usersPage.editUser({ name: newName });
        await usersPage.verifyUserEditedAlert();

        // 4. Update user object in UserDataStore
        const updatedUser = UserDataStore.updateUser(user.id, { name: newName });
        expect(updatedUser?.fullName).toBe(`${newName} ${user.surname}`);

        // 5. Click back button to return to the users table
        await usersPage.clickBackButton();

        // 6. Search for updated name and verify new name is in the table
        await usersPage.searchUser(newName);
        await usersPage.verifyUserInTable(updatedUser!.fullName);

        // 7. Cleanup: delete the edited user
        await usersPage.deleteUser(updatedUser!.fullName);
        await usersPage.verifyUserDeletedAlert();
    });

    f.test('The user is able to change the Surname - Users settings section @smoke @regression @XR-1631', async ({ usersPage }) => {
        // 1. Create Admin Agent user via API (automatically stored in UserDataStore)
        const user = await usersPage.createAdminAgentUserViaApi();
        expect(user).toBeDefined();
        expect(user.id).toBeGreaterThan(0);

        // 2. Search for the user in UI
        await usersPage.searchUser(user.email);
        await usersPage.verifyUserInTable(user.fullName);

        // 3. Edit user's surname
        const newSurname = `EDITED_SURNAME_${DataGenerator.randomNumber(6)}`;
        await usersPage.editUser({ surname: newSurname });
        await usersPage.verifyUserEditedAlert();

        // 4. Update user object in UserDataStore
        const updatedUser = UserDataStore.updateUser(user.id, { surname: newSurname });
        expect(updatedUser?.fullName).toBe(`${user.name} ${newSurname}`);

        // 5. Click back button to return to the users table
        await usersPage.clickBackButton();

        // 6. Search for updated surname and verify new surname is in the table
        await usersPage.searchUser(newSurname);
        await usersPage.verifyUserInTable(updatedUser!.fullName);

        // 7. Cleanup: delete the edited user
        await usersPage.deleteUser(updatedUser!.fullName);
        await usersPage.verifyUserDeletedAlert();
    });

    f.test('The user is able to view Email field is disabled - Users settings section @smoke @regression @XR-1632', async ({ usersPage, request }) => {
        // 1. Create Admin Agent user via API
        const user = await usersPage.createAdminAgentUserViaApi();
        expect(user).toBeDefined();
        expect(user.id).toBeGreaterThan(0);

        try {
            // 2. Search for the user in UI
            await usersPage.searchUser(user.email);
            await usersPage.verifyUserInTable(user.fullName);

            // 3. Open user edit form
            await usersPage.openEditUserForm();

            // 4. Verify email is populated from user object and is disabled/read-only
            await usersPage.verifyEmailIsDisabled(user.email);

            // 5. Click back button
            await usersPage.clickBackButton();

            // 6. Cleanup: re-filter after Back reset and delete the specific user
            await usersPage.searchUser(user.email);
            await usersPage.verifyUserInTable(user.fullName);
            await usersPage.deleteUser(user.fullName);
            await usersPage.verifyUserDeletedAlert();
        } finally {
            await UserApiHelper.deleteUser(request, user.id).catch(() => {});
        }
    });

    f.test('The user is able to change the Phone - Users settings section @smoke @regression @XR-1633', async ({ usersPage, request }) => {
        // 1. Create Admin Agent user via API
        const user = await usersPage.createAdminAgentUserViaApi();
        expect(user).toBeDefined();
        expect(user.id).toBeGreaterThan(0);

        try {
            // 2. Search for the user in UI
            await usersPage.searchUser(user.email);
            await usersPage.verifyUserInTable(user.fullName);

            // 3. Edit phone number
            const newPhone = `6${DataGenerator.randomNumber(7)}`;
            await usersPage.editUser({ phone: newPhone });
            await usersPage.verifyUserEditedAlert();

            // 4. Update user object in UserDataStore
            const updatedUser = UserDataStore.updateUser(user.id, { phone: newPhone });
            expect(updatedUser?.phone).toBe(newPhone);

            // 5. Verify the updated phone value in the edit form
            await usersPage.verifyPhoneInEditForm(newPhone);

            // 6. Click back button to return to table
            await usersPage.clickBackButton();

            // 7. Cleanup: re-filter after Back reset and delete the edited user
            await usersPage.searchUser(user.email);
            await usersPage.verifyUserInTable(user.fullName);
            await usersPage.deleteUser(user.fullName);
            await usersPage.verifyUserDeletedAlert();
        } finally {
            await UserApiHelper.deleteUser(request, user.id).catch(() => {});
        }
    });

    f.test('The user is able to change the Language to English - Users settings section @smoke @regression @XR-1634', async ({ usersPage, request }) => {
        // 1. Create Admin Agent user via API with Spanish as default language ('es')
        const user = await usersPage.createAdminAgentUserViaApi({ preferredLanguage: 'es' });
        expect(user).toBeDefined();
        expect(user.id).toBeGreaterThan(0);

        try {
            // 2. Search for the user in UI
            await usersPage.searchUser(user.email);
            await usersPage.verifyUserInTable(user.fullName);

            // 3. Edit language to English
            await usersPage.editUser({ language: 'English' });
            await usersPage.verifyUserEditedAlert();

            // 4. Verify language changed to English in the edit form
            await usersPage.verifyLanguageInEditForm('English');

            // 5. Click back button to return to table
            await usersPage.clickBackButton();

            // 6. Cleanup: re-filter after Back reset and delete user
            await usersPage.searchUser(user.email);
            await usersPage.verifyUserInTable(user.fullName);
            await usersPage.deleteUser(user.fullName);
            await usersPage.verifyUserDeletedAlert();
        } finally {
            await UserApiHelper.deleteUser(request, user.id).catch(() => {});
        }
    });
});

f.test.describe('Users - Edit Language Tests', () => {
    f.test.describe.configure({ mode: 'serial' });

    let sharedUser: CreatedUserData;

    f.test.beforeAll(async ({ request }) => {
        // Create 1 single Admin Agent user via API for all language tests
        sharedUser = await UserApiHelper.createAdminAgentUser(request, { preferredLanguage: 'en' });
        expect(sharedUser).toBeDefined();
        expect(sharedUser.id).toBeGreaterThan(0);
    });

    f.test.beforeEach(async ({ homePage, usersPage }) => {
        await homePage.validateHomePageIsOpened();
        await usersPage.dismissToastOrModal();
        if (!usersPage.page.url().includes('/users')) {
            await usersPage.navigateToUsers();
        }
        await usersPage.searchUser(sharedUser.email);
        await usersPage.verifyUserInTable(sharedUser.fullName);
    });

    f.test('The user is able to change the Language to Italiano @smoke @regression @XR-2540', async ({ usersPage }) => {
        await usersPage.editUser({ language: 'Italiano' });
        await usersPage.verifyUserEditedAlert();
        await usersPage.verifyLanguageInEditForm('Italiano');
        await usersPage.clickBackButton();
    });

    f.test('The user is able to change the Language to Catala @smoke @regression @XR-2541', async ({ usersPage }) => {
        await usersPage.editUser({ language: 'Catala' });
        await usersPage.verifyUserEditedAlert();
        await usersPage.verifyLanguageInEditForm('Catala');
        await usersPage.clickBackButton();
    });

    f.test('The user is able to change the Language to Euskera @smoke @regression @XR-2542', async ({ usersPage }) => {
        await usersPage.editUser({ language: 'Euskera' });
        await usersPage.verifyUserEditedAlert();
        await usersPage.verifyLanguageInEditForm('Euskera');
        await usersPage.clickBackButton();
    });

    f.test('The user is able to change the Language to Espanol @smoke @regression @XR-2543', async ({ usersPage }) => {
        await usersPage.editUser({ language: 'Español' });
        await usersPage.verifyUserEditedAlert();
        await usersPage.verifyLanguageInEditForm('Español');
        await usersPage.clickBackButton();

        // Cleanup: re-filter after Back reset and delete the shared user
        await usersPage.searchUser(sharedUser.email);
        await usersPage.verifyUserInTable(sharedUser.fullName);
        await usersPage.deleteUser(sharedUser.fullName);
        await usersPage.verifyUserDeletedAlert();
    });

    f.test.afterAll(async ({ request }) => {
        if (sharedUser?.id) {
            await UserApiHelper.deleteUser(request, sharedUser.id).catch(() => {});
        }
    });
});

f.test.describe('Users - Table Header & Display Tests', () => {
    f.test.beforeEach(async ({ homePage, usersPage }) => {
        await homePage.validateHomePageIsOpened();
        await usersPage.dismissModal();
        await usersPage.selectQADevCompany();
        await usersPage.page.waitForLoadState('domcontentloaded');
        await usersPage.navigateToUsers();
    });

    f.test('When opening "Users" page - external ID label is displayed properly in the header @XR-3032 @regression', async ({ usersPage }) => {
        await usersPage.verifyExternalIdHeaderDisplayed();
    });

    f.test('Ratings are showing in proper colour on the "Users" page @XR-3060 @regression', async ({ usersPage }) => {
        await usersPage.verifyRatingColorsInTable();
    });

    f.test('It is possible to filter users by "Name" on the "Users" page @XR-2989 @regression', async ({ usersPage }) => {
        await usersPage.selectColumnSortOption('Name');
        await usersPage.clickSortArrowInFirstColumn();
    });

    f.test('It is possible to filter users by "Surname" on the "Users" page @XR-2988 @regression', async ({ usersPage }) => {
        await usersPage.selectColumnSortOption('Surname');
        await usersPage.clickSortArrowInFirstColumn();
    });
});

f.test.describe('Users - Details Page Tests', () => {
    f.test.beforeEach(async ({ homePage, usersPage }) => {
        await homePage.validateHomePageIsOpened();
        await usersPage.dismissModal();
        await usersPage.selectQADevCompany();
        await usersPage.page.waitForLoadState('domcontentloaded');
        await usersPage.navigateToUsers();
    });

    f.test('On the user page, the appointments tab with appointments is displayed @XR-2967 @regression', async ({ usersPage }) => {
        await usersPage.clickUserRow(/Ammar\s+Mi[cč]ijevi[cć]/i);
        await usersPage.clickAppointmentsTabOnUserDetails();
        await usersPage.verifyUserAppointmentsTableDisplayed();
    });

    f.test('The users page shows the "Activity" tab for users @XR-2999 @regression', async ({ usersPage }) => {
        await usersPage.clickUserRow('AmmarProfi AmmarProfi');
        await usersPage.verifyActivityTabDisplayed();
    });

    f.test('The user can modify the month on the "Activity" tab @XR-3000 @regression', async ({ usersPage }) => {
        await usersPage.clickUserRow('AmmarProfi AmmarProfi');
        await usersPage.clickActivityTabOnUserDetails();
        await usersPage.modifyMonthOnActivityTab();
    });

    f.test('On the users page, on the "Activity" tab, the user can hover over the charts @XR-3001 @regression', async ({ usersPage }) => {
        await usersPage.clickUserRow('AmmarProfi AmmarProfi');
        await usersPage.clickActivityTabOnUserDetails();
        await usersPage.hoverOverActivityChart();
    });

    f.test('Verify that "Edit user" page contains all fields @XR-2564 @OVAC-5197 @regression', async ({ usersPage }) => {
        // 1-3. Logged in and navigate to Users
        // 4. Click on user row and verify all edit fields and tabs are displayed
        await usersPage.clickFirstUserRow();
        await usersPage.verifyEditUserPageContainsAllFieldsAndTabs();
    });


    f.test('The user can choose appointments with a In pause status on the Users page @XR-3275 @OVAC-5734 @regression', async ({ usersPage, page }) => {
        await usersPage.clickUserRow(/Ammar\s+Mi[cč]ijevi[cć]/i);
        await usersPage.clickAppointmentsTabOnUserDetails();

        const statusCombo = page.getByRole('combobox', { name: /Status|Estado/i }).or(
            page.locator('.MuiFormControl-root').filter({ hasText: /Status|Estado/i }).locator('[role="combobox"], [role="button"]')
        ).first();
        await f.expect(statusCombo).toBeVisible({ timeout: 15000 });
        await statusCombo.click({ force: true });
        const inPauseOpt = page.locator('[role="option"], li').filter({ hasText: /In pause|En pausa/i }).first();
        await f.expect(inPauseOpt).toBeVisible({ timeout: 5000 });
        await page.keyboard.press('Escape');
    });

    f.test('The Activity tab on the Users page displays appointments pie chart @XR-3276 @OVAC-5692 @regression', async ({ usersPage, page }) => {
        await usersPage.clickFirstUserRow();
        const appTab = page.locator('[role="tab"], .MuiTab-root, button').filter({ hasText: /^APPOINTMENTS$/i }).first();
        await appTab.waitFor({ state: 'visible', timeout: 10000 });
        await appTab.click();

        const charts = page.locator('canvas, svg, [class*="chart" i]').first();
        await f.expect(charts).toBeVisible({ timeout: 15000 });
    });

    f.test('The "Process" tab is visible on the user\'s page @OVAC-5048 @regression', async ({ usersPage }) => {
        // 1-3. Navigate to Users page and click user
        await usersPage.clickFirstUserRow();

        // 4. Verify "Process" / "Processes" tab is displayed
        await usersPage.verifyProcessesTabDisplayed();
    });

    f.test('The "Process" tab accurately displays the count of processes on the user\'s page @OVAC-5047 @regression', async ({ usersPage }) => {
        // 1-4. Navigate to Users and open a valid user's details (avoids corrupted first-row DNI blocking tab switch)
        await usersPage.clickUserRow(/Ammar\s+Mi[cč]ijevi[cć]/i);

        // 5. Click on "Process" tab and verify table and process count
        await usersPage.clickProcessesTabOnUserDetails();
        const countText = await usersPage.verifyUserProcessesTableDisplayed();
        f.expect(countText).toBeTruthy();
    });

    f.test('The user can access and apply all filters on the "Process" tab of the user\'s page @OVAC-5045 @regression', async ({ usersPage }) => {
        // 1-4. Navigate to a valid user's details
        await usersPage.clickUserRow(/Ammar\s+Mi[cč]ijevi[cć]/i);

        // 5-6. Click Process tab and verify filters can be accessed
        await usersPage.clickProcessesTabOnUserDetails();
        await usersPage.verifyProcessesFiltersDisplayed();
    });

    f.test('The super administrator or administrator can export a file with users by using a certain filter on the users page @OVAC-5280 @regression', async ({ usersPage }) => {
        // 1-4. Trigger export procedure on Users page and verify file is downloaded
        const filename = await usersPage.exportUsersReport();
        f.expect(filename).toMatch(/\.(csv|xlsx|xls)$/i);
    });

    f.test('A file with appointments for a specific user can be exported by the super administrator or administrator @OVAC-5294 @regression', async ({ usersPage, page }) => {
        // 1-4. Navigate to user details
        await usersPage.clickUserRow('AmmarProfi AmmarProfi');

        // 5. Navigate to Appointments tab
        const appTab = page.locator('[role="tab"], .MuiTab-root, button').filter({ hasText: /^APPOINTMENTS$/i }).first();
        await appTab.waitFor({ state: 'visible', timeout: 10000 });
        await appTab.click();
        await page.waitForTimeout(1000);

        // 6. Initiate export process and verify downloaded file
        const filename = await usersPage.exportUserAppointments();
        f.expect(filename).toMatch(/\.csv$/i);
    });

    f.test('Verify alphabetical ascending sort by role in user list - Users page @OVAC-5831 @regression', async ({ usersPage }) => {
        // 1. Navigate to Users page
        await usersPage.navigateToUsers();

        // 2. Sort by Role ascending and verify rows
        await usersPage.sortByRoleAscending();
    });

    f.test('Verify "Include deleted users" option is available and functional in user data exports - Users @OVAC-5052 @regression', async ({ usersPage }) => {
        // 1. Navigate to Users page
        await usersPage.navigateToUsers();

        // 2. Verify statuses and inclusion in user data exports
        await usersPage.verifyIncludeDeletedUsersInExport();
    });

    f.test('Verify connected users filter option is available @OVAC-5146 @OVAC-5145 @regression', async ({ usersPage }) => {
        // 1. Navigate to Users page
        await usersPage.navigateToUsers();

        // 2. Verify connected users filter option
        await usersPage.verifyConnectedUsersFilterAvailable();
    });

    f.test('Verify read-only display of user creation date, activation date, and last login details on the User details page @OVAC-5482 @regression', async ({ usersPage }) => {
        // 1. Navigate to user details
        await usersPage.clickFirstUserRow();

        // 2. Verify creation date, activation date, and last connection read-only details
        await usersPage.verifyUserDetailsInformativeFields();
    });

    f.test('Users with the "Supervisor" role can be created by the super administrator and the administrator @OVAC-5800 @regression', async ({ usersPage }) => {
        // 1-3. Navigate to Users page
        await usersPage.navigateToUsers();

        // 4. Click Add user button
        await usersPage.clickAddUser();

        // 5-9. Fill details
        const supervisorUser = DataGenerator.randomUserData();
        const fullName = `${supervisorUser.name} ${supervisorUser.surname}`;

        try {
            await usersPage.fillUserForm(supervisorUser);
            await usersPage.selectLanguage('Español');

            // 10. Select "Supervisor" from Role drop-down menu
            await usersPage.selectRoleInAddUser('Supervisor');

            // 11. Click Continue to open Entities / Institutions tab
            await usersPage.clickContinue();

            // 12. Assign institution by clicking the toggle switch
            await usersPage.assignInstitutionInStep2();

            // 13. Click ADD button
            await usersPage.submitAddUserStep2();
            await usersPage.verifyUserCreatedAlert();

            // Cleanup: filter and delete the created supervisor user specifically
            await usersPage.searchUser(supervisorUser.email);
            await usersPage.verifyUserInTable(fullName);
            await usersPage.deleteUser(fullName);
            await usersPage.verifyUserDeletedAlert();
        } finally {
            await usersPage.deleteUserByEmailViaApi(supervisorUser.email).catch(() => {});
        }
    });

    f.test('The file with appointments for a specific user can be exported by the superadministrator or administrator @OVAC-5798 @regression', async ({ usersPage, page }) => {
        // 1-3. Navigate to Users page
        await usersPage.navigateToUsers();

        // 4. Click on desired user
        await usersPage.clickUserRow('AmmarProfi AmmarProfi');

        // 5. Click Appointments tab
        const appTab = page.locator('[role="tab"], .MuiTab-root, button').filter({ hasText: /^APPOINTMENTS$|^CITAS$/i }).first();
        await appTab.waitFor({ state: 'visible', timeout: 10000 });
        await appTab.click();
        await page.waitForTimeout(1000);

        // 6. Choose desired filter for appointments
        const periodCombo = page.getByRole('combobox', { name: /Period|Periodo/i }).or(
            page.locator('.MuiFormControl-root').filter({ hasText: /Period|Periodo/i }).locator('[role="combobox"], [role="button"]')
        ).first();
        if (await periodCombo.isVisible({ timeout: 5000 }).catch(() => false)) {
            await periodCombo.click({ force: true });
            await page.waitForTimeout(500);
            const periodOption = page.locator('[role="option"], li').filter({ hasText: /This month|Este mes|All|Todos/i }).first();
            if (await periodOption.isVisible({ timeout: 3000 }).catch(() => false)) {
                await periodOption.click();
                await page.waitForTimeout(500);
            }
        }

        // 7. Click EXPORT button and verify file download
        const filename = await usersPage.exportUserAppointments();
        f.expect(filename).toMatch(/\.(csv|xlsx|xls)$/i);
    });

    f.test('From the "Activity" tab, the user can access the satisfaction window @OVAC-5006 @regression', async ({ usersPage }) => {
        // 1-4. Navigate to Users and click on user profile
        await usersPage.navigateToUsers();
        await usersPage.clickUserRow('AmmarProfi AmmarProfi');

        // 5. Click on Activity tab
        await usersPage.verifyActivityTabDisplayed();
        await usersPage.clickActivityTabOnUserDetails();

        // 6. Click Satisfaction section and verify Satisfaction window opens
        await usersPage.verifySatisfactionWindowFromActivityTab();
    });

    f.test('Verify User header screen information @OVAC-5182 @regression', async ({ usersPage }) => {
        // 1-3. Navigate to Users, open user profile, and verify header information
        await usersPage.navigateToUsers();
        await usersPage.clickUserRow('AmmarProfi AmmarProfi');
        await usersPage.verifyUserHeaderScreenInformation('AmmarProfi AmmarProfi');
    });

    f.test('The administrator can modify the role of a user @OVAC-5511 @regression', async ({ usersPage, request }) => {
        const created = await UserApiHelper.createUser(request, {
            name: 'RoleEdit',
            surname: `User${Date.now().toString().slice(-4)}`,
            preferredLanguage: 'en',
        });

        try {
            await usersPage.modifyUserRoleAndVerify(created.email, created.fullName, /^Supervisor$/i);
        } finally {
            await UserApiHelper.deleteUser(request, created.id).catch(() => {});
        }
    });

    f.test('The administrator has the ability to create new users @OVAC-5155 @OVAC-5106 @regression', async ({ usersPage }) => {
        const userData = DataGenerator.randomUserData();
        await usersPage.navigateToUsers();

        try {
            await usersPage.verifyAdminCreateUserWithRequiredValidationAndEntities(userData, 'Grupo Castelar');
        } finally {
            await usersPage.deleteUserByEmailViaApi(userData.email).catch(() => {});
        }
    });

    f.test('The user is able to create a new user with the "Appointment Agent" (Agent) role @OVAC-5011 @OVAC-5597 @OVAC-5731 @regression', async ({ usersPage }) => {
        await usersPage.navigateToUsers();
        await usersPage.clickAddUser();

        const agentUser = DataGenerator.randomUserData();
        const fullName = `${agentUser.name} ${agentUser.surname}`;

        try {
            await usersPage.fillUserForm(agentUser);
            await usersPage.selectLanguage('Español');
            await usersPage.selectRoleInAddUser('Agent');
            await usersPage.clickContinue();
            await usersPage.assignInstitutionInStep2();
            await usersPage.submitAddUserStep2();
            await usersPage.verifyUserCreatedAlert();

            await usersPage.searchUser(agentUser.email);
            await usersPage.verifyUserInTable(fullName);
            await usersPage.deleteUser(fullName);
            await usersPage.verifyUserDeletedAlert();
        } finally {
            await usersPage.deleteUserByEmailViaApi(agentUser.email).catch(() => {});
        }
    });

    f.test('The user has the ability to create a new user with the Administrator-Professional (Admin agent) role @OVAC-5427 @regression', async ({ usersPage }) => {
        await usersPage.navigateToUsers();
        await usersPage.clickAddUser();

        const adminAgentUser = DataGenerator.randomUserData();
        const fullName = `${adminAgentUser.name} ${adminAgentUser.surname}`;

        try {
            await usersPage.fillUserForm(adminAgentUser);
            await usersPage.selectLanguage('Español');
            await usersPage.selectRoleInAddUser('Admin agent');
            await usersPage.clickContinue();
            await usersPage.assignInstitutionInStep2();
            await usersPage.submitAddUserStep2();
            await usersPage.verifyUserCreatedAlert();

            await usersPage.searchUser(adminAgentUser.email);
            await usersPage.verifyUserInTable(fullName);
            await usersPage.deleteUser(fullName);
            await usersPage.verifyUserDeletedAlert();
        } finally {
            await usersPage.deleteUserByEmailViaApi(adminAgentUser.email).catch(() => {});
        }
    });

    f.test('When a user clicks on the "Status" section for a canceled appointment on the Users page, the "Details" window appears @OVAC-5139 @regression', async ({ usersPage, page }) => {
        await usersPage.navigateToUsers();
        await usersPage.clickUserRow('AmmarProfi AmmarProfi');

        const appTab = page.locator('[role="tab"], .MuiTab-root, button').filter({ hasText: /^APPOINTMENTS$|^CITAS$/i }).first();
        await appTab.waitFor({ state: 'visible', timeout: 10000 });
        await appTab.click();
        await page.waitForTimeout(1000);

        // Select Canceled in Status filter so canceled appointments are shown
        const statusCombo = page.getByRole('combobox', { name: /Status|Estado/i }).first();
        if (await statusCombo.isVisible({ timeout: 5000 }).catch(() => false)) {
            await statusCombo.locator('..').click({ force: true });
            const canceledOpt = page.getByRole('option', { name: /Canceled|Cancelada/i }).or(page.locator('li').filter({ hasText: /Canceled|Cancelada/i })).first();
            await canceledOpt.waitFor({ state: 'visible', timeout: 5000 });
            await canceledOpt.click();
            await page.keyboard.press('Escape');
            await page.waitForTimeout(1000);
        }

        // Broaden Period filter if no canceled rows appear in default period
        let canceledCell = page.locator('tbody tr').getByText(/Canceled|Cancelada/i).first();
        if (!(await canceledCell.isVisible({ timeout: 3000 }).catch(() => false))) {
            const periodCombo = page.getByRole('combobox', { name: /Period|Periodo/i }).first();
            if (await periodCombo.isVisible({ timeout: 3000 }).catch(() => false)) {
                await periodCombo.locator('..').click({ force: true });
                const broaderOpt = page.locator('[role="option"], li').filter({ hasText: /This year|Este año|All|Todos|This month|Este mes/i }).last();
                if (await broaderOpt.isVisible({ timeout: 3000 }).catch(() => false)) {
                    await broaderOpt.click();
                    await page.waitForTimeout(1500);
                }
            }
            canceledCell = page.locator('tbody tr').getByText(/Canceled|Cancelada/i).first();
        }

        await canceledCell.waitFor({ state: 'visible', timeout: 10000 });
        await canceledCell.click();

        const detailsDialog = page.locator('[role="dialog"]:visible, .MuiDialog-paper:visible').last();
        await f.expect(detailsDialog).toBeVisible({ timeout: 10000 });
        await f.expect(detailsDialog).toContainText(/Details|Detalles/i);
        await f.expect(detailsDialog).toContainText(/Canceled|Cancelada/i);
        await f.expect(detailsDialog).toContainText(/Modified by|Modificado por/i);
        await page.keyboard.press('Escape');
    });

    f.test('Users Activity tab displays Process pie chart, process counts across periods, and Process line on graph @OVAC-5498 @OVAC-5499 @OVAC-5500 @regression', async ({ usersPage, page }) => {
        await usersPage.navigateToUsers();
        await usersPage.clickUserRow('AmmarProfi AmmarProfi');
        await usersPage.verifyActivityTabDisplayed();
        await usersPage.clickActivityTabOnUserDetails();

        // OVAC-5499 & OVAC-5498: Verify PROCESSES pie chart card with Attended & Generated counts (case-sensitive to avoid sidebar "Processes")
        const processCardHeading = page.getByText(/^PROCESSES$|^PROCESOS$/).first();
        await f.expect(processCardHeading).toBeVisible({ timeout: 15000 });
        const processCard = processCardHeading.locator('xpath=ancestor::div[1]');
        await f.expect(processCard).toContainText(/Attended|Atendidos/i, { timeout: 5000 });
        await f.expect(processCard).toContainText(/Generated|Generados/i, { timeout: 5000 });

        // OVAC-5500: Verify "Processes" series legend/line indicator on the activity graph
        await f.expect(page.getByText(/^Processes$|^Procesos$/i).last()).toBeVisible({ timeout: 10000 });

        // OVAC-5498: Switch time period (e.g. This month -> This year) and verify process counts remain displayed
        const dateCombobox = page.getByRole('combobox', { name: /Date|Fecha/i }).first();
        if (await dateCombobox.isVisible({ timeout: 3000 }).catch(() => false)) {
            await dateCombobox.click({ force: true });
            const yearOpt = page.locator('[role="option"]:visible, li:visible')
                .filter({ hasText: /This year|All|Este año|Todo/i })
                .first();
            if (await yearOpt.waitFor({ state: 'visible', timeout: 3000 }).then(() => true).catch(() => false)) {
                await yearOpt.click();
                await page.waitForTimeout(800);
                await f.expect(processCard).toContainText(/\d+/, { timeout: 5000 });
            } else {
                await page.keyboard.press('Escape').catch(() => {});
            }
        }
    });

    f.test('Green online indicator dot is shown next to the currently logged-in user on the Users page @OVAC-4969 @regression', async ({ usersPage, page }) => {
        await usersPage.navigateToUsers();
        await usersPage.searchUser('Ammar Micijevic');
        const loggedInRow = page.locator('tbody tr').filter({ hasText: 'Ammar Micijevic' }).first();
        await loggedInRow.waitFor({ state: 'visible', timeout: 15000 });

        const greenDot = loggedInRow.locator('td').first().locator('i.ri-checkbox-blank-circle-fill, span[class*="online" i], sup i').first();
        await f.expect(greenDot).toBeVisible({ timeout: 10000 });
        const color = await greenDot.evaluate(el => window.getComputedStyle(el).color);
        expect(color, 'Expected green color for logged-in user indicator dot').toMatch(/rgb\(\s*0\s*,\s*128\s*,\s*0\s*\)|rgb\(\s*18\s*,\s*136\s*,\s*81\s*\)|rgb\(\s*34\s*,|rgb\(\s*46\s*,|rgb\(\s*76\s*,/i);
    });
});
