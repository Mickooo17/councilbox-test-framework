# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/procedures/procedureTests.spec.ts >> Procedures - Consents & Validation Tests >> The user is able to reorder Consents list - Consents tab @OVAC-5150 @regression
- Location: tests/procedures/procedureTests.spec.ts:1001:5

# Error details

```
TimeoutError: locator.waitFor: Timeout 15000ms exceeded.
Call log:
  - waiting for locator('.MuiCard-root').filter({ hasText: /Add an informative item|Añadir un elemento informativo/i }).first() to be visible

```

# Page snapshot

```yaml
- generic [ref=f5e2]:
  - generic [ref=f5e3]:
    - generic [ref=f5e4]:
      - button "" [ref=f5e5] [cursor=pointer]
      - generic [ref=f5e10]:
        - link [ref=f5e12] [cursor=pointer]:
          - /url: /company/1112/activity/dashboardCouncils
          - button " Activity" [ref=f5e13]:
            - generic [ref=f5e14]: 
            - generic [ref=f5e16]: Activity
        - link [ref=f5e18] [cursor=pointer]:
          - /url: /company/1112
          - button " Appointments" [ref=f5e19]:
            - generic [ref=f5e20]: 
            - generic [ref=f5e22]: Appointments
        - link [ref=f5e24] [cursor=pointer]:
          - /url: /company/1112/managements
          - button " Processes" [ref=f5e25]:
            - generic [ref=f5e26]: 
            - generic [ref=f5e28]: Processes
        - link [ref=f5e30] [cursor=pointer]:
          - /url: /company/1112/procedures
          - button " Procedures" [ref=f5e31]:
            - generic [ref=f5e32]: 
            - generic [ref=f5e34]: Procedures
        - link [ref=f5e36] [cursor=pointer]:
          - /url: /company/1112/drafts
          - button " Templates" [ref=f5e37]:
            - generic [ref=f5e38]: 
            - generic [ref=f5e40]: Templates
        - link [ref=f5e42] [cursor=pointer]:
          - /url: /company/1112/documentation
          - button " Documents" [ref=f5e43]:
            - generic [ref=f5e44]: 
            - generic [ref=f5e46]: Documents
        - link [ref=f5e48] [cursor=pointer]:
          - /url: /company/1112/entities
          - button " Entities" [ref=f5e49]:
            - generic [ref=f5e50]: 
            - generic [ref=f5e52]: Entities
        - link [ref=f5e54] [cursor=pointer]:
          - /url: /company/1112/users
          - button " Users" [ref=f5e55]:
            - generic [ref=f5e56]: 
            - generic [ref=f5e58]: Users
      - generic [ref=f5e60]:
        - img "CBX white Logo" [ref=f5e61]
        - generic [ref=f5e62]: © 2026 v8.8.5
    - generic [ref=f5e64]:
      - banner [ref=f5e65]:
        - button [ref=f5e67] [cursor=pointer]:
          - img "Logo Grupo Castelar Servicios Legales y Financieros S.A" [ref=f5e68]
        - generic [ref=f5e69]: Grupo Castelar Servicios Legales y Financieros S.A
        - generic [ref=f5e75]:
          - button [ref=f5e78] [cursor=pointer]:
            - button "Notifications" [ref=f5e79]:
              - generic [ref=f5e80]: 
          - button [ref=f5e82] [cursor=pointer]:
            - button "Button user" [ref=f5e84]:
              - generic [ref=f5e87]:
                - img "Logo Virtual Citizen Service Office" [ref=f5e89]
                - generic [ref=f5e90]: 
      - generic [ref=f5e92]:
        - generic [ref=f5e93]:
          - generic [ref=f5e95]:
            - generic [ref=f5e96]:
              - generic [ref=f5e98]:
                - generic [ref=f5e99]: 
                - generic [ref=f5e101]: 
                - generic [ref=f5e105]: Automation Procedure 385661
              - generic [ref=f5e106]:
                - button "Help" [ref=f5e107] [cursor=pointer]:
                  - generic [ref=f5e108]: 
                - paragraph [ref=f5e113]: Video-appointment
                - generic [ref=f5e115]:
                  - generic [ref=f5e116]: 
                  - generic [ref=f5e117]: Draft
                - button "button" [ref=f5e119] [cursor=pointer]:
                  - generic [ref=f5e120]: 
                - button "Previous" [ref=f5e123] [cursor=pointer]
                - button "Continue " [ref=f5e126] [cursor=pointer]:
                  - generic [ref=f5e127]:
                    - text: Continue
                    - generic [ref=f5e128]: 
            - navigation "Progress" [ref=f5e130]:
              - list [ref=f5e131]:
                - listitem [ref=f5e132] [cursor=pointer]:
                  - button "Details (done)" [ref=f5e133]:
                    - generic [aria-hidden] [ref=f5e134]: 
                    - generic [ref=f5e135]:
                      - paragraph [ref=f5e136]: Details
                      - generic [ref=f5e137]: (done)
                  - generic [ref=f5e139]: 
                - listitem [ref=f5e140] [cursor=pointer]:
                  - button "Entities (done)" [ref=f5e141]:
                    - generic [aria-hidden] [ref=f5e142]: 
                    - generic [ref=f5e143]:
                      - paragraph [ref=f5e144]: Entities
                      - generic [ref=f5e145]: (done)
                  - generic [ref=f5e147]: 
                - listitem [ref=f5e148] [cursor=pointer]:
                  - button "Steps of the procedure (actual)" [ref=f5e149]:
                    - generic [aria-hidden] [ref=f5e150]: 
                    - generic [ref=f5e151]:
                      - paragraph [ref=f5e152]: Steps of the procedure
                      - generic [ref=f5e153]: (actual)
                  - generic [ref=f5e155]: 
                - listitem [ref=f5e156] [cursor=pointer]:
                  - button [ref=f5e157]:
                    - generic [aria-hidden] [ref=f5e158]: 
                    - paragraph [ref=f5e160]: Documentation
                  - generic [ref=f5e162]: 
                - listitem [ref=f5e163] [cursor=pointer]:
                  - button [ref=f5e164]:
                    - generic [aria-hidden] [ref=f5e165]: 
                    - paragraph [ref=f5e167]: Configuration
                  - generic [ref=f5e169]: 
                - listitem [ref=f5e170] [cursor=pointer]:
                  - button [ref=f5e171]:
                    - generic [aria-hidden] [ref=f5e172]: 
                    - paragraph [ref=f5e174]: Review
          - generic [ref=f5e179]:
            - generic [ref=f5e180]:
              - generic [ref=f5e181]:
                - generic [ref=f5e185]:
                  - generic [ref=f5e186] [cursor=pointer]:
                    - generic [ref=f5e187]: Free
                    - combobox "Navigation": Free
                    - generic [ref=f5e188]: Navigation
                  - group [aria-hidden]
                - button "Help" [ref=f5e192] [cursor=pointer]:
                  - generic [ref=f5e193]: 
              - generic [ref=f5e195]:
                - generic [ref=f5e202]: The procedure does not require any associated consent.
                - button "Add" [ref=f5e204] [cursor=pointer]
            - generic [ref=f5e209]:
              - generic [ref=f5e210] [cursor=pointer]: Legal notice and Terms and conditions of use
              - generic [ref=f5e211] [cursor=pointer]: Privacy policy
        - generic [ref=f5e213]:
          - generic [ref=f5e214] [cursor=pointer]: 
          - generic [ref=f5e216]: 0 selected
  - generic [ref=f5e217]:
    - generic [ref=f5e221]:
      - generic [ref=f5e222]: New version OVAC 8.8
      - generic [ref=f5e223]:
        - generic [ref=f5e224]: We have updated the app to the latest version to offer you a better experience. This update includes important improvements, error corrections and optimizations so that use will be easier and friendlier.
        - generic [ref=f5e225]: Review upgrades
    - button [ref=f5e231] [cursor=pointer]
```

