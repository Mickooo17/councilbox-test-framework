# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/institutions/legalTextsTests.spec.ts >> Institutions - Legal Texts Tests >> Only super administrators should have the ability to change legal texts @XR-2553 @regression
- Location: tests/institutions/legalTextsTests.spec.ts:9:7

# Error details

```
Error: expect(locator).toBeEnabled() failed

Locator:  getByRole('button', { name: /^Save$|^Guardar$/i }).or(locator('button:has-text("SAVE")')).first()
Expected: enabled
Received: disabled
Timeout:  5000ms

Call log:
  - Expect "toBeEnabled" getByRole('button', { name: /^Save$|^Guardar$/i }).or(locator('button:has-text("SAVE")')).first() with timeout 5000ms
  - waiting for getByRole('button', { name: /^Save$|^Guardar$/i }).or(locator('button:has-text("SAVE")')).first()
    14 × locator resolved to <button disabled tabindex="-1" type="button" class="MuiButtonBase-root MuiButton-root MuiButton-text Mui-disabled Mui-disabled">…</button>
       - unexpected value "disabled"

```

```yaml
- button "Save " [disabled]
```

# Test source

```ts
  1   | import { Page, Locator, expect, test } from '@playwright/test';
  2   | import { BasePage } from '../BasePage';
  3   | 
  4   | export class LegalTextsPage extends BasePage {
  5   |     readonly accountDropdown: Locator;
  6   |     readonly companyMenuItem: Locator;
  7   |     readonly customizationTab: Locator;
  8   |     readonly legalTextsSubtab: Locator;
  9   |     readonly legalTextsTable: Locator;
  10  |     readonly qlEditor: Locator;
  11  |     readonly saveButton: Locator;
  12  |     readonly backButton: Locator;
  13  | 
  14  |     constructor(page: Page) {
  15  |         super(page);
  16  |         this.accountDropdown = page.locator('#cbx-header-third-dropdown-user')
  17  |             .or(page.getByRole('button', { name: 'Actions Button' }).first())
  18  |             .first();
  19  |         this.companyMenuItem = page.locator('#user-settings-edit-company');
  20  |         this.customizationTab = page.getByRole('button', { name: /Customization|Personalización/i })
  21  |             .or(page.locator('button:has-text("Customization")'))
  22  |             .first();
  23  |         this.legalTextsSubtab = page.getByRole('button', { name: /Legal texts|Textos legales/i })
  24  |             .or(page.locator('button:has-text("LEGAL TEXTS")'))
  25  |             .first();
  26  |         this.legalTextsTable = page.locator('table');
  27  |         this.qlEditor = page.locator('.cbx-richTextInput-editor, .ql-editor, [contenteditable="true"]').first();
  28  |         this.saveButton = page.getByRole('button', { name: /^Save$|^Guardar$/i })
  29  |             .or(page.locator('button:has-text("SAVE")'))
  30  |             .first();
  31  |         this.backButton = page.locator('button:has(.ri-arrow-left-line), button:has(i[class*="arrow-left"])').first();
  32  |     }
  33  | 
  34  |     async openCompanySettingsFromAccountMenu() {
  35  |         await test.step('Click Account icon and select Company from popup menu', async () => {
  36  |             await this.accountDropdown.waitFor({ state: 'visible', timeout: 10000 });
  37  |             await this.accountDropdown.click();
  38  |             await this.companyMenuItem.waitFor({ state: 'visible', timeout: 5000 });
  39  |             await this.companyMenuItem.click();
  40  |             await this.page.waitForLoadState('networkidle');
  41  |             await expect(this.page).toHaveURL(/\/(companies|entities)\/edit/i, { timeout: 15000 });
  42  |         });
  43  |     }
  44  | 
  45  |     async navigateToLegalTexts() {
  46  |         await test.step('Navigate to Customization -> Legal texts', async () => {
  47  |             await this.customizationTab.waitFor({ state: 'visible', timeout: 10000 });
  48  |             await this.customizationTab.click();
  49  |             await this.legalTextsSubtab.waitFor({ state: 'visible', timeout: 10000 });
  50  |             await this.legalTextsSubtab.click();
  51  |             await expect(this.page).toHaveURL(/\/personalization\/legalTerms/i, { timeout: 15000 });
  52  |             await this.legalTextsTable.waitFor({ state: 'visible', timeout: 10000 });
  53  |         });
  54  |     }
  55  | 
  56  |     async openEditLegalText(title: string = 'Terms and conditions') {
  57  |         await test.step(`Open edit form for legal text: ${title}`, async () => {
  58  |             const titlePattern = /Terms and conditions/i.test(title)
  59  |                 ? /Terms and conditions|TÉRMINOS Y CONDICIONES|TERMS_CONDITIONS/i
  60  |                 : new RegExp(title, 'i');
  61  |             const row = this.page.locator(`[id="appointment-row-${title}"]`)
  62  |                 .or(this.legalTextsTable.locator('tbody tr').filter({ hasText: titlePattern }))
  63  |                 .first();
  64  |             await row.waitFor({ state: 'visible', timeout: 10000 });
  65  | 
  66  |             // Click the more actions button in the row
  67  |             const menuBtn = row.locator('#appointment-menu, button:has(.ri-more-2-fill), button:has(.ri-more-fill), button:has-text("Options"), button').last();
  68  |             await menuBtn.click();
  69  | 
  70  |             // Click Edit in popover
  71  |             const editBtn = this.page.locator('.MuiPopover-root [role="button"], .MuiPopover-root [role="menuitem"], .MuiMenu-paper button, .MuiMenu-paper [role="menuitem"]')
  72  |                 .filter({ hasText: /Edit|Editar/i })
  73  |                 .or(this.page.getByRole('button', { name: /Edit|Editar/i }))
  74  |                 .first();
  75  |             await editBtn.waitFor({ state: 'visible', timeout: 5000 });
  76  |             await editBtn.click();
  77  | 
  78  |             // Verify Documentation edit form appears
  79  |             await expect(this.page).toHaveURL(/\/legalTerms\//i, { timeout: 15000 });
  80  |             await this.qlEditor.waitFor({ state: 'visible', timeout: 10000 });
  81  |         });
  82  |     }
  83  | 
  84  |     async editLegalText(newText: string) {
  85  |         await test.step(`Edit legal text in editor: ${newText}`, async () => {
  86  |             await this.qlEditor.waitFor({ state: 'visible', timeout: 10000 });
  87  |             await this.qlEditor.fill(newText);
  88  |             // Verify Save button becomes enabled
> 89  |             await expect(this.saveButton).toBeEnabled({ timeout: 5000 });
      |                                           ^ Error: expect(locator).toBeEnabled() failed
  90  |         });
  91  |     }
  92  | 
  93  |     async saveLegalText() {
  94  |         await test.step('Save legal text changes', async () => {
  95  |             await this.saveButton.waitFor({ state: 'visible', timeout: 5000 });
  96  |             await expect(this.saveButton).toBeEnabled({ timeout: 5000 });
  97  |             await this.saveButton.click();
  98  |             // Verify Save button becomes disabled after successful save
  99  |             await expect(this.saveButton).toBeDisabled({ timeout: 10000 });
  100 |         });
  101 |     }
  102 | 
  103 |     async navigateBackToLegalTextsList() {
  104 |         await test.step('Navigate back to legal texts list', async () => {
  105 |             await this.backButton.waitFor({ state: 'visible', timeout: 5000 });
  106 |             await this.backButton.click();
  107 |             await expect(this.page).toHaveURL(/\/personalization\/legalTerms$/i, { timeout: 10000 });
  108 |             await this.legalTextsTable.waitFor({ state: 'visible', timeout: 10000 });
  109 |         });
  110 |     }
  111 | }
  112 | 
```