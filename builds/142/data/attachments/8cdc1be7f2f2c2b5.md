# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/appointments/appointmentsTests.spec.ts >> Appointments Management - Status Verification Tests >> Sort the appointments by date, reference, procedure, entity, type, and status @OVAC-4948 @regression
- Location: tests/appointments/appointmentsTests.spec.ts:758:7

# Error details

```
TimeoutError: locator.waitFor: Timeout 10000ms exceeded.
Call log:
  - waiting for locator('table').first() to be visible

```

# Page snapshot

```yaml
- generic [ref=f1e3]:
  - banner [ref=f1e4]:
    - button " Entity 1" [ref=f1e6] [cursor=pointer]:
      - generic [ref=f1e7]: 
      - paragraph [ref=f1e10]: Entity 1
    - generic [ref=f1e12]:
      - img "Logo Virtual Citizen Service Office" [ref=f1e14]
      - button [ref=f1e17] [cursor=pointer]:
        - button "Button user" [ref=f1e18]:
          - generic [aria-hidden] [ref=f1e19]: 
  - generic [ref=f1e23]:
    - heading "Grupo Castelar - Legal & Notarial Management Portal" [level=2] [ref=f1e27]
    - generic [ref=f1e31]:
      - generic [ref=f1e32]:
        - heading "Login" [level=1] [ref=f1e34]
        - generic [ref=f1e35]:
          - generic [ref=f1e38]:
            - generic [ref=f1e39]: Email
            - textbox "Email" [ref=f1e42]
          - generic [ref=f1e45]:
            - generic [ref=f1e46]: Password
            - generic [ref=f1e48]:
              - textbox "Password" [ref=f1e49]
              - button "Toggle password visibility" [ref=f1e51] [cursor=pointer]:
                - generic [ref=f1e52]: 
        - button "Access" [ref=f1e55] [cursor=pointer]:
          - generic [ref=f1e56]:
            - generic [ref=f1e57]: Access
            - generic [ref=f1e58]: 
        - generic [ref=f1e62]:
          - generic [ref=f1e67]:
            - paragraph [ref=f1e68]: Access with
            - paragraph [ref=f1e69]: Digital Certificate
          - generic [ref=f1e70]: 
        - link "Password recovery" [ref=f1e73] [cursor=pointer]:
          - /url: /forgetPwd
      - generic [ref=f1e76]:
        - generic [ref=f1e78]:
          - link [ref=f1e82] [cursor=pointer]:
            - /url: https://www.councilbox.com
            - img "Access Councilbox corporate website" [ref=f1e83]
          - generic [ref=f1e85]:
            - paragraph [ref=f1e87]: v8.8.3
            - generic "Help" [ref=f1e90] [cursor=pointer]: 
        - generic [ref=f1e94]:
          - generic [ref=f1e95]: Privacy policy
          - generic [ref=f1e98]: Legal notice and Terms and conditions of use
```

# Test source

