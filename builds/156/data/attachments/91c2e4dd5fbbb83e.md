# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/appointments/appointmentsTests.spec.ts >> Appointments Management - Status Verification Tests >> The user is able to edit FORM consent type in the appointment creation flow @OVAC-4881 @regression
- Location: tests/appointments/appointmentsTests.spec.ts:1869:3

# Error details

```
Test timeout of 60000ms exceeded.
```

```
Error: page.goto: Test timeout of 60000ms exceeded.
Call log:
  - navigating to "https://qa.ovac.pre.councilbox.com/company/1112/council/69749/prepare/consents", waiting until "networkidle"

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
      - generic [ref=f5e93]:
        - generic [ref=f5e95]:
          - generic [ref=f5e96]:
            - generic [ref=f5e98]:
              - generic [ref=f5e99] [cursor=pointer]: 
              - generic [ref=f5e100]: 
              - heading "Prueba iñaki" [level=1] [ref=f5e104]
            - generic [ref=f5e105]:
              - button "Help" [ref=f5e106] [cursor=pointer]:
                - generic [ref=f5e107]: 
              - paragraph [ref=f5e112]: Video-appointment
              - generic [ref=f5e113]: Confirmed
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
                - button "Participants (done)" [ref=f5e141]:
                  - generic [aria-hidden] [ref=f5e142]: 
                  - generic [ref=f5e143]:
                    - paragraph [ref=f5e144]: Participants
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
                  - generic [aria-hidden] [ref=f5e158]: 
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
        - generic [ref=f5e175]:
          - generic [ref=f5e181]:
            - generic "Add procedure step" [ref=f5e183]:
              - button "Floating action button" [ref=f5e184] [cursor=pointer]:
                - generic [ref=f5e185]: 
            - generic [ref=f5e187]:
              - generic [ref=f5e188]:
                - generic [ref=f5e189]:
                  - generic [ref=f5e190]: 
                  - heading "Prueba iñaki" [level=2] [ref=f5e192]
                - generic [ref=f5e193]:
                  - button "Reorder" [ref=f5e194] [cursor=pointer]:
                    - generic [ref=f5e195]: 
                  - button "Select files" [ref=f5e196] [cursor=pointer]:
                    - generic [ref=f5e197]: 
              - button "Consentimiento informativo  1 Text button" [ref=f5e199] [cursor=pointer]:
                - generic [ref=f5e201]:
                  - generic [aria-hidden] [ref=f5e203]: CI
                  - generic [ref=f5e204]: Consentimiento informativo
                  - generic [ref=f5e207]:
                    - generic [ref=f5e208]: 
                    - paragraph [ref=f5e209]: "1"
                  - generic [ref=f5e210]: Text
                  - button "button" [ref=f5e214]:
                    - generic [ref=f5e215]: 
              - button "Consentimiento Consents button" [ref=f5e222] [cursor=pointer]:
                - generic [ref=f5e224]:
                  - generic [aria-hidden] [ref=f5e226]: C
                  - generic [ref=f5e227]: Consentimiento
                  - generic [ref=f5e231]: Consents
                  - button "button" [ref=f5e235]:
                    - generic [ref=f5e236]: 
              - button "PDF INTERACTIVO  1 Interactive PDF button" [ref=f5e243] [cursor=pointer]:
                - generic [ref=f5e245]:
                  - generic [aria-hidden] [ref=f5e247]: PI
                  - generic [ref=f5e248]: PDF INTERACTIVO
                  - generic [ref=f5e251]:
                    - generic [ref=f5e252]: 
                    - paragraph [ref=f5e253]: "1"
                  - generic [ref=f5e254]: Interactive PDF
                  - button "button" [ref=f5e258]:
                    - generic [ref=f5e259]: 
              - button "Identificación biométrica Biometric identification button" [ref=f5e266] [cursor=pointer]:
                - generic [ref=f5e268]:
                  - generic [aria-hidden] [ref=f5e270]: IB
                  - generic [ref=f5e271]: Identificación biométrica
                  - generic [ref=f5e275]: Biometric identification
                  - button "button" [ref=f5e279]:
                    - generic [ref=f5e280]: 
              - button "Captura de documentación Document screenshot button" [ref=f5e287] [cursor=pointer]:
                - generic [ref=f5e289]:
                  - generic [aria-hidden] [ref=f5e291]: CDD
                  - generic [ref=f5e292]: Captura de documentación
                  - generic [ref=f5e296]: Document screenshot
                  - button "button" [ref=f5e300]:
                    - generic [ref=f5e301]: 
              - button "Respuestas múltiples Multiple answers button" [ref=f5e308] [cursor=pointer]:
                - generic [ref=f5e310]:
                  - generic [aria-hidden] [ref=f5e312]: RM
                  - generic [ref=f5e313]: Respuestas múltiples
                  - generic [ref=f5e317]: Multiple answers
                  - button "button" [ref=f5e321]:
                    - generic [ref=f5e322]: 
              - button "Formulario Form button" [ref=f5e329] [cursor=pointer]:
                - generic [ref=f5e331]:
                  - generic [aria-hidden] [ref=f5e333]: F
                  - generic [ref=f5e334]: Formulario
                  - generic [ref=f5e338]: Form
                  - button "button" [ref=f5e342]:
                    - generic [ref=f5e343]: 
              - button "Firma  1 Signature button" [ref=f5e350] [cursor=pointer]:
                - generic [ref=f5e352]:
                  - generic [aria-hidden] [ref=f5e354]: F
                  - generic [ref=f5e355]: Firma
                  - generic [ref=f5e358]:
                    - generic [ref=f5e359]: 
                    - paragraph [ref=f5e360]: "1"
                  - generic [ref=f5e361]: Signature
                  - button "button" [ref=f5e365]:
                    - generic [ref=f5e366]: 
            - generic [ref=f5e372]:
              - generic [ref=f5e373]:
                - generic [ref=f5e374] [cursor=pointer]: 
                - generic [ref=f5e376]: 0 selected
              - generic [ref=f5e379] [cursor=pointer]:
                - generic [ref=f5e381]: 
                - generic [ref=f5e382]: SELECT ALL
          - generic [ref=f5e384]:
            - generic [ref=f5e385] [cursor=pointer]: Legal notice and Terms and conditions of use
            - generic [ref=f5e386] [cursor=pointer]: Privacy policy
  - generic [ref=f5e387]:
    - generic [ref=f5e391]:
      - generic [ref=f5e392]: New version OVAC 8.8
      - generic [ref=f5e393]:
        - generic [ref=f5e394]: We have updated the app to the latest version to offer you a better experience. This update includes important improvements, error corrections and optimizations so that use will be easier and friendlier.
        - generic [ref=f5e395]: Review upgrades
    - button [ref=f5e401] [cursor=pointer]
```

