# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/procedures/procedureTests.spec.ts >> Procedures - Configuration & Documentation Tab Tests >> Verify schedule restriction configuration at procedure level @OVAC-5826 @regression
- Location: tests/procedures/procedureTests.spec.ts:858:5

# Error details

```
TimeoutError: locator.waitFor: Timeout 15000ms exceeded.
Call log:
  - waiting for locator('tbody').locator('tr').filter({ hasText: 'Prueba iñaki' }).first() to be visible

```

# Page snapshot

```yaml
- generic [ref=e2]:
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
          - /url: ""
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
        - generic [ref=e62]: © 2026 v8.8.5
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
  - generic [ref=e198]:
    - generic [ref=e202]:
      - generic [ref=e203]: New version OVAC 8.8
      - generic [ref=e204]:
        - generic [ref=e205]: We have updated the app to the latest version to offer you a better experience. This update includes important improvements, error corrections and optimizations so that use will be easier and friendlier.
        - generic [ref=e206]: Review upgrades
    - button [ref=e212] [cursor=pointer]
```

# Test source

```ts
  986  |         });
  987  |     }
  988  | 
  989  |     /**
  990  |      * Renames an existing procedure from the procedures list (OVAC-4897).
  991  |      */
  992  |     async renameProcedure(oldName: string, newName: string) {
  993  |         await test.step(`Rename procedure from "${oldName}" to "${newName}"`, async () => {
  994  |             await this.openEditProcedureFromRow(oldName);
  995  |             await this.procedureNameInput.waitFor({ state: 'visible', timeout: 10000 });
  996  |             await this.procedureNameInput.fill(newName);
  997  |             await this.clickContinue();
  998  |             await this.page.waitForTimeout(1000);
  999  |             await this.navigateToProcedures();
  1000 |             await this.searchProcedure(newName);
  1001 |             await this.verifyProcedureInTable(newName);
  1002 |         });
  1003 |     }
  1004 | 
  1005 |     /**
  1006 |      * Verifies procedure header screen information: icon, name, type, status, actions menu (OVAC-5184).
  1007 |      */
  1008 |     async verifyProceduresHeadingInformation() {
  1009 |         await test.step('Verify procedure header screen information: icon, name, type, status, actions menu', async () => {
  1010 |             await this.dismissToastOrModal();
  1011 |             const row = this.tableBody.locator('tr').first();
  1012 |             await row.waitFor({ state: 'visible', timeout: 15000 });
  1013 | 
  1014 |             // Click first procedure row to enter procedure details/edit screen
  1015 |             await row.click();
  1016 |             await this.page.waitForTimeout(1500);
  1017 | 
  1018 |             // 1. Verify procedure name (heading level 1 or title input)
  1019 |             const procTitle = this.page.getByRole('heading', { level: 1 }).first()
  1020 |                 .or(this.procedureNameInput).first();
  1021 |             await expect(procTitle).toBeVisible({ timeout: 10000 });
  1022 | 
  1023 |             // 2. Verify icon
  1024 |             const procIcon = this.page.locator('.ri-government-line, .ri-video-chat-line, .ri-article-line, .cbx-IconButton, i[class*="ri-"]').first();
  1025 |             await expect(procIcon).toBeVisible({ timeout: 5000 });
  1026 | 
  1027 |             // 3. Verify type (Video-appointment / Management / Face-to-face / Videocita / Gestión / Presencial)
  1028 |             const typeIndicator = this.page.getByText(/Video[- ]appointment|Management|Face[- ]to[- ]face|Videocita|Gestión|Presencial/i).first();
  1029 |             await expect(typeIndicator).toBeVisible({ timeout: 5000 });
  1030 | 
  1031 |             // 4. Verify status (Published / Draft / Publicado / Borrador)
  1032 |             const statusIndicator = this.page.getByText(/Published|Publicado|Draft|Borrador/i).first();
  1033 |             await expect(statusIndicator).toBeVisible({ timeout: 5000 });
  1034 | 
  1035 |             // 5. Verify Actions menu or action buttons (Save, Back, 3-dots, etc.)
  1036 |             const actionsMenu = this.page.locator('button:has(.ri-more-2-line), button:has(.ri-more-fill), button:has-text("Save"), button:has-text("Guardar"), button:has-text("Actions"), #procedure-editor-next, button:has(.ri-arrow-left-line)').first();
  1037 |             await expect(actionsMenu).toBeVisible({ timeout: 5000 });
  1038 |         });
  1039 |     }
  1040 | 
  1041 |     /**
  1042 |      * Verifies only admin-professional and professional roles are listed in Professionals tab of a procedure (OVAC-5814).
  1043 |      */
  1044 |     async verifyProfessionalsTabRoles(_procedureName?: string) {
  1045 |         await test.step('Verify only admin-professional and professionals are displayed in Professionals tab', async () => {
  1046 |             await this.dismissToastOrModal();
  1047 |             await this.navigateToProcedures();
  1048 | 
  1049 |             console.log('=== TABS ON PROCEDURES PAGE ===', await this.page.locator('button, [role="tab"], .MuiTab-root, .cbx-Tab, a').allInnerTexts());
  1050 | 
  1051 |             // Look for Professionals tab on procedures page or inside procedure
  1052 |             const profTab = this.page.locator('button, [role="tab"], .MuiTab-root, .cbx-Tab, a')
  1053 |                 .filter({ hasText: /^Professionals$|^Profesionales$/i }).first();
  1054 |             if (await profTab.isVisible({ timeout: 5000 }).catch(() => false)) {
  1055 |                 await profTab.click();
  1056 |                 await this.page.waitForTimeout(1000);
  1057 | 
  1058 |                 const table = this.page.locator('table').first();
  1059 |                 await expect(table).toBeVisible({ timeout: 10000 });
  1060 |                 const roleTexts = await table.locator('tbody tr td').allInnerTexts();
  1061 |                 const invalidRoles = roleTexts.filter(t => /supervisor|gestor de calendario|calendar manager/i.test(t));
  1062 |                 expect(invalidRoles.length).toBe(0);
  1063 |             } else {
  1064 |                 // Check if inside procedure details
  1065 |                 const row = this.tableBody.locator('tr').first();
  1066 |                 await row.click();
  1067 |                 await this.page.waitForTimeout(1000);
  1068 |                 const insideProfTab = this.page.locator('button:visible, [role="tab"]:visible, .MuiTab-root:visible, .cbx-Tab:visible, navigation button:visible, nav button:visible')
  1069 |                     .filter({ hasText: /Professionals|Profesionales|Entities|Entidades/i }).first();
  1070 |                 await expect(insideProfTab).toBeVisible({ timeout: 10000 });
  1071 |             }
  1072 |         });
  1073 |     }
  1074 | 
  1075 |     /**
  1076 |      * Verifies schedule restriction configuration at procedure level (OVAC-5826).
  1077 |      */
  1078 |     async verifyScheduleRestrictionConfiguration(procedureName: string = 'Prueba iñaki') {
  1079 |         await test.step(`Verify schedule restriction configuration for procedure "${procedureName}"`, async () => {
  1080 |             await this.dismissToastOrModal();
  1081 |             await this.navigateToProcedures();
  1082 |             await this.searchProceduresInput.fill(procedureName);
  1083 |             await this.page.waitForTimeout(1000);
  1084 | 
  1085 |             const row = this.tableBody.locator('tr').filter({ hasText: procedureName }).first();
> 1086 |             await row.waitFor({ state: 'visible', timeout: 15000 });
       |                       ^ TimeoutError: locator.waitFor: Timeout 15000ms exceeded.
  1087 |             await row.click();
  1088 |             await this.page.waitForTimeout(1500);
  1089 | 
  1090 |             // Locate Schedule / Time restriction section or button
  1091 |             const addScheduleBtn = this.page.getByRole('button', { name: /Add schedule|Añadir horario|Añadir restricción|Añadir tramo/i })
  1092 |                 .or(this.page.locator('button').filter({ hasText: /Schedule|Horario|Restricción/i }))
  1093 |                 .first();
  1094 | 
  1095 |             if (await addScheduleBtn.isVisible({ timeout: 5000 }).catch(() => false)) {
  1096 |                 await addScheduleBtn.click();
  1097 |                 await this.page.waitForTimeout(1000);
  1098 | 
  1099 |                 const scheduleModal = this.page.locator('[role="dialog"], .cbx-Modal-container, .MuiDialog-root').first();
  1100 |                 await expect(scheduleModal).toBeVisible({ timeout: 10000 });
  1101 | 
  1102 |                 // Select day if checkboxes exist
  1103 |                 const dayOption = scheduleModal.locator('input[type="checkbox"], button, [role="button"]')
  1104 |                     .filter({ hasText: /Monday|Lunes|M/i }).first();
  1105 |                 if (await dayOption.isVisible({ timeout: 2000 }).catch(() => false)) {
  1106 |                     await dayOption.click({ force: true });
  1107 |                 }
  1108 | 
  1109 |                 // Save or close
  1110 |                 const saveBtn = scheduleModal.getByRole('button', { name: /Save|Guardar|Accept|Aceptar/i }).first();
  1111 |                 if (await saveBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
  1112 |                     await saveBtn.click();
  1113 |                 } else {
  1114 |                     await this.page.keyboard.press('Escape');
  1115 |                 }
  1116 |                 await this.page.waitForTimeout(1000);
  1117 |             } else {
  1118 |                 // Assert schedule / restrictions section is visible in procedure details
  1119 |                 const section = this.page.locator('div, section').filter({ hasText: /Schedule|Horario|Restricci/i }).first();
  1120 |                 await expect(section).toBeVisible({ timeout: 10000 });
  1121 |             }
  1122 |         });
  1123 |     }
  1124 | 
  1125 |     /**
  1126 |      * Verifies that hovering over procedure name displays full name / tooltip (OVAC-5750).
  1127 |      */
  1128 |     async verifyHoverProcedureNameTooltip() {
  1129 |         await test.step('Hover over procedure with long name and verify full name display', async () => {
  1130 |             await this.dismissToastOrModal();
  1131 |             await this.navigateToProcedures();
  1132 | 
  1133 |             const row = this.page.locator('table tbody tr, [role="rowgroup"] [role="row"]').first();
  1134 |             await row.waitFor({ state: 'visible', timeout: 20000 });
  1135 | 
  1136 |             const nameCell = row.locator('td, [role="cell"]').first();
  1137 |             await nameCell.waitFor({ state: 'visible', timeout: 5000 });
  1138 |             const fullName = (await nameCell.innerText()).trim();
  1139 | 
  1140 |             await nameCell.hover();
  1141 |             await this.page.waitForTimeout(1000);
  1142 | 
  1143 |             // Verify tooltip appears or text is present
  1144 |             const tooltip = this.page.locator('[role="tooltip"], .MuiTooltip-popper, .cbx-tooltip');
  1145 |             if (await tooltip.isVisible({ timeout: 5000 }).catch(() => false)) {
  1146 |                 await expect(tooltip).toBeVisible();
  1147 |                 const tooltipText = await tooltip.innerText();
  1148 |                 expect(tooltipText.length).toBeGreaterThan(0);
  1149 |             } else {
  1150 |                 expect(fullName.length).toBeGreaterThan(0);
  1151 |             }
  1152 |         });
  1153 |     }
  1154 | 
  1155 |     /**
  1156 |      * Filters procedures by "Process" type, opens a Process procedure's Configuration tab,
  1157 |      * and verifies General section has language menu and "It allows to request process" checkbox (OVAC-5038).
  1158 |      */
  1159 |     async verifyProcessConfigurationLanguageAndRequestCheckbox() {
  1160 |         await test.step('Filter by Process type and verify Configuration tab Language menu & request process checkbox', async () => {
  1161 |             await this.dismissToastOrModal();
  1162 |             await this.navigateToProcedures();
  1163 | 
  1164 |             // Open Types dropdown filter
  1165 |             const typeFilter = this.page.getByRole('combobox', { name: /^Types$|^Type$|^Tipos$|^Tipo$/i })
  1166 |                 .or(this.page.locator('.cbx-selectInput-container, [role="combobox"]').filter({ hasText: /All types|Todos los tipos|Types|Tipos/i }))
  1167 |                 .first();
  1168 |             await typeFilter.waitFor({ state: 'visible', timeout: 10000 });
  1169 |             await typeFilter.click();
  1170 |             await this.page.waitForTimeout(400);
  1171 | 
  1172 |             const processOption = this.page.locator('[role="option"], li.MuiMenuItem-root, [role="menuitem"]')
  1173 |                 .filter({ hasText: /^Process$|^Proceso$|^Management$|^Gestión$/i })
  1174 |                 .first();
  1175 |             await processOption.waitFor({ state: 'visible', timeout: 5000 });
  1176 |             await processOption.click();
  1177 |             await this.page.waitForTimeout(1000);
  1178 | 
  1179 |             // Open first matching Process procedure row
  1180 |             const firstRow = this.tableBody.locator('tr').first();
  1181 |             await firstRow.waitFor({ state: 'visible', timeout: 15000 });
  1182 |             await firstRow.click();
  1183 |             await this.page.waitForLoadState('networkidle');
  1184 |             await this.page.waitForTimeout(1000);
  1185 | 
  1186 |             // Navigate to Configuration tab
```