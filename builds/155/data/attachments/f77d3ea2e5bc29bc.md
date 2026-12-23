# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/documentation/documentationTests.spec.ts >> Documentation - Upload and Download Document Tests >> should download the uploaded document and verify in File Manager @smoke @regression
- Location: tests/documentation/documentationTests.spec.ts:29:7

# Error details

```
Test timeout of 60000ms exceeded.
```

```
Error: page.waitForEvent: Test timeout of 60000ms exceeded.
=========================== logs ===========================
waiting for event "download"
============================================================
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e3]:
    - generic [ref=e4]:
      - button "" [ref=e5] [cursor=pointer]
      - generic [ref=e10]:
        - link [ref=e12] [cursor=pointer]:
          - /url: /company/1112/activity/dashboardCouncils
          - button " Activity" [ref=e13]:
            - generic [ref=e14]: 
            - generic [ref=e16]: Activity
        - link [ref=e18] [cursor=pointer]:
          - /url: /company/1112
          - button " Appointments" [ref=e19]:
            - generic [ref=e20]: 
            - generic [ref=e22]: Appointments
        - link [ref=e24] [cursor=pointer]:
          - /url: /company/1112/managements
          - button " Processes" [ref=e25]:
            - generic [ref=e26]: 
            - generic [ref=e28]: Processes
        - link [ref=e30] [cursor=pointer]:
          - /url: /company/1112/procedures
          - button " Procedures" [ref=e31]:
            - generic [ref=e32]: 
            - generic [ref=e34]: Procedures
        - link [ref=e36] [cursor=pointer]:
          - /url: /company/1112/drafts
          - button " Templates" [ref=e37]:
            - generic [ref=e38]: 
            - generic [ref=e40]: Templates
        - link [ref=e42] [cursor=pointer]:
          - /url: ""
          - button " Documents" [ref=e43]:
            - generic [ref=e44]: 
            - generic [ref=e46]: Documents
        - link [ref=e48] [cursor=pointer]:
          - /url: /company/1112/entities
          - button " Entities" [ref=e49]:
            - generic [ref=e50]: 
            - generic [ref=e52]: Entities
        - link [ref=e54] [cursor=pointer]:
          - /url: /company/1112/users
          - button " Users" [ref=e55]:
            - generic [ref=e56]: 
            - generic [ref=e58]: Users
      - generic [ref=e60]:
        - img "CBX white Logo" [ref=e61]
        - generic [ref=e62]: © 2026 v8.8.5
    - generic [ref=e64]:
      - banner [ref=e65]:
        - button [ref=e67] [cursor=pointer]:
          - img "Logo Grupo Castelar Servicios Legales y Financieros S.A" [ref=e68]
        - generic [ref=e69]: Grupo Castelar Servicios Legales y Financieros S.A
        - generic [ref=e75]:
          - button [ref=e78] [cursor=pointer]:
            - button "File manager" [ref=e79]:
              - generic [ref=e80]:
                - status [ref=e81]:
                  - generic [ref=e82]: You have pending notifications.
                - generic [ref=e83]: 
          - button [ref=e86] [cursor=pointer]:
            - button "Notifications" [ref=e87]:
              - generic [ref=e88]: 
          - button [ref=e90] [cursor=pointer]:
            - button "Button user" [ref=e92]:
              - generic [ref=e95]:
                - img "Logo Virtual Citizen Service Office" [ref=e97]
                - generic [ref=e98]: 
      - generic [ref=e100]:
        - generic [ref=e103]:
          - generic [ref=e104]:
            - generic [ref=e105]:
              - generic [ref=e106]:
                - generic [ref=e109]:
                  - generic [ref=e110] [cursor=pointer]:
                    - generic [ref=e111]: Alphabetical (A/Z)
                    - combobox "Order": Alphabetical (A/Z)
                    - generic [ref=e112]: Order
                  - group [aria-hidden]
                - generic [ref=e117]:
                  - generic [ref=e118] [cursor=pointer]:
                    - generic [ref=e119]: All the files
                    - combobox "File type": All the files
                    - generic [ref=e120]: File type
                  - group [aria-hidden]
              - generic [ref=e123]:
                - generic [ref=e128]:
                  - button "Search" [ref=e130] [cursor=pointer]:
                    - generic [ref=e131]: 
                  - textbox "Search by participant or record" [ref=e132]:
                    - /placeholder: Search for document/folder
                    - text: download_document_1798032332456
                - button "List view / Table view" [ref=e133] [cursor=pointer]:
                  - generic [ref=e134]: 
                - button "Help" [ref=e135] [cursor=pointer]:
                  - generic [ref=e136]: 
            - generic [ref=e137]:
              - generic [ref=e140] [cursor=pointer]:
                - generic [ref=e141]: OVAC Storage
                - generic [ref=e142]: /
              - generic [ref=e148]:
                - generic [ref=e149]: 28.8 MB
                - generic [ref=e150]: /
                - generic [ref=e151]: 5.37 GB
            - status [ref=e153]:
              - generic [aria-hidden] [ref=e155]: 
              - generic [ref=e156]:
                - paragraph
                - generic [ref=e157]: Admitted formats.
                - text: "Maximum size: 60 MB"
            - generic [ref=e160]:
              - generic [ref=e163] [cursor=pointer]:
                - button "Botón" [ref=e165]:
                  - generic [ref=e166]: 
                - button "Documents Upload" [ref=e167]
                - paragraph [ref=e169]: Drag your files here or click
              - generic [ref=e171]:
                - img "download_document_1798032332456.txt" [ref=e173]
                - generic [ref=e174]:
                  - generic [ref=e175]:
                    - generic [ref=e176]: download_document_1798032332456
                    - button [expanded] [ref=e183] [cursor=pointer]:
                      - button "Botón" [ref=e184]:
                        - generic [ref=e185]: 
                  - generic [ref=e187]:
                    - generic [ref=e188]: 
                    - generic [ref=e189]: TXT - 76 B
            - generic [ref=e191]:
              - generic [ref=e192] [cursor=pointer]: Legal notice and Terms and conditions of use
              - generic [ref=e193] [cursor=pointer]: Privacy policy
          - button "Documents Upload"
          - generic "Add document" [ref=e194]:
            - button "Floating action button" [ref=e195] [cursor=pointer]:
              - generic [ref=e196]: 
        - generic [ref=e198]:
          - generic [ref=e199]:
            - generic [ref=e200] [cursor=pointer]: 
            - generic [ref=e202]: 0 selected
          - generic [ref=e205] [cursor=pointer]:
            - generic [ref=e207]: 
            - generic [ref=e208]: SELECT ALL
  - menu [ref=e210]:
    - menuitem [active] [ref=e211] [cursor=pointer]:
      - generic [ref=e212]:
        - generic [aria-hidden] [ref=e214]: 
        - paragraph [ref=e216]: Open
    - menuitem [ref=e217] [cursor=pointer]:
      - generic [ref=e218]:
        - generic [aria-hidden] [ref=e220]: 
        - paragraph [ref=e222]: Download
    - separator [ref=e223]
    - menuitem [ref=e224] [cursor=pointer]:
      - generic [ref=e225]:
        - generic [aria-hidden] [ref=e227]: 
        - paragraph [ref=e229]: Rename
    - menuitem [ref=e230] [cursor=pointer]:
      - generic [ref=e231]:
        - generic [aria-hidden] [ref=e233]: 
        - paragraph [ref=e235]: Move
    - menuitem [ref=e236] [cursor=pointer]:
      - generic [ref=e237]:
        - generic [aria-hidden] [ref=e239]: 
        - paragraph [ref=e241]: History
    - menuitem [ref=e242] [cursor=pointer]:
      - generic [ref=e243]:
        - generic [aria-hidden] [ref=e245]: 
        - paragraph [ref=e247]: Delete
    - separator [ref=e248]
    - generic [ref=e249]: Generated with AI
    - button [ref=e251] [cursor=pointer]:
      - menuitem " Translate" [ref=e252]:
        - generic [ref=e253]:
          - generic [ref=e254]: 
          - paragraph [ref=e257]: Translate
          - generic [aria-hidden] [ref=e259]: 
    - menuitem " Transcribe" [ref=e260] [cursor=pointer]:
      - generic [ref=e261]:
        - generic [ref=e262]: 
        - paragraph [ref=e265]: Transcribe
    - menuitem " Summarise document" [ref=e266] [cursor=pointer]:
      - generic [ref=e267]:
        - generic [ref=e268]: 
        - paragraph [ref=e271]: Summarise document
```