# Test source

```ts
  1123 |         });
  1124 |     }
  1125 | 
  1126 |     /**
  1127 |      * Verifies that hovering over procedure name displays full name / tooltip (OVAC-5750).
  1128 |      */
  1129 |     async verifyHoverProcedureNameTooltip() {
  1130 |         await test.step('Hover over procedure with long name and verify full name display', async () => {
  1131 |             await this.dismissToastOrModal();
  1132 |             await this.navigateToProcedures();
  1133 | 
  1134 |             const row = this.page.locator('table tbody tr, [role="rowgroup"] [role="row"]').first();
  1135 |             await row.waitFor({ state: 'visible', timeout: 20000 });
  1136 | 
  1137 |             const nameCell = row.locator('td, [role="cell"]').first();
  1138 |             await nameCell.waitFor({ state: 'visible', timeout: 5000 });
  1139 |             const fullName = (await nameCell.innerText()).trim();
  1140 | 
  1141 |             await nameCell.hover();
  1142 |             await this.page.waitForTimeout(1000);
  1143 | 
  1144 |             // Verify tooltip appears or text is present
  1145 |             const tooltip = this.page.locator('[role="tooltip"], .MuiTooltip-popper, .cbx-tooltip');
  1146 |             if (await tooltip.isVisible({ timeout: 5000 }).catch(() => false)) {
  1147 |                 await expect(tooltip).toBeVisible();
  1148 |                 const tooltipText = await tooltip.innerText();
  1149 |                 expect(tooltipText.length).toBeGreaterThan(0);
  1150 |             } else {
  1151 |                 expect(fullName.length).toBeGreaterThan(0);
  1152 |             }
  1153 |         });
  1154 |     }
  1155 | 
  1156 |     /**
  1157 |      * Filters procedures by "Process" type, opens a Process procedure's Configuration tab,
  1158 |      * and verifies General section has language menu and "It allows to request process" checkbox (OVAC-5038).
  1159 |      */
  1160 |     async verifyProcessConfigurationLanguageAndRequestCheckbox() {
  1161 |         await test.step('Filter by Process type and verify Configuration tab Language menu & request process checkbox', async () => {
  1162 |             await this.dismissToastOrModal();
  1163 |             await this.navigateToProcedures();
  1164 | 
  1165 |             // Open Types dropdown filter
  1166 |             const typeFilter = this.page.getByRole('combobox', { name: /^Types$|^Type$|^Tipos$|^Tipo$/i })
  1167 |                 .or(this.page.locator('.cbx-selectInput-container, [role="combobox"]').filter({ hasText: /All types|Todos los tipos|Types|Tipos/i }))
  1168 |                 .first();
  1169 |             await typeFilter.waitFor({ state: 'visible', timeout: 10000 });
  1170 |             await typeFilter.click();
  1171 |             await this.page.waitForTimeout(400);
  1172 | 
  1173 |             const processOption = this.page.locator('[role="option"], li.MuiMenuItem-root, [role="menuitem"]')
  1174 |                 .filter({ hasText: /^Process$|^Proceso$|^Management$|^Gestión$/i })
  1175 |                 .first();
  1176 |             await processOption.waitFor({ state: 'visible', timeout: 5000 });
  1177 |             await processOption.click();
  1178 |             await this.page.waitForTimeout(1000);
  1179 | 
  1180 |             // Open first matching Process procedure row
  1181 |             const firstRow = this.tableBody.locator('tr').first();
  1182 |             await firstRow.waitFor({ state: 'visible', timeout: 15000 });
  1183 |             await firstRow.click();
  1184 |             await this.page.waitForLoadState('networkidle');
  1185 |             await this.page.waitForTimeout(1000);
  1186 | 
  1187 |             // Navigate to Configuration tab
  1188 |             await this.clickConfigurationTabInWizardOrEdit();
  1189 |             await expect(this.generalHeading).toBeVisible({ timeout: 10000 });
  1190 | 
  1191 |             // Verify Language menu / selector in General section
  1192 |             await expect(this.languagesHeading).toBeVisible({ timeout: 10000 });
  1193 | 
  1194 |             // Verify checkbox/toggle "It allows to request process" (or "Allows to request process")
  1195 |             const requestProcessControl = this.page.locator('label, span, div, p')
  1196 |                 .filter({ hasText: /allows?\s+to\s+request\s+(a\s+)?process|permite\s+solicitar\s+(un\s+)?(proceso|gestión)|it\s+allows\s+to\s+request\s+process/i })
  1197 |                 .first();
  1198 |             await expect(requestProcessControl).toBeVisible({ timeout: 10000 });
  1199 |         });
  1200 |     }
  1201 | 
  1202 |     /**
  1203 |      * Opens the Add Procedure Step / Consent card selection and opens the requested consent type drawer.
  1204 |      */
  1205 |     async openConsentTypeDrawer(cardDescriptionPattern: RegExp) {
  1206 |         return await test.step(`Open consent type drawer matching ${cardDescriptionPattern}`, async () => {
  1207 |             await this.dismissToastOrModal();
  1208 |             await this.page.waitForTimeout(500);
  1209 | 
  1210 |             const addBtn = this.page.getByRole('button', { name: /^Add$|^Añadir$/i })
  1211 |                 .or(this.page.locator('.MuiFab-root, button.MuiFab-primary'))
  1212 |                 .first();
  1213 |             await addBtn.waitFor({ state: 'visible', timeout: 15000 });
  1214 |             await addBtn.click({ force: true });
  1215 |             await this.page.waitForTimeout(800);
  1216 | 
  1217 |             if (await this.page.locator('.MuiCard-root').count() === 0) {
  1218 |                 await addBtn.click({ force: true });
  1219 |                 await this.page.waitForTimeout(800);
  1220 |             }
  1221 | 
  1222 |             const card = this.page.locator('.MuiCard-root').filter({ hasText: cardDescriptionPattern }).first();
> 1223 |             await card.waitFor({ state: 'visible', timeout: 15000 });
       |                        ^ TimeoutError: locator.waitFor: Timeout 15000ms exceeded.
  1224 |             await card.click({ force: true });
  1225 |             await this.page.waitForTimeout(800);
  1226 | 
  1227 |             const drawer = this.page.locator('[role="dialog"]').last();
  1228 |             const titleInput = drawer.locator('#agenda-editor-title-input').or(drawer.getByLabel(/Title/i)).first();
  1229 |             await titleInput.waitFor({ state: 'visible', timeout: 15000 });
  1230 |             return drawer;
  1231 |         });
  1232 |     }
  1233 | 
  1234 |     /**
  1235 |      * Creates a Form consent with multiple options, optional/required toggles, and optional removal of extra options (OVAC-4861, OVAC-4865, OVAC-4878).
  1236 |      */
  1237 |     async createFormConsent(options: {
  1238 |         title: string;
  1239 |         fields: Array<{ label: string; required?: boolean }>;
  1240 |         extraOptionsToAddAndRemove?: number;
  1241 |     }) {
  1242 |         await test.step(`Create Form consent "${options.title}" with ${options.fields.length} option(s)`, async () => {
  1243 |             const drawer = await this.openConsentTypeDrawer(/Create a form with fields|Crear un formulario/i);
  1244 |             const titleInput = drawer.locator('#agenda-editor-title-input').first();
  1245 |             await titleInput.fill(options.title);
  1246 | 
  1247 |             const addOptionBtn = drawer.getByRole('button', { name: /ADD OPTION|Añadir opción/i }).first();
  1248 |             await addOptionBtn.waitFor({ state: 'visible', timeout: 10000 });
  1249 | 
  1250 |             const extraCount = options.extraOptionsToAddAndRemove ?? 0;
  1251 |             const totalToAdd = Math.max(0, options.fields.length + extraCount - 1);
  1252 |             for (let i = 0; i < totalToAdd; i++) {
  1253 |                 await addOptionBtn.click();
  1254 |                 await this.page.waitForTimeout(200);
  1255 |             }
  1256 | 
  1257 |             if (extraCount > 0) {
  1258 |                 const countBeforeRemove = await drawer.locator('i.ri-close-fill:visible').count();
  1259 |                 expect(countBeforeRemove).toBeGreaterThanOrEqual(options.fields.length + extraCount);
  1260 |                 for (let r = 0; r < extraCount; r++) {
  1261 |                     await drawer.locator('i.ri-close-fill:visible').last().click({ force: true });
  1262 |                     await this.page.waitForTimeout(200);
  1263 |                 }
  1264 |                 const countAfterRemove = await drawer.locator('i.ri-close-fill:visible').count();
  1265 |                 expect(countAfterRemove).toBe(countBeforeRemove - extraCount);
  1266 |             }
  1267 | 
  1268 |             const fieldTextareas = drawer.locator('textarea');
  1269 |             expect(await fieldTextareas.count()).toBe(options.fields.length);
  1270 | 
  1271 |             for (let i = 0; i < options.fields.length; i++) {
  1272 |                 const field = options.fields[i]!;
  1273 |                 await fieldTextareas.nth(i).fill(field.label);
  1274 | 
  1275 |                 if (field.required !== undefined) {
  1276 |                     // Checkbox 0 is consent-level "Optional"; Field i's "Required" checkbox follows sequentially after index 0
  1277 |                     const fieldCheckbox = drawer.locator('input[type="checkbox"]').nth(i + 1);
  1278 |                     const isChecked = await fieldCheckbox.isChecked();
  1279 |                     if (isChecked !== field.required) {
  1280 |                         await fieldCheckbox.evaluate(el => (el as HTMLElement).click());
  1281 |                         await this.page.waitForTimeout(200);
  1282 |                     }
  1283 |                     if (field.required) {
  1284 |                         await expect(fieldCheckbox).toBeChecked();
  1285 |                     } else {
  1286 |                         await expect(fieldCheckbox).not.toBeChecked();
  1287 |                     }
  1288 |                 }
  1289 |             }
  1290 | 
  1291 |             const saveBtn = drawer.locator('button').filter({ hasText: /^SAVE$|^GUARDAR$/i }).first();
  1292 |             await saveBtn.click({ force: true });
  1293 |             await titleInput.waitFor({ state: 'hidden', timeout: 15000 }).catch(() => {});
  1294 |             await this.page.waitForTimeout(1500);
  1295 | 
  1296 |             const createdCard = this.page.locator('.MuiAccordion-root').filter({ hasText: options.title }).first();
  1297 |             await expect(createdCard).toBeVisible({ timeout: 15000 });
  1298 |         });
  1299 |     }
  1300 | 
  1301 |     /**
  1302 |      * Verifies Form consent cannot be saved without populated option values and displays validation alert (OVAC-4884).
  1303 |      */
  1304 |     async verifyFormConsentRequiresOptionAlert(title: string) {
  1305 |         await test.step('Verify saving Form consent without populated options shows validation error', async () => {
  1306 |             const drawer = await this.openConsentTypeDrawer(/Create a form with fields|Crear un formulario/i);
  1307 |             const titleInput = drawer.locator('#agenda-editor-title-input').first();
  1308 |             await titleInput.fill(title);
  1309 | 
  1310 |             // Add a second empty option then remove it via close icon (matching Xray OVAC-4884), leaving Option 1 unpopulated
  1311 |             const addOptionBtn = drawer.getByRole('button', { name: /ADD OPTION|Añadir opción/i }).first();
  1312 |             await addOptionBtn.click();
  1313 |             await this.page.waitForTimeout(200);
  1314 |             await drawer.locator('i.ri-close-fill:visible').last().click({ force: true });
  1315 |             await this.page.waitForTimeout(200);
  1316 | 
  1317 |             const saveBtn = drawer.locator('button').filter({ hasText: /^SAVE$|^GUARDAR$/i }).first();
  1318 |             await saveBtn.click({ force: true });
  1319 |             await this.page.waitForTimeout(1000);
  1320 | 
  1321 |             await expect(
  1322 |                 this.page.getByText(/You have not indicated a value for this option|An error has been found in the consent data|No ha indicado un valor/i).first()
  1323 |             ).toBeVisible({ timeout: 10000 });
```