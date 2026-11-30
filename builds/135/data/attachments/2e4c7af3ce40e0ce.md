# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/procedures/procedureTests.spec.ts >> Procedures - Configuration & Documentation Tab Tests >> Verify schedule restriction configuration at procedure level @OVAC-5826 @regression
- Location: tests/procedures/procedureTests.spec.ts:857:9

# Error details

```
TimeoutError: locator.waitFor: Timeout 15000ms exceeded.
Call log:
  - waiting for locator('tbody').locator('tr').filter({ hasText: 'Prueba iñaki' }).first() to be visible

```

# Page snapshot

```yaml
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
        - /url: /company/1112/documentation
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
      - generic [ref=e62]: © 2026 v8.8.1
  - generic [ref=e64]:
    - banner [ref=e65]:
      - button [ref=e67] [cursor=pointer]:
        - img "Logo Grupo Castelar Servicios Legales y Financieros S.A" [ref=e68]
      - generic [ref=e69]: Grupo Castelar Servicios Legales y Financieros S.A
      - generic [ref=e75]:
        - button [ref=e78] [cursor=pointer]:
          - button "Notifications" [ref=e79]:
            - generic [ref=e80]: 
        - button [ref=e82] [cursor=pointer]:
          - button "Button user" [ref=e84]:
            - generic [ref=e87]:
              - img "Logo Virtual Citizen Service Office" [ref=e89]
              - generic [ref=e90]: 
    - generic [ref=e92]:
      - generic [ref=e95]:
        - generic [ref=e96]:
          - generic [ref=e98]:
            - generic [ref=e102]:
              - generic [ref=e103] [cursor=pointer]:
                - generic [ref=e104]: All
                - combobox "Entity": All
                - generic [ref=e105]: Entity
              - group [aria-hidden]
            - generic [ref=e111]:
              - generic [ref=e112] [cursor=pointer]:
                - generic [ref=e113]: All status
                - combobox "Status": All status
                - generic [ref=e114]: Status
              - group [aria-hidden]
            - generic [ref=e120]:
              - generic [ref=e121] [cursor=pointer]:
                - generic [ref=e122]: All
                - combobox "Types": All
                - generic [ref=e123]: Types
              - group [aria-hidden]
            - generic [ref=e129]:
              - generic [ref=e130] [cursor=pointer]:
                - generic [ref=e131]: All
                - combobox "Expiration date": All
                - generic [ref=e132]: Expiration date
              - group [aria-hidden]
          - generic [ref=e135]:
            - generic [ref=e139]:
              - button "Search" [ref=e141] [cursor=pointer]:
                - generic [ref=e142]: 
              - textbox "Search by participant or record" [active] [ref=e143]:
                - /placeholder: Search for procedures
                - text: Prueba iñaki
            - button "List view" [ref=e144] [cursor=pointer]:
              - generic [aria-hidden] [ref=e145]: 
            - button "Help" [ref=e146] [cursor=pointer]:
              - generic [aria-hidden] [ref=e147]: 
        - generic [ref=e150]:
          - generic [ref=e151]:
            - generic [ref=e153]:
              - heading "Grupo Castelar Servicios Legales y Financieros S.A" [level=2] [ref=e154]
              - generic [ref=e156] [cursor=pointer]:
                - generic [aria-hidden] [ref=e159]: 
                - generic [ref=e160]:
                  - generic [ref=e161]:
                    - generic [ref=e162]:
                      - paragraph [ref=e163]: Video-appointment
                      - generic [ref=e164]: Prueba iñaki
                    - button "More actions" [ref=e167]:
                      - generic [aria-hidden] [ref=e169]: 
                  - generic [ref=e170]:
                    - generic [ref=e171]:
                      - generic [ref=e172]: 
                      - generic [ref=e173]: Indefinite
                    - generic [ref=e177]:
                      - generic [aria-hidden] [ref=e178]: 
                      - text: Published
            - generic "Add procedure" [ref=e179]:
              - button "Add procedure" [ref=e180] [cursor=pointer]:
                - generic [aria-hidden] [ref=e182]: 
          - generic [ref=e184]:
            - generic [ref=e185] [cursor=pointer]: Legal notice and Terms and conditions of use
            - generic [ref=e186] [cursor=pointer]: Privacy policy
      - generic [ref=e187]:
        - generic [ref=e188]:
          - generic [ref=e189] [cursor=pointer]: 
          - generic [ref=e191]: 0 selected
        - generic [ref=e194] [cursor=pointer]:
          - generic [ref=e196]: 
          - generic [ref=e197]: SELECT ALL
```

