import * as f from '../fixtures';
import { DataGenerator } from '../../utils/DataGenerator';
import { TagData } from '../../pages/templates/TagsPage';

f.test.describe('Templates - Tags Tests', () => {
    let tagData: TagData;

    f.test.beforeEach(async ({ homePage, tagsPage }) => {
        await homePage.validateHomePageIsOpened();
        await tagsPage.dismissModal();
        await tagsPage.selectQADevCompany();
        await tagsPage.page.waitForLoadState('domcontentloaded');
        await tagsPage.navigateToTemplates();
        await tagsPage.navigateToTagsTab();
    });

    f.test.afterEach(async ({ tagsPage }) => {
        if (tagData?.key) {
            await tagsPage.deleteTag(tagData.key);
            await tagsPage.verifyDeleteSuccessAlert();
        }
    });

    f.test('The user is able to Add a new tag and search tag by code - Tags @OVAC-4873 @OVAC-4874 @smoke @regression', async ({ tagsPage }) => {
        tagData = DataGenerator.randomTagData();
        await tagsPage.createTag(tagData);
        await tagsPage.searchTag(tagData.key);
        await tagsPage.verifyTagInTable(tagData.key);
    });
});

f.test.describe('Templates - Tags Search Tests', () => {
    f.test.beforeEach(async ({ homePage, tagsPage }) => {
        await homePage.validateHomePageIsOpened();
        await tagsPage.dismissModal();
        await tagsPage.selectQADevCompany();
        await tagsPage.page.waitForLoadState('domcontentloaded');
        await tagsPage.navigateToTemplates();
        await tagsPage.navigateToTagsTab();
    });

    f.test('should search for a non-existent tag and verify no results @regression', async ({ tagsPage }) => {
        const nonExistentKey = `NONEXISTENT_TAG_${DataGenerator.randomNumber(10)}`;
        await tagsPage.searchTag(nonExistentKey);
        await tagsPage.verifyNoSearchResults();
    });
});

f.test.describe('Templates - Tags Edit Tests', () => {
    let tagData: TagData;

    f.test.beforeEach(async ({ homePage, tagsPage }) => {
        await homePage.validateHomePageIsOpened();
        await tagsPage.dismissModal();
        await tagsPage.selectQADevCompany();
        await tagsPage.page.waitForLoadState('domcontentloaded');
        await tagsPage.navigateToTemplates();
        await tagsPage.navigateToTagsTab();
    });

    f.test.afterEach(async ({ tagsPage }) => {
        if (tagData?.key) {
            await tagsPage.deleteTag(tagData.key);
            await tagsPage.verifyDeleteSuccessAlert();
        }
    });

    f.test('The user is able to edit already existing tag - Tags @OVAC-4894 @regression', async ({ tagsPage }) => {
        tagData = DataGenerator.randomTagData();

        // Create the tag
        await tagsPage.createTag(tagData);
        await tagsPage.searchTag(tagData.key);
        await tagsPage.verifyTagInTable(tagData.key);

        // Edit the tag's value
        const newValue = `edited_value_${DataGenerator.randomString(6)}`;
        await tagsPage.editTag(tagData.key, { value: newValue });

        // Verify the tag still exists with its key (key doesn't change)
        await tagsPage.searchTag(tagData.key);
        await tagsPage.verifyTagInTable(tagData.key);
    });
});

f.test.describe('Templates - Tags Delete Tests', () => {
    f.test.beforeEach(async ({ homePage, tagsPage }) => {
        await homePage.validateHomePageIsOpened();
        await tagsPage.dismissModal();
        await tagsPage.selectQADevCompany();
        await tagsPage.page.waitForLoadState('domcontentloaded');
        await tagsPage.navigateToTemplates();
        await tagsPage.navigateToTagsTab();
    });

    f.test('should create and delete a tag, then verify it no longer appears @XR-1607 @regression', async ({ tagsPage }) => {
        const tagData = DataGenerator.randomTagData();

        // Create tag
        await tagsPage.createTag(tagData);
        await tagsPage.searchTag(tagData.key);
        await tagsPage.verifyTagInTable(tagData.key);

        // Delete tag
        await tagsPage.deleteTag(tagData.key);
        await tagsPage.verifyDeleteSuccessAlert();

        // Verify it no longer exists
        await tagsPage.searchTag(tagData.key);
        await tagsPage.verifyTagNotInTable(tagData.key);
    });
});

