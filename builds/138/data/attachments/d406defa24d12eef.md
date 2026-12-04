# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/institutions/institutionsTests.spec.ts >> Institutions - Entities, Licenses & Signing Settings Tests >> User is not able to Add entity with invalid Zip code input - Entities section @OVAC-5266 @regression
- Location: tests/institutions/institutionsTests.spec.ts:397:7

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /\/entities\/create/i
Received string:  "https://qa.ovac.pre.councilbox.com/company/1112/entities/edit/2593/general/settings"
Timeout: 5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    12 × locator resolved to <html lang="en">…</html>
       - unexpected value "https://qa.ovac.pre.councilbox.com/company/1112/entities/edit/2593/general/settings"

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
- text: © 2026 v8.8.2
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
- button "Botón": 
- img "Logo undefined":
  - paragraph: 
- heading "Automation Institution 263771" [level=1]
- button "Help": 
- paragraph: Entity
- button "Save"
- list:
  - listitem:
    - button "General "
  - listitem:
    - button "Administration "
  - listitem:
    - button "Customization "
- tablist "Pestañas":
  - tab "Details" [selected]:
    - paragraph: Details
  - tab "Users":
    - paragraph: Users
- button "Help": 
- heading "Consumptions" [level=2]
- text: This month
- combobox "Date": This month
- text: Date SMS 0 Uanataca (Signature) 0 Autofirma 0 Biometry 0
- heading "Configuration" [level=2]
- textbox "Name / Company name":
  - /placeholder: ""
  - text: Automation Institution 263771
- text: Name / Company name
- paragraph: Name visible to the participant for notifications and interface
- textbox "TIN":
  - /placeholder: ""
  - text: "94571653"
- text: TIN
- textbox "Contact e-mail":
  - /placeholder: ""
- text: Contact e-mail
- paragraph: Notifications and internal communications
- textbox "Support email":
  - /placeholder: ""
- text: Support email
- paragraph: Contact email available to users
- textbox "External ID":
  - /placeholder: ""
- text: External ID
- textbox "User alias for video calls":
  - /placeholder: ""
- text: User alias for video calls
- paragraph: The value of this field will replace the user's name in the video assistance room
- heading "Location" [level=2]
- textbox "Address":
  - /placeholder: ""
  - text: Test Address 6972
- text: Address
- textbox "Zip Code":
  - /placeholder: ""
  - text: test
- text: Zip Code Andorra
- combobox "Country": Andorra
- text: Country
- textbox "Town/City":
  - /placeholder: ""
  - text: Test City 4003
- text: Town/City
- textbox "Latitude":
  - /placeholder: ""
- text: Latitude
- paragraph: Location of in-person appointments
- textbox "Longitude":
  - /placeholder: ""
- text: Longitude
- paragraph: Location of in-person appointments
- paragraph: Languages
- heading "Languages available for the institution's procedures." [level=2]
- img "Logo language-label-es"
- paragraph: Español
- checkbox "Español" [checked] [disabled]
- img "Logo language-label-cat"
- paragraph: Català
- checkbox "Català" [checked] [disabled]
- img "Logo language-label-gal"
- paragraph: Galego
- checkbox "Galego" [checked] [disabled]
- img "Logo language-label-eu"
- paragraph: Euskera
- checkbox "Euskera" [checked] [disabled]
- img "Logo language-label-en"
- paragraph: English
- checkbox "English" [checked] [disabled]
- img "Logo language-label-vl"
- paragraph: Valencià
- checkbox "Valencià" [checked] [disabled]
- img "Logo language-label-it"
- paragraph: Italiano
- checkbox "Italiano" [checked] [disabled]
- text: Español
- combobox "Main language": Español
- text: Main language
- paragraph: Signature
- heading "Signature systems available for the institution’s procedures." [level=2]
- paragraph: Available signatures
- checkbox "Uanataca (Commercial option)" [checked] [disabled]
- paragraph: Uanataca (Commercial option)
- checkbox "AutoFirma" [checked] [disabled]
- paragraph: AutoFirma
- paragraph: Signatures available for the professional
- checkbox "Uanataca (Commercial option)" [disabled]
- paragraph: Uanataca (Commercial option)
- checkbox "AutoFirma" [checked] [disabled]
- paragraph: AutoFirma
- text: Legal notice and Terms and conditions of use Privacy policy
- img
- text: New version OVAC 8.8 We have updated the app to the latest version to offer you a better experience. This update includes important improvements, error corrections and optimizations so that use will be easier and friendlier. Review upgrades
- button
- status:
  - text: The company has been created successfully. From now on, you can use it normally, or link it to other users by giving them its link code
  - button "Close notification": 