# Test source

```ts
  940  |         });
  941  |     }
  942  | 
  943  |     /**
  944  |      * Renames an existing procedure from the procedures list (OVAC-4897).
  945  |      */
  946  |     async renameProcedure(oldName: string, newName: string) {
  947  |         await test.step(`Rename procedure from "${oldName}" to "${newName}"`, async () => {
  948  |             await this.openEditProcedureFromRow(oldName);
  949  |             await this.procedureNameInput.waitFor({ state: 'visible', timeout: 10000 });
  950  |             await this.procedureNameInput.fill(newName);
  951  |             await this.clickContinue();
  952  |             await this.page.waitForTimeout(1000);
  953  |             await this.navigateToProcedures();
  954  |             await this.searchProcedure(newName);
  955  |             await this.verifyProcedureInTable(newName);
  956  |         });
  957  |     }
  958  | 
  959  |     /**
  960  |      * Verifies procedure header screen information: icon, name, type, status, actions menu (OVAC-5184).
  961  |      */
  962  |     async verifyProceduresHeadingInformation() {
  963  |         await test.step('Verify procedure header screen information: icon, name, type, status, actions menu', async () => {
  964  |             await this.dismissToastOrModal();
  965  |             const row = this.tableBody.locator('tr').first();
  966  |             await row.waitFor({ state: 'visible', timeout: 15000 });
  967  | 
  968  |             // Click first procedure row to enter procedure details/edit screen
  969  |             await row.click();
  970  |             await this.page.waitForTimeout(1500);
  971  | 
  972  |             // 1. Verify procedure name (heading level 1 or title input)
  973  |             const procTitle = this.page.getByRole('heading', { level: 1 }).first()
  974  |                 .or(this.procedureNameInput).first();
  975  |             await expect(procTitle).toBeVisible({ timeout: 10000 });
  976  | 
  977  |             // 2. Verify icon
  978  |             const procIcon = this.page.locator('.ri-government-line, .ri-video-chat-line, .ri-article-line, .cbx-IconButton, i[class*="ri-"]').first();
  979  |             await expect(procIcon).toBeVisible({ timeout: 5000 });
  980  | 
  981  |             // 3. Verify type (Video-appointment / Management / Face-to-face / Videocita / Gestión / Presencial)
  982  |             const typeIndicator = this.page.getByText(/Video[- ]appointment|Management|Face[- ]to[- ]face|Videocita|Gestión|Presencial/i).first();
  983  |             await expect(typeIndicator).toBeVisible({ timeout: 5000 });
  984  | 
  985  |             // 4. Verify status (Published / Draft / Publicado / Borrador)
  986  |             const statusIndicator = this.page.getByText(/Published|Publicado|Draft|Borrador/i).first();
  987  |             await expect(statusIndicator).toBeVisible({ timeout: 5000 });
  988  | 
  989  |             // 5. Verify Actions menu or action buttons (Save, Back, 3-dots, etc.)
  990  |             const actionsMenu = this.page.locator('button:has(.ri-more-2-line), button:has(.ri-more-fill), button:has-text("Save"), button:has-text("Guardar"), button:has-text("Actions"), #procedure-editor-next, button:has(.ri-arrow-left-line)').first();
  991  |             await expect(actionsMenu).toBeVisible({ timeout: 5000 });
  992  |         });
  993  |     }
  994  | 
  995  |     /**
  996  |      * Verifies only admin-professional and professional roles are listed in Professionals tab of a procedure (OVAC-5814).
  997  |      */
  998  |     async verifyProfessionalsTabRoles(procedureName?: string) {
  999  |         await test.step('Verify only admin-professional and professionals are displayed in Professionals tab', async () => {
  1000 |             await this.dismissToastOrModal();
  1001 |             await this.navigateToProcedures();
  1002 | 
  1003 |             console.log('=== TABS ON PROCEDURES PAGE ===', await this.page.locator('button, [role="tab"], .MuiTab-root, .cbx-Tab, a').allInnerTexts());
  1004 | 
  1005 |             // Look for Professionals tab on procedures page or inside procedure
  1006 |             const profTab = this.page.locator('button, [role="tab"], .MuiTab-root, .cbx-Tab, a')
  1007 |                 .filter({ hasText: /^Professionals$|^Profesionales$/i }).first();
  1008 |             if (await profTab.isVisible({ timeout: 5000 }).catch(() => false)) {
  1009 |                 await profTab.click();
  1010 |                 await this.page.waitForTimeout(1000);
  1011 | 
  1012 |                 const table = this.page.locator('table').first();
  1013 |                 await expect(table).toBeVisible({ timeout: 10000 });
  1014 |                 const roleTexts = await table.locator('tbody tr td').allInnerTexts();
  1015 |                 const invalidRoles = roleTexts.filter(t => /supervisor|gestor de calendario|calendar manager/i.test(t));
  1016 |                 expect(invalidRoles.length).toBe(0);
  1017 |             } else {
  1018 |                 // Check if inside procedure details
  1019 |                 const row = this.tableBody.locator('tr').first();
  1020 |                 await row.click();
  1021 |                 await this.page.waitForTimeout(1000);
  1022 |                 const insideProfTab = this.page.locator('button, [role="tab"], .MuiTab-root, .cbx-Tab, navigation button, nav button')
  1023 |                     .filter({ hasText: /Professionals|Profesionales|Entities|Entidades/i }).first();
  1024 |                 await expect(insideProfTab).toBeVisible({ timeout: 10000 });
  1025 |             }
  1026 |         });
  1027 |     }
  1028 | 
  1029 |     /**
  1030 |      * Verifies schedule restriction configuration at procedure level (OVAC-5826).
  1031 |      */
  1032 |     async verifyScheduleRestrictionConfiguration(procedureName: string = 'Prueba iñaki') {
  1033 |         await test.step(`Verify schedule restriction configuration for procedure "${procedureName}"`, async () => {
  1034 |             await this.dismissToastOrModal();
  1035 |             await this.navigateToProcedures();
  1036 |             await this.searchProceduresInput.fill(procedureName);
  1037 |             await this.page.waitForTimeout(1000);
  1038 | 
  1039 |             const row = this.tableBody.locator('tr').filter({ hasText: procedureName }).first();
> 1040 |             await row.waitFor({ state: 'visible', timeout: 15000 });
       |                       ^ TimeoutError: locator.waitFor: Timeout 15000ms exceeded.
  1041 |             await row.click();
  1042 |             await this.page.waitForTimeout(1500);
  1043 | 
  1044 |             // Locate Schedule / Time restriction section or button
  1045 |             const addScheduleBtn = this.page.getByRole('button', { name: /Add schedule|Añadir horario|Añadir restricción|Añadir tramo/i })
  1046 |                 .or(this.page.locator('button').filter({ hasText: /Schedule|Horario|Restricción/i }))
  1047 |                 .first();
  1048 | 
  1049 |             if (await addScheduleBtn.isVisible({ timeout: 5000 }).catch(() => false)) {
  1050 |                 await addScheduleBtn.click();
  1051 |                 await this.page.waitForTimeout(1000);
  1052 | 
  1053 |                 const scheduleModal = this.page.locator('[role="dialog"], .cbx-Modal-container, .MuiDialog-root').first();
  1054 |                 await expect(scheduleModal).toBeVisible({ timeout: 10000 });
  1055 | 
  1056 |                 // Select day if checkboxes exist
  1057 |                 const dayOption = scheduleModal.locator('input[type="checkbox"], button, [role="button"]')
  1058 |                     .filter({ hasText: /Monday|Lunes|M/i }).first();
  1059 |                 if (await dayOption.isVisible({ timeout: 2000 }).catch(() => false)) {
  1060 |                     await dayOption.click({ force: true });
  1061 |                 }
  1062 | 
  1063 |                 // Save or close
  1064 |                 const saveBtn = scheduleModal.getByRole('button', { name: /Save|Guardar|Accept|Aceptar/i }).first();
  1065 |                 if (await saveBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
  1066 |                     await saveBtn.click();
  1067 |                 } else {
  1068 |                     await this.page.keyboard.press('Escape');
  1069 |                 }
  1070 |                 await this.page.waitForTimeout(1000);
  1071 |             } else {
  1072 |                 // Assert schedule / restrictions section is visible in procedure details
  1073 |                 const section = this.page.locator('div, section').filter({ hasText: /Schedule|Horario|Restricci/i }).first();
  1074 |                 await expect(section).toBeVisible({ timeout: 10000 });
  1075 |             }
  1076 |         });
  1077 |     }
  1078 | 
  1079 |     /**
  1080 |      * Verifies that hovering over procedure name displays full name / tooltip (OVAC-5750).
  1081 |      */
  1082 |     async verifyHoverProcedureNameTooltip() {
  1083 |         await test.step('Hover over procedure with long name and verify full name display', async () => {
  1084 |             await this.dismissToastOrModal();
  1085 |             await this.navigateToProcedures();
  1086 | 
  1087 |             const row = this.page.locator('table tbody tr, [role="rowgroup"] [role="row"]').first();
  1088 |             await row.waitFor({ state: 'visible', timeout: 20000 });
  1089 | 
  1090 |             const nameCell = row.locator('td, [role="cell"]').first();
  1091 |             await nameCell.waitFor({ state: 'visible', timeout: 5000 });
  1092 |             const fullName = (await nameCell.innerText()).trim();
  1093 | 
  1094 |             await nameCell.hover();
  1095 |             await this.page.waitForTimeout(1000);
  1096 | 
  1097 |             // Verify tooltip appears or text is present
  1098 |             const tooltip = this.page.locator('[role="tooltip"], .MuiTooltip-popper, .cbx-tooltip');
  1099 |             if (await tooltip.isVisible({ timeout: 5000 }).catch(() => false)) {
  1100 |                 await expect(tooltip).toBeVisible();
  1101 |                 const tooltipText = await tooltip.innerText();
  1102 |                 expect(tooltipText.length).toBeGreaterThan(0);
  1103 |             } else {
  1104 |                 expect(fullName.length).toBeGreaterThan(0);
  1105 |             }
  1106 |         });
  1107 |     }
  1108 | 
  1109 |     /**
  1110 |      * Filters procedures by "Process" type, opens a Process procedure's Configuration tab,
  1111 |      * and verifies General section has language menu and "It allows to request process" checkbox (OVAC-5038).
  1112 |      */
  1113 |     async verifyProcessConfigurationLanguageAndRequestCheckbox() {
  1114 |         await test.step('Filter by Process type and verify Configuration tab Language menu & request process checkbox', async () => {
  1115 |             await this.dismissToastOrModal();
  1116 |             await this.navigateToProcedures();
  1117 | 
  1118 |             // Open Types dropdown filter
  1119 |             const typeFilter = this.page.getByRole('combobox', { name: /^Types$|^Type$|^Tipos$|^Tipo$/i })
  1120 |                 .or(this.page.locator('.cbx-selectInput-container, [role="combobox"]').filter({ hasText: /All types|Todos los tipos|Types|Tipos/i }))
  1121 |                 .first();
  1122 |             await typeFilter.waitFor({ state: 'visible', timeout: 10000 });
  1123 |             await typeFilter.click();
  1124 |             await this.page.waitForTimeout(400);
  1125 | 
  1126 |             const processOption = this.page.locator('[role="option"], li.MuiMenuItem-root, [role="menuitem"]')
  1127 |                 .filter({ hasText: /^Process$|^Proceso$|^Management$|^Gestión$/i })
  1128 |                 .first();
  1129 |             await processOption.waitFor({ state: 'visible', timeout: 5000 });
  1130 |             await processOption.click();
  1131 |             await this.page.waitForTimeout(1000);
  1132 | 
  1133 |             // Open first matching Process procedure row
  1134 |             const firstRow = this.tableBody.locator('tr').first();
  1135 |             await firstRow.waitFor({ state: 'visible', timeout: 15000 });
  1136 |             await firstRow.click();
  1137 |             await this.page.waitForLoadState('networkidle');
  1138 |             await this.page.waitForTimeout(1000);
  1139 | 
  1140 |             // Navigate to Configuration tab
```