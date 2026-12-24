import { Page, Locator, test } from '@playwright/test';
import { DataTableComponent, ModalComponent, SelectDropdownComponent } from './components';

export class BasePage {
    readonly modals: ModalComponent;
    readonly dropdowns: SelectDropdownComponent;
    readonly table: DataTableComponent;
    readonly closeModalButton: Locator;
    readonly institutionsButton: Locator;
    readonly templatesButton: Locator;
    readonly proceduresButton: Locator;
    readonly documentationButton: Locator;
    readonly usersButton: Locator;
    readonly appointmentsButton: Locator;
    readonly governmentIcon: Locator;
    readonly qaDevMenuItem: Locator;

    constructor(public page: Page) {
        this.modals = new ModalComponent(page);
        this.dropdowns = new SelectDropdownComponent(page);
        this.table = new DataTableComponent(page);
        this.closeModalButton = page.locator('.MuiButtonBase-root.MuiIconButton-root.closeIcon');
        this.appointmentsButton = page.locator('a[href*="/company/"][href*="appointments"]').or(page.locator('a[href*="/company/"]')).or(page.getByRole('button', { name: /Appointments|Citas/i })).or(page.locator('.ri-calendar-line, [class*="calendar"]').locator('..')).first();
        this.institutionsButton = page.locator('a[href*="/entities"], a[href*="/companies"]').or(page.getByRole('button', { name: /Entities|Institutions|Entidades|Instituciones/i })).first();
        this.templatesButton = page.locator('a[href*="/drafts"]').or(page.getByRole('button', { name: /Templates|Plantillas/i })).first();
        this.proceduresButton = page.locator('a[href*="/procedures"]').or(page.getByRole('button', { name: /Procedures|Procedimientos/i })).first();
        this.documentationButton = page.locator('a[href*="/documentation"]').or(page.locator('#documentation-link')).first();
        this.usersButton = page.locator('a[href*="/users"]').or(page.getByRole('button', { name: /Users|Usuarios/i })).first();
        this.governmentIcon = page.locator('.ri-government-line, [class*="government"]').first();
        this.qaDevMenuItem = page.locator('.MuiPopover-root, [role="menu"]')
            .filter({ visible: true })
            .locator('[role="menuitem"]')
            .filter({ hasText: /QA DEV|Grupo Castelar/i })
            .or(page.getByRole('menuitem', { name: /company-logo QA DEV|QA DEV|Grupo Castelar/i }).filter({ visible: true }))
            .first();
    }

    /**
     * Matches the request body of a GraphQL mutation (the query text may start with an escaped "\n").
     * The app's periodic background mutations are left out so they are not mistaken for the one an action sends.
     */
    static readonly GRAPHQL_MUTATION =
        /^(?![\s\S]*"operationName"\s*:\s*"(?:RefreshUserSends|ActivateUserScoreNotifications)")[\s\S]*"query"\s*:\s*"(?:\\[nrt]|\s)*mutation\b/;

    /**
     * Runs `action` and waits for the response of the GraphQL request on `**\/graphql` it triggers.
     * `request` is matched against the request body: by default any mutation, or e.g. /corporationCompanies/
     * for one specific operation.
     */
    protected async runAndWaitForGraphQL(action: () => Promise<unknown>, request: RegExp = BasePage.GRAPHQL_MUTATION, timeout = 15000) {
        const response = this.page.waitForResponse(res =>
            res.url().includes('/graphql') && request.test(res.request().postData() || ''),
            { timeout });
        // Avoid an unhandled rejection if `action` throws before the response is awaited
        response.catch(() => {});
        await action();
        return await response;
    }

    async dismissModal() {
        await this.modals.dismissModal();
    }

    async dismissToastOrModal() {
        await this.modals.dismissToastOrOverlay();
    }

    async selectQADevCompany() {
        await test.step('Select QA DEV company', async () => {
            await this.dismissToastOrModal();
            const isMenuOpen = await this.qaDevMenuItem.isVisible({ timeout: 500 }).catch(() => false);
            if (!isMenuOpen) {
                await this.governmentIcon.waitFor({ state: 'visible', timeout: 10000 });
                await this.governmentIcon.click();
            }
            await this.qaDevMenuItem.waitFor({ state: 'visible', timeout: 10000 });
            await this.qaDevMenuItem.click();
            await this.qaDevMenuItem.waitFor({ state: 'hidden', timeout: 5000 }).catch(() => {});
            await this.page.waitForLoadState('domcontentloaded');
            await this.dismissToastOrModal();
        });
    }

    async navigateToInstitutions() {
        await test.step('Navigate to Institutions page', async () => {
            await this.institutionsButton.waitFor({ state: 'visible', timeout: 10000 });
            await this.institutionsButton.click();
            await this.page.waitForURL(/\/(companies|entities)/i, { timeout: 10000, waitUntil: 'commit' }).catch(() => {});
            await this.table.waitForReady(10000);
        });
    }

    async navigateToTemplates() {
        await test.step('Navigate to Templates page', async () => {
            await this.templatesButton.waitFor({ state: 'visible', timeout: 10000 });
            await this.templatesButton.click();
        });
    }

    async navigateToProcedures() {
        await test.step('Navigate to Procedures page', async () => {
            await this.proceduresButton.waitFor({ state: 'visible', timeout: 10000 });
            await this.proceduresButton.click();
            await this.page.waitForURL(/\/procedures/i, { timeout: 10000, waitUntil: 'commit' }).catch(() => {});
        });
    }

    async navigateToDocumentation() {
        await test.step('Navigate to Documentation page', async () => {
            await this.documentationButton.waitFor({ state: 'visible', timeout: 10000 });
            await this.documentationButton.click();
        });
    }

    async navigateToUsers() {
        await test.step('Navigate to Users page', async () => {
            await this.usersButton.waitFor({ state: 'visible', timeout: 10000 });
            await this.usersButton.click();
            await this.page.waitForURL(/\/users/i, { timeout: 10000, waitUntil: 'commit' }).catch(() => {});
        });
    }

    async navigateToAppointments() {
        await test.step('Navigate to Appointments page', async () => {
            await this.appointmentsButton.waitFor({ state: 'visible', timeout: 10000 });
            await this.appointmentsButton.click();
            await this.page.waitForURL(/\/company\/\d+/i, { timeout: 10000 }).catch(() => {});
        });
    }
}