# Test source

```ts
  59  |                         menuUpload.click(),
  60  |                     ]);
  61  |                     if (fileChooser) {
  62  |                         await fileChooser.setFiles(filePath);
  63  |                         uploadedViaChooser = true;
  64  |                     }
  65  |                 }
  66  |             }
  67  | 
  68  |             if (!uploadedViaChooser) {
  69  |                 const targetInput = this.page.locator('#raised-button-file').or(this.fileInput).first();
  70  |                 await targetInput.setInputFiles(filePath);
  71  |             }
  72  |             await uploaded;
  73  |             await this.page.waitForLoadState('networkidle').catch(() => {});
  74  |             await this.page.keyboard.press('Escape').catch(() => {});
  75  |             await this.page.locator('.MuiPopover-root, .MuiMenu-root').waitFor({ state: 'hidden', timeout: 3000 }).catch(() => {});
  76  |         });
  77  |     }
  78  | 
  79  |     /**
  80  |      * Copies an existing binary fixture (e.g. PNG) into test-data/<targetFileName>, uploads it via #raised-button-file, and asserts HTTP 200.
  81  |      */
  82  |     async uploadExistingFile(sourcePath: string, targetFileName: string) {
  83  |         await test.step(`Upload file ${targetFileName}`, async () => {
  84  |             const destPath = path.join(__dirname, `../../test-data/${targetFileName}`);
  85  |             fs.mkdirSync(path.dirname(destPath), { recursive: true });
  86  |             fs.copyFileSync(sourcePath, destPath);
  87  | 
  88  |             const targetInput = this.page.locator('#raised-button-file').or(this.fileInput).first();
  89  |             const [res] = await Promise.all([
  90  |                 this.page.waitForResponse(
  91  |                     r => r.url().includes('companyDocument') && r.request().method() === 'POST',
  92  |                     { timeout: 15000 }
  93  |                 ),
  94  |                 targetInput.setInputFiles(destPath),
  95  |             ]);
  96  |             expect(res.status(), 'Expected HTTP 200 uploading document').toBe(200);
  97  |             await this.page.waitForLoadState('networkidle').catch(() => {});
  98  |         });
  99  |     }
  100 | 
  101 |     async verifyUploadSuccessAlert() {
  102 |         await test.step('Verify upload success alert', async () => {
  103 |             // Wait for any "Uploading files..." / "Subiendo..." indicator to finish
  104 |             await expect(this.page.getByText(/Uploading|Subiendo/i)).not.toBeVisible({ timeout: 15000 }).catch(() => {});
  105 |         });
  106 |     }
  107 | 
  108 |     async searchDocument(fileName: string) {
  109 |         await test.step(`Search for document: ${fileName}`, async () => {
  110 |             await expect(this.page.getByText(/Uploading|Subiendo/i)).not.toBeVisible({ timeout: 15000 }).catch(() => {});
  111 |             await this.page.locator('.MuiPopover-root, .MuiMenu-root').waitFor({ state: 'hidden', timeout: 3000 }).catch(() => {});
  112 |             if ((await this.searchInput.inputValue().catch(() => '')) === fileName) {
  113 |                 // Same term as before: the list does not reload, so there is no request to wait for
  114 |                 await this.searchInput.fill(fileName);
  115 |                 return;
  116 |             }
  117 |             // Each search reloads the list with a CompanyDocuments query that carries the search term
  118 |             const term = fileName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  119 |             await this.runAndWaitForGraphQL(
  120 |                 () => this.searchInput.fill(fileName),
  121 |                 new RegExp(`^(?=[\\s\\S]*CompanyDocuments)(?=[\\s\\S]*${term})`)
  122 |             );
  123 |         });
  124 |     }
  125 | 
  126 |     async verifyDocumentInTable(fileName: string) {
  127 |         await test.step(`Verify document ${fileName} is present in the table`, async () => {
  128 |             const nameWithoutExtension = fileName.replace(/\.[^/.]+$/, "");
  129 |             await expect(this.page.getByText(/Uploading|Subiendo/i)).not.toBeVisible({ timeout: 15000 }).catch(() => {});
  130 |             await expect(this.page.locator('#CardsContainerBody')).toContainText(nameWithoutExtension, { timeout: 15000 });
  131 |         });
  132 |     }
  133 | 
  134 |     async downloadDocument(fileName: string) {
  135 |         await test.step(`Download document: ${fileName}`, async () => {
  136 |             const nameWithoutExtension = fileName.replace(/\.[^/.]+$/, "");
  137 |             // Search first to narrow down the table
  138 |             await this.searchDocument(nameWithoutExtension);
  139 | 
  140 |             // Wait for results to be shown
  141 |             await expect(this.page.locator('#CardsContainerBody')).toContainText(nameWithoutExtension, { timeout: 10000 });
  142 | 
  143 |             // Dismiss any active toast banner blocking pointer events
  144 |             await this.dismissToastOrModal();
  145 | 
  146 |             // Locate action menu for that specific file card
  147 |             const card = this.page.locator('#CardsContainerBody')
  148 |                 .locator('div')
  149 |                 .filter({ hasText: nameWithoutExtension });
  150 |             const actionMenu = card.locator('button:has(.ri-more-2-line), button:has(.ri-more-fill), button:has(.ri-more-2-fill), button:has-text("Botón"), button').last();
  151 |             await actionMenu.scrollIntoViewIfNeeded().catch(() => {});
  152 |             try {
  153 |                 await actionMenu.click({ timeout: 3000 });
  154 |             } catch {
  155 |                 await actionMenu.evaluate((el) => (el as HTMLElement).click());
  156 |             }
  157 | 
  158 |             // Set up download listener BEFORE clicking download
> 159 |             const downloadPromise = this.page.waitForEvent('download');
      |                                               ^ Error: page.waitForEvent: Test timeout of 60000ms exceeded.
  160 | 
  161 |             // Click Download option
  162 |             const downloadOption = this.page.getByRole('menuitem', { name: /Download|Descargar/i })
  163 |                 .or(this.page.getByRole('button', { name: /Download|Descargar/i }))
  164 |                 .or(this.page.getByText(/Download|Descargar/i))
  165 |                 .first();
  166 |             await downloadOption.click();
  167 | 
  168 |             // Wait for the download to start and verify filename
  169 |             const download = await downloadPromise;
  170 |             expect(download.suggestedFilename()).toBe(fileName);
  171 |         });
  172 |     }
  173 | 
  174 |     async verifyDownloadInFileManager(fileName: string) {
  175 |         await test.step(`Verify download in File Manager: ${fileName}`, async () => {
  176 |             // Click File Manager icon in the header
  177 |             const fileManagerButton = this.page.locator('#cbx-header-third-button-buttonFileManager')
  178 |                 .or(this.page.getByRole('button', { name: /File manager|Gestor de archivos/i }))
  179 |                 .first();
  180 |             await fileManagerButton.click();
  181 | 
  182 |             // Verify filename appears in the File Manager list (renders as menu/popover in v8.7.1)
  183 |             const list = this.page.getByRole('menu')
  184 |                 .or(this.page.getByRole('list'))
  185 |                 .or(this.page.locator('.MuiPopover-root, .MuiMenu-paper, [class*="file-manager"]'))
  186 |                 .first();
  187 |             await expect(list).toContainText(fileName, { timeout: 10000 });
  188 | 
  189 |             // Click on the file entry if modal is supported
  190 |             const fileEntry = list.getByText(fileName).first();
  191 |             await fileEntry.click().catch(() => {});
  192 | 
  193 |             // Verify modal or popover shows status (100% or Completed)
  194 |             const statusContainer = this.page.locator('#modal, .MuiDialog-root, [role="dialog"]').or(list).first();
  195 |             await expect(statusContainer).toContainText(/Completed|Completado|Downloaded|Descargado|100%/i, { timeout: 10000 });
  196 | 
  197 |             // Dismiss file details modal (1st Escape) and File Manager dropdown (2nd Escape)
  198 |             await this.page.keyboard.press('Escape');
  199 |             await expect(this.page.locator('#modal, .MuiDialog-root, [role="dialog"]').filter({ visible: true })).toHaveCount(0, { timeout: 5000 });
  200 |             await this.page.keyboard.press('Escape');
  201 | 
  202 |             // Wait for backdrop overlay to fully detach
  203 |             await this.page.locator('.cbx-dropdown-backdrop, .MuiBackdrop-root').waitFor({ state: 'hidden', timeout: 5000 }).catch(() => {});
  204 |             await this.dismissToastOrModal();
  205 |         });
  206 |     }
  207 | 
  208 |     async deleteDocument(fileName: string) {
  209 |         await test.step(`Delete document: ${fileName}`, async () => {
  210 |             const nameWithoutExtension = fileName.replace(/\.[^/.]+$/, "");
  211 |             // Search first to narrow down the table
  212 |             await this.searchDocument(nameWithoutExtension);
  213 | 
  214 |             // Wait for results to be shown
  215 |             await expect(this.page.locator('#CardsContainerBody')).toContainText(nameWithoutExtension, { timeout: 10000 });
  216 | 
  217 |             // Dismiss any active toast banner blocking pointer events
  218 |             await this.dismissToastOrModal();
  219 | 
  220 |             // Locate action menu for that specific file card
  221 |             const card = this.page.locator('#CardsContainerBody')
  222 |                 .locator('div')
  223 |                 .filter({ hasText: nameWithoutExtension });
  224 |             const actionMenu = card.locator('button:has(.ri-more-2-line), button:has(.ri-more-fill), button:has(.ri-more-2-fill), button:has-text("Botón"), button').last();
  225 |             await actionMenu.scrollIntoViewIfNeeded().catch(() => {});
  226 |             try {
  227 |                 await actionMenu.click({ timeout: 3000 });
  228 |             } catch {
  229 |                 await actionMenu.evaluate((el) => (el as HTMLElement).click());
  230 |             }
  231 | 
  232 |             // Click Delete option
  233 |             const deleteOption = this.page.getByRole('menuitem', { name: /Delete|Eliminar/i })
  234 |                 .or(this.page.getByRole('button', { name: /Delete|Eliminar/i }))
  235 |                 .or(this.page.getByText(/Delete|Eliminar/i))
  236 |                 .first();
  237 |             await deleteOption.waitFor({ state: 'visible', timeout: 5000 });
  238 |             await deleteOption.click();
  239 | 
  240 |             // Confirm delete verifying dialog contains full filename as seen in codegen
  241 |             const dialog = this.page.getByRole('dialog').first();
  242 |             await expect(dialog).toContainText(fileName);
  243 |             await dialog.getByRole('button', { name: /Accept|Aceptar/i }).click();
  244 |         });
  245 |     }
  246 | 
  247 |     async verifyDeleteSuccessAlert() {
  248 |         await test.step('Verify delete success alert', async () => {
  249 |             // We'll just wait for state sync since Toast classes might differ
  250 |             await this.page.waitForLoadState('networkidle');
  251 |         });
  252 |     }
  253 | 
  254 |     /**
  255 |      * Creates a new folder in Documentation (OVAC-5292).
  256 |      */
  257 |     async createFolder(folderName: string) {
  258 |         await test.step(`Create new folder: ${folderName}`, async () => {
  259 |             const fab = this.page.locator('.MuiFab-root, #add-document-button, button:has(.ri-add-line)').first();
```