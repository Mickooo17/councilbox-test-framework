# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/users/usersTests.spec.ts >> Users - Details Page Tests >> The administrator can modify the role of a user @OVAC-5511 @regression
- Location: tests/users/usersTests.spec.ts:779:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('[role="listbox"] [role="option"], [role="option"], .cbx-selectInput-option, li, [role="menuitem"]').filter({ hasText: /^Supervisor$/i }).first()
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('[role="listbox"] [role="option"], [role="option"], .cbx-selectInput-option, li, [role="menuitem"]').filter({ hasText: /^Supervisor$/i }).first() with timeout 5000ms
  - waiting for locator('[role="listbox"] [role="option"], [role="option"], .cbx-selectInput-option, li, [role="menuitem"]').filter({ hasText: /^Supervisor$/i }).first()

```

```yaml
- button ""
- link " Activity":
  - /url: /company/1112/activity/dashboardCouncils
  - button " Activity"
- link " Appointments":
  - /url: /company/1112
  - button " Appointments"
- link " Processes":
  - /url: /company/1112/managements
  - button " Processes"
- link " Procedures":
  - /url: /company/1112/procedures
  - button " Procedures"
- link " Templates":
  - /url: /company/1112/drafts
  - button " Templates"
- link " Documents":
  - /url: /company/1112/documentation
  - button " Documents"
- link " Entities":
  - /url: /company/1112/entities
  - button " Entities"
- link " Users":
  - /url: /company/1112/users
  - button " Users"
- img "CBX white Logo"
- text: © 2026 v8.8.5
- banner:
  - button "Logo Grupo Castelar Servicios Legales y Financieros S.A":
    - img "Logo Grupo Castelar Servicios Legales y Financieros S.A"
  - text: Grupo Castelar Servicios Legales y Financieros S.A
  - button "Notifications":
    - button "Notifications": 
  - button "Button user":
    - button "Button user":
      - img "Logo Virtual Citizen Service Office"
      - text: 
- button "Back": 
- img "RU":
  - paragraph: RU
- text: RoleEdit User4403
- superscript: "-"
- button "Help": 
- paragraph: Admin agent
- text:  Not confirmed
- button "Botón":
  - button "Botón": 
- button "Save"
- tablist "Pestañas":
  - tab "Details" [selected]:
    - paragraph: Details
  - tab "Entities":
    - paragraph: Entities
  - tab "Appointments":
    - paragraph: Appointments
  - tab "Processes":
    - paragraph: Processes
  - tab "Activity":
    - paragraph: Activity
  - tab "Connections":
    - paragraph: Connections
- button "Help": 
- text: Creation date 23/12/2026 13:39 Activation date Inactive user Status  Not confirmed Last connection No registered connections
- textbox "Name" [required]:
  - /placeholder: ""
  - text: RoleEdit
- text: Name
- textbox "Surname" [required]:
  - /placeholder: ""
  - text: User4403
- text: Surname
- img "BA"
- text: +
- combobox "Mobile phone" [required]: "387"
- text: Mobile phone
- button "Open options"
- button "Botón": 
- textbox "Campo de texto":
  - /placeholder: ""
  - text: "67556175"
- textbox "DNI" [required]:
  - /placeholder: ""
  - text: 58518959J
- text: DNI English
- combobox "Language": English
- text: Language
- textbox "E-mail" [disabled] [required]:
  - /placeholder: ""
  - text: auto_user_359978@test7366.com
- text: E-mail
- textbox "External ID":
  - /placeholder: ""
- text: External ID Admin agent
- combobox "Role" [disabled]: Admin agent
- text: Role
- textbox "User alias for video calls":
  - /placeholder: ""