```

# Test source

```ts
  978  |                 }
  979  |                 expect(clicked, `Expected status filter combobox matching ${currentValueRegex}`).toBeTruthy();
  980  |                 await this.page.waitForTimeout(400);
  981  |                 const opt = this.page.locator('[role="listbox"] [role="option"], [role="option"], .MuiPopover-root div, .MuiPopover-root li')
  982  |                     .filter({ hasText: targetOptionRegex })
  983  |                     .first();
  984  |                 await opt.waitFor({ state: 'visible', timeout: 5000 });
  985  |                 await opt.click({ force: true });
  986  |                 await this.page.waitForTimeout(1200);
  987  |             };
  988  | 
  989  |             // 1. Disable the active license -> verify it disappears from Enabled and appears as Inactive under Disabled
  990  |             await clickLicenseAction(/^Disable$|^Desactivar$/i);
  991  |             await selectStatusFilter(/^Enabled$|^Activad/i, /^Disabled$|^Inactive$|^Desactivad/i);
  992  |             await expect(targetRow).toBeVisible({ timeout: 10000 });
  993  |             await expect(targetRow).toContainText(/Disabled|Inactive|Desactivada|Inactiva/i, { timeout: 10000 });
  994  | 
  995  |             // 2. Restore license -> click Enable under Disabled filter, switch back to Enabled and verify Active
  996  |             await clickLicenseAction(/^Enable$|^Activar$/i);
  997  |             await selectStatusFilter(/^Disabled$|^Inactive$|^Desactivad/i, /^Enabled$|^Active$|^Activad/i);
  998  |             await expect(targetRow).toBeVisible({ timeout: 10000 });
  999  |             await expect(targetRow).toContainText(/Active|Activa/i, { timeout: 10000 });
  1000 |         });
  1001 |     }
  1002 | 
  1003 |     /**
  1004 |      * Verifies the "Name" column on the Institutions (Entities) page sorts rows ascending and descending (OVAC-5028).
  1005 |      */
  1006 |     async verifyEntitiesNameColumnSortable(companyId: number = 1112) {
  1007 |         await test.step(`Verify Entities Name column sorting for entity #${companyId}`, async () => {
  1008 |             await this.page.goto(resolveCompanyUrl(companyId, 'entities'), { waitUntil: 'networkidle' });
  1009 |             await this.dismissToastOrModal();
  1010 | 
  1011 |             const nameCells = this.page.locator('table tbody tr td:first-child');
  1012 |             await nameCells.first().waitFor({ state: 'visible', timeout: 15000 });
  1013 |             const rowCount = await nameCells.count();
  1014 |             expect(rowCount).toBeGreaterThanOrEqual(2);
  1015 | 
  1016 |             const initialNames = (await nameCells.allInnerTexts()).map(s => s.trim());
  1017 |             const nameHeader = this.page.locator('table thead th').first().locator('span, button, [role="button"], div').first();
  1018 | 
  1019 |             await nameHeader.click({ force: true });
  1020 |             await expect.poll(
  1021 |                 async () => (await nameCells.allInnerTexts()).map(s => s.trim()).join('|'),
  1022 |                 { timeout: 10000 }
  1023 |             ).not.toBe(initialNames.join('|'));
  1024 | 
  1025 |             const sortedOnceNames = (await nameCells.allInnerTexts()).map(s => s.trim());
  1026 |             expect(sortedOnceNames[0]).not.toBe(initialNames[0]);
  1027 | 
  1028 |             // Click again to toggle back to opposite sort direction
  1029 |             await nameHeader.click({ force: true });
  1030 |             await expect.poll(
  1031 |                 async () => (await nameCells.allInnerTexts()).map(s => s.trim()).join('|'),
  1032 |                 { timeout: 10000 }
  1033 |             ).not.toBe(sortedOnceNames.join('|'));
  1034 |         });
  1035 |     }
  1036 | 
  1037 |     /**
  1038 |      * Verifies the Consumptions summary section appears inside the DETAILS tab on Organization settings (OVAC-4910).
  1039 |      */
  1040 |     async verifyConsumptionsSectionInDetailsTab(_companyId: number = 1112) {
  1041 |         await test.step(`Verify Consumptions section in Details tab for entity #${_companyId}`, async () => {
  1042 |             await this.openCompanySettingsSection(/^General$/i, /^Details$|^Detalles$/i);
  1043 | 
  1044 |             const detailsTab = this.page.locator('[role="tab"], button').filter({ hasText: /^DETAILS$|^DETALLES$/i }).first();
  1045 |             await expect(detailsTab).toBeVisible({ timeout: 10000 });
  1046 | 
  1047 |             await expect(this.page.getByText(/^Consumptions$|^Consumos$/i).first()).toBeVisible({ timeout: 10000 });
  1048 |             await expect(this.page.getByText(/^SMS$/i).first()).toBeVisible({ timeout: 5000 });
  1049 |             await expect(this.page.getByText(/Uanataca/i).first()).toBeVisible({ timeout: 5000 });
  1050 |             await expect(this.page.getByText(/Autofirma/i).first()).toBeVisible({ timeout: 5000 });
  1051 |             await expect(this.page.getByText(/Biometry|Biometría/i).first()).toBeVisible({ timeout: 5000 });
  1052 |             await expect(this.page.getByText(/^ROLES$/i).first()).toBeVisible({ timeout: 5000 });
  1053 |         });
  1054 |     }
  1055 | 
  1056 |     /**
  1057 |      * Populates required Add Entity fields with an invalid non-numeric Zip code and verifies validation error blocks submission (OVAC-5266).
  1058 |      */
  1059 |     async verifyAddEntityInvalidZipCode(data: InstitutionData, invalidZip: string = 'test', companyId: number = 1112) {
  1060 |         await test.step(`Verify invalid Zip code "${invalidZip}" shows error and blocks entity creation`, async () => {
  1061 |             await this.page.goto(resolveCompanyUrl(companyId, 'entities/create'), { waitUntil: 'networkidle' });
  1062 |             await this.dismissToastOrModal();
  1063 | 
  1064 |             await this.businessNameInput.fill(data.name);
  1065 |             await this.cifInput.fill(data.cif);
  1066 |             await this.addressInput.fill(data.address);
  1067 |             await this.zipCodeInput.fill(invalidZip);
  1068 |             await this.zipCodeInput.press('Tab');
  1069 | 
  1070 |             await this.countryDropdown.click();
  1071 |             await this.countryOptionAndorra.click();
  1072 |             await this.cityInput.fill(data.city);
  1073 | 
  1074 |             await this.createButton.click();
  1075 |             await this.page.waitForTimeout(1000);
  1076 | 
  1077 |             // Must stay on /entities/create and show ZIP validation error below ZIP input
> 1078 |             await expect(this.page).toHaveURL(/\/entities\/create/i, { timeout: 5000 });
       |                                     ^ Error: expect(page).toHaveURL(expected) failed
  1079 |             const zipContainer = this.zipCodeInput.locator('xpath=ancestor::div[contains(@class,"MuiFormControl")][1]');
  1080 |             const zipError = zipContainer.locator('.MuiFormHelperText-root.Mui-error, .Mui-error, [class*="error" i]')
  1081 |                 .filter({ hasText: /zip|postal|código|format|formato|invalid|inválid|number|número/i })
  1082 |                 .or(this.page.locator('.MuiFormHelperText-root.Mui-error, [role="alert"]').filter({ hasText: /zip|postal|código|invalid|inválid/i }))
  1083 |                 .first();
  1084 |             await expect(zipError).toBeVisible({ timeout: 5000 });
  1085 |         });
  1086 |     }
  1087 | 
  1088 |     /**
  1089 |      * Navigates to a child Entity's Appearance tab, uploads an Entity logo, saves, and verifies feedback/preview (OVAC-5262).
  1090 |      */
  1091 |     async verifyEntityLogoUploadOnEntity(entityName: string, filePath: string = 'test-data/test-logo.png') {
  1092 |         await test.step(`Change Entity logo for "${entityName}"`, async () => {
  1093 |             await this.searchInstitution(entityName);
  1094 |             const row = this.tableBody.locator('tr', { hasText: entityName }).first();
  1095 |             await row.waitFor({ state: 'visible', timeout: 10000 });
  1096 |             await row.locator('td').first().click();
  1097 |             await this.page.waitForURL(/\/entities\/edit\/\d+/i, { timeout: 15000 });
  1098 |             await this.dismissToastOrModal();
  1099 | 
  1100 |             const custBtn = this.page.locator('button, a, [role="tab"]').filter({ hasText: /^Customization$|^Personalización$/i }).first();
  1101 |             await custBtn.waitFor({ state: 'visible', timeout: 10000 });
  1102 |             await custBtn.click();
  1103 | 
  1104 |             const appearanceTab = this.page.locator('[role="tab"], .MuiTab-root, button').filter({ hasText: /^Appearance$|^Apariencia$/i }).first();
  1105 |             await appearanceTab.waitFor({ state: 'visible', timeout: 10000 });
  1106 |             await appearanceTab.click();
  1107 |             await expect(this.page).toHaveURL(/\/personalization\/appearance/i, { timeout: 10000 });
  1108 | 
  1109 |             const logoInput = this.page.locator('#raised-button-file-subdomain-logo, input[type="file"]').first();
  1110 |             await expect(logoInput).toBeAttached({ timeout: 10000 });
  1111 |             await logoInput.setInputFiles(path.resolve(filePath));
  1112 |             await this.page.waitForTimeout(800);
  1113 | 
  1114 |             // Handle image crop modal if presented after upload
  1115 |             const cropDialog = this.page.locator('[role="dialog"]:visible').filter({ hasText: /Logo|Crop|Recortar/i }).last();
  1116 |             if (await cropDialog.isVisible({ timeout: 3000 }).catch(() => false)) {
  1117 |                 const cropBtn = cropDialog.getByRole('button', { name: /^Crop$|^Recortar$|^Save$|^Guardar$/i }).first();
  1118 |                 await cropBtn.waitFor({ state: 'visible', timeout: 5000 });
  1119 |                 await cropBtn.evaluate(el => (el as HTMLElement).click());
  1120 |                 await expect(cropDialog).toBeHidden({ timeout: 10000 });
  1121 |             }
  1122 | 
  1123 |             const sizeError = this.page.locator('[role="alert"]').filter({ hasText: /does not meet|requirements|requisitos/i }).first();
  1124 |             await expect(sizeError).not.toBeVisible({ timeout: 2000 });
  1125 | 
  1126 |             const saveBtn = this.page.getByRole('button', { name: /^Save$|^Guardar$/i }).first();
  1127 |             if (await saveBtn.isVisible({ timeout: 3000 }).catch(() => false) && await saveBtn.isEnabled().catch(() => false)) {
  1128 |                 await saveBtn.click();
  1129 |                 await this.page.waitForTimeout(1000);
  1130 |             }
  1131 | 
  1132 |             const logoPreview = this.page.locator('img:visible')
  1133 |                 .filter({ hasNot: this.page.locator('[alt*="CBX" i], [alt*="Virtual" i], [alt*="Grupo Castelar" i]') })
  1134 |                 .first();
  1135 |             await expect(logoPreview).toBeVisible({ timeout: 10000 });
  1136 |         });
  1137 |     }
  1138 | }
  1139 | 
```