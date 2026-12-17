# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/users/usersTests.spec.ts >> Users - Details Page Tests >> The administrator can modify the role of a user @OVAC-5511 @regression
- Location: tests/users/usersTests.spec.ts:781:7

# Error details

```
Test timeout of 60000ms exceeded.
```

```
Error: locator.waitFor: Target page, context or browser has been closed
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
      - generic [ref=e62]: © 2026 v8.8.4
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
    - generic [ref=e93]:
      - generic [ref=e95]:
        - generic [ref=e96]:
          - button "Back" [ref=e98] [cursor=pointer]:
            - generic [ref=e99]: 
          - generic [ref=e102]:
            - img "RU" [ref=e105]:
              - paragraph [ref=e106]: RU
            - generic [ref=e107]: RoleEdit User5617
            - superscript: "-"
        - generic [ref=e109]:
          - button "Help" [ref=e110] [cursor=pointer]:
            - generic [ref=e111]: 
          - paragraph [ref=e116]: Admin agent
          - generic [ref=e118]:
            - generic [ref=e119]: 
            - generic [ref=e120]: Not confirmed
          - button [ref=e124] [cursor=pointer]:
            - button "Botón" [ref=e126]:
              - generic [ref=e127]: 
          - button "Save" [ref=e129] [cursor=pointer]:
            - generic [ref=e130]:
              - generic [ref=e131]: Save
              - generic [ref=e133]: 
      - generic [ref=e135]:
        - tablist "Pestañas" [ref=e138]:
          - tab [selected] [ref=e139] [cursor=pointer]:
            - paragraph [ref=e141]: Details
          - tab [ref=e142] [cursor=pointer]:
            - paragraph [ref=e144]: Entities
          - tab [ref=e145] [cursor=pointer]:
            - paragraph [ref=e147]: Appointments
          - tab [ref=e148] [cursor=pointer]:
            - paragraph [ref=e150]: Processes
          - tab [ref=e151] [cursor=pointer]:
            - paragraph [ref=e153]: Activity
          - tab [ref=e154] [cursor=pointer]:
            - paragraph [ref=e156]: Connections
        - generic [ref=e159]:
          - button "Help" [ref=e161] [cursor=pointer]:
            - generic [ref=e162]: 
          - generic [ref=e164]:
            - generic [ref=e166]:
              - generic [ref=e169]:
                - generic [ref=e170]: Creation date
                - generic [ref=e171]: 17/12/2026 13:06
              - generic [ref=e175]:
                - generic [ref=e176]: Activation date
                - generic [ref=e177]: Inactive user
              - generic [ref=e181]:
                - generic [ref=e182]: Status
                - generic [ref=e185]:
                  - generic [ref=e186]: 
                  - generic [ref=e187]: Not confirmed
              - generic [ref=e191]:
                - generic [ref=e192]: Last connection
                - generic [ref=e193]: No registered connections
            - generic [ref=e196]:
              - generic [ref=e199]:
                - textbox "Name" [required] [ref=e200]:
                  - /placeholder: ""
                  - text: RoleEdit
                - generic [ref=e201]:
                  - generic [ref=e202]: Name
                  - generic [aria-hidden] [ref=e203]: "*"
                - group [aria-hidden]
              - generic [ref=e207]:
                - textbox "Surname" [required] [ref=e208]:
                  - /placeholder: ""
                  - text: User5617
                - generic [ref=e209]:
                  - generic [ref=e210]: Surname
                  - generic [aria-hidden] [ref=e211]: "*"
                - group [aria-hidden]
              - generic [ref=e217]:
                - generic [ref=e219]:
                  - img "BA" [ref=e221]
                  - generic [ref=e222]: +
                - combobox "Mobile phone" [required] [ref=e223]: "387"
                - generic [ref=e224]:
                  - generic [ref=e225]: Mobile phone
                  - generic [aria-hidden] [ref=e226]: "*"
                - button "Open options" [ref=e227] [cursor=pointer]
                - group [aria-hidden]
                - button "Botón" [ref=e228] [cursor=pointer]:
                  - generic [ref=e229]: 
              - generic [ref=e233]:
                - textbox "Campo de texto" [ref=e234]:
                  - /placeholder: ""
                  - text: "65219170"
                - group [aria-hidden]
              - generic [ref=e238]:
                - textbox "DNI" [required] [ref=e239]:
                  - /placeholder: ""
                  - text: 42559354Q
                - generic [ref=e240]:
                  - generic [ref=e241]: DNI
                  - generic [aria-hidden] [ref=e242]: "*"
                - group [aria-hidden]
              - generic [ref=e247]:
                - generic [ref=e248] [cursor=pointer]:
                  - generic [ref=e249]: English
                  - combobox "Language": English
                  - generic [ref=e250]: Language
                - group [aria-hidden]
              - generic [ref=e255]:
                - textbox "E-mail" [disabled] [required] [ref=e256]:
                  - /placeholder: ""
                  - text: auto_user_964893@test9735.com
                - generic [ref=e257]:
                  - generic [ref=e258]: E-mail
                  - generic [aria-hidden] [ref=e259]: "*"
                - group [aria-hidden]
              - generic [ref=e263]:
                - textbox "External ID" [ref=e264]:
                  - /placeholder: ""
                - generic: External ID
                - group [aria-hidden]
              - generic [ref=e269]:
                - generic [ref=e270] [cursor=pointer]:
                  - generic [ref=e271]: Admin agent
                  - combobox "Role": Admin agent
                  - generic [ref=e272]: Role
                - group [aria-hidden]
              - generic [ref=e278]:
                - textbox "User alias for video calls" [ref=e279]:
                  - /placeholder: ""
                - generic: User alias for video calls
                - group [aria-hidden]
            - generic [ref=e281]:
              - generic [ref=e283] [cursor=pointer]:
                - checkbox "You can create instant appointments." [ref=e285]
                - generic [ref=e286]: You can create instant appointments.
              - generic [ref=e288] [cursor=pointer]:
                - checkbox "Appointments can be accessed" [checked] [ref=e290]
                - generic [ref=e291]: Appointments can be accessed
              - generic [ref=e293] [cursor=pointer]:
                - checkbox "Processes can be accessed" [checked] [ref=e295]
                - generic [ref=e296]: Processes can be accessed
      - generic [ref=e298]:
        - generic [ref=e299] [cursor=pointer]: Legal notice and Terms and conditions of use
        - generic [ref=e300] [cursor=pointer]: Privacy policy
```

# Test source

```ts
  968  | 
  969  |             // Close dropdown
  970  |             await this.page.keyboard.press('Escape');
  971  |         });
  972  |     }
  973  | 
  974  |     /**
  975  |      * Verifies read-only display of user creation date, activation date, and last login details on User details page (OVAC-5482).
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
> 1068 |             await roleCombo.waitFor({ state: 'visible', timeout: 10000 });
       |                             ^ Error: locator.waitFor: Target page, context or browser has been closed
  1069 |             await roleCombo.scrollIntoViewIfNeeded();
  1070 |             await roleCombo.locator('..').click();
  1071 |             await this.page.waitForTimeout(400);
  1072 | 
  1073 |             const roleOption = this.page.locator('[role="listbox"] [role="option"], [role="option"], .cbx-selectInput-option, li, [role="menuitem"]')
  1074 |                 .filter({ hasText: targetRolePattern })
  1075 |                 .first();
  1076 |             await expect(roleOption).toBeVisible({ timeout: 5000 });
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