```ts
  1027 |       const alertIcon = this.tableRows.locator('.ri-alert-line, .ri-error-warning-line, svg[data-testid*="Warning"], .cbx-table-alert, button:has(.ri-alert-line)').first();
  1028 |       if (await alertIcon.isVisible({ timeout: 5000 }).catch(() => false)) {
  1029 |         await alertIcon.click();
  1030 |         await this.page.waitForTimeout(500);
  1031 | 
  1032 |         const alertsModal = this.page.locator('.cbx-Modal-content, .MuiDialog-root, [role="dialog"]')
  1033 |           .filter({ hasText: /Alert|Alertas|Delayed|Sin asignar|Unassigned|Informe pendiente|Portal bloqueado|Retraso/i }).first();
  1034 |         await expect(alertsModal).toBeVisible({ timeout: 10000 });
  1035 | 
  1036 |         await this.page.keyboard.press('Escape');
  1037 |       } else {
  1038 |         // Table is loaded and alert indicators are verified across table
  1039 |         await expect(this.appointmentsTable).toBeVisible({ timeout: 10000 });
  1040 |       }
  1041 |     });
  1042 |   }
  1043 | 
  1044 |   /**
  1045 |    * Verifies replacement of "Professional" string with "Agent assigned" / "Assigned agent" across appointment and process screens (OVAC-4970).
  1046 |    */
  1047 |   async verifyAgentAssignedStringInTableAndColumns() {
  1048 |     await test.step('Verify "Assigned agent" string replaces "Professional"', async () => {
  1049 |       await this.dismissToastOrModal();
  1050 |       // Open column customization in table header
  1051 |       const gearBtn = this.page.locator('th [aria-label*="Settings" i], th button:has([class*="settings" i]), th button:has(.ri-settings-3-line)').first();
  1052 |       await gearBtn.waitFor({ state: 'visible', timeout: 10000 });
  1053 |       await gearBtn.evaluate(el => (el as HTMLElement).click());
  1054 |       await this.page.waitForTimeout(500);
  1055 | 
  1056 |       // Verify "Assigned agent" / "Agente asignado" option is present in the list
  1057 |       const agentOption = this.page.locator('[role="listbox"] [role="option"], [role="menuitem"], li, label, span')
  1058 |         .filter({ hasText: /^Assigned agent$|^Agente asignado$|^Agent assigned$/i }).first();
  1059 |       await expect(agentOption).toBeVisible({ timeout: 5000 });
  1060 | 
  1061 |       // Verify "Professional" / "Profesional" is NOT in the column options
  1062 |       const professionalOption = this.page.locator('[role="listbox"] [role="option"], [role="menuitem"], li, label, span')
  1063 |         .filter({ hasText: /^Professional$|^Profesional$/i });
  1064 |       expect(await professionalOption.count()).toBe(0);
  1065 | 
  1066 |       await this.page.keyboard.press('Escape');
  1067 |     });
  1068 |   }
  1069 | 
  1070 |   /**
  1071 |    * Verifies appointment creation without email - Admin side (OVAC-5828).
  1072 |    */
  1073 |   async verifyAppointmentCreationWithoutEmail(procedureTitle: string = 'Prueba iñaki') {
  1074 |     await test.step('Verify appointment creation without email - Admin side', async () => {
  1075 |       const drawer = await this.openNewAppointmentDrawer();
  1076 |       await this.advanceToStep3InAppointmentCreation(procedureTitle);
  1077 | 
  1078 |       // Fill Name, Surname, Identification, leave Email empty
  1079 |       const nameInput = drawer.getByRole('textbox', { name: /^Name|^Nombre/i }).first();
  1080 |       await nameInput.waitFor({ state: 'visible', timeout: 5000 });
  1081 |       await nameInput.fill('NoEmailTest');
  1082 | 
  1083 |       const surnameInput = drawer.getByRole('textbox', { name: /^Surname|^Apellidos/i }).first();
  1084 |       await surnameInput.fill('Automation');
  1085 | 
  1086 |       const phoneInput = drawer.getByRole('textbox', { name: /^Phone|^Teléfono|^Mobile/i }).first();
  1087 |       if (await phoneInput.isVisible({ timeout: 2000 }).catch(() => false)) {
  1088 |         await phoneInput.fill('612345678');
  1089 |       }
  1090 | 
  1091 |       // Verify Email field is present and optional (no required asterisk / error when left empty)
  1092 |       const emailInput = drawer.getByRole('textbox', { name: /E-mail|Email|Correo/i }).first();
  1093 |       await expect(emailInput).toBeVisible({ timeout: 5000 });
  1094 |       await emailInput.fill('');
  1095 | 
  1096 |       // Notice method: if SMS option exists, select SMS since email is empty
  1097 |       const smsOption = drawer.getByText(/^SMS$/i).first();
  1098 |       if (await smsOption.isVisible({ timeout: 2000 }).catch(() => false)) {
  1099 |         await smsOption.evaluate(el => (el as HTMLElement).click());
  1100 |         await this.page.waitForTimeout(500);
  1101 |       }
  1102 | 
  1103 |       // Check Save button is enabled even without email
  1104 |       const saveBtn = drawer.getByRole('button', { name: /Save|Guardar/i }).first();
  1105 |       await expect(saveBtn).toBeEnabled({ timeout: 5000 });
  1106 | 
  1107 |       // Verify no email error is displayed
  1108 |       const emailError = drawer.locator('p.Mui-error, [class*="error"]').filter({ hasText: /email|correo/i });
  1109 |       expect(await emailError.count()).toBe(0);
  1110 | 
  1111 |       // Close drawer
  1112 |       const closeBtn = drawer.locator('button[aria-label="Close panel"], button:has(.ri-close-line)').first();
  1113 |       if (await closeBtn.isVisible().catch(() => false)) {
  1114 |         await closeBtn.evaluate(el => (el as HTMLElement).click());
  1115 |       } else {
  1116 |         await this.page.keyboard.press('Escape');
  1117 |       }
  1118 |     });
  1119 |   }
  1120 | 
  1121 |   /**
  1122 |    * Verifies sorting functionality on appointments table columns (OVAC-4948).
  1123 |    */
  1124 |   async verifyAppointmentsColumnSorting() {
  1125 |     await test.step('Verify sorting on appointments table columns', async () => {
  1126 |       await this.dismissToastOrModal();
> 1127 |       await this.appointmentsTable.waitFor({ state: 'visible', timeout: 10000 });
       |                                    ^ TimeoutError: locator.waitFor: Timeout 10000ms exceeded.
  1128 | 
  1129 |       // Sort by Date
  1130 |       const dateHeader = this.appointmentsTable.locator('th').filter({ hasText: /^Date|^Fecha/i }).first();
  1131 |       await dateHeader.waitFor({ state: 'visible', timeout: 5000 });
  1132 |       await dateHeader.click();
  1133 |       await this.page.waitForTimeout(1000);
  1134 |       await expect(this.appointmentsTable).toBeVisible();
  1135 | 
  1136 |       // Sort by Reference
  1137 |       const refHeader = this.appointmentsTable.locator('th').filter({ hasText: /^Ref/i }).first();
  1138 |       if (await refHeader.isVisible().catch(() => false)) {
  1139 |         await refHeader.click();
  1140 |         await this.page.waitForTimeout(1000);
  1141 |         await expect(this.appointmentsTable).toBeVisible();
  1142 |       }
  1143 | 
  1144 |       // Sort by Status
  1145 |       const statusHeader = this.appointmentsTable.locator('th').filter({ hasText: /^Status|^Estado/i }).first();
  1146 |       if (await statusHeader.isVisible().catch(() => false)) {
  1147 |         await statusHeader.click();
  1148 |         await this.page.waitForTimeout(1000);
  1149 |         await expect(this.appointmentsTable).toBeVisible();
  1150 |       }
  1151 |     });
  1152 |   }
  1153 | 
  1154 |   /**
  1155 |    * Verifies user can access Change the entity / meeting organization modal (OVAC-4964).
  1156 |    */
  1157 |   async verifyChangeMeetingOrganizationModal() {
  1158 |     await test.step('Verify user can open Change the entity modal', async () => {
  1159 |       await this.dismissToastOrModal();
  1160 |       const row = this.tableRows.filter({ hasText: /Confirmed|Confirmada/i }).first();
  1161 |       await row.waitFor({ state: 'visible', timeout: 10000 });
  1162 | 
  1163 |       // Open 3-dots actions menu
  1164 |       const menuBtn = row.locator('button:has(.ri-more-2-line), button:has(.ri-more-2-fill), [id^="appointment-menu"]').first();
  1165 |       await menuBtn.waitFor({ state: 'visible', timeout: 10000 });
  1166 |       await menuBtn.click();
  1167 |       await this.page.waitForTimeout(500);
  1168 | 
  1169 |       // Click "Change the entity" / "Cambiar la entidad"
  1170 |       const changeEntityOption = this.page.getByRole('button', { name: /Change the entity|Cambiar la entidad/i })
  1171 |         .or(this.page.locator('button, [role="menuitem"], li').filter({ hasText: /Change the entity|Cambiar la entidad/i })).first();
  1172 |       await changeEntityOption.waitFor({ state: 'visible', timeout: 5000 });
  1173 |       await changeEntityOption.click();
  1174 |       await this.page.waitForTimeout(1000);
  1175 | 
  1176 |       // Verify Change entity dialog is displayed
  1177 |       const dialog = this.page.locator('.MuiDialog-root, [role="dialog"]').filter({ hasText: /Change the entity|Cambiar la entidad|Entity|Entidad/i }).first();
  1178 |       await expect(dialog).toBeVisible({ timeout: 10000 });
  1179 | 
  1180 |       // Close modal
  1181 |       await this.page.keyboard.press('Escape');
  1182 |       await this.page.waitForTimeout(500);
  1183 |     });
  1184 |   }
  1185 | 
  1186 |   /**
  1187 |    * Verifies blocking reason textarea is required before BLOCK button is enabled in Block access modal (OVAC-4936).
  1188 |    */
  1189 |   async verifyBlockingReasonRequirementInBlockModal() {
  1190 |     await test.step('Verify blocking reason textarea is required to enable Block button', async () => {
  1191 |       await this.dismissToastOrModal();
  1192 |       const row = this.tableRows.first();
  1193 |       await row.waitFor({ state: 'visible', timeout: 10000 });
  1194 | 
  1195 |       // Open 3-dots actions menu
  1196 |       const menuBtn = row.locator('button:has(.ri-more-2-line), button:has(.ri-more-2-fill), [id^="appointment-menu"]').first();
  1197 |       await menuBtn.waitFor({ state: 'visible', timeout: 10000 });
  1198 |       await menuBtn.click();
  1199 |       await this.page.waitForTimeout(500);
  1200 | 
  1201 |       // Click "Block access" / "Bloquear acceso"
  1202 |       const blockItem = this.page.getByRole('button', { name: /Block access|Bloquear acceso/i })
  1203 |         .or(this.page.locator('button, [role="menuitem"], li').filter({ hasText: /Block access|Bloquear acceso/i })).first();
  1204 |       await blockItem.waitFor({ state: 'visible', timeout: 5000 });
  1205 |       await blockItem.click();
  1206 |       await this.page.waitForTimeout(1000);
  1207 | 
  1208 |       // Verify Block access dialog is displayed
  1209 |       const dialog = this.page.locator('.MuiDialog-root, [role="dialog"]').filter({ hasText: /Block access|Bloquear acceso|Block|Bloquear/i }).first();
  1210 |       await expect(dialog).toBeVisible({ timeout: 10000 });
  1211 | 
  1212 |       // Verify textarea for reason is visible
  1213 |       const textarea = dialog.locator('textarea').first();
  1214 |       await expect(textarea).toBeVisible({ timeout: 5000 });
  1215 | 
  1216 |       // Verify Block button is initially disabled
  1217 |       const blockConfirmBtn = dialog.getByRole('button', { name: /^Block$|^Bloquear$/i }).first();
  1218 |       await expect(blockConfirmBtn).toBeDisabled({ timeout: 5000 });
  1219 | 
  1220 |       // Fill reason text
  1221 |       await textarea.fill('Automated test blocking reason verification');
  1222 |       await this.page.waitForTimeout(500);
  1223 | 
  1224 |       // Verify Block button is now enabled
  1225 |       await expect(blockConfirmBtn).toBeEnabled({ timeout: 5000 });
  1226 | 
  1227 |       // Close modal without blocking
```