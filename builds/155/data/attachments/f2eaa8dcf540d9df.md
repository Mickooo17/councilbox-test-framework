# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/users/passwordExpiration.spec.ts >> User Profile & Password Expiration Settings >> User settings form >> The user is able to change the Telephone number - Users settings section @OVAC-5765 @regression
- Location: tests/users/passwordExpiration.spec.ts:124:11

# Error details

```
Error: expect(received).toContain(expected) // indexOf

Expected substring: "677803777"
Received string:    "387"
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
      - generic [ref=e93]:
        - generic [ref=e95]:
          - generic [ref=e96]:
            - button "Back" [ref=e98] [cursor=pointer]:
              - generic [ref=e99]: 
            - generic [ref=e102]:
              - heading "User /" [level=2] [ref=e103]
              - generic [ref=e104]: Ammar Micijevic
          - generic [ref=e106]:
            - button [ref=e108] [cursor=pointer]:
              - button "Botón" [ref=e110]:
                - generic [ref=e111]: 
            - button "Save" [ref=e113] [cursor=pointer]:
              - generic [ref=e114]:
                - generic [ref=e115]: Save
                - generic [ref=e117]: 
        - generic [ref=e118]:
          - tablist "Pestañas" [ref=e121]:
            - tab [selected] [ref=e122] [cursor=pointer]:
              - paragraph [ref=e124]: Details
            - tab [ref=e125] [cursor=pointer]:
              - paragraph [ref=e127]: Entities
            - tab [ref=e128] [cursor=pointer]:
              - paragraph [ref=e130]: Options
            - tab [ref=e131] [cursor=pointer]:
              - paragraph [ref=e133]: Connections
          - generic [ref=e136]:
            - button "Help" [ref=e138] [cursor=pointer]:
              - generic [ref=e139]: 
            - generic [ref=e141]:
              - generic [ref=e143]:
                - generic [ref=e146]:
                  - generic [ref=e147]: Creation date
                  - generic [ref=e148]: 16/12/2026 12:05
                - generic [ref=e152]:
                  - generic [ref=e153]: Activation date
                  - generic [ref=e154]: 16/12/2026 12:05
                - generic [ref=e158]:
                  - generic [ref=e159]: Status
                  - generic [ref=e162]:
                    - generic [ref=e163]: 
                    - generic [ref=e164]: Activated
                - generic [ref=e168]:
                  - generic [ref=e169]: Last connection
                  - generic [ref=e170]: Online
              - generic [ref=e174]:
                - generic [ref=e177]:
                  - textbox "Name" [required] [ref=e178]:
                    - /placeholder: ""
                    - text: Ammar
                  - generic [ref=e179]:
                    - generic [ref=e180]: Name
                    - generic [aria-hidden] [ref=e181]: "*"
                  - group [aria-hidden]
                - generic [ref=e185]:
                  - textbox "Surname" [required] [ref=e186]:
                    - /placeholder: ""
                    - text: Micijevic
                  - generic [ref=e187]:
                    - generic [ref=e188]: Surname
                    - generic [aria-hidden] [ref=e189]: "*"
                  - group [aria-hidden]
                - generic [ref=e195]:
                  - generic [ref=e197]:
                    - img "BA" [ref=e199]
                    - generic [ref=e200]: +
                  - combobox "Mobile phone" [required] [ref=e201]: "387"
                  - generic [ref=e202]:
                    - generic [ref=e203]: Mobile phone
                    - generic [aria-hidden] [ref=e204]: "*"
                  - button "Open options" [ref=e205] [cursor=pointer]
                  - group [aria-hidden]
                  - button "Botón" [ref=e206] [cursor=pointer]:
                    - generic [ref=e207]: 
                - generic [ref=e211]:
                  - textbox "Campo de texto" [ref=e212]:
                    - /placeholder: ""
                    - text: "61072094"
                  - group [aria-hidden]
                - generic [ref=e216]:
                  - textbox "DNI" [required] [ref=e217]:
                    - /placeholder: ""
                    - text: 12345678z
                  - generic [ref=e218]:
                    - generic [ref=e219]: DNI
                    - generic [aria-hidden] [ref=e220]: "*"
                  - group [aria-hidden]
                - generic [ref=e225]:
                  - generic [ref=e226] [cursor=pointer]:
                    - generic [ref=e227]: English
                    - combobox "Language": English
                    - generic [ref=e228]: Language
                  - group [aria-hidden]
                - generic [ref=e233]:
                  - textbox "E-mail" [disabled] [required] [ref=e234]:
                    - /placeholder: ""
                    - text: ammar.micijevic@councilbox.com
                  - generic [ref=e235]:
                    - generic [ref=e236]: E-mail
                    - generic [aria-hidden] [ref=e237]: "*"
                  - group [aria-hidden]
                - generic [ref=e241]:
                  - textbox "External ID" [ref=e242]:
                    - /placeholder: ""
                  - generic: External ID
                  - group [aria-hidden]
                - generic [ref=e247]:
                  - generic [ref=e248]:
                    - generic [ref=e249]: Admin agent
                    - combobox "Role" [disabled]: Admin agent
                    - generic [ref=e250]: Role
                  - group [aria-hidden]
                - generic [ref=e256]:
                  - textbox "User alias for video calls" [ref=e257]:
                    - /placeholder: ""
                  - generic: User alias for video calls
                  - group [aria-hidden]
              - generic [ref=e259]:
                - generic [ref=e261] [cursor=pointer]:
                  - checkbox "You can create instant appointments." [ref=e263]
                  - generic [ref=e264]: You can create instant appointments.
                - generic [ref=e266] [cursor=pointer]:
                  - checkbox "Appointments can be accessed" [checked] [ref=e268]
                  - generic [ref=e269]: Appointments can be accessed
                - generic [ref=e271] [cursor=pointer]:
                  - checkbox "Processes can be accessed" [checked] [ref=e273]
                  - generic [ref=e274]: Processes can be accessed
        - generic [ref=e276]:
          - generic [ref=e277] [cursor=pointer]: Legal notice and Terms and conditions of use
          - generic [ref=e278] [cursor=pointer]: Privacy policy
  - generic [ref=e279]:
    - generic [ref=e283]:
      - generic [ref=e284]: New version OVAC 8.8
      - generic [ref=e285]:
        - generic [ref=e286]: We have updated the app to the latest version to offer you a better experience. This update includes important improvements, error corrections and optimizations so that use will be easier and friendlier.
        - generic [ref=e287]: Review upgrades
    - button [ref=e293] [cursor=pointer]
```