# Test source

```ts
  3048 | 
  3049 |       const searchToggle = this.page.locator('button[aria-label="Search"]').first();
  3050 |       const visibleSearchInput = this.page.locator('input[placeholder*="Search" i]:visible, input[placeholder*="Buscar" i]:visible').first();
  3051 |       if (!await visibleSearchInput.isVisible({ timeout: 1000 }).catch(() => false)) {
  3052 |         await searchToggle.click();
  3053 |       }
  3054 |       await visibleSearchInput.waitFor({ state: 'visible', timeout: 5000 });
  3055 | 
  3056 |       await visibleSearchInput.fill(participant.name);
  3057 |       await visibleSearchInput.press('Enter').catch(() => {});
  3058 |       await this.page.waitForTimeout(800);
  3059 |       await expect(this.page.getByText(participant.email).first()).toBeVisible({ timeout: 10000 });
  3060 | 
  3061 |       await visibleSearchInput.fill(`NO_PARTICIPANT_${Date.now()}`);
  3062 |       await visibleSearchInput.press('Enter').catch(() => {});
  3063 |       await this.page.waitForTimeout(800);
  3064 |       await expect(this.page.getByText(participant.email)).toHaveCount(0, { timeout: 10000 });
  3065 |     });
  3066 |   }
  3067 | 
  3068 |   /**
  3069 |    * Opens Prepare Review header 3-dots menu, clicks "Send reminder", confirms, and verifies API + modal completion (OVAC-5201).
  3070 |    */
  3071 |   async sendReminderFromPrepareHeaderMenu(appointmentId: number | string, companyId: number = envConfig.defaults.companyId) {
  3072 |     await test.step(`Send reminder from Prepare header 3-dots menu for #${appointmentId}`, async () => {
  3073 |       await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/prepare/review`), { waitUntil: 'networkidle' });
  3074 |       await this.dismissToastOrModal();
  3075 | 
  3076 |       const headerMenuBtn = this.page.locator('button:has(.ri-more-2-fill), button:has(.ri-more-2-line)').first();
  3077 |       await headerMenuBtn.waitFor({ state: 'visible', timeout: 10000 });
  3078 |       await headerMenuBtn.click();
  3079 |       await this.page.waitForTimeout(400);
  3080 | 
  3081 |       const reminderOpt = this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible')
  3082 |         .getByText(/Send reminder|Enviar recordatorio/i)
  3083 |         .first();
  3084 |       await reminderOpt.waitFor({ state: 'visible', timeout: 5000 });
  3085 |       await reminderOpt.click();
  3086 | 
  3087 |       const reminderDialog = this.page.locator('[role="dialog"]:visible, .MuiDialog-paper:visible').last();
  3088 |       await expect(reminderDialog).toBeVisible({ timeout: 10000 });
  3089 | 
  3090 |       const sendBtn = reminderDialog.getByRole('button', { name: /^Send$|^Accept$|^Confirm$|^Enviar$|^Aceptar$/i }).first();
  3091 |       const [gqlRes] = await Promise.all([
  3092 |         this.page.waitForResponse(r => r.url().includes('graphql') && r.request().method() === 'POST', { timeout: 10000 }).catch(() => null),
  3093 |         sendBtn.click(),
  3094 |       ]);
  3095 |       if (gqlRes) {
  3096 |         expect(gqlRes.status()).toBe(200);
  3097 |       }
  3098 |       await expect(reminderDialog).toBeHidden({ timeout: 15000 });
  3099 |     });
  3100 |   }
  3101 | 
  3102 |   /**
  3103 |    * Opens the Add Consent side window from the '+' button on Prepare Consents tab and verifies consent types (OVAC-4902).
  3104 |    */
  3105 |   async verifyAddConsentSideWindowInPrepareConsents(appointmentId: number | string, companyId: number = envConfig.defaults.companyId) {
  3106 |     await test.step(`Verify Add consent side window on Prepare Consents tab for #${appointmentId}`, async () => {
  3107 |       await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/prepare/consents`), { waitUntil: 'networkidle' });
  3108 |       await this.dismissToastOrModal();
  3109 | 
  3110 |       const addFab = this.page.locator('button[aria-label="Floating action button"], button:has(.ri-add-line)').last();
  3111 |       await addFab.waitFor({ state: 'visible', timeout: 10000 });
  3112 |       await addFab.click();
  3113 | 
  3114 |       const drawer = this.page.locator('[role="dialog"]:visible, .MuiDrawer-paper:visible').last();
  3115 |       await expect(drawer).toBeVisible({ timeout: 10000 });
  3116 |       await expect(drawer).toContainText(/Informative|Informativo/i);
  3117 |       await expect(drawer).toContainText(/Form|Formulario/i);
  3118 |       await expect(drawer).toContainText(/Signature|Firma/i);
  3119 | 
  3120 |       await this.page.keyboard.press('Escape').catch(() => {});
  3121 |     });
  3122 |   }
  3123 | 
  3124 |   /**
  3125 |    * Advances past Prepare Consents tab via Continue without adding any consent (OVAC-5198).
  3126 |    */
  3127 |   async verifyAdvanceWithoutConsentInPrepareFlow(appointmentId: number | string, companyId: number = envConfig.defaults.companyId) {
  3128 |     await test.step(`Verify advancing past Consents without adding consents for #${appointmentId}`, async () => {
  3129 |       await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/prepare/consents`), { waitUntil: 'networkidle' });
  3130 |       await this.dismissToastOrModal();
  3131 | 
  3132 |       await this.page.getByRole('button', { name: /^Continue\b|^Continuar\b/i }).first().click();
  3133 |       await expect(this.page).toHaveURL(new RegExp(`/council/${appointmentId}/prepare/documentation`, 'i'), { timeout: 15000 });
  3134 |       await expect(this.page.locator('#attachmentSiguienteNew').or(this.page.getByText(/Documentation/i).first()).first()).toBeVisible({ timeout: 10000 });
  3135 |     });
  3136 |   }
  3137 | 
  3138 |   /**
  3139 |    * Creates a FORM consent in Prepare Consents tab, edits it via 3-dots -> Details, saves, and verifies updated title (OVAC-4881).
  3140 |    */
  3141 |   async addAndEditFormConsentInPrepareFlow(
  3142 |     appointmentId: number | string,
  3143 |     initialTitle: string,
  3144 |     updatedTitle: string,
  3145 |     companyId: number = envConfig.defaults.companyId
  3146 |   ) {
  3147 |     await test.step(`Add and edit FORM consent "${initialTitle}" -> "${updatedTitle}" for #${appointmentId}`, async () => {