f.test.describe('Templates - Tags Validation Tests', () => {
    f.test.beforeEach(async ({ homePage, tagsPage }) => {
        await homePage.validateHomePageIsOpened();
        await tagsPage.dismissModal();
        await tagsPage.selectQADevCompany();
        await tagsPage.page.waitForLoadState('domcontentloaded');
        await tagsPage.navigateToTemplates();
        await tagsPage.navigateToTagsTab();
    });

    f.test('should not allow creating tag without value field @XR-1605 @regression', async ({ tagsPage }) => {
        const tagData = DataGenerator.randomTagData();

        await tagsPage.openCreateTagForm();
        // Fill only code/key and description, leave value empty
        await tagsPage.tagKeyInput.fill(tagData.key);
        await tagsPage.tagDescriptionInput.fill(tagData.description);

        // Click Save button
        await tagsPage.submitCreateForm();

        // Verify the dialog stays open and validation error is visible
        await tagsPage.verifyCreateTagFormVisible();
        await tagsPage.verifyFieldRequiredError();
    });

    f.test('should not allow creating tag without code field @XR-1604 @regression', async ({ tagsPage }) => {
        const tagData = DataGenerator.randomTagData();

        await tagsPage.openCreateTagForm();
        // Fill only value and description, leave code/key empty
        await tagsPage.tagValueInput.fill(tagData.value);
        await tagsPage.tagDescriptionInput.fill(tagData.description);

        // Click Save button
        await tagsPage.submitCreateForm();

        // Verify the dialog stays open and validation error is visible
        await tagsPage.verifyCreateTagFormVisible();
        await tagsPage.verifyFieldRequiredError();
    });

    f.test('Verify a tag Code that matches an existing one after trimming spaces or ignoring case is rejected on add and edit - Tags @OVAC-6213 @regression', async ({ tagsPage, page }) => {
        f.test.slow();
        const prefix = `QA-TEST-${Date.now().toString().slice(-6)}`;
        const codeA = prefix;
        const codeB = `${prefix}-B`;

        try {
            // 1. Create first tag
            await tagsPage.createTag({ key: codeA, value: 'qa6-val-a', description: 'Duplicate code check A' });
            await tagsPage.searchTag(codeA);
            await tagsPage.verifyTagInTable(codeA);

            // 2. Reject trailing space, lowercase, and padded case-variant on Add
            const variants = [`${codeA} `, codeA.toLowerCase(), `  ${codeA.toLowerCase()}  `];
            for (const variant of variants) {
                await tagsPage.openCreateTagForm();
                await tagsPage.fillTagDetails({ key: variant, value: 'dup-attempt', description: 'Should fail' });
                await tagsPage.submitCreateForm();
                await tagsPage.verifyDuplicateCodeError();
                await tagsPage.discardTagForm();
            }

            // 3. Create second unique tag, reload, and verify both appear with no duplicates
            await tagsPage.createTag({ key: codeB, value: 'qa6-val-b', description: 'Duplicate code check B' });
            await page.reload({ waitUntil: 'domcontentloaded' });
            await tagsPage.dismissModal();
            await tagsPage.searchTag(prefix);
            await tagsPage.verifyTagInTable(codeA);
            await tagsPage.verifyTagInTable(codeB);

            // 4. Reject editing tag B's Code to a case/space variant of tag A
            await tagsPage.openEditTagForm(codeB);
            await tagsPage.tagKeyInput.clear();
            await tagsPage.tagKeyInput.fill(`${codeA.toLowerCase()} `);
            await tagsPage.submitCreateForm();
            await tagsPage.verifyDuplicateCodeError();

            // 5. Revert Code to codeB, change only Value, save, reload and verify update persisted
            await tagsPage.tagKeyInput.clear();
            await tagsPage.tagKeyInput.fill(codeB);
            await tagsPage.tagValueInput.clear();
            await tagsPage.tagValueInput.fill('qa6-edit');
            await tagsPage.submitCreateForm();

            await page.reload({ waitUntil: 'domcontentloaded' });
            await tagsPage.dismissModal();
            await tagsPage.searchTag(codeB);
            await f.expect(tagsPage.tableBody).toContainText('qa6-edit', { timeout: 10000 });
        } finally {
            // Delete all tags matching prefix (handles leftover duplicate if bug allows creating one)
            for (let i = 0; i < 4; i++) {
                await tagsPage.searchTag(prefix).catch(() => {});
                const row = tagsPage.tableBody.locator('tr', { hasText: prefix }).first();
                if (!(await row.isVisible({ timeout: 2000 }).catch(() => false))) break;
                await row.locator('td:last-child button, button:has(.ri-more-2-line), button:has(.ri-more-fill), button:has(.ri-more-2-fill), button').first().click().catch(() => {});
                await tagsPage.deleteButton.click({ timeout: 3000 }).catch(() => {});
                await tagsPage.confirmDeleteButton.click({ timeout: 3000 }).catch(() => {});
                await page.waitForTimeout(600);
            }
        }
    });
});