- text: User alias for video calls
- checkbox "You can create instant appointments."
- text: You can create instant appointments.
- checkbox "Appointments can be accessed" [checked]
- text: Appointments can be accessed
- checkbox "Processes can be accessed" [checked]
- text: Processes can be accessed Legal notice and Terms and conditions of use Privacy policy
```

# Test source

```ts
  976  |      */
  977  |     async verifyUserDetailsInformativeFields() {
  978  |         await test.step('Verify user creation date, activation date, and last connection informative fields', async () => {
  979  |             await this.dismissModal();
  980  |             // Verify Creation date field
  981  |             const creationDateLabel = this.page.locator('text=/Creation date|Fecha de creación/i').first();
  982  |             await expect(creationDateLabel).toBeVisible({ timeout: 10000 });
  983  | 
  984  |             // Verify Activation date field
  985  |             const activationDateLabel = this.page.locator('text=/Activation date|Fecha de activación/i').first();
  986  |             await expect(activationDateLabel).toBeVisible({ timeout: 10000 });
  987  | 
  988  |             // Verify Last connection / login field
  989  |             const lastConnectionLabel = this.page.locator('text=/Last connection|Última conexión|Último acceso|Last login/i').first();
  990  |             await expect(lastConnectionLabel).toBeVisible({ timeout: 10000 });
  991  |         });
  992  |     }
  993  | 
  994  |     /**
  995  |      * Opens the Satisfaction window from Activity tab and verifies its content (OVAC-5006).
  996  |      */
  997  |     async verifySatisfactionWindowFromActivityTab() {
  998  |         await test.step('Open Satisfaction window from Activity tab and verify display', async () => {
  999  |             const satisfactionTrigger = this.page.getByText(/High satisfaction|Average satisfaction|Low satisfaction|Satisfaction|Satisfacción/i).first();
  1000 |             await satisfactionTrigger.waitFor({ state: 'visible', timeout: 15000 });
  1001 |             await satisfactionTrigger.click();
  1002 |             await this.page.waitForTimeout(1000);
  1003 | 
  1004 |             const satisfactionModal = this.page.locator('[role="dialog"], .cbx-Modal-content, .MuiDialog-root, .MuiDrawer-root:visible')
  1005 |                 .filter({ hasText: /Satisfaction|Satisfacción|Questions|Preguntas|Average|Media|Score|Puntuación|No content|No results|Rating|Valoración/i })
  1006 |                 .first();
  1007 |             await expect(satisfactionModal).toBeVisible({ timeout: 10000 });
  1008 | 
  1009 |             const closeBtn = satisfactionModal.getByRole('button', { name: /Close|Cerrar|Accept|Aceptar/i })
  1010 |                 .or(satisfactionModal.locator('button:has(.ri-close-line), #modal-button-cancel'))
  1011 |                 .first();
  1012 |             if (await closeBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
  1013 |                 await closeBtn.click();
  1014 |             } else {
  1015 |                 await this.page.keyboard.press('Escape');
  1016 |             }
  1017 |         });
  1018 |     }
  1019 | 
  1020 |     /**
  1021 |      * Verifies User edit screen header information: avatar/icon, name, role, status, and actions/save button (OVAC-5182).
  1022 |      */
  1023 |     async verifyUserHeaderScreenInformation(expectedName?: string) {
  1024 |         await test.step('Verify User header screen info: avatar, full name, role, status, save action', async () => {
  1025 |             await this.dismissModal();
  1026 |             await expect(this.page).toHaveURL(/\/users\/\d+\/edit/i, { timeout: 10000 });
  1027 | 
  1028 |             // 1. Back button and User avatar/initials icon in edit header
  1029 |             await expect(this.page.getByRole('button', { name: /Back|Volver/i }).first()).toBeVisible({ timeout: 10000 });
  1030 |             const avatar = this.page.locator('.MuiAvatar-root:visible, [role="img"]:visible, img[alt]:visible').filter({ hasNot: this.page.locator('[alt*="Logo" i], [alt*="See more" i]') }).first();
  1031 |             await expect(avatar).toBeVisible({ timeout: 10000 });
  1032 | 
  1033 |             // 2. User full name display in header
  1034 |             if (expectedName) {
  1035 |                 await expect(this.page.getByText(expectedName).first()).toBeVisible({ timeout: 10000 });
  1036 |             } else {
  1037 |                 const nameVal = await this.nameInput.inputValue();
  1038 |                 expect(nameVal.length).toBeGreaterThan(0);
  1039 |                 await expect(this.page.getByText(nameVal).first()).toBeVisible({ timeout: 10000 });
  1040 |             }
  1041 | 
  1042 |             // 3. Role label
  1043 |             const roleText = this.page.getByText(/Agent with video attention|Administrator|Admin agent|Professional|Supervisor|Calendar manager|Agente/i).first();
  1044 |             await expect(roleText).toBeVisible({ timeout: 10000 });
  1045 | 
  1046 |             // 4. Status indicator
  1047 |             const statusText = this.page.getByText(/Confirmed|Active|Inactive|Not confirmed|Confirmado|Activo|Inactivo/i).first();
  1048 |             await expect(statusText).toBeVisible({ timeout: 10000 });
  1049 | 
  1050 |             // 5. Save button and header action menu
  1051 |             const saveBtn = this.page.getByRole('button', { name: /^Save$|^Guardar$/i }).first();
  1052 |             await expect(saveBtn).toBeVisible({ timeout: 10000 });
  1053 |         });
  1054 |     }
  1055 | 
  1056 |     /**
  1057 |      * Modifies an existing user's role on the User Details page, saves, and verifies persistence after reload (OVAC-5511).
  1058 |      */
  1059 |     async modifyUserRoleAndVerify(userSearchToken: string, userRowDisplayName: string, targetRolePattern: RegExp) {
  1060 |         await test.step(`Modify role for user "${userRowDisplayName}" and verify persistence`, async () => {
  1061 |             await this.searchUser(userSearchToken);
  1062 |             await this.clickUserRow(userRowDisplayName);
  1063 |             await this.dismissModal();
  1064 |             await expect(this.page).toHaveURL(/\/users\/\d+\/edit/i, { timeout: 10000 });
  1065 | 
  1066 |             await this.page.locator('.slide-in button').first().click({ force: true }).catch(() => {});
  1067 |             const roleCombo = this.page.locator('#user-form-role').or(this.page.getByRole('combobox', { name: /^Role$|^Rol$/i })).first();
  1068 |             await roleCombo.waitFor({ state: 'visible', timeout: 10000 });
  1069 |             await roleCombo.scrollIntoViewIfNeeded();
  1070 |             await roleCombo.locator('..').click();
  1071 |             await this.page.waitForTimeout(400);
  1072 | 
  1073 |             const roleOption = this.page.locator('[role="listbox"] [role="option"], [role="option"], .cbx-selectInput-option, li, [role="menuitem"]')
  1074 |                 .filter({ hasText: targetRolePattern })
  1075 |                 .first();
> 1076 |             await expect(roleOption).toBeVisible({ timeout: 5000 });
       |                                      ^ Error: expect(locator).toBeVisible() failed
  1077 |             await roleOption.click({ force: true });
  1078 |             await this.page.waitForTimeout(300);
  1079 | 
  1080 |             const saveBtn = this.page.getByRole('button', { name: /^Save$|^Guardar$/i }).first();
  1081 |             await expect(saveBtn).toBeEnabled({ timeout: 5000 });
  1082 |             await saveBtn.click({ force: true });
  1083 |             await this.page.waitForTimeout(1500);
  1084 | 
  1085 |             await this.page.reload({ waitUntil: 'networkidle' });
  1086 |             await this.dismissModal();
  1087 |             await expect(this.page.locator('#user-form-role').or(this.page.getByRole('combobox', { name: /^Role$|^Rol$/i })).first()).toHaveValue(targetRolePattern, { timeout: 10000 });
  1088 |         });
  1089 |     }
  1090 | 
  1091 |     /**
  1092 |      * Verifies empty required-field warnings on Continue, creates a user assigning an entity via Name filter, and verifies user appears in Users search (OVAC-5155).
  1093 |      */
  1094 |     async verifyAdminCreateUserWithRequiredValidationAndEntities(userData: UserData, entityFilterName: string = 'Grupo Castelar') {
  1095 |         await test.step(`Verify required warnings and create user "${userData.email}" with entity "${entityFilterName}"`, async () => {
  1096 |             await this.clickAddUser();
  1097 | 
  1098 |             // Click Continue without populating required fields -> warnings must appear
  1099 |             await this.continueButton.waitFor({ state: 'visible', timeout: 10000 });
  1100 |             await this.continueButton.click();
  1101 |             await this.page.waitForTimeout(500);
  1102 | 
  1103 |             const warnings = this.page.locator('.MuiFormHelperText-root.Mui-error, .Mui-error, [role="alert"]')
  1104 |                 .filter({ hasText: /required|obligatorio|requerido/i });
  1105 |             await expect(warnings.first()).toBeVisible({ timeout: 10000 });
  1106 |             expect(await warnings.count()).toBeGreaterThanOrEqual(4);
  1107 | 
  1108 |             // Populate fields and select language
  1109 |             await this.fillUserForm(userData);
  1110 |             await this.selectLanguage('English');
  1111 |             await this.clickContinue();
  1112 | 
  1113 |             // Assign institution via filter in Step 2 and submit
  1114 |             await this.assignInstitutionInStep2(entityFilterName);
  1115 |             await this.submitAddUserStep2();
  1116 |             await this.verifyUserCreatedAlert();
  1117 | 
  1118 |             // Search for newly created user in Users table and verify display
  1119 |             await this.searchUser(userData.email);
  1120 |             await this.verifyUserInTable(`${userData.name} ${userData.surname}`);
  1121 |         });
  1122 |     }
  1123 | }
  1124 | 
```