> 3148 |       await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/prepare/consents`), { waitUntil: 'networkidle' });
       |                       ^ Error: page.goto: Test timeout of 60000ms exceeded.
  3149 |       await this.dismissToastOrModal();
  3150 | 
  3151 |       const addFab = this.page.locator('button[aria-label="Floating action button"], button:has(.ri-add-line)').last();
  3152 |       await addFab.waitFor({ state: 'visible', timeout: 10000 });
  3153 |       await addFab.click();
  3154 | 
  3155 |       const typePicker = this.page.locator('[role="dialog"]:visible, .MuiDrawer-paper:visible').last();
  3156 |       const formOption = typePicker.getByText(/Create a form with fields|Crear un formulario/i).first();
  3157 |       await formOption.waitFor({ state: 'visible', timeout: 10000 });
  3158 |       await formOption.click();
  3159 | 
  3160 |       const editorDrawer = this.page.locator('[role="dialog"]:visible, .MuiDrawer-paper:visible').last();
  3161 |       const titleInput = editorDrawer.locator('#agenda-editor-title-input')
  3162 |         .or(editorDrawer.getByRole('textbox', { name: /Title|Título/i }))
  3163 |         .first();
  3164 |       await titleInput.waitFor({ state: 'visible', timeout: 10000 });
  3165 |       await titleInput.fill(initialTitle);
  3166 | 
  3167 |       const addOptionBtn = editorDrawer.getByRole('button', { name: /ADD OPTION|Añadir opción/i }).first();
  3168 |       await addOptionBtn.waitFor({ state: 'visible', timeout: 10000 });
  3169 |       await addOptionBtn.click();
  3170 |       await this.page.waitForTimeout(300);
  3171 | 
  3172 |       const optionTextareas = editorDrawer.locator('textarea');
  3173 |       await optionTextareas.nth(0).fill('Initial Option 1');
  3174 |       await optionTextareas.nth(1).fill('Initial Option 2');
  3175 | 
  3176 |       const saveBtn = editorDrawer.getByRole('button', { name: /^Save$|^Guardar$/i }).first();
  3177 |       await saveBtn.click();
  3178 |       await expect(editorDrawer).toBeHidden({ timeout: 15000 });
  3179 |       await this.dismissToastOrModal();
  3180 | 
  3181 |       const formCard = this.page.getByRole('button', { name: new RegExp(initialTitle, 'i') }).first();
  3182 |       await expect(formCard).toBeVisible({ timeout: 15000 });
  3183 | 
  3184 |       // Open 3-dots -> Details/Edit
  3185 |       const innerMore = formCard.locator('button[aria-haspopup="true"]').first();
  3186 |       await innerMore.scrollIntoViewIfNeeded();
  3187 |       await innerMore.click();
  3188 |       await this.page.waitForTimeout(400);
  3189 | 
  3190 |       const detailsOpt = this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible')
  3191 |         .getByText(/^Details$|^Edit$|^Detalles$|^Editar$/i)
  3192 |         .first();
  3193 |       await detailsOpt.waitFor({ state: 'visible', timeout: 5000 });
  3194 |       await detailsOpt.click();
  3195 | 
  3196 |       const editDrawer = this.page.locator('[role="dialog"]:visible, .MuiDrawer-paper:visible').last();
  3197 |       const editTitleInput = editDrawer.locator('#agenda-editor-title-input')
  3198 |         .or(editDrawer.getByRole('textbox', { name: /Title|Título/i }))
  3199 |         .first();
  3200 |       await editTitleInput.waitFor({ state: 'visible', timeout: 10000 });
  3201 |       await editTitleInput.fill(updatedTitle);
  3202 |       await editDrawer.locator('textarea').first().fill('Edited Option 1');
  3203 | 
  3204 |       await editDrawer.getByRole('button', { name: /^Save$|^Guardar$/i }).first().click();
  3205 |       await expect(editDrawer).toBeHidden({ timeout: 15000 });
  3206 | 
  3207 |       await expect(this.page.getByText(updatedTitle).first()).toBeVisible({ timeout: 15000 });
  3208 |       await expect(this.page.getByText(initialTitle)).toHaveCount(0, { timeout: 10000 });
  3209 |     });
  3210 |   }
  3211 | 
  3212 |   /**
  3213 |    * Adds documentation on Prepare Documentation tab and clicks Continue to save to Configuration (OVAC-5177).
  3214 |    */
  3215 |   async saveDocumentationChangesViaContinue(
  3216 |     appointmentId: number | string,
  3217 |     docTitle: string,
  3218 |     companyId: number = envConfig.defaults.companyId
  3219 |   ) {
  3220 |     await test.step(`Add documentation "${docTitle}" and save via Continue for #${appointmentId}`, async () => {
  3221 |       await this.addDocumentInPrepareDocumentationTab(appointmentId, docTitle, undefined, undefined, companyId);
  3222 | 
  3223 |       const continueBtn = this.page.locator('#attachmentSiguienteNew')
  3224 |         .or(this.page.getByRole('button', { name: /^Continue\b|^Continuar\b/i }))
  3225 |         .first();
  3226 |       await continueBtn.click();
  3227 |       await this.page.waitForURL(/\/prepare\/configuration/i, { timeout: 15000 });
  3228 | 
  3229 |       await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/prepare/documentation`), { waitUntil: 'networkidle' });
  3230 |       await expect(this.page.getByText(docTitle).first()).toBeVisible({ timeout: 10000 });
  3231 |     });
  3232 |   }
  3233 | 
  3234 |   /**
  3235 |    * Selects 'Full and automatic recording' on Prepare Configuration tab and verifies it on Review (OVAC-5176).
  3236 |    */
  3237 |   async selectFullAndAutomaticRecordingInPrepareConfig(appointmentId: number | string, companyId: number = envConfig.defaults.companyId) {
  3238 |     await test.step(`Select Full and automatic recording on Prepare Configuration for #${appointmentId}`, async () => {
  3239 |       await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/prepare/configuration`), { waitUntil: 'networkidle' });
  3240 |       await this.dismissToastOrModal();
  3241 | 
  3242 |       const recordingSelect = this.page.locator('input[type="select"]:visible').first();
  3243 |       await recordingSelect.waitFor({ state: 'visible', timeout: 10000 });
  3244 | 
  3245 |       const currentVal = (await recordingSelect.inputValue().catch(() => '')).trim();
  3246 |       if (/Full and automatic recording|Grabación completa y automática/i.test(currentVal)) {
  3247 |         await recordingSelect.click({ force: true });
  3248 |         await this.page.waitForTimeout(300);
```