# Test source

```ts
  33  | 
  34  |         f.test.afterEach(async ({ userProfilePage }) => {
  35  |             if (!originalProfile) return;
  36  |             try {
  37  |                 await userProfilePage.navigateToUserSettings();
  38  |                 let changed = false;
  39  |                 if ((await userProfilePage.getName()) !== originalProfile.name) {
  40  |                     await userProfilePage.editName(originalProfile.name);
  41  |                     changed = true;
  42  |                 }
  43  |                 if ((await userProfilePage.getSurname()) !== originalProfile.surname) {
  44  |                     await userProfilePage.editSurname(originalProfile.surname);
  45  |                     changed = true;
  46  |                 }
  47  |                 if (originalProfile.telephone && (await userProfilePage.getTelephone()) !== originalProfile.telephone) {
  48  |                     await userProfilePage.editTelephone(originalProfile.telephone);
  49  |                     changed = true;
  50  |                 }
  51  |                 if (!/English|Inglés|Ingles/i.test(await userProfilePage.getLanguage())) {
  52  |                     await userProfilePage.selectLanguage('English');
  53  |                     changed = true;
  54  |                 }
  55  |                 if (changed) {
  56  |                     await userProfilePage.saveProfile();
  57  |                     await userProfilePage.verifyProfileSavedAlert();
  58  |                 }
  59  |             } catch (err) {
  60  |                 console.warn('[cleanup] Could not restore the user profile:', err);
  61  |             }
  62  |         });
  63  | 
  64  |         f.test('The user is able to save all changes by clicking on the \'Save\' button - User settings section @XR-1638 @OVAC-5788 @smoke @regression', async ({ userProfilePage }) => {
  65  |             // 1. Click Account icon and click Edit / User settings
  66  |             await userProfilePage.navigateToUserSettings();
  67  | 
  68  |             // 2. Read current name and surname
  69  |             const originalName = await userProfilePage.getName();
  70  |             const originalSurname = await userProfilePage.getSurname();
  71  |             expect(originalName).toBeTruthy();
  72  |             expect(originalSurname).toBeTruthy();
  73  | 
  74  |             // 3. Edit name and click Save
  75  |             const updatedName = `${originalName}Edit`;
  76  |             await userProfilePage.editName(updatedName);
  77  |             await userProfilePage.saveProfile();
  78  | 
  79  |             // 4. Verify success alert confirms changes are saved
  80  |             await userProfilePage.verifyProfileSavedAlert();
  81  | 
  82  |             // 5. Cleanup: restore original name and save
  83  |             await userProfilePage.editName(originalName);
  84  |             await userProfilePage.saveProfile();
  85  |             await userProfilePage.verifyProfileSavedAlert();
  86  |         });
  87  | 
  88  |         f.test('The user is able to change the Name - Users settings section @OVAC-5763 @regression', async ({ userProfilePage }) => {
  89  |             await userProfilePage.navigateToUserSettings();
  90  |             const originalName = await userProfilePage.getName();
  91  |             expect(originalName).toBeTruthy();
  92  | 
  93  |             const testName = `${originalName}Test`;
  94  |             await userProfilePage.editName(testName);
  95  |             await userProfilePage.saveProfile();
  96  |             await userProfilePage.verifyProfileSavedAlert();
  97  | 
  98  |             expect(await userProfilePage.getName()).toBe(testName);
  99  | 
  100 |             // Restore original name
  101 |             await userProfilePage.editName(originalName);
  102 |             await userProfilePage.saveProfile();
  103 |             await userProfilePage.verifyProfileSavedAlert();
  104 |         });
  105 | 
  106 |         f.test('The user is able to change the Surname - Users settings section @OVAC-5762 @regression', async ({ userProfilePage }) => {
  107 |             await userProfilePage.navigateToUserSettings();
  108 |             const originalSurname = await userProfilePage.getSurname();
  109 |             expect(originalSurname).toBeTruthy();
  110 | 
  111 |             const testSurname = `${originalSurname}Test`;
  112 |             await userProfilePage.editSurname(testSurname);
  113 |             await userProfilePage.saveProfile();
  114 |             await userProfilePage.verifyProfileSavedAlert();
  115 | 
  116 |             expect(await userProfilePage.getSurname()).toBe(testSurname);
  117 | 
  118 |             // Restore original surname
  119 |             await userProfilePage.editSurname(originalSurname);
  120 |             await userProfilePage.saveProfile();
  121 |             await userProfilePage.verifyProfileSavedAlert();
  122 |         });
  123 | 
  124 |         f.test('The user is able to change the Telephone number - Users settings section @OVAC-5765 @regression', async ({ userProfilePage }) => {
  125 |             await userProfilePage.navigateToUserSettings();
  126 |             const originalPhone = await userProfilePage.getTelephone();
  127 | 
  128 |             const testPhone = `6${Math.floor(10000000 + Math.random() * 90000000)}`;
  129 |             await userProfilePage.editTelephone(testPhone);
  130 |             await userProfilePage.saveProfile();
  131 |             await userProfilePage.verifyProfileSavedAlert();
  132 | 
> 133 |             expect(await userProfilePage.getTelephone()).toContain(testPhone);
      |                                                          ^ Error: expect(received).toContain(expected) // indexOf
  134 | 
  135 |             // Restore original phone
  136 |             if (originalPhone) {
  137 |                 await userProfilePage.editTelephone(originalPhone);
  138 |                 await userProfilePage.saveProfile();
  139 |                 await userProfilePage.verifyProfileSavedAlert();
  140 |             }
  141 |         });
  142 | 
  143 |         f.test('The user is able to change the Language to Español - Users settings section @OVAC-5645 @regression', async ({ userProfilePage }) => {
  144 |             await userProfilePage.navigateToUserSettings();
  145 |             await userProfilePage.selectLanguage('Español');
  146 |             await userProfilePage.saveProfile();
  147 |             await userProfilePage.verifyProfileSavedAlert();
  148 |             expect(await userProfilePage.getLanguage()).toMatch(/Español|Spanish/i);
  149 |         });
  150 | 
  151 |         f.test('The user is able to change the Language to English - Users settings section @OVAC-5787 @regression', async ({ userProfilePage }) => {
  152 |             await userProfilePage.navigateToUserSettings();
  153 |             await userProfilePage.selectLanguage('English');
  154 |             await userProfilePage.saveProfile();
  155 |             await userProfilePage.verifyProfileSavedAlert();
  156 |             expect(await userProfilePage.getLanguage()).toMatch(/English|Inglés|Ingles/i);
  157 |         });
  158 | 
  159 |         f.test('The user is able to change the Language to Catalá - Users settings section @OVAC-5646 @regression', async ({ userProfilePage }) => {
  160 |             await userProfilePage.navigateToUserSettings();
  161 |             await userProfilePage.selectLanguage('Català');
  162 |             await userProfilePage.saveProfile();
  163 |             await userProfilePage.verifyProfileSavedAlert();
  164 |             expect(await userProfilePage.getLanguage()).toMatch(/Català|Catala/i);
  165 |         });
  166 | 
  167 |         f.test('The user is able to change the Language to Euskera - Users settings section @OVAC-5647 @regression', async ({ userProfilePage }) => {
  168 |             await userProfilePage.navigateToUserSettings();
  169 |             await userProfilePage.selectLanguage('Euskera');
  170 |             await userProfilePage.saveProfile();
  171 |             await userProfilePage.verifyProfileSavedAlert();
  172 |             expect(await userProfilePage.getLanguage()).toMatch(/Euskera|Basque/i);
  173 |         });
  174 | 
  175 |         f.test('The user is able to change the Language to Italiano - Users settings section @OVAC-5651 @regression', async ({ userProfilePage }) => {
  176 |             await userProfilePage.navigateToUserSettings();
  177 |             await userProfilePage.selectLanguage('Italiano');
  178 |             await userProfilePage.saveProfile();
  179 |             await userProfilePage.verifyProfileSavedAlert();
  180 |             expect(await userProfilePage.getLanguage()).toMatch(/Italiano|Italian/i);
  181 | 
  182 |             // Restore back to English
  183 |             await userProfilePage.selectLanguage('English');
  184 |             await userProfilePage.saveProfile();
  185 |             await userProfilePage.verifyProfileSavedAlert();
  186 |         });
  187 | 
  188 |         f.test('The user is able to change the Language to Galego- Users settings section @OVAC-5385 @regression', async ({ userProfilePage }) => {
  189 |             await userProfilePage.navigateToUserSettings();
  190 |             await userProfilePage.selectLanguage('Galego');
  191 |             await userProfilePage.saveProfile();
  192 |             await userProfilePage.verifyProfileSavedAlert();
  193 |             expect(await userProfilePage.getLanguage()).toMatch(/Galego|Galician/i);
  194 | 
  195 |             // Restore back to English
  196 |             await userProfilePage.selectLanguage('English');
  197 |             await userProfilePage.saveProfile();
  198 |             await userProfilePage.verifyProfileSavedAlert();
  199 |         });
  200 |     });
  201 | 
  202 |     f.test.describe('Password expiration toggle', () => {
  203 |         // Always leave password expiration DISABLED on the shared account, even when a test fails
  204 |         // halfway. If it stays enabled and the stored test password is older than the expiry
  205 |         // period, the server rejects every login with "Password expired" and the account looks blocked.
  206 |         f.test.afterEach(async ({ userProfilePage }) => {
  207 |             try {
  208 |                 await userProfilePage.navigateToProfileOptions();
  209 |                 await userProfilePage.setPasswordExpirationState(false);
  210 |             } catch (err) {
  211 |                 console.warn('[cleanup] Could not reset password expiration to disabled:', err);
  212 |             }
  213 |         });
  214 | 
  215 |         f.test('Verify user is able to deactivate password expiration @XR-3054 @smoke @regression', async ({ userProfilePage }) => {
  216 |             await userProfilePage.navigateToProfileOptions();
  217 | 
  218 |             // Ensure state is enabled before testing deactivation
  219 |             await userProfilePage.setPasswordExpirationState(true);
  220 | 
  221 |             // Deactivate and verify
  222 |             await userProfilePage.togglePasswordExpiration();
  223 |             f.expect(await userProfilePage.isPasswordExpirationEnabled()).toBe(false);
  224 |         });
  225 | 
  226 |         f.test('Verify user is able to activate password expiration @XR-3055 @smoke @regression', async ({ userProfilePage }) => {
  227 |             await userProfilePage.navigateToProfileOptions();
  228 | 
  229 |             // Ensure state is disabled before testing activation
  230 |             await userProfilePage.setPasswordExpirationState(false);
  231 | 
  232 |             // Activate and verify
  233 |             await userProfilePage.togglePasswordExpiration();
```